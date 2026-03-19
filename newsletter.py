"""
CourseHunt — Daily Newsletter (via Resend)
==========================================
Gửi email digest hàng ngày cho subscribers.
Chạy lúc 8h sáng mỗi ngày qua GitHub Actions cron.

Resend free: 100 emails/ngày, 3,000/tháng — đủ ban đầu.
Khi có 10K+ subscribers: chuyển sang Mailgun ($0.80/1000).

pip install resend httpx python-dotenv
"""

import os
import asyncio
import httpx
from datetime import datetime, timezone
from dotenv import load_dotenv

load_dotenv()

RESEND_API_KEY  = os.environ["RESEND_API_KEY"]
API_URL         = os.environ.get("COURSEHUNT_API_URL", "http://localhost:3000")
API_KEY         = os.environ["COURSEHUNT_API_KEY"]
FROM_EMAIL      = os.environ.get("EMAIL_FROM", "deals@coursehunt.io")
SITE_URL        = os.environ.get("NEXTAUTH_URL", "https://coursehunt.io")

def render_course_html(course: dict) -> str:
    price_label = "🆓 MIỄN PHÍ" if course.get("type") == "free" else f"💰 {course.get('discountedPrice', '-90%')}"
    expires = course.get("expiresLabel", "Sắp hết hạn")

    return f"""
    <tr>
      <td style="padding: 12px 0; border-bottom: 1px solid #1e1e2e;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td width="48" style="vertical-align: top; font-size: 28px; padding-right: 12px;">
              {course.get('emoji', '📚')}
            </td>
            <td style="vertical-align: top;">
              <p style="margin: 0 0 4px; font-family: sans-serif; font-size: 14px; font-weight: 600; color: #e2e4ef;">
                {course.get('title', '')}
              </p>
              <p style="margin: 0 0 8px; font-size: 12px; color: #6b7280;">
                {course.get('instructor', '')} · {course.get('rating', '')}⭐ ({course.get('reviewCount', '')} đánh giá)
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right: 8px;">
                    <span style="font-size: 12px; font-weight: 700; color: #00d68f;">{price_label}</span>
                  </td>
                  <td style="padding-right: 8px;">
                    <span style="font-size: 11px; background: #1e1e2e; color: #a78bfa; padding: 2px 6px; border-radius: 4px; font-family: monospace;">
                      {course.get('couponCode', '')}
                    </span>
                  </td>
                  <td>
                    <span style="font-size: 11px; color: #fbbf24;">⏰ {expires}</span>
                  </td>
                </tr>
              </table>
            </td>
            <td width="80" style="vertical-align: middle; text-align: right;">
              <a href="{SITE_URL}/courses/{course.get('slug', '')}" 
                 style="display: inline-block; background: #7c6dfa; color: white; font-size: 11px; 
                        font-weight: 600; padding: 6px 12px; border-radius: 8px; text-decoration: none;">
                Lấy ngay
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    """

