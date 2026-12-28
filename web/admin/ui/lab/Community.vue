<script setup>
import { ref } from "vue";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";
import Overlay from "./Overlay.vue";
import { RadioGroupRoot, RadioGroupItem } from "reka-ui";
defineProps({ id: String });
const stars = ref(0),
  saved = ref(0),
  text = ref(""),
  reply = ref(""),
  comments = ref([
    { body: "ارسال به شیراز چند روز طول می‌کشد؟", author: "سارا", answers: [] },
  ]);
const items = ref([
  { name: "چادر مسافرتی", liked: true },
  { name: "کوله‌پشتی", liked: true },
  { name: "کفش کوه‌پیمایی", liked: false },
]);
const alerts = ref([
  { name: "سفارش ارسال شد", body: "سفارش ۲۴۱ به پست تحویل داده شد." },
  { name: "پاسخ جدید پشتیبانی", body: "درخواست تغییر نشانی تأیید شد." },
]);
const selected = ref(null),
  open = ref(false);
function read() {
  if (open.value && selected.value) selected.value.read = true;
}
</script>
<template>
  <div class="suite">
    <template v-if="id === 'ratings'">
      <b>تجربهٔ خریدتان چطور بود؟</b>
      <RadioGroupRoot
        class="row stars"
        v-model="stars"
        aria-label="امتیاز"
        dir="rtl"
        ><RadioGroupItem
          v-for="i in 5"
          :key="i"
          :value="i"
          :aria-label="i + ' ستاره'"
          :class="{ lit: i <= stars }"
          ><Glyph name="star" :size="26" /></RadioGroupItem
      ></RadioGroupRoot>
      <span>{{
        ["امتیاز بدهید", "خیلی ضعیف", "ضعیف", "متوسط", "خوب", "عالی"][stars]
      }}</span>
      <div class="row">
        <Button :disabled="!stars || stars === saved" @click="saved = stars"
          >ثبت امتیاز</Button
        ><output v-if="saved"
          >{{ saved.toLocaleString("fa") }} از ۵ ثبت شد</output
        >
      </div>
    </template>
    <template v-else-if="id === 'favorites'">
      <b
        >علاقه‌مندی‌ها ·
        {{ items.filter((x) => x.liked).length.toLocaleString("fa") }}</b
      >
      <div v-for="(item, i) in items" :key="item.name" class="line-item">
        <img :src="'assets/' + i + '.webp'" alt="" />{{ item.name
        }}<Button
          variant="ghost"
          :tone="item.liked ? 'danger' : 'neutral'"
          :aria-pressed="item.liked"
          @click="item.liked = !item.liked"
          ><template #icon><Glyph name="heart" /></template
          >{{ item.liked ? "حذف از فهرست" : "افزودن" }}</Button
        >
      </div>
    </template>
    <template v-else-if="id === 'notifications'">
      <b
        >خوانده‌نشده ·
        {{ alerts.filter((x) => !x.read).length.toLocaleString("fa") }}</b
      >
      <button
        class="line-item"
        v-for="a in alerts"
        :key="a.name"
        @click="
          selected = a;
          open = true;
        "
      >
        <Glyph name="bell" />{{ a.name
        }}<small>{{ a.read ? "خوانده شد" : "جدید" }}</small>
      </button>
      <Overlay v-model="open" :title="selected?.name"
        ><p @vue:mounted="read">{{ selected?.body }}</p></Overlay
      >
    </template>
    <template v-else>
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
      <article v-for="(comment, i) in comments" :key="i">
        <b>{{ comment.author }}</b>
        <p>{{ comment.body }}</p>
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
        </form>
        <Button v-else variant="ghost" @click="reply = i">پاسخ</Button>
      </article>
    </template>
  </div>
</template>
