# قرارداد HTTP کاتالوگ

مبنای مسیرها و مجوزها RouteAndPolicyContractTests در نسخه 71716fd است. [آزمون پاسخ موفق](../../internal/web/success_test.go) هر ۳۹ مسیر دارای پاسخ موفق را پوشش می‌دهد. ستون آخر کد HTTP و تعداد نمونه‌های [فایل مرجع](../../internal/web/testdata/success.json) را نشان می‌دهد. شش عملیات پشتیبانی‌نشده در [مجموعهٔ خطا](../../internal/web/testdata/pipeline.json) آزموده شدند.

| عملیات | مسیر | مجوز | رفتار | وضعیت × تعداد موفق |
|---|---|---|---|---|
| GetPaged | `GET /v1/api/Product` | عمومی | خواندن | `200 × 32` |
| GetById | `GET /v1/api/Product/{id}` | عمومی | خواندن | `200 × 2` |
| GetByCode | `GET /v1/api/Product/ByCode/{code}` | عمومی | خواندن | `200 × 4` |
| VerifyBySku | `GET /v1/api/products/{sku}/verify` | عمومی | خواندن | `200 × 5` |
| GetWithoutImageExcel | `GET /v1/api/Product/WithoutImageExcel` | Catalog.Product.WithoutImageReport | گزارش موقت | `200 × 2` |
| DownloadWithoutImageExcel | `GET /v1/api/Product/WithoutImageExcel/Download/{trackId}` | Catalog.Product.WithoutImageReport | گزارش موقت | `200 × 1` |
| GetById | `GET /v1/api/Item/{id}` | عمومی | خواندن | `200 × 2` |
| GetPaged | `GET /v1/api/Item/Paged` | عمومی | خواندن | `200 × 10` |
| Create | `POST /v1/api/Item` | Catalog.Item.Create | نوشتن محلی | آزمون ثبت و خواندن مجدد یا حذف |
| Update | `PUT /v1/api/Item/{id}` | Catalog.Item.Update | نوشتن محلی | آزمون ثبت و خواندن مجدد یا حذف |
| Delete | `DELETE /v1/api/Item/{id}` | Catalog.Item.Delete | نوشتن محلی | آزمون ثبت و خواندن مجدد یا حذف |
| ValidateBatch | `POST /v1/api/Item/ValidateBatch` | Catalog.Item.ValidateBatch | اعتبارسنجی | `200 × 1` |
| GetById | `GET /v1/api/Price/{id}` | عمومی | خواندن | `200 × 3` |
| ResolveBatch | `POST /v1/api/Price/ResolveBatch` | Catalog.Price.ResolveBatch | اعتبارسنجی | `200 × 3` |
| GetPaged | `GET /v1/api/Price/Paged` | عمومی | خواندن | `200 × 8` |
| Create | `POST /v1/api/Price` | Catalog.Price.Create | نوشتن محلی | آزمون ثبت و خواندن مجدد یا حذف |
| Update | `PUT /v1/api/Price/{id}` | Catalog.Price.Update | نوشتن محلی | آزمون ثبت و خواندن مجدد یا حذف |
| Delete | `DELETE /v1/api/Price/{id}` | Catalog.Price.Delete | نوشتن محلی | آزمون ثبت و خواندن مجدد یا حذف |
| GetAll | `GET /v1/api/SaleType` | عمومی | خواندن | `200 × 2` |
| GetById | `GET /v1/api/SaleType/{id}` | Catalog.SaleType.GetById | خواندن | `200 × 3` |
| GetPaged | `GET /v1/api/SaleType/Paged` | Catalog.SaleType.GetPaged | خواندن | `200 × 2` |
| Create | `POST /v1/api/SaleType` | Catalog.SaleType.Create | نوشتن محلی طبق هندلر | `201 × 1` |
| Update | `PUT /v1/api/SaleType/{id}` | Catalog.SaleType.Update | نوشتن محلی طبق هندلر | `204 × 1` |
| Delete | `DELETE /v1/api/SaleType/{id}` | Catalog.SaleType.Delete | نوشتن محلی طبق هندلر | `204 × 1` |
| GetAll | `GET /v1/api/Currency` | Catalog.Currency.GetAll | خواندن | `200 × 2` |
| GetById | `GET /v1/api/Currency/{id}` | Catalog.Currency.GetById | خواندن | `200 × 3` |
| GetPaged | `GET /v1/api/Currency/Paged` | Catalog.Currency.GetPaged | خواندن | `200 × 2` |
| Create | `POST /v1/api/Currency` | Catalog.Currency.Create | نوشتن محلی طبق هندلر | `201 × 1` |
| Update | `PUT /v1/api/Currency/{id}` | Catalog.Currency.Update | نوشتن محلی طبق هندلر | `204 × 1` |
| Delete | `DELETE /v1/api/Currency/{id}` | Catalog.Currency.Delete | نوشتن محلی طبق هندلر | `204 × 1` |
| GetAll | `GET /v1/api/Unit` | Catalog.Unit.GetAll | خواندن | `200 × 2` |
| GetById | `GET /v1/api/Unit/{id}` | Catalog.Unit.GetById | خواندن | `200 × 3` |
| GetPaged | `GET /v1/api/Unit/Paged` | Catalog.Unit.GetPaged | خواندن | `200 × 2` |
| Create | `POST /v1/api/Unit` | Catalog.Unit.Create | نوشتن محلی طبق هندلر | `201 × 1` |
| Update | `PUT /v1/api/Unit/{id}` | Catalog.Unit.Update | نوشتن محلی طبق هندلر | `204 × 1` |
| Delete | `DELETE /v1/api/Unit/{id}` | Catalog.Unit.Delete | نوشتن محلی طبق هندلر | `204 × 1` |
| GetAll | `GET /v1/api/Stock` | Catalog.Stock.GetAll | خواندن | `200 × 2` |
| GetById | `GET /v1/api/Stock/{id}` | Catalog.Stock.GetById | خواندن | `200 × 3` |
| CheckAvailabilityBatch | `POST /v1/api/Stock/CheckAvailabilityBatch` | Catalog.Stock.CheckAvailabilityBatch | اعتبارسنجی | `200 × 3` |
| GetPaged | `GET /v1/api/Stock/Paged` | Catalog.Stock.GetPaged | خواندن | `200 × 2` |
| Create | `POST /v1/api/Stock` | Catalog.Stock.Create | نوشتن محلی طبق هندلر | `201 × 1` |
| Update | `PUT /v1/api/Stock/{id}` | Catalog.Stock.Update | نوشتن محلی طبق هندلر | `204 × 1` |
| Delete | `DELETE /v1/api/Stock/{id}` | Catalog.Stock.Delete | نوشتن محلی طبق هندلر | `204 × 1` |
| Get | `GET /v1/api/Defaults` | Catalog.Defaults.Get | خواندن | `200 × 1` |
| CheckoutValidate | `POST /v1/api/Catalog/CheckoutValidate` | Catalog.Checkout.Validate | اعتبارسنجی | `200 × 3` |
