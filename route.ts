import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

/**
 * POST /api/webhook
 * Xử lý Stripe webhook events cho membership subscription.
 *
 * Setup:
 *  1. stripe listen --forward-to localhost:3000/api/webhook  (local dev)
 *  2. Thêm endpoint trong Stripe Dashboard -> Webhooks
 *  3. Điền STRIPE_WEBHOOK_SECRET vào .env
 */

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
})

// Map Stripe Price IDs → membership tiers
const PRICE_TO_TIER: Record<string, 'pro' | 'team'> = {
  [process.env.STRIPE_PRO_MONTHLY_PRICE_ID!]: 'pro',
  [process.env.STRIPE_TEAM_MONTHLY_PRICE_ID!]: 'team',
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text()
  const signature = req.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    )
  } catch (err) {
    console.error('[Stripe Webhook] Signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  console.log(`[Stripe Webhook] Event: ${event.type}`)

  try {
    switch (event.type) {

      // ── Subscription created / updated ──────────────────────────────────────
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const sub = event.data.object as Stripe.Subscription
        const priceId = sub.items.data[0]?.price.id
        const tier = PRICE_TO_TIER[priceId] ?? 'free'
        const customerId = sub.customer as string
        const status = sub.status // 'active' | 'past_due' | 'canceled' etc.

        // Get user email from customer
        const customer = await stripe.customers.retrieve(customerId) as Stripe.Customer
        const email = customer.email

        console.log(`[Webhook] Subscription ${event.type}: email=${email} tier=${tier} status=${status}`)

        // TODO: Update user in database
        // await prisma.user.update({
        //   where: { email: email! },
        //   data: {
        //     membershipTier: status === 'active' ? tier : 'free',
        //     stripeCustomerId: customerId,
        //     stripeSubscriptionId: sub.id,
        //     membershipExpiresAt: new Date(sub.current_period_end * 1000),
        //   },
        // })

        // TODO: Send welcome email
        // if (event.type === 'customer.subscription.created' && status === 'active') {
        //   await sendWelcomeEmail({ email: email!, tier })
        // }

        break
      }

      // ── Payment succeeded → extend membership ───────────────────────────────
      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice
        const customerId = invoice.customer as string
        const priceId = invoice.lines.data[0]?.price?.id ?? ''
        const tier = PRICE_TO_TIER[priceId] ?? 'free'

        console.log(`[Webhook] Payment succeeded: customer=${customerId} tier=${tier}`)

        // TODO: Record payment + send receipt email
        // await prisma.payment.create({
        //   data: {
        //     stripeInvoiceId: invoice.id,
        //     amount: invoice.amount_paid / 100,
        //     currency: invoice.currency,
        //     tier,
        //   }
        // })

        break
      }

      // ── Payment failed → notify user ────────────────────────────────────────
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        const customer = await stripe.customers.retrieve(invoice.customer as string) as Stripe.Customer
        const email = customer.email

        console.log(`[Webhook] Payment FAILED: email=${email}`)

        // TODO: Send "payment failed" email with retry link
        // await sendPaymentFailedEmail({ email: email!, invoiceUrl: invoice.hosted_invoice_url! })

        break
      }

      // ── Subscription cancelled ─────────────────────────────────────────────
      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription
        const customer = await stripe.customers.retrieve(sub.customer as string) as Stripe.Customer
        const email = customer.email

        console.log(`[Webhook] Subscription CANCELLED: email=${email}`)

        // TODO: Downgrade to free tier
        // await prisma.user.update({
        //   where: { email: email! },
        //   data: { membershipTier: 'free', membershipExpiresAt: null },
        // })

        // TODO: Send cancellation email with re-subscribe CTA
        // await sendCancellationEmail({ email: email! })

        break
      }

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`)
    }
  } catch (err) {
    console.error('[Webhook] Handler error:', err)
    // Return 200 to prevent Stripe from retrying — log for manual review
    return NextResponse.json({ received: true, error: 'Handler failed' }, { status: 200 })
  }

  return NextResponse.json({ received: true })
}

// Stripe requires the raw body — disable Next.js body parsing
export const config = {
  api: { bodyParser: false },
}
