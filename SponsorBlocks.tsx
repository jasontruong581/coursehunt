'use client'

import { ExternalLink, Mail, Megaphone, Star, TrendingUp, Users } from 'lucide-react'

// ── TOP BANNER SPONSOR ────────────────────────────────────────────────────────
export function SponsorStrip() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-accent/8 via-rose-brand/8 to-accent/8
                    border-y border-accent/15 py-3 px-4 text-center text-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
        <span className="bg-yellow-400/15 text-yellow-300 border border-yellow-400/25 text-[10px]
                         font-bold px-2 py-0.5 rounded tracking-widest">SPONSORED</span>
        <span className="text-gray-300">
          <strong className="text-white">KodeKloud</strong> – Master DevOps, Kubernetes & Cloud.
          Thử miễn phí 7 ngày.
        </span>
        <a
          href="#"
          target="_blank"
          rel="nofollow sponsored"
          className="text-accent hover:text-white transition-colors font-medium inline-flex items-center gap-1"
        >
          Xem ngay <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  )
}

// ── SIDEBAR SPONSOR CARD ──────────────────────────────────────────────────────
export function SidebarSponsor() {
  return (
    <div className="bg-bg-card border border-bg-border rounded-2xl p-5 text-center space-y-3">
      <p className="text-[10px] text-gray-600 tracking-widest uppercase font-medium">Quảng cáo</p>

      {/* Ad placeholder — replace with actual partner creative */}
      <div className="bg-bg-surface border-2 border-dashed border-bg-border rounded-xl h-24
                      flex flex-col items-center justify-center gap-1 text-gray-600">
        <Megaphone className="w-5 h-5" />
        <span className="text-xs">300 × 150</span>
      </div>

      <p className="text-xs text-gray-400 leading-relaxed">
        Tiếp cận <strong className="text-gray-200">47K+ developer</strong> học kỹ năng mới mỗi ngày.
      </p>

      <a
        href="/sponsor"
        className="block w-full py-2 border border-accent/40 text-accent hover:bg-accent hover:text-white
                   rounded-xl text-xs font-semibold transition-all"
      >
        Đăng sponsor →
      </a>
    </div>
  )
}

// ── SPONSOR PAGE SECTION ──────────────────────────────────────────────────────
export function SponsorSection() {
  const slots = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      tier: 'Gold Sponsor',
      tierColor: 'text-yellow-300 bg-yellow-400/10 border-yellow-400/25',
      title: 'Banner Top-of-Page',
      desc: 'Vị trí nổi bật nhất — hiển thị trên tất cả trang. Tỉ lệ click ~2.5% với audience lập trình viên.',
      price: '$200 / tháng',
      cta: 'Đặt slot ngay',
      href: 'mailto:sponsor@coursehunt.io?subject=Gold Sponsor',
    },
    {
      icon: <Star className="w-5 h-5" />,
      tier: 'Featured Course',
      tierColor: 'text-accent bg-accent/10 border-accent/25',
      title: 'Đẩy khóa học lên TOP',
      desc: 'Badge "Đề xuất" + vị trí đầu trang kết quả. Tăng enrollment ~300% so với vị trí thường.',
      price: '$60 / tháng / slot',
      cta: 'Mua slot',
      href: 'mailto:sponsor@coursehunt.io?subject=Featured Course Slot',
    },
    {
      icon: <Mail className="w-5 h-5" />,
      tier: 'Newsletter',
      tierColor: 'text-rose-brand bg-rose-brand/10 border-rose-brand/25',
      title: 'Email Daily Digest',
      desc: 'Gửi ưu đãi đến 12,000+ subscriber mỗi ngày. Open rate 38% — audience chủ động tìm khóa học.',
      price: '$80 / email',
      cta: 'Hỏi báo giá',
      href: 'mailto:sponsor@coursehunt.io?subject=Newsletter Sponsor',
    },
    {
      icon: <Users className="w-5 h-5" />,
      tier: 'Sidebar',
      tierColor: 'text-emerald-brand bg-emerald-brand/10 border-emerald-brand/25',
      title: 'Banner Sidebar 300×250',
      desc: 'Hiển thị cố định trên sidebar toàn site. Phù hợp cho SaaS tools, bootcamp, phần mềm dev.',
      price: '$80 / tháng',
      cta: 'Đặt ngay',
      href: 'mailto:sponsor@coursehunt.io?subject=Sidebar Banner',
    },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <div className="text-center mb-10">
        <h2 className="font-display text-2xl font-bold mb-3">
          Tiếp cận <span className="text-gradient">47K+ developer</span> học mỗi ngày
        </h2>
        <p className="text-gray-400 max-w-lg mx-auto text-sm leading-relaxed">
          Audience chất lượng cao — lập trình viên, designer, marketer đang tích cực upskill.
          CTR trung bình <strong className="text-gray-200">2–4%</strong> tùy vị trí.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {slots.map(slot => (
          <div key={slot.tier}
            className="bg-bg-card border border-bg-border rounded-2xl p-5 flex flex-col gap-3
                       hover:border-accent/30 transition-all group">
            <div>
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1
                               rounded-full border tracking-wider mb-3 ${slot.tierColor}`}>
                {slot.icon}
                {slot.tier.toUpperCase()}
              </span>
              <h3 className="font-display font-semibold text-base mb-1.5">{slot.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{slot.desc}</p>
            </div>
            <div className="mt-auto pt-3 border-t border-bg-border">
              <p className="font-display font-bold text-lg text-accent mb-3">{slot.price}</p>
              <a
                href={slot.href}
                className="block text-center py-2 bg-bg-surface border border-bg-border hover:border-accent/50
                           hover:text-accent rounded-xl text-xs font-semibold transition-all"
              >
                {slot.cta}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Stats bar */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Monthly visitors', value: '47K+' },
          { label: 'Email subscribers', value: '12K+' },
          { label: 'Avg. session', value: '4m 20s' },
          { label: 'Avg. CTR', value: '2.8%' },
        ].map(stat => (
          <div key={stat.label} className="bg-bg-card border border-bg-border rounded-xl p-4 text-center">
            <p className="font-display text-2xl font-bold text-accent">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
