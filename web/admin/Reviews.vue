<script setup lang="ts">
import RowAction from "./ui/RowAction.vue"
import { onMounted,onUnmounted,ref } from "vue";
const { t } = defineProps<{ t: (a: string, b: string) => string }>();
const answers=ref<Record<string,string>>({})
type Entry = { author?:string; id: string; text: string; item: string };
const rows = ref<Entry[]>([]),
  items = ref<{ name: string; code: string }[]>([]),
  busy = ref(false),
  message = ref("");
const subject=ref(""),product=ref({title:"",image:""})
async function route(){
 const [name,query]=location.hash.slice(1).split("?")
 if(name!=="reviews")return
 const id=new URLSearchParams(query).get("item")||""
 subject.value=id
 product.value={title:"",image:""}
 load()
 if(id)try{
   const res=await fetch("/api/v1/catalog/variants?preview="+encodeURIComponent(id))
   if(!res.ok)return
   const row=(await res.json()).rows?.find((r:any)=>r.item.id===id)
   if(row&&id===subject.value)product.value={title:row.item.title,image:row.images?.[0]?.url}
 }catch{}
}
onMounted(()=>{window.addEventListener("hashchange",route);route()})
onUnmounted(()=>window.removeEventListener("hashchange",route))
async function load(id = "", approve = false) {
  if (busy.value && id) return;
  const key=subject.value;
  busy.value = true;
  message.value = "";
  try {
    const path = "/checkout/api/moderation";
    if (id) {
      const r = await fetch(path + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify({ approve,reply:approve?answers.value[id]:undefined }),
      });
      if (!r.ok) throw Error();
    }
    const r = await fetch(path+"?authors=1&item="+encodeURIComponent(key));
    if(key!==subject.value)return;
    if (!r.ok) throw Error();
    const v = await r.json();
    rows.value = v.reviews;
    items.value = v.items;
    if(!key)window.dispatchEvent(new CustomEvent("reviews-count",{detail:rows.value.length}))
    if (!rows.value.length)
      message.value = t("صف بررسی خالی است.", "Queue empty.");
  } catch {
    message.value = t("فهرست را دوباره دریافت کنید.", "Please reload.");
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <section id="reviews">
    <h2>{{ t("بررسی دیدگاه‌ها", "Review moderation") }}</h2>
    <button :disabled="busy" @click="load()">
      {{ t("دریافت دیدگاه‌ها", "Load pending reviews") }}
    </button>
    <p role="status">{{ message }}</p>
    <div v-if="subject" class="subject-heading"><img v-if="product.image" :src="product.image" alt="" width="58" height="58"><strong>{{product.title}}</strong><a href="#products">{{t("بازگشت به کالاها","Products")}}</a></div>
    <p v-if="subject&&!busy&&rows.length&&!rows.some(r=>r.item===subject)">{{t("موردی در صف این کالا نیست.","No pending entries for this product.")}}</p>
    <template v-for="(row,i) in rows" :key="row.id">
     <article class="moderation" v-if="!subject||(row.item===subject)">
      <div><strong>{{items[i]?.name}}</strong><p>{{row.author||t("مشتری","Customer")}}</p><blockquote dir="auto">{{row.text}}</blockquote><textarea v-model="answers[row.id]" maxlength="1000" :aria-label="t('پاسخ فروشگاه','Store reply')" :placeholder="t('پاسخ اختیاری همراه با انتشار','Optional reply on approval')"/></div>
      <RowAction icon="badge-check" tone="success" :label="t('انتشار','Publish')" :disabled="busy" @click="load(row.id,true)"/>
      <RowAction icon="trash" tone="danger" :label="t('رد','Decline')" :disabled="busy" @click="load(row.id,false)"/>
     </article>
    </template>
  </section>
</template>
