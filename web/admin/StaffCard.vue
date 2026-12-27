<script setup>
import {ref,onMounted} from "vue"
import Glyph from "./ui/Glyph.vue"
import Overlay from "./ui/Overlay.vue"
import {send} from "./operations"
const {t,owner}=defineProps(["t","owner"])
const card=ref(),draft=ref({}),open=ref(false),busy=ref(false),error=ref("")
const endpoint="/admin/api/me"
async function load(){error.value="";try{card.value=await send(endpoint)}catch{error.value=t("بارگیری نمایه ممکن نشد.","Could not load profile.")}}
onMounted(load)
async function photo(event){
 const f=event.target.files[0]
 event.target.value=""
 if(!f)return
 busy.value=true;error.value=""
 let img
 try{
  if(f.size>8388608||!["image/png","image/jpeg","image/webp"].includes(f.type))throw Error()
  img=await createImageBitmap(f)
  const c=document.createElement("canvas"),n=Math.min(img.width,img.height)
  c.width=c.height=256
  const ctx=c.getContext("2d")
  ctx.fillStyle="#fff";ctx.fillRect(0,0,256,256)
  ctx.drawImage(img,(img.width-n)/2,(img.height-n)/2,n,n,0,0,256,256)
  draft.value.portrait=c.toDataURL("image/jpeg",.88).split(",")[1]
 }catch{error.value=t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.","Choose an image up to 8 MiB.")}
 finally{img?.close();busy.value=false}
}
async function save(){
 if(busy.value)return
 busy.value=true
 try{
  const v={name:(draft.value.name||"").trim(),phone:(draft.value.phone||"").replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)&15).trim()}
  if(draft.value.portrait!==card.value.portrait)v.portrait=draft.value.portrait
  await send(endpoint,"put",v)
  card.value=await send(endpoint);open.value=false
 }catch{error.value=t("نام و شماره تماس را بررسی کنید.","Check your details.")}
 finally{busy.value=false}
}
</script>
<template>
<button class="profile-button" aria-haspopup="dialog" :aria-label="t('نمایهٔ من','My profile')+' '+(card?.name||'')" :disabled="!card&&!error" @click="card ? (draft={...card},error='',open=true) : load()">
 <img v-if="card?.portrait" class="staff-photo" :src="'data:image/jpeg;base64,'+card.portrait" alt="">
 <Glyph v-else class="staff-placeholder" name="user-round" :size="24"/>
 <span>{{!card && error ? t("تلاش دوباره","Retry") : t("نمایهٔ من","My profile")}}</span>
</button>
<Overlay v-model="open" :title="t('نمایهٔ من','My profile')">
 <form class="staff-card-form" @submit.prevent="save">
  <div class="portrait-editor">
   <img v-if="draft.portrait" class="staff-photo" :src="'data:image/jpeg;base64,'+draft.portrait" alt="">
   <Glyph v-else class="staff-placeholder" name="user-round" :size="32"/>
   <input hidden ref="photoInput" type="file" accept="image/png,image/jpeg,image/webp" @change="photo">
   <button type="button" :disabled="busy" @click="$refs.photoInput.click()">{{t("انتخاب عکس","Choose photo")}}</button>
   <button type="button" v-if="draft.portrait" :disabled="busy" @click="draft.portrait=''">{{t("حذف عکس","Remove photo")}}</button>
  </div>
  <label>{{t("ایمیل ورود","Sign-in email")}}<input type="email" dir="ltr" readonly :value="draft.email"></label>
  <label>{{t("نقش","Role")}}<input readonly :value="owner?t('مالک','Owner'):draft.role"></label>
  <label>{{t("نام و نام خانوادگی","Full name")}}<input v-model="draft.name" maxlength="90" autocomplete="name"></label>
  <label>{{t("شماره تماس","Phone")}}<input v-model="draft.phone" type="tel" dir="ltr" maxlength="20" autocomplete="tel"></label>
  <p v-if="error" role="alert">{{error}}</p>
  <button :disabled="busy">{{t("ذخیره","Save")}}</button>
 </form>
</Overlay>
</template>
