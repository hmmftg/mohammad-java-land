# سرزمین محمدجواد

## Mohammad-Java’s Land

**طراح اصلی بازی: محمدجواد**

این بازی بر اساس نقاشی و طراحی اولیه محمدجواد ساخته شده است. هدف پروژه، تبدیل تخیل و ایده‌های یک کودک به یک بازی واقعی و قابل اجرا، با حفظ وفاداری به طرح اصلی اوست.

این بازی صرفاً یک بازی کودکانه و تخیلی است و شبیه‌سازی جنگ واقعی یا عملیات نظامی نیست.

> **[بازی سرزمین محمدجواد در GitHub Pages](https://hmmftg.github.io/mohammad-java-land/)**
>
> نسخهٔ دوم بر اساس نقاشی محمدجواد در [نقاشی جدید](https://hmmftg.github.io/mohammad-java-land/new-version/) در دسترس است. پیوند داخل بازی هم بین دو نسخه جابه‌جا می‌شود.
>
> انتشار مرحلهٔ چهارم و اصلاح گردش‌کار در ۵ دسامبر ۲۰۲۶ موفق بود ([گزارش اجرا](https://github.com/hmmftg/mohammad-java-land/actions/runs/47530995160)).

### تصاویر تاریخی بازی (پیش از مرحلهٔ چهارم)

این تصاویر مرجع مقایسه هستند؛ آخرین تصاویر واقعی مرحلهٔ چهارم در [خروجی آزمون مرورگر](https://github.com/hmmftg/mohammad-java-land/actions/runs/47530995160/artifacts/15937556671) در دسترس‌اند.

![نمای واقعی بازی در اندازهٔ دسکتاپ؛ هر دو صفحهٔ نقاشی در یک صحنه دیده می‌شوند](docs/screenshots/phase-2/desktop-idle.png)

نماهای دیگر: [کنش ابزار در دسکتاپ](docs/screenshots/phase-2/desktop-action.png) · [موبایل عمودی](docs/screenshots/phase-2/mobile-portrait-idle.png) · [کنش در موبایل عمودی](docs/screenshots/phase-2/mobile-portrait-action.png) · [موبایل افقی](docs/screenshots/phase-2/mobile-landscape.png) · [نمای ابزارها](docs/screenshots/phase-2/equipment-overview.png) · [نمای پرچم‌ها](docs/screenshots/phase-2/flags-detail.png)

تصویر نسخهٔ نقاشی دوم: [نمای رایانه](docs/screenshots/new-version/desktop-idle.png) · [نمای موبایل](docs/screenshots/new-version/mobile-portrait-idle.png) · [کنش ویژه](docs/screenshots/new-version/desktop-action.png)

## داستان پروژه

محمدجواد طرح بازی را در دفترش کشید. در نسخهٔ بازی، صفحهٔ بالایی دفتر محل نمایش کنش‌هاست و صفحهٔ پایینی ابزارها و نقشه را نگه می‌دارد. هر دو صفحه هم‌زمان روی یک صفحهٔ بازی نمایش داده می‌شوند؛ صفحه یا مرحلهٔ جداگانه‌ای وجود ندارد.

## وفاداری به نقاشی

نقاشی اصلی مرجع تصویری بازی است. ترتیب ده نماد، چهار منطقهٔ نقشه، شکل‌های نامنظم، پرچم‌ها، نشانهٔ انتخاب و شخصیت‌های کشیده‌شده حفظ شده‌اند. صفحهٔ بالایی به‌عنوان صحنهٔ نمایش کنش‌ها تفسیر شده است؛ منطقهٔ بزرگ و ناحیهٔ بیضی آن جای نمایش بازخورد هستند.

با توضیح صاحب پروژه، پرچم سه‌رنگ بزرگ، پرچم ایران با نشان الله است و نیروهای مقابل در داستان تخیلی با پرچم آمریکا و اسرائیل شناخته می‌شوند. تطبیق دو پرچم کوچک نقشه با این هویت‌ها از روی شکل آن‌ها استنباط شده است. پرچم صفحهٔ بالا و دو پرچم کوچک نامشخص خنثی می‌مانند. هیچ پرچمی هدف کنش نیست.

معنی دقیق بسیاری از نمادهای ابزار روشن نیست. تصویر هر ابزار شکل اصلی را نگه می‌دارد و تفسیر آن در [سند مرجع طراحی](design/DESIGN-SOURCE.md) به‌عنوان موقت ثبت شده است تا محمدجواد یا صاحب پروژه بتوانند آن را اصلاح کنند. SVGهای پرچم از منابع هندسی مستندشده در همان سند ساخته و در مخزن نگهداری می‌شوند؛ هیچ دارایی یا سرویس بیرونی هنگام اجرای بازی بارگیری نمی‌شود.

## روش بازی

1. در صورت تمایل، یکی از چهار منطقهٔ نقشه را انتخاب کنید. علامت نشانه‌گیرِ موجود، انتخاب را نشان می‌دهد؛ انتخاب منطقه به‌تنهایی کنشی انجام نمی‌دهد.
2. یکی از ده نماد ابزار را با ماوس، لمس یا صفحه‌کلید فعال کنید. کنش مربوط به همان ابزار فوراً در صفحهٔ بالا اجرا می‌شود و به کلیک دوم نیاز ندارد.
3. هر ابزار حرکت تصویری متفاوتی دارد. نتیجهٔ مشترک و کودکانهٔ بازی امن‌شدن منطقهٔ انتخابی است. اگر منطقه‌ای انتخاب نشده باشد، منطقهٔ شرقی هدف پیش‌فرض است.
4. پیام کوتاه فارسی خودکار ناپدید می‌شود. با پایان کنش، ابزارها دوباره آماده‌اند؛ استفادهٔ دوباره امن‌بودن منطقه را برنمی‌گرداند.

بازی از نمایش آسیب، خون، تلفات، تخریب واقعی یا هدف‌گیری جغرافیایی استفاده نمی‌کند. حرکت‌ها و تغییر رنگ‌ها نمادین و آرام هستند و با گزینهٔ کاهش حرکت مرورگر سازگارند.

نسخهٔ جداگانهٔ [نقاشی دوم](https://hmmftg.github.io/mohammad-java-land/new-version/) در دسترس است. این نسخه سه کنترل توپ در ردیفی بالای کشتی، سه ابزار ویژه، خانواده‌ها و نقشهٔ همان نقاشی را دارد. پرتابه‌ها از مبدأهای مشخص‌شده روی نقشه با مسیر خمیده و سرعت متناسب با ابزار حرکت می‌کنند؛ خط مسیر کم‌رنگ است تا خود ابزار و بازخورد هدف دیده شوند. این حرکت فقط بازخورد تصویری و کودکانه است و شبیه‌سازی فیزیکی یا نظامی نیست.

## اجرای محلی و آزمون

پیش‌نیاز توسعه و آزمون: Node.js نسخهٔ ۲۲ یا جدیدتر و npm. میزبانی تولیدی فقط فایل‌های ایستا را ارائه می‌کند و به Node.js نیاز ندارد.

```sh
npm ci
npm run dev
```

سرور محلی در `http://127.0.0.1:4173/` اجرا می‌شود. برای نصب مرورگر آزمون، `npx playwright install chromium` را اجرا کنید. دستورهای آزمون:

```sh
npm test
npm run test:ui
npm run test:screenshots
npm run test:release
npm run verify
```

آزمون‌های Playwright بازی را زیر پیشوند `/mohammad-java-land/` اجرا می‌کنند. آن‌ها دو پنل، شمار ابزار و منطقه‌ها، هندسهٔ پرچم‌ها، کنش‌های ده ابزار، ورودی ماوس/لمس/صفحه‌کلید، کاهش حرکت و نبود درخواست خارجی را بررسی می‌کنند. تصویرهای واقعی مرورگر در `docs/screenshots/phase-2/` نگهداری می‌شوند؛ تصویرهای Phase 1 در `docs/screenshots/` برای مقایسه باقی مانده‌اند.

## انتشار در GitHub Pages

گردش‌کار [`.github/workflows/ci-pages.yml`](.github/workflows/ci-pages.yml) برای Pull Request به `main` و push به `main` آزمون مرورگر را اجرا می‌کند. پس از موفقیت آزمون، فقط محتوای `public/` منتشر می‌شود. آخرین اجرای مشاهده‌شده تنظیم Pages و انتشار را با موفقیت گذراند. اجرای دستی از بخش **Actions** با `workflow_dispatch` نیز در دسترس است.

## حریم خصوصی و مجوز

بازی حساب کاربری، اطلاعات بازیکن، آمار، تبلیغ، سرویس بیرونی یا درخواست شبکه‌ای ندارد. عکس کامل HEIC در مخزن نیست. تصویر برش‌خوردهٔ نقاشی فقط برای مستندسازی در `design/` نگهداری می‌شود و در خروجی منتشرشدهٔ سایت قرار نمی‌گیرد.

مجوز MIT در فایل [`LICENSE`](LICENSE) کد پروژه را پوشش می‌دهد. پرچم‌ها به‌صورت SVG محلی ساخته شده‌اند؛ مرجع هندسی و وضعیت مجوز نشان ایران در [سند طراحی](design/DESIGN-SOURCE.md) ثبت شده است. نقاشی محمدجواد و شکل‌های مشتق‌شده از آن شامل مجوز کد نیستند؛ برای استفادهٔ جداگانه از آن‌ها با صاحب پروژه هماهنگ کنید.

---

## English summary

Mohammad-Java’s Land is a small, static Persian browser game made from Mohammad’s original notebook drawing. The upper notebook page is the action scene; the lower page keeps the ten original equipment icons and four map regions. Both stay visible on one page.

**Original game designer: Mohammad-Java.** One click or keyboard activation runs a distinct, gentle animation for the chosen existing tool. Players may select a lower-map region first; region selection alone does not act. Every tool has the same abstract result of making its mapped region safe. Unclear equipment identities remain provisional and are documented for the owner and designer.

The owner identified the large tricolor as Iran’s flag and the fictional opposing banners as the United States and Israel. The upper-page flag remains neutral because its identity is unclear. No flag is an action target. The project is fictional and child-friendly, with no realistic military simulation, backend, runtime dependency, external service, analytics, or player-data collection.

**[Play the original drawing](https://hmmftg.github.io/mohammad-java-land/)** — Phase 4 and its retry-safe deployment fix passed CI on December 5, 2026 ([run 47530995160](https://github.com/hmmftg/mohammad-java-land/actions/runs/47530995160)). The workflow reports successful deployment; direct live-site verification is added in Phase 5.

The second drawing is available as a separate page at [the new drawing version](https://hmmftg.github.io/mohammad-java-land/new-version/). Its three gun controls sit in a row above the ship and launch distinct, curved projectile animations from the paired map origins; motion timing varies by motif and distance. The faint trails keep the moving silhouettes and target feedback clear. These are visual effects, not a physics or military simulation. The existing game remains the default page, with links between the two static versions.

Run locally with Node.js 22+: `npm ci`, then `npm run dev`. Use `npm test` for behavior checks, `npm run test:ui` for Playwright’s interactive runner, `npm run test:screenshots` to capture the actual desktop and mobile views, or `npm run verify` for full validation. The workflow deploys only `public/` after successful validation on `main`.


## Phase 3 — بهبود ظاهر و تجربهٔ کاربری

هر دو نقاشی از سبک تصویری دوبعدی مشترک، رنگ‌بندی تازه، ابزارهای لمسی بزرگ‌تر و بازخورد فارسی خواناتر استفاده می‌کنند. قواعد بازی، ترتیب ابزارها، پرچم‌ها و اشیای نقاشی تغییر نکرده‌اند. در موبایل، ده ابزار نقاشی اول در دو ردیف پنج‌تایی قرار می‌گیرند.

[Design and verification notes](design/UI-UX-PHASE-3.md) · [Visual review instructions](docs/PHASE-3-VISUAL-REVIEW.md) · [Asset credits](design/ASSET-CREDITS.md)

Run `npm run verify` for current behavior and responsive tests. The Phase 3 browser screenshots are generated into their own folders and uploaded by CI; the previous screenshots remain historical comparisons.


## Phase 4 — نقاشی زنده
حرکت مستقل دست‌وپاهای شخصیت‌ها، حرکت ملایم اشیای موجود، قلم محلی وزیرمتن و بازخورد بهتر ابزارها، بدون افزودن قانون یا ابزار تازه. [گزارش مرحلهٔ چهارم](docs/PHASE-4-REVIEW.md) · [آزمایش با محمدجواد](docs/DESIGNER-PLAYTEST.md) · [مشخصات طراح](design/DESIGNER-SPECIFICATION.md). تصاویر و گزارش‌های آزمون جدید در خروجی CI قرار می‌گیرند.

## Phase 5 — آمادگی انتشار ۱٫۰٫۰

گزارش وضعیت انتشار: [RELEASE-CHECKLIST.md](docs/RELEASE-CHECKLIST.md) · [تاریخچهٔ تغییرات](CHANGELOG.md). گردش‌کار انتشار یک فایل ایستای `release.json` شامل نسخه، شناسهٔ commit و هش فایل‌های عمومی می‌سازد و پس از انتشار، هر دو نشانی بازی و محتوای دارایی‌ها را بررسی می‌کند. بازی هیچ درخواست تازه‌ای هنگام اجرا نمی‌فرستد. تأیید نهایی طراح و بررسی تصویری هنوز لازم است؛ نسخهٔ رسمی GitHub Release هنوز منتشر نشده است.


## نقاشی سوم

[بازی نقاشی سوم](https://hmmftg.github.io/mohammad-java-land/third-version/) — اشیای صفحهٔ بالا و قاب‌های صفحهٔ پایین با تصویرسازی دوبعدی و حرکت‌های نمادین. [مرجع طراحی](design/THIRD-DRAWING.md) · [گزارش بررسی](docs/THIRD-GAME-REVIEW.md). هویت شکل‌های نامشخص هنوز نیازمند تأیید طراح است. پس از ادغام و انتشار در دسترس خواهد بود.


## Phase 7 — دفتر نقاشی‌های محمدجواد

[دفتر نقاشی‌ها](https://hmmftg.github.io/mohammad-java-land/collection/) پس از ادغام و انتشار این مرحله، صفحهٔ انتخاب هر سه بازی است. نشانی‌های قبلی بازی‌ها تغییر نمی‌کنند. رابط دوبعدی مشترک، قاب‌های تازه، انتخاب‌های واضح و نوار پیوندها و پیام‌های ثابت، بدون تغییر قوانین بازی. [گزارش مرحلهٔ هفتم](docs/PHASE-7-UI-UX-REVIEW.md).


## Phase 8 — راهنمای بازی و ابزارهای خوانا

راهنمای فارسی در فضای پیام‌های قبلی، نام کوتاه ابزارها، حالت انتخاب واضح‌تر، رنگ‌آمیزی دفتر و کارت‌های فشردهٔ مجموعه در موبایل. مکان‌ها، قواعد و مسیر حرکت‌ها بدون تغییر هستند. [گزارش مرحلهٔ هشتم](docs/PHASE-8-PLAYABILITY-REVIEW.md).


## Phase 9 — جزئیات زندهٔ دوبعدی

بازتاب نور، جزئیات ظریف اشیا، حرکت مستقل اجزای کارتونی و اصلاح ترتیب کلید Tab. مسیر حرکت‌ها و قوانین قبلی حفظ شده‌اند. بررسی آمادگی فایل انتشار GitHub Pages نیز اضافه شده است. [گزارش مرحلهٔ نهم](docs/PHASE-9-DETAILS-REVIEW.md).


## Phase 10 — دفتر نقاشی رنگارنگ و زنده

با الهام از تصویر مفهومی، رنگ‌های بنفش، سبز و نارنجی برای سه نقاشی، بافت کاغذ، جزئیات رنگی و نورهای ملایم به کار رفته‌اند. قطعات تزئینی در چارچوب حرکت‌های قبلی جان می‌گیرند؛ قواعد و مختصات بازی تغییر نکرده‌اند. [گزارش مرحلهٔ دهم](docs/PHASE-10-PAINTED-NOTEBOOK.md).


## نسخهٔ جدید — دفتر مصور

در [صفحهٔ انتخاب بازی](https://hmmftg.github.io/mohammad-java-land/collection/) برای هر نقاشی دو پیوند مستقل وجود دارد: نسخهٔ قبلی و نسخهٔ جدید. نسخه‌های جدید از برش‌های واقعی تصاویر مفهومی ساخته‌شده، قاب‌های دفتر، نور ملایم و حرکت محلی اجزا استفاده می‌کنند. قواعد و مسیرهای قبلی حفظ شده‌اند.

- `illustrated/first/` — نقاشی اول
- `illustrated/second/` — نقاشی دوم
- `illustrated/third/` — نقاشی سوم

Run `npm run sync:illustrated` after editing a canonical HTML page. The release suite checks synchronization, local artwork and all seven public routes. See [illustrated edition review](docs/ILLUSTRATED-EDITIONS.md).


## دفتر مصور — نسخهٔ تولیدی

نسخه‌های جدید با برش‌های اصلی تصویر مفهومی، قاب‌ها و گوشه‌های واقعی، دکمه‌های مصور، کاغذ و صحافی، شخصیت‌ها و جزئیات اشیای جداشده به‌روزرسانی شده‌اند. هیچ تصویر ۸۰×۸۰ برای نسخهٔ جدید استفاده نمی‌شود. مسیرها و کنترل‌کننده‌های نسخهٔ قبلی حفظ شده‌اند. [گزارش تولید و نقشهٔ منابع](docs/PRODUCTION-NOTEBOOK.md).


## نسخهٔ تصویری نقاشی دوم

نسخهٔ آزمایشی مستقل در `illustrated/sea-picture/` از تصویر کامل تولیدشده به‌عنوان زمینه استفاده می‌کند. اشیای ویژه، خانواده، کشتی، قلعه، ابزارها و دکمهٔ نمایش روی همان تصویر قابل انتخاب هستند. جلوه‌های نور، موج و حباب به‌صورت لایه‌های جداگانه اضافه می‌شوند. نسخه‌های نقشه‌دار قبلی بدون تغییر باقی مانده‌اند. [جزئیات](docs/SEA-PICTURE-EDITION.md).


## نقاشی اول — دفتر زنده

نسخهٔ جدید نقاشی اول در مسیر `illustrated/first/` دارای دو بخش انتخاب ابزار و نمایش نتیجه است. ده ابزار، چهار سرزمین، حرکت نمایشی مستقل، بازنشانی و نمایش دوباره؛ نسخهٔ کلاسیک بدون تغییر باقی مانده است. قالب جدید در `scripts/templates/first-illustrated.html` نگهداری می‌شود.


ابزارهای نسخهٔ زندهٔ نقاشی اول اکنون ده طرح برداری SVG هستند. طرح هر ابزار در انتخاب، سکوی نمایش و حرکت یکسان است؛ بافت‌ها و مناظر تزئینی قبلی حفظ شده‌اند.

منظرهٔ نسخهٔ زندهٔ نقاشی اول نیز کاملاً برداری است: جنگل‌ها، خانه‌ها، فانوس دریایی، اسکله و قایق با جزئیات و حرکت مستقل SVG. تزیینات دفتر و نسخه‌های دیگر بدون تغییر باقی مانده‌اند.

در نسخهٔ زندهٔ نقاشی اول، پس از پایان حرکت، قلعهٔ کارتونی انتخاب‌شده به قطعات نمایشی تبدیل می‌شود و شعلهٔ کارتونی روی پرچم ظاهر می‌شود. نتیجه تا نمایش بعدی یا بازنشانی باقی می‌ماند؛ سایر قلعه‌ها و نسخه‌های کلاسیک تغییر نمی‌کنند.


در نسخهٔ زندهٔ نقاشی اول، ده ابزار نمایشی شامل پهپادها، هواپیما، موشک‌های کارتونی و فضایی، پرچم ایران و بالگرد با طرح‌های خیالی و کاملاً برداری عرضه می‌شوند. ملخ‌ها و جلوه‌های نور به‌صورت مستقل متحرک‌اند؛ مسیرهای نمایش و نسخه‌های دیگر بدون تغییر باقی مانده‌اند.


نسخهٔ جدید نقاشی دوم نیز از طرح‌های SVG برای آب، خاک، جعبهٔ حرم، کشتی، ساحل و سه تصویر نمایشی ابزارها استفاده می‌کند. هشت عضو خانواده، هفت نشان و رفتار نسخهٔ کلاسیک بدون تغییر حفظ شده‌اند. نسخهٔ تصویری مستقل نیز باقی مانده است.


پس‌زمینهٔ کاغذی تکراری در دفتر نقاشی‌ها و نسخه‌های جدید حذف شده است. در نسخهٔ جدید نقاشی دوم، تصویر متحرک نمایشی از همان تصویر برداری ابزار انتخاب‌شده استفاده می‌کند.


نسخهٔ جدید نقاشی سوم اکنون شامل ۱۷ تصویر برداری دست‌ساز است: پنج شیء، یازده قاب و پنگوئن. جزئیات فلزی، شیشه، چرخ‌ها، ملخ‌ها و جلوه‌های نور و آب به‌صورت SVG مستقل طراحی شده‌اند؛ انتخاب‌ها و رفتار اصلی بازی بدون تغییر باقی مانده‌اند.


## دفتر نقاشی‌ها و مسیرهای بازی (مرحلهٔ ۲۵)

صفحهٔ اصلی سایت اکنون دفتر نقاشی‌هاست؛ هر کارت نسخهٔ جدید را باز می‌کند. نسخه‌های کلاسیک و نسخهٔ تصویری نقاشی دوم همچنان در دسترس هستند.

| نقاشی | نسخهٔ جدید | نسخهٔ کلاسیک |
|---|---|---|
| اول | [بازی](https://hmmftg.github.io/mohammad-java-land/illustrated/first/) | [کلاسیک](https://hmmftg.github.io/mohammad-java-land/classic/first/) |
| دوم | [بازی](https://hmmftg.github.io/mohammad-java-land/illustrated/second/) | [کلاسیک](https://hmmftg.github.io/mohammad-java-land/new-version/) |
| سوم | [بازی](https://hmmftg.github.io/mohammad-java-land/illustrated/third/) | [کلاسیک](https://hmmftg.github.io/mohammad-java-land/third-version/) |

[نسخهٔ تصویری نقاشی دوم](https://hmmftg.github.io/mohammad-java-land/illustrated/sea-picture/)

The former root game now lives at `classic/first/`; the root and `collection/` share the collection UI. All other published paths remain unchanged. `scripts/navigation.mjs` defines the static navigation catalogue; `npm run sync:illustrated` keeps the generated entrance and illustrated pages synchronized. Navigation does not require JavaScript.


### مرحلهٔ ۲۶ — دفتر نقاشی‌های برداری

صفحهٔ اصلی و دفتر نقاشی‌ها اکنون گالری سه بازی است. پیش‌نمایش‌ها از همان آثار برداری بازی‌ها ساخته می‌شوند: منظره، کشتی و اشیای کارگاه. صفحه بدون جاوااسکریپت کار می‌کند و همهٔ هفت نسخه در دسترس هستند. برای بازسازی پیش‌نمایش‌ها و صفحهٔ اصلی از `npm run sync:illustrated` استفاده کنید.


### مرحلهٔ ۲۷ — جزئیات زنده و کنترل حرکت محیط

پرندگان و نور آفتاب در نقاشی اول، گل‌ها و صدف‌های ساحل در نقاشی دوم و برف و یخ اطراف پنگوئن در نقاشی سوم اضافه شده‌اند. در هر سه نسخهٔ جدید امکان توقف حرکت‌های محیطی وجود دارد، بدون تغییر رفتار اصلی بازی. قاب ابزارها ساده‌تر شده و حالت انتخاب و تمرکز صفحه‌کلید واضح‌تر است. تنظیم کاهش حرکت مرورگر نیز رعایت می‌شود.


### مرحلهٔ ۲۸ — جزئیات شخصیت‌ها و خوانایی در موبایل

هشت آدمک نقاشی دوم با جزئیات لباس، سایه و حرکت مستقل سر حفظ شده‌اند. در نقاشی سوم، چهره‌ها پلک می‌زنند و پنگوئن شال متحرک دارد. در نقاشی اول، چیدمان ابزارها در نمایشگرهای کوچک فضای بیشتری برای نوشته‌های فارسی دارد. توقف حرکت محیط و تنظیم کاهش حرکت مرورگر رعایت می‌شوند. پیش‌نمایش نقاشی سوم از همان منبع SVG بازسازی شده است.


### مرحلهٔ ۲۹ — نور، انعکاس و عمق محیط

انعکاس متحرک نور روی آب، جزئیات چمن و عمق کوهستان به نقاشی اول افزوده شده‌اند. در نقاشی دوم موج‌ها و کف ساحل جان گرفته‌اند و در نقاشی سوم نور و درخشش ملایم به قاب‌ها و اشیای منتخب اضافه شده است. این جزئیات با توقف حرکت محیط و کاهش حرکت مرورگر هماهنگ هستند. آثار تصویری قدیمی بدون حذف منبع به `docs/archive/` منتقل شده‌اند تا حجم انتشار کمتر شود. مسیرها و رفتار اصلی بازی‌ها بدون تغییر هستند.
