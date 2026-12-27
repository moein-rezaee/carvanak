<script setup>
import {onUnmounted,ref,watch} from "vue"
import {Pagination} from "./ui/parts"
import ComboBox from "./ui/ComboBox.vue"
import {send} from "./operations"
const p=defineProps(["field","kind","label","required","t"])
const model=defineModel()
const customer=["Customer","RealCustomer","LegalCustomer"].includes(p.kind),base="/v1/api/"+p.kind
const referral=p.kind.startsWith("referrer")
const rows=ref([]),failed=ref(false),loading=ref(false)
const current=ref(1),total=ref(1),query=ref("")
let timer,seq=0
function option(row){
 if(["Address","Phone","Price"].includes(p.kind)){
  const fields=p.kind==="Address"?[row.title,row.city?.name,row.address]:p.kind==="Phone"?[row.title,row.number]:[row.item?.title,row.item?.code,row.saleType?.title,row.fee,row.currency?.title]
  return {value:row.id,label:fields.filter(x=>x!=null&&x!=="").join(" · ")||p.t("بدون عنوان","Untitled")}
 }
 if(["Payment","Order","Invoice"].includes(p.kind)){
  const stamp=new Date(row.date||row.createdAt)
  const date=Number.isNaN(stamp.valueOf())?"":stamp.toLocaleDateString(p.t("fa-IR","en"))
  const amount=Number(row.amount??row.netPrice??row.totalAmount)
  const ref=row.number||row.providerTrackingCode||row.providerPaymentId||String(row.id).slice(-8)
  return {value:row.id,label:[ref,row.provider,date,Number.isFinite(amount)?amount.toLocaleString(p.t("fa","en")):""].filter(Boolean).join(" · ")}
 }
 const name=referral?row.displayName||row.name:customer?[row.firstName,row.lastName,row.companyName].filter(Boolean).join(" "):row.title||row.name
 return {value:row.id,label:[name,row.code,customer&&(row.phoneNumber||row.phone)].filter(Boolean).join(" · ")||p.t("بدون عنوان","Untitled"),keywords:row.barcode||""}
}
function search(term="",page=1){
 query.value=term
 term=term.trim().replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)&15)
 clearTimeout(timer)
 const n=++seq,id=model.value
 timer=setTimeout(async()=>{
  loading.value=true
  try{
   const keys=!term||(!customer&&p.kind!=="Item")?[""]:customer?(/^\d/.test(term)?["phone","code"]:p.kind==="RealCustomer"?["firstName","lastName"]:p.kind==="LegalCustomer"?["companyName","title"]:["firstName","lastName","companyName"]):["title","code","barcode"]
   const pages=await Promise.all(keys.map(k=>send(base+(referral?"/search":"/Paged")+"?pageSize=100"+(p.kind==="Item"?"&includeInactive=true":"")+"&pageNumber="+page+(k?"&"+k+"="+encodeURIComponent(term):""))))
   const map=new Map(pages.flatMap(page=>page.items||[]).map(row=>[row.id,option(row)]))
   const resultPages=Math.max(1,...pages.map(v=>Math.ceil(v.totalCount/(v.pageSize||100))||1))
   if(id&&!map.has(id)){
    const selected=rows.value.find(o=>o.value===id)
    map.set(id,selected||(referral?{value:id,label:p.t("انتخاب قبلی","Previous selection")}:option(await send(base+"/"+encodeURIComponent(id)))))
   }
   if(n===seq){current.value=page;total.value=resultPages;rows.value=[...map.values()];failed.value=false}
  }catch{if(n===seq)failed.value=true}
  finally{if(n===seq)loading.value=false}
 },term?260:0)
}
function filter(term){if(customer||p.kind==="Item")search(term)}
watch(model,()=>{if(!rows.value.length||model.value&&!rows.value.some(o=>o.value===model.value))search()},{immediate:true})
onUnmounted(()=>{clearTimeout(timer);seq++})
</script>
<template>
 <div v-if="!failed" class="relation-picker" :data-relation="field">
 <ComboBox v-model="model" :label="label" :options="rows" :loading="loading" :required="required" searchable clearable :placeholder="customer||kind==='Item'?t('جست‌وجو با نام یا کد','Search by name or code'):t('جست‌وجو در این صفحه','Filter this page')" @search="filter"/>
 <Pagination v-if="total>1" :model-value="current" :total="total" :label="label" :locale="t('fa','en')" @update:model-value="search(query,$event)"/>
 </div>
 <label v-else>{{label}}<input v-model="model" :required="required" dir="ltr"><small>{{t("فهرست در دسترس نیست. شناسه را وارد کنید.","List unavailable. Enter the ID.")}}</small></label>
</template>
