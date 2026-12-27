<script setup>
import {ref,watch} from "vue"
import {send} from "./operations"
import Field from "./ui/Field.vue"
const {t}=defineProps(["t"])
const model=defineModel()
const phone=ref(""),buyer=ref(""),issue=ref("")
watch([phone,()=>model.value.amount],([number])=>{
 model.value.topUpIntentId=crypto.randomUUID()
 const digits=number.trim().replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)&15)
 if(model.value.phoneNumber!==digits){
  model.value.phoneNumber=digits
  model.value.userId=""
  buyer.value=issue.value=""
 }
})
watch(phone,(_,old,cleanup)=>{
 const digits=model.value.phoneNumber
 let stale=false
 const timer=setTimeout(async()=>{
  if(!/^09\d{9}$/.test(digits))return
  try{
   const row=await send("/v1/api/Customer/ByPhone/"+digits)
   if(stale)return
   if(!row?.id)throw Error()
   model.value.userId=row.id
   buyer.value=[row.companyName,row.firstName,row.lastName].filter(Boolean).join(" ")||digits
  }catch{if(!stale)issue.value=t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.","Customer unavailable or access denied.")}
 },300)
 cleanup(()=>{stale=true;clearTimeout(timer)})
})
</script>
<template>
 <div class="wide wallet-order">
  <p>{{t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.","Creates a top-up order only. Credit requires successful payment.")}}</p>
  <div class="op-fields">
   <Field v-model="phone" name="phoneNumber" type="tel" inputmode="tel" required maxlength="11" dir="ltr" :label="t('شماره همراه مشتری','Customer mobile')" placeholder="09xxxxxxxxx"/>
   <Field v-model="model.amount" name="amount" type="number" min="1000" max="500000000000" step="1" required :label="t('مبلغ شارژ (ریال)','Amount (IRR)')"/>
  </div>
  <strong v-if="buyer">{{buyer}} · {{Number(model.amount||0).toLocaleString(t("fa","en"))}} {{t("ریال","IRR")}}</strong>
  <small role="alert" v-if="issue">{{issue}}</small>
 </div>
</template>
