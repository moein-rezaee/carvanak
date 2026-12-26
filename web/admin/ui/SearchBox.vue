<script setup>
import { watch, ref, onUnmounted } from "vue";
const props = defineProps({
  label: { default: "جست‌وجو" },
  delay: { default: 250 },
});
const value = defineModel({ default: "" }),
  draft = ref(value.value);
let timer;
watch(value, (v) => {
  clearTimeout(timer);
  draft.value = v;
});
function commit() {
  clearTimeout(timer);
  value.value = draft.value;
}
function reset() {
  draft.value = "";
  commit();
}
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(commit, props.delay);
}
onUnmounted(() => clearTimeout(timer));
</script>
<template>
  <label class="ck-search"
    ><slot /><input
      type="search" autocomplete="off" enterkeyhint="search"
      v-model="draft"
      :aria-label="label"
      :placeholder="label"
      @input="schedule"
      @keydown.enter.prevent="commit"
      @keydown.esc.prevent="reset"
  /></label>
</template>
