# سرزمین محمد

## Mohammad-Java's Land

**طراح اصلی بازی: محمد**

این بازی بر اساس نقاشی و طراحی اولیه محمد ساخته شده است. هدف پروژه، تبدیل تخیل و ایده‌های یک کودک به یک بازی واقعی و قابل اجرا، با حفظ وفاداری به طرح اصلی اوست.

این بازی صرفاً یک بازی کودکانه و تخیلی است و شبیه‌سازی جنگ واقعی یا عملیات نظامی نیست.

> **[نشانی بازی در GitHub Pages](https://hmmftg.github.io/mohammad-java-land/)**
>
> انتشار زنده هنوز تأیید نشده است. این نشانی پس از فعال‌شدن GitHub Pages و انتشار موفق شاخهٔ `main` در دسترس خواهد بود.

### تصویر بازی

![نمای واقعی بازی در اندازهٔ دسکتاپ، ۱۲۸۰ در ۸۰۰](docs/screenshots/desktop-1280x800.png)

نماهای دیگر: [موبایل افقی](docs/screenshots/mobile-landscape-844x390.png) · [موبایل عمودی](docs/screenshots/mobile-portrait-390x844.png)

## داستان پروژه

محمد این بازی را در دفتر خود کشید. این پروژه طرح او را به یک صحنهٔ تعاملی تبدیل می‌کند: ردیف نمادهای خودش، پرچم، شکل‌های نقشه و نشانه‌های کوچک در جای خود می‌مانند و با انتخاب نماد و منطقه، بازیکن می‌تواند یک منطقه را امن کند. هیچ منوی شروع یا صفحهٔ دیگری وجود ندارد؛ بازی مستقیم باز می‌شود.

## وفاداری به نقاشی

نقاشی اصلی مرجع طراحی است. صفحهٔ پایین دفتر صحنهٔ بازی است و صفحهٔ بالا فقط برای درک بهتر شکل منطقه‌ها، پرچم‌ها و نشانهٔ انتخاب استفاده شده است. با توضیح شما، پرچم سه‌رنگ با نشان الله، پرچم ایران است و نیروهای مقابل در داستان تخیلی با پرچم آمریکا و اسرائیل نشان داده می‌شوند. تطبیق پرچم کجِ راه‌راه با آمریکا و پرچم ستاره‌دار با اسرائیل از روی شکل نمادها استنباط شده است. این شناسایی فقط ظاهر پرچم‌های موجود را مشخص می‌کند و کنش جداگانه‌ای برای آن‌ها اضافه نمی‌کند. چون معنی نمادهای ردیف ابزار روشن نیست، همهٔ آن‌ها یک واکنش ساده و قابل برگشت دارند. این فرض‌ها در [سند تحلیل نقاشی](design/DESIGN-SOURCE.md) ثبت شده‌اند.

بازی با SVGهای دست‌ساز و ساده بازسازی شده است؛ دارایی آماده یا گرافیک بیرونی ندارد. تصویر مرجع داخل سایت منتشر نمی‌شود و تنها در پوشهٔ طراحی مخزن نگهداری می‌شود.

## روش بازی

1. یکی از نمادهای ردیف بالای نقاشی را انتخاب کنید.
2. یکی از چهار شکل موجود در نقشه را انتخاب کنید.
3. منطقه امن می‌شود؛ با انتخاب دوباره، می‌توانید آن را به حالت قبلی برگردانید.

علامت انتخابِ موجود در نقاشی محل انتخاب را نشان می‌دهد. بازخورد فارسی پس از چند لحظه خودکار ناپدید می‌شود. بازی با ماوس و صفحهٔ لمسی کار می‌کند.

## اجرای محلی و آزمون

پیش‌نیازها: Node.js 22 یا جدیدتر و npm. سرور تولیدی به Node.js نیاز ندارد؛ Node فقط برای توسعه و آزمون محلی استفاده می‌شود.

```sh
npm ci
npm run dev
```

سرور محلی در `http://127.0.0.1:4173/` اجرا می‌شود. برای آزمون Playwright و گرفتن تصویرها:

```sh
npm test
npm run test:ui
npm run test:screenshots
npm run verify
```

آزمون‌ها بازی را زیر پیشوند `/mohammad-java-land/` نیز اجرا می‌کنند تا سازگاری با نشانی پروژه در GitHub Pages بررسی شود. تصویرهای تأییدشده در `docs/screenshots/` ذخیره می‌شوند.

## انتشار در GitHub Pages

گردش‌کار `.github/workflows/ci-pages.yml` آزمون مرورگر را برای Pull Request به `main` و هر push به `main` اجرا می‌کند. پس از موفقیت آزمون، فقط محتوای `public/` منتشر می‌شود. برای فعال‌سازی اولیه در مخزن GitHub، در **Settings → Pages** منبع انتشار را روی **GitHub Actions** بگذارید. اجرای دستی هم از بخش **Actions** با `workflow_dispatch` ممکن است.

## حریم خصوصی

بازی هیچ حساب کاربری، اطلاعات بازیکن، آمار، تبلیغ، سرویس بیرونی یا درخواست شبکه‌ای ندارد. تصویر اصلی HEIC و عکس کامل محیط در مخزن نیستند. نسخهٔ برش‌خوردهٔ نقاشی برای مستندسازی در `design/original-drawing.png` نگهداری می‌شود و در خروجی منتشرشدهٔ سایت قرار نمی‌گیرد.

## مجوز

مجوز MIT در فایل [LICENSE](LICENSE) برای کد منبع پروژه است. نقاشی اصلی و تصویرهای SVG برگرفته از آن شامل مجوز کد نیستند؛ برای استفادهٔ جداگانه از آن‌ها با صاحب پروژه هماهنگ کنید.

---

## English summary

Mohammad-Java's Land is a small, static Persian browser game made from Mohammad's original notebook drawing. The lower notebook page is reconstructed as one interactive SVG scene. Players choose one of the ten drawn symbols and a drawn region to toggle a gentle, reversible safe state. The game has Persian feedback, mouse and touch support, no external runtime services, and no added menu screens.

**Original game designer: Mohammad-Java.** The upper notebook page informs the visual shapes only; it is not a second level. Following the project owner's clarification, the tricolor is Iran's flag with the Allah emblem, and the fictional opposing flags represent the United States and Israel. Matching the two small banners to those identities is an inference from their stripes and star-like marks. Tool symbols with unclear meanings share a minimal interaction. See [design/DESIGN-SOURCE.md](design/DESIGN-SOURCE.md) for the visual inventory and assumptions.

**[GitHub Pages destination](https://hmmftg.github.io/mohammad-java-land/)** — live publication has not yet been verified; the URL is expected to work after Pages is configured and `main` deploys successfully.

Run locally with Node.js 22+: `npm ci`, then `npm run dev`. Use `npm test` for Playwright behavior checks, `npm run test:ui` for the interactive runner, `npm run test:screenshots` to capture the desktop and mobile views, or `npm run verify` for the full validation run. GitHub Pages is configured in `.github/workflows/ci-pages.yml` and deploys only `public/` after successful validation on `main`.

The uncropped HEIC photo is not in the repository. The privacy-cropped reference is kept under `design/` and excluded from deployment. The game collects no player data and makes no runtime requests to external services. The MIT license covers the source code only; the original drawing and its derived SVG illustrations are excluded.
