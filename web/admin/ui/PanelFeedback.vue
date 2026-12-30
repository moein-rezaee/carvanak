<script setup>
import { ToastProvider } from "reka-ui";
import { ref, provide } from "vue";
import Toast from "./lab/Toast.vue";
import { feedbackKey } from "./panelErrors.js";

const queue = ref([]);
let serial = 0;
provide(feedbackKey, (message) => {
  if (!message || queue.value.some((entry) => entry.message === message))
    return;
  queue.value.push({ message, id: ++serial });
});
</script>

<template>
  <ToastProvider label="پیام">
    <slot />
    <Teleport to="body">
      <div class="panel-feedback" dir="rtl">
        <Toast
          v-if="queue.length"
          :key="queue[0].id"
          :message="queue[0].message"
          tone="danger"
          :duration="5500"
          @dismiss="queue.shift()"
        />
      </div>
    </Teleport>
  </ToastProvider>
</template>

<style>
.panel-feedback .lab-toasts {
  position: fixed;
  inset-block-end: 20px;
  inset-inline-end: 20px;
  z-index: 120;
  max-width: min(390px, calc(100vw - 40px));
  list-style: none;
  padding: 0;
  margin: 0;
  pointer-events: auto;
}
.panel-feedback .lab-toast {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--radius, 8px);
  background: var(--danger-soft);
  color: var(--danger-text);
  font: inherit;
  font-size: 14px;
  line-height: 1.75;
  overflow-wrap: anywhere;
}
.panel-feedback .lab-toast button {
  background: transparent;
  color: inherit;
  border: 0;
  font: inherit;
  font-size: 18px;
  cursor: pointer;
  min-width: 28px;
  min-height: 28px;
}
</style>
