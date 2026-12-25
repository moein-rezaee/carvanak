import { test } from "node:test";
import assert from "node:assert/strict";
import { cycleSort, processRows, slicePage, layoutFor, csv } from "./table.js";
const columns = [
  { key: "name", label: "نام" },
  { key: "amount", type: "number", label: "مبلغ" },
  { key: "date", type: "date", label: "روز" },
  { key: "state", label: "وضعیت", searchable: false },
];
const rows = [
  { name: "علی اکبری ۲", amount: 40, date: "2026-03-21", state: "B" },
  { name: "علی اکبری ۱۲", amount: 40, date: "2026-03-22", state: "A" },
  { name: "آذر", amount: null, date: null, state: "A" },
  { name: "رضا", amount: 20, date: "2026-02-01", state: "B" },
];
test("Persian normalization, hidden search fields and inclusive filters", () => {
  assert.deepEqual(processRows(rows, columns, { search: "علي‌اكبري٢" }), [
    rows[0],
  ]);
  assert.deepEqual(processRows(rows, columns, { search: "B" }), []);
  assert.deepEqual(
    processRows(rows, columns, {
      filters: {
        amount: { min: "۲۰", max: "40" },
        date: { min: "2026-03-21", max: "2026-03-22" },
        state: ["B"],
        name: "اكبري",
      },
    }),
    [rows[0]],
  );
  assert.deepEqual(
    processRows(rows, columns, { filters: { amount: { max: 0 } } }),
    [],
  );
});
test("Stable multi-sort, nulls last, page boundaries and immutable source", () => {
  const sort = cycleSort(cycleSort([], "amount", false), "state", true);
  const list = processRows(rows, columns, { sort });
  assert.deepEqual(
    list.map((r) => r.name),
    ["رضا", "علی اکبری ۱۲", "علی اکبری ۲", "آذر"],
  );
  assert.deepEqual(slicePage(list, 2, 3), [rows[2]]);
  assert.equal(slicePage(list, 1, 0), list);
  assert.equal(rows[0].state, "B");
  const desc = cycleSort(sort, "amount", true);
  assert.equal(processRows(rows, columns, { sort: desc }).at(-1).amount, null);
  assert.deepEqual(cycleSort(desc, "amount", true), [
    { key: "state", desc: false },
  ]);
});
test("Invalid saved layout cannot remove every column or revive unknown keys", () => {
  const result = layoutFor(columns, {
    hidden: columns.map((c) => c.key),
    order: ["date", "date", "unknown"],
    pin: "unknown",
    widths: { amount: 3000 },
    density: "bad",
  });
  assert.deepEqual(result.order, ["date", "name", "amount", "state"]);
  assert.deepEqual(result.hidden, []);
  assert.equal(result.pin, null);
  assert.equal(result.widths.amount, 600);
  assert.equal(result.density, "normal");
});
test("CSV preserves text, quotes and numbers, neutralizes formulas", () => {
  const file = csv(
    [{ name: " =1+1", amount: -25 }, { name: 'الف، "ب"' }],
    columns.slice(0, 2),
  );
  assert.ok(file.startsWith('\ufeff"نام","مبلغ"'));
  assert.ok(file.includes('"\' =1+1","-25"'));
  assert.ok(file.includes('"الف، ""ب"""'));
});
