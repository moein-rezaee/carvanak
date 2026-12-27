<script setup>
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "reka-ui";
defineProps({ title: String, drawer: Boolean });
const open = defineModel();
let trigger;
function remember() {
  trigger = document.activeElement;
}
function restore(event) {
  if (trigger?.isConnected) {
    event.preventDefault();
    trigger.focus();
  }
}
</script>
<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay class="lab-mask" />
      <DialogContent
        class="lab-dialog"
        :class="{ 'lab-drawer': drawer }"
        :aria-describedby="undefined"
        @open-auto-focus="remember"
        @close-auto-focus="restore"
      >
        <div class="between">
          <DialogTitle>{{ title }}</DialogTitle
          ><DialogClose aria-label="بستن">×</DialogClose>
        </div>
        <slot />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
