<script setup>
import {attached,uploadAttachments} from "./ticketFiles"
import {ref,watch,onMounted,onUnmounted,nextTick} from "vue"
import {send} from "./operations"
import {ask} from "./ui/confirm"
import DropFile from "./ui/DropFile.vue"
import Choice from "./ui/Choice.vue"
const p=defineProps(["base","write","t","initial"])
const tickets=ref([]),room=ref(),text=ref(""),file=ref(),internal=ref(false),error=ref(""),busy=ref(false),loading=ref(false),more=ref(false),sentinel=ref(),history=ref()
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
  if(!refresh){text.value="";file.value=null;internal.value=false;error.value=""}
  await nextTick()
  if(changed&&history.value)history.value.scrollTop=history.value.scrollHeight
 }catch(e){if(token===seq)failure(e)}
}
async function apply(action){
 if(busy.value)return
 const id=room.value.ticket.id
 if(action!=="reply"&&!await ask(action==="close"?p.t("تیکت بسته شود؟","Close ticket?"):p.t("تیکت باز شود؟","Reopen ticket?")))return
 busy.value=true;error.value=""
 try{
  const data={id}
  if(action==="reply"){
   data.text=text.value.trim();data.isInternal=internal.value
   if(file.value?.length)data.attachments=await uploadAttachments(p.base,id,file.value)
  }
  await send(path(action),"post",data)
  if(action==="reply"){text.value="";file.value=null;internal.value=false}
  await open(tickets.value.find(x=>x.id===id),true)
 }catch(e){failure(e)}finally{busy.value=false}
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
  <div class="chat-head"><button :disabled="busy" @click="room=null;seq++">{{t("فهرست","List")}}</button>
   <strong>{{room.ticket.ownerName}} · {{room.ticket.subject}}</strong>
   <span class="priority" :class="room.ticket.priority">{{priority(room.ticket.priority)}}</span>
   <button v-if="write" :disabled="busy" @click="apply(room.ticket.status==='Closed'?'reopen':'close')">{{room.ticket.status==="Closed"?t("بازگشایی","Reopen"):t("بستن تیکت","Close ticket")}}</button>
  </div>
  <div ref="history" class="history" role="log">
   <article v-for="m in room.messages" :key="m.id" :class="{out:m.author==='Support',note:m.isInternal}">
    <b>{{m.authorName}} {{m.isInternal?t("· داخلی","· Internal"):""}}</b>
    <p dir="auto">{{m.text}}</p>
    <a v-for="(key,i) in attached(m)" :key="key" :href="path('download',room.ticket.id)+'&file='+encodeURIComponent(key.slice(6))" download>{{t("دریافت پیوست","Download")}} {{(i+1).toLocaleString(t("fa","en"))}}</a>
    <time :datetime="m.postedAtUtc">{{time(m.postedAtUtc)}}<span v-if="m.author==='Support'&&!m.isInternal"> · {{m.read?t("خوانده شد","Read"):t("ارسال شد","Sent")}}</span></time>
   </article>
  </div>
  <form v-if="write&&room.ticket.status!=='Closed'" @submit.prevent="apply('reply')">
   <textarea required maxlength="2000" v-model="text" :disabled="busy" :placeholder="t('متن پیام','Message')" :aria-label="t('متن پیام','Message')"/>
   <DropFile v-model="file" :max="5" :limit="8388608" :disabled="busy" :label="t('پیوست تا ۵ فایل','Up to 5 files')"/>
   <Choice v-model="internal" :disabled="busy">{{t("یادداشت داخلی","Internal note")}}</Choice>
   <button :disabled="busy||!text.trim()">{{internal?t("ثبت یادداشت","Save note"):t("ارسال","Send")}}</button>
  </form>
 </section>
 <p v-else>{{t("یک گفتگو را انتخاب کنید.","Select a conversation.")}}</p>
</div>
</template>
