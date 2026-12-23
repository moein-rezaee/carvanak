# قرارداد مسیرهای مشتریان



| روش و مسیر | دسترسی |
|---|---|
| `GET /v1/api/CustomerCategory` | `Anonymous` |
| `GET /v1/api/CustomerCategory/{id}` | `Anonymous` |
| `GET /v1/api/CustomerCategory/Paged` | `Anonymous` |
| `POST /v1/api/CustomerCategory` | `Customer.Category.Create` |
| `PUT /v1/api/CustomerCategory/{id}` | `Customer.Category.Update` |
| `DELETE /v1/api/CustomerCategory/{id}` | `Customer.Category.Delete` |
| `GET /v1/api/City/{id}` | `Anonymous` |
| `GET /v1/api/City/Paged` | `Anonymous` |
| `GET /v1/api/City/ByProvince/{provinceId}` | `Anonymous` |
| `POST /v1/api/City` | `Customer.City.Create` |
| `PUT /v1/api/City/{id}` | `Customer.City.Update` |
| `DELETE /v1/api/City/{id}` | `Customer.City.Delete` |
| `GET /v1/api/Country` | `Customer.Country.GetAll` |
| `GET /v1/api/Country/{id}` | `Customer.Country.GetById` |
| `GET /v1/api/Country/Paged` | `Customer.Country.GetPaged` |
| `POST /v1/api/Country` | `Customer.Country.Create` |
| `PUT /v1/api/Country/{id}` | `Customer.Country.Update` |
| `DELETE /v1/api/Country/{id}` | `Customer.Country.Delete` |
| `GET /v1/api/Province/{id}` | `Anonymous` |
| `GET /v1/api/Province/Paged` | `Anonymous` |
| `GET /v1/api/Province/ByCountry/{countryId:guid}` | `Anonymous` |
| `POST /v1/api/Province` | `Customer.Province.Create` |
| `PUT /v1/api/Province/{id}` | `Customer.Province.Update` |
| `DELETE /v1/api/Province/{id}` | `Customer.Province.Delete` |
| `GET /v1/api/Phone/{id}` | `Customer.Phone.GetById` |
| `GET /v1/api/Phone/Paged` | `Customer.Phone.GetPaged` |
| `POST /v1/api/Phone` | `Customer.Phone.Create` |
| `PUT /v1/api/Phone/{id}` | `Customer.Phone.Update` |
| `DELETE /v1/api/Phone/{id}` | `Customer.Phone.Delete` |
| `GET /v1/api/Address/{id}` | `Customer.Address.GetById` |
| `GET /v1/api/Address/Paged` | `Customer.Address.GetPaged` |
| `POST /v1/api/Address` | `Customer.Address.Create` |
| `PUT /v1/api/Address/{id}` | `Customer.Address.Update` |
| `DELETE /v1/api/Address/{id}` | `Customer.Address.Delete` |
| `GET /v1/api/LegalCustomer/{id}` | `Customer.LegalCustomer.GetById` |
| `GET /v1/api/LegalCustomer/Paged` | `Customer.LegalCustomer.GetPaged` |
| `POST /v1/api/LegalCustomer` | `Customer.LegalCustomer.Create` |
| `PUT /v1/api/LegalCustomer/{id}` | `Customer.LegalCustomer.Update` |
| `DELETE /v1/api/LegalCustomer/{id}` | `Customer.LegalCustomer.Delete` |
| `GET /v1/api/RealCustomer/{id}` | `Customer.RealCustomer.GetById` |
| `GET /v1/api/RealCustomer/Paged` | `Customer.RealCustomer.GetPaged` |
| `POST /v1/api/RealCustomer` | `Customer.RealCustomer.Create` |
| `PUT /v1/api/RealCustomer/{id}` | `Customer.RealCustomer.Update` |
| `DELETE /v1/api/RealCustomer/{id}` | `Customer.RealCustomer.Delete` |
| `GET /v1/api/Customer/Debug/Claims` | `Authenticated` |
| `GET /v1/api/Customer/{id}` | `Customer.Customer.GetById` |
| `GET /v1/api/Customer/Paged` | `Customer.Customer.GetPaged` |
| `GET /v1/api/Customer/ByPhone/{phoneNumber}` | `Customer.Customer.GetByPhone` |
| `GET /v1/api/Me/Customer` | `Customer.Me.GetCustomer` |
| `GET /v1/api/Me/ProfileStatus` | `Customer.Me.GetProfileStatus` |
| `POST /v1/api/Me/Customer` | `Customer.Me.Signup` |
| `PUT /v1/api/Me/Customer` | `Customer.Me.UpdateCustomer` |
| `GET /v1/api/Me/Addresses` | `Customer.Me.GetAddresses` |
| `POST /v1/api/Me/Addresses` | `Customer.Me.CreateAddress` |
| `PUT /v1/api/Me/Addresses/{id:guid}` | `Customer.Me.UpdateAddress` |
| `DELETE /v1/api/Me/Addresses/{id:guid}` | `Customer.Me.DeleteAddress` |
