export const contactDigits = value =>
  String(value ?? "").trim().replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15));

export const validMobile = value => /^09[0-9]{9}$/.test(contactDigits(value));
export function validPhone(value, max=16) {
  const digits = contactDigits(value);
  return /^[+]?[0-9]{6,16}$/.test(digits) && digits.replace(/^\+/,"").length <= max;
}
export const customerPhoneKey = value =>
  contactDigits(value).replace(/^\+/,"").replace(/^98(?=\d{10}$)/,"0");

export const contactGroups = Object.freeze({
  phones: { primary: "primaryPhoneId", label: "تلفن", field: "number" },
  addresses: { primary: "primaryAddressId", label: "نشانی", field: "address" },
});
export const contactLimit = 20;

// A single immutable update keeps the collection and its primary ID together.
// Other properties (including auth and other collections) are never inferred.
export function changeContact(model, key, action, id, patch = {}) {
  const { primary, field } = contactGroups[key];
  const rows = model[key] ?? [];
  const exists = rows.some(item => item.id === id);
  let next = rows;
  switch (action) {
    case "add":
      if (!id || exists || rows.length >= contactLimit) return model;
      next = [...rows, { id, [field]: "" }];
      break;
    case "edit":
      if (!exists) return model;
      next = rows.map(item => item.id === id ? { ...item, ...patch, id } : item);
      break;
    case "select":
      if (!exists) return model;
      break;
    case "remove":
      if (!exists) return model;
      next = rows.filter(item => item.id !== id);
      break;
    default: throw new Error("Unknown contact action");
  }
  const selected = action === "select" ? id : model[primary];
  return { ...model, [key]: next,
    [primary]: next.some(item => item.id === selected) ? selected : next[0]?.id ?? null };
}

export function contactError(field, value, rows, id, {phoneMax=16,postalMin=10,addressMax=500}={}) {
  const digits = contactDigits(value);
  if (field === "postalCode")
    return !digits || (/^[0-9]{1,10}$/.test(digits) && digits.length>=postalMin) ? "" : postalMin===10?"کد پستی باید ۱۰ رقم باشد.":"کد پستی باید بین ۵ تا ۱۰ رقم باشد.";
  if (field === "number") {
    if (!validPhone(digits,phoneMax)) return "شماره تلفن باید بین ۶ تا "+phoneMax.toLocaleString("fa")+" رقم باشد.";
    const key = phoneMax===15 ? customerPhoneKey : contactDigits;
    if (rows.some(item => item.id !== id && key(item.number) === key(digits)))
      return "این شماره قبلاً وارد شده است.";
    return "";
  }
  const text = String(value ?? "").trim();
  return text && [...text].length <= addressMax &&
    !/[\p{Cc}\p{Cf}\uFFFD]/u.test(text.replaceAll("‌", "")) ? "" : "نشانی معتبر وارد کنید.";
}
