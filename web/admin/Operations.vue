<script setup>
import {attached,uploadAttachments} from "./ticketFiles"
import WalletOrder from "./WalletOrder.vue"
import InvoiceEditor from "./InvoiceEditor.vue"
import CommerceDocument from "./CommerceDocument.vue"
import RecordDetails from "./RecordDetails.vue"
import Glyph from "./ui/Glyph.vue"
import TicketInbox from "./TicketInbox.vue"
import SelectBox from "./ui/SelectBox.vue"
import RowAction from "./ui/RowAction.vue"
import CustomerContacts from "./CustomerContacts.vue"
import {ask} from "./ui/confirm"
import { ref, computed, shallowRef, onMounted, onUnmounted } from "vue";
import Overlay from "./ui/Overlay.vue"
import Toast from "./ui/Toast.vue"
import Button from "./ui/Button.vue";
import DropFile from "./ui/DropFile.vue"
import {Notice, Empty, Pagination} from "./ui/parts";
import DataTable from "./ui/DataTable.vue";
import OpField from "./OpField.vue";
import OpValue from "./OpValue.vue";
import Team from "./Team.vue";
import { label, operations, send, clean } from "./operations";
const p = defineProps(["module", "anchor", "title", "home", "t"]);
const t = p.t,
  doc = shallowRef(),
  ops = shallowRef([]),
  selected = ref(""),
  params = ref({}),
  body = ref({}),
  result = shallowRef(),
  detail = shallowRef(),
  busy = ref(false),
  error = ref(""),
  notice = ref(""),
  opened = ref(false),
  file = ref(),
  thread = ref(),
  root = ref();
const grants = document.querySelector("#app").dataset.grants.split(" "),
  owner = grants.includes("owner"),
  write = owner || grants.includes(p.module + ".write");
const op = computed(() => ops.value.find((x) => x.key === selected.value));
const pages=new Set(document.querySelector("#app").dataset.pages?.split(/\s+/))
const wallet=computed(()=>op.value?.path==="/v1/api/Order/WalletTopUps")
const issuing=computed(()=>op.value?.key==="post /v1/api/Invoice"&&pages.has("customers")&&pages.has("inventory"))
const advanced=ref(false),quick=ref(false)
const homeOp=computed(()=>ops.value.find(a=>a.path===p.home&&a.method==="get")||ops.value.find(a=>a.method==="get"))
const additions=computed(()=>ops.value.filter(a=>a.method==="post"&&/\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(a.path)))
const groups=computed(()=>ops.value.filter(a=>a.method==="get"&&(p.module==="referral"?a.path.endsWith("/search"):a.path.endsWith("/Paged")&&
 (p.module==="catalog"?["Item","Unit","Price","Currency","SaleType","Stock"]:p.module==="customer"?["Customer","CustomerCategory","RealCustomer","LegalCustomer","Phone","Address"]:[]).includes(a.resource))))
