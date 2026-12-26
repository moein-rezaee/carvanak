<script setup>
import { watch, useId, ref, nextTick } from "vue";
const props = defineProps({ items: Array, label: String });
const index = defineModel({ default: 0 }),
  id = useId(),
  bar = ref();
watch(()=>props.items.length,n=>{
  if(index.value>=n)index.value=Math.max(0,n-1)
})
function move(e) {
  const n = props.items.length,
    step = getComputedStyle(bar.value).direction === "rtl" ? -1 : 1;
  const i = {
    Home: 0,
    End: n - 1,
    ArrowRight: (index.value + n + step) % n,
    ArrowLeft: (index.value + n - step) % n,
  }[e.key];
  if (i === undefined) return;
  e.preventDefault();
  index.value = i;
  nextTick(() => bar.value.children[i].focus());
}
</script>
<template>
  <div>
    <div
      role="tablist"
      class="ck-tabs"
      :aria-label="label"
      ref="bar"
      @keydown="move"
    >
      <button
        type="button"
        v-for="(item, i) in items"
        :key="item"
        :id="id + '-tab' + i"
        role="tab"
        :aria-controls="id + '-panel' + i"
        :aria-selected="index === i"
        :tabindex="index === i ? 0 : -1"
        @click="index = i"
      >
        {{ item }}
      </button>
    </div>
    <div
      v-for="(item, i) in items"
      :key="item"
      role="tabpanel"
      :hidden="index !== i"
      tabindex="0"
      :id="id + '-panel' + i"
      :aria-labelledby="id + '-tab' + i"
    >
      <slot v-if="index === i" :index="i" />
    </div>
  </div>
</template>
