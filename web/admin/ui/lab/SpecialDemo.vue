<script setup>
import { ref, computed } from "vue";
import { TimeFieldRoot, TimeFieldInput } from "reka-ui";
import { Time } from "@internationalized/date";
import Choice from "./Choice.vue";
import MessageComposer from "../MessageComposer.vue";
import Button from "../Button.vue";
import ComboBox from "./ComboBox.vue";
import Overlay from "./Overlay.vue";
defineProps({ id: String });
const text = ref(""),
  files = ref([]),
  sent = ref(""),
  tall = ref(false),
  time = ref();
function setTime(h, m) {
  time.value = new Time(h, m);
}
function now() {
  const d = new Date();
  setTime(d.getHours(), d.getMinutes());
}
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
      <MessageComposer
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
    <template v-else-if="id === 'time'">
      <span id="hour-label">ساعت انتشار</span>
      <TimeFieldRoot
        v-model="time"
        aria-labelledby="hour-label"
        dir="ltr"
        locale="en-GB"
        :hour-cycle="24"
        class="lab-hour"
        v-slot="{ segments }"
      >
        <TimeFieldInput
          v-for="part in segments"
          :key="part.part"
          :part="part.part"
          >{{ part.value }}</TimeFieldInput
        >
      </TimeFieldRoot>
      <Button variant="ghost" @click="time = undefined">پاک کردن</Button>
      <div class="row time-preset">
        <Button variant="soft" @click="now">اکنون</Button
        ><Button
          v-for="h in [8, 12, 16, 20]"
          :key="h"
          variant="ghost"
          @click="setTime(h, 0)"
          ><bdi dir="ltr">{{ String(h).padStart(2, "0") }}:00</bdi></Button
        >
      </div>
    </template>
  </div>
</template>
