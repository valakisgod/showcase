# FORTUNE — ELITE
## فارسی
هدف: تحلیل ساختار سبد دارایی و آزمون فرضیات ریسک. ارزش کل، بهای تمام‌شده و سود یا زیان تحقق‌نیافته را بررسی کنید؛ بازده نمایشی نسبت اختلاف ارزش و هزینه به بهای تمام‌شده است. در نمودار حلقه‌ای دارایی را انتخاب کنید و نمایش فهرست را بین ارزش و سود/زیان تغییر دهید؛ حلقه همچنان سهم ارزش را نشان می‌دهد. در Vault داده دارایی‌ها، در Allocation اهداف تخصیص، در Risk شوک‌های فرضی و در Rebalance اختلاف تخصیص را بررسی کنید. گزارش از داده و اهداف و شوک‌های مشترک استفاده می‌کند. برخلاف CAPITAL، تمرکز بر سبد سرمایه است نه بودجه خانوار. قیمت زنده، معامله، پیش‌بینی قطعی یا توصیه سرمایه‌گذاری وجود ندارد؛ داده موقت و فرضی است.
## English
Purpose: inspect portfolio structure and test risk assumptions. Review total value, cost basis and unrealized gain/loss; displayed return divides gain/loss by cost basis. Select an asset in the ring/list and switch the list between value and gain/loss; the ring still represents value allocation. Explore holdings in Vault, allocation targets, hypothetical shocks in Risk and allocation differences in Rebalance. Report uses shared holdings, targets and shocks. Unlike CAPITAL, focuses on portfolio capital rather than household budgets. No live prices, trades, guaranteed predictions or investment recommendations; synthetic session-local data.

## جزئیات تکمیلی / Additional mechanics
متعادل‌سازی نیازمند ارزش مثبت و مجموع اهداف ۱۰۰٪ است؛ دارایی‌ها تغییر نمی‌کنند و کارمزد و مالیات لحاظ نمی‌شوند.
Rebalance requires positive value and targets totaling 100%; holdings remain unchanged, excluding fees and taxes.

## رفتار تکمیلی / Further verified behavior
تمرکز HHI مجموع مربع سهم طبقات به صورت کسری است؛ تعداد مؤثر طبقات معکوس آن است. شوک هر طبقه مستقل و یک‌باره بر ارزش جاری اعمال می‌شود. گزارش جابه‌جایی سرمایه مجموع خریدهای لازم برای رسیدن به اهداف معتبر است، نه مجموع خرید و فروش.
HHI sums squared fractional class shares; effective classes are its reciprocal. Each class shock is independently applied once to current value. Reported capital moved sums required purchases for valid targets, not buys plus sells.

## REFORGED / بازطراحی
Five bilingual workspace views preserve shared holdings, targets and current shocks. Overview adds fixed illustrative benchmark indices (not holdings history) and live concentration metrics. Risk compares three presets and up to four captured shock arrays, recalculated against current holdings; captures persist across workspace navigation for the current session. Strategy shows current and target stacked allocations without executing trades.
پنج نمای دوزبانه با خزانه، اهداف و شوک‌های مشترک. نمای کلی شاخص‌های فرضی ثابت و تحلیل زنده تمرکز دارد. ریسک سه سناریوی پیش‌فرض و حداکثر چهار شوک ذخیره‌شده را با موجودی فعلی مقایسه می‌کند؛ ذخیره‌های مقایسه در طول نشست با جابه‌جایی بین بخش‌ها حفظ می‌شوند. استراتژی ترکیب فعلی و هدف را بدون اجرای معامله نشان می‌دهد.
