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
