<script setup>
import Glyph from "./Glyph.vue";
import { watch, ref, onUnmounted } from "vue";
const props = defineProps({
  label: { default: "جست‌وجو" },
  clearLabel: String,
  placeholder: String,
  name: String,
  inputId: String,
  icon: { default: true },
  delay: { default: 250 },
});
const value = defineModel({ default: "" }),
  draft = ref(value.value), field = ref();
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
  <div class="ck-search ck-search-field" @click="field.focus()"
    ><slot><Glyph v-if="icon" name="search" :size="17" /></slot><input
      ref="field" :name="name" :id="inputId" type="search" autocomplete="off" enterkeyhint="search"
      v-model="draft"
      :aria-label="label"
      :placeholder="placeholder || label"
      @input="schedule"
      @keydown.enter.prevent="commit"
      @keydown.esc.prevent="reset"
  /><button v-if="clearLabel && draft" type="button" class="clear-query" :aria-label="clearLabel" @click="reset();field.focus()"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div>
</template>
<style scoped>
/* The wrapper owns the entire surface, including the icon and clear action. */
.ck-search.ck-search-field:focus-within {
  outline: none;
  border: 0;
  box-shadow: none;
  background: var(--ck-field-active, color-mix(in srgb, var(--ink) 10%, var(--soft)));
}
.ck-search.ck-search-field > input[type="search"]:is(:enabled,:focus,:hover) {
  appearance: none;
  background: transparent;
  padding: 0;
  border: 0;
  outline: none;
  box-shadow: none;
}
@media (forced-colors: active) {
  .ck-search.ck-search-field:focus-within { outline: 2px solid Highlight; }
}
</style>
