<script setup>
import { computed, ref, onMounted } from "vue";
import Glyph from "./ui/Glyph.vue";
import { send } from "./operations";
const { t, pages } = defineProps(["t", "pages"]);
const nameOfStore = document.body.dataset.name;
const data = ref(),
  failed = ref(false);
const fmt = new Intl.NumberFormat(document.documentElement.lang, {
  maximumFractionDigits: 2,
});
const toman = document.body.dataset.unit === "IRT";
const money = (n) =>
  fmt.format(n / (toman ? 10 : 1)) +
  " " +
  (toman ? t("تومان", "Toman") : t("ریال", "Rial"));
const date = new Intl.DateTimeFormat(document.documentElement.lang, {
  month: "short",
  day: "numeric",
});
const rows = computed(() => data.value?.items || []);
const closed = computed(() => rows.value.filter((x) => x.closed).length);
const partial = computed(() => data.value.totalCount > rows.value.length);
const cards = computed(() => [
  [
    "shopping-bag",
    t("کل سفارش‌ها", "All orders"),
    fmt.format(data.value.totalCount),
  ],
  [
    "wallet",
    partial.value ? t("مبلغ سفارش‌های اخیر", "Recent order total") : t("مبلغ سفارش‌ها", "Order total"),
    money(rows.value.reduce((sum, x) => sum + (x.netPrice ?? x.price), 0)),
  ],
  [
    "package",
    partial.value ? t("باز از سفارش‌های اخیر", "Recent open orders") : t("سفارش باز", "Open orders"),
    fmt.format(rows.value.length - closed.value),
  ],
  [
    "badge-check",
    partial.value ? t("بسته از سفارش‌های اخیر", "Recent closed orders") : t("سفارش بسته", "Closed orders"),
    fmt.format(closed.value),
  ],
]);
const points = computed(() => {
  const values = rows.value
    .slice()
    .reverse()
    .map((x) => x.netPrice ?? x.price);
  const max = Math.max(1, ...values);
  return values.map((n, i) => [
    values.length === 1 ? 300 : 10 + (580 * i) / (values.length - 1),
    140 - (125 * n) / max,
  ]);
});
async function refresh() {
  failed.value = false;
  try {
    data.value = await send("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
  } catch {
    failed.value = true;
  }
}
onMounted(() => {
  if (pages.has("orders")) refresh();
});
</script>
<template>
  <div class="dash-title">
    <div>
      <h1>{{ t("پیشخوان", "Overview") }}<template v-if="nameOfStore"> · <bdi>{{ nameOfStore }}</bdi></template></h1>
      <small role="status" v-if="pages.has('orders')">
        <template v-if="failed">{{ t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.") }}</template>
        <template v-else-if="!data">{{ t("در حال دریافت سفارش‌ها…", "Loading orders…") }}</template>
        <template v-else-if="rows.length && partial">
          {{ t("مبنای مبلغ و وضعیت", "Amount and status cover") }} {{ fmt.format(rows.length) }} {{ t("سفارش اخیر از", "latest orders of") }} {{ fmt.format(data.totalCount) }}
        </template>
        <template v-else-if="rows.length">{{ t("گزارش همهٔ سفارش‌ها", "Report covers all orders") }}</template>
      </small>
    </div>
    <a v-if="pages.has('orders')" href="#orders">
      {{ t("مدیریت سفارش‌ها", "Manage orders") }}<Glyph name="chevron-left" :size="16"/>
    </a>
  </div>
  <button class="dash-retry" v-if="failed" @click="refresh">{{ t("تلاش دوباره", "Retry") }}</button>
  <template v-else-if="data">
    <div class="metrics">
      <article v-for="[icon, title, value] in cards" :key="icon">
        <svg><use :href="'/assets/navigation.svg#' + icon" /></svg>
        <span>{{ title }}</span>
        <strong><bdi>{{ value }}</bdi></strong>
      </article>
    </div>
    <template v-if="rows.length">
      <div class="plots">
        <article>
          <h2>{{ t("مبلغ سفارش‌ها", "Order amounts") }}</h2>
          <small>{{
            t(
              "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
              "Up to 20 recent orders, oldest first",
            )
          }}</small>
          <svg viewBox="0 0 600 155" class="trend" aria-hidden="true">
            <path
              d="M0 15H600M0 77H600M0 140H600"
              stroke="var(--line)"
              stroke-dasharray="4 4"
            />
            <polyline
              :points="points.join(' ')"
              fill="none"
              stroke="var(--secondary,#cb6484)"
              stroke-width="3"
            />
            <circle
              v-for="[x, y] in points"
              :key="x"
              :cx="x"
              :cy="y"
              r="5"
              stroke="var(--secondary,#cb6484)"
              stroke-width="2"
              fill="var(--bg)"
            />
          </svg>
        </article>
        <article>
          <h2>{{ t("وضعیت همین سفارش‌ها", "Order breakdown") }}</h2>
          <div class="ring">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="var(--secondary,#cb6484)" />
              <circle
                cx="50"
                cy="50"
                r="42"
                pathLength="100"
                :stroke-dasharray="(closed * 100) / rows.length + ' 100'"
                stroke="var(--accent)"
              /></svg
            ><b>{{ fmt.format(rows.length) }}</b>
          </div>
          <div class="key">
            {{ t("باز", "Open") }} {{ fmt.format(rows.length - closed) }} ·
            {{ t("بسته", "Closed") }} {{ fmt.format(closed) }}
          </div>
        </article>
      </div>
      <article class="latest">
        <h2>{{ t("آخرین سفارش‌ها", "Recent orders") }}</h2>
        <table>
          <thead>
            <tr>
              <th
                v-for="x in [
                  t('سفارش', 'Order'),
                  t('تاریخ', 'Date'),
                  t('مبلغ', 'Amount'),
                  t('وضعیت', 'State'),
                ]"
                :key="x"
              >
                {{ x }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows.slice(0, 6)" :key="row.id">
              <td>
                <a href="#orders"
                  ><bdi>{{ row.number || row.id.slice(0, 8) }}</bdi></a
                >
              </td>
              <td>{{ date.format(new Date(row.date)) }}</td>
              <td>{{ money(row.netPrice ?? row.price) }}</td>
              <td>
                <span :class="{ closed: row.closed }">{{
                  row.closed ? t("بسته", "Closed") : t("باز", "Open")
                }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </article>
    </template>
    <article v-else>
      {{ t("هنوز سفارشی ثبت نشده است.", "No orders yet.") }}
    </article>
  </template>
</template>
