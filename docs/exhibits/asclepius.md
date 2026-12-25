# ASCLEPIUS — PREMIUM / Exhibit 038

## English

### Purpose and implemented features
A single-clinic operations demonstration with four workspaces: Overview, Patient Flow, Schedule and Analytics. Three fictional specialists each have eight half-hour start slots from 09:00 to 12:30 on one simulated day. Six synthetic visits initialize the shared state.

### Interaction walkthrough
- Overview displays live status counts, booked capacity and specialist totals; shortcuts open the queue or schedule.
- Patient Flow combines specialist and status filters and sorts records by time. Check in a scheduled visit, start a waiting visit, then complete it. Scheduled or waiting visits can be cancelled after confirmation. Completed and cancelled records are terminal. Only one active visit per specialist is allowed.
- Schedule shows an 8 × 3 matrix. Select a free slot, review the specialist and time, and confirm. A new unique synthetic ID is generated and the scheduled record appears in the queue. Invalid specialists, invalid times and occupied slots are rejected by the model. Cancelled records remain in history but release their slots; completed visits retain occupancy.
- Analytics filters by specialist or entire clinic. Completion and cancellation shares divide the corresponding counts by all recorded visits, including cancellations; no records means undefined (dash). Booked capacity divides non-cancelled visits by 24 clinic slots or eight specialist slots. Time distribution counts non-cancelled visits per slot. Specialist comparison always covers the entire clinic, independent of report scope.

### Business value and tier differentiation
Unlike VITALIS (basic booking) and HELIX (patient-facing appointment management), ASCLEPIUS demonstrates staff-side workflow, capacity coordination and operational reporting in a shared workspace.

### Technical behavior and limitations
All four workspaces share session-local React state and stay mounted while hidden, preserving filters and drafts. Navigation and queue filters do not alter global metrics. Responsive scoped CSS uses finite transitions and reduced-motion support. The hero ECG-like illustration is decorative, not a medical signal. This is a one-day synthetic demo, not a live schedule, clinical quality assessment, waiting-time measurement, medical record system or production booking service. No backend, authentication, real patient data or persistent storage. CI and device acceptance pending at drafting.

## فارسی

### هدف و امکانات پیاده‌سازی‌شده
نمونه مدیریت عملیات یک کلینیک با چهار محیط نمای کلی، صف مراجعه، برنامه و تحلیل. سه متخصص فرضی هرکدام هشت ساعت شروع نوبت با فاصله نیم‌ساعته از ۰۹:۰۰ تا ۱۲:۳۰ در یک روز شبیه‌سازی‌شده دارند. شش مراجعه فرضی داده اولیه مشترک را تشکیل می‌دهند.

### راهنمای تعامل
- نمای کلی شمارش زنده وضعیت‌ها، ظرفیت رزروشده و مجموع نوبت هر متخصص را نمایش می‌دهد؛ میانبرها صف یا برنامه را باز می‌کنند.
- صف مراجعه فیلتر وضعیت و متخصص را ترکیب می‌کند و رکوردها را بر اساس ساعت مرتب می‌کند. نوبت برنامه‌ریزی‌شده را پذیرش کنید، مراجعه در انتظار را شروع کنید و سپس آن را تکمیل کنید. نوبت برنامه‌ریزی‌شده یا در انتظار پس از تأیید قابل لغو است. وضعیت تکمیل و لغو نهایی است. هر متخصص فقط یک مراجعه فعال هم‌زمان دارد.
- برنامه یک جدول ۸ در ۳ دارد. ساعت آزاد را انتخاب کنید، متخصص و ساعت را مرور و تأیید کنید. شناسه فرضی یکتا ایجاد می‌شود و رکورد برنامه‌ریزی‌شده در صف ظاهر می‌شود. مدل متخصص نامعتبر، ساعت نامعتبر و جایگاه اشغال‌شده را رد می‌کند. رکورد لغوشده حفظ می‌شود اما ظرفیت را آزاد می‌کند؛ نوبت تکمیل‌شده همچنان ظرفیت را اشغال می‌کند.
- تحلیل بر اساس متخصص یا کل مرکز فیلتر می‌شود. سهم تکمیل و لغو از تقسیم شمارش مربوط بر تمام رکوردها، شامل لغوشده‌ها، به دست می‌آید؛ نبود رکورد با خط تیره نمایش داده می‌شود. ظرفیت رزروشده حاصل تقسیم نوبت‌های لغونشده بر ۲۴ جایگاه مرکز یا هشت جایگاه متخصص است. توزیع زمانی نوبت‌های لغونشده هر ساعت را می‌شمارد. مقایسه متخصصان مستقل از دامنه گزارش، کل مرکز را پوشش می‌دهد.

### ارزش تجاری و تفاوت سطح
برخلاف VITALIS با نوبت‌دهی پایه و HELIX با مدیریت نوبت از دید مراجعه‌کننده، ASCLEPIUS گردش کار کارکنان، هماهنگی ظرفیت و گزارش عملیاتی را در محیط مشترک نمایش می‌دهد.

### رفتار فنی و محدودیت‌ها
چهار محیط از وضعیت موقت مشترک React استفاده می‌کنند و هنگام پنهان شدن همچنان نصب می‌مانند تا فیلترها و انتخاب‌ها حفظ شوند. ناوبری و فیلتر صف شاخص‌های کلی را تغییر نمی‌دهند. CSS واکنش‌گرا و محدود به نمونه، انیمیشن کوتاه و پشتیبانی از کاهش حرکت دارد. تصویر شبیه نوار قلب در سربرگ تزئینی است و سیگنال پزشکی نیست. این نمونه فرضی یک‌روزه است، نه برنامه زنده، سنجش کیفیت درمان یا مدت انتظار، سامانه پرونده پزشکی یا سرویس نوبت‌دهی واقعی. فاقد سرور، احراز هویت، داده واقعی بیمار و ذخیره‌سازی دائمی است. هنگام تدوین راهنما، CI و بررسی دستگاه باقی مانده‌اند.
