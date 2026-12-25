# SAFFRON — SIGNATURE
## فارسی
هدف: نمایش تجربه دیجیتال رستوران با منو و رزرو مستقل. از بخش کشف منو وارد انتخاب غذا شوید و سپس فرم رزرو را بررسی کنید. برخلاف EMBER، تجربه منو و رزرو در بخش‌های تخصصی جداگانه ارائه می‌شود. ارزش تجاری: معرفی هویت رستوران و نمایش مسیر انتخاب مشتری. رستوران و سفارش‌ها فرضی هستند؛ هیچ رزرو یا پرداخت واقعی انجام نمی‌شود.
## English
Purpose: demonstrate a restaurant experience with dedicated menu and reservation sections. Discover the menu, explore food selection, then inspect the reservation form. Unlike EMBER, menu and reservation are presented as specialized components. Business value: brand presentation and customer journey demonstration. Fictional restaurant and orders; no real reservation or payment.

## جزئیات تکمیلی / Additional mechanics
رزرو سه مرحله دارد: زمان، مهمان‌ها (۱ تا ۸ نفر) و مرور؛ هفت روز شامل امروز و شش ساعت ثابت نمونه.
Three reservation steps: time, guests (1–8), review; seven days including today and six fixed sample times.

## رفتار تکمیلی / Further verified behavior
منو پنج غذای نمونه در چهار دسته دارد؛ تصاویر SVG مفهومی هستند.
The menu contains five sample dishes in four categories; SVG illustrations are conceptual.

## رفتار تکمیلی 2 / Further verified behavior 2
کلید ادغام سفارش شناسه غذا و شناسه افزودنی‌های مرتب‌شده است؛ ترتیب انتخاب افزودنی‌ها تفاوتی ایجاد نمی‌کند. تغییر تعداد یا حذف ردیف مرور سفارش را بازنشانی می‌کند.
Order merge key is dish ID plus sorted extra IDs; extra selection order is irrelevant. Quantity adjustment or removal resets review.
