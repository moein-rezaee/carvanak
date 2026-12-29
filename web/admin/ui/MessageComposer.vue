<script setup>
import {ref} from "vue"
import Glyph from "./Glyph.vue"
const p=defineProps({busy:Boolean,t:{type:Function,default:(fa)=>fa},maxFiles:{type:Number,default:5},maxMB:{type:Number,default:8},maxLength:{type:Number,default:2000},tall:Boolean})
const text=defineModel({default:""}),files=defineModel("files",{default:()=>[]})
const emit=defineEmits(["send"])
const input=ref(),error=ref("")
function pick(){
 const next=[...(files.value||[]),...input.value.files]
 input.value.value=""
 error.value=""
 if(next.length>p.maxFiles||next.some(f=>!f.size||f.size>p.maxMB*1048576)){
  error.value=p.t(`تا ${p.maxFiles.toLocaleString("fa")} فایل غیرخالی، هرکدام تا ${p.maxMB.toLocaleString("fa")} مگابایت.`,`Up to ${p.maxFiles} files, ${p.maxMB} MiB each.`)
  return
 }
 files.value=next
}
</script>
<template>
<form class="composer" :class="{tall}" @submit.prevent="emit('send')">
 <p v-if="error" role="alert">{{error}}</p>
 <div v-if="files?.length" class="queued-files">
  <button v-for="(f,i) in files" type="button" :disabled="busy" :key="i" :aria-label="t('حذف ','Remove ')+f.name" @click="files=files.filter((_,k)=>i!==k);error=''"><bdi>{{f.name}}</bdi><Glyph name="x" :size="15"/></button>
 </div>
 <div class="write-bar">
  <button class="send-message" :disabled="busy||!text.trim()" :aria-label="t('ارسال','Send')"><Glyph name="send"/></button>
  <textarea v-model="text" dir="auto" rows="1" :maxlength="maxLength" required :disabled="busy" :aria-label="t('متن پیام','Message')" :placeholder="t('پیام بنویسید…','Write a message…')" @keydown.ctrl.enter.prevent="!busy&&text.trim()&&emit('send')"/>
  <input hidden ref="input" :disabled="busy" type="file" multiple @change="pick">
  <button type="button" :disabled="busy" :aria-label="t('افزودن پیوست','Attach files')" @click="input.click()"><Glyph name="paperclip"/></button>
 </div>
</form>
</template>
