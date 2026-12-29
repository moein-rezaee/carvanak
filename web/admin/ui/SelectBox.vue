<script setup>
import {onMounted,onUpdated,ref,shallowRef,nextTick} from "vue"
import ComboBox from "./lab/ComboBox.vue"
const root=ref(), items=shallowRef([]), current=ref(), caption=ref(""), disabled=ref(false), mandatory=ref(false)
let snapshot=""
function sync(){
 const el=root.value?.querySelector("select")
 if(!el)return
 const options=Array.from(el.options,(o,value)=>({label:o.label,value,disabled:o.disabled}))
 const key=JSON.stringify(options)
 if(key!==snapshot){items.value=options;snapshot=key}
 current.value=el.selectedIndex<0?null:el.selectedIndex
 disabled.value=el.disabled
 mandatory.value=el.required&&!el.value
 const parent=el.closest("label")
 caption.value=el.getAttribute("aria-label")||parent?.firstChild?.textContent?.trim()||el.name||"انتخاب"
}
function select(index){
 const el=root.value.querySelector("select")
 el.selectedIndex=index
 el.dispatchEvent(new Event("change",{bubbles:true}))
 nextTick(sync)
}
onMounted(sync)
onUpdated(sync)
</script>
<template>
<span class="choice" ref="root">
 <span hidden @change="sync" @invalid.capture.prevent="root.querySelector('input')?.focus()"><slot/></span>
 <ComboBox :label="caption" :options="items" :disabled="disabled" :required="mandatory" :searchable="items.length>6" :grouped="false" :clearable="false" :model-value="current" @update:model-value="select"/>
</span>
</template>
