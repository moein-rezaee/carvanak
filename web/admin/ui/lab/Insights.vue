<script setup>
import MetricCard from "../MetricCard.vue";
import { ref, computed } from "vue";
import { ProgressRoot, ProgressIndicator } from "reka-ui";
import Tabs from "./Tabs.vue";
import Button from "../Button.vue";
import Choice from "./Choice.vue";
const iconsOn = ref(true);
import Glyph from "../Glyph.vue";
defineProps({ id: String });
const fa = (n) => n.toLocaleString("fa");
const mode = ref(0),
  metric = ref(0),
  day = ref(6),
  progress = ref(55);
const data = computed(() =>
  metric.value ? [8, 12, 10, 19, 14, 22, 18] : [18, 34, 21, 53, 42, 61, 72],
);
const days = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];
const cards = [
  ["success", "circle-check", "پرداخت موفق", "۱۲۴", "۸٪ رشد نسبت به دیروز"],
  ["info", "package", "سفارش امروز", "۱۴۲", "۱۸ سفارش جدید"],
  ["warning", "clock", "منتظر ارسال", "۱۵", "مهلت تا ساعت ۱۶"],
  ["danger", "circle-alert", "خطای پرداخت", "۳", "نیازمند پیگیری"],
];
</script>
<template>
  <div class="suite">
    <template v-if="id === 'chart'">
      <div class="between">
        <Tabs
          :items="['فروش', 'تعداد سفارش']"
          v-model="metric"
          label="شاخص"
        /><Tabs :items="['خطی', 'ستونی']" v-model="mode" label="نمودار" />
      </div>
      <output
        >{{ days[day] }} · <b>{{ fa(data[day]) }}</b>
        {{ metric ? "سفارش" : "میلیون تومان" }}</output
      >
      <div class="plot" dir="ltr">
        <svg
          v-if="!mode"
          viewBox="0 0 700 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            :points="
              data
                .map((v, i) =>
                  [50 + i * 100, 200 - (180 * v) / Math.max(...data)].join(','),
                )
                .join(' ')
            "
          />
        </svg>
        <button
          v-for="(v, i) in data"
          :key="i"
          :aria-label="days[i] + ' ' + fa(v)"
          :aria-pressed="day === i"
          @focus="day = i"
          @mouseenter="day = i"
          @click="day = i"
        >
          <i
            :class="{ bar: mode }"
            :style="{ '--v': (90 * v) / Math.max(...data) + '%' }"
          ></i
          ><span>{{ days[i] }}</span>
        </button>
      </div>
    </template>
    <template v-else-if="id === 'stats'">
      <Tabs
        :items="['تفصیلی', 'فشرده', 'بارگذاری', 'بدون داده', 'پیشخوان']"
        label="حالت کارت"
        v-model="mode"
      />
      <Choice v-model="iconsOn" kind="switch">نمایش آیکون</Choice>
      <div v-if="mode === 4" class="metrics">
        <MetricCard v-for="[tone, icon, title, value] in [
          ['info','shopping-bag','کل سفارش‌ها','۴'],
          ['primary','wallet','مبلغ سفارش‌ها','۱٬۳۲۴٬۰۰۰'],
          ['warning','package','سفارش باز','۳'],
          ['success','badge-check','سفارش بسته','۱']
        ]" :key="tone" stacked :icon="iconsOn ? icon : undefined" :tone="tone"
          :title="title" :value="value" :unit="tone === 'primary' ? 'تومان' : undefined" />
      </div>
      <div v-else class="metrics" :class="{ plain: !iconsOn }">
        <MetricCard
          v-for="[tone, icon, title, value, desc] in cards"
          :key="tone" :tone="tone" :icon="iconsOn ? icon : undefined" :title="title"
          :value="mode === 2 ? '…' : mode === 3 ? '—' : value"
          :description="!mode ? desc : mode === 3 ? 'داده‌ای ثبت نشده' : undefined"
        />
      </div>
    </template>
    <template v-else>
      <div class="between">
        <b>تکمیل پرونده</b><output>{{ fa(progress) }}٪</output>
      </div>
      <ProgressRoot
        class="meter"
        aria-label="تکمیل پرونده"
        :model-value="progress"
        ><ProgressIndicator
          :style="{
            width: progress + '%',
            background: progress === 100 ? 'var(--success)' : 'var(--primary)',
          }"
      /></ProgressRoot>
      <div class="between">
        <svg
          width="86"
          height="86"
          viewBox="0 0 86 86"
          role="img"
          :aria-label="fa(progress) + ' درصد'"
        >
          <circle
            v-for="(n, index) in [100, progress]"
            :key="index"
            cx="43"
            cy="43"
            r="36"
            fill="none"
            stroke-width="7"
            :stroke="index ? 'var(--primary)' : 'var(--line)'"
            transform="rotate(-90 43 43)"
            pathLength="100"
            :stroke-dasharray="n + ' 100'"
          />
          <text x="43" y="49" text-anchor="middle" fill="currentColor">
            {{ fa(progress) }}٪
          </text>
        </svg>
        <div class="row">
          <Button
            variant="soft"
            :disabled="!progress"
            @click="progress = Math.max(0, progress - 15)"
            >کاهش</Button
          ><Button
            :disabled="progress === 100"
            @click="progress = Math.min(100, progress + 15)"
            >افزایش</Button
          >
        </div>
      </div>
      <div class="steps" aria-label="مراحل تکمیل">
        <span
          v-for="(t, i) in ['اطلاعات', 'مدارک', 'بررسی', 'تأیید']"
          :key="t"
          :class="{ past: progress >= (i + 1) * 25 }"
          >{{ t }}</span
        >
      </div>
      <small>همگام‌سازی با زمان نامشخص</small
      ><ProgressRoot
        class="meter waiting"
        aria-label="همگام‌سازی"
        :model-value="null"
        ><ProgressIndicator
      /></ProgressRoot>
    </template>
  </div>
</template>
