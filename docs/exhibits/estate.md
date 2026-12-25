# AXIS — FA/EN

Source: `src/demos/Axis.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
جستجو و انتخاب ملک برای خریدار یا مستأجر.

### قابلیت‌های پیاده‌سازی‌شده
سه ملک فرضی؛ جستجوی نام فارسی و انگلیسی، نوع معامله، حداقل اتاق و متراژ، سقف قیمت و علاقه‌مندی‌ها.

### مسیر استفاده
خرید را انتخاب کنید، حداقل سه اتاق و سقف قیمت تعیین کنید. ملک را ذخیره کنید و جزئیات را باز کنید؛ درخواست بازدید آزمایشی ثبت کنید.

### منطق فنی
فیلترها هم‌زمان اعمال می‌شوند. سقف قیمت فقط پس از انتخاب خرید یا اجاره ظاهر می‌شود و با تغییر نوع معامله صفر می‌شود؛ اجاره ماهانه است. درخواست بازدید هر ملک فقط یک بار در جلسه ثبت می‌شود.

### ارزش کاربردی و محدودیت‌ها
به مشاور املاک مسیر کوتاه‌کردن فهرست و جذب درخواست بازدید را نشان می‌دهد؛ داده واقعی، نقشه، ارسال درخواست یا ذخیره دائمی ندارد.

## English

### Purpose
Property discovery for buyers and renters.

### Implemented features
Three fictional listings; bilingual name search, transaction type, minimum rooms and area, maximum price and favorites.

### Walkthrough
Choose Buy, at least three rooms and a price ceiling. Save a property, open details and simulate a viewing request.

### Technical behavior
Filters combine. Price ceiling appears only for buy/rent and resets when transaction type changes; rent is monthly. Each property accepts one simulated viewing request per session.

### Business value and limitations
Demonstrates shortlist and viewing lead flows; no live listings, map, transmitted request or persistence.
