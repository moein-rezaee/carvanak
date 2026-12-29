package web

import "net/http"

// ModuleProblem uses the panel's ProblemDetails format without exposing submitted values.
func ModuleProblem(w http.ResponseWriter, r *http.Request, status int) {
	w.Header().Set("Cache-Control", "private, no-store")
	switch status {
	case 400:
		moduleProblemResponse(w, r, 400, "validation_error", "Invalid request", "Check the request fields and query parameters.")
	case 401:
		moduleProblemResponse(w, r, 401, "unauthorized", "Authentication required", "Sign in with a valid panel session.")
	case 403:
		moduleProblemResponse(w, r, 403, "forbidden", "Access denied", "Check permissions, request origin and the X-Carvanak header on writes.")
	case 404:
		moduleProblemResponse(w, r, 404, "not_found", "Member not found", "No member matches this identifier in the current shop.")
	case 409:
		moduleProblemResponse(w, r, 409, "conflict", "Update conflict", "Refresh the member and check the current status and role before retrying.")
	case 503:
		moduleProblemResponse(w, r, 503, "unavailable", "Service unavailable", "A required service is unavailable.")
	default:
		moduleProblemResponse(w, r, 500, "internal_error", "Internal server error", "The request could not be completed. Use the trace ID when contacting support.")
	}
}

// ServiceProblem describes the private bearer boundary, not a browser login.
func ServiceProblem(w http.ResponseWriter, r *http.Request, status int) {
	w.Header().Set("Cache-Control", "private, no-store")
	if status == 401 {
		w.Header().Set("WWW-Authenticate", "Bearer")
		writeProblem(w, r, 401, "unauthorized", "Authentication required", serviceAuthDetail, privateMessagesFa["unauthorized"])
		return
	}
	writeProblem(w, r, 403, "forbidden", "Access denied", serviceScopeDetail, privateMessagesFa["forbidden"])
}

const serviceAuthDetail = "A valid service token and delegation are required."
const serviceScopeDetail = "The grant must match the owner, operation and exact request."

// Only reviewed messages may reach the UI. Never translate submitted values or raw errors.
var moduleMessagesFa = map[string]string{
	"validation_error": "اطلاعات واردشده معتبر نیست. فیلدها و گزینه‌های جست‌وجو را بررسی کنید.",
	"unauthorized":     "برای ادامه دوباره وارد حساب کاربری شوید.",
	"forbidden":        "اجازهٔ انجام این عملیات را ندارید. دسترسی و مشخصات درخواست را بررسی کنید.",
	"not_found":        "این کاربر در فروشگاه فعلی پیدا نشد.",
	"conflict":         "اطلاعات کاربر با این تغییر سازگار نیست. صفحه را تازه کنید و وضعیت و نقش او را بررسی کنید.",
	"internal_error":   "درخواست انجام نشد. اگر مشکل ادامه داشت، کد پیگیری را به پشتیبانی بدهید.",
	"unavailable":      "سرویس موقتاً در دسترس نیست. کمی بعد دوباره تلاش کنید.",
}

var privateMessagesFa = map[string]string{
	"unauthorized": "توکن سرویس یا مجوز واگذاری معتبر نیست. درخواست را از پنل دوباره ارسال کنید.",
	"forbidden":    "مجوز واگذاری برای این کاربر یا درخواست معتبر نیست.",
}

func moduleProblemResponse(w http.ResponseWriter, r *http.Request, status int, code, title, detail string) {
	writeProblem(w, r, status, code, title, detail, moduleMessagesFa[code])
}
