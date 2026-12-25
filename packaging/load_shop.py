"""Optional load phase for acceptance.py. Only uses its disposable shop."""
from concurrent.futures import ThreadPoolExecutor
import http.client
import json
import math
import subprocess
import threading
import time


def measure(proc, port, user, key, order, metrics=None):
    def rss():
        if metrics:
            return metrics()[0]
        return int(subprocess.check_output(
            ["ps", "-o", "rss=", "-p", str(proc.pid)])) / 1024

    def cpu_seconds():
        if metrics:
            return metrics()[1]
        raw = subprocess.check_output(["ps", "-o", "time=", "-p", str(proc.pid)])
        parts = raw.decode().strip().split(":")
        return sum(float(part) * 60**i for i, part in enumerate(reversed(parts)))

    def worker(index):
        conn = http.client.HTTPConnection("127.0.0.1", port, timeout=15)
        samples = []
        barrier.wait(timeout=10)
        try:
            for n in range(1000):
                step = (index+n) % 5
                route = ["/v1/api/Me/Customer", "/v1/api/Me/Orders/"+order,
                         "/v1/api/Me/Payments", "/api/v1/changes",
                         "/v1/api/Push/subscribe"][step]
                token = key if step == 3 else user
                headers = {"Authorization": "Bearer "+token, "Content-Type": "application/json"}
                body = None
                if step == 4:
                    body = json.dumps(dict(endpoint=f"https://example.invalid/load/{index}",
                                           keys=dict(auth=str(n), p256dh="fixture")))
                start = time.monotonic()
                conn.request("GET" if body is None else "POST", route, body, headers)
                response = conn.getresponse()
                raw = response.read()
                samples.append((time.monotonic()-start)*1000)
                if response.status != 200:
                    raise RuntimeError(f"{route} returned {response.status}")
                data = json.loads(raw)
                if step == 4 and not data["success"]:
                    raise RuntimeError("subscription failed")
                if step == 3 and not any(r["id"] == order for r in data["items"]):
                    raise RuntimeError("missing order in feed")
        finally:
            conn.close()
        return samples, time.monotonic()

    print(f"warm idle RSS {rss():.1f} MiB", flush=True)
    for count in (1, 8, 32):
        started = []
        barrier = threading.Barrier(count+1, action=lambda: started.append(time.monotonic()))
        with ThreadPoolExecutor(count) as pool:
            jobs = [pool.submit(worker, i) for i in range(count)]
            cpu = cpu_seconds()
            barrier.wait(timeout=10)
            peak = rss()
            while not all(job.done() for job in jobs):
                peak = max(peak, rss())
                time.sleep(.025)
            results = [job.result() for job in jobs]
            elapsed = max(end for _, end in results)-started[0]
            usage = (cpu_seconds()-cpu)/elapsed*100
            times = sorted(t for samples, _ in results for t in samples)
        print(f"{count} clients {len(times)} OK {len(times)/elapsed:.0f} req/s "
              f"p95 {times[math.ceil(len(times)*.95)-1]:.1f} ms "
              f"p99 {times[math.ceil(len(times)*.99)-1]:.1f} ms "
              f"CPU {usage:.1f}% sampled peak RSS {peak:.1f} MiB", flush=True)
