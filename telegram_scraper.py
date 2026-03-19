"""
CourseHunt — Telegram Bot Scraper
===================================
Tự động lấy link Udemy + coupon từ các Telegram channels,
sau đó gọi API của website để thêm khóa học tự động.

Requirements:
  pip install telethon httpx python-dotenv

Setup:
  1. Tạo Telegram App tại https://my.telegram.org/apps
  2. Copy API_ID, API_HASH vào .env
  3. Thêm Udemy Affiliate ID vào .env
  4. Chạy: python telegram_scraper.py
"""

import asyncio
import re
import os
import httpx
from datetime import datetime, timezone
from telethon import TelegramClient, events
from dotenv import load_dotenv

load_dotenv()

# ── CONFIG ────────────────────────────────────────────────────────────────────
API_ID       = int(os.environ["TELEGRAM_API_ID"])
API_HASH     = os.environ["TELEGRAM_API_HASH"]
BOT_TOKEN    = os.environ.get("TELEGRAM_BOT_TOKEN")      # optional
AFFILIATE_ID = os.environ["UDEMY_AFFILIATE_ID"]           # ranEAID từ Udemy Partners
SITE_API_KEY = os.environ["COURSEHUNT_API_KEY"]
SITE_API_URL = os.environ.get("COURSEHUNT_API_URL", "http://localhost:3000/api/courses")

# Telegram channels để monitor (thêm username không có @)
CHANNELS_TO_WATCH = [
    "udemyfreecourses",
    "udemycoupons",
    "freeudemycourses",
    "courseraCoupons",
    # thêm channel của bạn...
]

# ── REGEX ─────────────────────────────────────────────────────────────────────
UDEMY_URL_RE = re.compile(
    r"https?://(?:www\.)?udemy\.com/course/([\w-]+)/?(?:\?couponCode=([\w]+))?",
    re.IGNORECASE
)
COUPON_CODE_RE = re.compile(
    r"(?:coupon|code|mã)[\s:=]+([A-Z0-9]{4,20})", re.IGNORECASE
)
PRICE_RE = re.compile(r"\$(\d+(?:\.\d{2})?)")
RATING_RE = re.compile(r"(\d\.\d)\s*(?:stars?|★|⭐)")
STUDENTS_RE = re.compile(r"([\d,]+[KMk]?)\s*(?:students?|học viên)")

# ── UDEMY API ─────────────────────────────────────────────────────────────────
UDEMY_CLIENT_ID = os.environ.get("UDEMY_CLIENT_ID", "")
UDEMY_CLIENT_SECRET = os.environ.get("UDEMY_CLIENT_SECRET", "")

async def fetch_course_details(slug: str) -> dict | None:
    """
    Gọi Udemy API để lấy thông tin khóa học (rating, title, price...).
    Cần đăng ký tại https://www.udemy.com/developers/affiliate/
    """
    if not UDEMY_CLIENT_ID:
        return None
    url = f"https://www.udemy.com/api-2.0/courses/{slug}/"
    params = {
        "fields[course]": "title,headline,rating,num_reviews,num_subscribers,price,discount_price,image_240x135"
    }
    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(
                url, params=params,
                auth=(UDEMY_CLIENT_ID, UDEMY_CLIENT_SECRET)
            )
            if resp.status_code == 200:
                return resp.json()
    except Exception as e:
        print(f"[Udemy API] Error for {slug}: {e}")
    return None

# ── AFFILIATE LINK BUILDER ────────────────────────────────────────────────────
def build_affiliate_url(slug: str, coupon: str) -> str:
    base = f"https://www.udemy.com/course/{slug}/"
    params = f"?couponCode={coupon}&ranMID=39197&ranEAID={AFFILIATE_ID}&ranSiteID=JVFxdTr9V80-XXXXX"
    return base + params

