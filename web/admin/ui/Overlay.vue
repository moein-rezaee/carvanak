<script setup>
import { ref, watch, useId } from "vue";
defineProps({ title: String, drawer: Boolean });
const open = defineModel({ default: false }),
  el = ref(),
  id = useId();
watch(
  [open, el],
  ([visible, d]) => {
    if (d) visible ? d.showModal() : d.close();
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
    @close="open = false"
    @click.self="el.close()"
  >
    <div>
      <div class="between">
        <h2 :id="id">{{ title }}</h2>
        <button
          type="button"
          class="icon"
          aria-label="بستن"
          @click="el.close()"
        >
          ×
        </button>
      </div>
      <slot />
    </div>
  </dialog>
</template>
