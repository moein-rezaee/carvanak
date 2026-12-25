// An integer is a civil day, never a local midnight or an elapsed duration.
const dayMs = 86400000;
const formatter = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
export const months =
  "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
    " ",
  );
export const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
export function parts(day) {
  const {
    month,
    day: date,
    year,
  } = Object.fromEntries(
    formatter.formatToParts(day * dayMs).map((p) => [p.type, Number(p.value)]),
  );
  return { year, month, date };
}
export const iso = (day) => new Date(day * dayMs).toISOString().slice(0, 10);
export const fromISO = (s) => Date.parse(s + "T00:00:00Z") / dayMs;
export function today() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / dayMs;
}
export function display(day) {
  const { year, month, date } = parts(day);
  return fa(
    [year, String(month).padStart(2, "0"), String(date).padStart(2, "0")].join(
      "/",
    ),
  );
}
export function start(year, month = 1) {
  const anchor = Date.UTC(year + 621, 2, 25) / dayMs;
  return (
    anchor - parts(anchor).date + 1 + 30 * (month - 1) + Math.min(month - 1, 6)
  );
}
export const first = start(1200),
  last = start(1600) - 1;
export const weekday = (day) => ((day % 7) + 12) % 7;
function readDate(text) {
  const plain = text.trim().replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15);
  if (!/^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(plain)) return null;
  return plain.split(/[/.-]/).map(Number);
}
export function parse(text) {
  const tuple = readDate(text);
  if (!tuple) return null;
  const [y, m, d] = tuple;
  if (y < 1200 || y > 1599 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const day = start(y, m) + d - 1;
  return parts(day).month === m ? day : null;
}

export const persian = { months, parts, start, display, parse };
export const gregory = {
  months:
    "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
      " ",
    ),
  parts(day) {
    const d = new Date(day * dayMs);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      date: d.getUTCDate(),
    };
  },
  start(year, month = 1) {
    return Date.UTC(year, month - 1, 1) / dayMs;
  },
  display(day) {
    return fa(iso(day).replaceAll("-", "/"));
  },
  parse(text) {
    const tuple = readDate(text);
    if (!tuple) return null;
    const [y, m, d] = tuple;
    if (y < 1000 || m < 1 || m > 12 || d < 1 || d > 31) return null;
    const day = Date.UTC(y, m - 1, d) / dayMs;
    return gregory.parts(day).month === m ? day : null;
  },
};
