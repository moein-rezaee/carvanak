package customer

import (
	"fmt"
	"github.com/google/uuid"
	"regexp"
	"strings"
	"time"
	"unicode/utf16"
)

type violations []string

func (v *violations) add(key, msg string) { *v = append(*v, key+": "+msg) }
func (v *violations) required(field, label, value string) {
	if strings.TrimSpace(value) == "" {
		v.add(field, "'"+label+"' must not be empty.")
	}
}
func (v *violations) limit(field, value string, n int) {
	if size := len(utf16.Encode([]rune(value))); size > n {
		v.add(field, fmt.Sprintf("The length of '%s' must be %d characters or fewer. You entered %d characters.", field, n, size))
	}
}
func (v *violations) negative(field, label string, negative bool) {
	if negative {
		v.add(field, "'"+label+"' must be greater than or equal to '0'.")
	}
}
func validate(k string, in Row, create bool) error {
	return validateInput(k, in, create, false)
}
func validateInput(k string, in Row, create, freeAddress bool) error {
	var v violations
	key := func(f string) string { return strings.ToLower(f[:1]) + f[1:] }
	value := func(f string) string { return in.Text(key(f)) }
	required := func(f, label string) {
		x := value(f)
		if strings.HasSuffix(f, "Id") && x == uuid.Nil.String() {
			x = ""
		}
		v.required(f, label, x)
	}
	limit := func(f string, n int) { v.limit(f, value(f), n) }
	check := func(f, pattern, msg string, optional bool) {
		x := value(f)
		if optional && strings.TrimSpace(x) == "" {
			return
		}
		if !regexp.MustCompile(pattern).MatchString(x) {
			v.add(f, msg)
		}
	}
	switch k {
	case "RealCustomer", "MeSignup":
		required("FirstName", "First Name")
		for _, f := range []string{"FirstName", "LastName"} {
			if f == "LastName" && strings.TrimSpace(value(f)) == "" {
				continue
			}
			limit(f, 200)
			check(f, "^[آ-ی ء‌]+$", "Name must contain Persian letters and spaces only.", false)
		}
		if create && k == "RealCustomer" {
			limit("PhoneNumber", 20)
		}
		check("NationalId", "^[0-9]{10}$", "National ID must contain exactly 10 digits.", true)
	case "LegalCustomer":
		required("CompanyName", "Company Name")
		check("OrganizationId", "^[0-9]{11}$", "Organization ID must contain 11 digits.", true)
		check("RegistrationNumber", "^[0-9A-Za-z-]{1,32}$", "Invalid registration number.", true)
		if s := value("IncorporationDate"); s != "" {
			if d, err := time.Parse("2006-01-02", s); err != nil || d.Year() == 0 {
				v.add("IncorporationDate", "Invalid incorporation date.")
			}
		}
		if strings.TrimSpace(value("CompanyName")) == "" {
			v.add("CompanyName", "Company name cannot be blank.")
		}
		limit("CompanyName", 200)
		check("EconomicCode", "^[0-9A-Za-z-]{5,20}$", "Economic code format is invalid.", true)
	case "City", "Province", "Country":
		required("Name", "Name")
		limit("Name", 200)
		if k == "City" {
			required("ProvinceId", "Province Id")
		}
		if k != "Country" {
			required("CountryId", "Country Id")
		}
		if k == "Province" {
			limit("Code", 10)
		}
		if k == "Country" {
			check("IsoCode", "^[A-Za-z]{2,3}$", "ISO code must contain 2 or 3 letters.", true)
		}
	case "CustomerCategory":
		required("Title", "Title")
		limit("Title", 200)
		v.negative("Code", "Code", strings.HasPrefix(value("Code"), "-"))
	case "Phone":
		if create {
			required("CustomerId", "Customer Id")
		}
		required("Number", "Number")
		limit("Number", 32)
		check("Number", `^\+?[0-9]{6,15}$`, "Phone number format is invalid.", false)
		limit("Description", 256)
	}
	if k == "RealCustomer" || k == "LegalCustomer" || k == "MeSignup" {
		check("Email", "^[^@]+@[^@]+$", "'Email' is not a valid email address.", true)
	}
	if k == "Address" || k == "MeAddress" || k == "MeSignup" {
		if k == "Address" {
			required("CustomerId", "Customer Id")
		}
		if k == "MeSignup" {
			required("ProvinceId", "Province Id")
			required("CityId", "City Id")
			required("AddressTitle", "Address Title")
			limit("AddressTitle", 128)
		} else {
			required("Title", "Title")
			limit("Title", 128)
		}
		required("Address", "Address")
		limit("Address", 512)
		if k != "MeSignup" && !freeAddress {
			required("CityId", "City Id")
		}
		check("PostalCode", "^[0-9]{5,10}$", "Postal code must contain 5 to 10 digits.", true)
		limit("Description", 512)
	}
	var grouped violations
	for _, msg := range v {
		key, detail, _ := strings.Cut(msg, ": ")
		if len(grouped) > 0 && strings.HasPrefix(grouped[len(grouped)-1], key+": ") {
			grouped[len(grouped)-1] += ", " + detail
		} else {
			grouped = append(grouped, msg)
		}
	}
	if len(grouped) > 0 {
		return bad("validation_error", strings.Join(grouped, " | "))
	}
	return nil
}
