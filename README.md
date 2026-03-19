# 🎯 CourseHunt — Udemy Course Aggregator

> Trang web tổng hợp khóa học Udemy free & giảm giá,
> kiếm tiền qua Affiliate, Sponsor và Membership.

## 🗂 Cấu trúc dự án

```
coursehunt/
├── app/
│   ├── page.tsx              # Trang chủ (listing + filters)
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       └── courses/route.ts  # REST API endpoint
├── components/
│   ├── layout/
│   │   └── Navbar.tsx        # Header + search
│   ├── course/
│   │   └── CourseCard.tsx    # Card khóa học
│   └── monetization/
│       ├── SponsorBlocks.tsx # Banner, sidebar, sponsor page
│       └── MembershipPricing.tsx  # Pricing plans
├── lib/
│   └── data.ts               # Types + mock data + helpers
├── telegram_scraper.py       # Bot lấy deal từ Telegram
├── .env.example              # Template biến môi trường
└── tailwind.config.js
```

---

## 🚀 Quick Start

### 1. Cài dependencies

```bash
cd coursehunt
npm install
npm run dev   # localhost:3000
```

### 2. Setup môi trường

```bash
cp .env.example .env.local
# Điền các key vào .env.local
```

### 3. Chạy Telegram scraper

```bash
pip install telethon httpx python-dotenv

# Scrape lịch sử (lần đầu chạy)
python telegram_scraper.py batch udemyfreecourses 500

# Lắng nghe realtime
python telegram_scraper.py
```

---

## 💰 Monetization Setup

### A. Udemy Affiliate (chính)

1. Đăng ký tại **https://partners.udemy.com**
2. Điền thông tin website, chờ approve (1–3 ngày)
3. Copy **Affiliate ID** vào `.env`: `UDEMY_AFFILIATE_ID=...`
4. Tất cả link trong `lib/data.ts` tự động có tracking

**Hoa hồng**: 10–45% trên mỗi purchase qua link của bạn.

### B. Sponsor Slots

Giá đề xuất (bắt đầu thấp để có case study):

| Vị trí | Giá khởi điểm | Tăng khi traffic |
|--------|--------------|-----------------|
| Top banner | $50/tháng | → $200+ |
| Sidebar 300×250 | $30/tháng | → $80+ |
| Featured course | $20/tháng/slot | → $60+ |
| Newsletter | $30/email | → $100+ |

Liên hệ qua **email hoặc Telegram** — đặt link mailto trong `SponsorBlocks.tsx`.

### C. Membership (Stripe)

1. Tạo account tại **https://stripe.com**
2. Tạo 2 Products: Pro ($4.99/mo) + Team ($14.99/mo)
3. Điền Price IDs vào `.env`
4. Cài `@stripe/stripe-js` và `stripe` SDK

```bash
npm install stripe @stripe/stripe-js
```

---

## 🗄 Database (chọn 1)

### Option A: Supabase (đơn giản, free tier tốt)
- 500MB storage + 2GB transfer/tháng free
- PostgreSQL + Row Level Security
- Auto-generated REST API

```bash
npm install @supabase/supabase-js
```

### Option B: Neon (serverless PostgreSQL)
- 3GB free, auto-sleep khi không dùng
- Tương thích Prisma hoàn hảo

```bash
npm install prisma @prisma/client
npx prisma init
```

**Schema tối thiểu:**

```prisma
model Course {
  id            String   @id @default(cuid())
  slug          String   @unique
  title         String?
  instructor    String?
  category      String   @default("dev")
  emoji         String   @default("📚")
  couponCode    String
  affiliateUrl  String
  originalPrice Float    @default(0)
  type          String   @default("free") // "free" | "coupon"
  rating        Float?
  reviewCount   String?
  studentCount  String?
  isFeatured    Boolean  @default(false)
  source        String   @default("telegram")
  expiresAt     DateTime?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```

---

## 📊 Traffic & SEO

### Nguồn traffic miễn phí
1. **Facebook Groups**: "Học lập trình", "UI/UX Vietnam", chia sẻ deal mỗi ngày
2. **Reddit**: r/learnprogramming, r/udemy — đăng deals
3. **Telegram**: Tạo channel riêng, bot tự đăng deal mới
4. **SEO**: Mỗi khóa học = 1 page với URL `/courses/[slug]` — long-tail keywords tốt

### SEO Pages cần tạo
- `/courses/[slug]` — landing page riêng cho mỗi khóa học
- `/category/[cat]` — trang danh mục
- `/sitemap.xml` — tự generate bằng Next.js

---

## 📈 Lộ trình kiếm $1–2K/tháng

| Tháng | Mục tiêu traffic | Hành động chính | Thu nhập |
|-------|----------------|-----------------|---------|
| 1–2 | 5K visit | Deploy, chia sẻ groups | $50–150 |
| 3–4 | 20K visit | SEO pages, newsletter | $300–600 |
| 5–6 | 50K visit | Tìm sponsor đầu tiên | $800–1,500 |
| 7–8 | 80K+ visit | Membership launch | $1,500–3,000 |

---

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **Database**: Supabase (PostgreSQL)
- **Scraper**: Python + Telethon
- **Payment**: Stripe
- **Email**: Resend
- **Analytics**: Plausible / GA4
- **Deploy**: Vercel (free tier đủ ban đầu)

---

## 📞 Liên hệ & Hỗ trợ

- Email sponsor: sponsor@coursehunt.io
- Telegram channel: t.me/coursehunt_vn
- Submit khóa học: /submit

---

*Thay thế `REPLACE_WITH_YOUR_ID` trong affiliate links bằng ID thật của bạn.*
