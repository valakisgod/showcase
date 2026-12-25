# LEVIATHAN — BLACK CITADEL
MASTERPIECE / Inventory / Exhibit 059

## فارسی
LEVIATHAN یک شبیه‌ساز محلی مدیریت شبکه لجستیک است: مرکز فرماندهی و شش پایانه، چهار نوع کالا و ده مسیر مستقیم دوطرفه. داده‌ها فرضی هستند.

### فرماندهی
ارتفاع برج‌ها نشان‌دهنده نسبت موجودی فعلی به ظرفیت است؛ رنگ هشدار در صورت رسیدن مجموع موجودی و رزرو ورودی به حدود ۹۰ درصد ظاهر می‌شود. پایانه را با کلیک یا کلید Enter/Space انتخاب کنید. دارایی شبکه شامل موجودی انبارها و کالاهای در مسیر است. ظرفیت آزاد برابر ظرفیت کل منهای موجودی و رزرو ورودی است.

### ماتریس موجودی
۲۸ ترکیب کالا و پایانه را بررسی کنید. هر سلول موجودی فعلی و ورودی را جداگانه نشان می‌دهد. آستانه کمبود ۰ تا ۸۰۰ واحد است و بر مجموع موجودی و ورودی اعمال می‌شود. فیلتر کمبود، پایانه‌های دارای حداقل یک کالای زیر آستانه را نشان می‌دهد. انتخاب سلول جزئیات کالا و ظرفیت پایانه را نمایش می‌دهد.

### جریان محموله
مبدأ، مقصد متصل مستقیم، کالا و تعداد صحیح مثبت را انتخاب کنید. پیش‌نمایش موجودی مبدأ و ظرفیت آزاد مقصد را بررسی و سپس ارسال را تأیید کنید. سقف محموله فعال ۴۰ است. ارسال موجودی مبدأ را کاهش و ظرفیت مقصد را رزرو می‌کند؛ دریافت دستی موجودی مقصد را افزایش می‌دهد. لغو با تأیید، کالا را به مبدأ برمی‌گرداند، مشروط به ظرفیت کافی مبدأ. مجموع دارایی شبکه حفظ می‌شود. تغییر شبکه یا فرم، بررسی قبلی را نامعتبر می‌کند.

### پیش‌بینی
افق ۷، ۱۴ یا ۳۰ روز و شدت تقاضای ۰ تا ۳۰۰ درصد را انتخاب کنید. تقاضای پایه روزانه آلیاژ ۳۰، الکترونیک ۲۴، قطعات ۲۰ و مواد اولیه ۱۶ واحد در هر پایانه است. در صورت فعال بودن گزینه ورودی، تمام محموله‌های ورودی در روز اول دریافت‌شده فرض می‌شوند. نمودار پایه و سناریو، موجودی باقی‌مانده، کسری تجمعی و نخستین روز کمبود را نشان می‌دهد. فهرست ریسک تمام ۲۸ ترکیب را بررسی می‌کند. این مدل پیش‌بینی آماری یا مبتنی بر داده تاریخی نیست و موجودی را تغییر نمی‌دهد.

### بحران
قطع یک پایانه یا مسیر دوطرفه را انتخاب و شبیه‌سازی کنید. مراکز جداشده نسبت به دسترسی از هسته، محموله‌های گرفتار و مسیرهای جایگزین با جست‌وجوی سطح‌اول محاسبه می‌شوند. قطع هسته باعث می‌شود هیچ مرکزی از هسته قابل دسترسی نباشد. مسیر پیشنهادی بر اساس تعداد یال‌هاست، نه زمان، هزینه یا ظرفیت. بازنشانی فقط سناریو را پاک می‌کند؛ تغییر مسیر واقعی اجرا نمی‌شود.

### بهینه‌ساز
هدف موجودی هر کالا در هر پایانه را بین ۰ تا ۸۰۰ تنظیم کنید. الگوریتم حریصانه از مازاد قابل ارسال در مسیر مستقیم استفاده می‌کند و محدودیت ظرفیت، موجودی و تعداد محموله را رعایت می‌کند. کسری قبل و بعد با احتساب ورودی مقایسه می‌شود. پس از بررسی، تأیید گروهی محموله‌ها را ایجاد می‌کند؛ دریافت همچنان دستی است. بهینه سراسری تضمین نمی‌شود.

