const words = {
  callbackUrl:"نشانی بازخوانی",receiptId:"رسید",returnUrl:"نشانی بازگشت",providerPaymentId:"مرجع درگاه",country:"کشور",totalInventory:"کل موجودی",detail:"شرح",occurredAtUtc:"زمان رخداد",productSlug:"نشانی کالا",resolvedAtUtc:"زمان حل",closedAtUtc:"زمان بسته شدن",outcome:"نتیجه",unread:"خوانده‌نشده",settledAtUtc:"تاریخ تسویه",commission:"کمیسیون",
  limits:"محدودیت‌ها",formatVersion:"نسخهٔ قالب",signingKeyId:"کلید امضا",allowedMachineHash:"اثر انگشت مجاز",boundAtUtc:"زمان اتصال",serialNumber:"شماره سریال",keyPrefix:"پیشوند کلید",expireDate:"انقضا",revokedAtUtc:"زمان ابطال",statusReason:"علت وضعیت",retiredAtUtc:"تاریخ بازنشستگی",issuedAt:"زمان صدور",publicKeyPem:"کلید عمومی",signature:"امضا",issuedAtUtc:"تاریخ صدور",

  purpose:"نوع پرداخت",providerTrackingCode:"کد پیگیری",successNotificationStatus:"وضعیت اطلاع‌رسانی",lastOrchestrationAttemptedAt:"آخرین پیگیری",successNotificationAttemptedAt:"زمان اطلاع‌رسانی",lastOrchestrationError:"خطای پیگیری",successNotificationError:"خطای اطلاع‌رسانی",
  secondaryQuantity:"تعداد دوم",
  item:"کالا",currency:"ارز",saleType:"نوع فروش",unit:"واحد",primaryUnit:"واحد اصلی",secondaryUnit:"واحد دوم",
 accountingRemainder:"مانده حساب", remainderWithoutCheque:"مانده بدون چک", quantityCreditRemainder:"مانده اعتبار تعدادی", creditRemainder:"مانده اعتبار", discountRate:"نرخ تخفیف",version:"نسخه",
customerType:"نوع مشتری",createdAt:"تاریخ ایجاد",updatedAt:"تاریخ ویرایش",typeId:"نوع معرف",referralType:"نوع معرف",phones:"تلفن‌ها",addresses:"نشانی‌ها",normalized:"شماره استاندارد",lastText:"آخرین پیام",ownerName:"نام مشتری",lastMessageAtUtc:"آخرین پیام",referralCode:"کد معرفی",validFrom:"شروع اعتبار",validTo:"پایان اعتبار",usageLimit:"سقف استفاده",usedCount:"دفعات استفاده",revision:"نسخه",isDeleted:"حذف شده",activationKey:"کلید فعال‌سازی",isEnabled:"فعال",
  sort: "مرتب‌سازی",
  order: "ترتیب",
  includeInactive: "همراه غیرفعال‌ها",
  minPrice: "حداقل قیمت",
  maxPrice: "حداکثر قیمت",
  saleTypeIds: "انواع فروش",
  sku: "شناسه کالا",
  trackId: "شناسه پیگیری",
  brokerSellable: "فروش واسطه",
  codingGroupId: "گروه کدگذاری",
  consumerFee: "قیمت مصرف‌کننده",
  dutyRate: "نرخ عوارض",
  isSellable: "قابل فروش",
  isTaxExempt: "معاف از مالیات",
  isUnitRatioConstant: "ضریب ثابت",
  purchaseGroupId: "گروه خرید",
  saleGroupId: "گروه فروش",
  taxRate: "نرخ مالیات",
  type: "نوع",
  unitsRatio: "ضریب تبدیل",
  volume: "حجم",
  weight: "وزن",
  primaryUnitId: "واحد اصلی",
  secondaryUnitId: "واحد دوم",
  additionRate: "نرخ اضافات",
  canChangeInvoiceDiscount: "تغییر تخفیف فاکتور",
  canChangeInvoiceFee: "تغییر نرخ فاکتور",
  customerCategoryId: "گروه مشتری",
  lowerMargin: "حد پایین",
  tracingId: "شناسه ردیابی",
  upperMargin: "حد بالا",
  unitId: "واحد",
  market: "بازار",
  precisionCount: "دقت اعشار",
  isoCode: "کد ایزو",
  isPrimary: "اصلی",
  latitude: "عرض جغرافیایی",
  longitude: "طول جغرافیایی",
  city: "شهر",
  province: "استان",
  fromDate: "از تاریخ",
  toDate: "تا تاریخ",
  addressId: "شناسه نشانی",
  rate: "نرخ",
  invoices: "فاکتورها",
  drafts: "واریزها",
  bankAccountId:"شناسهٔ حساب بانکی",
  idempotencyKey: "شناسه یکتای درخواست",
  maxDeviceGroups: "سقف گروه دستگاه",
  machineHash: "اثر انگشت دستگاه",
  keyId: "شناسه کلید",
  actions: "اقدام‌ها",
  badge: "نشان",
  data: "داده تکمیلی",
  icon: "آیکون",
  image: "تصویر",
  basketId: "شناسه سبد",
  billingAddress: "نشانی صورتحساب",
  billingCity: "شهر صورتحساب",
  billingPostcode: "کد پستی صورتحساب",
  billingState: "استان صورتحساب",
  customerCode: "کد مشتری",
  customerEmail: "ایمیل مشتری",
  customerFirstName: "نام مشتری",
  customerLastName: "نام خانوادگی مشتری",
  customerLookupFields: "اطلاعات جست‌وجوی مشتری",
  customerNationalId: "کد ملی مشتری",
  customerPhone: "تلفن مشتری",
  notes: "یادداشت",
  ids: "شناسه‌ها",
  provider: "درگاه",
  referenceNumber: "شماره مرجع",
  refNum: "شماره مرجع بانک",
  resNum: "شماره درخواست",
  purchaseId: "فاکتور پرداخت‌شده",
  purchaseRef: "مرجع خرید",
  settlementRef: "مرجع تسویه",
  templateKey: "نام الگوی پیامک",
  parameters: "پارامترهای الگو",
  pushPhoneNumber: "موبایل پوش",
  pushUserId: "کاربر پوش",
  closed: "بسته",
  id: "شناسه",
  number: "شماره",
  name: "نام",
  title: "عنوان",
  subject: "موضوع",
  code: "کد",
  firstName: "نام",
  lastName: "نام خانوادگی",
  companyName: "شرکت",
  phone: "شماره همراه",
  phoneNumber: "تلفن",
  email: "ایمیل",
  categoryId: "گروه مشتری",
  nationalId: "کد ملی",
  economicCode: "کد اقتصادی",
  provinceId: "استان",
  cityId: "شهر",
  countryId: "کشور",
  address: "نشانی",
  postalCode: "کد پستی",
  isMain: "اصلی",
  description: "توضیحات",
  birthDate: "تاریخ تولد",
  customerName: "نام مشتری",
  customerId: "شناسه مشتری",
  amount: "مبلغ",
  netPrice: "مبلغ خالص",
  totalAmount: "مبلغ کل",
  price: "قیمت",
  quantity: "تعداد",
  fee: "نرخ",
  totalCount: "تعداد کل",
  status: "وضعیت",
  statusCode: "کد وضعیت",
  createdAtUtc: "زمان ایجاد",
  updatedAtUtc: "زمان تغییر",
  date: "تاریخ",
  orderId: "شناسه سفارش",
  paymentId: "شناسه پرداخت",
  invoiceId: "شناسه فاکتور",
  quotationId: "شناسه پیش‌فاکتور",
  isPaid: "پرداخت شده",
  isClosed: "بسته",
  deliveryMethod: "روش تحویل",
  paymentMethod: "روش پرداخت",
  pageNumber: "صفحه",
  pageSize: "تعداد در صفحه",
  query: "جست‌وجو",
  sortBy: "مرتب‌سازی بر اساس",
  sortDirection: "ترتیب",
  fresh: "دریافت تازه",
  exact: "تطابق دقیق",
  text: "متن پاسخ",
  isInternal: "یادداشت داخلی",
  attachment: "پیوست",
  priority: "اولویت",
  category: "دسته",
  ownerId: "شناسه صاحب تیکت",
  assigneeId: "شناسه مسئول",
  assigneeName: "نام مسئول",
  unassigned: "بدون مسئول",
  ticketId: "شناسه تیکت",
  tenantId: "فروشگاه",
  body: "متن",
  url: "پیوند",
  userId: "شناسه کاربر",
  broadcast: "ارسال همگانی",
  orders: "سفارش‌ها",
  news: "اخبار",
  discounts: "تخفیف‌ها",
  stock: "موجودی",
  scopes: "دسترسی‌ها",
  key: "کلید",
  token: "کلید محرمانه",
  disabled: "غیرفعال",
  kind: "نوع تخفیف",
  value: "مقدار",
  minSubtotal: "حداقل خرید",
  maxDiscount: "سقف تخفیف",
  maxRedemptions: "سقف مصرف",
  perCustomerLimit: "سقف هر مشتری",
  startsAtUtc: "شروع",
  endsAtUtc: "پایان",
  expiresAtUtc: "انقضا",
  itemId: "شناسه تنوع",
  productId: "شناسه محصول",
  itemTitle: "نام کالا",
  saleTypeId: "نوع فروش",
  stockId: "انبار",
  currencyId: "ارز",
  reason: "دلیل",
  features: "امکانات",
  active: "فعال",
  count: "تعداد",
  reward: "پاداش",
  commissionPercent: "درصد کمیسیون",
  referrerId: "شناسه معرف",
  activeSessions: "نشست‌های فعال مالک",
  activeSubscriptions: "اشتراک فعال",
  inactiveSubscriptions: "اشتراک غیرفعال",
  items: "اقلام",
  messages: "گفتگو",
  ticket: "تیکت",
  authorName: "فرستنده",
  displayName: "نام نمایشی",
  color: "رنگ",
  size: "اندازه",
  available: "موجود",
  discount: "تخفیف",
  tax: "مالیات",
  duty: "عوارض",
  addition: "اضافات",
  barcode: "بارکد",
  isActive: "فعال",
  isAvailable: "قابل عرضه",
  action: "عملیات",
  reference: "مرجع",
  licenseId: "شناسه مجوز",
  maxDevices: "سقف دستگاه",
  maxCompanies: "سقف شرکت",
  license: "مجوز",
  payment: "پرداخت",
  enabled: "فعال",
  total: "مجموع",
  actor: "عامل",
  version: "نسخه",
  file: "فایل",
  roleId: "نقش",
};
const names = {
  Notifications: "پیامک",
  Customer: "مشتری",
  RealCustomer: "مشتری حقیقی",
  LegalCustomer: "مشتری حقوقی",
  Address: "نشانی",
  Phone: "تلفن",
  CustomerCategory: "گروه مشتری",
  City: "شهر",
  Province: "استان",
  Country: "کشور",
  Order: "سفارش",
  Invoice: "فاکتور",
  Payment: "پرداخت",
  Receipt: "رسید",
  Basket: "سبد",
  Coupons: "کد تخفیف",
  Item: "قلم کالا",
  Product: "محصول",
  Price: "قیمت",
  SaleType: "نوع فروش",
  Currency: "ارز",
  Stock: "انبار",
  Unit: "واحد",
  tickets: "تیکت",
  licenses: "مجوز",
  referrers: "معرف",
  attributions: "انتساب",
  "referrer-types": "نوع معرف",
  "ticket-events": "رویداد تیکت",
  "license-events": "رویداد مجوز",
  "signing-keys": "کلید امضا",
  integration: "اتصال",
  Push: "پوش",
  sessions: "نشست مالک",
  "popular-wishes": "محبوب‌ترین کالاها",
  Catalog: "کاتالوگ",
};
const verbs = {
  Business: "ارسال",
  Paged: "فهرست",
  search: "فهرست",
  find: "جزئیات",
  reply: "پاسخ یا یادداشت",
  triage: "اولویت و دسته",
  assign: "تخصیص",
  release: "آزادسازی",
  resolve: "حل",
  close: "بستن",
  reopen: "بازگشایی",
  stats: "آمار",
  upload: "بارگذاری پیوست",
  download: "دریافت پیوست",
  summary: "خلاصه",
  activate: "فعال‌سازی",
  suspend: "تعلیق",
  issue: "صدور",
  renew: "تمدید",
  amend: "اصلاح",
  resume: "فعال‌سازی مجدد",
  revoke: "لغو",
  unbind: "آزادسازی دستگاه",
  rotate: "تعویض",
  export: "خروجی",
  record: "ثبت",
  settle: "تسویه",
  cancel: "لغو",
  update: "ویرایش",
  create: "ایجاد",
  Refund: "بازپرداخت",
  Verify: "تأیید",
  Status: "تغییر وضعیت",
  Close: "بستن",
  Unclose: "بازکردن",
  CloseBatch: "بستن گروهی",
  UncloseBatch: "بازکردن گروهی",
  BasedOnOrder: "صدور از سفارش",
  BasedOnQuotation: "صدور از پیش‌فاکتور",
  BasedOnInvoice: "ثبت از فاکتور",
  ByQuotation: "یافتن از پیش‌فاکتور",
  Batch: "ثبت گروهی",
  ByPhone: "جست‌وجو با تلفن",
  Redemptions: "سوابق مصرف",
  Counts: "وضعیت اشتراک",
  Send: "ارسال",
  Preferences: "تنظیمات",
  others: "خروج سایر نشست‌ها",
  audit: "تاریخچه",
  keys: "کلیدها",
  ByCode: "یافتن با کد",
  WithoutImageExcel: "گزارش بدون تصویر",
  ValidateBatch: "اعتبارسنجی گروهی",
  ResolveBatch: "محاسبه گروهی",
  CheckAvailabilityBatch: "بررسی موجودی",
  CheckoutValidate: "اعتبار خرید",
};
export const label = (k, t) =>
  t(words[k] || names[k] || k, k.replace(/([a-z])([A-Z])/g, "$1 $2"));
