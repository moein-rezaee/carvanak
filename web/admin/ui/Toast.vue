<script setup>
import {onBeforeUnmount, watch, ref} from "vue"
import {Notice} from "./parts"
const props=defineProps({message:String,tone:{type:String,default:"info"},duration:{type:Number,default:0}})
const emit=defineEmits(["dismiss"])
const hovered=ref(false),focused=ref(false)
let timer
function dismiss(){clearTimeout(timer);hovered.value=focused.value=false;emit("dismiss")}
watch(()=>[props.message,props.duration,props.tone,hovered.value,focused.value],()=>{
 clearTimeout(timer)
 if(props.message&&props.duration>0&&!hovered.value&&!focused.value)timer=setTimeout(dismiss,props.duration)
},{immediate:true})
onBeforeUnmount(()=>clearTimeout(timer))
</script>
<template>
 <Notice v-if="message" toast :tone="tone" @dismiss="dismiss" @mouseenter="hovered=true" @mouseleave="hovered=false" @focusin="focused=true" @focusout="focused=false" @keydown.esc="dismiss">{{message}}</Notice>
</template>
