"""Replay normalized reference captures without replacing checked-in fixtures."""
import argparse
import json
from pathlib import Path
import subprocess
import tempfile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("captures", type=Path, help="directory with the same JSON names and format as internal/web/testdata")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    web = root / "internal/web"
    files = ("success", "customer", "basket_http", "basket_jwt", "order", "invoice",
             "notification", "payment", "payment-jwt", "payment-wallet-jwt", "public_contracts",
             "auth_contracts", "auth_flows")
    source = args.captures.resolve()
    total = 0
    for name in files:
        path = source / (name + ".json")
        cases = json.loads(path.read_text())
        baseline = json.loads((web / "testdata" / path.name).read_text())
        if not isinstance(cases, list) or len(cases) != len(baseline):
            parser.error(f"{path.name}: expected {len(baseline)} cases")
        total += len(cases)
    with tempfile.TemporaryDirectory(prefix=".carvanak-replay-") as tmp:
        folder = Path(tmp)
        replacements = {}
        used = set()
        for test in web.glob("*_test.go"):
            original = text = test.read_text()
            for name in files:
                marker = '"testdata/' + name + '.json"'
                if marker in text:
                    text = text.replace(marker, json.dumps(str(source / (name + ".json"))))
                    used.add(name)
            marker = '"testdata/" + name + ".json"'
            if marker in text and test.name == "payment_jwt_test.go":
                text = text.replace(marker, json.dumps(source.as_posix()+"/")+' + name + ".json"')
                used.update(("payment-jwt", "payment-wallet-jwt"))
            marker = '"testdata/" + file + ".json"'
            if marker in text and test.name == "public_contracts_test.go":
                text = text.replace(marker, json.dumps(source.as_posix()+"/")+' + file + ".json"')
                used.update(("public_contracts", "auth_contracts", "auth_flows"))
            if text != original:
                target = folder / test.name
                target.write_text(text)
                replacements[str(test)] = str(target)
        if used != set(files):
            parser.error(f"missing replay readers: {set(files)-used}")
        overlay = folder / "overlay.json"
        overlay.write_text(json.dumps({"Replace": replacements}))
        subprocess.run(["go", "test", "-count=1", "-overlay="+str(overlay), "./internal/web"],
                       cwd=root, check=True)
        print(f"PASS {total} reference cases")


if __name__ == "__main__":
    main()
