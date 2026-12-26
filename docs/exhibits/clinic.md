# VITALIS — FA/EN

Source: `src/demos/Vitalis.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
معرفی پزشکان و شبیه‌سازی نوبت‌دهی کلینیک.

### قابلیت‌های پیاده‌سازی‌شده
سه پزشک فرضی در پزشکی عمومی، دندانپزشکی و پوست؛ فیلتر تخصص، انتخاب پزشک، تاریخ و پنج ساعت ثابت؛ فهرست و لغو نوبت.

### مسیر استفاده
پزشک را انتخاب کنید، تاریخ امروز یا آینده و ساعت آزاد را بزنید و ثبت کنید. همان ساعت برای همان پزشک و تاریخ غیرفعال می‌شود؛ با لغو دوباره آزاد می‌شود.

### منطق فنی
تداخل بر اساس ترکیب پزشک، تاریخ و ساعت کنترل می‌شود؛ ساعت برای پزشک یا تاریخ دیگر مستقل است. تغییر پزشک یا تاریخ انتخاب ساعت را پاک می‌کند.

### ارزش کاربردی و محدودیت‌ها
نمایش مسیر نوبت‌دهی و جلوگیری از رزرو تکراری در جلسه؛ بدون اطلاعات بیمار، پرونده پزشکی، اتصال کلینیک یا نوبت واقعی.

## English

### Purpose
Clinician discovery and clinic appointment simulation.

### Implemented features
Three fictional clinicians in general medicine, dentistry and dermatology; specialty filter, clinician, date and five fixed slots; appointment list and cancellation.

### Walkthrough
Select clinician, today or a future date and available time, then book. Same clinician/date/time becomes disabled; cancellation releases it.

### Technical behavior
Conflict checks use clinician/date/time tuple; other clinicians or dates are independent. Changing clinician or date clears selected time.

### Business value and limitations
Demonstrates appointment flow and session-local duplicate prevention; no patient records, clinic integration or real booking.
