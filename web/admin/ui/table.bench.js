// Local data pipeline only. No DOM, network or component mounting.
import { performance } from "node:perf_hooks";
import { processRows, slicePage } from "./table.js";
const rows = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: i % 2 ? "علی اکبری" : "نگار احمدی",
  amount: (i * 113) % 7401,
}));
const columns = [
  { key: "id" },
  { key: "name" },
  { key: "amount", type: "number" },
];
const query = {
  search: "علي",
  filters: { amount: { min: 100 } },
  sort: [{ key: "amount", desc: true }],
};
let matches;
for (let i = 0; i < 5; i++) matches = processRows(rows, columns, query);
const times = [];
for (let i = 0; i < 30; i++) {
  const start = performance.now();
  matches = processRows(rows, columns, query);
  times.push(performance.now() - start);
}
times.sort((a, b) => a - b);
let count = 0;
const start = performance.now();
for (let i = 0; i < 10000; i++)
  count += slicePage(matches, (i % 100) + 1, 25).length;
console.log({
  node: process.version,
  platform: process.platform,
  arch: process.arch,
  rows: rows.length,
  matches: matches.length,
  medianMs: (times[14] + times[15]) / 2,
  p95Ms: times[28],
  tenThousandSlicesMs: performance.now() - start,
  count,
});
