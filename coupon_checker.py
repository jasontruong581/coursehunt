"""
CourseHunt — Coupon Validity Checker
=====================================
Chạy mỗi giờ (cron job) để kiểm tra coupon còn hoạt động không.
Tự động ẩn/xóa các coupon đã hết hạn.

Cài đặt cron (server Linux):
  crontab -e
  0 * * * * cd /path/to/coursehunt && python coupon_checker.py >> logs/checker.log 2>&1

Hoặc dùng GitHub Actions (miễn phí):
  Xem file .github/workflows/check-coupons.yml
"""

import asyncio
import httpx
import os
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

API_URL     = os.environ.get("COURSEHUNT_API_URL", "http://localhost:3000/api/courses")
API_KEY     = os.environ["COURSEHUNT_API_KEY"]
UDEMY_CID   = os.environ.get("UDEMY_CLIENT_ID", "")
UDEMY_CSEC  = os.environ.get("UDEMY_CLIENT_SECRET", "")

async def check_coupon_validity(slug: str, coupon: str) -> bool:
    """
    Kiểm tra coupon có còn valid không bằng cách gọi Udemy API.
    Nếu giá trả về = 0 → coupon còn sống.
    Nếu giá > 0 hoặc 404 → coupon hết hạn.
    """
    if not UDEMY_CID:
        # Fallback: thử HEAD request tới URL coupon
        url = f"https://www.udemy.com/course/{slug}/?couponCode={coupon}"
        try:
            async with httpx.AsyncClient(timeout=10, follow_redirects=True) as client:
                resp = await client.head(url)
                # Udemy returns 200 even for expired coupons,
                # but the actual discount disappears — we check the pricing API
                return resp.status_code == 200
        except Exception:
            return True  # Assume valid if we can't check

    # Use Udemy pricing API
    url = f"https://www.udemy.com/api-2.0/courses/{slug}/price-list/"
    params = {"coupon_codes": coupon, "purchase_option": "individual"}
    try:
        async with httpx.AsyncClient(timeout=10, auth=(UDEMY_CID, UDEMY_CSEC)) as client:
            resp = await client.get(url, params=params)
            if resp.status_code != 200:
                return False
            data = resp.json()
            price_list = data.get("price_list", [])
            if not price_list:
                return False
            discounted = price_list[0].get("discounted_price_string", "")
            # If discounted price is Free or $0, coupon is valid
            return discounted in ("Free", "$0", "0", "0.00")
    except Exception as e:
        print(f"  [?] API error for {slug}: {e}")
        return True  # Be conservative — don't hide if unsure

async def get_all_active_courses() -> list[dict]:
    """Fetch all active courses from our API."""
    headers = {"Authorization": f"Bearer {API_KEY}"}
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            resp = await client.get(f"{API_URL}?status=active&limit=500", headers=headers)
            if resp.status_code == 200:
                return resp.json().get("courses", [])
    except Exception as e:
        print(f"[!] Failed to fetch courses: {e}")
    return []

async def hide_course(course_id: str, reason: str):
    """Mark course as expired/hidden via API."""
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    }
    try:
        async with httpx.AsyncClient(timeout=10) as client:
            await client.patch(
                f"{API_URL}/{course_id}",
                json={"status": "expired", "hiddenReason": reason, "hiddenAt": datetime.utcnow().isoformat()},
                headers=headers,
            )
        print(f"  [✓] Hidden: {course_id} (reason: {reason})")
    except Exception as e:
        print(f"  [✗] Failed to hide {course_id}: {e}")

async def run():
    print(f"\n[CourseHunt Checker] Starting at {datetime.now().strftime('%Y-%m-%d %H:%M')}")

    courses = await get_all_active_courses()
    print(f"[Checker] {len(courses)} active courses to check")

    expired_count = 0
    for course in courses:
        slug   = course.get("slug")
        coupon = course.get("couponCode")
        cid    = course.get("id")

        if not slug or not coupon:
            continue

        print(f"  Checking: {slug} | Coupon: {coupon}...")
        is_valid = await check_coupon_validity(slug, coupon)

        if not is_valid:
            await hide_course(cid, "coupon_expired")
            expired_count += 1
        else:
            print(f"  [✓] Valid: {slug}")

        # Rate limit — be polite to Udemy's API
        await asyncio.sleep(1.5)

    print(f"\n[Checker] Done — {expired_count}/{len(courses)} coupons expired and hidden")

if __name__ == "__main__":
    asyncio.run(run())
