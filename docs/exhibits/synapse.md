# SYNAPSE — ELITE / Exhibit 039

## English

### Purpose and implemented features
A simulated multi-center operations workspace: three fictional centers, four specialties per center, one specialist per specialty, eight half-hour start slots per specialist (09:00–12:30). Initial state contains 42 visits across 96 slots, 54 free slots, 12 waiting and 12 completed visits. Each center initially has identical occupancy.

### Interaction walkthrough
- Network: choose a center in the scope selector, center list or schematic map; select the hub to restore the entire network. Counts and capacity details follow the shared scope. The map is not geographic or a live connectivity monitor.
- Resources: compare all 12 center/specialty combinations independently of network scope. Switch between free, booked and waiting counts; select a cell to inspect occupancy and free start times. Color intensity represents the selected count relative to capacity, not medical urgency.
- Transfer: choose a scheduled or waiting visit, then an available start time for the same specialty at a different center. Review and confirm. The model revalidates the destination, preserves the visit ID, releases the original slot and sets destination status to scheduled. Invalid destinations leave state unchanged. Active, completed and cancelled visits cannot transfer.
- Analytics: compare all centers, optionally by specialty. Centers are sorted by booked utilization; the gap is highest minus lowest utilization in percentage points. Select an eligible visit to see up to three eligible destination slots, sorted by descending free specialty capacity, ascending start time and center ID. Multiple suggestions can belong to one center. Suggestions do not execute transfers; use the transfer workspace.

### Business value and tier differentiation
ASCLEPIUS demonstrates single-clinic operations. SYNAPSE adds cross-center capacity visibility, guarded relocation of appointments and comparative analytics. It demonstrates coordination across facilities without claiming clinical decision support.

### Technical behavior and limitations
All four workspaces remain mounted while hidden, preserving local selections and sharing session-local visit state. Non-cancelled visits count toward booked capacity, including completed visits. Transfer preserves total booked capacity but may reduce waiting count when a waiting visit becomes scheduled. No new dependencies; scoped responsive CSS, decorative SVG and finite reduced-motion-aware transitions. Fixed synthetic single day, no backend, authentication, persistence, real patient data, live connectivity, medical triage or clinical referrals. CI and device acceptance pending at drafting.

## فارسی

### هدف و امکانات پیاده‌سازی‌شده
محیط شبیه‌سازی مدیریت چند مرکز: سه مرکز فرضی، چهار تخصص در هر مرکز، یک متخصص برای هر تخصص و هشت ساعت شروع نیم‌ساعته برای هر متخصص (۰۹:۰۰ تا ۱۲:۳۰). داده اولیه شامل ۴۲ مراجعه در ۹۶ جایگاه، ۵۴ جایگاه آزاد، ۱۲ مراجعه در انتظار و ۱۲ مراجعه تکمیل‌شده است. ظرفیت رزروشده اولیه مراکز یکسان است.

### راهنمای تعامل
- شبکه: مرکز را از فیلتر دامنه، فهرست مراکز یا نقشه شماتیک انتخاب کنید؛ با انتخاب هسته مرکزی به کل شبکه برگردید. شمارش و جزئیات ظرفیت تابع دامنه مشترک هستند. نقشه جغرافیایی یا پایش اتصال زنده نیست.
- منابع: هر ۱۲ ترکیب مرکز و تخصص را مستقل از دامنه شبکه مقایسه کنید. بین شمارش آزاد، رزرو و انتظار جابه‌جا شوید و برای مشاهده درصد رزرو و ساعت‌های آزاد یک خانه انتخاب کنید. شدت رنگ نسبت مقدار انتخابی به ظرفیت است، نه فوریت پزشکی.
- انتقال: مراجعه برنامه‌ریزی‌شده یا در انتظار را انتخاب کنید، سپس ساعت آزاد همان تخصص در مرکز دیگر را برگزینید. مرور و تأیید کنید. مدل مقصد را دوباره اعتبارسنجی می‌کند، شناسه مراجعه را حفظ می‌کند، جایگاه مبدأ را آزاد می‌کند و وضعیت مقصد را برنامه‌ریزی‌شده قرار می‌دهد. مقصد نامعتبر وضعیت را تغییر نمی‌دهد. مراجعه فعال، تکمیل‌شده یا لغوشده قابل انتقال نیست.
- تحلیل: تمام مراکز را با امکان فیلتر تخصص مقایسه کنید. مراکز بر اساس درصد ظرفیت رزروشده مرتب می‌شوند؛ اختلاف، بیشترین منهای کمترین درصد رزرو بر حسب واحد درصد است. مراجعه واجد شرایط را انتخاب کنید تا حداکثر سه جایگاه مقصد مجاز، به ترتیب ظرفیت آزاد بیشتر تخصص، ساعت زودتر و شناسه مرکز نمایش داده شوند. چند پیشنهاد ممکن است متعلق به یک مرکز باشند. پیشنهادها انتقال را اجرا نمی‌کنند؛ از محیط انتقال استفاده کنید.

