"""Run the purchase and load phases on a disposable Linux container."""
from pathlib import Path
import subprocess
import sys
import tempfile
import time

import acceptance as shop
from load_shop import measure


def docker(*args):
    return subprocess.check_output(["docker", *args], text=True, timeout=30).strip()


def metrics():
    rss, cpu, peak, consumed = docker("exec", cid, "/metrics").split()
    return int(rss)/1024, int(cpu)/1e6, int(peak)/1024, consumed == "true"


with tempfile.TemporaryDirectory() as tmp:
    shop.root = Path(tmp)
    cid = docker("create", "--cpus=1", "--memory=2g", "--memory-swap=2g",
                 "-p", "127.0.0.1::8080", "--entrypoint", "/bench",
                 "carvanak:dev", "-addr", ":8080", "-data", "/data")
    try:
        for path, target in zip(sys.argv[1:3], ("/bench", "/metrics"), strict=True):
            docker("cp", str(Path(path).resolve()), cid+":"+target)
        docker("start", cid)
        print(docker("inspect", "-f", "{{.Platform}} {{.HostConfig.NanoCpus}} {{.HostConfig.Memory}}", cid))
        port = int(docker("port", cid, "8080/tcp").split(":")[-1])
        shop.base = f"http://127.0.0.1:{port}"
        shop.args = ["docker", "exec", "-i", cid, "/bench", "-data", "/data"]
        for _ in range(50):
            if not metrics()[3]:
                break
            time.sleep(.1)
        docker("cp", cid+":/data/setup.key", tmp)
        print("cold RSS", metrics()[0])
        user, order, _, _, _, _, key, _, _ = shop.flow(lambda: metrics()[3])
        measure(None, port, user, key, order, metrics)
        print("final RSS, cgroup CPU seconds, peak RSS, key consumed", metrics())
    finally:
        docker("rm", "-f", cid)
