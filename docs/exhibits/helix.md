# HELIX — SIGNATURE / Exhibit 037

Status: initial guide based on implemented source; integration, CI and device acceptance pending.

## فارسی
### هدف
نمایش تجربه دیجیتال مراجعه‌کننده یک کلینیک فرضی، از انتخاب متخصص تا مدیریت نوبت.
### امکانات و راهنمای تعامل
- در بخش متخصصان، سه متخصص فرضی را با نام یا تخصص فارسی یا انگلیسی جستجو کنید. انتخاب متخصص مستقل از فیلتر جستجو باقی می‌ماند.
- در نوبت‌دهی، یکی از هفت روز آینده از فردا و شش ساعت ثابت 09:00، 10:30، 12:00، 14:00، 15:30 و 17:00 را انتخاب کنید. نوع مراجعه حضوری یا غیرحضوری است. ابتدا مرور و سپس تأیید کنید.
- در نوبت‌های من، کارت مرتب‌شده بر اساس تاریخ و ساعت را باز کنید. نوبت آینده را با تأیید لغو کنید یا تاریخ و ساعت جدید را انتخاب و تأیید کنید. لغو، رکورد را حذف می‌کند؛ تغییر زمان جایگزین رکورد قبلی می‌شود.
### ارزش و تفاوت سطح
در مقایسه با VITALIS پایه، HELIX مسیر اختصاصی مراجعه‌کننده، مرور پیش از ثبت، تغییر زمان و ناوبری مستقل را نمایش می‌دهد؛ هدف کاهش اصطکاک فرایند نوبت‌دهی است، نه ادعای نتیجه بالینی.
### رفتار فنی
کلید نوبت ترکیب متخصص، تاریخ محلی و ساعت است؛ نوع مراجعه ظرفیت جداگانه ندارد. ساعت اشغال‌شده همان متخصص و روز مسدود می‌شود. تغییر زمان، تداخل با سایر نوبت‌های همان متخصص و انتخاب زمان فعلی را بررسی می‌کند. نوبت‌های امروز یا گذشته قابل تغییر و لغو نیستند. تقویم رزرو هنگام نصب مؤلفه ساخته می‌شود؛ تقویم تغییر زمان در رندر محاسبه می‌شود. تاریخ ذخیره‌شده میلادی محلی است و نمایش فارسی با Intl انجام می‌شود. سه پنل هنگام جابه‌جایی نصب باقی می‌مانند؛ تغییر متخصص پیش‌نویس رزرو را بازنشانی می‌کند. انیمیشن کوتاه CSS و پشتیبانی کاهش حرکت، بدون وابستگی جدید.
### محدودیت‌ها
اطلاعات و ظرفیت‌ها فرضی و نوبت‌ها فقط در حافظه نشست هستند. با بارگذاری مجدد از بین می‌روند. هیچ رزرو واقعی، تماس تصویری، پرونده پزشکی، پرداخت، تشخیص یا توصیه درمانی وجود ندارد. آزمون مرورگر و CI هنوز انجام نشده است.

## English
### Purpose
Demonstrate a fictional clinic patient journey from specialist discovery to appointment management.
### Features and walkthrough
- Search three fictional specialists by Persian or English name or specialty. The selected specialist persists independently of the search filter.
- Choose one of seven days starting tomorrow and six fixed slots: 09:00, 10:30, 12:00, 14:00, 15:30, 17:00. Select in-person or remote, review, then confirm.
- Open a chronological visit card. Confirm cancellation of a future visit or select and confirm a replacement date and time. Cancellation removes the record; rescheduling replaces it.
### Business value and tier differentiation
Compared with baseline VITALIS, HELIX demonstrates a dedicated patient journey, pre-confirmation review, rescheduling and independent navigation. It targets lower scheduling friction, not clinical outcomes.
### Technical behavior
The booking key combines specialist, local date and time; visit types do not have separate capacity. Occupied slots for the same specialist/day are blocked. Rescheduling checks other bookings for that specialist and excludes the original time. Visits dated today or earlier cannot be changed or cancelled. The booking calendar is initialized on component mount; rescheduling dates are calculated on render. Stored dates are local Gregorian keys, localized for display using Intl. Three panels stay mounted across navigation; changing specialist resets the booking draft. Finite CSS motion respects reduced-motion preferences, with no new dependencies.
### Limitations
All data and capacity are fictional; bookings are session-local and disappear on reload. No real booking, video consultation, medical record, payment, diagnosis or treatment advice. Browser acceptance and CI remain pending.
