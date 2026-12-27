<script setup>
import {ref} from "vue"
import Glyph from "./Glyph.vue"
const p=defineProps(["busy","t"])
const text=defineModel(),files=defineModel("files")
const emit=defineEmits(["send"])
const input=ref(),error=ref("")
function pick(){
 const next=[...(files.value||[]),...input.value.files]
 input.value.value=""
 error.value=""
 if(next.length>5||next.some(f=>!f.size||f.size>8388608)){
  error.value=p.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.","Up to five files, 8 MiB each.")
  return
 }
 files.value=next
}
</script>
<template>
<form class="composer" @submit.prevent="emit('send')">
 <p v-if="error" role="alert">{{error}}</p>
 <div v-if="files?.length" class="queued-files">
  <button v-for="(f,i) in files" type="button" :disabled="busy" :key="i" :aria-label="t('حذف ','Remove ')+f.name" @click="files=files.filter((_,k)=>i!==k);error=''"><bdi>{{f.name}}</bdi><Glyph name="x" :size="15"/></button>
 </div>
 <div class="write-bar">
  <button class="send-message" :disabled="busy||!text.trim()" :aria-label="t('ارسال','Send')"><Glyph name="send"/></button>
  <textarea v-model="text" dir="auto" rows="1" maxlength="2000" required :disabled="busy" :aria-label="t('متن پیام','Message')" :placeholder="t('پیام بنویسید…','Write a message…')" @keydown.ctrl.enter.prevent="!busy&&text.trim()&&emit('send')"/>
  <input hidden ref="input" :disabled="busy" type="file" multiple @change="pick">
  <button type="button" :disabled="busy" :aria-label="t('افزودن پیوست','Attach files')" @click="input.click()"><Glyph name="paperclip"/></button>
 </div>
</form>
</template>
