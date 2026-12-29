<script setup>
import { ref, computed, nextTick, onUnmounted } from "vue";
import Empty from "./Empty.vue";
import { watch } from "vue";
import Glyph from "../Glyph.vue";
import Button from "../Button.vue";
import MessageComposer from "../MessageComposer.vue";
import Choice from "./Choice.vue";
import Tabs from "./Tabs.vue";
const props = defineProps({
  preview: Boolean,
  customer: Boolean,
  onlyOpen: Boolean,
  deliver: Function,
});
const role = ref(Number(props.customer)),
  level = ref(role.value),
  feed = ref(),
  busy = ref(false),
  offline = ref(false);
const source = defineModel("clients", { default: () => [] });
const clients = computed(() => source.value.filter((u) => u.tickets?.length));
const user = ref(clients.value[0]),
  thread = ref(user.value?.tickets[0]);
watch(clients, (list) => {
  if (!list.includes(user.value)) user.value = list[0];
  if (!user.value?.tickets.includes(thread.value))
    thread.value = user.value?.tickets[0];
});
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
const sort = ref(0);
const ordered = computed(() => {
  const list = [...user.value.tickets];
  return sort.value
    ? list.sort(
        (a, b) =>
          (Number(b.priority === "فوری") - Number(a.priority === "فوری")) *
          sort.value,
      )
    : list.sort((a, b) => b.updated - a.updated);
});
const onlyOpen = ref(props.onlyOpen);

const visible = computed(() =>
  clients.value.filter(
    (u) => !onlyOpen.value || u.tickets.some((t) => !t.closed),
  ),
);
const receipt = {
  "در حال ارسال": "clock",
  "ارسال شد": "check",
  "دریافت شد": "check-check",
  "خوانده شد": "check-check",
  "ارسال نشد": "circle-alert",
};
const timers = [];
const author = (m) => (m.author === "مشتری" ? user.value.name : "پشتیبانی");
const urls = [];
let timer;
async function deliver(m) {
  busy.value = true;
  m.state = "در حال ارسال";
  if (!props.preview) {
    try {
      if (!props.deliver) throw Error();
      await props.deliver(thread.value.id, { ...m, files: [...files.value] });
      m.state = "ارسال شد";
    } catch {
      m.state = "ارسال نشد";
    } finally {
      busy.value = false;
    }
    return;
  }
  timer = setTimeout(() => {
    busy.value = false;
    m.state = offline.value ? "ارسال نشد" : "ارسال شد";
    if (!offline.value) {
      timers.push(
        setTimeout(() => (m.state = "دریافت شد"), 1300),
        setTimeout(() => (m.state = "خوانده شد"), 2600),
      );
    }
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
  timers.forEach(clearTimeout);
  urls.forEach((url) => URL.revokeObjectURL(url));
});
</script>
<template>
  <Empty v-if="!thread" title="تیکتی برای نمایش نیست" />
  <div v-else class="suite ticket-desk">
    <div v-if="preview" class="between">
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
          <Choice kind="switch" v-model="onlyOpen">فقط دارای تیکت باز</Choice>
          <button
            v-for="u in visible"
            class="user-item"
            :key="u.name"
            @click="selectUser(u)"
            :aria-pressed="user === u"
          >
            <i>{{ u.name[0] }}</i><b>{{ u.name }}</b
            ><em :aria-label="u.tickets.length + ' تیکت'">{{
              u.tickets.length.toLocaleString("fa")
            }}</em>
          </button>
          <p v-if="!visible.length">تیکت بازی وجود ندارد.</p>
        </template>
        <template v-else
          ><div class="thread-head">
            <b>{{ role ? "تیکت‌های من" : "تیکت‌ها" }}</b><button
              v-if="!role"
              aria-label="بازگشت به کاربران"
              @click="level = 0"
            >
              <Glyph name="chevron-left" />
            </button>
          </div>
          <div class="thread-sort">
            <span v-if="!role">{{ user.name }}</span><button
              aria-label="مرتب‌سازی اولویت"
              @click="sort = sort === 0 ? 1 : sort === 1 ? -1 : 0"
            >
              {{
                sort === 1
                  ? "فوری اول ↓"
                  : sort === -1
                    ? "عادی اول ↑"
                    : "اولویت ↕"
              }}
            </button>
          </div>
          <button
            class="thread-row"
            v-for="t in ordered"
            :key="t.id"
            :aria-pressed="t === thread"
            @click="selectTicket(t)"
          >
            <b>{{ t.title }}</b><bdi class="ticket-number"
              >#{{ t.id.toLocaleString("fa") }}</bdi
            ><em v-if="t.unread" class="fresh">{{
              t.unread.toLocaleString("fa")
            }}</em>
            <small>{{ t.messages.at(-1).body }}</small>
            <span class="ticket-tags"
              ><small :class="{ urgent: t.priority === 'فوری' }">{{
                t.priority
              }}</small
              ><small :class="{ live: !t.closed }">{{
                t.closed ? "بسته" : "باز"
              }}</small></span
            >
          </button></template
        >
      </div>
      <div class="chat">
        <div class="chat-heading">
          <div class="thread-profile">
            <i class="lab-avatar">{{ user.name[0] }}</i>
            <div>
              <b
                >{{ thread.title }}
                <bdi class="ticket-number"
                  >#{{ thread.id.toLocaleString("fa") }}</bdi
                ></b
              ><small>{{ user.name }} · {{ thread.priority }}</small>
            </div>
          </div>
          <Button
            variant="soft"
            :tone="closed ? 'success' : 'danger'"
            :disabled="busy"
            @click="closed = !closed"
            >{{ closed ? "بازگشایی" : "بستن تیکت" }}</Button
          >
        </div>
        <div role="log" aria-label="گفت‌وگو" ref="feed">
          <article
            v-for="(m, i) in messages"
            :key="i"
            :class="{ mine: m.author === (role ? 'مشتری' : 'پشتیبانی') }"
          >
            <small class="sender">{{ author(m) }}</small><time>{{
              m.time
            }}</time>
            <blockquote v-if="m.quote">{{ m.quote }}</blockquote>
            <p dir="auto">{{ m.body }}</p>
            <a
              v-for="file in m.attachments"
              :key="file.url"
              :href="file.url"
              :download="file.name"
              ><bdi>{{ file.name }}</bdi></a
            >
            <span
              v-if="m.state && m.author === (role ? 'مشتری' : 'پشتیبانی')"
              class="receipt"
              :data-state="m.state"
              :aria-label="m.state"
              :title="m.state"
              role="img"
              ><Glyph :name="receipt[m.state]" :size="16"
            /></span>
            <button
              v-if="m.state === 'ارسال نشد' && !closed"
              :disabled="busy"
              @click="deliver(m)"
            >
              تلاش مجدد
            </button>
            <button
              v-if="!closed"
              class="reply-icon"
              aria-label="پاسخ"
              @click="reply = m"
            >
              <Glyph name="reply" :size="16" />
            </button>
          </article>
        </div>
        <div class="chat-foot">
          <template v-if="!closed"
            ><div v-if="reply" class="between">
              <small
                >پاسخ به {{ author(reply) }} ·
                {{ reply.body.slice(0, 40) }}</small
              ><button aria-label="لغو پاسخ" @click="reply = null">
                <Glyph name="x" :size="16" />
              </button>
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
        </div>
      </div>
    </div>
  </div>
</template>
