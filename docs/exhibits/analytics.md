# NEXORA — FA/EN

Source: `src/demos/Nexora.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
داشبورد تحلیل عملکرد کسب‌وکار با گزارش ماهانه.

### قابلیت‌های پیاده‌سازی‌شده
شش ماه داده فرضی ژوئیه تا دسامبر؛ انتخاب ۳ یا ۶ ماه، درآمد/سفارش/بازدید، نمودار خطی یا ستونی و انتخاب ماه.

### مسیر استفاده
بازه سه‌ماهه و شاخص سفارش را انتخاب کنید، نوع نمودار را تغییر دهید و ماه دلخواه را برای جزئیات انتخاب کنید.

### منطق فنی
نرخ تبدیل برابر مجموع سفارش تقسیم بر مجموع بازدید ضربدر ۱۰۰ است؛ ارزش متوسط سفارش برابر مجموع درآمد تقسیم بر سفارش. میانگین ماهانه و بیشینه برای شاخص منتخب محاسبه می‌شوند؛ تغییر بازه قبلی اختلاف مطلق مجموع‌هاست و برای شش ماه به علت نبود داده قبلی خط تیره نمایش داده می‌شود. ارتفاع نمودار نسبت به بیشینه بازه است.

### ارزش کاربردی و محدودیت‌ها
نمایش KPI و تحلیل دوره‌ای؛ بدون اتصال داده واقعی، پیش‌بینی یا خروجی فایل.

## English

### Purpose
Business performance dashboard with monthly reporting.

### Implemented features
Six synthetic months July–December; 3/6-month periods, revenue/orders/visits, line/bar charts and month selection.

### Walkthrough
Select three months and orders, switch chart type and select a month for detail.

### Technical behavior
Conversion is total orders divided by total visits times 100; average order value is total revenue divided by orders. Monthly average and maximum use selected metric; prior-period change is absolute difference of totals and unavailable for six months. Chart heights normalize to period maximum.

### Business value and limitations
Demonstrates KPI and period analysis; no live data connection, forecasting or file export.
