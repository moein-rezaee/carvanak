# سبد و تسویه

[دفتر تطبیق](../parity.md)

## رفتار مشاهده‌شده

به ترتیب اعتبار روش‌ها و ترکیب تحویل و پرداخت، مالک و وضعیت سبد، اقلام، نشانی، تکرار، مهمان، کوپن، سقف‌ها، نوع فروش و ارز بررسی می‌شوند. ادغام مهمان مسیر مستقلی با رفع تکرار و بازیابی قیمت دارد.


## قرارداد پیشنهادی برای طراحی

- عملیات زیر مسیر `/api/v1` — GET basket · POST basket/items · POST basket/merge · POST basket/checkout
- جداول تحت مالکیت ماژول — basket_baskets, basket_lines, basket_merge_history
- رخدادهای پیشنهادی پس از ثبت موفق — basket.checked_out

## سناریوهای پذیرش

CodPost با PayInStore خطای InvalidPaymentDeliveryCombination می‌دهد. سبد تسویه‌شده BasketAlreadyCheckedOut است. با سایر پیش‌شرط‌های درست مهمان GuestBasketCheckoutNotAllowed و کد کوپن CouponFeatureInactive بدهد. ارز مخلوط MixedCurrencies و نوع فروش مخلوط MixedSaleTypes است.

## شرط تکمیل

برای هر مسیر قدیم مجوز، ورودی، پاسخ و خطا، اثر ماندگار و اثر خارجی را طبق [روش تطبیق](../verification.md) ثبت کن. نام مسیرها و جداول بالا پیشنهاد اولیه است. وضعیت فعلی باز است.

## اعتبارسنجی افزودن قلم

مرجع این مرحله AddBasketItemCommandValidator در Market نسخه c8daedec و سرویس مستقل 9faca82 است. هر دو سه قاعده را به ترتیب یکسان تعریف می‌کنند. تابع ValidateAddItem پس از تبدیل نوع‌ها اجرا می‌شود و اثر پایدار ندارد.

| ورودی با سایر فیلدهای معتبر | نام فیلدهای نامعتبر |
|---|---|
| کاربر خالی یا فقط فاصله | UserId |
| شناسه کالای صفر | ItemId |
| تعداد منفی از جمله ‎-0.01 | Quantity |
| هر سه مورد هم‌زمان | UserId، ItemId، Quantity |
| تعداد صفر یا مثبت از جمله 0.01 | هیچ |

صفر در فرمان مجاز است و در handler مرجع درخواست حذف است. اجرای حذف، وضعیت قفل، کنترل موجودی، پیام و کد خطای HTTP و آزمون مقایسه‌ای با سرویس در حال اجرا هنوز باز هستند. آزمون تکرارپذیر با `go test ./internal/basket -run TestValidateAddItem -v` اجرا می‌شود.

روی شاخه آزمایشی، `go test ./...`، `go vet ./...` و `go test -race ./...` موفق بودند.
