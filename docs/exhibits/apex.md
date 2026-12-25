# APEX — ELITE
## فارسی
هدف: طراحی چرخه تمرین و بررسی اختلاف برنامه و اجرا. در معماری چرخه ۱ تا ۱۶ هفته بسازید؛ مرحله پایه، توسعه، اوج یا کاهش بار و تعداد ست و جلسه هفتگی را تعیین کنید. در اجرای واقعی، مجموع ست و جلسه را جداگانه ثبت کنید. در بار تمرین برای هر جلسه واقعی مدت و شدت ادراک‌شده (RPE) را وارد کنید؛ بار برابر RPE × دقیقه است و کامل بودن ثبت را بررسی کنید. تقویم با تاریخ شروع میلادی و نمایش محلی هفته‌ها کار می‌کند. در سناریو تغییر ست ±۵۰٪ و جلسه ±۴ را برای کل چرخه، مرحله یا هفته اعمال و با پایه یا تنظیمات ذخیره‌شده A مقایسه کنید؛ برنامه اصلی تغییر نمی‌کند. برخلاف KINETIC، تمرکز بر طراحی چرخه و اجرای برنامه است. حذف هفته دارای ثبت نیازمند تأیید است. کاهش تعداد جلسات واقعی می‌تواند ثبت‌های بار خارج از محدوده را حذف کند. داده نشست و برنامه فرضی؛ RPE خوداظهاری است و شاخص پزشکی یا نسخه تمرینی نیست.
## English
Purpose: design training cycles and inspect plan-versus-actual differences. In Cycle Architect build 1–16 weeks; choose foundation/build/peak/reduced-load phases and weekly sets and sessions. Log actual weekly sets and sessions separately. In Load, enter duration and perceived exertion (RPE) for actual sessions; load equals RPE × minutes, with recording completeness. Calendar uses a Gregorian start date and localized week display. Scenario adjusts sets ±50% and sessions ±4 for the cycle, phase or week; compare with baseline or saved A settings without changing the plan. Unlike KINETIC, focus is cycle design and execution. Deleting a week with records requires confirmation. Reducing actual sessions may remove out-of-range load entries. Session-local illustrative plan; RPE is self-reported, not a medical metric or prescription.

## جزئیات تکمیلی / Additional mechanics
اختلاف بار فقط برای دو هفته متوالی با ثبت کامل و تعداد جلسات مثبت نمایش داده می‌شود.
Load change requires two consecutive weeks with complete records and positive session counts.

## رفتار تکمیلی / Further verified behavior
سناریوی A تنظیمات را ذخیره می‌کند نه نتایج ثابت؛ با برنامه جاری دوباره محاسبه می‌شود. سقف هفتگی ۳۰۰ ست و ۱۴ جلسه است. هفته بدون ثبت صفر محسوب نمی‌شود؛ درصد تحقق فقط نسبت عددی است. تقویم از تاریخ شروع میلادی و ترتیب هفته‌ها محاسبه می‌شود، اما ثبت عملکرد به شناسه هفته متصل است.
Scenario A saves settings, not frozen results, and recalculates against the current plan. Weekly caps are 300 sets and 14 sessions. Unrecorded weeks are not zero; completion is a numerical ratio. Calendar dates follow Gregorian start and week order, while actual records remain attached to week IDs.
