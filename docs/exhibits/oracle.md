# ORACLE — ELITE
## فارسی
**هدف و ارزش:** آزمایشگاه پیش‌بینی درآمد برای مقایسه فرضیات بودجه و ارزیابی خطای مدل.
**راهنما:** ۱۲ مقدار ماهانه فرضی را در بخش تاریخچه ویرایش کنید (۰ تا ۱۰ میلیون دلار). مدل میانگین تاریخی، میانگین متحرک سه‌ماهه یا روند خطی و افق ۳، ۶ یا ۱۲ ماه را انتخاب کنید. سه سناریوی مستقل از منفی ۵۰ تا مثبت ۵۰ درصد را تنظیم کنید؛ انتخاب کارت، خط آن را برجسته می‌کند. جدول ماهانه و مجموع و اختلاف با پایه را بررسی کنید. در آزمون تاریخی ۲، ۳، ۴ یا ۶ ماه انتهایی را کنار بگذارید و MAE (میانگین قدر مطلق خطا) و RMSE (ریشه میانگین مربع خطا) سه مدل را مقایسه کنید. داده اولیه و سناریوها جداگانه قابل بازنشانی‌اند.
**تمایز:** برخلاف PRISM که داده موجود را تحلیل می‌کند، ORACLE آینده فرضی را مدل می‌کند. میانگین متحرک به صورت بازگشتی و روند خطی با کمترین مربعات و کف صفر محاسبه می‌شود.
**محدودیت:** داده فرضی، محلی و موقت؛ بدون اتصال مالی. سناریوها بازه اطمینان نیستند؛ خطای کمتر در یک آزمون تضمین آینده نیست.
## English
**Purpose and value:** Revenue forecasting laboratory for budget assumptions and model error comparison.
**Walkthrough:** Edit 12 synthetic monthly values (0–10 million USD). Choose historical mean, three-month moving mean or linear trend and a 3/6/12-month horizon. Adjust three independent scenarios from −50% to +50%; select a card to highlight its line. Inspect monthly totals and differences from baseline. Hold out the last 2/3/4/6 months and compare MAE (mean absolute error) and RMSE (root mean squared error) across models. History and scenarios have separate resets.
**Differentiation:** Unlike PRISM's descriptive analysis, ORACLE models hypothetical future values. Moving mean is recursive; linear trend uses least squares with a zero floor.
**Limits:** Synthetic local session data, no financial integration. Scenarios are not confidence intervals; lower holdout error does not guarantee future accuracy.
