# EMBER — FA/EN

Source: `src/demos/Ember.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
منوی تعاملی و شبیه‌سازی رزرو میز رستوران.

### قابلیت‌های پیاده‌سازی‌شده
پنج غذا در سه دسته، افزایش و کاهش تعداد، جمع سفارش و پاکسازی؛ رزرو تاریخ، چهار ساعت ۱۸ تا ۲۱ و ۱ تا ۶ مهمان.

### مسیر استفاده
غذای اصلی و دسر اضافه کنید و جمع را ببینید. تاریخ امروز یا آینده، ساعت و تعداد مهمان را انتخاب و رزرو آزمایشی را ثبت کنید.

### منطق فنی
جمع سفارش از قیمت ضربدر تعداد محاسبه می‌شود. تاریخ گذشته پذیرفته نمی‌شود؛ تغییر تاریخ، ساعت یا مهمان تأیید قبلی را پاک می‌کند. سفارش و رزرو مستقل‌اند.

### ارزش کاربردی و محدودیت‌ها
نمایش منوی دیجیتال و مسیر درخواست رزرو؛ ظرفیت واقعی میز، پرداخت، ارسال سفارش و رزرو واقعی ندارد.

## English

### Purpose
Interactive restaurant menu and table reservation simulation.

### Implemented features
Five dishes in three categories, quantity adjustment, order total and clear; reservation date, four times from 18:00 to 21:00, and 1–6 guests.

### Walkthrough
Add a main and dessert, inspect the total, select today or a future date, time and party size, then simulate reservation.

### Technical behavior
Total sums price times quantity. Past dates are rejected; changing date, time or guests clears confirmation. Menu selection and reservation are independent.

### Business value and limitations
Demonstrates digital menu and reservation flow; no real table availability, payment, order transmission or booking.
