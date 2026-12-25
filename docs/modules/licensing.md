# لایسنس و فعال‌سازی

مرجع خواندنی `corevia-licensing` در `5ba4a21` است. مبنای انتقال، رفتار License و SigningKey، هندلرهای Application، کنترلرها و قراردادهای AccessCodes و Licensing در Kit است. فروشگاه بدون صدور لایسنس، سرویس ابری یا کلید از پیش تنظیم‌شده اجرا می‌شود.

## قرارداد HTTP

هر دو پیشوند `/api/` و `/v1/api/` پشتیبانی می‌شوند. بدنهٔ POST از نوع JSON است. پاسخ‌های این بخش با no-store برمی‌گردند.

| مسیر | ورودی | پاسخ موفق |
|---|---|---|
| POST licenses/issue | tenantId، customerId، customerName، productId، features و فیلدهای اختیاری زیر | 200 با licenseId، serialNumber، activationKey و keyPrefix |
| POST licenses/activate | activationKey و machineHash | 200 با سند امضاشده |
| POST licenses/verify | documentJson به صورت رشتهٔ JSON تا ۸۰۰۰ واحد UTF-16 | 200 با isValid و failure |
| GET licenses/find | id | 200 با مشخصات لایسنس بدون کلید فعال‌سازی |
| GET licenses/search | tenantId و فیلترهای اختیاری status و customerId | 200 با items و totalCount |
| GET licenses/export | id | 200 با سند امضاشده برای دستگاه متصل |
| POST licenses/renew | id و expiresAtUtc یا null برای نامحدود | 204 |
| POST licenses/amend | id و features و سقف‌های جدید | 204 |
| POST licenses/suspend و licenses/revoke | id و reason تا ۵۰۰ | 204 |
| POST licenses/resume و licenses/unbind | id | 204 |
| GET license-events/search | tenantId و licenseId اختیاری | 200 با items و totalCount |
| POST signing-keys/rotate | tenantId | 200 با keyId و publicKeyPem |
| GET signing-keys/search | tenantId | 200 با items به ترتیب جدیدترین |
| GET signing-keys/find | tenantId و keyId | 200 با publicKeyPem و status |

جست‌وجوی لایسنس و رویداد از قدیمی‌ترین رکورد با pageNumber پیش‌فرض ۱ و pageSize پیش‌فرض ۲۰ و بازهٔ ۱ تا ۱۰۰ انجام می‌شود.

سه مسیر activate، verify و signing-keys/find عمومی هستند. مسیرهای دیگر نشست مالک می‌خواهند و برای POST هدر `X-Carvanak: 1` لازم است. مالک نصب دسترسی اپراتور دارد و قلمرو پیش‌فرض local است. با تنظیم هر سه متغیر `CARVANAK_LICENSING_JWT_ISSUER` و `CARVANAK_LICENSING_JWT_AUDIENCE` و `CARVANAK_LICENSING_JWT_SECRET` فقط JWT پذیرفته می‌شود. نقش‌های admin و tenant-admin به tenant خود محدودند. operator و SuperAdmin بین قلمروها دسترسی دارند. هویت از sub گرفته می‌شود. خطای ورودی و وضعیت 400، نبود احراز هویت 401، دسترسی غیرمجاز 403 و شناسهٔ ناموجود 404 است.

## قواعد و اتصال فروش

