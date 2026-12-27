<script setup>
import {attached,sendTicketFiles,recoverTicket,discardTicket} from "./ticketFiles"
import {ref,watch,onMounted,onUnmounted,nextTick} from "vue"
import {send} from "./operations"
import {ask} from "./ui/confirm"
import MessageComposer from "./ui/MessageComposer.vue"
import SelectBox from "./ui/SelectBox.vue"
import Glyph from "./ui/Glyph.vue"
const p=defineProps(["base","write","t","initial"])
const tickets=ref([]),room=ref(),text=ref(""),file=ref(),error=ref(""),busy=ref(false),loading=ref(false),more=ref(false),sentinel=ref(),history=ref()
let restored
const draft=ref(),progress=ref()
function restore(){
 restored=draft.value
 text.value=draft.value.text
 file.value=draft.value.jobs.map(j=>j.file)
 draft.value=undefined
}
async function discard(){
 busy.value=true
 try{await discardTicket(p.base,draft.value);draft.value=undefined}catch(e){failure(e)}finally{busy.value=false}
}
const fa=document.documentElement.lang==="fa"
const priority=k=>fa?({Low:"کم",Normal:"عادی",Medium:"متوسط",High:"زیاد",Urgent:"فوری",Critical:"بحرانی"}[k]||k):k
const time=s=>new Date(s).toLocaleString(fa?"fa-IR":"en",{dateStyle:"short",timeStyle:"short"})
const path=(a,id)=>p.base+"/tickets/"+a+(id?"?id="+encodeURIComponent(id):"")
const failure=e=>error.value=e.message||p.t("درخواست انجام نشد. دوباره تلاش کنید.","Please retry.")
let page=1,observer,seq=0,timer
watch(()=>p.initial,data=>{
 tickets.value=[...(data?.items||[])]
 page=1
 more.value=tickets.value.length<(data?.totalCount||0)
},{immediate:true})
async function load(){
 if(!more.value||loading.value)return
 loading.value=true
 try{
  const data=await send(path("search")+"?preview=1&pageNumber="+(page+1)+"&pageSize=20")
  const keys=new Set(tickets.value.map(x=>x.id))
  tickets.value.push(...data.items.filter(x=>!keys.has(x.id)))
  more.value=++page*20<data.totalCount
 }catch(e){failure(e)}finally{loading.value=false}
}
async function open(row,refresh=false){
 if(!refresh&&room.value?.ticket.id===row.id)return
 if(!refresh&&(text.value||file.value?.length)&&!await ask(p.t("پیش‌نویس کنار گذاشته شود؟","Discard draft?")))return
 const token=++seq
 try{
  const data=await send(path("find",row.id)+"&view=chat")
  if(token!==seq)return
  const changed=!refresh||room.value?.messages?.length!==data.messages?.length
  room.value=data
  Object.assign(row,data.ticket,{lastText:data.messages?.at(-1)?.text})
  row.unread=0
  if(!refresh){
   routing.value=null;text.value="";file.value=null;error.value="";draft.value=undefined
   if(p.write){
    const saved=await recoverTicket(row.id).catch(()=>null)
    if(token!==seq)return
    if(saved&&!text.value&&!file.value?.length)draft.value=saved
   }
  }
  await nextTick()
  if(changed&&history.value)history.value.scrollTop=history.value.scrollHeight
 }catch(e){if(token===seq)failure(e)}
}
const routing=ref(null),agents=ref([]),target=ref("")
async function toggleRouting(){
 if(routing.value){routing.value=null;return}
 const ticket=room.value.ticket
 routing.value={category:ticket.category,priority:ticket.priority}
 agents.value=[]
 target.value=""
 try{
  const list=await send("/admin/api/ticket-assignees")
  if(routing.value && room.value?.ticket.id===ticket.id)agents.value=list.filter(x=>x.id!==ticket.assigneeId)
 }catch(e){if(routing.value)failure(e)}
}
const categories={Technical:"فنی",Billing:"مالی",Training:"آموزش",Feature:"درخواست قابلیت",Other:"سایر"}
const prompts={
 assign:["این تیکت به شما واگذار شود؟","Assign this ticket to yourself?"],
 release:["مسئول تیکت برداشته شود؟","Release this ticket?"],
 triage:["دسته و اولویت ذخیره شود؟","Save category and priority?"],
 resolve:["تیکت حل‌شده علامت بخورد؟","Mark as resolved?"],
 close:["تیکت بسته شود؟","Close ticket?"],reopen:["تیکت باز شود؟","Reopen ticket?"]
}
async function apply(action,assigneeId=""){
 if(busy.value)return
 const id=room.value.ticket.id
 if(action!=="reply"&&!await ask(assigneeId?p.t("واگذاری تیکت به ","Assign ticket to ")+agents.value.find(x=>x.id===assigneeId)?.label+"؟":p.t(...prompts[action])))return
 busy.value=true;error.value=""
 try{
  const data=action==="triage"?{id,...routing.value}:{id}
  if(assigneeId)data.assigneeId=assigneeId
  let transfer
  if(action==="reply"){
   data.text=text.value.trim()
   if(file.value?.length){
    transfer=await sendTicketFiles(p.base,id,file.value,data.text,(n,total)=>progress.value={n,total})
    data.attachments=transfer.attachments
   }
  }
  await send(path(action),"post",data)
  routing.value=null
  if(action==="reply"){
   text.value="";file.value=null
   if(transfer)await transfer.clear().catch(()=>{})
   else if(restored?.jobs[0]?.params.id===id)await discardTicket(p.base,restored).catch(()=>{})
   restored=undefined
  }
  await open(tickets.value.find(x=>x.id===id),true)
 }catch(e){failure(e)}finally{busy.value=false;progress.value=undefined}
}
onMounted(()=>{
 observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)load()})
 observer.observe(sentinel.value)
 timer=setInterval(()=>{
  const row=tickets.value.find(x=>x.id===room.value?.ticket.id)
  if(history.value?.getClientRects().length&&row&&!busy.value&&!document.hidden)open(row,true)
 },30000)
})
onUnmounted(()=>{seq++;observer.disconnect();clearInterval(timer)})
</script>
<template>
<p v-if="error" role="alert">{{error}}</p>
<div class="inbox" :class="{reading:room}">
 <aside>
  <button type="button" v-for="r in tickets" :key="r.id" :disabled="busy" @click="open(r)" :aria-pressed="room?.ticket.id===r.id">
   <span class="avatar">{{(r.ownerName||"؟").slice(0,1)}}</span><span><b>{{r.ownerName||r.subject}}</b><small>{{r.lastText||r.subject}}</small></span>
   <span class="priority" :class="r.priority">{{priority(r.priority)}}<i v-if="r.unread" :title="t('خوانده نشده','Unread')"> · {{r.unread.toLocaleString(t("fa","en"))}}</i></span>
  </button>
  <div ref="sentinel"><button v-if="more" :disabled="loading" @click="load">{{t("بیشتر","More")}}</button></div>
  <p v-if="!tickets.length">{{t("تیکتی ثبت نشده است.","No tickets yet.")}}</p>
 </aside>
 <section v-if="room">
  <div class="chat-head"><button class="to-chats" :aria-label="t('فهرست','List')" :disabled="busy" @click="room=null;seq++"><Glyph name="chevron-left"/></button>
   <span class="avatar">{{(room.ticket.ownerName||"؟").slice(0,1)}}</span><strong>{{room.ticket.ownerName}}<small>{{room.ticket.subject}}</small></strong>
   <span class="priority" :class="room.ticket.priority">{{priority(room.ticket.priority)}}</span>
   <button v-if="write && room.ticket.status!=='Closed'" :disabled="busy" data-routing :aria-expanded="!!routing" @click="toggleRouting">{{room.ticket.assigneeName||t("مدیریت تیکت","Manage ticket")}}</button>
   <button v-if="write" :disabled="busy" @click="apply(['Closed','Resolved'].includes(room.ticket.status)?'reopen':'close')">{{["Closed","Resolved"].includes(room.ticket.status)?t("بازگشایی","Reopen"):t("بستن تیکت","Close ticket")}}</button>
   <div v-if="routing&&write" class="ticket-routing">
    <div v-if="agents.length" class="delegate">
     <label>{{t("مسئول جدید","New assignee")}}<SelectBox><select v-model="target" name="assigneeId"><option value="">{{t("انتخاب همکار","Select staff")}}</option><option v-for="person in agents" :key="person.id" :value="person.id">{{person.label}}</option></select></SelectBox></label>
     <button data-delegate :disabled="busy||!target||target===room.ticket.assigneeId" @click="apply('assign',target)">{{t("واگذاری","Assign")}}</button>
    </div>
    <button v-if="room.ticket.status!=='Resolved'" :disabled="busy" data-resolve @click="apply('resolve')">{{t("حل شد","Resolve")}}</button>
    <button :disabled="busy" data-assign @click="apply(room.ticket.assigneeId?'release':'assign')">{{room.ticket.assigneeId?t("حذف مسئول","Release"):t("واگذاری به من","Assign to me")}}</button>
    <label>{{t("دسته","Category")}}<SelectBox><select name="category" v-model="routing.category"><option v-for="(label,key) in categories" :value="key">{{t(label,key)}}</option></select></SelectBox></label>
    <label>{{t("اولویت","Priority")}}<SelectBox><select name="priority" v-model="routing.priority"><option v-for="k in ['Low','Normal','High','Urgent']" :value="k">{{priority(k)}}</option></select></SelectBox></label>
    <button :disabled="busy" data-triage @click="apply('triage')">{{t("ذخیره","Save")}}</button>
   </div>
  </div>
  <div ref="history" class="history" role="log">
   <article v-for="m in room.messages" :key="m.id" :class="{out:m.author==='Support',note:m.isInternal}">
    <b>{{m.authorName}} {{m.isInternal?t("· داخلی","· Internal"):""}}</b>
    <p dir="auto">{{m.text}}</p>
    <a v-for="(key,i) in attached(m)" :key="key" :href="path('download',room.ticket.id)+'&file='+encodeURIComponent(key.slice(6))" download>{{t("دریافت پیوست","Download")}} {{(i+1).toLocaleString(t("fa","en"))}}</a>
    <time :datetime="m.postedAtUtc">{{time(m.postedAtUtc)}}<span v-if="m.author==='Support'&&!m.isInternal"> · {{m.read?t("خوانده شد","Read"):t("ارسال شد","Sent")}}</span></time>
   </article>
  </div>
  <progress v-if="progress" :value="progress.n" :max="progress.total" :aria-label="t('ارسال پیوست','Attachment upload')"/>
  <div class="resume-media" v-if="draft">
   <span>{{t("پیش‌نویس ارسال‌نشده","Unsent draft")}} · {{draft.jobs.length.toLocaleString(t("fa","en"))}} {{t("پیوست","files")}}</span>
   <button :disabled="busy" @click="restore">{{t("بازیابی پیش‌نویس","Restore draft")}}</button>
   <button :disabled="busy" @click="discard">{{t("حذف پیش‌نویس","Discard draft")}}</button>
  </div>
  <MessageComposer v-else-if="write&&room.ticket.status!=='Closed'" v-model="text" v-model:files="file" :busy="busy" :t="t" @send="apply('reply')"/>
 </section>
 <p v-else>{{t("یک گفتگو را انتخاب کنید.","Select a conversation.")}}</p>
</div>
</template>

<style scoped>
.ticket-routing,.delegate{flex-basis:100%;display:flex;flex-wrap:wrap;gap:8px;align-items:end}
.delegate{min-width:0;justify-content:start}.delegate label{flex-grow:1!important;max-inline-size:26rem}.delegate label{max-width:100%}.ticket-routing label{display:grid;gap:3px;flex:1 1 115px;min-width:0}
</style>
