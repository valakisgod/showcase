# Explore Mobile Chrome / پوسته موبایل اکسپلور

## فارسی
- نوار ناوبری اصلی یک کپسول شیشه‌ای سه‌بخشی است. بخش فعال به آیکون دایره‌ای جمع می‌شود؛ دو بخش دیگر برچسب کوتاه دارند. رفتار جابه‌جایی با hash قبلی حفظ شده است.
- دکمه زبان در همان ردیف بالا به صورت orb دایره‌ای ۴۴ پیکسلی نمایش داده می‌شود. `FA` زبان فارسی و `EN` انگلیسی را نشان می‌دهد. چرخش فقط هنگام تغییر زبان است.
- امضای `SHOWCASE / LIVING ART · EXPLORE ∞` روی یک ردیف ظریف آمده است؛ فضای صفحه برای خود اثر آزادتر است.
- برچسب `LIVE ART / ###` داخل کارت باقی می‌ماند. عنوان، ژانر و راهنمای تعامل پس از ۳٫۸ ثانیه آرام محو می‌شوند؛ لمس برچسب اطلاعات را دوباره نمایش می‌دهد. کاربر می‌تواند با لمس دوباره آن‌ها را جمع کند. در reduced motion اطلاعات خودکار جمع نمی‌شوند.
- ستون پنج Orb سمت اثر، لایک و شمارنده، pause، navigation dock، حالت سینمایی، لمس و gesture آثار حفظ می‌شوند.
- در RTL جای nav و orb زبان به صورت آینه‌ای قرار می‌گیرند.
- تست‌های متنی در `tests/explore-chrome.test.mjs` برای label، collapse، safe area و اطلاعات اثر اضافه شده‌اند.

## English
- The main three-destination navigator is a lightweight floating glass capsule. The active destination stays compact as a round icon; the other two keep short labels. Existing hash routes and active collapse behavior are preserved.
- A 44px FA/EN language orb shares the top row with the navigation, rotates only on selection, and retains accessible language switching labels.
- `SHOWCASE / LIVING ART · EXPLORE ∞` occupies a single subtle editorial row; the artwork fills the reclaimed vertical space.
- The artwork's `LIVE ART / ###` chip remains available. Title, genre and interaction hint gently hide after 3.8 seconds and can be reopened or closed with the chip. Reduced-motion mode keeps details available until manually collapsed.
- Existing five floating action orbs, likes, pause, lower Explore dock, immersive mode, gesture interaction and scene content remain untouched.
- The top controls mirror under RTL, with viewport safe-area offsets.
- Source regression coverage lives in `tests/explore-chrome.test.mjs`.

## Manual visual QA / آزمایش ظاهری موردنیاز
1. At 320, 360, 393 and 430 CSS-pixel viewport widths, ensure navbar and language orb never overlap, and browser UI does not cover the artwork.
2. Check both FA/RTL and EN/LTR, including language rotation, the active icon pill, and all three destinations.
3. Switch between works including Death Sells Flowers; verify details fade and can be reopened without interrupting the canvas interaction.
4. Verify screen heights around 550px, reduced-motion setting and screen-reader labels/focus indicators.
5. Confirm the five floating side orbs and number of likes do not shift on scene changes.


## Pause / Play orb (December 27, 2026)

### فارسی
- دکمه توقف/ادامه بالای ستون کناری می‌ماند اما با همان قطر ۴۶ پیکسل، گرادیان شیشه‌ای، خط دور، درخشش و فاصله از لبه Floating Orbs طراحی می‌شود. در صفحه‌های کوتاه، قطر کل خانواده ۳۶ پیکسل است.
- یک متغیر مشترک برای قطر و فاصله افقی، هم‌محوری دکمه بالایی با دکمه‌های ستون را در LTR و RTL حفظ می‌کند.
- آیکون‌های اختصاصی SVG برای توقف (دو خط) و ادامه (مثلث) با واکنش کوتاه به تغییر حالت جایگزین نویسه‌های متنی قبلی شده‌اند؛ در reduced motion حرکت حذف می‌شود.
- توقف/ادامه موتور اثر و هماهنگ‌سازی صدای همان اثر حفظ شده و لمس دکمه رویداد سوایپ بین آثار را تحریک نمی‌کند.
- در حالت سینمایی پنهان‌بودن دکمه همچنان طبق طراحی پیشین باقی می‌ماند.

