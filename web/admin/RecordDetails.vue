<script setup>
import {computed} from "vue"
import OpValue from "./OpValue.vue"
const p=defineProps(["record","module","t","types"])
const grouped=computed(()=>{
 const sections=[{name:p.t("مشخصات","Details"),fields:{}},{name:p.t("اطلاعات تماس","Contact information"),fields:{}},{name:p.t("مبالغ و شرایط","Amounts and terms"),fields:{}},{name:p.t("سوابق و شناسه‌ها","History and identifiers"),fields:{}}]
 for(const [k,v] of Object.entries(p.record)){
  if(p.module==="customer"&&["phones","addresses"].includes(k))continue
  if(k==="customerType"&&[1,2].includes(Number(v))){sections[0].fields[k]=Number(v)===1?p.t("حقیقی","Individual"):p.t("حقوقی","Company");continue}
  if(k==="typeId"&&p.types[v]){sections[0].fields.referralType=p.types[v];continue}
  const index=/^(id|tenantId)$|Id$|At(Utc)?$|revision/.test(k)?3:/email|phone|address|postal/i.test(k)?1:/amount|limit|price|minimum|maximum|discount|percent|reward|fee|commission|remainder|credit/i.test(k)?2:0
  sections[index].fields[k]=v
 }
 return sections.filter(x=>Object.keys(x.fields).length)
})
</script>
<template>
<div class="record-details">
 <details class="record-group" v-for="group in grouped" :key="group.name" :open="group===grouped[0]">
  <summary>{{group.name}}</summary>
  <OpValue :value="group.fields" :t="t"/>
 </details>
</div>
</template>
