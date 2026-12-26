# چرخهٔ ماژول‌ها · ۶.۹.۲

در حالت پیش‌فرض هر ۲۰ ماژول فعال‌اند. قبل از ارتقا، پشتیبان سازگار با SQLite بگیرید و تنظیمات قبلی را نگه دارید. برای مثال، متغیر زیر را در محیط سرویس قرار دهید و سرویس را دوباره راه‌اندازی کنید.

```sh
CARVANAK_DISABLED_MODULES=ratings,wishlist
```

فهرست نهایی را در گزارش شروع و پنل مالک در `/admin/modules` بررسی کنید. برای بازگرداندن هر قابلیت، نام آن و پیش‌نیازهایش را از فهرست حذف و دوباره راه‌اندازی کنید. گزینهٔ قدیمی `CARVANAK_DISABLE_RATINGS=1` هم‌زمان اعمال می‌شود. نصب افزونه هنگام اجرا در برنامهٔ آینده است.

## پیش‌نیازهای مستقیم

| ماژول | نیازمند |
|---|---|
| basket | order |
| catalog | identity |
| content | catalog, media |
| customer | identity |
| discount | catalog, customer |
| identity | هستهٔ الزامی |
| integration | payment |
| invoice | order |
| licensing | invoice |
| media | identity |
| navigation | content |
| notification | identity |
| order | catalog, customer |
| payment | invoice |
| ratings | catalog, customer |
| referral | invoice |
| reviews | catalog, customer |
| theme | content |
| ticketing | order, media |
| wishlist | catalog, customer |

خاموش کردن پیش‌نیاز، وابسته‌های مستقیم و غیرمستقیم را نیز خاموش می‌کند. مثلاً بدون پرداخت، یکپارچه‌سازی هم خاموش می‌شود چون به جریان کامل دادهٔ فروش متکی است. نام ناشناخته، غیرفعال‌سازی identity یا گراف نامعتبر مانع اجرای برنامه می‌شود. هنگام وجود سبد در حال تسویه یا پرداخت ناتمام، اگر تنظیم جدید ماژول مربوط را خاموش کند، برنامه شروع نمی‌شود. تنظیمات قبلی را برگردانید، عملیات معلق را تکمیل و سپس دوباره اقدام کنید.

## اثر بر داده و دسترسی

- مسیرهای عملیاتی، پنل، Scalar، اسناد OpenAPI، کنترل‌های فروشگاه و کارهای پس‌زمینه از وضعیت مؤثر پیروی می‌کنند. با خاموش شدن کاتالوگ، صفحهٔ اصلی به مدیریت هدایت می‌شود.
- نصب تازه طرح‌های لازم را می‌سازد. فعال‌سازی بعدی در تراکنش، جدول‌های لازم را اضافه می‌کند. غیرفعال‌سازی هیچ جدول یا رکورد قبلی را پاک نمی‌کند. نسخه‌های قدیمی برای حفظ داده زنجیرهٔ ارتقا تا نسخهٔ ۲۵ را طی می‌کنند و ممکن است جدول غیرفعال هم داشته باشند.
- برای حفظ پیوستگی داده، ثبت تغییرات در تریگرهای موجود، محافظت از ارجاعات رسانه و تسویهٔ ارجاع فاکتورهای قبلی ادامه دارد. خاموش کردن ماژول راه پاک‌سازی داده نیست.

## بازآزمایی

```sh
go test -count=1 ./internal/platform/sqlite ./internal/web -run 'Test(Module|ExistingTaxonomy|BasketDisable|PaymentDisable)'
CARVANAK_TEST_MODULE_CYCLE=1 CARVANAK_UPGRADE_SOURCE=/path/to/backup.db go test -count=1 -v ./internal/platform/sqlite -run TestUpgradeBackup
```

آزمون دوم روی کپی انجام می‌شود. نمونه‌ای با عملیات مالی معلق باید ابتدا با تنظیمات فعال بررسی شود.
