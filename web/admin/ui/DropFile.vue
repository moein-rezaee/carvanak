<script setup>
import {ref} from "vue"
import Glyph from "./Glyph.vue"
const p=defineProps({label:String,accept:String,disabled:Boolean,limit:Number,max:{type:Number,default:1}})
const file=defineModel()
const input=ref(),over=ref(false),error=ref("")
const fa=document.documentElement.lang==="fa"
function pick(files){
 error.value=""
 if(p.max===1)file.value=null
 if(!files?.length)return
 if(p.max>1){
  const next=[...(file.value||[]),...files]
  if(next.length>p.max)error.value=fa?"حداکثر "+p.max.toLocaleString("fa")+" فایل":"Up to "+p.max+" files"
  else if(next.some(f=>!f.size||f.size>(p.limit||(f.type.startsWith("image/")?12:64)*1048576)))error.value=fa?"اندازهٔ فایل نامعتبر است.":"Invalid file size."
  else file.value=next
  input.value.value=""
  return
 }
 const f=files[0]
 if(files.length!==1)error.value=fa?"هر بار یک فایل انتخاب کنید.":"Choose one file."
 else if(p.accept&&!p.accept.split(",").some(s=>s.startsWith(".")?f.name.toLowerCase().endsWith(s):s===f.type))error.value=fa?"نوع فایل مجاز نیست.":"Unsupported type."
 else if(f.size>(p.limit||(f.type.startsWith("image/")?12:64)*1048576))error.value=fa?"حجم فایل بیش از حد مجاز است.":"File too large."
 else file.value=f
 input.value.value=""
}
</script>
<template>
<div class="drop-file" :class="{over}" @dragover.prevent="over=!disabled" @dragleave="over=false" @drop.prevent="over=false; if(!disabled)pick($event.dataTransfer.files)">
 <input hidden ref="input" type="file" :multiple="max>1" :accept="accept" :disabled="disabled" @change="pick($event.target.files)">
 <button type="button" class="drop-target" :disabled="disabled" @click="input.click()">
  <svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"/><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"/><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"/><circle cx="48" cy="36" r="15" fill="var(--bg)"/><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"/></svg>
  <span><strong>{{max===1&&file?file.name:label}}</strong><small>{{max===1&&file?Math.ceil(file.size/1024).toLocaleString(fa?'fa':'en')+' KiB':fa?'فایل را اینجا رها کنید یا برای انتخاب کلیک کنید':'Drop a file or click to browse'}}</small></span>
 </button>
 <div v-if="max>1&&file?.length" class="queued-files"><button v-for="(item,i) in file" :key="i" type="button" :disabled="disabled" @click="file=file.filter((_,idx)=>idx!==i)" :aria-label="(fa?'حذف ':'Remove ')+item.name"><bdi>{{item.name}}</bdi><Glyph name="trash"/></button></div>
 <button v-if="max===1&&file" type="button" class="row-action danger" :aria-label="fa?'برداشتن فایل':'Remove file'" :disabled="disabled" @click="file=null"><Glyph name="trash"/></button>
 <small v-if="error" role="alert">{{error}}</small>
</div>
</template>