const grouped=computed(()=>groups.value.includes(op.value))
const contextRow=ref()
const receiptPath="/v1/api/Receipt/BasedOnInvoice"
const standalone=computed(()=>op.value?.path==="/v1/api/Receipt"&&op.value.method==="post")
const receiving=computed(()=>op.value?.path===receiptPath&&contextRow.value?.id)
const receiptTotal=computed(()=>Number(body.value?.discount||0)+(body.value?.drafts||[]).reduce((sum,d)=>sum+Number(d.amount||0),0))
const invalidReceipt=computed(()=>(receiving.value||standalone.value)&&(!body.value.drafts?.length||body.value.drafts.some(d=>!d.number?.trim()||!d.bankAccountId?.trim()||!d.date||!(d.amount>0))||!body.value.date||receiving.value&&receiptTotal.value!==Number(contextRow.value.netPrice)||standalone.value&&!body.value.customerId&&!body.value.phoneNumber))
const rowRoutes={
 "/v1/api/Coupons":{put:"/v1/api/Coupons/{code}"},
 "/referrer-types/search":{put:"/referrer-types/update",post:"/referrer-types/create"},
}
function listAction(method){
 const path=op.value?.path
 if(!path||op.value.method!=="get")return
 const target=rowRoutes[path]?.[method]||(grouped.value&&path.endsWith("/Paged")?path.replace("/Paged",method==="put"?"/{id}":""):null)
 return ops.value.find(a=>a.method===method&&a.path===target)
}
const editAction=computed(()=>listAction("put"))
const insertAction=computed(()=>listAction("post"))
function switchList(key){
 const target=groups.value.find(a=>a.key===key)
 if(!target||busy.value)return
 advanced.value=false
 listState.value=undefined
 choose(target)
 run()
}
function launch(a,row){
 remember()
 const props=Object.values(a.schema.properties||{})
 quick.value=a.method!=="get"&&!a.binary&&a.schema.type!=="array"&&props.length+a.params.length<=5&&!props.some(s=>s.$ref||["object","array"].includes(s.type))
 choose(a,row)
}
const listState=ref()
function remember(){
 if(rows.value&&op.value?.method==="get")listState.value={key:selected.value,params:{...params.value}}
}
async function reloadCustomer(){
 const current=selectedRow.value
 try{
  const fresh=await send("/v1/api/Customer/"+encodeURIComponent(current.id))
  if(selectedRow.value!==current)return
  if(detail.value)detail.value=fresh
  else result.value=fresh
 }catch{error.value=t("تغییر ثبت شد. پرونده را دوباره باز کنید.","Saved. Reopen this record.")}
}
function back(){
 if(busy.value)return
 quick.value=advanced.value=false
 const old=listState.value
 listState.value=undefined
 if(old){
   choose(ops.value.find(a=>a.key===old.key))
   params.value=old.params
   run()
 }else if(homeOp.value){choose(homeOp.value);run()}
}
const jumps = computed(() => {
  const value = selectedRow.value;
  if (!value) return [];
  const order = value.orderId || (p.module === "order" ? value.id : null);
  const invoice = value.invoiceId || (p.module === "invoice" ? value.id : null);
  const customer = value.customerId;
  return [
    [
      "orders",
      "/v1/api/Order/{id}",
      "id",
      order,
      t("سفارش مرتبط", "Linked order"),
    ],
    [
      "customers",
      "/v1/api/Customer/{id}",
      "id",
      customer,
      t("پرونده مشتری", "Customer record"),
    ],
    [
      "invoices",
      "/v1/api/Invoice/{id}",
      "id",
      invoice,
      t("فاکتور مرتبط", "Linked invoice"),
    ],
    [
      "invoices",
      "/v1/api/Invoice/Paged",
      "orderId",
      order,
      t("فاکتورهای سفارش", "Order invoices"),
    ],
    [
      "orders",
      "/v1/api/Order/Paged",
      "customerId",
      p.module === "customer" && op.value?.resource?.endsWith("Customer")
        ? value.id
        : null,
      t("سفارش‌های مشتری", "Customer orders"),
    ],
  ].filter(([a, , , v]) => v && a !== p.anchor && document.getElementById(a));
});
let pending;
function jump([anchor, path, key, value]) {
  const target = document.getElementById(anchor);
  if (!target) return;
  if (location.hash) location.hash = anchor;
  target.dispatchEvent(
    new CustomEvent("record", { detail: { path, key, value } }),
  );
  target.scrollIntoView({ block: "start" });
}
function follow() {
  if (!pending || busy.value) return;
  const { path, key, value } = pending;
  pending = null;
  const a = ops.value.find((x) => x.method === "get" && x.path === path);
  if (!a) return;
  choose(a);
  params.value[key] = value;
  run();
}
function incoming(e) {
  if (busy.value) return;
  pending = e.detail;
  if (root.value.open) follow();
  else root.value.open = true;
}
onMounted(() => root.value.addEventListener("record", incoming));
onUnmounted(() => {
  pending = null;
});
const rows = computed(() => {
  const v = result.value;
  return Array.isArray(v)
    ? v
    : Array.isArray(v?.items) && !v.id && !v.ticket
      ? v.items
      : Array.isArray(v?.keys)
        ? v.keys
        : null;
});
const types=ref({})
const display = computed(
  () => rows.value?.map((row, i) => ({ ...row,
    ...Object.fromEntries(["item","currency","saleType","unit","category","city","province","country","primaryUnit","secondaryUnit"].filter(k=>row[k]?.title||row[k]?.name).map(k=>[k,row[k].title||row[k].name])),
    ...(p.module==="referral"&&row.typeId?{referralType:types.value[row.typeId]||"—"}:{}), _idx: i })) || [],
);
const cols = computed(() => {
  const keys = Array.from(new Set(display.value.flatMap(row=>Object.keys(row)))).filter(
    (k) =>
      k !== "_idx" &&
      !(["referral","customer","discount","invoice","order","payment","catalog","licensing"].includes(p.module)&&(/Id$/.test(k)||k==="id")) &&
      !(p.module==="payment" && ["callbackUrl","returnUrl"].includes(k)) &&
      display.value.some((r) => r[k] != null && typeof r[k] !== "object"),
  );
  const first = [
    "serialNumber","customerName","displayName","referralType","item","unit","saleType","currency",
    "number",
    "subject",
    "title",
    "name",
    "firstName",
    "lastName",
    "companyName",
    "code",
    "amount",
    "netPrice",
    "status",
    "count",
    "active",
    "value",
    "isPaid",
    "isClosed",
    "phoneNumber",
    "createdAtUtc",
    "id",
  ];
  return [...new Set(first.concat(keys))]
    .filter((k) => keys.includes(k))

    .map((key) => ({
      key,
      label: label(key, t),
      width: 150,
      type: typeof display.value.find(r=>r[key]!=null)?.[key] === "number" ? "number" : "text",
      format: (v) =>
        v==null||v===""?"—":
        p.module==="licensing"&&key==="status"?t(({Active:"فعال",Suspended:"معلق",Revoked:"باطل‌شده",Expired:"منقضی"})[v]||v,v):
        p.module==="payment"&&key==="provider"?({1:t("سپ","SEP"),2:t("ایران تراکنش","Iran Tarakonesh")}[v]||v):
        p.module==="payment"&&key==="status"?([null,t("ایجادشده","Created"),t("در انتظار","Pending"),t("موفق","Succeeded"),t("ناموفق","Failed"),t("لغوشده","Cancelled"),t("منقضی","Expired")][v]||v):
        key==="customerType"&&[1,2].includes(Number(v))?(Number(v)===1?t("حقیقی","Individual"):t("حقوقی","Company")):typeof v === "boolean" ? (v ? t("بله", "Yes") : t("خیر", "No")) :
        /At(Utc)?$/.test(key)&&typeof v==="string"&&Number.isFinite(Date.parse(v))?new Date(v).toLocaleString(t("fa-IR","en"),{dateStyle:"short",timeStyle:"short"}):
        p.module==="referral"&&key==="status"&&["settled","accrued","cancelled"].includes(v)?t(({settled:"تسویه‌شده",accrued:"در انتظار تسویه",cancelled:"لغوشده"})[v],v):p.module==="referral"&&key==="status"&&[1,2].includes(v)?(v===1?t("فعال","Active"):t("معلق","Suspended")):v,
    }));
});
const base = computed(() => doc.value?.servers?.[0]?.url || "");
const links = computed(() =>
  ops.value.filter(
    (a) =>
      (a.path===receiptPath && op.value?.resource==="Invoice" && op.value.method==="get" && selectedRow.value?.id && !selectedRow.value.isPaid && selectedRow.value.netPrice>0) ||
      a.resource === op.value?.resource &&
      a !== op.value &&
      (a.path.includes("{") ||
        a.params.some((k) => k.name === "id") ||
        a.schema.properties?.id ||
        a.schema.properties?.paymentId) &&
      !(p.module==="order" && a.path.endsWith(selectedRow.value?.closed?"/Close":"/Unclose")) &&
      !(p.module==="licensing" && selectedRow.value?.status==="Revoked" && a.method!=="get") &&
      !(p.module==="licensing" && (a.path.endsWith("/resume")&&selectedRow.value?.status!=="Suspended" || a.path.endsWith("/suspend")&&selectedRow.value?.status!=="Active")) &&
      !(a.path.startsWith("/attributions/") && selectedRow.value?.status!=="accrued") &&
      !a.path.endsWith("/upload") &&
      !a.path.endsWith("/download"),
  ),
);
const filtering=ref(false),draftFilters=ref({})
const filterFields=computed(()=>op.value?.method==="get"?op.value.params.filter(k=>k.in==="query"&&!["pageSize","pageNumber","purpose"].includes(k.name)):[])
const applied=computed(()=>filterFields.value.filter(k=>params.value[k.name]!=null&&params.value[k.name]!==""))
function applyFilters(reset=false){
 const next={...params.value}
 for(const {name} of filterFields.value)next[name]=reset?undefined:draftFilters.value[name]
 if(paged.value)next.pageNumber=1
 params.value=next
 filtering.value=false
 run()
}
const page = computed(() => Number(params.value.pageNumber) || 1);
const paged = computed(() =>
  op.value?.params.some((k) => k.name === "pageNumber"),
);
const next = computed(
  () =>
    result.value?.hasNext ??
    (result.value?.totalCount != null
      ? page.value * (result.value.pageSize || params.value.pageSize || 20) <
        result.value.totalCount
      : rows.value?.length >= (params.value.pageSize || 20)),
);
function choose(a, row) {
  if (!a) return;
  contextRow.value=row
  selected.value = a.key;
  params.value = p.module==="payment"&&a===homeOp.value?{purpose:""}:{};
  body.value = a.schema.type === "array" ? [] : {};
  result.value = detail.value = thread.value = file.value = undefined;
  error.value = notice.value = "";
  for (const k of a.params) {
    const v =
      row?.[k.name] ??
      { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: p.module==="catalog"?true:undefined }[k.name];
    if (v != null) params.value[k.name] = v;
  }
  if(standalone.value){
    const now=new Date()
    const date=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
    body.value={date,idempotencyKey:crypto.randomUUID(),drafts:[{date}]}
  }
  if (a.schema.properties?.tenantId) body.value.tenantId = "local";
  if (row) {
    if ((a.method === "put" && !a.path.endsWith("/Status")) || a.path==="/licenses/amend")
      for (const k in a.schema.properties)
        if (row[k] != null) body.value[k] = JSON.parse(JSON.stringify(row[k]));
    if(a.method==="put")for(const key of ["city","category","country","province","primaryUnit","secondaryUnit","currency","saleType","item","unit","customer"]){
      if(a.schema.properties?.[key+"Id"]&&row[key]?.id)body.value[key+"Id"]=row[key].id
    }
    if (a.schema.properties?.id) body.value.id = row.id;
    if(a.path===receiptPath){
      const now=new Date()
      const date=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
      body.value={invoiceId:row.id,date,discount:0,drafts:[{date,amount:row.netPrice}]}
    }
    if (a.schema.properties?.paymentId) body.value.paymentId = row.id;
    if (a.path === "/tickets/reply") thread.value = row.id;
    if (
      a.method === "get" &&
      a.params.every((k) => !k.required || params.value[k.name])
    )
      run();
    root.value.scrollIntoView({ block: "start" });
  }
}
async function toggle(e) {
  opened.value = e.target.open;
  if (!opened.value) {
    listState.value=undefined
    quick.value=advanced.value=false
    detail.value = result.value = undefined;
    file.value = null;
    params.value = {};
    body.value = {};
    return;
  }
  if (busy.value) return;
  if (!doc.value) {
    try {
      doc.value = await send("/admin/docs/" + p.module + "/openapi.json");
      ops.value = operations(doc.value, p.module, t, write, owner,p.anchor);
    } catch {
      error.value = t(
        "بارگیری بخش ناموفق بود. دوباره باز کنید.",
        "Reopen to retry.",
      );
      return;
    }
  }
  if (pending) {
    follow();
    return;
  }
  const first =
    ops.value.find((a) => a.path === p.home && a.method === "get") ||
    ops.value.find((a) => a.method === "get");
  choose(first);
  if (first) await run();
}
function url(a) {
  let path = a.path;
  const q = new URLSearchParams();
  for (const k of a.params) {
    const v = params.value[k.name];
    if (k.in === "path") {
      if (!v || [".", ".."].includes(v) || /[/?#\\]/.test(v))
        throw Error(t("شناسه را بررسی کنید.", "Check the identifier."));
      path = path.replace("{" + k.name + "}", encodeURIComponent(v));
    } else if (v != null && v !== "") q.set(k.name, v);
  }
  if(a.path==="/tickets/search")q.set("preview","1")
  return base.value + path + (q.size ? "?" + q : "");
}
async function run() {
  if (busy.value) return;
  const a = op.value;
  if(invalidReceipt.value)return
  if(a.binary && !file.value){error.value=t("فایل را انتخاب کنید.","Choose a file.");return}
  if (
    a.method !== "get" &&
    !await ask(
      [
        a.title,
        wallet.value?body.value.phoneNumber:contextRow.value?.serialNumber || contextRow.value?.number || contextRow.value?.code || params.value.id ||
          body.value.id ||
          body.value.paymentId ||
          body.value.code,
        a.path==="/licenses/renew"&&!body.value.expiresAtUtc?t("با تاریخ خالی مجوز بدون انقضا خواهد بود.","An empty date removes expiry."):"",
        a.path.startsWith("/attributions/")&&contextRow.value?t("کمیسیون","Commission")+" "+Number(contextRow.value.commission).toLocaleString(t("fa","en"))+" "+(body.value.settlementRef||""):"",
        standalone.value?receiptTotal.value.toLocaleString(t("fa","en")):"",
        receiving.value?t("با ثبت رسید، فاکتور تسویه می‌شود.","This receipt settles the invoice."):"",
        body.value.broadcast ? t("ارسال به همه", "Broadcast to everyone") : "",
        t("تغییر ثبت شود؟", "Apply this change?"),
      ]
        .filter(Boolean)
        .join(" · "), a.method==="delete"
    )
  )
    return;
  busy.value = true;
  error.value = notice.value = "";
  result.value = detail.value = undefined;
  try {
    let data = clean(body.value);
    if (a.binary) data = file.value;
    if(a.path==="/tickets/reply"&&file.value?.length)data.attachments=await uploadAttachments(base.value,data.id,file.value)
    const out = await send(
      url(a),
      a.method,
      a.method === "get" ? undefined : data,
    );
    if (!opened.value) return;
    result.value = out;
    if(p.module==="referral"&&a.path==="/referrers/search"){
      send(base.value+"/referrer-types/search?pageNumber=1&pageSize=100").then(v=>{
       types.value=Object.fromEntries((v?.items||[]).map(x=>[x.id,x.name]))
      }).catch(()=>{})
    }
    if (a.method !== "get") {
      quick.value=false
      notice.value = t("عملیات انجام شد.", "Saved.");
      if (listState.value&&ops.value.some(g=>g.key===listState.value.key&&(groups.value.includes(g)||rowRoutes[g.path])&&g.resource===a.resource)&&["put","post"].includes(a.method)){
        const old=listState.value
        listState.value=undefined
        advanced.value=false
        choose(ops.value.find(g=>g.key===old.key))
        params.value=old.params
        result.value=await send(url(op.value))
        notice.value=t("تغییر ثبت شد.","Saved.")
      }else if(standalone.value){
        choose(homeOp.value)
        try{result.value=await send(url(homeOp.value));notice.value=t("رسید مستقل ثبت شد.","Standalone receipt saved.")}
        catch{error.value=t("رسید ثبت شد. فهرست را دوباره باز کنید.","Receipt saved. Reopen the list.")}
      }else if(receiving.value){
        const id=contextRow.value.id
        const view=ops.value.find(x=>x.method==="get"&&x.path==="/v1/api/Invoice/{id}")
        if(view){
          choose(view)
          params.value.id=id
          try{result.value=await send(url(view));notice.value=t("رسید ثبت شد.","Receipt recorded.")}
          catch{error.value=t("رسید ثبت شد. فاکتور را دوباره باز کنید.","Receipt saved. Reopen the invoice.")}
        }
      }else if(contextRow.value?.id && (p.module==="order"&&a.path.startsWith("/v1/api/Order/{id}")&&a.method!=="delete" || p.module==="licensing"&&a.path.startsWith("/licenses/"))){
        const id=contextRow.value.id
        const view=ops.value.find(x=>x.method==="get"&&x.path===(p.module==="order"?"/v1/api/Order/{id}":"/licenses/find"))
        if(view){
          choose(view)
          params.value.id=id
          try{result.value=await send(url(view));notice.value=t("تغییر ثبت شد.","Saved.")}
          catch{error.value=t("تغییر ثبت شد. فهرست را دوباره باز کنید.","Saved. Reopen the list.")}
        }
      }else if ((["/v1/api/Invoice","/v1/api/Invoice/BasedOnQuotation","/v1/api/Invoice/BasedOnOrder"].includes(a.path)||wallet.value) && out?.id){
        const view=ops.value.find(x=>x.method==="get"&&x.path===(wallet.value?"/v1/api/Order/{id}":"/v1/api/Invoice/{id}"))
        if(view){
          choose(view)
          params.value.id=out.id
          try{result.value=await send(url(view))}
          catch{error.value=t("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.","Document saved. Open the list to retry viewing it.")}
        }
      } else if (a.path === "/tickets/reply") {
        choose(ops.value.find((x) => x.path === "/tickets/find"));
        params.value.id = data.id;
        result.value = await send(url(op.value));
      } else if (!out) {
        choose(
          ops.value.find((x) => x.path === p.home && x.method === "get") ||
            ops.value.find((x) => x.method === "get"),
        );
        result.value = await send(url(op.value));
        notice.value = t("تغییر ثبت شد.", "Saved.");
      }
    }
  } catch (e) {
    error.value =
      {
        401: t("دوباره وارد شوید.", "Please sign in again."),
        403: t("اجازه این عملیات را ندارید.", "Access denied."),
        404: t("موردی پیدا نشد.", "Not found."),
        409: t("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate."),
      }[e.status] ||
      e.message ||
      t("درخواست انجام نشد.", "Request failed.");
  } finally {
    busy.value = false;
  }
}
function move(n) {
  params.value.pageNumber = page.value + n;
  run();
}
function openRow(row) {
  remember()
  detail.value = rows.value[row._idx];
  const a = links.value.find(
    (a) =>
      a.method === "get" &&
      (a.path.endsWith("/{id}") || a.path.endsWith("/find")),
  );
  if (a && detail.value.id) choose(a, detail.value);
}
const returning=computed(()=>op.value && ((op.value!==homeOp.value&&!grouped.value)||!!detail.value))
const selectedRow = computed(
  () =>
    detail.value ||
    result.value?.ticket ||
    (result.value?.id || result.value?.code ? result.value : null),
);
</script>
<template>
  <details ref="root" class="op" :id="anchor" @toggle.self="toggle">
    <summary>{{ title }} <small v-if="!write">{{t("فقط خواندن","Read only")}}</small>
      <Button v-if="returning" class="return-list" :icon-label="t('بازگشت به فهرست','Back to list')" :disabled="busy" @click.stop.prevent="back"><Glyph name="chevron-left"/></Button>
    </summary>
    <template v-if="opened">
      <Team v-if="module === 'identity'" :t="t" />
      <Toast :message="error" tone="danger" @dismiss="error=''"/>
      <Toast :message="notice" tone="success" :duration="5000" @dismiss="notice=''"/>
      <div v-if="module==='identity'&&op===homeOp&&!advanced" class="session-bar">
          <span>{{t("نشست‌های فعال مالک","Active owner sessions")}} · {{result?.activeSessions??"–"}}</span>
          <button v-if="write&&result?.activeSessions>1" @click="launch(ops.find(a=>a.path==='/admin/api/sessions/others'))"><Glyph name="log-out"/>{{t("خروج سایر نشست‌ها","End other sessions")}}</button>
        </div>
        <template v-if="op">
        <div class="list-tools">
        <div v-if="module==='payment'&&op===homeOp&&!detail" class="resource-bar">
          <SelectBox><select v-model="params.purpose" :disabled="busy" :aria-label="t('نوع پرداخت','Payment purpose')" @change="move(1-page)">
           <option value="">{{t('همهٔ پرداخت‌ها','All payments')}}</option><option value="wallet">{{t('شارژ کیف پول','Wallet top-ups')}}</option><option value="checkout">{{t('خرید','Checkout')}}</option>
          </select></SelectBox>
        </div>
        <div v-if="grouped&&!detail" class="resource-bar">
          <SelectBox><select class="resource-list" :value="selected" :disabled="busy" :aria-label="t('نوع فهرست','List type')" @change="switchList($event.target.value)">
           <option v-for="group in groups" :key="group.key" :value="group.key">{{group.title}}</option>
          </select></SelectBox>
          <Button v-if="insertAction&&!additions.includes(insertAction)" class="add-action" :disabled="busy" @click="launch(insertAction)"><Glyph name="plus"/>{{insertAction.title}}</Button>
        </div>
        <div class="op-actions">
          <template v-if="!returning">
            <Button class="add-action" v-for="a in (grouped&&op!==homeOp?additions.filter(x=>x===insertAction):additions)" :key="a.key" :disabled="busy" @click="launch(a)"><Glyph name="plus" :size="16"/>{{a.title}}</Button>
            <button type="button" class="link advanced" :aria-expanded="advanced" @click="advanced=!advanced">{{t("عملیات پیشرفته","Advanced actions")}}</button>
          </template>
        </div>
        <button class="server-filter" v-if="!returning&&!advanced&&filterFields.length" :disabled="busy" @click="draftFilters={...params};filtering=true"><Glyph name="funnel"/>{{t("فیلتر","Filter")}} {{applied.length||""}}</button>
        </div>
        <Overlay v-if="filtering" v-model="filtering" drawer :title="t('فیلتر همهٔ صفحات','Filter all pages')">
         <form class="server-query" @submit.prevent="applyFilters()">
          <OpField v-for="k in filterFields" :key="k.name" :schema="k.schema" :doc="doc" :field="k.name" v-model="draftFilters[k.name]" :path="op.path" :t="t"/>
          <div class="op-actions"><Button type="submit">{{t("اعمال فیلتر","Apply")}}</Button><button type="button" class="link" @click="applyFilters(true)">{{t("پاک کردن","Clear")}}</button></div>
         </form>
        </Overlay>
        <component :is="quick?Overlay:'div'" v-bind="quick?{modelValue:true,title:op.title}:{}" @update:model-value="v=>{if(!v)back()}">
        <Notice v-if="quick && error" tone="danger">{{error}}</Notice>
        <form v-show="advanced || module!=='identity' && (op.method!=='get' || !selectedRow) && ((op!==homeOp&&!grouped) || (!rows && !busy))" class="action-form" :data-method="op.method" @submit.prevent="run">
          <div class="action-heading">
          <strong>{{op.title}} <bdi v-if="contextRow">{{contextRow.serialNumber||contextRow.number||contextRow.code||contextRow.title||contextRow.name}}</bdi></strong>
          <span>{{op.method==="get"?t("مشاهده","Read"):op.method==="delete"?t("حذف","Delete"):op.method==="post"?t("ثبت یا اجرا","Submit"):t("ویرایش","Edit")}}</span>
          </div>
          <label v-show="advanced || (!quick && !rows && op===homeOp)"
            >{{ t("عملیات", "Action")
            }}<SelectBox><select
              :value="selected"
              :disabled="busy"
              @change="choose(ops.find((a) => a.key === $event.target.value))"
            >
              <option v-for="a in ops" :key="a.key" :value="a.key">
                {{ a.title }}
              </option>
            </select></SelectBox></label
          >
          <fieldset :key="selected" :disabled="busy" class="op-fields">
            <OpField
              v-for="k in op.params.filter(k=>!(contextRow&&k.in==='path')&&(!paged || !['pageNumber','pageSize'].includes(k.name)))"
              :key="k.name"
              :schema="k.schema"
              :doc="doc"
              :field="k.name"
              v-model="params[k.name]"
              :required="k.required"
              :path="op.path"
              :t="t"
            />
            <p v-if="standalone" class="wide">{{t("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف","Enter a customer or mobile. Payments plus discount")}} · {{receiptTotal.toLocaleString(t("fa","en"))}}</p>
            <p v-if="receiving" class="wide" role="status">
              {{t("مبلغ فاکتور","Invoice total")}} {{Number(contextRow.netPrice).toLocaleString(t("fa","en"))}} ·
              {{t("جمع واریزها و تخفیف","Payments plus discount")}} {{receiptTotal.toLocaleString(t("fa","en"))}}
              <span v-if="invalidReceipt">{{t("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.","Complete the deposits and match the invoice total.")}}</span>
            </p>
            <WalletOrder v-if="wallet" v-model="body" :t="t"/>
            <InvoiceEditor v-if="issuing" v-model="body" :t="t"/>
            <OpField
              v-for="(s, k) in (issuing||wallet)?{}:receiving?Object.fromEntries(Object.entries(op.schema.properties).filter(([k])=>['drafts','date','description','discount'].includes(k))):op.schema.properties" v-show="!(standalone&&['idempotencyKey','invoiceId'].includes(k)) && !(contextRow&&k==='id'&&['licensing','referral'].includes(module)) && !(listState&&op.method==='put'&&((module==='referral'&&k==='id')||(module==='discount'&&k==='code'))) && (op.path!=='/tickets/reply'||!['attachment','attachments'].includes(k))"
              :key="'b' + k"
              :schema="s"
              :doc="doc"
              :field="k"
              :customer="op.schema.properties.customerId?(body.customerId||''):undefined"
              v-model="body[k]"
              :required="op.schema.required?.includes(k)"
              :path="op.path"
              :t="t"
            />
            <OpField
              v-if="op.schema.type === 'array'"
              :schema="op.schema"
              :doc="doc"
              field="items"
              v-model="body"
              :path="op.path"
              :t="t"
            />
            <DropFile v-if="op.binary || op.path === '/tickets/reply'" v-model="file" :max="op.path==='/tickets/reply'?5:1" :limit="op.path==='/tickets/reply'?8388608:undefined" :label="t('پیوست خصوصی','Private attachment')" :disabled="busy" />
          </fieldset>
          <small v-if="op.method !== 'get'">{{
            t(
              "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
              "Amounts in IRR. Review before submitting.",
            )
          }}</small>
          <Button :disabled="invalidReceipt|| (wallet?!body.userId:issuing && (!body.items?.length||body.items.some(l=>l.netPrice<0||!l.itemId)||!Number.isSafeInteger(Math.trunc(body.netPrice))))" class="execute" type="submit" :tone="op.method==='delete'?'danger':'primary'" :busy="busy">
            {{ busy ? t("در حال اجرا…", "Working…") : op.title }}
          </Button>
        </form>
        </component>
        <TicketInbox v-if="module==='ticketing' && op===homeOp && rows && !advanced" :initial="result" :base="base" :t="t" :write="write" />
        <template v-else-if="rows && !detail">
          <small v-if="paged && rows.length">{{ t('جست‌وجو و مرتب‌سازی در صفحهٔ فعلی', 'Search and sort this page.') }}</small>
          <DataTable
            v-if="cols.length"
            :key="selected + page"
            :title="title"
            :columns="cols"
            :rows="display"
            row-key="_idx"
            @open="openRow"
            :views="['table', 'cards']"
            :features="{ actions:true, filters:!paged, hide:true, density:true, reorder:true, pin:true, persist:true, pagination:!paged, size:!paged }"
            :storage-key="anchor+'-'+selected"
            :locale="t('fa', 'en')"
          >
            <template #actions="{ row }">
              <RowAction v-if="editAction" icon="pencil" :label="t('ویرایش','Edit')" :disabled="busy" @click="launch(editAction,rows[row._idx])"/>
              <RowAction icon="eye" :label="t('جزئیات','Details')" :disabled="busy" @click="openRow(row)"/></template
            >
          </DataTable>
          <OpValue v-else-if="rows.length" :value="rows" :t="t" />
          <Empty v-else :title="t('هنوز رکوردی وجود ندارد.', 'No records yet.')"/>
          <div v-if="paged" class="dt server-footer">
            <div class="dt-foot">
              <label v-if="op.params.some(k=>k.name==='pageSize')" class="page-size">{{t('ردیف','Rows')}}
                <SelectBox><select v-model.number="params.pageSize" :disabled="busy" @change="move(1-page)">
                  <option v-for="n in [10,20,50,100]" :key="n" :value="n">{{n.toLocaleString(t('fa','en'))}}</option>
                </select></SelectBox>
              </label>
              <span aria-live="polite">{{t('صفحهٔ ','Page ')}}{{page.toLocaleString(t('fa','en'))}}</span>
              <Pagination v-if="page>1 || next" :model-value="page" :locale="t('fa','en')"
                :total="Math.max(page+Number(!!next), Math.ceil((result?.totalCount||0)/(params.pageSize||20)))"
                @update:model-value="!busy && move($event-page)" />
            </div>
          </div>
        </template>
        <div class="op-actions" v-if="jumps.length">
          <button v-for="j in jumps" class="link" @click="jump(j)">
            {{ j[4] }}
          </button>
        </div>
        <p v-if="result?.token || result?.activationKey" role="status">
          {{
            t(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely.",
            )
          }}
        </p>
        <CustomerContacts v-if="module==='customer' && selectedRow?.id && op.resource?.endsWith('Customer') && op.method==='get'" :key="selectedRow.id" :customer="selectedRow" :write="write" :t="t" @reload="reloadCustomer"/>
        <CommerceDocument v-if="selectedRow&&op.method==='get'&&(['order','invoice'].includes(module)&&Array.isArray(selectedRow.items)||module==='payment'&&selectedRow.amount!=null)" :record="selectedRow" :module="module" :t="t"/>
        <RecordDetails v-else-if="selectedRow&&['customer','referral','discount'].includes(module)" :record="selectedRow" :types="types" :module="module" :t="t"/>
        <OpValue
          v-else-if="(module!=='identity'||advanced)&& (detail != null || (!rows && result != null))"
          :value="detail ?? result"
          :t="t"
        />
        <template v-if="result?.ticket"
          ><template v-for="msg in result.messages"
            ><a
              v-for="(key,i) in attached(msg)" :key="key"
              :href="
                base +
                '/tickets/download?id=' +
                encodeURIComponent(result.ticket.id) +
                '&file=' +
                encodeURIComponent(key.slice(6))
              "
              download
              >{{ t("دریافت پیوست", "Download attachment") }} ·
              {{ msg.authorName }} · {{ i+1 }}</a
            ></template
          ></template
        >
        <p v-if="module==='payment' && selectedRow?.status===3 && write" role="note">{{t("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.","Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")}}</p>
        <div class="op-actions" v-if="selectedRow">
          <button
            v-for="a in links" :data-action="a.key"
            :key="a.key"
            :disabled="busy"
            @click="launch(a, selectedRow)"
          >
            {{ a.title }}
          </button>
        </div>
      </template>
    </template>
  </details>
</template>
