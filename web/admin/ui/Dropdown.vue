<script setup>
import { nextTick, ref, onMounted, onUnmounted, useId } from "vue";
const root = ref(),
  trigger = ref(),
  open = ref(false),
  id = useId();
function close() {
  open.value = false;
  trigger.value.focus();
}
async function move(e){
  if(!["ArrowUp","ArrowDown","Home","End"].includes(e.key))return
  if(e.target.matches("input,textarea,select"))return
  e.preventDefault()
  open.value=true
  await nextTick()
  const items=[...document.getElementById(id).querySelectorAll('button:enabled,a[href]')].filter(el=>el.getClientRects().length)
  if(!items.length)return
  const i=items.indexOf(document.activeElement)
  const next=e.key==="Home"?0:e.key==="End"?items.length-1:e.key==="ArrowDown"?(i+1)%items.length:i<=0?items.length-1:i-1
  items[next].focus()
}
function outside(e) {
  if (!root.value.contains(e.target)) open.value = false;
}
onMounted(() => document.addEventListener("pointerdown", outside));
onUnmounted(() => document.removeEventListener("pointerdown", outside));
</script>
<template>
  <div
    ref="root"
    class="ck-dropdown"
    @keydown="move" @keydown.esc.stop="close"
    @focusout="
      (e) => {
        if (!root.contains(e.relatedTarget)) open = false;
      }
    "
  >
    <button
      type="button"
      ref="trigger"
      class="btn outline"
      :aria-controls="id"
      :aria-expanded="open"
      @click="open = !open"
    >
      <slot name="label" />⌄
    </button>
    <div v-show="open" :id="id"><slot :close="close" /></div>
  </div>
</template>
