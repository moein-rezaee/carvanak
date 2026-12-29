<script setup>
import ChartPoint from "./ChartPoint.vue";
defineProps({
  data: { type: Array, required: true },
  days: { type: Array, required: true },
  mode: Number,
});
const day = defineModel({ default: 0 });
const fa = (n) => n.toLocaleString("fa");
</script>
<template>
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
              [
                ((i + 0.5) * 700) / data.length,
                200 - (180 * v) / Math.max(1, ...data),
              ].join(','),
            )
            .join(' ')
        "
      />
    </svg>
    <ChartPoint
      v-for="(v, i) in data"
      :key="i"
      :label="days[i] + ' ' + fa(v)"
      :selected="day === i"
      :bar="Boolean(mode)"
      :percent="(90 * v) / Math.max(1, ...data)"
      @focus="day = i"
      @mouseenter="day = i"
      @click="day = i"
      >{{ days[i] }}</ChartPoint
    >
  </div>
</template>
