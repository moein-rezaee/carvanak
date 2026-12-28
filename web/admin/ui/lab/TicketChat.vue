<script setup>
import { ref, computed, nextTick, onUnmounted } from "vue";
import Button from "../Button.vue";
import MessageComposer from "../MessageComposer.vue";
import Choice from "./Choice.vue";
import Tabs from "./Tabs.vue";
const role = ref(0),
  level = ref(0),
  feed = ref(),
  busy = ref(false),
  offline = ref(false);
function make(id, title, priority, body, unread = 1) {
  return {
    updated: id,
    id,
    title,
    priority,
    unread,
    text: "",
    reply: null,
    files: [],
    closed: false,
    messages: [{ body, time: "۱۰:۱۲", author: "مشتری" }],
  };
}
const clients = ref([
  {
    name: "سارا مهرابی",
    initials: "س م",
    tickets: [
      make(241, "تغییر نشانی", "فوری", "سلام، امکان تغییر نشانی سفارش هست؟", 0),
      make(235, "بازهٔ ارسال", "عادی", "چه ساعتی تحویل می‌دهید؟"),
    ],
  },
  {
    name: "امیر رضایی",
    initials: "ا ر",
    tickets: [
      make(247, "پیگیری پرداخت", "فوری", "پرداخت من هنوز در انتظار است."),
      make(209, "فاکتور", "عادی", "فاکتور را دریافت کردم.", 0),
    ],
  },
  {
    name: "لاله کریمی",
    initials: "ل ک",
    tickets: [make(228, "موجودی کالا", "عادی", "رنگ سبز موجود است؟")],
  },
]);
const user = ref(clients.value[0]),
  thread = ref(user.value.tickets[0]);
const prop = (k) =>
  computed({ get: () => thread.value[k], set: (v) => (thread.value[k] = v) });
const text = prop("text"),
  files = prop("files"),
  reply = prop("reply"),
  closed = prop("closed"),
  messages = prop("messages");
function selectTicket(t) {
  thread.value = t;
  t.unread = 0;
  nextTick(() => {
    feed.value.scrollTop = feed.value.scrollHeight;
  });
}
function selectUser(u) {
  user.value = u;
  level.value = 1;
  selectTicket(u.tickets[0]);
}
function changeRole(v) {
  for (const u of clients.value)
    for (const t of u.tickets) {
      t.drafts ??= {};
      t.drafts[role.value] = { text: t.text, files: t.files, reply: t.reply };
      Object.assign(t, t.drafts[v] || { text: "", files: [], reply: null });
    }
  role.value = v;
  selectUser(clients.value[0]);
  level.value = v;
}
const latest = (u) =>
  u.tickets.reduce((a, b) => (a.updated > b.updated ? a : b));
const count = (u) => u.tickets.reduce((n, t) => n + t.unread, 0);
const author = (m) => (m.author === "مشتری" ? user.value.name : "پشتیبانی");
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
  thread.value.updated = Date.now();
  messages.value.push({
    body: text.value,
    quote: reply.value?.body,
    time: new Date().toLocaleTimeString("fa", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    author: role.value ? "مشتری" : "پشتیبانی",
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
  <div class="suite ticket-desk">
    <div class="between">
      <Tabs
        :model-value="role"
        @update:model-value="changeRole"
        :items="['مدیر', 'کاربر']"
        label="نمای تیکت"
      /><Choice kind="switch" v-model="offline">شبیه‌سازی قطع ارتباط</Choice>
    </div>
    <div class="conversation">
      <div class="inbox" aria-label="فهرست پشتیبانی">
        <template v-if="!role && !level"
          ><strong>کاربران</strong>
          <button
            v-for="u in clients"
            :key="u.name"
            @click="selectUser(u)"
            :aria-pressed="user === u"
          >
            <i>{{ u.initials }}</i><b>{{ u.name }}</b
            ><em v-if="count(u)">{{ count(u).toLocaleString("fa") }}</em
            ><small>{{ latest(u).messages.at(-1).body }}</small
            ><span
              >{{ u.tickets.length.toLocaleString("fa") }} تیکت ·
              {{ latest(u).priority }}</span
            >
          </button>
        </template>
        <template v-else
          ><button v-if="!role" @click="level = 0">→ همهٔ کاربران</button
          ><strong>{{ role ? "تیکت‌های من" : user.name }}</strong>
          <button
            v-for="t in user.tickets"
            :key="t.id"
            :aria-pressed="t === thread"
            @click="selectTicket(t)"
          >
            <b>{{ t.title }}</b><em v-if="t.unread">{{
              t.unread.toLocaleString("fa")
            }}</em
            ><small>{{ t.messages.at(-1).body }}</small
            ><span :class="{ urgent: t.priority === 'فوری' }"
              >#{{ t.id.toLocaleString("fa") }} · {{ t.priority }} ·
              {{ t.closed ? "بسته" : "باز" }}</span
            >
          </button></template
        >
      </div>
      <div class="chat">
        <div>
          <b>{{ thread.title }} · #{{ thread.id.toLocaleString("fa") }}</b
          ><small>{{ user.name }} · {{ thread.priority }}</small>
        </div>
        <div role="log" aria-label="گفت‌وگو" ref="feed">
          <article
            v-for="(m, i) in messages"
            :key="i"
            :class="{ mine: m.author === (role ? 'مشتری' : 'پشتیبانی') }"
          >
            <small>{{ author(m) }} · {{ m.time }}</small>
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
              <small>{{ m.state }}</small><button
                v-if="m.state === 'ارسال نشد' && !closed"
                :disabled="busy"
                @click="deliver(m)"
              >
                تلاش مجدد</button
              ><button v-else-if="!closed" @click="reply = m">پاسخ</button>
            </div>
          </article>
        </div>
        <div class="chat-foot">
          <template v-if="!closed"
            ><div v-if="reply" class="between">
              <small
                >پاسخ به {{ author(reply) }} ·
                {{ reply.body.slice(0, 40) }}</small
              ><button @click="reply = null">لغو پاسخ</button>
            </div>
            <MessageComposer
              :key="role + ':' + thread.id"
              v-model="text"
              v-model:files="files"
              :t="(fa) => fa"
              :busy="busy"
              @send="send"
            />
          </template>
          <output v-else>تیکت بسته است. برای ارسال پاسخ آن را باز کنید.</output>
          <Button
            variant="soft"
            :tone="closed ? 'success' : 'danger'"
            :disabled="busy"
            @click="closed = !closed"
            >{{ closed ? "بازگشایی" : "بستن تیکت" }}</Button
          >
        </div>
      </div>
    </div>
  </div>
</template>
