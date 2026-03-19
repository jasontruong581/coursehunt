export type CourseCategory =
  | 'dev' | 'design' | 'business' | 'marketing' | 'data' | 'english' | 'photography' | 'health'

export type CourseType = 'free' | 'coupon'

export type MembershipTier = 'free' | 'pro' | 'team'

export interface Course {
  id: string
  slug: string
  title: string
  instructor: string
  category: CourseCategory
  categoryLabel: string
  emoji: string
  description: string
  rating: number
  reviewCount: string
  studentCount: string
  originalPrice: number
  currency: string
  type: CourseType
  couponCode: string
  expiresAt: Date | null            // null = permanent free
  affiliateUrl: string
  thumbnailUrl?: string
  isFeatured: boolean               // paid slot
  isHot: boolean
  isNew: boolean
  source: 'telegram' | 'manual' | 'api'
  addedAt: Date
}

export interface SponsorSlot {
  id: string
  tier: 'gold' | 'silver' | 'newsletter' | 'sidebar'
  companyName: string
  tagline: string
  ctaText: string
  ctaUrl: string
  logoUrl?: string
  isActive: boolean
}

export interface MembershipPlan {
  id: MembershipTier
  name: string
  price: number
  currency: string
  billingPeriod: 'month' | 'year'
  features: string[]
  isPopular?: boolean
}

// ── MOCK DATA ─────────────────────────────────────────────────────────────────

