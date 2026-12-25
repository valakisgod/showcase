# AION — Temporal Command System
057 · MASTERPIECE · Booking

## English
AION is a fictional local scheduling command system, not a connected booking service. It demonstrates coordinated management of three specialists, two rooms and one shared equipment resource over seven days, 08:00–20:00, in 15-minute slots. Bookings last 15–120 minutes, with a maximum of 120 records.

### Workspaces
- **Command:** choose a day and inspect the animated utilization ring, booking minutes, conflict count, specialist tracks and active bookings using the time cursor. Utilization is booked specialist slots divided by 144 available specialist slots per day.
- **Scheduler:** choose start, duration, specialist, room and equipment requirement. Review and confirm creation or edits. Conflicting bookings cannot be committed. A later same-day slot may be suggested. Cancellation requires confirmation. Changing day discards the booking draft.
- **Resources:** inspect the six-resource by 48-slot matrix, filter resource categories, select a slot and read availability, booking IDs and free minutes.
- **Disruption:** select a hypothetical unavailable resource, start and duration. Review affected bookings and proposed later same-day recovery, preserving assigned resources and unaffected bookings. Unresolved bookings remain in the live schedule. No live changes occur here.
- **Optimizer:** set the maximum advance per booking (0–240 minutes). Review earlier conflict-free placements and confirm replacement of the live schedule if desired. Durations and assigned resources remain fixed. Total advance is not saved service time; day-span reduction may be zero or negative. Greedy search is not a global optimum.
- **Reports:** compare seven-day metrics with up to five independent session snapshots. Download aggregate CSV. Captures are not persistent.

### Suggested demonstration
Create a valid booking on day one, then attempt an overlapping booking using the same specialist. Accept a suggested free time if available. Inspect the resource matrix. Simulate an equipment outage and compare recovery tracks. Review an optimization proposal and confirm only if appropriate. Capture a report before and after a schedule change and compare the results.

### Boundaries
All records are fictional and local to the session. No authentication, external calendars, notifications, customer records, persistent database or actual reservations. The simulation does not guarantee globally optimal scheduling. Navigation preserves mounted workspace state, except scheduler drafts reset on day changes. Reduced-motion preferences and visibility govern decorative motion. Browser and CI verification are pending at this documentation stage.

## فارسی
AION یک سامانه فرماندهی زمان‌بندی فرضی و محلی است، نه سرویس رزرو متصل به دنیای واقعی. سه متخصص، دو اتاق و یک تجهیز مشترک را در هفت روز، از ساعت ۰۸:۰۰ تا ۲۰:۰۰، با بازه‌های ۱۵ دقیقه‌ای مدیریت می‌کند. مدت هر رزرو ۱۵ تا ۱۲۰ دقیقه و سقف تعداد رزروها ۱۲۰ رکورد است.

### محیط‌های کاری
- **فرماندهی:** روز را انتخاب کنید و با نشانگر زمان، حلقه متحرک ظرفیت، دقایق رزرو، تداخل‌ها، خطوط زمانی متخصصان و رزروهای فعال را بررسی کنید. ظرفیت مصرف‌شده برابر تعداد بازه‌های رزروشده متخصصان تقسیم بر ۱۴۴ بازه قابل استفاده روزانه است.
- **زمان‌بندی:** زمان شروع، مدت، متخصص، اتاق و نیاز به تجهیزات را تعیین کنید. ایجاد یا ویرایش را بازبینی و تأیید کنید. ثبت رزرو متداخل ممکن نیست. در صورت وجود، بازه جایگزین دیرتر در همان روز پیشنهاد می‌شود. لغو نیازمند تأیید است. تغییر روز پیش‌نویس رزرو را بازنشانی می‌کند.
- **منابع:** ماتریس شش منبع و ۴۸ بازه زمانی را بررسی کنید، نوع منبع را فیلتر کنید و با انتخاب بازه، وضعیت اشغال، شناسه رزروها و دقایق آزاد را ببینید.
- **اختلال:** منبع فرضی خارج از دسترس، زمان شروع و مدت اختلال را تعیین کنید. رزروهای تحت تأثیر و پیشنهاد بازیابی دیرتر در همان روز را بررسی کنید. منابع تخصیص‌یافته و رزروهای سالم حفظ می‌شوند. رزروهای بدون جایگزین از برنامه اصلی حذف نمی‌شوند. این بخش برنامه اصلی را تغییر نمی‌دهد.
- **بهینه‌سازی:** حداکثر جلو انداختن هر رزرو را از صفر تا ۲۴۰ دقیقه تعیین کنید. بازه‌های زودتر بدون تداخل را بازبینی و در صورت تمایل جایگزینی برنامه را تأیید کنید. مدت و منابع ثابت می‌مانند. مجموع جلو افتادن معادل کاهش مدت خدمات نیست؛ کاهش گستره روز ممکن است صفر یا منفی باشد. الگوریتم حریصانه بهینه سراسری را تضمین نمی‌کند.
- **گزارش‌ها:** شاخص‌های هفت‌روزه را با حداکثر پنج تصویر مستقل از برنامه در همان نشست مقایسه کنید. خروجی تجمیعی CSV دریافت کنید. گزارش‌ها دائمی نیستند.

### مسیر پیشنهادی نمایش
در روز اول یک رزرو معتبر ایجاد کنید و سپس رزروی متداخل با همان متخصص امتحان کنید. در صورت وجود، زمان آزاد پیشنهادی را انتخاب کنید. ماتریس منابع را ببینید. اختلال تجهیزات را شبیه‌سازی و مسیر بازیابی را مقایسه کنید. پیشنهاد بهینه‌سازی را بازبینی کنید و تنها در صورت مناسب بودن تأیید کنید. قبل و بعد از تغییر برنامه گزارش ثبت و نتایج را مقایسه کنید.

### حدود عملکرد
تمام رکوردها فرضی و محدود به نشست جاری هستند. احراز هویت، تقویم خارجی، اعلان، پرونده مشتری، پایگاه داده دائمی و رزرو واقعی وجود ندارد. بهینه سراسری تضمین نمی‌شود. وضعیت محیط‌های کاری هنگام ناوبری حفظ می‌شود، به جز پیش‌نویس زمان‌بندی هنگام تغییر روز. حرکت تزئینی تابع تنظیم کاهش حرکت و وضعیت دید است. در این مرحله مستندسازی، تست مرورگر و CI هنوز انجام نشده‌اند.
