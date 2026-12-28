<script setup>
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "reka-ui";
defineProps({
  title: String,
  drawer: Boolean,
  header: { type: Boolean, default: true },
  close: { type: Boolean, default: true },
  footer: { type: Boolean, default: true },
  label: { type: String, default: "پنجره" },
});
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
        <div class="dialog-head" v-if="header && (title || close)">
          <DialogTitle v-if="title">{{ title }}</DialogTitle>
          <DialogClose v-if="close" aria-label="بستن">×</DialogClose>
        </div>
        <DialogTitle v-if="!header || !title" class="dialog-hidden">{{
          label
        }}</DialogTitle>
        <div class="dialog-body"><slot /></div>
        <div class="dialog-actions" v-if="footer && $slots.footer">
          <slot name="footer" />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
