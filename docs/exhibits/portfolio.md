# AURA — FA/EN

Source: `src/demos/Aura.tsx` (main, reviewed entry implementation). Documentation only.

## فارسی

### هدف
پورتفولیوی تعاملی برای نمایش آثار خلاقانه.

### قابلیت‌های پیاده‌سازی‌شده
سه اثر ORBIT، SIGNAL و ECHO در دسته طراحی، کد و موشن؛ فیلتر، جزئیات اثر و پیمایش قبلی/بعدی؛ درخواست همکاری آزمایشی.

### مسیر استفاده
همه آثار را نمایش دهید، ORBIT را باز کنید و اثر بعدی را ببینید. فیلتر موشن را انتخاب کنید و جزئیات ECHO را باز کنید.

### منطق فنی
پیمایش در فهرست فیلترشده به صورت حلقوی است؛ اگر فقط یک اثر باشد دکمه‌ها غیرفعال می‌شوند. تغییر فیلتر جزئیات باز را می‌بندد. درخواست همکاری فقط پیام محلی نشان می‌دهد.

### ارزش کاربردی و محدودیت‌ها
نمایش تجربه مرور آثار و دعوت به همکاری؛ پروژه‌ها و هنرمند فرضی‌اند و ارسال درخواست یا ذخیره دائمی وجود ندارد.

## English

### Purpose
Interactive portfolio for creative work.

### Implemented features
Three projects ORBIT, SIGNAL and ECHO in design, code and motion; filter, details, previous/next navigation and simulated collaboration inquiry.

### Walkthrough
Show all, open ORBIT and navigate to next work. Select Motion filter and open ECHO details.

### Technical behavior
Navigation wraps within filtered list; controls disable for a single work. Changing filter closes details. Collaboration inquiry only displays a local message.

### Business value and limitations
Demonstrates portfolio discovery and collaboration invitation; fictional projects and creator, no transmitted inquiry or persistence.