### ارزش تجاری و تفاوت سطح
ASCLEPIUS عملیات یک کلینیک را نمایش می‌دهد. SYNAPSE دید مشترک ظرفیت چند مرکز، انتقال کنترل‌شده نوبت و تحلیل تطبیقی را اضافه می‌کند. هدف نمایش هماهنگی مراکز است، نه پشتیبانی تصمیم بالینی.

### رفتار فنی و محدودیت‌ها
چهار محیط هنگام پنهان شدن نصب باقی می‌مانند تا انتخاب‌ها حفظ شوند و از وضعیت موقت مشترک مراجعه‌ها استفاده می‌کنند. نوبت‌های لغونشده، از جمله تکمیل‌شده‌ها، در ظرفیت رزروشده محاسبه می‌شوند. انتقال مجموع رزرو شبکه را حفظ می‌کند اما تبدیل مراجعه در انتظار به برنامه‌ریزی‌شده ممکن است شمارش انتظار را کاهش دهد. بدون وابستگی جدید؛ CSS واکنش‌گرا، SVG تزئینی و انیمیشن کوتاه با پشتیبانی کاهش حرکت. یک روز ثابت فرضی، بدون سرور، احراز هویت، ذخیره دائمی، داده واقعی بیمار، اتصال زنده، تریاژ یا ارجاع بالینی. هنگام تدوین، CI و بررسی دستگاه باقی مانده‌اند.

## NEXUS PROTOCOL — Reforged / بازطراحی
The schematic topology now uses animated orbital rings and signal paths, with local capacity and accessible center selection. Motion pauses offscreen and respects reduced-motion preferences. Resource detail shows all eight slot statuses; referral review compares source and destination occupancy before and after the proposed validated transfer. The pressure lab distributes 0–60 hypothetical requests evenly or to one center, within the selected specialty scope, and reports capacity fit and excess without changing visits. Analytics includes the last 30 confirmed transfers in the current session. No new dependencies, actual network connectivity, forecasting, clinical triage or persistent records.
نقشه شماتیک دارای مدارها و مسیرهای متحرک، ظرفیت محلی و انتخاب دسترس‌پذیر مراکز است. حرکت خارج از دید متوقف می‌شود و تنظیم کاهش حرکت رعایت می‌شود. جزئیات منابع وضعیت هر هشت بازه را نمایش می‌دهد؛ مرور انتقال ظرفیت مبدأ و مقصد را پیش و پس از انتقال پیشنهادی معتبر مقایسه می‌کند. آزمایشگاه فشار صفر تا ۶۰ درخواست فرضی را به‌طور مساوی یا به یک مرکز در دامنه تخصص انتخاب‌شده اختصاص می‌دهد و ظرفیت قابل پوشش و مازاد را بدون تغییر مراجعه‌ها گزارش می‌کند. تحلیل شامل ۳۰ انتقال تأییدشده اخیر نشست است. بدون وابستگی جدید، اتصال واقعی، پیش‌بینی، تریاژ یا پرونده دائمی.
