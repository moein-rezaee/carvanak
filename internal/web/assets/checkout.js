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
      const resend = button(t("ارسال مجدد", "Resend"), () =>
        request("send", "POST", { phone }),
      );
      resend.disabled = true;
      setTimeout(() => (resend.disabled = false), 60000);
      verify.append(
        el("button", t("تأیید و ورود", "Verify")),
        resend,
        button(t("تغییر شماره", "Change number"), () => login(phone)),
      );
      screen.replaceChildren(verify);
      code.focus();
    });
    const input = field(f, "phone", t("شمارهٔ همراه", "Mobile"), "tel", phone);
    input.autocomplete = "tel";
    input.dir = "ltr";
    input.placeholder = "0912…";
    f.append(el("button", t("دریافت کد", "Send code")));
    screen.replaceChildren(f);
  }
  function selectTab(id) {
    for (const b of tabs.querySelectorAll("[data-tab]"))
      b.setAttribute("aria-pressed", String(b.dataset.tab === id));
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
          d.description = a.description;
          d.latitude = a.latitude;
          d.longitude = a.longitude;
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
    const main = field(
      f,
      "isMain",
      t("نشانی اصلی", "Primary address"),
      "checkbox",
      "yes",
      false,
    );
    main.checked = signup || !!a.isMain;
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
      addrs.find((a) => a.id === c.addressId)?.id ||
      addrs.find((a) => a.isMain)?.id ||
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
    grid.append(left, right);
    screen.replaceChildren(grid);
  }
  async function order(id) {
    selectTab("orders");
    const o = await request("Me/Orders/" + id),
      box = panel(t("سفارش ثبت شد", "Order recorded"));
    box.append(el("bdi", o.number || o.id), el("p", money(o.netPrice)));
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
          ? t("در انتظار تأیید بانک", "Awaiting confirmation")
          : t("پرداخت انجام نشد", "Not paid"),
    );
    box.append(
      el("p", money(p.amount)),
      el("bdi", p.providerTrackingCode || p.id),
    );
    if (p.orderId)
      box.append(
        button(t("مشاهدهٔ سفارش", "View order"), () => order(p.orderId)),
      );
    box.append(button(t("بررسی دوباره", "Refresh"), () => receipt(id)));
    screen.replaceChildren(box);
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
        button(
          t("سفارش ", "Order ") +
            (o.number || o.id) +
            " · " +
            money(o.netPrice),
          () => order(o.id),
        ),
      );
    for (const p of ps.items || [])
      box.append(
        button(
          t("پرداخت ", "Payment ") + money(p.amount) + " · " + p.id.slice(0, 8),
          () => receipt(p.id),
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
  async function start() {
    session = await request("session");
    if (!session.authenticated) return login();
    $("#phone").textContent = session.phone;
    for (const [tab, active] of Object.entries({
      cart: session.basket,
      orders: session.order,
      wishlist: session.wishlist,
    })) {
      tabs.querySelector('[data-tab="' + tab + '"]').hidden = !active;
    }
    tabs.hidden = false;
    const paymentId = new URLSearchParams(location.search).get("paymentId");
    if (session.payment && paymentId && /^[0-9a-f-]{36}$/i.test(paymentId))
      return receipt(paymentId);
    return session.basket ? cart() : addresses();
  }
  tabs.onclick = (e) => {
    const actions = { cart, addresses, orders, wishlist };
    if (e.target.dataset.tab) run(actions[e.target.dataset.tab]);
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
