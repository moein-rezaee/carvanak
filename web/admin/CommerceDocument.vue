<script setup>
import {computed,ref,watch} from "vue"
import {send} from "./operations"
const p=defineProps(["record","module","t"])
const locale=p.t("fa-IR","en")
const format=new Intl.NumberFormat(locale,{maximumFractionDigits:12})
const num=n=>n==null?"—":format.format(n)
const date=d=>d&&!isNaN(Date.parse(d))?new Date(d).toLocaleDateString(locale):"—"
const access=new Set(document.querySelector("#app").dataset.pages.split(/\s+/))
const customer=ref(),currency=ref(),loading=ref(false),items=ref({})
const payment=computed(()=>p.module==="payment")
const invoice=computed(()=>p.module==="invoice")
const title=computed(()=>payment.value?p.t("گزارش پرداخت","Payment report"):invoice.value?p.t("فاکتور فروش","Invoice"):p.t("سفارش","Order"))
const address=computed(()=>customer.value?.addresses?.find(a=>a.id===p.record.addressId))
const buyer=computed(()=>[customer.value?.companyName,customer.value?.firstName,customer.value?.lastName].filter(Boolean).join(" "))
const fields=[["quantity","تعداد","Qty"],["fee","فی","Unit price"],["price","مبلغ","Gross"],["discount","تخفیف","Discount"],["tax","مالیات","Tax"],["duty","عوارض","Duty"],["addition","اضافات","Extra"],["netPrice","خالص","Net"]]
const columns=computed(()=>fields.filter(([k])=>!["tax","addition","duty","discount"].includes(k)||p.record.items?.some(x=>Number(x[k]))))
const totals=computed(()=>fields.slice(2).filter(([k])=>p.record[k]!=null&&(k==="price"||k==="netPrice"||Number(p.record[k]))))
const status=computed(()=>payment.value?["",p.t("ایجادشده","Created"),p.t("در انتظار","Pending"),p.t("موفق","Succeeded"),p.t("ناموفق","Failed"),p.t("لغوشده","Cancelled"),p.t("منقضی","Expired")][p.record.status]:invoice.value?(p.record.isPaid?p.t("پرداخت شده","Paid"):p.t("پرداخت نشده","Unpaid")):(p.record.closed?p.t("بسته","Closed"):p.t("باز","Open")))
watch(()=>p.record,async(r,_,cleanup)=>{
 let stale=false
 cleanup(()=>stale=true)
 loading.value=true
 customer.value=currency.value=null;items.value={}
 const lookup=(page,type,id)=>id&&access.has(page)?send("/v1/api/"+type+"/"+encodeURIComponent(id)).catch(()=>null):null
 const [c,m]=await Promise.all([lookup("customers","Customer",r.customerId),lookup("inventory","Currency",r.currencyId)])
 if(stale)return
 customer.value=c;currency.value=m
 const ids=[...new Set((r.items||[]).filter(l=>!l.itemTitle&&l.itemId).map(l=>l.itemId))]
 while(ids.length&&!stale){
  await Promise.all(ids.splice(0,4).map(async id=>{
   const value=await lookup("inventory","Item",id)
   if(!stale)items.value[id]=value
  }))
 }
 if(!stale)loading.value=false
},{immediate:true})
function code(line){
 const value=line.productCode||items.value[line.itemId]?.code
 return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value)?"":value
}
function print(){window.print()}
</script>
<template>
<div class="commerce-doc">
 <div class="paper-title"><strong>{{ title }} <bdi v-if="record.number!=null">#{{num(record.number)}}</bdi></strong>
 <span>{{date(record.date||record.createdAt)}}</span><b>{{status}}</b>
 <button type="button" :disabled="loading" @click="print">{{t("چاپ / ذخیره PDF","Print / Save PDF")}}</button></div>
 <template v-if="payment">
  <p>{{t("درگاه","Provider")}} · {{record.provider===1?t("سپ","SEP"):record.provider===2?t("ایران تراکنش","Iran Tarakonesh"):"—"}}</p>
  <p>{{t("کد پیگیری","Tracking")}} · <bdi>{{record.providerTrackingCode||"—"}}</bdi></p>
  <strong>{{t("مبلغ (ریال)","Amount (IRR)")}} · {{num(record.amount)}}</strong>
  <p v-if="record.lastOrchestrationError" role="alert">{{record.lastOrchestrationError}}</p>
 </template>
 <template v-else>
  <div class="paper-meta"><p>{{t("خریدار","Buyer")}} · {{buyer||"—"}} <bdi>{{customer?.phone}}</bdi></p>
  <p v-if="address">{{address.city?.name}} {{address.address}} <bdi>{{address.postalCode}}</bdi></p>
  <p>{{t("واحد پول","Currency")}} · {{currency?.title||(record.currencyId?"—":t("ریال","IRR"))}} <span v-if="record.rate!=null"> · {{t("نرخ","Rate")}} {{num(record.rate)}}</span></p>
  </div>
  <table><thead><tr><th>{{t("شرح کالا","Item")}}</th><th v-for="[k,fa,en] in columns" :key="k">{{t(fa,en)}}</th></tr></thead>
  <tbody><tr v-for="(line,index) in record.items" :key="index">
   <th scope="row">{{num(index+1)}} · {{line.itemTitle||items[line.itemId]?.title||t("بدون عنوان","Untitled")}}
   <small v-if="code(line)">{{code(line)}}</small>
   <small v-if="line.secondaryQuantity!=null">{{t("تعداد دوم","Secondary quantity")}} {{num(line.secondaryQuantity)}}</small></th>
   <td v-for="[k,fa,en] in columns" :key="k" :data-label="t(fa,en)">{{num(line[k])}}</td>
  </tr></tbody></table>
  <p v-if="!record.items?.length">{{t("قلمی در سند ثبت نشده است.","No lines recorded.")}}</p>
  <div class="paper-foot"><div class="paper-note">
   <strong>{{t("تعداد اقلام","Lines")}} · {{num(record.items?.length||0)}}</strong>
   <p v-if="record.description">{{record.description}}</p>
   <p v-if="record.notes && record.notes!==record.description">{{record.notes}}</p>
  </div><dl><div v-for="[k,fa,en] in totals" :key="k"><dt>{{t(fa,en)}}</dt><dd>{{num(record[k])}}</dd></div></dl>
  </div><div class="paper-sign">{{t("امضای فروشنده","Seller signature")}} <span>{{t("امضای خریدار","Buyer signature")}}</span></div>
 </template>
</div>
</template>
