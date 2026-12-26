<script setup>
import RowAction from "./ui/RowAction.vue"
import {computed,ref} from "vue"
import DataTable from "./ui/DataTable.vue"
import Field from "./ui/Field.vue"
import Button from "./ui/Button.vue"
import Choice from "./ui/Choice.vue"
import Overlay from "./ui/Overlay.vue"
import ComboBox from "./ui/ComboBox.vue"
import Toast from "./ui/Toast.vue"
import {Notice} from "./ui/parts"
import {places} from "./places"
import {send,clean,label} from "./operations"
import {ask} from "./ui/confirm"
const {customer,t,write}=defineProps(["customer","t","write"])
const emit=defineEmits(["reload"])
const kind=ref(""),draft=ref(null),cities=ref([]),busy=ref(false),error=ref(""),success=ref("")
const phone=computed(()=>kind.value==="Phone")
const title=computed(()=>phone.value?t("تلفن‌ها","Phones"):t("نشانی‌ها","Addresses"))
const fields=computed(()=>phone.value?["number","type","isPrimary","description"]:["title","address","postalCode","isMain","description","latitude","longitude"])
const columns=computed(()=>fields.value.map(key=>({key,label:label(key,t),width:key==="address"?280:155,format:v=>typeof v==="boolean"?(v?t("بله","Yes"):t("خیر","No")):v})))
function change(next){
 kind.value=next
 draft.value=null
 error.value=success.value=""
}
async function edit(row={}){
 error.value=success.value=""
 draft.value={...row,cityId:row.city?.id}
 if(!phone.value){
   busy.value=true
   try{
    cities.value=(await places("City")).map(c=>({value:c.id,label:[c.name,c.province?.name,c.province?.country?.name].filter(Boolean).join(" · ")}))
    if(row.city?.id&&!cities.value.some(c=>c.value===row.city.id))cities.value.push({value:row.city.id,label:row.city.name})
   }catch{error.value=t("شهرها دریافت نشدند.","Could not load cities.")}
   finally{busy.value=false}
 }
}
async function submit(row,remove=false){
 if(!write||busy.value||!row)return
 if(remove&&!await ask(t("حذف شود؟ ","Delete? ")+(row.number||row.title||row.address)))return
 const data={customerId:customer.id}
 for(const key of fields.value)data[key]=row[key]
 if(!phone.value)data.cityId=row.cityId
 busy.value=true
 try{
  await send("/v1/api/"+kind.value+(row.id?"/"+row.id:""),remove?"delete":row.id?"put":"post",remove?undefined:clean(data))
  draft.value=null
  error.value=""
  success.value=t("تغییر ثبت شد.","Saved.")
  emit("reload")
 }catch(e){error.value=e.message||t("اطلاعات ثبت نشد.","Save failed.")}
 finally{busy.value=false}
}
</script>
<template>
<div class="contacts">
 <div class="op-actions">
  <Button :disabled="busy" variant="outline" @click="change('Phone')">{{t("تلفن‌ها","Phones")}} ({{customer.phones?.length||0}})</Button>
  <Button :disabled="busy" variant="outline" @click="change('Address')">{{t("نشانی‌ها","Addresses")}} ({{customer.addresses?.length||0}})</Button>
 </div>
 <Toast v-if="!draft" :message="error" tone="danger" @dismiss="error=''"/>
 <Toast :message="success" tone="success" :duration="5000" @dismiss="success=''"/>
 <DataTable v-if="kind&&(!draft||phone)" :key="kind" :title="title" :columns="columns" :rows="(phone?customer.phones:customer.addresses)||[]" row-key="id" :action-width="178" :features="{actions:write,filters:true}" :views="['table','cards','list']" :locale="t('fa','en')">
  <template #toolbar><Button class="add-action" v-if="write" :disabled="busy" @click="edit()">{{t("افزودن","Add")}}</Button></template>
  <template #actions="{row}"><div class="place-actions"><RowAction icon="pencil" :label="t('ویرایش','Edit')" :disabled="busy" @click="edit(row)"/><RowAction icon="trash" tone="danger" :label="t('حذف','Delete')" :disabled="busy" @click="submit(row,true)"/></div></template>
 </DataTable>
 <component v-if="draft" :is="phone?Overlay:'div'" v-bind="phone?{modelValue:true,title}:{}" @update:model-value="draft=null;error=''">
  <form @submit.prevent="submit(draft)">
   <Notice v-if="error" tone="danger">{{error}}</Notice>
   <div class="op-fields">
    <template v-if="phone">
     <Field v-model="draft.number" name="number" type="tel" dir="ltr" required pattern="[+]?[0-9]{6,15}" :label="t('شماره تلفن','Phone number')"/>
     <Field v-model="draft.type" name="type" type="number" :label="t('کد نوع تلفن','Phone type code')"/>
     <Choice v-model="draft.isPrimary">{{t("شماره اصلی","Primary number")}}</Choice>
    </template>
    <template v-else>
     <Field v-model="draft.title" name="title" maxlength="128" :label="t('عنوان','Title')" required/>
     <ComboBox v-model="draft.cityId" searchable required :options="cities" :loading="busy" :label="t('شهر','City')"/>
     <Field v-model="draft.address" name="address" maxlength="512" multiline required :label="t('نشانی','Address')"/>
     <Field v-model="draft.postalCode" name="postalCode" pattern="[0-9]{5,10}" dir="ltr" inputmode="numeric" :label="t('کد پستی','Postal code')"/>
     <Field v-model="draft.latitude" type="number" step="any" min="-90" max="90" :label="t('عرض جغرافیایی','Latitude')"/>
     <Field v-model="draft.longitude" type="number" step="any" min="-180" max="180" :label="t('طول جغرافیایی','Longitude')"/>
     <Choice v-model="draft.isMain">{{t("نشانی اصلی","Main address")}}</Choice>
    </template>
    <Field v-model="draft.description" maxlength="512" multiline :label="t('توضیح','Description')"/>
   </div>
   <Button type="submit" :busy="busy">{{t("ذخیره","Save")}}</Button>
   <Button variant="outline" :disabled="busy" @click="draft=null;error=''">{{t("انصراف","Cancel")}}</Button>
  </form>
 </component>
</div>
</template>