def build_email_html(courses: list[dict], date_str: str) -> str:
    courses_html = "".join(render_course_html(c) for c in courses[:10])  # Top 10

    return f"""
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background: #09090f; font-family: -apple-system, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 24px 16px;">

    <!-- Header -->
    <div style="text-align: center; padding: 24px 0 20px;">
      <p style="margin: 0; font-size: 22px; font-weight: 800; color: #e2e4ef;">
        ⚡ Course<span style="color: #7c6dfa">Hunt</span>
      </p>
      <p style="margin: 6px 0 0; font-size: 13px; color: #6b7280;">
        Deal ngày {date_str} — {len(courses)} khóa học mới
      </p>
    </div>

    <!-- Alert bar -->
    <div style="background: rgba(124,109,250,0.1); border: 1px solid rgba(124,109,250,0.25);
                border-radius: 10px; padding: 12px 16px; text-align: center; margin-bottom: 20px;">
      <p style="margin: 0; font-size: 13px; color: #a78bfa;">
        🔥 <strong>{sum(1 for c in courses if c.get('type') == 'free')} khóa học FREE hôm nay</strong> — 
        Coupon có thể hết bất kỳ lúc nào!
      </p>
    </div>

    <!-- Courses -->
    <div style="background: #111118; border: 1px solid #222232; border-radius: 14px; padding: 16px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        {courses_html}
      </table>
    </div>

    <!-- View all CTA -->
    <div style="text-align: center; padding: 24px 0 16px;">
      <a href="{SITE_URL}" 
         style="display: inline-block; background: #7c6dfa; color: white; font-weight: 600;
                padding: 12px 28px; border-radius: 10px; text-decoration: none; font-size: 14px;">
        Xem tất cả {len(courses)} deal hôm nay →
      </a>
    </div>

    <!-- Sponsor slot in email -->
    <div style="background: #111118; border: 1px solid #222232; border-radius: 12px; 
                padding: 16px; text-align: center; margin: 8px 0 20px;">
      <p style="margin: 0 0 4px; font-size: 10px; color: #4b5563; letter-spacing: 1px;">SPONSORED</p>
      <p style="margin: 0; font-size: 13px; color: #9ca3af;">
        Khoảng trắng này có thể là quảng cáo của bạn — 
        <a href="{SITE_URL}/sponsor" style="color: #7c6dfa;">$80/email</a>
      </p>
    </div>

    <!-- Footer -->
    <div style="text-align: center; padding-top: 16px; border-top: 1px solid #1e1e2e;">
      <p style="margin: 0 0 8px; font-size: 11px; color: #4b5563;">
        Bạn nhận email này vì đã đăng ký CourseHunt newsletter.
      </p>
      <p style="margin: 0; font-size: 11px; color: #4b5563;">
        <a href="{SITE_URL}/unsubscribe?email={{{{email}}}}" style="color: #6b7280;">Huỷ đăng ký</a>
        · <a href="{SITE_URL}" style="color: #6b7280;">Trang chủ</a>
        · <a href="{SITE_URL}/sponsor" style="color: #6b7280;">Sponsor</a>
      </p>
    </div>

  </div>
</body>
</html>
"""

async def get_todays_courses() -> list[dict]:
    """Fetch today's top courses from API."""
    headers = {"Authorization": f"Bearer {API_KEY}"}
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            resp = await client.get(f"{API_URL}/api/courses?sort=newest&limit=10", headers=headers)
            if resp.status_code == 200:
                return resp.json().get("courses", [])
    except Exception as e:
        print(f"[Newsletter] Failed to fetch courses: {e}")
    return []

async def get_subscribers() -> list[str]:
    """Fetch all active email subscribers."""
    headers = {"Authorization": f"Bearer {API_KEY}"}
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            resp = await client.get(f"{API_URL}/api/subscribers", headers=headers)
            if resp.status_code == 200:
                return [s["email"] for s in resp.json().get("subscribers", [])]
    except Exception:
        pass
    # Fallback test list
    return [os.environ.get("TEST_EMAIL", "admin@coursehunt.io")]

async def send_newsletter(emails: list[str], html: str, subject: str):
    """Batch send via Resend API."""
    async with httpx.AsyncClient(timeout=30) as client:
        for i, email in enumerate(emails):
            resp = await client.post(
                "https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json"},
                json={
                    "from": f"CourseHunt Deals <{FROM_EMAIL}>",
                    "to": [email],
                    "subject": subject,
                    "html": html.replace("{{email}}", email),
                    "tags": [{"name": "type", "value": "daily_digest"}],
                },
            )
            if resp.status_code == 200:
                print(f"  [✓] Sent to {email}")
            else:
                print(f"  [✗] Failed {email}: {resp.text[:100]}")

            # Resend free tier: 2 emails/second
            if i % 2 == 1:
                await asyncio.sleep(1)

async def run():
    today = datetime.now(timezone.utc).strftime("%d/%m/%Y")
    print(f"\n[Newsletter] Sending daily digest for {today}")

    courses = await get_todays_courses()
    if not courses:
        print("[Newsletter] No courses found — skipping")
        return

    subscribers = await get_subscribers()
    print(f"[Newsletter] {len(courses)} courses, {len(subscribers)} subscribers")

    free_count = sum(1 for c in courses if c.get("type") == "free")
    subject = f"🔥 {free_count} khóa học FREE hôm nay [{today}] — CourseHunt"
    html    = build_email_html(courses, today)

    await send_newsletter(subscribers, html, subject)
    print(f"[Newsletter] Done — sent to {len(subscribers)} subscribers")

if __name__ == "__main__":
    asyncio.run(run())
