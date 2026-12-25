import { test } from "node:test";
import assert from "node:assert/strict";
import {
  first,
  last,
  parse,
  display,
  iso,
  weekday,
  fromISO,
} from "./calendar.js";
test("Nowruz, leap year, digits and invalid entries", () => {
  for (const [date, value] of [
    ["۱۴۰۳/۱۲/۳۰", "2025-03-20"],
    ["١٤٠٤/١/١", "2025-03-21"],
    ["1405-1-1", "2026-03-21"],
    ["1399.12.30", "2021-03-20"],
  ])
    assert.equal(iso(parse(date)), value);
  for (const date of [
    "1404/12/30",
    "1402/12/30",
    "1403/07/31",
    "1403/00/01",
    "1403/13/01",
    "1403/3/0",
    "1390",
    "",
  ])
    assert.equal(parse(date), null);
  assert.equal(weekday(parse("1405/01/01")), 0);
});
test("Round trip across the 400 supported Persian years", () => {
  for (let d = first; d <= last; d++) {
    assert.equal(parse(display(d)), d);
    assert.equal(fromISO(iso(d)), d);
    assert.equal(weekday(d), (new Date(d * 86400000).getUTCDay() + 1) % 7);
  }
});
import { gregory } from "./calendar.js";
test("Gregorian leap day, invalid dates and switch preserving ISO model", () => {
  assert.equal(iso(gregory.parse("۲۰۲۴/۲/۲۹")), "2024-02-29");
  assert.equal(gregory.parse("2025/02/29"), null);
  assert.equal(gregory.parse("2026/04/31"), null);
  assert.equal(gregory.parse("2026-03-21"), parse("۱۴۰۵/۱/۱"));
  for (let i = first; i <= last; i++)
    assert.equal(gregory.parse(gregory.display(i)), i);
});
