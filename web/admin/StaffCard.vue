<script setup>
import {ref,onMounted} from "vue"
import Overlay from "./ui/Overlay.vue"
import {send} from "./operations"
const {t,owner}=defineProps(["t","owner"])
const card=ref(),draft=ref({}),open=ref(false),busy=ref(false),error=ref("")
const endpoint="/admin/api/me"
onMounted(async()=>{try{card.value=await send(endpoint)}catch{error.value=t("بارگیری نمایه ممکن نشد.","Could not load profile.")}})
async function save(){
 if(busy.value)return
 busy.value=true
 try{
  const v={name:draft.value.name.trim(),phone:draft.value.phone.replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)&15).trim()}
  await send(endpoint,"put",v)
  card.value=v;open.value=false
 }catch{error.value=t("نام و شماره تماس را بررسی کنید.","Check your details.")}
 finally{busy.value=false}
}
</script>
<template>
<button class="profile-button" :title="error||t('نمایهٔ من','My profile')" :disabled="!card" @click="draft={...card};error='';open=true">
 <span class="avatar">{{card?.name?.slice(0,1)||(owner?'م':'ه')}}</span>
 <span><b>{{card?.name||(owner?t("مدیر فروشگاه","Owner"):t("همکار","Staff"))}}</b><bdi v-if="card?.phone">{{card.phone}}</bdi></span>
</button>
<Overlay v-model="open" :title="t('نمایهٔ من','My profile')">
 <form class="staff-card-form" @submit.prevent="save">
  <label>{{t("نام و نام خانوادگی","Full name")}}<input v-model="draft.name" maxlength="90" autocomplete="name"></label>
  <label>{{t("شماره تماس","Phone")}}<input v-model="draft.phone" type="tel" dir="ltr" maxlength="20" autocomplete="tel"></label>
  <p v-if="error" role="alert">{{error}}</p>
  <button :disabled="busy">{{t("ذخیره","Save")}}</button>
 </form>
</Overlay>
</template>
