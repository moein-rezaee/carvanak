# ورود، نقش‌ها و دسترسی

[دفتر تطبیق](../parity.md)

## رفتار مشاهده‌شده

در نسخه قدیم Scope متصل به Client حذف نمی‌شود. حفاظت نقش SuperAdmin بررسی شود. افزونه ورود با کد و Identity قدیمی دو مبنای متفاوت‌اند. نگاشت JWT و نشست محلی نیازمند تست قرارداد است.


## قرارداد پیشنهادی برای طراحی

- عملیات زیر مسیر `/api/v1` — POST sessions · DELETE sessions/{id} · GET me
- جداول تحت مالکیت ماژول — identity_users, identity_sessions, identity_roles, identity_permissions, identity_role_grants, identity_scopes, identity_clients, identity_api_keys
- رخدادهای پیشنهادی پس از ثبت موفق — session.revoked

## سناریوهای پذیرش

حذف Scope متصل scope_has_clients بدهد. کاربر بدون مجوز موفق نشود. ابطال نشست پس از راه‌اندازی دوباره پابرجا بماند.

## شرط تکمیل

برای هر مسیر قدیم مجوز، ورودی، پاسخ و خطا، اثر ماندگار و اثر خارجی را طبق [روش تطبیق](../verification.md) ثبت کن. نام مسیرها و جداول بالا پیشنهاد اولیه است. تطبیق مسیرهای قدیمی جدا از ورود جدید فروشگاه پیگیری می‌شود.

[اتصال به خرید فروشگاه در مرحلهٔ ۶.۸](../checkout.md)
