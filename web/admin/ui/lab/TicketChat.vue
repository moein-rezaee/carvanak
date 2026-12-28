<script setup>
import { ref, nextTick, onUnmounted } from "vue";
import Button from "../Button.vue";
import MessageComposer from "../MessageComposer.vue";
import Choice from "./Choice.vue";
const text = ref(""),
  files = ref([]),
  closed = ref(false),
  offline = ref(false),
  reply = ref(),
  feed = ref(),
  busy = ref(false);
const messages = ref([
  { body: "سلام، امکان تغییر نشانی سفارش هست؟", time: "۱۰:۱۲", author: "سارا" },
  {
    body: "بله، لطفاً نشانی جدید را همین‌جا بفرستید.",
    time: "۱۰:۱۵",
    author: "شما",
    state: "خوانده شد",
  },
]);
const urls = [];
let timer;
function deliver(m) {
  busy.value = true;
  m.state = "در حال ارسال";
  timer = setTimeout(() => {
    busy.value = false;
    m.state = offline.value ? "ارسال نشد" : "ارسال شد";
  }, 450);
}
async function send() {
  if (!text.value.trim() || busy.value || closed.value) return;
  messages.value.push({
    body: text.value,
    quote: reply.value?.body,
    time: new Date().toLocaleTimeString("fa", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    author: "شما",
    attachments: files.value.map((f) => {
      let url = URL.createObjectURL(f);
      urls.push(url);
      return { name: f.name, url };
    }),
  });
  deliver(messages.value.at(-1));
  text.value = "";
  files.value = [];
  reply.value = null;
  await nextTick();
  feed.value.scrollTop = feed.value.scrollHeight;
}
onUnmounted(() => {
  clearTimeout(timer);
  urls.forEach((url) => URL.revokeObjectURL(url));
});
</script>
<template>
  <div class="suite chat">
    <div class="between">
      <b>تغییر نشانی · تیکت ۲۴۱</b
      ><Button variant="soft" :disabled="busy" @click="closed = !closed">{{
        closed ? "بازگشایی" : "بستن تیکت"
      }}</Button>
    </div>
    <div role="log" aria-label="گفت‌وگو" ref="feed">
      <article
        v-for="(m, i) in messages"
        :key="i"
        :class="{ mine: m.author === 'شما' }"
      >
        <small>{{ m.author }} · {{ m.time }}</small>
        <blockquote v-if="m.quote">{{ m.quote }}</blockquote>
        <p dir="auto">{{ m.body }}</p>
        <a
          v-for="file in m.attachments"
          :key="file.url"
          :href="file.url"
          :download="file.name"
          ><bdi>{{ file.name }}</bdi></a
        >
        <div class="between">
          <small>{{ m.state }}</small
          ><button
            v-if="m.state === 'ارسال نشد' && !closed"
            :disabled="busy"
            @click="deliver(m)"
          >
            تلاش مجدد</button
          ><button v-else-if="!closed" @click="reply = m">پاسخ</button>
        </div>
      </article>
    </div>
    <template v-if="!closed"
      ><div v-if="reply" class="between">
        <small>پاسخ به {{ reply.author }} · {{ reply.body.slice(0, 40) }}</small
        ><button @click="reply = null">لغو پاسخ</button>
      </div>
      <MessageComposer
        v-model="text"
        v-model:files="files"
        :t="(fa) => fa"
        :busy="busy"
        @send="send"
      />
      <Choice kind="switch" v-model="offline"
        >شبیه‌سازی قطع ارتباط</Choice
      ></template
    >
    <output v-else>تیکت بسته است. برای ارسال پاسخ آن را باز کنید.</output>
  </div>
</template>
