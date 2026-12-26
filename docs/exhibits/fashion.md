# ÉLAN — FA/EN

Source: `src/demos/Fashion.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
فروشگاه تعاملی پوشاک برای نمایش مسیر انتخاب محصول تا سبد خرید.

### قابلیت‌های پیاده‌سازی‌شده
فیلتر پوشاک و اکسسوری؛ سه محصول فرضی؛ انتخاب رنگ شنی یا مشکی، سایز S تا XL برای پوشاک و تک‌سایز برای کیف؛ تعداد ۱ تا ۱۰ در پنل محصول.

### مسیر استفاده
پالتو را باز کنید، رنگ و سایز را انتخاب کنید و دو عدد به سبد اضافه کنید. همان ترکیب در یک ردیف جمع می‌شود؛ رنگ یا سایز متفاوت ردیف مستقل دارد. با مثبت و منفی سبد تعداد را تغییر دهید و جمع را ببینید.

### منطق فنی
کلید سبد از شناسه محصول، رنگ و سایز ساخته می‌شود. جمع قیمت برابر مجموع قیمت واحد ضربدر تعداد است؛ محدودیت ۱۰ فقط در پنل محصول اعمال می‌شود، نه افزایش در سبد.

### ارزش کاربردی و محدودیت‌ها
برای فروشگاه، تجربه انتخاب تنوع کالا و محاسبه سفارش را نشان می‌دهد؛ پرداخت، موجودی واقعی، ارسال و ذخیره دائمی ندارد.

## English

### Purpose
Interactive apparel storefront demonstrating product selection through a shopping bag.

### Implemented features
Filter clothing/accessories across three fictional products; choose sand or ink, S–XL for apparel or one size for the bag, and 1–10 units in the product panel.

### Walkthrough
Open the coat, select color and size, add two units. Identical variants aggregate; different variants remain separate. Adjust bag quantities and inspect the total.

### Technical behavior
Bag keys combine product, color and size. Total sums unit price times quantity; the ten-unit cap applies only in the product panel, not bag increments.

### Business value and limitations
Demonstrates variant selection and order calculation; no checkout, live stock, shipping or persistence.
