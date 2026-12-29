<script setup>
import { ref } from "vue";
import TimePicker from "./TimePicker.vue";
import Choice from "./Choice.vue";
import MessageComposer from "../MessageComposer.vue";
defineProps({ id: String });
const text = ref(""),
  files = ref([]),
  sent = ref(""),
  tall = ref(false);
function send() {
  sent.value = [text.value, ...files.value.map((f) => f.name)].join(" · ");
  text.value = "";
  files.value = [];
}
</script>
<template>
  <div class="lab-special" :class="{ tall }">
    <template v-if="id === 'composer'">
      <Choice kind="switch" v-model="tall">کادر چندخطی</Choice>
      <p role="status" dir="auto">{{ sent }}</p>
      <MessageComposer :tall="tall"
        v-model="text"
        v-model:files="files"
        :t="(fa) => fa"
        @send="send"
      />
      <small
        >ارسال محلی با Ctrl + Enter · {{ text.length.toLocaleString("fa") }} از
        ۲٬۰۰۰</small
      >
    </template>
    <TimePicker show-modes v-else />
  </div>
</template>
