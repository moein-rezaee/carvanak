# پشتیبانی و تیکت

مرجع خواندنی، سرویس مستقل `corevia-ticketing` در `3147e2ead3ef` است. مبنا رفتار Ticket، TicketMessage، هندلرهای MyTickets و Tickets و TicketEvents، کنترلرها و معیارهای A8 تا A15 است. در اختلاف با OpenAPI تولیدشده، کد کنترلر ملاک است.

## قرارداد HTTP

هر دو پیشوند `/api/` و `/v1/api/` پذیرفته می‌شوند. بدنهٔ POST از نوع JSON است.

| مسیر | عملیات و ورودی | پاسخ موفق |
|---|---|---|
| my-tickets/create | POST با subject تا ۱۲۰، message تا ۲۰۰۰، category و priority، اختیاری productSlug تا ۶۴، attachment تا ۵۰۰ و orderId | 200 با ticketId و number |
| my-tickets و tickets | GET find با id | 200 با ticket و messages |
| my-tickets و tickets | GET search با status، query، pageNumber و pageSize | 200 با items و totalCount |
| my-tickets و tickets | POST reply با id و text تا ۲۰۰۰ و attachment اختیاری. فقط مدیریت می‌تواند isInternal بفرستد و یادداشت بسازد | 200 با messageId |
| my-tickets و tickets | POST resolve، close و reopen با id | 204 |
| tickets | POST assign با id و assigneeId و assigneeName اختیاری، release با id، triage با id و priority و category | 204 |
| tickets/stats | GET با tenantId | 200 با شمار پنج وضعیت و unassigned |
| ticket-events/search | GET با tenantId و ticketId اختیاری و صفحه‌بندی | 200 با items و totalCount |

دسته‌ها Technical، Billing، Training، Feature و Other هستند. اولویت‌ها Low، Normal، High و Urgent هستند. اعداد متناظر از یک شروع می‌شوند. پیوست فقط مرجع متنی است. جست‌وجو در عنوان یا با شماره مانند `%231`، جدیدترین ابتدا، صفحهٔ پیش‌فرض ۱ و اندازهٔ ۲۰ با بازهٔ ۱ تا ۱۰۰ است. مدیریت در جست‌وجو tenantId و فیلترهای priority، category، ownerId، assigneeId و unassigned دارد. آمار بدون مسئول فقط تیکت‌های فعال را می‌شمارد.

## دسترسی و گردش کار

- پیش‌فرض، نشست Bearer مشتری و پروفایل متناظر یا نشست مالک فروشگاه و هدر `X-Carvanak: 1` برای تغییر مدیریتی است. قلمرو محلی `local` است. هیچ سرویس هویت خارجی نیاز نیست.
- با تنظیم هر سه متغیر `CARVANAK_TICKETING_JWT_ISSUER`، `CARVANAK_TICKETING_JWT_AUDIENCE` و `CARVANAK_TICKETING_JWT_SECRET` فقط JWT امضاشده پذیرفته می‌شود. از sub، name، tenant، role و scope یا permission استفاده می‌شود. GET نیازمند ticketing.read و POST نیازمند ticketing.write است. admin و tenant-admin فقط قلمرو خود را مدیریت می‌کنند. operator و SuperAdmin برای مدیریت به همهٔ قلمروها دسترسی دارند. مسیر شخصی همیشه به مالک و قلمرو خود شخص محدود است.
- خطای ورودی و وضعیت 400، نبود احراز هویت 401، منع مدیریت یا قلمرو 403 و تیکت شخص دیگر در مسیر شخصی 404 است.
- ایجاد و پاسخ مشتری به AwaitingSupport می‌روند و پاسخ مشتری حل قبلی را پاک می‌کند. پاسخ پشتیبان به AwaitingCustomer می‌رود مگر در Resolved. یادداشت داخلی حتی در Closed مجاز است و وضعیت یا زمان آخرین پیام را تغییر نمی‌دهد. مشتری یادداشت را نمی‌بیند.
- حل و بستن تکراری زمان را حفظ می‌کنند. بازگشایی فقط از Resolved و Closed به Open می‌رود و هر دو زمان را پاک می‌کند. تیکت بسته پیام عمومی، تغییر مسئول، تغییر دسته و اولویت یا حل را نمی‌پذیرد. تخصیص بدون شناسه به خود پشتیبان انجام می‌شود.

## ذخیره و اتصال

نسخهٔ ۱۲ SQLite شامل ticketing_numbers، ticketing_tickets، ticketing_messages و ticketing_events است. شماره از ۱ در هر قلمرو شروع می‌شود. تغییر، پیام و رویداد بدون متن پیام در یک تراکنش ثبت می‌شوند. شمارندهٔ اتمی جای شمارش رکوردها را برای جلوگیری از تکرار شماره گرفته است.

دو افزودهٔ کاروانک در قلمرو local به شناسهٔ مشتری محلی وابسته‌اند. اتصال اختیاری سفارش از پورت Orders مالکیت را کنترل می‌کند. اگر JWT محلی استفاده شود sub باید همان شناسهٔ مشتری باشد. بعد از ثبت پاسخ عمومی پشتیبان، پورت Alerts از طریق پروفایل مشتری به اشتراک‌های Push همان شماره اعلان می‌دهد. بدون ارائه‌دهنده ارسال انجام نمی‌شود. شکست ارسال تراکنش را برنمی‌گرداند و صف تکرار ندارد.

## شواهد و محدودیت‌ها

`TestTicketAPI` هر ۱۸ مسیر، سفارش سبد، یادداشت، مجوز، جداسازی، آمار و فراخوانی اعلان را می‌سنجد. `TestLifecycle` گذارها و `TestTicketUpgradeConcurrencyAndRollback` ارتقا، شکست ثبت رویداد، ۱۲ ایجاد هم‌زمان از دو اتصال و بازخوانی فایل را می‌سنجند. تحویل Push به دستگاه واقعی باز است. رابط کاربری و MCP در برنامهٔ جداگانه قرار دارند.

## [پذیرش دارای هویت](../auth-linux.md)

هر ۱۸ مسیر با هویت آزمایشی بررسی شد. در پاسخ JWT دسته، اولویت، وضعیت و نوع نویسنده عددی هستند. مسیر نشست محلی نام‌ها را حفظ می‌کند.