# ── MESSAGE PARSER ────────────────────────────────────────────────────────────
def parse_message(text: str) -> dict | None:
    """Extract course data from a Telegram message."""
    match = UDEMY_URL_RE.search(text)
    if not match:
        return None

    slug   = match.group(1)
    coupon = match.group(2)  # coupon từ URL

    # Nếu URL không có coupon, tìm trong text
    if not coupon:
        code_match = COUPON_CODE_RE.search(text)
        coupon = code_match.group(1).upper() if code_match else "FREE"

    # Tìm giá gốc
    prices = PRICE_RE.findall(text)
    original_price = float(prices[0]) if prices else 0.0

    # Rating
    r_match = RATING_RE.search(text)
    rating = float(r_match.group(1)) if r_match else None

    # Students
    s_match = STUDENTS_RE.search(text)
    student_count = s_match.group(1) if s_match else None

    return {
        "slug": slug,
        "couponCode": coupon,
        "affiliateUrl": build_affiliate_url(slug, coupon),
        "originalPrice": original_price,
        "rating": rating,
        "studentCount": student_count,
        "type": "free" if original_price > 0 and coupon else "free",
        "source": "telegram",
        "rawText": text[:500],  # store for manual review
    }

# ── SITE API ──────────────────────────────────────────────────────────────────
async def submit_to_site(data: dict) -> bool:
    """POST khóa học mới vào Next.js API route."""
    headers = {
        "Authorization": f"Bearer {SITE_API_KEY}",
        "Content-Type": "application/json",
    }
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            resp = await client.post(SITE_API_URL, json=data, headers=headers)
            if resp.status_code in (200, 201):
                print(f"[✓] Submitted: {data['slug']} (coupon: {data['couponCode']})")
                return True
            else:
                print(f"[✗] Failed {resp.status_code}: {resp.text[:200]}")
    except Exception as e:
        print(f"[✗] API error: {e}")
    return False

# ── TELEGRAM CLIENT ───────────────────────────────────────────────────────────
async def run():
    client = TelegramClient("coursehunt_session", API_ID, API_HASH)
    await client.start()
    print("[CourseHunt Bot] Đang lắng nghe Telegram channels...")

    @client.on(events.NewMessage(chats=CHANNELS_TO_WATCH))
    async def handle_message(event):
        text = event.raw_text or ""
        parsed = parse_message(text)
        if not parsed:
            return

        print(f"[+] Tìm thấy: {parsed['slug']} | Coupon: {parsed['couponCode']}")

        # Enrich với Udemy API nếu thiếu thông tin
        if not parsed["rating"] or not parsed["studentCount"]:
            details = await fetch_course_details(parsed["slug"])
            if details:
                parsed["title"]        = details.get("title")
                parsed["rating"]       = details.get("rating")
                parsed["studentCount"] = str(details.get("num_subscribers", ""))
                parsed["reviewCount"]  = str(details.get("num_reviews", ""))
                parsed["thumbnail"]    = details.get("image_240x135")
                if not parsed["originalPrice"]:
                    price_str = details.get("price", "0")
                    parsed["originalPrice"] = float(re.sub(r"[^\d.]", "", str(price_str)) or 0)

        await submit_to_site(parsed)

    await client.run_until_disconnected()

# ── MANUAL BATCH MODE ─────────────────────────────────────────────────────────
async def batch_scrape_channel(channel: str, limit: int = 200):
    """Scrape lịch sử tin nhắn của 1 channel (dùng lần đầu)."""
    client = TelegramClient("coursehunt_session", API_ID, API_HASH)
    await client.start()
    print(f"[Batch] Đang scrape @{channel}...")
    count = 0
    async for msg in client.iter_messages(channel, limit=limit):
        if not msg.text:
            continue
        parsed = parse_message(msg.text)
        if parsed:
            ok = await submit_to_site(parsed)
            if ok:
                count += 1
            await asyncio.sleep(0.5)  # Rate limit

    print(f"[Batch] Xong — đã import {count} khóa học từ @{channel}")
    await client.disconnect()

if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "batch":
        channel = sys.argv[2] if len(sys.argv) > 2 else CHANNELS_TO_WATCH[0]
        limit   = int(sys.argv[3]) if len(sys.argv) > 3 else 200
        asyncio.run(batch_scrape_channel(channel, limit))
    else:
        asyncio.run(run())
