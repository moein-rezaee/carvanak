# شروع و تأیید پرداخت

[دفتر تطبیق](../parity.md)

## رفتار مشاهده‌شده

در Checkout وجود یکی از سفارش یا فاکتور الزامی است. پرداخت غیرمتعلق برای کاربر مشخص مانند مفقود دیده می‌شود. تأیید موفق قبلی می‌تواند ادامه عملیات ناقص را اجرا کند. مسیر شارژ از سفارش جداست.


## قرارداد پیشنهادی برای طراحی

- عملیات زیر مسیر `/api/v1` — POST payments/start · POST payments/{id}/verify · POST payments/callback
- جداول تحت مالکیت ماژول — payment_payments, payment_attempts, payment_receipts, payment_callbacks, payment_processing_steps
- رخدادهای پیشنهادی پس از ثبت موفق — payment.succeeded payment.failed

## سناریوهای پذیرش

بدون هر دو شناسه InvoiceOrOrderRequired، در انتظار تأیید بدون مرجع ReferenceNumberRequired و برای مالک دیگر PaymentNotFound برگردد. قطع پس از تأیید و تکرار نباید رسید، شارژ یا فاکتور دوم بسازد.

## شرط تکمیل

برای هر مسیر قدیم مجوز، ورودی، پاسخ و خطا، اثر ماندگار و اثر خارجی را طبق [روش تطبیق](../verification.md) ثبت کن. نام مسیرها و جداول بالا پیشنهاد اولیه است. وضعیت فعلی باز است.