### آرشیو
حداکثر پنج تصویر مستقل از وضعیت شبکه در نشست ثبت کنید. وضعیت انتخاب‌شده را با شبکه زنده مقایسه کنید؛ اختلاف برابر زنده منهای انتخاب‌شده است. هدف کسری گزارش مستقل و قابل تنظیم است. خروجی CSV شامل شاخص‌های هر هفت پایانه برای وضعیت انتخاب‌شده و زنده با ستون‌های انگلیسی ثابت است.

### محدودیت‌ها
هفت پنل در طول نشست وضعیت خود را حفظ می‌کنند. با خروج یا بارگذاری مجدد، داده‌ها ممکن است از بین بروند. نقشه SVG/CSS است نه سه‌بعدی واقعی؛ حرکت در پنل پنهان یا خارج از دید متوقف می‌شود و تنظیم کاهش حرکت رعایت می‌شود. هیچ اتصال زنده، حساب، پایگاه داده، زمان‌بندی خودکار تحویل یا ظرفیت مسیر مدل نشده است. راهنما فعلاً در مستندات است و به UI اضافه نشده.

## English
LEVIATHAN is a local fictional logistics simulation with one central hub, six satellite terminals, four SKUs and ten bidirectional direct links.

### Command
Tower height reflects on-hand utilization. Warning color reflects occupied plus inbound-reserved capacity at approximately 90%. Select a facility by clicking or using Enter/Space. Network assets include on-hand and in-transit units. Free capacity excludes both occupied and inbound-reserved space.

### Stock matrix
Inspect all 28 facility/SKU combinations. Cells separate on-hand and inbound quantities. The adjustable 0–800 shortage threshold applies to their sum. The shortage-only filter shows facilities with at least one deficient SKU. Select a cell to inspect projected deficit and facility capacity.

### Cargo flow
Choose an origin, directly linked destination, SKU and positive integer quantity. Review origin stock and destination free capacity before confirming dispatch. Up to 40 active shipments are supported. Dispatch removes origin stock and reserves destination space; manual receipt adds destination stock. Confirmed cancellation returns cargo to its origin only if return capacity permits. Total network assets are conserved. Draft or network changes invalidate the review.

### Prediction
Select 7, 14 or 30 days and demand intensity from 0–300%. Illustrative daily baseline demand per facility is 30 alloy, 24 electronics, 20 components and 16 materials. Optional inbound inclusion assumes all incoming cargo arrives on day one. Compare baseline and scenario curves, remaining stock, cumulative unmet demand and first shortage day. The exposure list checks all 28 combinations. This is deterministic illustrative forecasting, not historical or statistical prediction, and does not mutate stock.

### Crisis lab
Simulate a single facility outage or bidirectional route closure. Breadth-first search identifies alternate paths, affected cargo and reachability from the central hub. A hub outage makes all facilities unreachable from that hub. Paths minimize hop count, not time, cost or capacity. Reset clears the hypothetical scenario only; no rerouting is executed.

### Optimizer
Set a per-facility/SKU target from 0–800. Greedy direct-link redistribution respects donor surplus, physical stock, destination capacity and active cargo limits. Compare projected deficits before and after including inbound cargo. Review and confirm the batch to dispatch proposed shipments; receipt remains manual. Global optimality is not guaranteed.

### Intelligence
Capture up to five independent network snapshots per session. Compare selected and live facility metrics; delta is live minus selected. Report deficit target is independently adjustable. CSV exports seven facility rows with stable English columns for selected and live metrics.

### Limitations
Seven mounted workspaces retain session state. Leaving or reloading may discard data. The topology is SVG/CSS, not true 3D; hidden/offscreen motion pauses and reduced-motion preferences are respected. No live service, account, database, automatic delivery timing or route-capacity model. This guide is documentation only, not integrated into the UI.
