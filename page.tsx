import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  Star, Users, Clock, Copy, ExternalLink,
  ChevronLeft, Shield, Zap, TrendingUp,
  BookOpen, BarChart2, Globe, Award,
} from 'lucide-react'
import { COURSES, getExpiresLabel, getDiscountPercent } from '@/lib/data'
import CouponCopyButton from '@/components/course/CouponCopyButton'
import RelatedCourses from '@/components/course/RelatedCourses'
import { SponsorStrip } from '@/components/monetization/SponsorBlocks'

interface PageProps {
  params: { slug: string }
}

// ── Static paths for SSG ────────────────────────────────────────────────────
export async function generateStaticParams() {
  return COURSES.map(c => ({ slug: c.slug }))
}

// ── Dynamic SEO metadata ─────────────────────────────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const course = COURSES.find(c => c.slug === params.slug)
  if (!course) return { title: 'Course Not Found' }

  const discount = getDiscountPercent(course.originalPrice, course.type)
  const title = `[${discount}% OFF] ${course.title} – Free Udemy Coupon`
  const description =
    `Get "${course.title}" by ${course.instructor} for FREE on Udemy. ` +
    `Coupon code: ${course.couponCode}. Rated ${course.rating}⭐ by ${course.reviewCount} students. ` +
    `Expires: ${getExpiresLabel(course.expiresAt)}.`

  return {
    title,
    description,
    keywords: [
      course.title, 'udemy free coupon', `${course.categoryLabel} course free`,
      course.instructor, `udemy ${course.couponCode}`, 'free online course 2024',
    ],
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: course.addedAt.toISOString(),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
  }
}

