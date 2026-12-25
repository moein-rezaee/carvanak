export function normalize(input) {
  return String(input ?? "")
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15)
    .replace(/[\s‌]+/g, "");
}
