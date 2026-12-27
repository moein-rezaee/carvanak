<script setup>
import ComboBox from "./ComboBox.vue";
import Empty from "./lab/Empty.vue";
import SelectBox from "./SelectBox.vue"
import { ref, computed, shallowRef } from "vue";
import { display, fromISO } from "./calendar.js";
import { processRows, slicePage } from "./table.js";
import DataTable from "./DataTable.vue";
import { Badge } from "./parts.js";
import Choice from "./Choice.vue";
import Button from "./Button.vue";
import Glyph from "./Glyph.vue";
import Overlay from "./Overlay.vue";
const states = ["ارسال شده", "در انتظار", "تحویل شده", "لغو شده"];
const tones = ["info", "warning", "success", "danger"];
const names = [
  "نگار احمدی",
  "امیر کیانی",
  "نازنین کاظمی",
  "آرش رضایی",
  "الهام آذری",
  "کیان هاشمی",
  "رها محمدی",
  "سارا یوسفی",
  "پویا جمشیدی",
  "ایلیا ناصری",
  "لیلا کریمی",
  "فرهاد عباسی",
  "پریسا سلیمی",
];
const money = (n) => n.toLocaleString("fa");
const columns = [
  { key: "id", label: "سفارش", type: "number", width: 126 },
  { key: "customer", label: "خریدار", width: 146 },
  {
    key: "date",
    label: "تاریخ",
    type: "date",
    width: 124,
    format: (v) => display(fromISO(v)),
  },
  {
    key: "amount",
    label: "مبلغ (تومان)",
    type: "number",
    width: 146,
    format: money,
  },
  { key: "status", label: "وضعیت", width: 130, options: states },
];
const products = [
  "چادر آلپاین",
  "کوله‌پشتی زاگرس",
  "کفش دماوند",
  "فلاسک ارس",
  "فانوس هیرکان",
  "کیسه‌خواب سهند",
];
const data = shallowRef(
  Array.from({ length: 137 }, (_, i) => ({
    id: 4821 - i,
    customer: names[i % 13],
    product: products[i % 6],
    photo: i % 9 === 8 ? null : "assets/" + (i % 6) + ".webp",
    date: new Date(Date.UTC(2026, 11, 26 - Math.floor(i / 3)))
      .toISOString()
      .slice(0, 10),
    amount: (42 + ((i * 113 + 237) % 688)) * 5000,
    status: states[i % 4],
    city: ["تهران", "شیراز", "اصفهان", "مشهد", "تبریز"][i % 5],
  })),
);
const labels = {
  images: "تصویر ردیف",
  search: "جست‌وجو",
  pagination: "صفحه‌بندی",
  size: "تعداد ردیف",
  sort: "مرتب‌سازی",
  multiSort: "مرتب‌سازی چندستونی",
  filters: "فیلتر ستون‌ها",
  resize: "تغییر عرض",
  reorder: "ترتیب ستون‌ها",
  hide: "مخفی کردن",
  pin: "ستون ثابت",
  sticky: "سرستون ثابت",
  density: "تراکم",
  persist: "ذخیرهٔ نمایش",
  details: "جزئیات",
  actions: "عملیات ردیف",
  bulk: "عملیات گروهی",
  csv: "خروجی CSV",
};
const all = () => ({
  ...Object.fromEntries(Object.keys(labels).map((k) => [k, true])),
  selection: "multiple",
});
const features = ref(all()),
  remote = ref(false),
  ltr = ref(false),
  mode = ref("ready"),
  selected = ref([]),
  editing = ref([]),
  status = ref(""),
  dialog = ref(false),
  requests = ref(0);
