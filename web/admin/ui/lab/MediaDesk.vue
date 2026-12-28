<script setup>
import { ref, computed, onUnmounted } from "vue";
import Button from "../Button.vue";
import Overlay from "./Overlay.vue";
import Tabs from "./Tabs.vue";
import Field from "./Field.vue";
import { normalize } from "../normalize";
const p = defineProps({ id: String });
const list = ref(
  ["چادر", "کوله", "کفش", "قمقمه", "فانوس", "کیسه خواب"].map((name, i) => ({
    name,
    url: "assets/" + i + ".webp",
    alt: name,
  })),
);
const mode = ref(0),
  query = ref(""),
  current = ref(),
  draft = ref({}),
  open = ref(false),
  removed = ref(),
  input = ref(),
  error = ref(""),
  urls = [];
const matches = computed(() =>
  list.value.filter((x) =>
    normalize(x.name + " " + x.alt).includes(normalize(query.value)),
  ),
);
function add() {
  const file = input.value.files[0];
  if (!file) return;
  input.value.value = "";
  if (
    !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
    !file.size ||
    file.size > 8388608
  ) {
    error.value = "تصویر معتبر تا ۸ مگابایت انتخاب کنید.";
    return;
  }
  const url = URL.createObjectURL(file);
  urls.push(url);
  list.value.unshift({ url, name: file.name, alt: "" });
  query.value = "";
  error.value = "";
}
onUnmounted(() => urls.forEach((url) => URL.revokeObjectURL(url)));
</script>
<template>
  <div class="suite">
    <div class="row">
      <input
        type="search"
        aria-label="جست‌وجوی رسانه"
        placeholder="نام یا متن جایگزین"
        v-model="query"
      />
      <Tabs label="نمای رسانه" :items="['شبکه', 'فهرست']" v-model="mode" />
      <template v-if="id === 'manager'"
        ><input
          hidden
          type="file"
          accept="image/png,image/jpeg,image/webp"
          ref="input"
          @change="add"
        /><Button @click="input.click()">افزودن تصویر</Button></template
      >
    </div>
    <small role="alert" v-if="error">{{ error }}</small>
    <div class="assets" :class="{ linear: mode }">
      <button
        v-for="item in matches"
        :key="item.url"
        @click="
          current = item;
          draft = { ...item };
          open = true;
        "
      >
        <img :src="item.url" :alt="item.alt" />{{ item.name }}
      </button>
    </div>
    <span v-if="!matches.length">رسانه‌ای پیدا نشد</span>
    <Button
      v-if="removed"
      variant="soft"
      @click="
        list.unshift(removed);
        removed = null;
      "
      >بازگردانی {{ removed.name }}</Button
    >
    <Overlay v-model="open" :title="current?.name"
      ><img
        :src="draft.url"
        :alt="draft.alt"
        style="width: 100%; height: 220px; object-fit: contain"
      />
      <template v-if="id === 'manager'"
        ><Field label="نام فایل" v-model="draft.name" /><Field
          label="متن جایگزین"
          v-model="draft.alt"
        />
        <div class="between">
          <Button
            :disabled="!draft.name.trim()"
            @click="
              Object.assign(current, draft);
              open = false;
            "
            >ذخیره</Button
          ><Button
            tone="danger"
            variant="ghost"
            @click="
              removed = current;
              list = list.filter((x) => x !== current);
              open = false;
            "
            >حذف</Button
          >
        </div></template
      >
      <a v-else :href="draft.url" :download="draft.name"
        >دریافت تصویر</a
      ></Overlay
    >
  </div>
</template>
