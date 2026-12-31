# شناسنامهٔ ماژول‌های کاروانک

خروجی web/admin/coverage.mjs از شناسنامه‌ها و [دفتر عملیات](admin-coverage.tsv). تعداد مسیر، شاهد موفقیت فرم یا مجوز نیست. صفحات مشترک پوسته و پیشخوان خارج از این شمارش‌اند.

|ماژول|صفحات مدیریت|نیاز مستقیم|عملیات مستند|
|---|---|---|---|
|[مدیریت دسترسی](../docs/modules/accessmanager.md) (accessmanager)|[نقش‌ها و دسترسی‌ها](../web/admin/modules/accessmanager/pages/accessmanager.vue)|identity|4|
|[سبد خرید](../docs/modules/basket.md) (basket)|[سبدهای خرید](../web/admin/pages/baskets.ts)|order|15|
|[کاتالوگ](../docs/modules/catalog.md) (catalog)|[طبقه‌بندی](../web/admin/pages/taxonomy.ts)، [کالاها](../web/admin/pages/products.ts)، [موجودی و قیمت‌گذاری](../web/admin/pages/inventory.ts)|identity|57|
|[محتوا و مجله](../docs/modules/content.md) (content)|[محتوا و مجله](../web/admin/pages/content.ts)|catalog، media|4|
|[مشتریان](../docs/modules/customer.md) (customer)|[کشورها](../web/admin/pages/locations.ts)، [استان‌ها](../web/admin/pages/provinces.ts)، [شهرها](../web/admin/pages/cities.ts)، [پروندهٔ مشتریان](../web/admin/pages/customers.ts)|identity|56|
|[تخفیف](../docs/modules/discount.md) (discount)|[کدهای تخفیف](../web/admin/pages/coupons.ts)|catalog، customer|5|
|[هویت](../docs/modules/identity.md) (identity)|[دسترسی‌ها و نشست‌ها](../web/admin/pages/team.ts)|—|60|
|[یکپارچه‌سازی](../docs/modules/integration.md) (integration)|[کلیدها و گزارش اتصال](../web/admin/pages/connections.ts)|payment|11|
|[فاکتور](../docs/modules/invoice.md) (invoice)|[فاکتور و رسید](../web/admin/pages/invoices.ts)|order|12|
|[لایسنس](../docs/modules/licensing.md) (licensing)|[مجوزهای نرم‌افزار](../web/admin/pages/licenses.ts)|invoice|16|
|[رسانه](../docs/modules/media.md) (media)|[کتابخانهٔ رسانه](../web/admin/pages/library.ts)|identity|6|
|[فهرست‌های فروشگاه](../docs/modules/navigation.md) (navigation)|[فهرست‌های فروشگاه](../web/admin/pages/navigation.ts)|content|4|
|[اعلان‌ها](../docs/modules/notification.md) (notification)|[اعلان‌ها و اشتراک پوش](../web/admin/pages/messages.ts)|identity|9|
|[سفارش‌ها](../docs/modules/order.md) (order)|[مدیریت سفارش‌ها](../web/admin/pages/orders.ts)|catalog، customer|15|
|[پرداخت](../docs/modules/payment.md) (payment)|[پرداخت و بازپرداخت](../web/admin/pages/payments.ts)|invoice|10|
|[امتیازها](../docs/modules/ratings.md) (ratings)|[بررسی امتیازها](../web/admin/pages/ratings.ts)|catalog، customer|5|
|[ارجاع](../docs/modules/referral.md) (referral)|[معرف‌ها و پاداش‌ها](../web/admin/pages/referrals.ts)|invoice|17|
|[دیدگاه‌ها](../docs/modules/reviews.md) (reviews)|[بررسی دیدگاه‌ها](../web/admin/pages/reviews.ts)|catalog، customer|5|
|[قالب فروشگاه](../docs/modules/theme.md) (theme)|[قالب فروشگاه](../web/admin/pages/themes.ts)|content|6|
|[پشتیبانی](../docs/modules/ticketing.md) (ticketing)|[صندوق پشتیبانی](../web/admin/pages/support.ts)|order، media|23|
|[کاربران](../docs/modules/users.md) (users)|[کاربران](../web/admin/modules/users/pages/users.vue)|identity|10|
|[علاقه‌مندی‌ها](../docs/modules/wishlist.md) (wishlist)|[کالاهای محبوب](../web/admin/pages/popular.ts)|catalog، customer|4|
