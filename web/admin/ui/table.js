import { normalize } from "./normalize.js";
export function processRows(
  rows,
  columns,
  { search = "", filters = {}, sort = [], locale = "fa" },
) {
  const term = normalize(search);
  const searchable = columns.filter((c) => c.searchable !== false);
  const tests = [];
  for (const { key, type } of columns) {
    const v = filters[key];
    if (v == null) continue;
    if (type === "number" || type === "date") {
      const cast =
        type === "number"
          ? (x) =>
              Number(
                String(x).replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15),
              )
          : String;
      for (const side of ["min", "max"]) {
        if (v[side] == null || v[side] === "") continue;
        const n = cast(v[side]);
        tests.push(
          (r) =>
            r[key] != null &&
            r[key] !== "" &&
            (side === "min" ? cast(r[key]) >= n : cast(r[key]) <= n),
        );
      }
    } else if (Array.isArray(v)) {
      if (v.length) {
        const selected = new Set(v);
        tests.push((r) => selected.has(r[key]));
      }
    } else if (normalize(v)) {
      const q = normalize(v);
      tests.push((r) => normalize(r[key]).includes(q));
    }
  }
  const filtered =
    term || tests.length
      ? rows.filter(
          (r) =>
            tests.every((test) => test(r)) &&
            (!term ||
              searchable.some((c) => normalize(r[c.key]).includes(term))),
        )
      : rows;
  if (!sort.length) return filtered;
  const compare = new Intl.Collator(locale, {
    numeric: true,
    sensitivity: "base",
  }).compare;
  return filtered.slice().sort((a, b) => {
    for (const { key, desc } of sort) {
      const x = a[key],
        y = b[key];
      if (x == null && y == null) continue;
      if (x == null || y == null) return x == null ? 1 : -1;
      const diff =
        typeof x === "number" && typeof y === "number" ? x - y : compare(x, y);
      if (diff) return desc ? -diff : diff;
    }
    return 0;
  });
}
export function slicePage(rows, page, size) {
  return size ? rows.slice((page - 1) * size, page * size) : rows;
}
export function cycleSort(sort, key, multi) {
  const previous = sort.find((s) => s.key === key);
  const next = multi ? sort.slice() : [];
  if (!previous) return [...next, { key, desc: false }];
  if (previous.desc) return next.filter((s) => s.key !== key);
  if (!multi) return [{ key, desc: true }];
  return next.map((s) => (s.key === key ? { key, desc: true } : s));
}
export function csv(rows, columns) {
  const escape = (v) => {
    let text = String(v ?? "");
    if (typeof v !== "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(text))
      text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  };
  const line = (values) => values.map(escape).join(",");
  return (
    "\ufeff" +
    [
      line(columns.map((c) => c.label)),
      ...rows.map((r) => line(columns.map((c) => r[c.key]))),
    ].join("\r\n")
  );
}
export function layoutFor(columns, raw = {}) {
  const keys = columns.map((c) => c.key);
  const valid = (list) =>
    Array.isArray(list)
      ? [...new Set(list.filter((k) => keys.includes(k)))]
      : [];
  const hidden = valid(raw?.hidden);
  return {
    order: [...new Set([...valid(raw?.order), ...keys])],
    hidden: hidden.length === keys.length ? [] : hidden,
    pin: keys.includes(raw?.pin) ? raw.pin : null,
    widths: Object.fromEntries(
      columns.map((c) => [
        c.key,
        Math.min(
          600,
          Math.max(100, Number(raw?.widths?.[c.key]) || c.width || 150),
        ),
      ]),
    ),
    density: ["compact", "normal", "comfortable"].includes(raw?.density)
      ? raw.density
      : "normal",
  };
}
