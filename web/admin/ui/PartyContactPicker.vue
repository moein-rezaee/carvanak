<script setup>
import {computed,ref,watch} from "vue";
import {partyAdapter} from "./partyReference.js";
import ComboBox from "./lab/ComboBox.vue";
import PopupAction from "./PopupAction.vue";
import {usePanelError} from "./panelErrors.js";
const props=defineProps({module:String,partyId:String,kind:String,mobile:Boolean});
const emit=defineEmits(["pick"]);
const notify=usePanelError();
const selected=ref(""),items=ref([]),busy=ref(false);
const enabled=computed(()=>props.partyId && !["local","pending"].includes(props.partyId));
let request=0;
watch(()=>props.partyId,()=>{request++;selected.value="";items.value=[];busy.value=false});
const label=computed(()=>props.kind==="phones"?"تلفن":"نشانی");
async function load(){
  const ticket=++request;
  busy.value=true;
  try{
    const result=await partyAdapter(props.module).lookup({id:props.partyId});
    if(ticket!==request||result.id!==props.partyId)return;
    const rows=result.profile?.[props.kind]??[];
    items.value=rows.filter(row=>props.mobile?/^09[0-9]{9}$/.test(row.number.replace(/^\+98/,"0")):!row.number||/^[+]?[0-9]{6,15}$/.test(row.number)).map(row=>({
      value:row.id,label:row.number||row.address,
      data:props.kind==="phones"?{number:props.mobile?row.number.replace(/^\+98/,"0"):row.number}:{address:row.address,postalCode:row.postalCode||""}
    }));
    if(!items.value.length)notify("مورد قابل استفاده‌ای برای این شخص ثبت نشده است.");
  }catch{if(ticket===request)notify("دریافت اطلاعات شخص ممکن نیست. اطلاعات محلی حفظ شد.")}
  finally{if(ticket===request)busy.value=false}
}
function pick(id){
  const item=items.value.find(item=>item.value===id);
  if(item)emit("pick",item.data);
  items.value=[];selected.value="";
}
</script>
<template>
 <div v-if="enabled">
  <PopupAction v-if="!items.length" intent="view" :busy="busy" @click="load">انتخاب {{label}} از اشخاص</PopupAction>
  <ComboBox v-else :label="'انتخاب '+label+' از اشخاص'" show-label :options="items" :model-value="selected" @update:model-value="pick" :grouped="false" searchable/>
 </div>
</template>
