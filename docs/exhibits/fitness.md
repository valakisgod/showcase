# PULSE — FA/EN

Source: `src/demos/Pulse.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
مدیریت برنامه تمرین، تکمیل ست‌ها و استراحت.

### قابلیت‌های پیاده‌سازی‌شده
اسکوات، شنا و پلانک؛ انتخاب حداقل یک حرکت، ۱ تا ۸ ست، ۱ تا ۵۰ تکرار یا ۱ تا ۱۸۰ ثانیه پلانک؛ تایمر ۳۰، ۶۰، ۹۰ یا ۱۲۰ ثانیه.

### مسیر استفاده
برنامه را تنظیم کنید، با مثبت و منفی ست‌ها را ثبت کنید، تایمر را شروع کنید و پس از تکمیل همه ست‌ها جلسه را ثبت کنید.

### منطق فنی
تغییر تعداد ست، پیشرفت را به سقف جدید محدود می‌کند؛ تغییر تکرار یا ثانیه پیشرفت حرکت را صفر می‌کند. تایمر از زمان پایان واقعی استفاده می‌کند و در تب مخفی به‌روزرسانی را متوقف می‌کند؛ هنگام بازگشت زمان را محاسبه می‌کند. تاریخچه حداکثر ۱۰۰ جلسه و نمایش ۷ جلسه اخیر است؛ تکرار و ثانیه برنامه‌ریزی‌شده‌اند نه اندازه‌گیری واقعی.

### ارزش کاربردی و محدودیت‌ها
نمایش ثبت تمرین و پیگیری پیشرفت؛ بدون حسگر، توصیه شخصی، حساب کاربری یا ذخیره دائمی.

## English

### Purpose
Workout planning, set completion and rest tracking.

### Implemented features
Squat, push-up and plank; at least one exercise, 1–8 sets, 1–50 reps or 1–180 plank seconds; 30/60/90/120-second rest timer.

### Walkthrough
Customize plan, mark sets with plus/minus, start rest timer and log the session after all sets are complete.

### Technical behavior
Changing set count clamps progress; changing reps or seconds resets that exercise progress. Timer uses an absolute deadline, suspends updates in hidden tabs and recalculates on return. History retains up to 100 sessions and shows seven recent entries; reps and seconds are planned, not measured.

### Business value and limitations
Demonstrates workout logging and progress; no sensors, personalized advice, account or persistence.
