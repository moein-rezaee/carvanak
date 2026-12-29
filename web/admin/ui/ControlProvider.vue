<script setup>
import { provide, ref } from "vue";
import { ConfigProvider, TooltipProvider, ToastProvider } from "reka-ui";
import icons from "../../preview/icons.js";
import { extendIcons } from "./extend-icons.js";
defineProps({ dark: Boolean, dir: { default: "rtl" } });
provide("carvanak-icons", extendIcons({ ...icons }));
const root = ref();
</script>
<template>
  <div
    ref="root"
    class="ck-root ds-v1"
    data-mode="admin"
    :class="{ dark }"
    :dir="dir"
  >
    <ConfigProvider :dir="dir" :teleport-to="root"
      ><TooltipProvider :delay-duration="350"
        ><ToastProvider label="پیام">
          <div class="ck-surface">
            <slot />
          </div> </ToastProvider></TooltipProvider
    ></ConfigProvider>
  </div>
</template>
