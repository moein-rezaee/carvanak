# مرجع API کاروانک · مرحلهٔ ۶.۱۰

تعداد عملیات مربوط به نصب پیش‌فرض است. [ماژول‌های فعال](module-lifecycle.md) تعیین می‌کنند کدام مسیرها و اسناد نمایش داده شوند.

پس از ورود مالک، در پنل مدیریت «ماژول‌ها» را باز کنید. در /admin/modules برای هر ماژول یک مرجع Scalar محلی و لینک دریافت OpenAPI وجود دارد. برای دریافت سند، به انتهای مسیر Scalar عبارت /openapi.json را اضافه کنید. درخواست‌های آزمایشی روی فروشگاه جاری اجرا می‌شوند و تغییرات واقعی می‌سازند. برای عملیات نوشتن از نصب آزمایشی استفاده کنید.

| سند | تعداد عملیات | مسیر Scalar |
|---|---:|---|
| [علاقه‌مندی‌ها](../internal/web/wishlist.openapi.json) | 3 | `/admin/docs/wishlist` |
| [امتیازها](../internal/web/ratings.openapi.json) | 5 | `/admin/docs/ratings` |
| [دیدگاه‌ها](../internal/web/reviews.openapi.json) | 5 | `/admin/docs/reviews` |
| [سبد خرید](../internal/web/basket.openapi.json) | 15 | `/admin/docs/basket` |
| [محتوا](../internal/web/content.openapi.json) | 4 | `/admin/docs/content` |
| [قالب](../internal/web/theme.openapi.json) | 6 | `/admin/docs/theme` |
| [ناوبری](../internal/web/navigation.openapi.json) | 4 | `/admin/docs/navigation` |
| [کاتالوگ](../internal/web/catalog.openapi.json) | 57 | `/admin/docs/catalog` |
| [مشتریان](../internal/web/customer.openapi.json) | 56 | `/admin/docs/customer` |
| [تخفیف](../internal/web/discount.openapi.json) | 5 | `/admin/docs/discount` |
| [هویت](../internal/web/identity.openapi.json) | 35 | `/admin/docs/identity` |
| [یکپارچه‌سازی](../internal/web/integration.openapi.json) | 11 | `/admin/docs/integration` |
| [فاکتور](../internal/web/invoice.openapi.json) | 12 | `/admin/docs/invoice` |
| [لایسنس](../internal/web/licensing.openapi.json) | 16 | `/admin/docs/licensing` |
| [رسانه](../internal/web/media.openapi.json) | 6 | `/admin/docs/media` |
| [اعلان‌ها](../internal/web/notification.openapi.json) | 7 | `/admin/docs/notification` |
| [سفارش‌ها](../internal/web/order.openapi.json) | 15 | `/admin/docs/order` |
| [پرداخت](../internal/web/payment.openapi.json) | 10 | `/admin/docs/payment` |
| [ارجاع](../internal/web/referral.openapi.json) | 17 | `/admin/docs/referral` |
| [پشتیبانی](../internal/web/ticketing.openapi.json) | 22 | `/admin/docs/ticketing` |

۹ عملیات پشتیبانی حساب مشتری با کوکی در سند هویت قرار دارند. مجموع ۳۱۱ جفت مسیر و روش HTTP است. ۵۷ عملیات کاتالوگ شامل ۴۵ مسیر مرجع، ۱۰ عملیات مدیریت بومی و خواندن و نوشتن /api/v1/products است. برای تیکت، ارجاع و لایسنس هر دو پیشوند /v1/api و /api در بخش servers یک سند تعریف شده‌اند. مسیرهای هم‌معنی دوباره شمرده نمی‌شوند. صفحات HTML، دارایی‌های قالب، healthz، HEAD و OPTIONS خودکار عملیات تجاری نیستند.

نشست مالک فقط برای نمایش راهنما لازم است. مجوز اجرای هر درخواست را سرویس مقصد بررسی می‌کند. مسیرهای شخصی به هویت مشتری نیاز دارند. برای درخواست‌های مدیریتی تغییردهنده، هدر X-Carvanak را در مسیرهای مشخص‌شده ارسال کنید. مقادیر کلید و توکن را داخل اسناد ذخیره نکنید. /api/v1/openapi.json همچنان فقط مرجع ۱۱ عملیات اتصال خارجی است.

## تفاوت عمدی با مرجع

- قلم و قیمت از همان مسیرهای POST و PUT و DELETE استفاده می‌کنند. POST شناسهٔ ساخته‌شده و ۲۰۱ برمی‌گرداند. PUT و DELETE موفق ۲۰۴ می‌دهند. موجودی با ویرایش قلم بازنویسی نمی‌شود. قیمت اول، قیمت اصلی مثبت و صحیح است. حذف قیمت اصلی کالای قابل‌فروش یا دارای موجودی و حذف قلم دارای قیمت، تصویر، طبقه‌بندی یا موجودی با ۴۰۹ رد می‌شود. تغییر نام گروه چندتنوعی از مسیر تک‌قلم مجاز نیست.
- Order/Batch آرایهٔ orders با ۱ تا ۵۰ عضو می‌گیرد. customerId را برای هر عضو مشخص کنید تا ثبت مشتری خارج تراکنش اتفاق نیفتد. درج سفارش، کلید تکرار و رویدادها در یک تراکنش انجام می‌شود. در صورت خطا تمام درج‌های جدید بازمی‌گردند.
- DELETE سفارش بسته را از فهرست و خواندن مستقیم API خارج می‌کند. رکورد اصلی برای ارجاعات مالی و یکپارچه‌سازی با archived=true می‌ماند. این عملیات بازپرداخت یا آزادسازی موجودی انجام نمی‌دهد.
- Invoice/BasedOnOrder پس از صدور، شناسه و ۲۰۱ می‌دهد. تکرار همان منبع به همان فاکتور می‌رسد.
- تنها ۵۰۱ اختیاری سبد مربوط به نبود پورت کوپن در نمونهٔ بدون تخفیف است. برنامهٔ اصلی سرویس تخفیف را تزریق می‌کند.

## آزمون

با go test ./internal/web -run TestModuleOpenAPICoverage -v تطابق روش، مسیر و پارامترهای مسیر را بررسی کنید. در ماژول‌های دارای جدول مسیر، منبع مقایسه همان جدول است. برای هندلرهای دست‌نویس فهرست مورد انتظار در آزمون نگهداری می‌شود. تغییر آن‌ها باید همراه تغییر آزمون باشد.

هر ۲۰ سند با swagger-parser به‌صورت محلی بررسی شدند. آزمون Chrome در web/admin/taxonomy-check.cjs در یک فروشگاه موقت اولین عملیات هر مرجع را در Scalar پیدا می‌کند. نمونه‌های ذخیره‌شدهٔ مرجع تغییر نکرده‌اند. آزمون‌های اختلاف رفتار، پاسخ محلی مورد انتظار برای موارد قبلی ۵۰۱ را جداگانه بررسی می‌کنند. این آزمون‌ها تمام عملیات ۳۱۱گانه را روی سرویس‌های زندهٔ بیرونی اجرا نمی‌کنند.
