# MINT — SIGNATURE
## فارسی
هدف: مدیریت چند کیف پول و جریان پول شخصی. بازه ۷، ۱۴ یا ۳۰ روز را انتخاب و با نوار لغزنده موجودی تاریخی را بررسی کنید. بخش‌های کیف پول، تراکنش، اهداف، پرداخت‌های دوره‌ای و تحلیل را به کار بگیرید. موجودی کل برابر مجموع موجودی اولیه و تراکنش‌هاست؛ انتقال داخلی در درآمد و هزینه دوره شمرده نمی‌شود. برخلاف LEDGER، چند کیف پول و اهداف و عملیات دوره‌ای دارد. داده فرضی و موقت است؛ هیچ اتصال بانکی یا پرداخت واقعی وجود ندارد.
## English
Purpose: manage multiple wallets and personal cash flows. Choose a 7/14/30-day period and inspect historical balance with the slider. Explore wallets, transactions, goals, recurring entries and insights. Total balance sums opening balances and entries; internal transfers are excluded from period income and expenses. Unlike LEDGER, supports multiple wallets, goals and recurring operations. Synthetic session-local data; no bank connection or real payment.

## جزئیات تکمیلی / Additional mechanics
ثبت دوره‌ای دستی و نیازمند بررسی و تأیید است؛ سررسید بعدی از چرخه اصلی محاسبه می‌شود، نه تاریخ ثبت. پرداخت خودکار وجود ندارد.
Recurring posting requires manual review and confirmation; next due date follows the original schedule, not posting date. No automatic payments.

## رفتار تکمیلی / Further verified behavior
انتقال داخلی دو ثبت هم‌مبلغ با علامت مخالف دارد و موجودی کل ثابت می‌ماند. ایجاد هدف پس‌انداز تا ۸ هدف مجاز است؛ تخصیص به هدف از موجودی مبدأ و مبلغ باقی‌مانده هدف بیشتر نمی‌شود. گزارش مالی بازه‌های ۷، ۱۴، ۳۰ و ۹۰ روزه دارد و انتقال داخلی را حذف می‌کند. ویرایش تراکنش معمولی نباید موجودی نهایی کیف پول را منفی کند؛ این کنترل تضمین موجودی تاریخی نیست.
Internal transfers create equal opposite entries, preserving total balance. Up to 8 savings goals; allocation cannot exceed source balance or remaining target. Insights offer 7, 14, 30 and 90-day windows and exclude internal transfers. Ordinary transaction edits must not overdraw final wallet balances; this does not guarantee historical solvency.

## رفتار تکمیلی 2 / Further verified behavior 2
گزارش دوره قبل دقیقاً هم‌اندازه دوره جاری و بدون هم‌پوشانی است. نرخ پس‌انداز در نبود درآمد تعریف نمی‌شود. حذف تراکنش معمولی نیازمند تأیید و حفظ موجودی غیرمنفی است؛ ثبت‌های انتقال جفت‌شده جداگانه قابل ویرایش یا حذف نیستند.
Previous reporting window is equal-length and nonoverlapping. Savings rate is undefined without income. Ordinary deletion requires confirmation and nonnegative balances; paired transfer entries cannot be individually edited or deleted.
