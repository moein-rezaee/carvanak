<script setup>
import {ref,watch} from "vue"
import ComboBox from "./ui/ComboBox.vue"
import {send} from "./operations"
const p=defineProps(["customer","required","t"])
const model=defineModel(),options=ref([]),busy=ref(false),failed=ref(false)
watch(()=>p.customer,async(id,old,onCleanup)=>{
 let stale=false
 onCleanup(()=>{stale=true})
 if(old&&old!==id)model.value=""
 options.value=[];failed.value=busy.value=false
 if(!id)return
 busy.value=true
 try{
  const result=await send("/v1/api/Customer/"+encodeURIComponent(id))
  if(stale)return
  options.value=(result.addresses||[]).map(a=>({value:a.id,label:[a.title,a.city?.name,a.address].filter(Boolean).join(" · ")}))
  if(model.value&&!options.value.some(a=>a.value===model.value))options.value.push({value:model.value,label:p.t("نشانی ثبت‌شدهٔ قبلی","Previous address")})
 }catch{if(!stale)failed.value=true}
 finally{if(!stale)busy.value=false}
},{immediate:true})
</script>
<template>
 <div>
  <ComboBox v-model="model" :label="t('نشانی مشتری','Customer address')" :options="options" :required="required" :loading="busy" searchable clearable :disabled="!customer||busy" :placeholder="t('انتخاب نشانی','Select address')"/>
  <small v-if="failed" role="alert">{{t("نشانی‌ها دریافت نشدند.","Could not load addresses.")}}</small>
 </div>
</template>
