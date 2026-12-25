"""Reject incomplete runs and mismatched markup before comparing medians."""
import csv
import re
import statistics
import sys
from pathlib import Path

rows = list(csv.DictReader(Path(sys.argv[1]).read_text().splitlines()))
log = Path(sys.argv[2]).read_text()
if len(rows) != 54 or log.splitlines().count("linux 1000000000 2147483648") != 6:
    raise ValueError("incomplete or incorrect Linux limits")
for page in ("home", "category", "product"):
    samples = [r for r in rows if r["page"] == page]
    if len({r["sha256"] for r in samples}) != 1:
        raise ValueError("HTML mismatch: " + page)
    for cold, workers in [("true", "1"), ("false", "1"), ("false", "16")]:
        for engine in ("gohtml", "liquid"):
            group = [r for r in samples if (r["engine"], r["cold"], r["workers"]) == (engine, cold, workers)]
            if len(group) != 3:
                raise ValueError("expected three runs per engine")
            print(page, cold, workers, engine, *(statistics.median(float(r[k]) for r in group)
                  for k in ("us_per_op", "bytes_per_op", "allocs_per_op")))
for engine in ("gohtml", "liquid"):
    peaks = list(map(int, re.findall(engine + r" VmHWM:\s+(\d+)", log)))
    if len(peaks) != 3 or log.count(engine + " procs=1") != 3:
        raise ValueError("incomplete memory or CPU data")
    print(engine, "median peak RSS (KiB)", statistics.median(peaks), peaks)
