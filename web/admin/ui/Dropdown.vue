<script setup>
import { ref, onMounted, onUnmounted, useId } from "vue";
const root = ref(),
  trigger = ref(),
  open = ref(false),
  id = useId();
function close() {
  open.value = false;
  trigger.value.focus();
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
    @keydown.esc.stop="close"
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
