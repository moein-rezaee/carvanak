<script setup>
import RowAction from "./ui/RowAction.vue"
import ComboBox from "./ui/ComboBox.vue"
import {places,parentOption} from "./places"
import {ref,computed} from "vue"
import DataTable from "./ui/DataTable.vue"
import Field from "./ui/Field.vue"
import Button from "./ui/Button.vue"
import Overlay from "./ui/Overlay.vue"
import Toast from "./ui/Toast.vue"
import {Notice} from "./ui/parts"
const {t,depth,anchor}=defineProps(["t","depth","anchor"])
const levels=[
 {api:"Country",title:t("کشورها","Countries"),code:"isoCode",caption:t("کد ISO","ISO code")},
 {api:"Province",title:t("استان‌ها","Provinces"),code:"code",caption:t("کد استان","Province code")},
 {api:"City",title:t("شهرها","Cities")}
]
const parents=ref([]),rows=ref([]),busy=ref(false),error=ref(""),success=ref("")
const draft=ref({}),opened=ref(false),removing=ref(false)
const options=computed(()=>parents.value.map(parentOption))
const level=computed(()=>levels[depth])
const columns=computed(()=>[{key:"name",label:t("نام","Name"),width:260},...(depth?[{key:"parent",label:depth===1?t("کشور","Country"):t("استان و کشور","Province and country"),width:210}]:[]),...(level.value.code?[{key:level.value.code,label:level.value.caption,width:140}]:[])])
async function request(path,method="GET",body){
 const r=await fetch("/v1/api/"+path,{method,headers:{"X-Carvanak":"1","Content-Type":"application/json"},body:body&&JSON.stringify(body)})
 if(!r.ok)throw Error(r.status===409?t("نام تکراری است یا رکورد وابسته دارد.","Duplicate or linked record."):t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.","Check input and permissions."))
 return method==="GET"?r.json():null
}
let current
async function load(){
 current?.abort()
 const controller=current=new AbortController()
 const i=depth
 busy.value=true;error.value=""
 try{
  const [data,choices]=await Promise.all([places(levels[i].api,controller.signal),i?places(levels[i-1].api,controller.signal):[]])
  if(controller.signal.aborted)return
  rows.value=data.map(r=>({...r,parent:parentOption(r.province||r.country||{}).label}))
  parents.value=choices
 }catch{if(!controller.signal.aborted)error.value=t("بارگیری موقعیت‌ها ناموفق بود.","Could not load locations.")}
 finally{if(controller===current)busy.value=false}
}
function edit(row={},remove=false){
 error.value=success.value=""
 draft.value={...row,parentId:row.province?.id||row.country?.id}
 removing.value=remove
 opened.value=true
}
async function save(){
 if(busy.value)return
 const {id,name}=draft.value
 if(!name?.trim()){error.value=t("نام را وارد کنید.","Enter a name.");return}
 const {api,code}=level.value
 const parent=parents.value.find(x=>x.id===draft.value.parentId)
 if(depth&&!parent&&!removing.value){error.value=t("والد را انتخاب کنید.","Select a parent.");return}
 const body={name:name.trim(),countryId:depth===1?parent?.id:parent?.country?.id,provinceId:depth===2?parent?.id:undefined}
 if(code)body[code]=draft.value[code]?.trim()||null
 busy.value=true
 try{
  await request(api+(id?"/"+id:""),removing.value?"DELETE":id?"PUT":"POST",removing.value?undefined:body)
  opened.value=false
  success.value=removing.value?t("حذف شد.","Deleted."):t("ذخیره شد.","Saved.")
 }catch(e){error.value=e.message;return}
 finally{busy.value=false}
 await load()
}
</script>
<template>
<details :id="anchor" class="places" @toggle.self="$event.target.open && load()">
 <summary>{{level.title}}</summary>
 <Toast v-if="!opened" tone="danger" :message="error" @dismiss="error=''"/>
 <Toast tone="success" :message="success" :duration="5000" @dismiss="success=''"/>
 <DataTable :action-width="170" :key="depth" :title="level.title" :rows="rows" :columns="columns" row-key="id" :locale="t('fa','en')" :views="['table','cards','list']" :features="{actions:true,filters:true,density:true,persist:true}" :storage-key="'places-'+depth" :aria-busy="busy">
  <template #toolbar><Button class="add-action" :disabled="busy" @click="edit()">{{t("افزودن","Add")}}</Button></template>
  <template #actions="{row}"><div class="place-actions"><RowAction icon="pencil" :label="t('ویرایش','Edit')" :disabled="busy" @click="edit(row)"/><RowAction icon="trash" tone="danger" :label="t('حذف','Delete')" :disabled="busy" @click="edit(row,true)"/></div></template>
 </DataTable>
 <Overlay v-model="opened" :title="level.title" @update:model-value="error=''">
  <form @submit.prevent="save">
   <Notice v-if="error" tone="danger">{{error}}</Notice>
   <p v-if="removing">{{draft.name}} · {{t("این رکورد حذف شود؟","Delete this record?")}}</p>
   <template v-else>
    <Field v-model="draft.name" name="name" :label="t('نام','Name')" required autofocus/>
    <ComboBox v-if="depth" v-model="draft.parentId" :label="depth===1?t('کشور','Country'):t('استان و کشور','Province and country')" searchable required :options="options" :disabled="!!draft.id"/>
    <small v-if="depth&&draft.id">{{t("والد پس از ثبت ثابت است.","The parent is fixed after creation.")}}</small>
    <Field v-if="level.code" v-model="draft[level.code]" :name="level.code" :label="level.caption" dir="ltr"/>
   </template>
   <Button type="submit" :tone="removing?'danger':'primary'" :busy="busy">{{removing?t("تأیید حذف","Confirm deletion"):t("ثبت موقعیت","Save location")}}</Button>
  </form>
 </Overlay>
</details>
</template>
