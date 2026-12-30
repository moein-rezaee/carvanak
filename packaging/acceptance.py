"""Run against an isolated Carvanak executable. No live providers or shop data."""
import http.client
import http.cookiejar
import json
import os
from pathlib import Path
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

binary = str(Path(sys.argv[1]).resolve()) if __name__ == "__main__" else None
env = {k: v for k, v in os.environ.items() if not k.startswith("CARVANAK_")}
admin = urllib.request.build_opener(urllib.request.ProxyHandler({}),
    urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
client = urllib.request.build_opener(urllib.request.ProxyHandler({}))
if not __debug__:
    raise RuntimeError("Run acceptance without Python optimization")
phone = "09123456789"
endpoint = "https://example.invalid/push/fixture"


def call(path, body=None, status=200, token=None):
    headers = {"Content-Type": "application/json", "X-Carvanak": "1"}
    if token:
        headers["Authorization"] = "Bearer " + token
    data = body if body is None or isinstance(body, bytes) else json.dumps(body).encode()
    req = urllib.request.Request(base + path, data=data, headers=headers)
    try:
        response = (client if token else admin).open(req, timeout=8)
    except urllib.error.HTTPError as error:
        response = error
    with response:
        raw = response.read()
        if response.status != status:
            raise RuntimeError(f"{path} expected {status}, got {response.status}: {raw[:300]!r}")
        return json.loads(raw) if raw else {}


def start():
    proc = subprocess.Popen(args, env=env)
    for _ in range(150):
        if proc.poll() is not None:
            raise RuntimeError("startup failed")
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=.2):
                return proc
        except OSError:
            time.sleep(.05)
    proc.kill()
    proc.wait()
    raise RuntimeError("startup timed out")


def session(number):
    return subprocess.check_output(args + ["-issue-customer-session"], env=env,
        input=number+"\n", text=True, timeout=10).strip()


