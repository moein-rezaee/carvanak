<script setup>
import { onBeforeUnmount, ref, watch, useId } from "vue";
defineProps({ title: String, drawer: Boolean });
const open = defineModel({ default: false }),
  el = ref(),
  id = useId();
let previous
onBeforeUnmount(()=>{if(el.value?.open)el.value.close()})
watch(
  [open, el],
  ([visible, d]) => {
    if(!d)return
    if(visible&&!d.open){previous=document.activeElement;d.showModal()}
    else if(!visible&&d.open)d.close()
  },
  { flush: "post" },
);
</script>
<template>
  <dialog
    ref="el"
    class="ck-overlay"
    :class="{ 'ck-drawer': drawer }"
    :aria-labelledby="id"
    @close="open = false; previous?.focus()"
    @click.self="el.close()"
  >
    <div>
      <div class="between">
        <h2 :id="id">{{ title }}</h2>
        <button
          type="button"
          class="icon"
          aria-label="بستن"
          @click.stop="el.close()"
          @mousedown.prevent
        >
          ×
        </button>
      </div>
      <slot />
    </div>
  </dialog>
</template>
