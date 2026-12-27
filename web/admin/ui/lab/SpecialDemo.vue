<script setup>
import { ref, computed } from "vue";
import {
  TimeFieldRoot,
  TimeFieldInput,
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "reka-ui";
import MessageComposer from "../MessageComposer.vue";
import Button from "../Button.vue";
import ComboBox from "./ComboBox.vue";
import Overlay from "./Overlay.vue";
defineProps({ id: String });
const text = ref(""),
  files = ref([]),
  sent = ref(""),
  open = ref(false),
  picked = ref(null),
  draft = ref(null),
  search = ref(""),
  removed = ref(false),
  person = ref(""),
  time = ref();
const people = [
  { value: "a", label: "رویا مهر · تهران", address: "تهران، ونک" },
  { value: "b", label: "رویا مهر · شیراز", address: "شیراز، باغ ارم" },
];
const gallery = Array.from({ length: 6 }, (_, i) => ({
  title: "تصویر محصول " + (i + 1).toLocaleString("fa"),
  url: "assets/" + i + ".webp",
}));
const matches = computed(() =>
  gallery.filter((x) => x.title.includes(search.value.trim())),
);
function send() {
  sent.value = [text.value, ...files.value.map((f) => f.name)].join(" · ");
  text.value = "";
  files.value = [];
}
</script>
<template>
  <div class="lab-special">
    <template v-if="id === 'composer'">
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
    <template v-else-if="id === 'relation'">
      <ComboBox
        searchable
        show-label
        label="انتخاب خریدار"
        v-model="person"
        :options="people"
      />
      <p role="status">{{ people.find((x) => x.value === person)?.address }}</p>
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
    </template>
    <template v-else-if="id === 'media'">
      <img v-if="picked" :src="picked.url" :alt="picked.title" />
      <Button
        @click="
          search = '';
          draft = picked;
          open = true;
        "
        >{{ picked ? "تغییر تصویر" : "انتخاب تصویر" }}</Button
      >
      <Button v-if="picked" variant="ghost" @click="picked = null"
        >حذف انتخاب</Button
      >
      <Overlay v-model="open" title="انتخاب از رسانه‌ها">
        <input
          class="media-search"
          v-model="search"
          aria-label="جست‌وجوی تصویر"
          placeholder="جست‌وجوی تصویر"
        />
        <div class="media-options">
          <button
            type="button"
            v-for="pic in matches"
            :key="pic.url"
            :aria-pressed="draft?.url === pic.url"
            @click="draft = pic"
          >
            <img :src="pic.url" :alt="pic.title" />{{ pic.title }}
          </button>
        </div>
        <p v-if="!matches.length" role="status">تصویری پیدا نشد</p>
        <Button
          :disabled="!draft"
          @click="
            picked = draft;
            open = false;
          "
          >تأیید تصویر</Button
        >
      </Overlay>
    </template>
    <div v-else class="row">
      <Button v-if="removed" @click="removed = false">بازگردانی تصویر</Button>
      <template v-else
        ><img :src="gallery[1].url" alt="تصویر محصول" />تصویر محصول
        <AlertDialogRoot
          ><AlertDialogTrigger as-child
            ><Button tone="danger" variant="soft"
              >حذف تصویر</Button
            ></AlertDialogTrigger
          >
          <AlertDialogPortal
            ><AlertDialogOverlay class="confirm-shade" /><AlertDialogContent
              class="lab-confirm"
              dir="rtl"
            >
              <AlertDialogTitle>تصویر حذف شود؟</AlertDialogTitle
              ><AlertDialogDescription
                >تصویر از این ردیف برداشته می‌شود. فایل اصلی باقی
                می‌ماند.</AlertDialogDescription
              >
              <AlertDialogCancel as-child
                ><Button variant="ghost">انصراف</Button></AlertDialogCancel
              >
              <AlertDialogAction as-child
                ><Button tone="danger" @click="removed = true"
                  >حذف</Button
                ></AlertDialogAction
              >
            </AlertDialogContent></AlertDialogPortal
          ></AlertDialogRoot
        ></template
      >
    </div>
  </div>
</template>
