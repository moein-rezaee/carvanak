<script setup>
import {defaults} from "./Toast.options.js";

import {
  ToastRoot,
  ToastViewport,
  ToastClose,
  ToastDescription,
} from "reka-ui";
defineProps({ message: String, tone: {type:String,default:defaults.tone}, duration: {type:Number,default:defaults.duration} });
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