function preset(full) {
  features.value = full
    ? all()
    : {
        search: true,
        pagination: true,
        sort: false,
        size: false,
        selection: "single",
      };
  selected.value = [];
}
function edit(ids) {
  editing.value = [...ids];
  status.value = data.value.find((r) => r.id === ids[0]).status;
  dialog.value = true;
}
function save() {
  const ids = new Set(editing.value);
  data.value = data.value.map((r) =>
    ids.has(r.id) ? { ...r, status: status.value } : r,
  );
  selected.value = [];
  dialog.value = false;
}
const load = computed(() => {
  const rows = mode.value === "empty" ? [] : data.value;
  if (!remote.value) return undefined;
  return async (query, signal) => {
    requests.value++;
    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, 300);
      signal.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          reject(signal.reason);
        },
        { once: true },
      );
    });
    const result = processRows(rows, columns, query);
    return {
      rows: slicePage(result, query.page, query.size),
      total: result.length,
    };
  };
});
const views = ["table", "cards"];
const sizes = [5, 10, 25, 50];
</script>
<template>
  <div class="dt-lab">
    <details class="dt-options">
      <summary>تنظیمات و نمونه‌ها</summary>
      <div class="dt-presets">
        <button type="button" @click="preset(true)">نمونهٔ کامل</button
        ><button type="button" @click="preset(false)">انتخاب ساده</button>
        <SelectBox><select aria-label="حالت داده" v-model="mode">
          <option value="ready">دادهٔ نمونه</option>
          <option value="loading">بارگذاری</option>
          <option value="empty">بدون نتیجه</option>
          <option value="error">خطا</option>
        </select></SelectBox>
        <div class="lab-selection">
          <span>انتخاب ردیف</span>
          <SelectBox><select aria-label="انتخاب ردیف" v-model="features.selection">
            <option value="">خاموش</option>
            <option value="single">تکی</option>
            <option value="multiple">چندتایی</option>
          </select></SelectBox></div>
      </div>
      <div class="lab-features">
        <Choice kind="switch" v-model="remote">شبیه‌سازی سرور</Choice
        ><Choice kind="switch" v-model="ltr">چپ‌چین</Choice>
        <Choice
          v-for="(label, k) in labels"
          :key="k"
          v-model="features[k]"
          :disabled="
            (k === 'multiSort' && !features.sort) ||
            (k === 'size' && !features.pagination) ||
            (k === 'bulk' && features.selection !== 'multiple')
          "
          >{{ label }}</Choice
        >
      </div>
    </details>
    <p v-if="remote">دریافت آزمایشی · {{ requests }} درخواست محلی</p>
    <DataTable
      :views="views"
      image-key="photo"
      image-alt-key="product"
      :dir="ltr ? 'ltr' : 'rtl'"
      title="سفارش‌ها"
      :columns="columns"
      :rows="mode === 'empty' ? [] : data"
      :load-page="load"
      :sizes="sizes"
      storage-key="lab-orders"
      :features="features"
      v-model:selected="selected"
      :loading="mode === 'loading'"
      :error="mode === 'error' ? 'ارتباط آزمایشی قطع شد.' : ''"
      @retry="mode = 'ready'"
    >
      <template #columns="{items,shown,choose}">
        <div class="lab-columns">
          <ComboBox multiple summary label="ستون‌ها" :model-value="shown" @update:model-value="choose"
            :options="items.map(c=>({value:c.key,label:c.label,disabled:shown.length===1 && shown.includes(c.key)}))"/>
        </div>
      </template>
      <template #displaySettings="{prefs,features:f,move,reset,saved,close}">
        <Overlay drawer title="تنظیمات نمایش" :model-value="true" @update:model-value="close">
          <div class="lab-layout">
            <label v-if="f.density">تراکم ردیف‌ها
              <SelectBox><select aria-label="تراکم ردیف‌ها" v-model="prefs.density">
                <option value="compact">فشرده</option><option value="normal">معمولی</option><option value="comfortable">باز</option>
              </select></SelectBox>
            </label>
            <strong v-if="f.reorder || f.pin">چیدمان ستون‌ها</strong>
            <template v-for="(key,i) in prefs.order" :key="key">
              <div v-if="f.reorder || f.pin" class="lab-position">
                <span>{{ columns.find(c=>c.key===key).label }}</span>
                <button v-if="f.pin" :disabled="f.hide && prefs.hidden.includes(key)" :aria-pressed="prefs.pin===key" @click="prefs.pin=prefs.pin===key?null:key">{{prefs.pin===key?'آزاد کردن':'ثابت'}}</button>
                <template v-if="f.reorder">
                  <button :disabled="!i" :aria-label="'بالا بردن '+columns.find(c=>c.key===key).label" @click="move(i,-1)">↑</button>
                  <button :disabled="i===prefs.order.length-1" :aria-label="'پایین بردن '+columns.find(c=>c.key===key).label" @click="move(i,1)">↓</button>
                </template>
              </div>
            </template>
            <p v-if="!saved">ذخیرهٔ محلی در دسترس نیست.</p>
            <div class="row"><Button variant="ghost" @click="reset">بازنشانی نمایش</Button><Button @click="close">پایان</Button></div>
          </div>
        </Overlay>
      </template>
      <template #failure="{error,retry}">
        <Empty error title="سفارش‌ها دریافت نشدند">
          <p>{{error}} دوباره تلاش کنید.</p>
          <Button size="sm" variant="soft" @click="retry">تلاش مجدد</Button>
        </Empty>
      </template>
      <template #sortTools="{ active, toggle, clear, orders }">
        <div class="lab-sort">
          <button type="button" class="multi-toggle" :aria-pressed="active" @click="toggle">
            <Glyph name="list-filter" :size="16"/>چندستونی
          </button>
          <button v-if="orders.length" type="button" @click="clear">پاک کردن ترتیب</button>
        </div>
      </template>
      <template #sortLabel="{ column, order, rank, multi }">
        {{ column.label }}
        <span v-if="order" class="lab-rank">
          <span class="ck-hidden">{{ order.desc ? 'نزولی' : 'صعودی' }}، اولویت</span>
          <bdi dir="ltr">{{ order.desc ? '↓' : '↑' }}{{ money(rank) }}</bdi>
        </span>
        <span v-else aria-hidden="true" class="lab-sort-hint" :class="{enabled:multi}">↕</span>
      </template>
      <template #loadingRows="{ columns: shown, features: f, size }">
        <tbody class="lab-skeleton" aria-hidden="true">
          <tr v-for="i in Math.min(size,10)" :key="i">
            <td v-if="f.selection"><i class="square"/></td>
            <td v-if="f.details"><i class="square"/></td>
            <td v-for="col in shown" :key="col.key">
              <div><i v-if="col.key===shown[0].key && f.images" class="photo"/><i/></div>
            </td>
            <td v-if="f.actions"><i class="square"/></td>
          </tr>
        </tbody>
      </template>
      <template #loading="{view,columns:shown,features:f,photo,size}">
        <span class="ck-hidden" role="status">دریافت سفارش‌ها</span>
        <div v-if="view!=='table'" class="dt-records lab-skeleton" aria-hidden="true">
          <article v-for="n in Math.min(size,10)" :key="n">
            <div class="dt-record-top">
              <i v-if="f.selection" class="square"/>
              <i v-if="photo" class="dt-photo"/>
              <div class="dt-record-title"><i/></div>
              <i v-if="f.actions" class="square"/>
            </div>
            <dl>
              <div v-for="col in shown.slice(1)" :key="col.key">
                <dt><i/></dt><dd><i/></dd>
              </div>
            </dl>
            <div v-if="f.details" class="dt-expand"><i/></div>
          </article>
        </div>
      </template>
      <template #heading="{ row }">{{ row.product }}</template>
      <template #cell-id="{ value }"
        ><strong>‌#{{ money(value) }}</strong></template
      >
      <template #cell-status="{ value }"
        ><Badge :tone="tones[states.indexOf(value)]">{{
          value
        }}</Badge></template
      >
      <template #actions="{ row }"
        ><button
          type="button"
          :aria-label="'ویرایش ' + row.id"
          @click="edit([row.id])"
        >
          <Glyph name="ellipsis" /></button
      ></template>
      <template #details="{ row }"
        >{{ row.customer }} · {{ row.city }} · {{ money(row.amount) }} تومان ·
        {{ row.status }}</template
      >
      <template #bulk="{ ids }"
        ><Button
          v-if="features.selection === 'multiple'"
          size="sm"
          @click="edit(ids)"
          >تغییر وضعیت</Button
        ></template
      >
    </DataTable>
    <Overlay title="تغییر وضعیت آزمایشی" v-model="dialog"
      ><div class="dt-form">
        <p>{{ editing.length }} سفارش انتخاب شده است.</p>
        <label
          >وضعیت
          <SelectBox><select v-model="status">
            <option v-for="s in states" :key="s">{{ s }}</option>
          </select></SelectBox></label
        ><Button tone="success" @click="save">ثبت تغییر</Button>
      </div></Overlay
    >
  </div>
</template>