export const COURSES: Course[] = [
  {
    id: 'c001', slug: 'python-bootcamp-zero-hero',
    title: 'The Complete Python Bootcamp: Zero to Hero in Python',
    instructor: 'Jose Portilla', category: 'dev', categoryLabel: 'Lập trình',
    emoji: '🐍',
    description: 'Học Python từ đầu đến nâng cao — OOP, data science, automation, web scraping. Dự án thực tế ở mỗi section.',
    rating: 4.6, reviewCount: '435K', studentCount: '1.2M',
    originalPrice: 94.99, currency: 'USD', type: 'free', couponCode: 'PYFREE2024',
    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/complete-python-bootcamp/?couponCode=PYFREE2024&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: true, isHot: true, isNew: false, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c002', slug: 'react-complete-guide-2024',
    title: 'React – The Complete Guide 2024 (incl. Redux & Next.js)',
    instructor: 'Maximilian S.', category: 'dev', categoryLabel: 'Lập trình',
    emoji: '⚛️',
    description: 'Khóa học React.js đầy đủ nhất — Hooks, Context, Redux Toolkit, React Router 6, Next.js và 3 dự án lớn.',
    rating: 4.7, reviewCount: '198K', studentCount: '680K',
    originalPrice: 94.99, currency: 'USD', type: 'free', couponCode: 'REACTFREE24',
    expiresAt: new Date(Date.now() + 6 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/?couponCode=REACTFREE24&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: true, isNew: true, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c003', slug: 'ui-ux-figma-bootcamp',
    title: 'UI/UX Design Bootcamp with Figma 2024 – Complete Guide',
    instructor: 'Daniel Walter Scott', category: 'design', categoryLabel: 'Thiết kế',
    emoji: '🎨',
    description: 'Thiết kế UI/UX chuyên nghiệp với Figma — wireframe, prototype, design system, handoff cho developer.',
    rating: 4.8, reviewCount: '89K', studentCount: '320K',
    originalPrice: 84.99, currency: 'USD', type: 'free', couponCode: 'FIGMA100',
    expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/figma-ux-ui/?couponCode=FIGMA100&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: true, isHot: false, isNew: true, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c004', slug: 'machine-learning-az',
    title: 'Machine Learning A-Z: AI, Python & R + ChatGPT Bonus 2024',
    instructor: 'Kirill Eremenko', category: 'data', categoryLabel: 'Data & AI',
    emoji: '🤖',
    description: 'Học ML từ Linear Regression đến Deep Learning — Python & R, dataset thực tế, giải thích bằng trực quan.',
    rating: 4.5, reviewCount: '175K', studentCount: '940K',
    originalPrice: 94.99, currency: 'USD', type: 'free', couponCode: 'MLFREE2024',
    expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/machinelearning/?couponCode=MLFREE2024&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: true, isNew: false, source: 'api', addedAt: new Date(),
  },
  {
    id: 'c005', slug: 'digital-marketing-12-in-1',
    title: 'The Complete Digital Marketing Course – 12 Courses in 1',
    instructor: 'Rob Percival', category: 'marketing', categoryLabel: 'Marketing',
    emoji: '📣',
    description: 'SEO, Google Ads, Facebook Ads, Email Marketing, Social Media, YouTube và 6 lĩnh vực khác trong 1 khoá.',
    rating: 4.4, reviewCount: '220K', studentCount: '810K',
    originalPrice: 109.99, currency: 'USD', type: 'coupon', couponCode: 'DIGI90',
    expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/learn-digital-marketing-course/?couponCode=DIGI90&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: false, isNew: false, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c006', slug: 'web-developer-bootcamp-2024',
    title: 'The Web Developer Bootcamp 2024 – HTML CSS JS Node React',
    instructor: 'Colt Steele', category: 'dev', categoryLabel: 'Lập trình',
    emoji: '🌐',
    description: 'Fullstack từ HTML/CSS đến Node.js, MongoDB và React. Khóa phổ biến nhất trên Udemy — 30 dự án thực tế.',
    rating: 4.7, reviewCount: '312K', studentCount: '752K',
    originalPrice: 94.99, currency: 'USD', type: 'coupon', couponCode: 'WEBDEV87',
    expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/the-web-developer-bootcamp/?couponCode=WEBDEV87&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: true, isHot: false, isNew: false, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c007', slug: 'mba-1-course',
    title: 'An Entire MBA in 1 Course: Award Winning Business School',
    instructor: 'Chris Haroun', category: 'business', categoryLabel: 'Kinh doanh',
    emoji: '💼',
    description: 'Finance, Marketing, Strategy, Leadership và Entrepreneurship — toàn bộ kiến thức MBA trong 1 khóa học.',
    rating: 4.5, reviewCount: '115K', studentCount: '480K',
    originalPrice: 84.99, currency: 'USD', type: 'free', couponCode: 'MBAFREE24',
    expiresAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/an-entire-mba-in-1-courseaward-winning-business-school-2019/?couponCode=MBAFREE24&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: false, isNew: false, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c008', slug: 'chatgpt-ai-masterclass',
    title: 'ChatGPT & AI Tools Masterclass: 50+ Practical Use Cases',
    instructor: 'Bryan Guerra', category: 'data', categoryLabel: 'Data & AI',
    emoji: '🧠',
    description: 'Tận dụng ChatGPT, Midjourney, Claude và 30+ AI tools cho marketing, coding, copywriting và kinh doanh.',
    rating: 4.4, reviewCount: '28K', studentCount: '95K',
    originalPrice: 64.99, currency: 'USD', type: 'free', couponCode: 'AIFREE24',
    expiresAt: new Date(Date.now() + 18 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/chatgpt-masterclass/?couponCode=AIFREE24&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: false, isNew: true, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c009', slug: 'seo-complete-training',
    title: 'SEO 2024: Complete SEO Training + SEO for WordPress Sites',
    instructor: 'Brad Hussey', category: 'marketing', categoryLabel: 'Marketing',
    emoji: '🔍',
    description: 'Keyword research, On-page SEO, Technical SEO, Link building và WordPress SEO từ A đến Z.',
    rating: 4.5, reviewCount: '48K', studentCount: '190K',
    originalPrice: 84.99, currency: 'USD', type: 'free', couponCode: 'SEO2024',
    expiresAt: new Date(Date.now() + 22 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/seo-training/?couponCode=SEO2024&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: false, isNew: false, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c010', slug: 'photoshop-essentials',
    title: 'Adobe Photoshop CC – Essentials Training Course 2024',
    instructor: 'Daniel Walter Scott', category: 'design', categoryLabel: 'Thiết kế',
    emoji: '🖼️',
    description: 'Học Photoshop từ A đến Z — layers, masks, retouching, photo manipulation, xuất file web và print.',
    rating: 4.7, reviewCount: '94K', studentCount: '400K',
    originalPrice: 84.99, currency: 'USD', type: 'coupon', couponCode: 'PS85OFF',
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/photoshop-essentials/?couponCode=PS85OFF&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: false, isNew: false, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c011', slug: 'english-grammar-launch',
    title: 'English Grammar Launch: Upgrade Your Speaking & Writing',
    instructor: 'Mark Studer', category: 'english', categoryLabel: 'Tiếng Anh',
    emoji: '🌍',
    description: 'Nâng cấp ngữ pháp tiếng Anh — từ basic đến advanced. Phương pháp tự nhiên, bài tập và kiểm tra tích hợp.',
    rating: 4.5, reviewCount: '62K', studentCount: '310K',
    originalPrice: 54.99, currency: 'USD', type: 'free', couponCode: 'ENGFREE24',
    expiresAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/english-grammar-launch/?couponCode=ENGFREE24&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: false, isHot: false, isNew: false, source: 'telegram', addedAt: new Date(),
  },
  {
    id: 'c012', slug: 'startup-entrepreneurship',
    title: 'Entrepreneurship: Startup to Success — Full Business Guide',
    instructor: 'Patrick Bosworth', category: 'business', categoryLabel: 'Kinh doanh',
    emoji: '🚀',
    description: 'Từ ý tưởng đến startup thành công — Validation, Fundraising, Team building, Growth hacking và scaling.',
    rating: 4.6, reviewCount: '31K', studentCount: '145K',
    originalPrice: 74.99, currency: 'USD', type: 'coupon', couponCode: 'START81',
    expiresAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    affiliateUrl: 'https://www.udemy.com/course/startup/?couponCode=START81&ranMID=39197&ranEAID=REPLACE_WITH_YOUR_ID',
    isFeatured: true, isHot: false, isNew: true, source: 'manual', addedAt: new Date(),
  },
]

export const SPONSOR_SLOTS: SponsorSlot[] = [
  {
    id: 'sp001', tier: 'gold',
    companyName: 'KodeKloud', tagline: 'Master DevOps & Cloud — $0 first month',
    ctaText: 'Dùng thử miễn phí', ctaUrl: 'https://kodekloud.com',
    isActive: true,
  },
  {
    id: 'sp002', tier: 'newsletter',
    companyName: 'Kyna.vn', tagline: 'Học lập trình & thiết kế — Giảm 30% tháng này',
    ctaText: 'Xem ưu đãi', ctaUrl: 'https://kyna.vn',
    isActive: true,
  },
]

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'free', name: 'Free',
    price: 0, currency: 'USD', billingPeriod: 'month',
    features: [
      'Xem tất cả khóa học miễn phí',
      'Copy coupon không giới hạn',
      'Thông báo hàng ngày (email)',
    ],
  },
  {
    id: 'pro', name: 'Pro',
    price: 4.99, currency: 'USD', billingPeriod: 'month',
    isPopular: true,
    features: [
      'Tất cả tính năng Free',
      'Thông báo Telegram tức thì khi có deal mới',
      'Lọc theo giảng viên yêu thích',
      'Lịch sử khóa học đã lấy',
      'Xem trước coupon sắp hết hạn',
      'Không hiển thị quảng cáo',
    ],
  },
  {
    id: 'team', name: 'Team',
    price: 14.99, currency: 'USD', billingPeriod: 'month',
    features: [
      'Tất cả tính năng Pro (5 thành viên)',
      'Dashboard theo dõi tiến độ nhóm',
      'Đề xuất lộ trình học theo mục tiêu',
      'Ưu tiên hỗ trợ qua Telegram',
      'Báo cáo chi tiết hàng tháng',
      'API access để tích hợp nội bộ',
    ],
  },
]

// ── HELPERS ──────────────────────────────────────────────────────────────────

export function getExpiresLabel(date: Date | null): string {
  if (!date) return 'Vĩnh viễn'
  const diff = date.getTime() - Date.now()
  if (diff < 0) return 'Đã hết hạn'
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(hours / 24)
  if (days >= 1) return `Còn ${days} ngày`
  return `Còn ${hours} giờ`
}

export function getDiscountPercent(original: number, type: CourseType): number {
  if (type === 'free') return 100
  // coupon average ~85-90% off in typical deals
  return 90
}

export function getAffiliateUrl(course: Course): string {
  // Replace REPLACE_WITH_YOUR_ID with your real Udemy affiliate tracking ID
  return course.affiliateUrl
}

export const CATEGORIES: { id: string; label: string; emoji: string; count: number }[] = [
  { id: 'all', label: 'Tất cả', emoji: '📚', count: 124 },
  { id: 'dev', label: 'Lập trình', emoji: '💻', count: 48 },
  { id: 'design', label: 'Thiết kế', emoji: '🎨', count: 21 },
  { id: 'business', label: 'Kinh doanh', emoji: '💼', count: 19 },
  { id: 'marketing', label: 'Marketing', emoji: '📣', count: 17 },
  { id: 'data', label: 'Data & AI', emoji: '🤖', count: 11 },
  { id: 'english', label: 'Tiếng Anh', emoji: '🌍', count: 8 },
]
