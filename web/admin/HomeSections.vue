<script setup lang="ts">
import SelectBox from "./ui/SelectBox.vue"
import { ref, onMounted } from "vue";
const { t } = defineProps<{ t: (fa: string, en: string) => string }>();
type Section = {
  kind: string;
  heading: string;
  hidden: boolean;
  limit: number;
  target: string;
};
type Home = { revision: number; sections: Section[] };
type Source = { id: string; title: string; kind: string };
const labels: Record<string, string> = {
  banner: t("بنر", "Banner"),
  category: t("دسته‌ها", "Categories"),
  products: t("کالاها", "Products"),
  brand: t("برندها", "Brands"),
  showcase: t("کالاهای یک مجموعه", "Collection products"),
  collection: t("مجموعه‌ها", "Collections"),
  article: t("مجله", "Journal"),
};
const state = ref<Home>(),
  sources = ref<Source[]>([]),
  kind = ref("banner"),
  message = ref(""),
  busy = ref(false);
const url = "/api/v1/themes/home";
async function load() {
  busy.value = true;
  try {
    const [layout, entries] = await Promise.all([
      fetch(url),
      fetch("/api/v1/content"),
    ]);
    if (!layout.ok || !entries.ok) throw Error();
    state.value = await layout.json();
    sources.value = await entries.json();
    message.value = "";
  } catch {
    message.value = t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
  } finally {
    busy.value = false;
  }
}
async function save() {
  busy.value = true;
  try {
    const r = await fetch(url, {
      method: "PUT",
      headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
      body: JSON.stringify(state.value),
    });
    if (r.status === 409) {
      message.value = t(
        "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
        "Layout changed. Reload first.",
      );
      return;
    }
    if (!r.ok || !state.value) throw Error();
    state.value.revision++;
    message.value = t("چیدمان منتشر شد.", "Layout published.");
  } catch {
    message.value = t("تنظیمات ذخیره نشد.", "Could not save layout.");
  } finally {
    busy.value = false;
  }
}
function move(i: number, by: number) {
  const rows = state.value!.sections;
  rows.splice(i + by, 0, rows.splice(i, 1)[0]);
}
onMounted(load);
</script>
<template>
  <details class="home-editor">
    <summary>{{ t("بخش‌های صفحهٔ اصلی", "Home sections") }}</summary>
    <p>
      {{
        t(
          "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
          "Only published entries appear. Layout applies to all themes.",
        )
      }}
    </p>
    <form v-if="state" @submit.prevent="save">
      <fieldset :disabled="busy">
        <div v-for="(row, i) in state.sections" :key="i" class="section-row">
          <strong>{{ i + 1 }} · {{ labels[row.kind] }}</strong>
          <label
            >{{ t("عنوان دلخواه", "Heading")
            }}<input v-model="row.heading" maxlength="90"
          /></label>
          <label
            >{{
              row.kind === "products"
                ? t("تعداد در صفحه", "Page size")
                : t("حداکثر تعداد", "Limit")
            }}<input
              type="number"
              v-model.number="row.limit"
              min="1"
              max="40"
              required
          /></label>
          <label
            v-if="
              ['article', 'collection', 'banner', 'showcase'].includes(row.kind)
            "
            >{{ t("منبع", "Source") }}
            <SelectBox><select v-model="row.target" :required="row.kind === 'showcase'">
              <option value="">
                {{
                  row.kind === "showcase"
                    ? t("انتخاب مجموعه", "Choose a collection")
                    : t("خودکار", "Automatic")
                }}
              </option>
              <option
                v-for="x in sources.filter(
                  (x) =>
                    x.kind ===
                    (row.kind === 'showcase' ? 'collection' : row.kind),
                )"
                :key="x.id"
                :value="x.id"
              >
                {{ x.title }}
              </option>
              <option
                v-if="row.target && !sources.some((x) => x.id === row.target)"
                :value="row.target"
                disabled
              >
                {{ t("حذف شده", "Deleted") }}
              </option>
            </select></SelectBox></label
          >
          <nav>
            <button
              class="link"
              type="button"
              :disabled="!i"
              @click="move(i, -1)"
            >
              {{ t("بالاتر", "Up") }}
            </button>
            <button
              class="link"
              type="button"
              :disabled="i === state.sections.length - 1"
              @click="move(i, 1)"
            >
              {{ t("پایین‌تر", "Down") }}
            </button>
            <template v-if="row.kind !== 'products'">
              <button
                class="link"
                type="button"
                @click="row.hidden = !row.hidden"
              >
                {{ row.hidden ? t("نمایش", "Show") : t("پنهان", "Hide") }}
              </button>
              <button
                class="link"
                type="button"
                :disabled="state.sections.length >= 16"
                @click="state.sections.splice(i + 1, 0, { ...row })"
              >
                {{ t("تکثیر", "Duplicate") }}
              </button>
              <button
                class="link"
                type="button"
                @click="state.sections.splice(i, 1)"
              >
                {{ t("حذف", "Delete") }}
              </button>
            </template>
          </nav>
        </div>
        <label
          >{{ t("بخش جدید", "New section")
          }}<SelectBox><select v-model="kind">
            <option
              v-for="k in Object.keys(labels).filter((k) => k !== 'products')"
              :key="k"
              :value="k"
            >
              {{ labels[k] }}
            </option>
          </select></SelectBox></label
        >
        <nav>
          <button
            type="button"
            class="link"
            :disabled="state.sections.length >= 16"
            @click="
              state.sections.push({
                kind,
                heading: '',
                hidden: false,
                limit: 1,
                target: '',
              })
            "
          >
            {{ t("افزودن بخش", "Add section") }}
          </button>
          <button>{{ t("انتشار چیدمان", "Publish layout") }}</button>
        </nav>
      </fieldset>
    </form>
    <p role="status">{{ message }}</p>
    <button type="button" :disabled="busy" class="link" @click="load">
      {{ t("بازخوانی", "Reload") }}
    </button>
  </details>
</template>
