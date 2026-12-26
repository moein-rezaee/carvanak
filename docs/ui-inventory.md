# موجودی رابط مدیریت

خروجی `node web/admin/audit.mjs` بر اساس رجیستری و قراردادهای همین نسخه. عددها عملیات عمومی پنل در نقش مالک هستند. صفحات اختصاصی جداگانه بررسی می‌شوند.

| ماژول | صفحه | خواندن | تغییر |
|---|---|---:|---:|
| سبد خرید | سبدهای خرید · baskets | 2 | 0 |
| کاتالوگ | طبقه‌بندی · taxonomy | اختصاصی | اختصاصی |
| کاتالوگ | کالاها · products | اختصاصی | اختصاصی |
| کاتالوگ | موجودی و قیمت‌گذاری · inventory | 23 | 22 |
| محتوا و مجله | محتوا و مجله · content | اختصاصی | اختصاصی |
| مشتریان | کشورها · locations | اختصاصی | اختصاصی |
| مشتریان | استان‌ها · provinces | اختصاصی | اختصاصی |
| مشتریان | شهرها · cities | اختصاصی | اختصاصی |
| مشتریان | پروندهٔ مشتریان · customers | 23 | 24 |
| تخفیف | کدهای تخفیف · coupons | 3 | 2 |
| هویت | دسترسی‌ها و نشست‌ها · team | 1 | 1 |
| یکپارچه‌سازی | کلیدها و گزارش اتصال · connections | 2 | 2 |
| فاکتور | فاکتور و رسید · invoices | 3 | 6 |
| لایسنس | مجوزهای نرم‌افزار · licenses | 6 | 8 |
| رسانه | کتابخانهٔ رسانه · library | اختصاصی | اختصاصی |
| فهرست‌های فروشگاه | فهرست‌های فروشگاه · navigation | اختصاصی | اختصاصی |
| اعلان‌ها | اعلان‌ها و اشتراک پوش · messages | 2 | 3 |
| سفارش‌ها | مدیریت سفارش‌ها · orders | 2 | 9 |
| پرداخت | پرداخت و بازپرداخت · payments | 2 | 2 |
| امتیازها | بررسی امتیازها · ratings | اختصاصی | اختصاصی |
| ارجاع | معرف‌ها و پاداش‌ها · referrals | 6 | 7 |
| دیدگاه‌ها | بررسی دیدگاه‌ها · reviews | اختصاصی | اختصاصی |
| قالب فروشگاه | قالب فروشگاه · themes | اختصاصی | اختصاصی |
| پشتیبانی | صندوق پشتیبانی · support | 5 | 8 |
| علاقه‌مندی‌ها | کالاهای محبوب · popular | 1 | 0 |

25 صفحه و 175 عملیات عمومی. این شمارش به‌تنهایی صحت ذخیرهٔ همهٔ فیلدها را اثبات نمی‌کند.

## کنترل‌های پلی‌بوک

- [جدول داده‌ها](../web/preview/controls.html#table) · DataTable
- [دکمه](../web/preview/controls.html#button) · Button · IconButton
- [تاریخ شمسی و میلادی](../web/preview/controls.html#date) · DatePicker
- [ورودی و متن بلند](../web/preview/controls.html#field) · Input · Textarea
- [انتخاب تکی و چندتایی](../web/preview/controls.html#select) · ComboBox · MultiSelect
- [گزینه و کلید](../web/preview/controls.html#choice) · Checkbox · Radio · Switch
- [اعتبارسنجی فرم](../web/preview/controls.html#validation) · Validation
- [نشان و برچسب](../web/preview/controls.html#badge) · Badge · Tag
- [هشدار و پیام](../web/preview/controls.html#notice) · Alert · Toast
- [بارگذاری](../web/preview/controls.html#loading) · Skeleton · Loading
- [وضعیت خالی](../web/preview/controls.html#empty) · Empty State
- [دیالوگ و کشو](../web/preview/controls.html#overlay) · Modal · Drawer
- [راهنما و منو](../web/preview/controls.html#dropdown) · Tooltip · Dropdown
- [زبانه و آکاردئون](../web/preview/controls.html#tabs) · Tabs · Accordion
- [صفحه‌بندی](../web/preview/controls.html#pages) · Pagination
- [مسیر صفحه](../web/preview/controls.html#path) · Breadcrumb
- [منوی مدیریت](../web/preview/controls.html#sidebar) · Workspace navigation