- features رشته‌ای با جداکنندهٔ ویرگول است. نام‌ها کوچک، مرتب و یکتا می‌شوند. هر نام تا ۶۴ کاراکتر از حروف لاتین، ارقام، نقطه، خط تیره و زیرخط دارد. maxCompanies، maxDevices و maxDeviceGroups غیرمنفی یا null هستند. expiresAtUtc باید در آینده یا null باشد. machineHash اختیاری در صدور، اولین دستگاه را مشخص می‌کند.
- صدور دستی مستقل است. افزودهٔ کاروانک، invoiceId اختیاری در قلمرو local است. پورت Purchases از ماژول فاکتور، پرداخت‌شدن، تطابق customerId و وجود ردیف مثبت با itemId برابر productId را کنترل می‌کند. مسیر آزموده‌شده از سبد تا سفارش، فاکتور، رسید و صدور است. پرداخت به‌تنهایی مجوز خودکار صادر نمی‌کند.
- اولین فعال‌سازی دستگاه را متصل می‌کند. تکرار روی همان دستگاه مجاز است. دستگاه دیگر تا unbind رد می‌شود. تعلیق قابل رفع و لغو قطعی است. صدور سند برای لایسنس تعلیق‌شده، لغوشده، منقضی یا بدون دستگاه مجاز نیست.
- سند جدید فرمت ۲ با RSA-3072 و SHA-256 و PKCS#1 v1.5 است. چرخش، کلید قبلی را بازنشسته و کلید عمومی آن را برای بررسی اسناد قبلی حفظ می‌کند. بررسی آنلاین مانند هندلر مرجع فقط فرمت ۲ را می‌پذیرد. ابتدا کلید، امضا و انقضای خود سند، سپس وجود سریال و وضعیت لغو یا تعلیق بررسی می‌شوند. unbind و تغییر امکانات، سند قبلی را خودکار باطل نمی‌کنند. بررسی آفلاین فرمت‌های ۱ و ۲ با کلید عمومی مورد اعتماد و شناسهٔ دستگاه انجام می‌شود.

## نگهداری و بازیابی

SQLite نسخهٔ ۱۳ مالک جدول‌های licensing_licenses، licensing_keys و licensing_events است. کلید فعال‌سازی فقط در پاسخ صدور دیده می‌شود. پیشوند و HMAC در پایگاه ذخیره می‌شوند. ثبت تغییر و ممیزی اتمی است. برای کلید نامعتبر، پاسخ یکسان و رویداد refused در قلمرو unknown ثبت می‌شود. رکورد ممیزی شامل سند، امضا یا کلید محرمانه نیست.

پورت Secrets در اجرای محلی از پوشهٔ `licensing-secrets` زیر مسیر داده استفاده می‌کند. فایل pepper و کلید خصوصی هر قلمرو در مسیر `{tenant}/platform/shared/licensing/{keyId}/v1/PRIVATE_KEY_PEM` با دسترسی 0600 نگهداری می‌شوند. این پوشه را همراه پشتیبان سازگار SQLite، محرمانه و خارج از دسترس وب نگه دارید. برای بازیابی، هر دو را از یک نسخه برگردانید. گم‌شدن pepper بعد از صدور با تولید خودکار مقدار تازه جبران نمی‌شود.

## شواهد و حدود تطبیق

- TestLicensingAPI هر ۱۶ مسیر، منع دسترسی، JWT، اتصال فروش، چرخش، کلید ناشناخته، دستکاری سند و چرخهٔ تغییر وضعیت را بررسی می‌کند.
- TestLicenseUpgradeBindingAndAudit ارتقای ۱۲ به ۱۳، شکست عمدی ممیزی و برگشت اتصال، رقابت دو نویسنده، بازگشایی فایل و فقدان pepper را بررسی می‌کند.
- در آزمایش مستقل، LicenseCanonicalizer از کتابخانهٔ مرجع net9.0 و RSA در ‎.NET امضای Go را برای نام فارسی و ایموجی تأیید کردند. TestKitDocuments با دو نمونهٔ مصنوعی امضاشده در ‎.NET و کلید عمومی داخل testdata جهت عکس را می‌سنجد.
- [۲۴ درخواست بدون نشست](../backend-acceptance.md) در میزبان ‎.NET 10 مقایسه شد.  CLI و MCP جزو این مرحلهٔ HTTP نیستند.

## [پذیرش دارای هویت](../auth-linux.md)

۱۳ مسیر دارای هویت، صدور، جست‌وجو، خروجی امضاشده و بررسی امضا، تمدید، اصلاح، آزادسازی، تعلیق، بازگشت، ابطال و چرخش کلید.
