<script setup>
import { ref, watch, onUnmounted } from "vue";
import PartyControl from "./lab/PartyControl.vue";
import Tabs from "./lab/Tabs.vue";
import { partyRequest, references, partyAdapter } from "./partyReference.js";
import { usePanelError } from "./panelErrors.js";
const props = defineProps({ module:String, kind:String });
const choice = defineModel();
const emit=defineEmits(["selected"]);
const notify = usePanelError();
const online=ref(false), mode=ref(0), help=ref(true);
watch(mode, value=>{ generation++; choice.value=["","pending","local"][value]; emit("selected",null); });
let generation=0;
onUnmounted(()=>generation++);
async function select(item){
 const ticket=++generation;
 choice.value="pending";
 if(!item){emit("selected",null);return;}
 try{
  const result=await directory.lookup({id:item.id});
  if(ticket!==generation || mode.value!==1 || result.kind!==props.kind || result.id!==item.id)return;
  const {firstName,lastName,companyName,contactEmail}=result.profile || {};
  emit("selected",{firstName,lastName,companyName,contactEmail});
  choice.value=item.id;
 }catch(e){if(ticket===generation)notify(e.message)}
}
const directory=partyAdapter(props.module);
const provider={list:directory.list};
import { Notice } from "./parts.js";
import Glyph from "./Glyph.vue";
watch(()=>props.kind,async (_,old,cleanup)=>{
  generation++; choice.value=""; emit("selected",null);
  mode.value=0;
  online.value=false;
  help.value=true;
  const controller=new AbortController();
  cleanup(()=>controller.abort());
  try {
    const data=await partyRequest(references(props.module),{ids:[]},"POST",controller.signal);
    if(!controller.signal.aborted) online.value=data.available;
  } catch(e){if(!controller.signal.aborted)notify(e.message)}
},{immediate:true});
</script>
<template>
 <div v-if="online" class="party-draft">
  <Tabs direction="rtl" v-model="mode" label="روش ثبت" :items="['شخص جدید','شخص موجود','مستقل']" />
  <Notice v-if="help" tone="info" dismissible @dismiss="help=false"><Glyph name="info" :size="18"/><span>{{["با ذخیره، شخص مشترک هم ساخته می‌شود.","شخص را انتخاب کنید. ذخیره، مشخصات مشترک او را تغییر نمی‌دهد.","این پرونده فقط در همین ماژول ثبت می‌شود."][mode]}}</span></Notice>
  <PartyControl v-if="mode===1" :key="kind" :kind="kind" :provider="provider" draft @changed="select" @failure="notify($event.message)"/>
 </div>
</template>
<style scoped>
.party-draft{display:grid;gap:12px;min-inline-size:0}
.party-draft>button{justify-self:start}
.party-draft :deep(.ck-notice){display:flex;align-items:center;gap:8px}
.party-draft :deep(.ck-notice span){flex:1}
</style>
