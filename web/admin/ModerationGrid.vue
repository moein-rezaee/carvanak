<script setup>
import {onMounted,onUnmounted,ref} from "vue"
import DataTable from "./ui/DataTable.vue"
import RowAction from "./ui/RowAction.vue"
import Overlay from "./ui/Overlay.vue"
import {send} from "./operations"
import {ask} from "./ui/confirm"
const {kind,t}=defineProps(["kind","t"])
const reviews=kind==="reviews",api="/checkout/api/"+(reviews?"moderation":"ratings/pending")
const title=reviews?t("بررسی دیدگاه‌ها","Reviews"):t("بررسی امتیازها","Ratings")
const rows=ref([]),busy=ref(false),error=ref(""),subject=ref(""),product=ref(),draft=ref(""),dialog=ref(false),target=ref()
const columns=[{key:"title",label:t("محصول","Product"),width:210},{key:"code",label:t("کد","Code"),width:110},
 ...(reviews?[{key:"author",label:t("مشتری","Customer"),width:150},{key:"text",label:t("دیدگاه","Review"),width:260},{key:"reply",label:t("پاسخ","Reply"),width:190}]:[{key:"score",label:t("امتیاز","Rating"),width:140}])]
let seq=0
async function route(){
 const [page,params]=location.hash.slice(1).split("?")
 const n=++seq
 if(page!==kind)return
 const key=subject.value=new URLSearchParams(params).get("item")||""
 busy.value=true;error.value="";rows.value=[];product.value=null
 try{
  const result=await send(api+"?authors=1&item="+encodeURIComponent(key))
  const items=reviews?result.reviews:result
  const ids=new Set(items.map(r=>reviews?r.item:r.kind==="product"?r.key:null).filter(Boolean))
  if(key)ids.add(key)
  const q=new URLSearchParams()
  for(const id of ids)q.append("preview",id)
  const meta=new Map()
  if(q.size){
   const data=await send("/api/v1/catalog/variants?"+q).catch(()=>null)
   for(const v of data?.rows||[])meta.set(v.item.id,{title:v.item.title,code:v.item.code,photo:v.images?.[0]?.url})
  }
  if(n!==seq)return
  product.value=meta.get(key)
  rows.value=items.map((r,i)=>({...r,...meta.get(r.item||r.key)||{title:result.items?.[i]?.name||(r.kind==="seller"?t("فروشگاه","Store"):t("کالای خارج از دسترس","Unavailable product")),code:result.items?.[i]?.code||"–"},author:r.author||t("مشتری","Customer"),score:"★".repeat(r.stars||0)}))
  if(!key)window.dispatchEvent(new CustomEvent(kind+"-count",{detail:items.length}))
 }catch{if(n===seq)error.value=t("صف بررسی در دسترس نیست.","Queue unavailable.")}
 finally{if(n===seq)busy.value=false}
}
async function update(row,decision){
 if(busy.value||decision===false&&!await ask(t("این مورد رد شود؟","Reject this entry?")))return
 busy.value=true;error.value=""
 try{
  await send(api+"/"+row.id,"put",decision===undefined?{reply:draft.value.trim()}:{approve:decision})
  dialog.value=false;await route()
 }catch{error.value=t("تغییر ثبت نشد. دوباره تلاش کنید.","Could not save.")}
 finally{busy.value=false}
}
onMounted(()=>{window.addEventListener("hashchange",route);route()})
onUnmounted(()=>{seq++;window.removeEventListener("hashchange",route)})
</script>
<template>
<section :id="kind">
 <h2>{{title}}</h2>
 <div v-if="subject" class="subject-heading"><img v-if="product?.photo" :src="product.photo" alt="" width="50" height="50"><strong>{{product?.title}} · {{product?.code}}</strong><a :href="'#'+kind">{{t("همه","All")}}</a><a href="#products">{{t("بازگشت به کالاها","Products")}}</a></div>
 <p v-if="error&&!dialog" role="alert">{{error}}</p>
 <p v-else-if="busy" role="status">{{t("در حال دریافت…","Loading…")}}</p>
 <DataTable v-else-if="rows.length" :columns="columns" :rows="rows" :title="title" row-key="id" :action-width="145" :features="{actions:true,filters:true}" :locale="t('fa','en')" :views="['table','cards']" image-key="photo" image-alt-key="title">
  <template #actions="{row}"><div class="place-actions">
   <RowAction v-if="reviews" icon="reply" :label="t('پاسخ','Reply')" @click="target=row;draft=row.reply||'';dialog=true"/>
   <RowAction icon="badge-check" tone="success" :label="t('انتشار','Publish')" @click="update(row,true)"/>
   <RowAction icon="x" tone="danger" :label="t('رد','Reject')" @click="update(row,false)"/>
  </div></template>
 </DataTable>
 <p v-else>{{t("موردی در انتظار بررسی نیست.","Queue empty.")}}</p>
 <Overlay v-if="reviews" v-model="dialog" :title="t('پاسخ به دیدگاه','Reply to review')">
  <form class="reply-editor" @submit.prevent="update(target)">
   <blockquote>{{target?.text}}</blockquote>
   <label>{{t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.","Only the author sees this until publication.")}}<textarea required maxlength="1000" v-model="draft"/></label>
   <p role="alert" v-if="error">{{error}}</p>
   <button class="add-action" :disabled="busy||!draft.trim()">{{t("ثبت پاسخ","Save reply")}}</button>
  </form>
 </Overlay>
</section>
</template>
