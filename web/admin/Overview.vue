<script setup>
import Button from "./ui/Button.vue";
import { Badge } from "./ui/parts.js";
import Empty from "./ui/lab/Empty.vue";
import ChartPoint from "./ui/ChartPoint.vue";
import MetricCard from "./ui/MetricCard.vue";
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
const unit = toman ? t("تومان", "Toman") : t("ریال", "Rial");
const amountText = n => fmt.format(n / (toman ? 10 : 1));
const money = n => amountText(n) + " " + unit;
const date = new Intl.DateTimeFormat(document.documentElement.lang, {
  month: "short",
  day: "numeric",
});
const rows = computed(() => data.value?.items || []);
const closed = computed(() => rows.value.filter((x) => x.closed).length);
const percent = new Intl.NumberFormat(document.documentElement.lang, {style:"percent",maximumFractionDigits:1});
const partial = computed(() => data.value.totalCount > rows.value.length);
const cards = computed(() => [
  [
    "shopping-bag", "info",
    t("کل سفارش‌ها", "All orders"),
    fmt.format(data.value.totalCount),
  ],
  [
    "wallet", "primary",
    partial.value ? t("مبلغ سفارش‌های اخیر", "Recent order total") : t("مبلغ سفارش‌ها", "Order total"),
    amountText(rows.value.reduce((sum, x) => sum + amount(x), 0)), unit,
  ],
  [
    "package", "warning",
    partial.value ? t("باز از سفارش‌های اخیر", "Recent open orders") : t("سفارش باز", "Open orders"),
    fmt.format(rows.value.length - closed.value),
  ],
  [
    "badge-check", "success",
    partial.value ? t("بسته از سفارش‌های اخیر", "Recent closed orders") : t("سفارش بسته", "Closed orders"),
    fmt.format(closed.value),
  ],
]);
const selected = ref(0);
const amount = row => row.netPrice ?? row.price;
const peak = computed(() => Math.max(0, ...rows.value.map(amount)));
function orderLabel(row, index) {
  return [
    row.number || t("سفارش", "Order") + " " + fmt.format(index + 1),
    date.format(new Date(row.date)), money(amount(row))
  ].join(" · ");
}
function move(event, index) {
  const keys = { Home: 0, End: rows.value.length - 1 };
  const rtl = event.currentTarget.matches(":dir(rtl)");
  keys.ArrowRight = index + (rtl ? -1 : 1);
  keys.ArrowLeft = index + (rtl ? 1 : -1);
  if (!Object.hasOwn(keys, event.key)) return;
  event.preventDefault();
  selected.value = Math.max(0, Math.min(rows.value.length - 1, keys[event.key]));
  event.currentTarget.parentElement.children[selected.value].focus();
}
function openOrder(id) {
  location.hash = "orders";
  document.getElementById("orders")?.dispatchEvent(new CustomEvent("record", {
    detail: {path: "/v1/api/Order/{id}", key: "id", value: id}
  }));
}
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
      <div class="dash-identity">
        <h1>{{ t("پیشخوان", "Overview") }}</h1>
        <span v-if="nameOfStore" class="dash-store">
          <Glyph name="store" :size="16" /><bdi>{{ nameOfStore }}</bdi>
        </span>
      </div>
      <small role="status" v-if="pages.has('orders') && !failed">
        <template v-if="!data">{{ t("در حال دریافت سفارش‌ها…", "Loading orders…") }}</template>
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
  <Empty v-if="!pages.has('orders')" class="dashboard-empty"
    :title="t('هنوز گزارشی برای نمایش وجود ندارد.', 'No reports to display yet.')">
    <template #icon><Glyph name="layout-dashboard" :size="42" /></template>
    <p>{{ t("گزارش‌های بخش‌های فعال و در دسترس شما اینجا نمایش داده می‌شوند.", "Reports from available modules will appear here.") }}</p>
  </Empty>
  <Empty v-else-if="failed" error :title="t('دریافت سفارش‌ها ناموفق بود.', 'Could not load orders.')">
    <Button class="dash-retry" @click="refresh">{{ t("تلاش دوباره", "Retry") }}</Button>
  </Empty>
  <template v-else-if="data">
    <div class="metrics">
      <MetricCard v-for="[icon, tone, title, value, suffix] in cards" :key="icon"
        stacked :icon="icon" :title="title" :tone="tone" :value="value" :unit="suffix" />
    </div>
    <template v-if="rows.length">
      <div class="plots">
        <article class="order-amounts">
          <div class="amount-heading">
            <h2 id="amount-title">{{ t("مبلغ سفارش‌ها", "Order amounts") }}</h2>
            <strong>{{ money(amount(rows[selected])) }}</strong>
          </div>
          <div class="amount-caption" aria-live="polite">
            <bdi>{{ rows[selected].number || t("سفارش", "Order") + " " + fmt.format(selected + 1) }}</bdi>
            · {{ date.format(new Date(rows[selected].date)) }}
            · {{ t("از جدید به قدیم", "Newest first") }}
          </div>
          <div class="amount-plot">
            <div class="amount-scale" aria-hidden="true">
              <span>{{ fmt.format(peak / (toman ? 10 : 1)) }}</span>
              <span v-if="peak">{{ fmt.format(peak / (toman ? 20 : 2)) }}</span>
              <span v-if="peak">{{ fmt.format(0) }}</span>
            </div>
            <div class="amount-bars" role="group" aria-labelledby="amount-title">
              <ChartPoint v-for="(row,i) in rows" :key="row.id" bar
                :label="orderLabel(row,i)" :selected="i===selected"
                :percent="peak ? amount(row)*100/peak : 0"
                :tabindex="i===selected ? 0 : -1" @click="selected=i" @keydown="move($event,i)"
              >{{ fmt.format(i+1) }}</ChartPoint>
            </div>
          </div>
        </article>
        <article>
          <h2>{{ t("وضعیت سفارش‌ها", "Order breakdown") }}</h2>
          <div class="ring">
            <svg aria-hidden="true" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="var(--warning)" />
              <circle
                cx="50"
                cy="50"
                r="42"
                pathLength="100"
                :stroke-dasharray="(closed * 100) / rows.length + ' 100'"
                stroke="var(--success)"
              /></svg
            ><b>{{ fmt.format(rows.length) }} <small>{{ t("سفارش","orders") }}</small></b>
          </div>
          <dl class="order-key">
            <div v-for="(count,i) in [rows.length - closed, closed]" :key="i">
              <dt>{{ i ? t("بسته","Closed") : t("باز","Open") }}</dt>
              <dd>{{ fmt.format(count) }} <bdi>({{ percent.format(count / rows.length) }})</bdi></dd>
            </div>
          </dl>
        </article>
      </div>
      <article class="latest">
        <h2>{{ t("آخرین سفارش‌ها", "Recent orders") }}</h2>
        <table :aria-label="t('آخرین سفارش‌ها', 'Recent orders')">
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
            <tr v-for="(row,i) in rows.slice(0, 6)" :key="row.id">
              <td>
                <Button variant="ghost" class="order-link" @click="openOrder(row.id)"
                  :aria-label="orderLabel(row,i)">
                  <bdi>{{ row.number || t("سفارش", "Order") + " " + fmt.format(i+1) }}</bdi>
                  <Glyph name="chevron-left" :size="14"/>
                </Button>
              </td>
              <td>{{ date.format(new Date(row.date)) }}</td>
              <td>{{ money(row.netPrice ?? row.price) }}</td>
              <td>
                <Badge :tone="row.closed ? 'success' : 'warning'">{{
                  row.closed ? t("بسته", "Closed") : t("باز", "Open")
                }}</Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </article>
    </template>
    <Empty v-else :title="t('هنوز سفارشی ثبت نشده است.', 'No orders yet.')" />
  </template>
</template>
