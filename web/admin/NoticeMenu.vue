<script setup>
import {computed,nextTick,onMounted,onUnmounted,ref} from "vue"
import Overlay from "./ui/Overlay.vue"
const {pages,t,locale}=defineProps(["pages","t","locale"])
const sources=[
 {key:"reviews",title:t("دیدگاه","Review"),path:"/checkout/api/moderation"},
 {key:"ratings",title:t("امتیاز","Rating"),path:"/checkout/api/ratings/pending"}
].filter(s=>pages.has(s.key))
const receipts="/admin/api/me/notices"
const menu=ref(),bell=ref(),visible=ref(false),selected=ref(),content=ref()
const rows=ref([]),seen=ref(new Set()),failed=ref(false),ready=ref(false),issue=ref(""),saving=ref(false)
const count=computed(()=>rows.value.filter(row=>!seen.value.has(row.key)).length)
const number=n=>n.toLocaleString(locale)
let generation=0,opening=0
async function get(path){
 const r=await fetch(path,{cache:"no-store"})
 if(!r.ok)throw Error()
 return r.json()
}
async function entries(source,details=false){
 const data=await get(source.path+(details?"?authors=1&item=":""))
 return (data.reviews||data).map((v,i)=>({
  source,key:source.key+"/"+v.id,id:v.id,author:v.author,
  item:v.item||(v.kind==="product"?v.key:""),name:data.items?.[i]?.name,
  text:source.key==="reviews"?v.text:v.stars?number(v.stars)+t(" از ۵"," / 5"):""
 }))
}
async function refresh(){
 const n=++generation
 try{
  const [keys,groups]=await Promise.all([get(receipts),Promise.all(sources.map(s=>entries(s)))])
  if(n!==generation)return
  rows.value=groups.flat()
  seen.value=new Set([...seen.value,...keys])
  ready.value=true;failed.value=false
 }catch{if(n===generation)failed.value=true}
}
async function record(row){
 if(saving.value||seen.value.has(row.key))return
 saving.value=true
 try{
  const r=await fetch(receipts,{method:"PUT",headers:{"X-Carvanak":"1","Content-Type":"application/json"},body:JSON.stringify({keys:[row.key]})})
  if(r.status!==204)throw Error()
  seen.value.add(row.key)
  if(selected.value===row)issue.value=""
 }catch{
  if(selected.value===row)issue.value=t("خواندن ثبت نشد.","Read status was not saved.")
 }finally{saving.value=false}
}
async function show(row){
 const n=++opening
 menu.value.open=false
 bell.value.focus()
 selected.value=null;issue.value="";visible.value=true
 try{
  const current=(await entries(row.source,true)).find(v=>v.key===row.key)
  if(!current?.text)throw Error()
  if(n!==opening||!visible.value)return
  if(current.item&&!current.name){
   const data=await get("/api/v1/catalog/variants?preview="+encodeURIComponent(current.item)).catch(()=>null)
   current.name=data?.rows?.find(v=>v.item.id===current.item)?.item.title
  }
  if(n!==opening||!visible.value)return
  selected.value=current
  await nextTick()
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  if(n===opening&&visible.value&&content.value?.getClientRects().length&&content.value.closest("dialog")?.open)await record(selected.value)
 }catch{if(n===opening)issue.value=t("این اعلان در دسترس نیست.","Notification unavailable.")}
}
function outside(e){if(!menu.value.contains(e.target))menu.value.open=false}
onMounted(()=>{
 refresh()
 document.addEventListener("pointerdown",outside)
 for(const s of sources)window.addEventListener(s.key+"-count",refresh)
})
onUnmounted(()=>{
 generation++;opening++
 document.removeEventListener("pointerdown",outside)
 for(const s of sources)window.removeEventListener(s.key+"-count",refresh)
})
</script>
<template>
<details ref="menu" class="head-queue" @toggle="menu.open&&refresh()" @keydown.esc="menu.open=false;bell.focus()">
 <summary ref="bell" class="head-icon" :aria-label="t('اعلان‌ها','Notifications')+(ready&&!failed?' · '+number(count)+t(' جدید',' new'):'')">
  <svg aria-hidden="true"><use :href="'/assets/navigation.svg#bell'"/></svg>
  <small v-if="ready&&!failed&&count">{{number(count)}}</small>
 </summary>
 <div>
  <strong>{{t("اعلان‌ها","Notifications")}}</strong>
  <p v-if="failed" role="alert">{{t("دریافت اعلان‌ها ناموفق بود.","Could not load notifications.")}} <button @click="refresh">{{t("تلاش دوباره","Retry")}}</button></p>
  <p v-else-if="!ready">{{t("در حال دریافت…","Loading…")}}</p>
  <p v-else-if="!rows.length">{{t("اعلانی در انتظار بررسی نیست.","No pending notifications.")}}</p>
  <div class="notice-list" v-else>
   <button v-for="row in rows" :key="row.key" class="notice-row" :class="{pending:!seen.has(row.key)}" :disabled="saving" @click="show(row)">
    <span>{{row.source.title}} {{row.name||row.author||""}}</span>
    <small>{{seen.has(row.key)?t("خوانده شده","Read"):t("جدید","New")}}</small>
    <bdi dir="auto">{{row.text}}</bdi>
   </button>
  </div>
  <a v-if="pages.has('messages')" href="#messages" @click="menu.open=false">{{t("مدیریت اعلان‌ها","Manage notifications")}}</a>
 </div>
</details>
<Teleport to="body">
 <Overlay v-model="visible" class="notice-detail" :title="selected?.source.title||t('اعلان','Notification')">
  <div class="notice-content" v-if="selected" ref="content">
   <strong v-if="selected.author||selected.name">{{[selected.author,selected.name].filter(Boolean).join(" · ")}}</strong>
   <p dir="auto">{{selected.text}}</p>
   <a :href="'#'+selected.source.key+(selected.item?'?item='+encodeURIComponent(selected.item):'')" @click="visible=false">{{t("رفتن به صف بررسی","Open moderation queue")}}</a>
  </div>
  <p v-else-if="!issue" role="status">{{t("در حال دریافت…","Loading…")}}</p>
  <p v-if="issue" role="alert">{{issue}} <button v-if="selected" :disabled="saving" @click="record(selected)">{{t("ثبت دوباره","Retry")}}</button></p>
 </Overlay>
</Teleport>
</template>