def flow(consumed=None):
    setup = dict(code=(root/"setup.key").read_text().strip(), name="آزمایش", lang="fa",
        unit="IRR", email="owner@example.org", password=os.urandom(18).hex(), kind="physical")
    call("/setup", json.dumps(setup).encode()+b" {}", 400)
    assert (root/"setup.key").exists()
    call("/setup", setup, 204)
    assert consumed() if consumed else not (root/"setup.key").exists()
    call("/setup", setup, 403)
    call("/api/v1/products", dict(name="کتاب", items=[dict(color="سبز", size="M", stock=10, price=150000)]), 201)
    api = "/v1/api/"
    country = call(api+"Country", dict(name="ایران"), 201)["id"]
    province = call(api+"Province", dict(name="فارس", countryId=country), 201)["id"]
    city = call(api+"City", dict(name="شیراز", provinceId=province, countryId=country), 201)["id"]
    user = session(phone)
    me = api+"Me/"
    call(me+"Customer", dict(firstName="سارا", nationalId="1234567890", addressTitle="خانه",
        address="خیابان", provinceId=province, cityId=city, phoneNumber=phone, isMain=True), 201, user)
    other=session("09121111111")
    call(me+"Customer", dict(firstName="علی", nationalId="1234567891", addressTitle="خانه",
        address="خیابان", provinceId=province, cityId=city, phoneNumber="09121111111", isMain=True), 201, other)
    key = call("/api/v1/integration/keys", dict(name="acceptance", scopes=["catalog.read",
        "orders.read","invoices.read","customers.read"]), 201)["token"]
    rows = call("/api/v1/changes", token=key)["items"]
    item = next(x["id"] for x in rows if x["resource"]=="items")
    sale = next(x["id"] for x in rows if x["resource"]=="sale-types")
    call(api+"Coupons", dict(code="SALE", kind="fixed", value=50000), 201)
    call(me+"Basket/Items", dict(itemId=item, saleTypeId=sale, quantity=2), token=user)
    call(me+"Basket/ApplyCoupon", dict(couponCode="SALE"), token=user)
    order = call(me+"Basket/Checkout", dict(deliveryMethod=1, paymentMethod=2,
        returnUrl="https://shop.example/return",callbackUrl="https://shop.example/callback"),token=user)["orderId"]
    call(me+"Orders/"+order,token=user)
    call(me+"Payments",token=user)
    wallet = call(api+"Payment/WalletTopUps", dict(amount=100000,confirmed=True),404,user)
    assert wallet["message"]=="Wallet top-up is not available for this deployment"
    subscription=dict(endpoint=endpoint,keys=dict(auth="a",p256dh="b"))
    first=call(api+"Push/subscribe",subscription,token=user)
    subscription["keys"]["auth"]="c"
    assert call(api+"Push/subscribe",subscription,token=user)["subscriptionId"]==first["subscriptionId"]
    call(api+"push/vapid-public-key")
    invoice_id = call(api+"Invoice/BasedOnOrder",dict(orderId=order),201)["id"]
    assert call(api+"Invoice/BasedOnOrder",dict(orderId=order),201)["id"] == invoice_id
    inv, = call(api+"Invoice/Paged?orderId="+order)["items"]
    assert inv["id"] == invoice_id
    assert inv["netPrice"]==250000, inv
    receipt = dict(invoiceId=inv["id"],date="2026-01-02",drafts=[dict(number="1",bankAccountId="bank",
        amount=250000,date="2026-01-02")])
    rid=call(api+"Receipt/BasedOnInvoice",receipt,201)["id"]
    lic=call("/api/licenses/issue", dict(customerId=inv["customerId"], customerName="سارا",
        productId=item,invoiceId=inv["id"],features="shop"))
    signed=call("/api/licenses/activate",dict(activationKey=lic["activationKey"],machineHash="fixture"))
    ticket=call("/api/my-tickets/create",dict(subject="تحویل",message="زمان ارسال",category="Other",
        priority="Normal",orderId=order),token=user)["ticketId"]
    call("/api/tickets/reply",dict(id=ticket,text="پاسخ"))
    typ=call("/api/referrer-types/create",dict(key="Partner",commissionPercent=10))["id"]
    call("/api/my-referrers/register",dict(typeId=typ),token=user)
    return user,order,receipt,rid,signed,ticket,key,item,other


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        root=Path(tmp)
        with socket.socket() as sock:
            sock.bind(("127.0.0.1",0))
            port=sock.getsockname()[1]
        addr=f"127.0.0.1:{port}"
        base="http://"+addr
        args=[binary,"-addr",addr,"-data",tmp]
        process=start()
        try:
            user,order,receipt,rid,signed,ticket,key,item,other=flow()
            if "--load" in sys.argv[2:]:
                from load_shop import measure
                measure(process, port, user, key, order)
            process.kill()
            process.wait()
            process=start()
            call("/v1/api/Push/unsubscribe",dict(endpoint=endpoint),token=user)
            call("/v1/api/Push/unsubscribe",dict(endpoint=endpoint),404,user)
            assert call("/api/licenses/verify",dict(documentJson=json.dumps(signed)))["isValid"]
            assert call("/v1/api/Receipt/BasedOnInvoice",receipt,201)["id"]==rid
            assert len(call("/api/my-tickets/find?id="+ticket,token=user)["messages"])==2
            call("/v1/api/Me/Orders/"+order,token=user)
            call("/api/my-referrers/find",token=user)
            call("/api/my-tickets/find?id="+ticket,status=404,token=other)
            rows=call("/api/v1/changes",token=key)["items"]
            assert sum(x["resource"]=="invoices" for x in rows)==1
            assert sum(x["resource"]=="orders" for x in rows)==1
            assert sum(x["resource"]=="receipts" for x in rows)==1
            assert next(x["data"]["stock"] for x in rows if x["id"]==item)==8
            # Wait for the handler to start reading before sending SIGTERM.
            with socket.create_connection(("127.0.0.1", port), timeout=5) as conn:
                body=json.dumps(dict(endpoint=endpoint)).encode()
                conn.sendall((
                    f"POST /v1/api/Push/unsubscribe HTTP/1.1\r\nHost: {addr}\r\n"
                    "Content-Type: application/json\r\nExpect: 100-continue\r\n"
                    f"Content-Length: {len(body)}\r\n\r\n"
                ).encode())
                interim=b""
                while not interim.endswith(b"\r\n\r\n"):
                    chunk=conn.recv(1024)
                    assert chunk
                    interim+=chunk
                assert interim.startswith(b"HTTP/1.1 100 ")
                process.terminate()
                time.sleep(.15)
                conn.sendall(body)
                with http.client.HTTPResponse(conn) as response:
                    response.begin()
                    assert response.status==404 and json.loads(response.read())["success"] is False
            assert process.wait(timeout=12)==0
            print("PASS isolated HTTP purchase, crash recovery and graceful shutdown")
        finally:
            if process.poll() is None:
                process.terminate()
                process.wait(timeout=10)
