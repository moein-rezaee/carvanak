package web

import (
	"carvanak/internal/customer/contract"
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
)

// RouteAndPolicyContractTests.Expected at 9f9b95f.
type customerRoute struct{ Kind, Action, Method, Path, Permission string }

var customerRoutes = func() []customerRoute {
	var routes []customerRoute
	if err := json.Unmarshal(contract.Routes, &routes); err != nil {
		panic(err)
	}
	return routes
}()

func activeCustomerRoutes(ctx context.Context) []customerRoute {
	v := PluginRelease(ctx, "customer")
	if v == nil {
		return customerRoutes
	}
	plan, err := plugins.ParseCollections(v.Asset(plugins.Plan))
	if err != nil {
		return customerRoutes
	} // pre-plan archives only
	var routes []customerRoute
	if json.Unmarshal(plan.Routes, &routes) != nil {
		return nil
	}
	return routes
}

var customerBodies = map[string]map[string]string{
	"UpdateProvince": {
		"name":      "string",
		"countryId": "Guid",
		"code":      "string?",
	},
	"CreateProvince": {
		"name":      "string",
		"countryId": "Guid",
		"code":      "string?",
	},
	"UpdatePhone": {
		"customerId":  "Guid?",
		"number":      "string",
		"isPrimary":   "bool",
		"description": "string?",
		"type":        "CustomerPhoneType?",
	},
	"CreatePhone": {
		"customerId":  "Guid?",
		"number":      "string",
		"isPrimary":   "bool",
		"description": "string?",
		"type":        "CustomerPhoneType?",
	},
	"CreateRealCustomer": {
		"contacts":    "ContactSet",
		"firstName":   "string",
		"lastName":    "string?",
		"phoneNumber": "string?",
		"birthDate":   "DateTimeOffset?",
		"nationalId":  "string?",
		"email":       "string?",
		"categoryId":  "Guid?",
		"address":     "string?",
		"city":        "string?",
		"province":    "string?",
		"postalCode":  "string?",
	},
	"UpdateRealCustomer": {
		"contacts":   "ContactSet",
		"firstName":  "string",
		"lastName":   "string?",
		"birthDate":  "DateTimeOffset?",
		"nationalId": "string?",
		"email":      "string?",
		"categoryId": "Guid?",
	},
	"CreateCity": {
		"name":       "string",
		"provinceId": "Guid",
		"countryId":  "Guid",
	},
	"UpdateCity": {
		"name":       "string",
		"provinceId": "Guid",
		"countryId":  "Guid",
	},
	"CreateAddress": {
		"customerId":  "Guid?",
		"title":       "string",
		"cityId":      "Guid?",
		"address":     "string",
		"postalCode":  "string?",
		"isMain":      "bool?",
		"description": "string?",
		"latitude":    "double?",
		"longitude":   "double?",
	},
	"UpdateAddress": {
		"customerId":  "Guid?",
		"title":       "string",
		"cityId":      "Guid?",
		"address":     "string",
		"postalCode":  "string?",
		"isMain":      "bool?",
		"description": "string?",
		"latitude":    "double?",
		"longitude":   "double?",
	},
	"MeSignup": {
		"firstName":    "string",
		"lastName":     "string?",
		"birthDate":    "DateTimeOffset?",
		"nationalId":   "string?",
		"email":        "string?",
		"categoryId":   "Guid?",
		"provinceId":   "Guid",
		"cityId":       "Guid",
		"addressTitle": "string",
		"address":      "string",
		"postalCode":   "string?",
		"isMain":       "bool?",
		"description":  "string?",
		"latitude":     "double?",
		"longitude":    "double?",
	},
	"MeAddress": {
		"title":       "string",
		"cityId":      "Guid?",
		"address":     "string",
		"postalCode":  "string?",
		"isMain":      "bool?",
		"description": "string?",
		"latitude":    "double?",
		"longitude":   "double?",
	},
	"MeCustomer": {
		"firstName":    "string",
		"lastName":     "string?",
		"companyName":  "string?",
		"email":        "string?",
		"nationalId":   "string?",
		"economicCode": "string?",
		"categoryId":   "Guid?",
		"customerType": "CustomerType?",
	},
	"UpdateCountry": {
		"name":    "string",
		"isoCode": "string?",
	},
	"CreateCountry": {
		"name":    "string",
		"isoCode": "string?",
	},
	"UpdateCustomerCategory": {
		"title": "string",
		"code":  "long",
	},
	"CreateCustomerCategory": {
		"title": "string",
		"code":  "long",
	},
	"CreateLegalCustomer": {
		"contacts":       "ContactSet",
		"organizationId": "string?", "registrationNumber": "string?", "incorporationDate": "string?",
		"companyName":  "string",
		"economicCode": "string?",
		"email":        "string?",
		"categoryId":   "Guid?",
	},
	"UpdateLegalCustomer": {
		"contacts":       "ContactSet",
		"organizationId": "string?", "registrationNumber": "string?", "incorporationDate": "string?",
		"companyName":  "string",
		"economicCode": "string?",
		"email":        "string?",
		"categoryId":   "Guid?",
	},
}
