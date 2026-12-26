<script setup>
import { onMounted,ref } from "vue";
import {workspace} from "./workspace";
const bar=ref(),search=ref(),active=ref("پیشخوان");
onMounted(()=>{
 const mark=workspace(bar.value,search.value,fa=>fa,"lab.nav")
 mark("#overview")
 bar.value.addEventListener("click",e=>{
  const a=e.target.closest("a")
  if(a){e.preventDefault();mark(a.hash);active.value=a.textContent}
 })
})
</script>
<template>
<div class="workspace-story">
<label>جست‌وجوی بخش‌ها<input ref="search" type="search" placeholder="مثلاً سفارش یا تیکت"></label>
<nav class="workbar" ref="bar" aria-label="نمونهٔ پیمایش مدیریت">
<a href="#overview">پیشخوان</a><a href="#orders">سفارش‌ها</a><a href="#payments">پرداخت‌ها</a><a href="#products">محصولات</a><a href="#inventory">موجودی</a><a href="#support">تیکت‌ها</a><a href="#navigation">فهرست‌ها</a><a href="#locations">کشورها</a><a href="#provinces">استان‌ها</a><a href="#cities">شهرها</a></nav>
<p role="status">بخش انتخاب‌شده · {{active}}</p></div>
</template>
