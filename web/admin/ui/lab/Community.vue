<script setup>
import { ref } from "vue";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";
import Empty from "./Empty.vue";
import Overlay from "./Overlay.vue";

defineProps({ id: String });
const text = ref(""),
  reply = ref(""),
  comments = ref([
    {
      body: "ارسال به شیراز چند روز طول می‌کشد؟",
      author: "سارا",
      avatar: "assets/comment-avatar.svg",
      answers: [],
    },
  ]);
const alerts = ref([
  {
    tone: "success",
    icon: "circle-check",
    name: "سفارش ارسال شد",
    body: "سفارش ۲۴۱ به پست تحویل داده شد.",
  },
  {
    tone: "info",
    icon: "messages-square",
    name: "پاسخ جدید پشتیبانی",
    body: "درخواست تغییر نشانی تأیید شد.",
  },
  {
    tone: "warning",
    icon: "clock",
    name: "موجودی رو به پایان",
    body: "تنها دو عدد کوله در انبار باقی مانده است.",
  },
  {
    tone: "danger",
    icon: "circle-alert",
    name: "خطای پرداخت",
    body: "پرداخت سفارش ۲۳۵ انجام نشد. وضعیت تراکنش را بررسی کنید.",
  },
]);
const selected = ref(null),
  open = ref(false);
function read() {
  if (open.value && selected.value) selected.value.read = true;
}
</script>
<template>
  <div class="suite">
    <template v-if="id === 'notifications'">
      <b
        >خوانده‌نشده ·
        {{ alerts.filter((x) => !x.read).length.toLocaleString("fa") }}</b
      >
      <Empty v-if="!alerts.length" title="همهٔ اعلان‌ها را دیدید"
        ><template #icon
          ><svg
            width="96"
            height="82"
            viewBox="0 0 96 82"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="48" cy="41" r="37" fill="var(--primary-soft)" />
            <g
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M46 20v-4m-6 44q6 8 12 0M59 37c0-22-27-22-27 0q0 9-6 15h27"
                stroke="var(--primary-text)"
              />
              <circle
                cx="62"
                cy="51"
                r="12"
                fill="var(--success-soft)"
                stroke="var(--success-text)"
              />
              <path d="m56 51 4 4 8-8" stroke="var(--success-text)" />
              <path d="M16 20h8m-4-4v8m52 0h8m-4-4v8" stroke="var(--accent)" />
            </g></svg></template
      ></Empty>
      <div class="alert-entry" v-for="a in alerts" :key="a.name">
        <button
          class="line-item"
          @click="
            selected = a;
            open = true;
          "
        >
          <span
            class="notif-icon"
            :style="{
              background: 'var(--' + a.tone + '-soft)',
              color: 'var(--' + a.tone + '-text)',
            }"
            ><Glyph :name="a.icon" /></span
          ><span class="notif-body"
            ><b>{{ a.name }}</b
            ><small>{{ a.body }}</small></span
          ><small>{{ a.read ? "خوانده شد" : "جدید" }}</small></button
        ><button
          class="dismiss-alert"
          :aria-label="'بستن اعلان ' + a.name"
          @click="alerts = alerts.filter((item) => item !== a)"
        >
          <Glyph name="x" :size="14" />
        </button>
      </div>
      <Overlay v-model="open" :title="selected?.name"
        ><p @vue:mounted="read">{{ selected?.body }}</p></Overlay
      >
    </template>
    <template v-else
      ><b>دیدگاه‌های محصول · چادر مسافرتی</b>
      <form
        class="row"
        @submit.prevent="
          comments.push({ author: 'شما', body: text, answers: [] });
          text = '';
        "
      >
        <input
          aria-label="دیدگاه"
          v-model.trim="text"
          placeholder="دیدگاه تازه…"
          maxlength="500"
        /><Button type="submit" :disabled="!text">ارسال</Button>
      </form>
      <article v-for="(comment, i) in comments" :key="i" class="comment-entry">
        <img
          v-if="comment.avatar"
          :src="comment.avatar"
          alt=""
          class="lab-avatar"
          @error="comment.avatar = null"
        /><i v-else class="lab-avatar">{{ comment.author[0] }}</i>
        <div class="comment-copy">
          <b>{{ comment.author }}</b>
          <p>{{ comment.body }}</p>
        </div>
        <p v-for="(answer, k) in comment.answers" :key="k" class="answer">
          شما · {{ answer }}
        </p>
        <form
          class="row"
          v-if="reply === i"
          @submit.prevent="
            comment.answers.push(comment.draft.trim());
            comment.draft = '';
            reply = '';
          "
        >
          <input
            aria-label="پاسخ"
            v-model="comment.draft"
            maxlength="500"
          /><Button type="submit" :disabled="!comment.draft?.trim()"
            >ثبت پاسخ</Button
          >
          <Button
            type="button"
            variant="ghost"
            @click="
              reply = '';
              comment.draft = '';
            "
            >انصراف</Button
          >
        </form>
        <Button v-else variant="ghost" @click="reply = i">پاسخ</Button>
      </article>
    </template>
  </div>
</template>
