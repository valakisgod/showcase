# AESCURA — ECLIPSE PROTOCOL
MASTERPIECE · Clinical network · Draft exhibit guide

## English
AESCURA is a fictional six-facility operational planning simulator. All quantities are abstract planning units, not beds, patients or clinical recommendations.

- **Command:** inspect the schematic network in Network or Pressure mode. Select a facility and adjust capacity (0–200), demand (0–300) or teams (0–30). Teams do not automatically change capacity. Quick pressure scenarios apply after confirmation.
- **Allocation:** choose distinct source and destination, resource and integer quantity. Review both facilities and network unmet demand before confirming. Transfers conserve total resources and reject invalid bounds. The latest 50 transfers are retained in the session.
- **Disruption:** select multiple facilities, adjust demand surge, capacity loss and recovery. Compare current, peak and recovered states. Recovery interpolates toward the current snapshot, not a forecast. Apply explicitly to change shared state.
- **Projection:** choose network or facility, 3/6/12 months and monthly rates from −10% to +20%. Inspect monthly curves and first local shortfall. Rounded, bounded compound scenarios are illustrative and read-only.
- **Reports:** inspect current or up to five captured snapshots, compare unmet demand, export CSV with stable English fields and fictional IDs. Snapshots survive baseline reset until cleared or the exhibit closes.

Local spare and unmet demand are summed separately across facilities; spare at one facility does not automatically cover another. Zero capacity yields undefined utilization. All workspaces share one session-local model; drafts survive workspace navigation. Baseline reset restores seed values and clears allocation history. No backend, real patient data, live connectivity or clinical decision support.

MASTERPIECE differentiation: shared multi-workspace simulation, conserved resource transfers, compound disruption/recovery scenarios, time-horizon analysis and independent reporting. Visual and device acceptance remain pending.

## فارسی
AESCURA شبیه‌ساز برنامه‌ریزی عملیاتی شش مرکز فرضی است. تمام مقادیر واحدهای انتزاعی برنامه‌ریزی هستند، نه تعداد تخت، بیمار یا توصیه بالینی.

- **فرماندهی:** شبکه شماتیک را در حالت شبکه یا فشار بررسی کنید. مرکز را انتخاب و ظرفیت (۰ تا ۲۰۰)، تقاضا (۰ تا ۳۰۰) یا تیم‌ها (۰ تا ۳۰) را تنظیم کنید. تیم‌ها ظرفیت را خودکار تغییر نمی‌دهند. سناریوهای سریع فشار پس از تأیید اعمال می‌شوند.
- **تخصیص:** مبدأ و مقصد متفاوت، نوع منبع و مقدار صحیح را انتخاب کنید. پیش از تأیید، وضعیت دو مرکز و تقاضای پوشش‌نیافته شبکه را بررسی کنید. انتقال مجموع منابع را حفظ و مقادیر نامعتبر را رد می‌کند. ۵۰ انتقال اخیر در نشست نگهداری می‌شوند.
- **بحران:** چند مرکز را انتخاب و افزایش تقاضا، افت ظرفیت و بازیابی را تنظیم کنید. وضعیت فعلی، اوج فشار و بازیابی را مقایسه کنید. بازیابی محاسبه‌ای به سمت وضعیت فعلی است، نه پیش‌بینی. تغییر وضعیت مشترک نیازمند اعمال صریح است.
- **برآورد:** شبکه یا مرکز، افق ۳، ۶ یا ۱۲ ماه و نرخ ماهانه منفی ۱۰ تا مثبت ۲۰ درصد را انتخاب کنید. نمودار ماهانه و اولین کمبود محلی را بررسی کنید. سناریوهای مرکب گرد و محدود شده، فرضی و فقط خواندنی هستند.
- **گزارش‌ها:** وضعیت فعلی یا حداکثر پنج تصویر ثبت‌شده را بررسی، تقاضای پوشش‌نیافته را مقایسه و CSV با فیلدهای انگلیسی ثابت و شناسه مراکز فرضی دریافت کنید. گزارش‌ها پس از بازنشانی شبکه تا پاک شدن یا بسته شدن نمونه باقی می‌مانند.

ظرفیت آزاد و تقاضای پوشش‌نیافته به‌صورت جداگانه در مراکز جمع می‌شوند؛ ظرفیت آزاد یک مرکز خودکار کمبود مرکز دیگر را جبران نمی‌کند. نسبت بهره‌برداری با ظرفیت صفر تعریف نشده است. محیط‌ها مدل مشترک محدود به نشست دارند و پیش‌نویس‌ها هنگام ناوبری حفظ می‌شوند. بازنشانی وضعیت اولیه، تاریخچه تخصیص را پاک می‌کند. بدون سرور، داده واقعی بیمار، اتصال زنده یا پشتیبانی تصمیم بالینی.

تمایز MASTERPIECE: شبیه‌سازی مشترک چندمحیطی، انتقال با حفظ منابع، سناریوهای ترکیبی بحران و بازیابی، تحلیل افق زمانی و گزارش‌گیری مستقل. تأیید بصری و دستگاه باقی مانده است.