const actionNames = {
  "/v1/api/Receipt":"ثبت رسید مستقل",
  "/v1/api/Receipt/BasedOnInvoice":"ثبت رسید فاکتور",
  "/v1/api/Order/WalletTopUps":"ثبت سفارش شارژ کیف پول",
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها",
};
export function operations(doc, mod, t, write, owner, anchor) {
  const result = [];
  for (const [path, methods] of Object.entries(doc.paths)) {
    if (
      path === "/admin/api/ticket-assignees" ||
      path.includes("/Me/") ||
      path.startsWith("/my-") ||
      (path.includes("WalletTopUps") && mod!=="order") ||
      path.includes("/Debug/") ||
      path.includes("/Callback/") ||
      path.startsWith("/callback/")
    )
      continue;
    if (mod === "wishlist" && path !== "/admin/api/popular-wishes") continue;
    if (mod === "identity" && !path.startsWith("/admin/api/sessions")) continue;
    if (mod === "catalog" && !path.startsWith("/v1/") && !["products","taxonomy"].includes(anchor)) continue;
    if(mod==="reviews"&&path!=="/checkout/api/moderation"||mod==="ratings"&&path!=="/checkout/api/ratings/pending")continue;
    if (
      mod === "notification" &&
      path !== "/v1/api/Notifications/Business" &&
      !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(path)
    )
      continue;
    if (mod === "integration" && !path.startsWith("/integration/")) continue;
    if (mod === "payment" && ["/v1/api/Payment","/v1/api/Payment/Refund"].includes(path)) continue;
    if (
      mod === "licensing" &&
      (/\/licenses\/(verify|activate)$/.test(path) ||
        (!owner && path.startsWith("/signing-keys/")))
    )
      continue;
    for (const [method, o] of Object.entries(methods)) {
      if (!write && method !== "get") continue;
      const parts = path
        .replace(/^\/(v1\/api\/|admin\/api\/)?/, "")
        .split("/")
        .filter((k) => !k.startsWith("{"));
      const resource = parts[0],
        kind = parts.at(-1),
        v = {
          get: path.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف",
        }[method];
      const title = t(
        actionNames[path] || (verbs[kind]
          ? (["keys", "Preferences"].includes(kind) ? v + " " : "") +
            verbs[kind]
          : parts.length > 1
            ? v + " " + ({media:"رسانه‌های",library:"کتابخانهٔ",content:"محتوای",navigation:"منوهای",themes:"قالب‌های",home:"صفحهٔ اصلی",rollback:"بازگشت به قالب قبلی"}[kind] || kind)
            : v) +
          " " +
          (names[resource] || ({api:"فروشگاه",media:"رسانه"})[resource] || resource),
        method.toUpperCase() + " · " + parts.join(" / "),
      );
      const content = o.requestBody?.content || {};
      let schema = resolve(doc, content["application/json"]?.schema || {});
      // The owner endpoint accepts a paid invoice and code. Tenant fields belong to the partner API.
      if (path === "/attributions/record" && mod === "referral") {
        const { purchaseId, code } = schema.properties
        schema = { type: "object", properties: { purchaseId, code }, required: ["purchaseId", "code"] }
      }
      const params = (o.parameters || []).filter((p) =>
        ["path", "query"].includes(p.in) && !(path==="/tickets/search"&&p.name==="preview"),
      );
      result.push({
        title,
        method,
        path,
        resource,
        params,
        schema,
        binary: !!o.requestBody && !content["application/json"],
        key: method + " " + path,
      });
    }
  }
  return result;
}
export function resolve(doc, s) {
  return s?.$ref ? doc.components.schemas[s.$ref.split("/").pop()] : s;
}
export function clean(obj) {
  if (Array.isArray(obj)) return obj.map(clean);
  if (obj && typeof obj === "object")
    return Object.fromEntries(
      Object.entries(obj)
        .filter(([, v]) => v !== "" && v != null)
        .map(([k, v]) => [k, clean(v)]),
    );
  return obj;
}
export async function send(url, method = "get", body) {
  const file = body instanceof File;
  const r = await fetch(url, {
    method: method.toUpperCase(),
    cache: "no-store",
    redirect: "error",
    headers: {
      "X-Carvanak": "1",
      "Content-Type": file ? "application/octet-stream" : "application/json",
    },
    body: file ? body : body === undefined ? undefined : JSON.stringify(body),
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({}));
    throw Object.assign(
      new Error(err.detail || err.message || err.code || ""),
      { status: r.status },
    );
  }
  if (r.status === 204) return null;
  if (
    r.headers.get("content-disposition") ||
    r.headers.get("content-type")?.includes("spreadsheet")
  ) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(await r.blob());
    a.download = "download";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    return null;
  }
  const raw = await r.text();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}
