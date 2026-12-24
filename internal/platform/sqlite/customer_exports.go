package sqlite

var customerExports = map[string]projection{
	"customers": {"customer_customers", "id", `json_object('id',id,'firstName',data->>'firstName','lastName',data->>'lastName','companyName',data->>'companyName','code',data->>'code','title',data->>'title','nationalId',data->>'nationalId','economicCode',data->>'economicCode','email',data->>'email','phone',data->>'normalized')`},
	"phones":    {"customer_phones", "id", `json_object('id',id,'customerId',data->>'customerId','number',data->>'number','isPrimary',data->'isPrimary')`},
	"addresses": {"customer_addresses", "id", `json_object('id',id,'customerId',data->>'customerId','address',data->>'address','postalCode',data->>'postalCode','title',data->>'title','cityId',data->>'cityId','provinceId',data->>'provinceId')`},
}
