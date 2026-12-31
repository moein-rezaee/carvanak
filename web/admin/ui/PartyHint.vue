<script setup>
import { ref, watch } from "vue";
import PartyControl from "./lab/PartyControl.vue";
import PopupAction from "./PopupAction.vue";
import { partyRequest, references, partyAdapter } from "./partyReference.js";
import { usePanelError } from "./panelErrors.js";
const props = defineProps({ module:String, kind:String });
const choice = defineModel();
const notify = usePanelError();
const online=ref(false), picking=ref(false), help=ref(true);
const provider={list:partyAdapter(props.module).list};
import { Notice } from "./parts.js";
import Glyph from "./Glyph.vue";
watch(()=>props.kind,async (_,old,cleanup)=>{
  choice.value="";
  picking.value=false;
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
  <Notice v-if="help" tone="info" dismissible @dismiss="help=false"><Glyph name="info" :size="18"/><span>{{choice?"با ذخیره، پرونده به شخص انتخاب‌شده وصل می‌شود.":"با ذخیره، شخص جدیدی با همین نام ساخته می‌شود. اگر قبلاً ثبت شده، او را انتخاب کنید."}}</span></Notice>
  <PopupAction v-if="!picking" type="button" intent="view" @click="picking=true">انتخاب شخص موجود</PopupAction>
  <template v-else>
   <PartyControl :kind="kind" :provider="provider" draft @changed="choice=$event.id" @failure="notify($event.message)"/>
   <PopupAction type="button" intent="cancel" @click="choice='';picking=false">بازگشت به ایجاد شخص جدید</PopupAction>
  </template>
 </div>
</template>
<style scoped>
.party-draft{display:grid;gap:12px;min-inline-size:0}
.party-draft>button{justify-self:start}
.party-draft :deep(.ck-notice){display:flex;align-items:center;gap:8px}
.party-draft :deep(.ck-notice span){flex:1}
</style>