### English
- The playback control remains above the side column, but now shares the Floating Orbs family: 46px diameter, glass gradient, outline, glow and edge alignment; the whole family uses 36px on short screens.
- Shared edge and diameter CSS variables keep the top orb centered on the same axis as the right-side rail in both LTR and RTL.
- Original SVG play and pause shapes replace text glyphs, with a tiny state-change reaction that respects reduced-motion preference.
- Playback engine and scene audio pause together; touch events do not accidentally trigger scene-swipe navigation.
- Immersive mode preserves its existing hide-playback-control behavior.

**Verification:** Automated checks: `tests/explore-pause-orb.test.mjs`, existing Foundation CI build and bundle budget; phone alignment and touch behavior require real-device observation.


## Cinematic Dive — Fullscreen gestures / ژست‌های حالت سینمایی

### فارسی
- ورود با لمس Orb حالت سینمایی، با نزدیک‌شدن نرم دوربین (scale/opacity/brightness) و بدون ساخت دوباره صحنه انجام می‌شود؛ خروج با حرکت معکوس.
- دکمه متنی Back حذف شده و یک دکمه خروج کوچک، نیمه‌شفاف و قابل‌دسترسی در گوشه **فیزیکی چپ بالا** قرار دارد.
- خروج ژستی فقط با کشیدن از محدوده ۷۶×۷۶ پیکسل بالای چپ به سمت مرکز (حداقل ۸۵ پیکسل راست و ۶۵ پیکسل پایین) انجام می‌شود؛ سوایپ عمودی عادی برای جابه‌جایی آثار حفظ شده است.
- دو لمس متوالی با فاصله کمتر از ۳۳۰ میلی‌ثانیه روی خود canvas، اگر اثر هنوز لایک نشده باشد آن را لایک می‌کند؛ اگر قبلاً لایک شده باشد فقط قلب واکنشی ظاهر می‌شود. حذف لایک از دکمه قلب در حالت Explore انجام می‌شود.
- نگه‌داشتن ۳۵۰ میلی‌ثانیه روی canvas، سه Orb لرزش، اشتراک‌گذاری و توقف/ادامه را نشان می‌دهد. بدون برداشتن انگشت، کاربر به سمت Orb می‌کشد و با رهاکردن روی آن عمل اجرا می‌شود؛ رهاکردن بیرون از Orb کاری انجام نمی‌دهد.
- دکمه صدا در حالت تمام‌صفحه همیشه به صورت محو روی همان محور سمت راست در دسترس است و با لمس مستقیم قطع/وصل می‌شود.
- رویدادهای لمس روی دکمه‌ها از ناوبری سوایپی جدا هستند؛ انیمیشن در reduced motion حذف می‌شود. کنترل با کیبورد و دکمه خروج همچنان ممکن است.
- محدودیت: تشخیص دو لمس روی canvas است، نه روی دکمه‌های اثر؛ برخی آثار با دو لمس متوالی ممکن است دو تعامل درون‌صحنه‌ای نیز دریافت کنند. برای حل قطعی این مورد باید API موتور صحنه‌ها هماهنگ شود.

### English
- The immersive orb performs a compositor-only camera dive; exit reverses the movement without remounting the active artwork.
- Replaces the large Back pill with a subtle accessible control in the **physical upper-left** corner.
- A corner-to-center gesture starts within the upper-left 76×76 px area and travels at least 85px right and 65px down. Ordinary vertical artwork swipes remain available.
- Two canvas taps within 330ms trigger an animated heart and like the work only if not already liked; unlike remains available through the Explore heart control.
- Holding the canvas for 350ms reveals three floating actions: haptics, share and play/pause. Drag onto an action and release to execute; releasing outside cancels.
- Sound stays dimly visible on the right, with direct mute/unmute access.
- Action touch handling is isolated from feed swipe; reduced-motion users do not receive camera/heart animation. Keyboard and exit-button access remain.
- Limitation: double taps on interactive canvases may still count as two native artwork interactions. A full fix would require scene-engine gesture arbitration.

### Manual QA
- Android Chrome and in-app browser, FA/EN and RTL/LTR; immersive entry/exit camera transitions and fixed upper-left exit.
- Swipe vertically to next/previous artworks while immersive; corner-to-center should exit without changing the selected work.
- Double-tap an unliked work; verify Supabase count changes once. Double-tap an already-liked work; verify no unlike.
- Long-press canvas, drag without lifting to each action, release outside to cancel; confirm pause resumes audio and scene.
- Sound orb stays dim and tappable; test reduced motion, narrow/short screens, and accidental touches during scene interactions.