// ── JSON-LD Structured Data ──────────────────────────────────────────────────
function CourseJsonLd({ course }: { course: (typeof COURSES)[0] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: 'Udemy',
      sameAs: 'https://www.udemy.com',
    },
    instructor: {
      '@type': 'Person',
      name: course.instructor,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: course.rating,
      reviewCount: course.reviewCount.replace(/\D/g, ''),
      bestRating: 5,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      validThrough: course.expiresAt?.toISOString(),
      url: course.affiliateUrl,
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

// ── Page Component ───────────────────────────────────────────────────────────
export default function CourseDetailPage({ params }: PageProps) {
  const course = COURSES.find(c => c.slug === params.slug)
  if (!course) notFound()

  const expires = getExpiresLabel(course.expiresAt)
  const discount = getDiscountPercent(course.originalPrice, course.type)
  const isExpiringSoon = course.expiresAt
    ? course.expiresAt.getTime() - Date.now() < 24 * 3600000
    : false

  const related = COURSES.filter(c => c.category === course.category && c.id !== course.id).slice(0, 3)

  const highlights = [
    { icon: <Star className="w-4 h-4 text-yellow-400" />, label: 'Rating', value: `${course.rating} / 5.0` },
    { icon: <Users className="w-4 h-4 text-accent" />, label: 'Học viên', value: course.studentCount },
    { icon: <BookOpen className="w-4 h-4 text-emerald-400" />, label: 'Ngôn ngữ', value: 'Tiếng Anh' },
    { icon: <Award className="w-4 h-4 text-rose-400" />, label: 'Chứng chỉ', value: 'Có cấp' },
    { icon: <Globe className="w-4 h-4 text-blue-400" />, label: 'Truy cập', value: 'Trọn đời' },
    { icon: <BarChart2 className="w-4 h-4 text-purple-400" />, label: 'Đánh giá', value: `${course.reviewCount} review` },
  ]

  return (
    <>
      <CourseJsonLd course={course} />

      {/* Breadcrumb */}
      <div className="bg-bg-surface border-b border-bg-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-gray-300 transition-colors">CourseHunt</Link>
          <span>/</span>
          <Link href={`/?category=${course.category}`} className="hover:text-gray-300 transition-colors capitalize">
            {course.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-gray-400 truncate max-w-xs">{course.title}</span>
        </div>
      </div>

      <SponsorStrip />

      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">

          {/* ── LEFT COLUMN ── */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300
                         transition-colors mb-6"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Quay lại danh sách
            </Link>

            {/* Category + badges */}
            <div className="flex items-center gap-2 flex-wrap mb-4">
              <span className="text-accent text-xs font-semibold tracking-wide uppercase
                               bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                {course.categoryLabel}
              </span>
              {course.type === 'free' && (
                <span className="bg-emerald-400 text-black text-xs font-bold px-2.5 py-1 rounded-full">
                  100% FREE
                </span>
              )}
              {course.isNew && (
                <span className="bg-yellow-400 text-black text-xs font-bold px-2.5 py-1 rounded-full">NEW</span>
              )}
              {course.isHot && (
                <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">🔥 HOT</span>
              )}
            </div>

            {/* Title */}
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight mb-4 text-[#eef0f8]">
              {course.emoji} {course.title}
            </h1>

            {/* Instructor + meta */}
            <div className="flex items-center flex-wrap gap-4 text-sm text-gray-400 mb-6">
              <span>Giảng viên: <strong className="text-gray-200">{course.instructor}</strong></span>
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                <strong className="text-yellow-300">{course.rating}</strong>
                <span className="text-gray-500">({course.reviewCount} đánh giá)</span>
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> {course.studentCount} học viên
              </span>
            </div>

            {/* Description */}
            <div className="bg-bg-card border border-bg-border rounded-2xl p-6 mb-6">
              <h2 className="font-display font-semibold text-base mb-3">Về khóa học</h2>
              <p className="text-gray-400 leading-relaxed text-sm">{course.description}</p>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {highlights.map(h => (
                <div key={h.label}
                  className="bg-bg-card border border-bg-border rounded-xl p-4 flex items-center gap-3">
                  {h.icon}
                  <div>
                    <p className="text-[11px] text-gray-500 uppercase tracking-wide">{h.label}</p>
                    <p className="text-sm font-semibold text-gray-200">{h.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Affiliate disclosure */}
            <div className="flex items-start gap-2.5 bg-bg-surface border border-bg-border rounded-xl
                            p-4 text-xs text-gray-500 leading-relaxed">
              <Shield className="w-4 h-4 shrink-0 mt-0.5 text-gray-600" />
              <p>
                CourseHunt sử dụng <strong className="text-gray-400">Udemy Affiliate links</strong>.
                Khi bạn đăng ký qua link trên, chúng tôi nhận hoa hồng từ Udemy (không tốn thêm phí của bạn).
                Coupon và giá hiển thị là thật — chúng tôi không kiểm soát thời hạn hiệu lực.
              </p>
            </div>
          </div>

          {/* ── RIGHT SIDEBAR — STICKY GET COURSE BOX ── */}
          <div className="lg:sticky lg:top-20 space-y-4">

            {/* Main CTA Card */}
            <div className={`bg-bg-card border-2 rounded-2xl p-6 space-y-4 ${
              course.isFeatured ? 'border-accent/50 shadow-glow' : 'border-bg-border'
            }`}>
              {/* Emoji thumb */}
              <div className="h-32 bg-gradient-to-br from-bg-surface to-bg-hover rounded-xl
                              flex items-center justify-center text-5xl select-none">
                {course.emoji}
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-emerald-400">
                  {course.type === 'free' ? 'MIỄN PHÍ' : `$${(course.originalPrice * 0.1).toFixed(2)}`}
                </span>
                <span className="text-gray-500 line-through text-sm">${course.originalPrice}</span>
                <span className="bg-red-500/15 text-red-400 text-xs font-bold px-2 py-0.5 rounded">
                  -{discount}%
                </span>
              </div>

              {/* Expire */}
              <div className={`flex items-center gap-2 text-sm ${
                isExpiringSoon ? 'text-red-400 animate-pulse' : 'text-yellow-300'
              }`}>
                <Clock className="w-4 h-4" />
                <span>{expires}</span>
                {isExpiringSoon && <span className="text-xs">(Lấy ngay!)</span>}
              </div>

              {/* Coupon */}
              <div className="bg-bg-surface border border-dashed border-accent/30 rounded-xl p-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">Mã coupon</p>
                <div className="flex items-center gap-3">
                  <code className="font-code text-rose-300 text-lg font-bold tracking-widest flex-1">
                    {course.couponCode}
                  </code>
                  <CouponCopyButton code={course.couponCode} />
                </div>
              </div>

              {/* CTA button */}
              <a
                href={course.affiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl
                           bg-accent hover:bg-accent-hover text-white font-bold text-sm
                           transition-all group"
              >
                <Zap className="w-4 h-4 fill-current" />
                Lấy khóa học trên Udemy
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <p className="text-[11px] text-gray-600 text-center leading-relaxed">
                Bạn sẽ được chuyển sang Udemy với coupon đã áp dụng.
                Coupon giảm xuống còn ${course.type === 'free' ? '0' : (course.originalPrice * 0.1).toFixed(2)}.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-bg-border">
                <div className="text-center">
                  <p className="font-display font-bold text-accent">{course.studentCount}</p>
                  <p className="text-[11px] text-gray-500">Học viên</p>
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-yellow-400">{course.rating} ⭐</p>
                  <p className="text-[11px] text-gray-500">{course.reviewCount} đánh giá</p>
                </div>
              </div>
            </div>

            {/* Share box */}
            <div className="bg-bg-card border border-bg-border rounded-2xl p-4">
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Chia sẻ deal này</p>
              <div className="flex gap-2">
                {[
                  { label: 'Telegram', href: `https://t.me/share/url?url=${encodeURIComponent(`https://coursehunt.io/courses/${course.slug}`)}&text=${encodeURIComponent(`🎓 ${course.title} - MIỄN PHÍ trên Udemy! Mã: ${course.couponCode}`)}`, color: 'text-blue-400 hover:bg-blue-400/10' },
                  { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://coursehunt.io/courses/${course.slug}`)}`, color: 'text-blue-600 hover:bg-blue-600/10' },
                  { label: 'Twitter/X', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`🎓 ${course.title} FREE on Udemy! Code: ${course.couponCode}`)}&url=${encodeURIComponent(`https://coursehunt.io/courses/${course.slug}`)}`, color: 'text-gray-300 hover:bg-gray-300/10' },
                ].map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 text-center py-2 rounded-xl border border-bg-border text-xs
                                font-medium transition-all ${s.color}`}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Pro upsell */}
            <div className="bg-gradient-to-br from-accent/10 to-rose-brand/5 border border-accent/25
                            rounded-2xl p-5 text-center space-y-3">
              <div className="text-2xl">⚡</div>
              <p className="font-display font-semibold text-sm">Nhận deal trước mọi người</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                Pro members nhận Telegram alert ngay khi coupon xuất hiện — trước khi hết hạn.
              </p>
              <Link
                href="/membership"
                className="block py-2 bg-accent hover:bg-accent-hover text-white rounded-xl
                           text-xs font-semibold transition-all"
              >
                Nâng cấp Pro — $4.99/tháng
              </Link>
            </div>
          </div>
        </div>

        {/* ── RELATED COURSES ── */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="font-display font-bold text-lg">Khóa học liên quan</h2>
              <div className="flex-1 h-px bg-bg-border" />
              <Link href={`/?category=${course.category}`}
                className="text-xs text-accent hover:underline">
                Xem tất cả →
              </Link>
            </div>
            <RelatedCourses courses={related} />
          </section>
        )}
      </main>
    </>
  )
}
