(() => {
  const $ = (q) => document.querySelector(q),
    screen = $("#screen"),
    tabs = $("#tabs"),
    notice = $("#notice");
  const fa = document.documentElement.lang === "fa",
    t = (a, b) => (fa ? a : b),
    digits = (s) => s.replace(/[۰-۹٠-٩]/g, (x) => String(x.charCodeAt(0) % 16));
  const money = (n) =>
    new Intl.NumberFormat(fa ? "fa" : "en", {
      maximumFractionDigits: 2,
    }).format(n / (document.body.dataset.unit === "IRT" ? 10 : 1)) +
    " " +
    (document.body.dataset.unit === "IRT"
      ? t("تومان", "IRT")
      : t("ریال", "IRR"));
  const guest = "carvanak.guest.v1",
    cartPath = "Me/Basket",
    addrPath = "Me/Addresses";
  let session,
    busy = false;
  const el = (tag, text, cls) => {
    const a = document.createElement(tag);
    if (text != null) a.textContent = text;
    if (cls) a.className = cls;
    return a;
  };
  function button(label, fn, cls = "quiet") {
    const b = el("button", label, cls);
    b.type = "button";
    b.onclick = () => run(fn);
    return b;
  }
  function field(
    parent,
    name,
    label,
    type = "text",
    value = "",
    required = true,
  ) {
    const l = el("label", label),
      input = el(type === "select" ? "select" : "input");
    if (type !== "select") input.type = type;
    input.name = name;
    input.value = value ?? "";
    input.required = required;
    l.append(input);
    parent.append(l);
    return input;
  }
  function form(title, fn) {
    const f = el("form");
    f.append(el("h2", title));
    f.onsubmit = (e) => {
      e.preventDefault();
      run(() => fn(Object.fromEntries(new FormData(f))));
    };
    return f;
  }
  function panel(title) {
    const a = el("article");
    a.append(el("h2", title));
    return a;
  }
  function fail(status, code) {
    return Object.assign(new Error(code), { status, code });
  }
  async function request(path, method = "GET", body) {
    const res = await fetch(
      path.startsWith("/") ? path : "/checkout/api/" + path,
      {
        method,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: body && JSON.stringify(body),
        cache: "no-store",
      },
    );
    const data = await res.json().catch(() => null);
    if (!res.ok) throw fail(res.status, data?.errorCode);
    return data;
  }
  let pendingNavigation = false;
  async function run(fn) {
    if (busy) return;
    busy = true;
    notice.textContent = "";
    screen.setAttribute("aria-busy", "true");
    screen.inert = true;
    try {
      await fn();
    } catch (err) {
      if (err.status === 401) {
        session = { ...session, authenticated: false };
        login();
      }
      const msgs = {
        400: t("اطلاعات واردشده را بررسی کنید.", "Check the input."),
        401: t("دوباره وارد شوید.", "Sign in again."),
        404: t("این مورد در دسترس نیست.", "Not found."),
        409: t(
          "سبد تغییر کرده است. پیش از تأیید دوباره، سبد را بازبینی کنید.",
          "Basket changed. Review before retrying.",
        ),
        413: t(
          "حداکثر حجم پیوست ۸ مگابایت است.",
          "Maximum attachment size is 8 MB.",
        ),
        429: t(
          "تعداد درخواست‌ها زیاد است. بعداً تلاش کنید.",
          "Too many requests. Try later.",
        ),
        502: t(
          "پاسخ درگاه دریافت نشد. ابتدا سفارش‌ها را بررسی کنید.",
          "Check orders before retrying.",
        ),
        503: t("سرویس فعلاً در دسترس نیست.", "Temporarily unavailable."),
      };
      const codes = {
        InvalidLogin: t(
          "شماره یا کد صحیح نیست یا مهلت آن گذشته است.",
          "Invalid or expired code.",
        ),
        MaxQuantityExceeded: t(
          "تعداد بیش از موجودی است.",
          "Insufficient stock.",
        ),
        AddressRequired: t(
          "یک نشانی معتبر انتخاب کنید.",
          "Select a valid address.",
        ),
        InvalidPaymentAmount: t(
          "حداقل پرداخت آنلاین ۱۰۰۰ ریال است.",
          "Minimum online payment is 1000 IRR.",
        ),
      };
      notice.textContent =
        codes[err.code] ||
        msgs[err.status] ||
        t(
          "عملیات انجام نشد. اتصال را بررسی کنید.",
          "Request failed. Check your connection.",
        );
      notice.scrollIntoView({ block: "nearest" });
    } finally {
      busy = false;
      screen.inert = false;
      screen.removeAttribute("aria-busy");
      if (pendingNavigation) {
        pendingNavigation = false;
        run(start);
      }
    }
  }
  function login(phone = "") {
    tabs.hidden = true;
    $("#phone").textContent = "";
    if (!session.sms) {
      screen.replaceChildren(
        el(
          "p",
          t(
            "ورود پیامکی هنوز توسط فروشگاه فعال نشده است. کالاهای مهمان در این مرورگر محفوظ‌اند.",
            "SMS login is unavailable. Your guest basket stays on this device.",
          ),
        ),
      );
      return;
    }
    const f = form(t("ورود با شمارهٔ همراه", "Sign in by mobile"), async (d) => {
      const phone = digits(d.phone.trim());
      await request("send", "POST", { phone });
      const verify = form(t("کد تأیید", "Verification code"), async (d) => {
        await request("verify", "POST", { phone, code: digits(d.code) });
        await start();
      });
      verify.append(
        el(
          "p",
          t("کد شش‌رقمی برای این شماره ارسال شد.", "Six digits sent to ") +
            phone,
        ),
      );
      const code = field(verify, "code", t("کد یک‌بارمصرف", "One-time code"));
      code.inputMode = "numeric";
      code.autocomplete = "one-time-code";
      code.maxLength = 6;
      const resend = button(t("ارسال مجدد", "Resend"), async () => {
        await request("send", "POST", { phone });
        resend.disabled = true;
        setTimeout(() => (resend.disabled = false), 60000);
        code.value = "";
      });
      resend.disabled = true;
      setTimeout(() => (resend.disabled = false), 60000);
      verify.append(
        el("button", t("تأیید و ورود", "Verify")),
        resend,
        button(t("تغییر شماره", "Change number"), () => login(phone)),
      );
      screen.replaceChildren(verify);
      requestAnimationFrame(() => code.focus());
    });
    const input = field(f, "phone", t("شمارهٔ همراه", "Mobile"), "tel", phone);
    input.autocomplete = "tel";
    input.dir = "ltr";
    input.placeholder = "0912…";
    f.append(el("button", t("دریافت کد", "Send code")));
    screen.replaceChildren(f);
  }
  function selectTab(id) {
    if (
      !tabs.hidden &&
      !location.search &&
      location.hash &&
      location.hash !== "#" + id
    )
      history.replaceState(null, "", location.pathname + "#" + id);
    for (const b of tabs.querySelectorAll("[data-tab]")) {
      b.setAttribute("aria-pressed", String(b.dataset.tab === id));
      if (b.dataset.tab === id && tabs.scrollWidth > tabs.clientWidth)
        tabs.scrollLeft =
          b.offsetLeft -
          tabs.offsetLeft -
          (tabs.clientWidth - b.offsetWidth) / 2;
    }
  }
  function locationEditor(f, a) {
    field(
      f,
      "description",
      t("توضیحات تحویل", "Delivery note"),
      "text",
      a.description,
      false,
    ).maxLength = 512;
    const box = el("details"),
      title = el(
        "summary",
        t("موقعیت روی نقشه (اختیاری)", "Map location (optional)"),
      );
    box.append(title);
    f.append(box);
    const lat = field(
      box,
      "latitude",
      t("عرض جغرافیایی", "Latitude"),
      "number",
      a.latitude,
      false,
    );
    const lon = field(
      box,
      "longitude",
      t("طول جغرافیایی", "Longitude"),
      "number",
      a.longitude,
      false,
    );
    for (const [input, max] of [
      [lat, 90],
      [lon, 180],
    ]) {
      input.step = "any";
      input.min = -max;
      input.max = max;
      input.dir = "ltr";
      input.oninput = update;
      input.oninvalid = () => (box.open = true);
    }
    const link = el("a", t("نمایش در نشان ↗", "View in Neshan ↗"));
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const note = el("small");
    function update() {
      link.hidden =
        !lat.value || !lon.value || !lat.validity.valid || !lon.validity.valid;
      link.href =
        "https://neshan.org/maps/@" + lat.value + "," + lon.value + ",17z";
      title.textContent = link.hidden
        ? t("موقعیت روی نقشه (اختیاری)", "Map location (optional)")
        : t("موقعیت ثبت‌شده · ویرایش", "Edit location");
    }
    function set(y, x) {
      lat.value = y.toFixed(6);
      lon.value = x.toFixed(6);
      update();
      note.textContent = t(
        "برای ثبت موقعیت، نشانی را ذخیره کنید.",
        "Save the address to keep this point.",
      );
    }
    if (navigator.geolocation)
      box.append(
        button(
          t("موقعیت فعلی من", "Use my location"),
          () =>
            new Promise((resolve) =>
              navigator.geolocation.getCurrentPosition(
                (p) => {
                  set(p.coords.latitude, p.coords.longitude);
                  resolve();
                },
                () => {
                  note.textContent = t(
                    "موقعیت در دسترس نیست. مختصات را وارد کنید.",
                    "Location unavailable. Enter coordinates.",
                  );
                  resolve();
                },
                { timeout: 8000, enableHighAccuracy: true },
              ),
            ),
        ),
      );
    if (session.neshan)
      box.append(
        button(t("انتخاب از نقشهٔ نشان", "Choose on Neshan"), () => {
          const map = el("iframe");
          map.title = t("نقشهٔ نشان", "Neshan");
          map.src = "/checkout/map#" + lat.value + "," + lon.value;
          map.sandbox = "allow-scripts";
          map.className = "location-map";
          box.querySelector("iframe")?.remove();
          box.append(map);
          const handle = (e) => {
            if (!map.isConnected) {
              window.removeEventListener("message", handle);
              return;
            }
            if (e.source !== map.contentWindow || e.data?.type !== "point")
              return;
            const { x, y } = e.data;
            if (
              Number.isFinite(x) &&
              Number.isFinite(y) &&
              Math.abs(x) <= 180 &&
              Math.abs(y) <= 90
            )
              set(y, x);
          };
          window.addEventListener("message", handle);
        }),
      );
    box.append(
      link,
      button(t("پاک کردن موقعیت", "Clear location"), () => {
        lat.value = lon.value = "";
        note.textContent = "";
        update();
      }),
      note,
    );
    update();
  }

  async function editor(a = {}, signup = false) {
    selectTab("addresses");
    const f = form(
      signup
        ? t("تکمیل مشخصات و نشانی", "Profile and address")
        : t("مشخصات نشانی", "Address details"),
      async (d) => {
        d.isMain = main.checked;
        d.postalCode = digits(d.postalCode) || null;
        if (!signup) {
          delete d.provinceId;
          for (const k of ["latitude", "longitude"])
            d[k] = d[k] === "" ? null : Number(d[k]);
          if ((d.latitude === null) !== (d.longitude === null)) throw fail(400);
        }
        await request(
          signup ? "Me/Customer" : addrPath + (a.id ? "/" + a.id : ""),
          a.id ? "PUT" : "POST",
          d,
        );
        await (signup && session.basket ? cart() : addresses());
      },
    );
    if (signup) {
      field(f, "firstName", t("نام به فارسی", "First name in Persian"));
      field(f, "lastName", t("نام خانوادگی", "Last name"), "text", "", false);
    }
    field(
      f,
      signup ? "addressTitle" : "title",
      t("عنوان نشانی", "Label"),
      "text",
      a.title,
    );
    const province = field(f, "provinceId", t("استان", "Province"), "select"),
      city = field(f, "cityId", t("شهر", "City"), "select");
    const provinces = (await request("/v1/api/Province/Paged?pageSize=100"))
      .items;
    province.add(new Option(t("انتخاب استان", "Choose province"), ""));
    for (const x of provinces) province.add(new Option(x.name, x.id));
    async function cities() {
      city.replaceChildren(new Option(t("انتخاب شهر", "Choose city"), ""));
      if (!province.value) return;
      const rows = await request("/v1/api/City/ByProvince/" + province.value);
      for (const x of rows) city.add(new Option(x.name, x.id));
    }
    province.onchange = () => run(cities);
    if (a.city?.province) {
      province.value = a.city.province.id;
      await cities();
      city.value = a.city.id;
    }
    field(
      f,
      "address",
      t("نشانی کامل", "Full address"),
      "text",
      a.address,
    ).maxLength = 512;
    const postal = field(
      f,
      "postalCode",
      t("کد پستی (اختیاری)", "Postal code (optional)"),
      "text",
      a.postalCode,
      false,
    );
    postal.inputMode = "numeric";
    postal.maxLength = 10;
    if (!signup) locationEditor(f, a);
    const main = field(
      f,
      "isMain",
      t("نشانی اصلی", "Primary address"),
      "checkbox",
      "yes",
      false,
    );
    main.checked =
      signup || !!a.isMain || (!a.id && !(await request(addrPath)).length);
    main.disabled = main.checked;
    if (!provinces.length)
      f.append(
        el(
          "p",
          t(
            "فروشگاه هنوز استان و شهر را تعریف نکرده است.",
            "No delivery locations configured.",
          ),
        ),
      );
    f.append(
      el(
        "button",
        signup
          ? t("ثبت و ادامه", "Save & continue")
          : t("ذخیرهٔ نشانی", "Save address"),
      ),
    );
    if (!signup) f.append(button(t("انصراف", "Cancel"), addresses));
    screen.replaceChildren(f);
  }
  async function addresses() {
    if (!(await request("Me/ProfileStatus")).hasCustomer)
      return editor({}, true);
    selectTab("addresses");
    const rows = await request(addrPath),
      box = panel(t("نشانی‌های من", "My addresses"));
    for (const a of rows) {
      const row = el("div", null, "line");
      row.append(
        el("strong", a.title + (a.isMain ? t(" · اصلی", " · Primary") : "")),
        el(
          "p",
          [a.city?.name, a.address, a.postalCode].filter(Boolean).join(" · "),
        ),
        ...(!a.isMain
          ? [
              button(t("انتخاب به‌عنوان اصلی", "Make primary"), async () => {
                await request(addrPath + "/" + a.id + "/primary", "PUT", {});
                await addresses();
              }),
            ]
          : []),
        button(t("ویرایش", "Edit"), () => editor(a)),
        button(t("حذف", "Delete"), async () => {
          if (confirm(t("نشانی حذف شود؟", "Delete address?"))) {
            await request(addrPath + "/" + a.id, "DELETE");
            await addresses();
          }
        }),
      );
      box.append(row);
    }
    box.append(
      button(t("افزودن نشانی", "New address"), () => editor(), ""),
      ...(session.basket ? [button(t("بازگشت به سبد", "Basket"), cart)] : []),
    );
    screen.replaceChildren(box);
  }
  async function merge() {
    let raw, rows;
    try {
      raw = localStorage.getItem(guest);
      if (!raw) return;
      rows = JSON.parse(raw);
      if (
        !Array.isArray(rows) ||
        rows.some((x) => !x?.itemId || !(x.quantity > 0))
      )
        throw Error();
    } catch {
      notice.textContent = t(
        "خواندن سبد مهمان ممکن نشد. سبد حساب خود را بررسی کنید.",
        "Guest cart unavailable. Review your account basket.",
      );
      return;
    }
    const items = rows.map((x) => ({
      itemId: x.itemId,
      saleTypeId: x.saleTypeId || null,
      quantity: x.quantity,
    }));
    if (items.length) {
      const result = await request(cartPath + "/Merge", "POST", {
        guestBasketItems: items,
      });
      const skipped = items.filter(
        (i) =>
          !result.items.some(
            (x) =>
              x.itemId === i.itemId &&
              x.saleTypeId === i.saleTypeId &&
              x.quantity >= i.quantity,
          ),
      );
      if (skipped.length)
        notice.textContent = t(
          "برخی کالاهای مهمان قابل افزودن نبودند. اقلام و تعداد را بررسی کنید.",
          "Some items were unavailable. Review quantities.",
        );
    }
    if (raw === localStorage.getItem(guest)) localStorage.removeItem(guest);
  }
  async function cart() {
    selectTab("cart");
    await merge();
    const c = await request(cartPath),
      left = panel(t("سبد خرید", "Basket"));
    if (!c.items?.length) {
      left.append(el("p", t("سبد شما خالی است.", "Empty basket.")));
      screen.replaceChildren(left);
      return;
    }
    const profile = await request("Me/ProfileStatus");
    for (const x of c.items) {
      const row = el("div", null, "line");
      const change = async (n) => {
        await request(
          cartPath + "/Items/" + x.id,
          n ? "PUT" : "DELETE",
          n ? { quantity: n } : undefined,
        );
        await cart();
      };
      row.append(
        el("strong", x.titleSnapshot),
        el("bdi", money(x.netPrice)),
        button("−", () => change(Math.max(0, x.quantity - 1))),
        el("bdi", x.quantity),
        button("+", () => change(x.quantity + 1)),
        button(t("حذف", "Remove"), () => change(0)),
      );
      left.append(row);
    }
    if (!profile.hasCustomer) {
      left.append(
        button(
          t("تکمیل مشخصات", "Complete profile"),
          () => editor({}, true),
          "",
        ),
      );
      screen.replaceChildren(left);
      return;
    }
    const addrs = await request(addrPath);
    if (!addrs.length) {
      left.append(button(t("افزودن نشانی", "New address"), () => editor(), ""));
      screen.replaceChildren(left);
      return;
    }
    const coupon = form(t("کد تخفیف", "Coupon"), async (d) => {
      await request(
        cartPath + "/ApplyCoupon",
        c.couponCode ? "DELETE" : "POST",
        c.couponCode ? undefined : d,
      );
      await cart();
    });
    if (!c.couponCode) field(coupon, "couponCode", t("کد", "Code"));
    else coupon.append(el("bdi", c.couponCode));
    coupon.append(
      el(
        "button",
        c.couponCode
          ? t("حذف تخفیف", "Remove coupon")
          : t("اعمال تخفیف", "Apply coupon"),
      ),
    );
    if (session.discount || c.couponCode) left.append(coupon);
    const right = form(t("تحویل و پرداخت", "Delivery & payment"), async (d) => {
      const online = d.paymentMethod === "1";
      const out = await request("place", "POST", {
        ...d,
        basketId: c.id,
        updated: c.updatedAt,
        deliveryMethod: +d.deliveryMethod,
        paymentMethod: +d.paymentMethod,
      });
      if (online && out.redirectUrl) {
        const url = new URL(out.redirectUrl);
        if (url.protocol !== "https:") throw fail(502);
        location.assign(url.href);
        return;
      }
      await order(out.orderId);
    });
    const address = field(
      right,
      "addressId",
      t("نشانی تحویل", "Delivery address"),
      "select",
    );
    for (const a of addrs)
      address.add(new Option(a.title + " · " + a.address, a.id));
    address.value =
      addrs.find((a) => a.isMain)?.id ||
      addrs.find((a) => a.id === c.addressId)?.id ||
      addrs[0].id;
    const delivery = field(
      right,
      "deliveryMethod",
      t("روش تحویل", "Delivery"),
      "select",
    );
    delivery.add(new Option(t("تحویل در فروشگاه", "Pickup"), "1"));
    if (session.online)
      delivery.add(
        new Option(t("ارسال پس‌کرایه", "Shipping due on delivery"), "2"),
      );
    const pay = field(
      right,
      "paymentMethod",
      t("روش پرداخت", "Payment"),
      "select",
    );
    pay.add(new Option(t("پرداخت در فروشگاه", "Pay in store"), "2"));
    if (session.online)
      pay.add(new Option(t("پرداخت آنلاین", "Online payment"), "1"));
    const submit = el("button");
    const update = () => {
      pay.options[0].disabled = delivery.value === "2";
      if (pay.options[0].disabled) pay.value = "1";
      submit.textContent =
        pay.value === "1"
          ? t("پرداخت آنلاین", "Pay online")
          : t("ثبت سفارش", "Place order");
    };
    delivery.onchange = pay.onchange = update;
    update();
    if (session.referral)
      field(
        right,
        "referralCode",
        t("کد معرف (اختیاری)", "Referral (optional)"),
        "text",
        "",
        false,
      ).maxLength = 100;
    for (const [label, n] of [
      [t("تخفیف", "Discount"), c.discountAmount],
      [t("مالیات", "Tax"), c.taxAmount],
      [t("ارسال", "Shipping"), c.shippingCost],
    ])
      if (n) right.append(el("span", label + " · " + money(n)));
    right.append(
      el("strong", t("مبلغ نهایی", "Total") + " · " + money(c.totalPrice)),
      submit,
    );
    const grid = el("div", null, "grid");
    grid.classList.add("purchase");
    grid.append(left, right);
    screen.replaceChildren(grid);
  }
  async function order(id) {
    selectTab("orders");
    const o = await request("Me/Orders/" + id),
      box = panel(t("سفارش ثبت شد", "Order recorded"));
    box.append(el("bdi", o.number || o.id), el("p", money(o.netPrice)));
    if (session.ticketing)
      box.append(
        button(t("پشتیبانی سفارش", "Order support"), () =>
          compose(id, o.number),
        ),
      );
    for (const line of o.items || [])
      box.append(el("p", line.itemTitle + " × " + line.quantity));
    box.append(
      el(
        "strong",
        o.paymentMethod === 2
          ? t("پرداخت در فروشگاه", "Pay in store")
          : t(
              "پرداخت آنلاین · وضعیت را در پرداخت‌ها بررسی کنید.",
              "Online · check payment history.",
            ),
      ),
      button(t("مشاهدهٔ سفارش‌ها", "View orders"), () => orders()),
    );
    screen.replaceChildren(box);
  }
  async function receipt(id) {
    const p = await request("Me/Payments/" + id);
    const box = panel(
      p.status === 3
        ? t("پرداخت موفق", "Paid")
        : p.status <= 2
          ? t("وضعیت پرداخت نامشخص است", "Awaiting confirmation")
          : p.status === 5
            ? t("پرداخت لغو شد", "Cancelled")
            : p.status === 6
              ? t("مهلت پرداخت تمام شد", "Expired")
              : t("پرداخت ناموفق", "Payment failed"),
    );
    box.classList.add("receipt-panel");
    box.dataset.state =
      p.status === 3 ? "success" : p.status <= 2 ? "waiting" : "failed";
    box.append(
      el("p", money(p.amount)),
      el(
        "p",
        p.status <= 2
          ? t(
              "تا روشن شدن نتیجه دوباره پرداخت نکنید. وضعیت را چند دقیقهٔ دیگر بررسی کنید.",
              "Check again before paying a second time.",
            )
          : stamp(p.createdAt),
      ),
      el("bdi", p.providerTrackingCode || p.id),
    );
    if (p.receiptId)
      box.append(el("p", t("شناسهٔ رسید ", "Receipt ") + p.receiptId));
    if (p.invoiceId && session.invoice)
      box.append(
        button(t("مشاهدهٔ فاکتور", "View invoice"), () =>
          documentView(p.invoiceId),
        ),
      );
    if (p.orderId)
      box.append(
        button(t("مشاهدهٔ سفارش", "View order"), () => order(p.orderId)),
      );
    box.append(button(t("بررسی دوباره", "Refresh"), () => receipt(id)));
    screen.replaceChildren(box);
  }
  function recordLink(title, code, amount, action, icon) {
    const row = button("", action, "quiet record-link");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", "/assets/navigation.svg#" + icon);
    svg.setAttribute("aria-hidden", "true");
    svg.append(use);
    row.append(svg, el("span", title), el("bdi", code), el("strong", amount));
    return row;
  }
  async function orders(page = 1) {
    selectTab("orders");
    const [os, ps] = await Promise.all(
      ["Orders", "Payments"].map((k) =>
        k === "Payments" && !session.payment
          ? { items: [], totalCount: 0 }
          : request("Me/" + k + "?pageNumber=" + page),
      ),
    );
    const box = panel(t("سفارش‌ها و پرداخت‌ها", "Orders & payments"));
    for (const o of os.items || [])
      box.append(
        recordLink(
          t("سفارش", "Order"),
          o.number || o.id.slice(0, 8),
          money(o.netPrice),
          () => order(o.id),
          "shopping-bag",
        ),
      );
    for (const p of ps.items || [])
      box.append(
        recordLink(
          t("پرداخت", "Payment"),
          p.id.slice(0, 8),
          money(p.amount),
          () => receipt(p.id),
          "credit-card",
        ),
      );
    if (!os.totalCount && !ps.totalCount)
      box.append(el("p", t("هنوز سفارشی ندارید.", "No orders yet.")));
    if (page > 1)
      box.append(button(t("قبلی", "Previous"), () => orders(page - 1)));
    if ([os, ps].some((x) => x.totalCount > page * x.pageSize))
      box.append(button(t("بعدی", "Next"), () => orders(page + 1)));
    screen.replaceChildren(box);
  }
  async function wishlist() {
    selectTab("wishlist");
    const rows = await request("wishlist"),
      box = panel(t("علاقه‌مندی‌ها", "Favorites"));
    if (!rows.length)
      box.append(
        el("p", t("هنوز کالایی ذخیره نکرده‌اید.", "No favorites yet.")),
      );
    for (const item of rows) {
      const line = el("div"),
        link = el(
          item.code ? "a" : "span",
          [
            item.name || t("کالای حذف‌شده", "Unavailable"),
            item.color,
            item.size,
            item.available ? money(item.price) : t("ناموجود", "Sold out"),
          ]
            .filter(Boolean)
            .join(" · "),
        );
      if (item.code) link.href = "/?sku=" + encodeURIComponent(item.code);
      line.append(
        link,
        button(t("حذف", "Remove"), async () => {
          await request("wishlist/" + item.id, "DELETE", {});
          await wishlist();
        }),
      );
      box.append(line);
    }
    screen.replaceChildren(box);
  }
  const ticketPath = "my-tickets/";
  const states = {
    Open: t("باز", "Open"),
    AwaitingSupport: t("منتظر پشتیبانی", "Awaiting support"),
    AwaitingCustomer: t("منتظر پاسخ شما", "Awaiting you"),
    Resolved: t("حل‌شده", "Resolved"),
    Closed: t("بسته", "Closed"),
  };
  const categories = {
    Technical: t("فنی", "Technical"),
    Billing: t("مالی", "Billing"),
    Training: t("آموزش", "Training"),
    Feature: t("پیشنهاد", "Feature"),
    Other: t("سایر", "Other"),
  };
  const priorities = {
    Low: t("کم", "Low"),
    Normal: t("معمولی", "Normal"),
    High: t("زیاد", "High"),
    Urgent: t("فوری", "Urgent"),
  };
  function choices(f, name, label, values, current) {
    const select = field(f, name, label, "select", "", false);
    for (const [key, value] of Object.entries(values))
      select.add(new Option(value, key, false, key === current));
  }
  function messageField(f, name) {
    const label = el("label", t("متن پیام", "Message")),
      area = el("textarea");
    area.name = name;
    area.required = true;
    area.maxLength = 2000;
    area.rows = 4;
    area.dir = "auto";
    label.append(area);
    f.append(label);
  }
  const stamp = (value) =>
    new Date(value).toLocaleString(fa ? "fa-IR" : "en", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  async function tickets(page = 1, query = "", status = "") {
    selectTab("tickets");
    const result = await request(
      ticketPath +
        "search?" +
        new URLSearchParams({ query, status, pageNumber: page, pageSize: 10 }),
    );
    const box = panel(t("تیکت‌های من", "My tickets")),
      filters = form(t("جست‌وجو در تیکت‌ها", "Search tickets"), (v) =>
        tickets(1, v.query, v.status),
      );
    field(
      filters,
      "query",
      t("موضوع یا شماره", "Subject or number"),
      "search",
      query,
      false,
    );
    choices(
      filters,
      "status",
      t("وضعیت", "Status"),
      { "": t("همه", "All"), ...states },
      status,
    );
    filters.append(el("button", t("جست‌وجو", "Search")));
    box.append(
      button(t("تیکت جدید", "New ticket"), () => compose(), "primary"),
      filters,
    );
    if (!result.items?.length)
      box.append(el("p", t("تیکتی پیدا نشد.", "No matching tickets.")));
    for (const item of result.items || []) {
      const row = button(
        "#" + item.number + " · " + item.subject,
        () => thread(item.id, () => tickets(page, query, status)),
        "quiet ticket-row",
      );
      row.append(
        el("small", states[item.status] + " · " + stamp(item.lastMessageAtUtc)),
      );
      box.append(row);
    }
    if (page > 1)
      box.append(
        button(t("قبلی", "Previous"), () => tickets(page - 1, query, status)),
      );
    if (result.totalCount > page * 10)
      box.append(
        button(t("بعدی", "Next"), () => tickets(page + 1, query, status)),
      );
    screen.replaceChildren(box);
  }
  function compose(orderId, number) {
    selectTab("tickets");
    const f = form(t("تیکت جدید", "New ticket"), async (v) => {
      const created = await request(ticketPath + "create", "POST", {
        ...v,
        orderId,
      });
      await thread(created.ticketId);
    });
    if (orderId)
      f.append(el("bdi", t("سفارش ", "Order ") + (number || orderId)));
    field(f, "subject", t("موضوع", "Subject")).maxLength = 120;
    choices(f, "category", t("دسته", "Category"), categories, "Other");
    choices(f, "priority", t("اولویت", "Priority"), priorities, "Normal");
    messageField(f, "message");
    f.append(
      el(
        "small",
        t(
          "بعد از ثبت، می‌توانید فایل را در پاسخ پیوست کنید.",
          "Attach a file in a reply after creating the ticket.",
        ),
      ),
      el("button", t("ثبت تیکت", "Submit ticket")),
      button(t("انصراف", "Cancel"), () =>
        orderId ? order(orderId) : tickets(),
      ),
    );
    screen.replaceChildren(f);
  }
  async function thread(id, back = () => tickets()) {
    selectTab("tickets");
    const { ticket: x, messages } = await request(
      ticketPath + "find?id=" + encodeURIComponent(id),
    );
    const box = panel("#" + x.number + " · " + x.subject);
    box.classList.add("thread");
    box.append(
      el(
        "strong",
        [states[x.status], categories[x.category], priorities[x.priority]].join(
          " · ",
        ),
      ),
      button(t("همهٔ تیکت‌ها", "All tickets"), back),
    );
    if (x.orderId)
      box.append(
        button(t("سفارش مرتبط", "Linked order"), () => order(x.orderId)),
      );
    for (const m of messages || []) {
      if (m.isInternal) continue;
      const mine = m.author === "Customer",
        bubble = el("section", null, mine ? "mine" : "support"),
        text = el("p", m.text);
      text.dir = "auto";
      bubble.append(
        el(
          "small",
          (mine ? t("شما", "You") : t("پشتیبانی", "Support")) +
            " · " +
            stamp(m.createdAtUtc),
        ),
        text,
      );
      if (m.attachment?.startsWith("media:")) {
        const a = el("a", t("دریافت پیوست", "Download attachment"));
        a.href =
          "/checkout/api/my-tickets/download?" +
          new URLSearchParams({ id, file: m.attachment.slice(6) });
        a.download = "";
        bubble.append(a);
      }
      box.append(bubble);
    }
    if (x.status !== "Closed") {
      const f = form(t("پاسخ به تیکت", "Reply"), async ({ text }) => {
        const file = input.files[0];
        let attachment;
        if (file) {
          if (file.size > 8 * 1024 * 1024) throw fail(413);
          const res = await fetch(
            "/checkout/api/my-tickets/upload?" +
              new URLSearchParams({ id, name: file.name }),
            {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": "application/octet-stream",
              },
              body: file,
            },
          );
          if (!res.ok) throw fail(res.status);
          attachment = "media:" + (await res.json()).id;
        }
        await request(ticketPath + "reply", "POST", { id, text, attachment });
        await thread(id, back);
      });
      messageField(f, "text");
      const input = field(
        f,
        "file",
        t("پیوست خصوصی تا ۸ مگابایت", "Private attachment up to 8 MB"),
        "file",
        "",
        false,
      );
      f.append(el("button", t("ارسال پاسخ", "Send reply")));
      box.append(f);
    }
    const actions = el("div", null, "line");
    function action(op, label) {
      actions.append(
        button(label, async () => {
          if (
            op === "close" &&
            !confirm(t("تیکت بسته شود؟", "Close this ticket?"))
          )
            return;
          await request(ticketPath + op, "POST", { id });
          await thread(id, back);
        }),
      );
    }
    if (["Closed", "Resolved"].includes(x.status))
      action("reopen", t("بازگشایی", "Reopen"));
    else action("resolve", t("مشکل حل شد", "Mark resolved"));
    if (x.status !== "Closed") action("close", t("بستن تیکت", "Close ticket"));
    box.append(actions);
    screen.replaceChildren(box);
  }
  async function profile(create = false) {
    selectTab("profile");
    const data = create ? {} : await request("Me/Customer");
    const f = form(
      create ? t("ساخت حساب", "Create account") : t("مشخصات من", "My profile"),
      async (d) => {
        await request("profile", create ? "POST" : "PUT", d);
        if (create) return start();
        await profile();
        notice.textContent = t("تغییرات ذخیره شد.", "Changes saved.");
      },
    );
    f.append(el("bdi", session.phone));
    if (!create)
      field(
        f,
        "email",
        t("ایمیل (اختیاری)", "Email (optional)"),
        "email",
        data.email,
        false,
      ).dir = "ltr";
    if (data.customerType === 2)
      f.append(
        el("p", data.companyName),
        el("button", t("ذخیرهٔ تغییرات", "Save changes")),
      );
    else {
      field(
        f,
        "firstName",
        t("نام", "First name"),
        "text",
        data.firstName,
      ).maxLength = 100;
      field(
        f,
        "lastName",
        t("نام خانوادگی (اختیاری)", "Last name (optional)"),
        "text",
        data.lastName,
        false,
      ).maxLength = 100;
      if (!create) {
        const national = field(
          f,
          "nationalId",
          t("کد ملی (اختیاری)", "National ID (optional)"),
          "text",
          data.nationalId,
          false,
        );
        national.inputMode = "numeric";
        national.maxLength = 10;
        national.oninput = () => (national.value = digits(national.value));
        const dob = field(
          f,
          "birthDate",
          t("تاریخ تولد میلادی (اختیاری)", "Birth date (optional)"),
          "date",
          data.birthDate?.slice(0, 10),
          false,
        );
        dob.max = new Date().toISOString().slice(0, 10);
        dob.onchange = () => {
          hint.textContent = dob.value
            ? new Date(dob.value + "T12:00:00").toLocaleDateString(
                fa ? "fa-IR" : "en",
              )
            : "";
        };
        const hint = el("small");
        f.append(hint);
        dob.onchange();
      }
      f.append(
        el(
          "button",
          create
            ? t("ثبت و ادامه", "Continue")
            : t("ذخیرهٔ تغییرات", "Save changes"),
        ),
      );
    }
    if (create) {
      screen.replaceChildren(f);
      return;
    }
    const overview = panel(t("در یک نگاه", "Overview"));
    const grid = el("div", null, "grid");
    grid.classList.add("profile");
    grid.append(overview, f);
    screen.replaceChildren(grid);
    const cards = [
      [
        session.order,
        "Me/Orders?pageNumber=1&pageSize=1",
        t("سفارش‌های من", "My orders"),
        orders,
      ],
      [
        session.invoice,
        "Me/Invoices?pageNumber=1&pageSize=1",
        t("فاکتورهای من", "Invoices"),
        documents,
      ],
      [
        session.wishlist,
        "wishlist",
        t("کالاهای محبوب", "Saved items"),
        wishlist,
      ],
      [session.inbox, "inbox", t("صندوق اعلان", "Inbox"), inbox],
    ];
    for (const [active, path, label, open] of cards) {
      if (!active) continue;
      const b = button(label, open);
      overview.append(b);
      request(path)
        .then((v) => {
          if (path === "inbox") {
            if (v.items[0]) b.textContent += " · " + v.items[0].body;
          } else
            b.textContent +=
              " · " +
              (v.totalCount ?? v.length).toLocaleString(fa ? "fa" : "en");
        })
        .catch(() => {});
    }
    if (!overview.querySelector("button"))
      overview.append(el("bdi", session.phone));
  }
  function pager(box, page, more, fn) {
    if (page > 1) box.append(button(t("قبلی", "Previous"), () => fn(page - 1)));
    if (more) box.append(button(t("بعدی", "Next"), () => fn(page + 1)));
  }
  async function documents(page = 1, quotes = false) {
    selectTab("documents");
    const box = panel(
      quotes ? t("پیش‌فاکتورها", "Order previews") : t("فاکتورها", "Invoices"),
    );
    if (session.order)
      box.append(
        button(
          quotes
            ? t("فاکتورهای قطعی", "Invoices")
            : t("پیش‌فاکتورها", "Order previews"),
          () => documents(1, !quotes),
        ),
      );
    const v = await request(
      "Me/" +
        (quotes ? "Orders" : "Invoices") +
        "?pageNumber=" +
        page +
        "&pageSize=20",
    );
    for (const x of v.items || [])
      box.append(
        recordLink(
          quotes ? t("پیش‌فاکتور", "Quote") : t("فاکتور", "Invoice"),
          x.number || x.id.slice(0, 8),
          money(x.netPrice ?? x.price),
          () => documentView(x.id, quotes, page),
          "clipboard-list",
        ),
      );
    if (!v.totalCount)
      box.append(el("p", t("سندی ثبت نشده است.", "No documents yet.")));
    pager(box, page, page * 20 < v.totalCount, (n) => documents(n, quotes));
    screen.replaceChildren(box);
  }
  async function documentView(id, quotes = false, page = 1) {
    const x = await request(
      "Me/" + (quotes ? "Orders/" : "Invoices/") + encodeURIComponent(id),
    );
    const box = panel(
      quotes
        ? t("پیش‌فاکتور · نمای سفارش", "Order preview")
        : t("فاکتور فروش", "Invoice"),
    );
    box.append(el("bdi", x.number || x.id), el("bdi", session.phone));
    if (quotes)
      box.append(
        el(
          "p",
          t(
            "این پیش‌نمایش سند قطعی فروش یا پرداخت نیست.",
            "Preview only. No proof of payment.",
          ),
        ),
      );
    if (x.date) box.append(el("p", stamp(x.date)));
    for (const line of x.items || [])
      box.append(
        el(
          "p",
          (line.itemTitle || line.itemId) +
            " × " +
            line.quantity +
            (line.netPrice != null ? " · " + money(line.netPrice) : ""),
          "line",
        ),
      );
    box.append(
      el("strong", t("جمع کل ", "Total ") + money(x.netPrice ?? x.price)),
      button(t("چاپ یا ذخیرهٔ PDF", "Print or save PDF"), () => window.print()),
      button(t("بازگشت به اسناد", "Documents"), () => documents(page, quotes)),
    );
    screen.replaceChildren(box);
  }
  async function inbox(page = 1) {
    selectTab("inbox");
    const box = panel(t("اعلان‌های من", "Inbox")),
      v = await request("inbox?pageNumber=" + page);
    box.append(
      button(
        v.enabled
          ? t("توقف اعلان‌های داخل حساب", "Mute inbox")
          : t("فعال‌سازی اعلان‌های داخل حساب", "Enable inbox"),
        async () => {
          await request("inbox", "PUT", { enabled: !v.enabled });
          await inbox(page);
        },
      ),
    );
    const prefs = form(
      t("ترجیحات دریافت من", "My notification preferences"),
      async (d) => {
        await request("inbox/channels", "PUT", {
          sms: !!d.sms,
          push: !!d.push,
        });
        await inbox(page);
        notice.textContent = t("تنظیمات ذخیره شد.", "Preferences saved.");
      },
    );
    for (const [key, label] of [
      ["sms", t("پیامک‌های غیرورودی", "Non-login SMS")],
      ["push", t("پوش روی دستگاه‌های متصل به شماره", "Push on linked devices")],
    ]) {
      field(prefs, key, label, "checkbox", "1", false).checked =
        v.channels[key];
    }
    prefs.append(
      el(
        "small",
        t("کد ورود همیشه ارسال می‌شود.", "Login codes remain enabled."),
      ),
      el("button", t("ذخیرهٔ تنظیمات", "Save preferences")),
    );
    box.append(prefs);
    if (!v.items.length)
      box.append(el("p", t("اعلانی ندارید.", "No notifications.")));
    for (const x of v.items) {
      const row = el("div", null, "line");
      row.append(
        el(x.read ? "p" : "strong", x.body),
        el("small", stamp(x.at * 1000)),
      );
      if (!x.read)
        row.append(
          button(t("خواندم", "Mark as read"), async () => {
            await request("inbox/" + x.id, "PUT", {});
            await inbox(page);
          }),
        );
      box.append(row);
    }
    pager(box, page, v.more, inbox);
    screen.replaceChildren(box);
  }
  async function referrals(page = 1) {
    selectTab("referrals");
    const box = panel(t("دعوت از دوستان", "Referrals"));
    let m;
    try {
      m = await request("my-referrers/find");
    } catch (e) {
      if (e.status !== 404) throw e;
    }
    if (!m) {
      const v = await request(
        "referrer-types/search?pageNumber=" + page + "&pageSize=20",
      );
      if (!v.totalCount)
        box.append(el("p", t("طرح فعالی وجود ندارد.", "No active plans.")));
      for (const x of v.items || [])
        box.append(
          button(t("عضویت در ", "Join ") + x.name, async () => {
            await request("my-referrers/register", "POST", { typeId: x.id });
            await referrals();
          }),
        );
      pager(box, page, page * 20 < v.totalCount, referrals);
    } else {
      box.append(el("bdi", m.code));
      if (m.active)
        box.append(
          button(t("کپی کد دعوت", "Copy code"), async () => {
            await navigator.clipboard.writeText(m.code);
            notice.textContent = t("کد کپی شد.", "Copied.");
          }),
        );
      else box.append(el("p", t("کد غیرفعال است.", "Code inactive.")));
      const stats = await request("my-attributions/summary"),
        v = await request(
          "my-attributions/search?pageNumber=" + page + "&pageSize=20",
        );
      box.append(
        el("p", t("تعداد خریدها ", "Purchases ") + stats.count),
        el("p", t("در انتظار تسویه ", "Accrued ") + money(stats.accrued)),
        el("p", t("تسویه‌شده ", "Settled ") + money(stats.settled)),
        el("p", t("لغوشده ", "Cancelled ") + money(stats.cancelled)),
      );
      for (const x of v.items || [])
        box.append(
          el(
            "p",
            stamp(x.createdAt) +
              " · " +
              money(x.commission) +
              " · " +
              (fa
                ? {
                    accrued: "در انتظار تسویه",
                    settled: "تسویه‌شده",
                    cancelled: "لغوشده",
                  }[x.status.toLowerCase()] || x.status
                : x.status),
            "line",
          ),
        );
      pager(box, page, page * 20 < v.totalCount, referrals);
    }
    screen.replaceChildren(box);
  }
  async function wallet(page = 1) {
    selectTab("wallet");
    const key = "carvanak.topup." + session.phone;
    const box = panel(t("شارژ کیف پول", "Wallet top-up"));
    const f = form(t("مبلغ شارژ", "Amount"), async (d) => {
      const amount = Number(digits(d.amount.trim()));
      if (
        !Number.isSafeInteger(amount) ||
        amount < 1000 ||
        amount > 500000000000
      )
        throw fail(400);
      const previous = JSON.parse(sessionStorage.getItem(key) || "null");
      const topUpIntentId =
        previous?.amount === amount
          ? previous.topUpIntentId
          : crypto.randomUUID();
      const confirm = button(
        t("تأیید و انتقال به بانک", "Confirm and pay"),
        async () => {
          const intent = { amount, topUpIntentId, confirmed: true };
          sessionStorage.setItem(key, JSON.stringify(intent));
          const out = await request("wallet", "POST", intent);
          sessionStorage.setItem(
            key,
            JSON.stringify({ ...intent, id: out.paymentId }),
          );
          if (!out.redirectUrl) return receipt(out.paymentId);
          const url = new URL(out.redirectUrl);
          if (url.protocol !== "https:") throw fail(503);
          location.assign(url.href);
        },
        "",
      );
      f.replaceChildren(
        el("h2", money(amount)),
        el(
          "p",
          t(
            "مبلغ را پیش از پرداخت بررسی کنید.",
            "Check the amount before paying.",
          ),
        ),
        confirm,
        button(t("اصلاح مبلغ", "Edit"), wallet),
      );
    });
    const pending = JSON.parse(sessionStorage.getItem(key) || "null");
    if (!session.canCharge)
      box.append(el("p", t("درگاه شارژ فعال نیست.", "Top-up unavailable.")));
    else if (pending?.id)
      box.append(
        button(t("پیگیری آخرین شارژ", "Track last payment"), () =>
          receipt(pending.id),
        ),
        button(t("شروع شارژ جدید", "New top-up"), () => {
          sessionStorage.removeItem(key);
          wallet();
        }),
      );
    else {
      field(
        f,
        "amount",
        t("مبلغ به ریال (حداقل ۱٬۰۰۰)", "IRR (minimum 1,000)"),
        "text",
        pending?.amount,
      ).inputMode = "numeric";
      f.append(el("button", t("بررسی مبلغ", "Review amount")));
      box.append(f);
    }
    const history = await request("wallet?pageNumber=" + page);
    box.append(el("h3", t("سوابق شارژ", "Top-up history")));
    if (!history.totalCount)
      box.append(el("p", t("هنوز شارژی ثبت نشده است.", "No top-ups yet.")));
    for (const x of history.items || [])
      box.append(
        button(
          stamp(x.createdAt) +
            " · " +
            money(x.amount) +
            " · " +
            (x.status === 3
              ? t("موفق", "Paid")
              : x.status <= 2
                ? t("در انتظار", "Pending")
                : t("ناموفق", "Failed")),
          () => receipt(x.id),
        ),
      );
    pager(box, page, page * 20 < history.totalCount, wallet);
    screen.replaceChildren(box);
  }

  async function start() {
    session = await request("session");
    if (!session.authenticated) return login();
    $("#phone").textContent = session.phone;
    const signup = !(await request("Me/ProfileStatus")).hasCustomer;
    for (const [tab, active] of Object.entries({
      profile: true,
      addresses: true,
      documents: session.invoice,
      inbox: session.inbox,
      wallet: session.wallet,
      referrals: session.referral,
      cart: session.basket,
      orders: session.order,
      wishlist: session.wishlist,
      tickets: session.ticketing,
    })) {
      tabs.querySelector('[data-tab="' + tab + '"]').hidden = signup || !active;
    }
    tabs.hidden = false;
    if (signup) return profile(true);
    const paymentId = new URLSearchParams(location.search).get("paymentId");
    if (session.payment && paymentId && /^[0-9a-f-]{36}$/i.test(paymentId))
      return receipt(paymentId);
    const requested = location.hash.slice(1);
    const target = Array.from(tabs.querySelectorAll("[data-tab]")).find(
      (b) => !b.hidden && b.dataset.tab === requested,
    );
    if (target && requested !== "cart") {
      if (session.basket) await merge();
      return actions[requested]();
    }
    if (!session.basket) {
      return profile();
    }
    return cart();
  }
  const actions = {
    profile,
    documents,
    inbox,
    referrals,
    wallet,
    cart,
    addresses,
    orders,
    wishlist,
    tickets: async () => {
      if (!(await request("Me/ProfileStatus")).hasCustomer)
        return editor({}, true);
      return tickets();
    },
  };
  window.addEventListener("hashchange", () => {
    if (busy) pendingNavigation = true;
    else run(start);
  });
  tabs.onclick = (e) => {
    const id = e.target.closest("[data-tab]")?.dataset.tab;
    if (id && !busy) {
      const next = location.pathname + "#" + id;
      if (location.pathname + location.search + location.hash !== next)
        history.pushState(null, "", next);
      run(actions[id]);
    }
  };
  $("#leave").onclick = () =>
    run(async () => {
      await request("logout", "POST", {});
      location.replace("/");
    });
  run(start);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
})();
