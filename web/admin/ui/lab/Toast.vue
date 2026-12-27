<script setup>
import {
  ToastRoot,
  ToastViewport,
  ToastClose,
  ToastDescription,
} from "reka-ui";
defineProps({ message: String, tone: String, duration: Number });
defineEmits(["dismiss"]);
</script>
<template>
  <ToastRoot
    :duration="duration || Infinity"
    class="lab-toast"
    :data-tone="tone"
    @update:open="!$event && $emit('dismiss')"
  >
    <ToastDescription>{{ message }}</ToastDescription>
    <ToastClose aria-label="بستن">×</ToastClose>
  </ToastRoot>
  <ToastViewport class="lab-toasts" />
</template>
