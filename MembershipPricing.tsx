'use client'

import { Check, Crown, Zap, Users } from 'lucide-react'
import { MEMBERSHIP_PLANS } from '@/lib/data'
import clsx from 'clsx'

const ICONS = {
  free: <Zap className="w-5 h-5" />,
  pro: <Crown className="w-5 h-5" />,
  team: <Users className="w-5 h-5" />,
}

const COLORS = {
  free: { border: 'border-bg-border', badge: 'text-gray-400 bg-bg-surface border-bg-border', btn: 'border border-bg-border hover:border-accent hover:text-accent' },
  pro: { border: 'border-accent/50 shadow-glow', badge: 'text-accent bg-accent/10 border-accent/30', btn: 'bg-accent hover:bg-accent-hover text-white' },
  team: { border: 'border-rose-brand/30', badge: 'text-rose-brand bg-rose-brand/10 border-rose-brand/30', btn: 'bg-rose-brand hover:bg-rose-brand/90 text-white' },
}

export default function MembershipPricing() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20
                        rounded-full text-accent text-xs font-semibold mb-4">
          <Crown className="w-3.5 h-3.5" /> Membership
        </div>
        <h2 className="font-display text-2xl font-bold mb-3">
          Nhận deal trước mọi người
        </h2>
        <p className="text-gray-400 max-w-md mx-auto text-sm leading-relaxed">
          Coupon hot hết trong vài giờ — Pro members nhận thông báo Telegram ngay khi deal xuất hiện.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {MEMBERSHIP_PLANS.map(plan => {
          const colors = COLORS[plan.id]
          const icon = ICONS[plan.id]

          return (
            <div key={plan.id}
              className={clsx(
                'relative bg-bg-card border-2 rounded-2xl p-6 flex flex-col',
                colors.border,
                plan.isPopular && 'scale-[1.02]',
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-white text-[10px] font-bold px-3 py-1
                                   rounded-full tracking-wider whitespace-nowrap">
                    ⭐ PHỔ BIẾN NHẤT
                  </span>
                </div>
              )}

              <div className={clsx('inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg border text-xs font-semibold mb-4', colors.badge)}>
                {icon}
                {plan.name}
              </div>

              <div className="mb-5">
                {plan.price === 0 ? (
                  <p className="font-display text-3xl font-bold">Miễn phí</p>
                ) : (
                  <div className="flex items-end gap-1">
                    <p className="font-display text-3xl font-bold">${plan.price}</p>
                    <span className="text-gray-500 text-sm mb-1">/ tháng</span>
                  </div>
                )}
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map(feat => (
                  <li key={feat} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                className={clsx(
                  'w-full py-2.5 rounded-xl text-sm font-semibold transition-all',
                  colors.btn,
                )}
              >
                {plan.price === 0 ? 'Bắt đầu miễn phí' : `Dùng thử ${plan.name}`}
              </button>
            </div>
          )
        })}
      </div>

      <p className="text-center text-xs text-gray-600 mt-6">
        Huỷ bất kỳ lúc nào. Không cần thẻ tín dụng cho gói Free.
      </p>
    </section>
  )
}
