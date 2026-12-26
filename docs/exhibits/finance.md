# LEDGER — FA/EN

Source: `src/demos/Ledger.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
دفتر مالی شخصی برای ثبت درآمد، هزینه و کنترل بودجه.

### قابلیت‌های پیاده‌سازی‌شده
ثبت و حذف تراکنش، دسته حقوق/خوراک/حمل‌ونقل/خرید، فیلتر درآمد و هزینه، نمودار سهم هزینه و بودجه قابل تنظیم.

### مسیر استفاده
یک هزینه خوراک ثبت کنید و تغییر موجودی و بودجه را ببینید؛ بودجه را پایین‌تر از هزینه قرار دهید تا اضافه‌خرج مشخص شود. حذف تراکنش محاسبات را برمی‌گرداند.

### منطق فنی
موجودی برابر درآمد منهای هزینه است. حلقه نسبت هزینه به درآمد را تا ۱۰۰٪ نمایش می‌دهد؛ نوار هر دسته سهم آن از کل هزینه است. بودجه ۱ تا یک میلیون دلار و مبلغ تراکنش ۰٫۰۱ تا یک میلیون دلار است؛ مبلغ تا دو رقم اعشار گرد می‌شود. فیلتر فقط فهرست را تغییر می‌دهد.

### ارزش کاربردی و محدودیت‌ها
نمایش محاسبات مالی واکنش‌گرا؛ داده فرضی، بدون اتصال بانکی، انتقال پول، دوره‌بندی زمانی یا ذخیره دائمی.

## English

### Purpose
Personal ledger for income, expenses and budget monitoring.

### Implemented features
Add/remove transactions, salary/food/transport/shopping categories, income/expense filters, spending breakdown and editable budget.

### Walkthrough
Add a food expense and inspect balance and budget. Lower budget below expenses to reveal overspending; remove the entry to reverse its effect.

### Technical behavior
Balance equals income minus expenses. Ring shows expense-to-income ratio capped at 100%; category bars show shares of expenses. Budget is USD 1–1,000,000; transaction USD 0.01–1,000,000 rounded to cents. Filters affect only the list.

### Business value and limitations
Demonstrates reactive financial calculations; fictional data, no bank connection, transfers, time-period accounting or persistence.
