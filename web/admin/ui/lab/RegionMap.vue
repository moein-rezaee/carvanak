<script setup>
import { computed, ref, watch } from "vue";
import shapes from "./region.json";
const p = defineProps({ lat: Number, lng: Number });
const emit = defineEmits(["pick"]);
const cities = [
  ["تهران", 35.69, 51.39],
  ["تبریز", 38.08, 46.29],
  ["مشهد", 36.29, 59.61],
  ["اصفهان", 32.65, 51.68],
  ["شیراز", 29.59, 52.58],
  ["کرمان", 30.28, 57.08],
  ["اهواز", 31.32, 48.67],
  ["زاهدان", 29.49, 60.86],
  ["رشت", 37.28, 49.58],
  ["بندرعباس", 27.18, 56.27],
];
const zoom = ref(1),
  center = ref([53, 33]);
watch(
  () => [p.lng, p.lat],
  ([x, y]) => {
    if (
      Math.abs(x - center.value[0]) > 13 / zoom.value ||
      Math.abs(y - center.value[1]) > 6 / zoom.value
    )
      center.value = [x, y];
  },
);
const view = computed(() =>
  [
    center.value[0] - 17 / zoom.value,
    -center.value[1] - 9 / zoom.value,
    34 / zoom.value,
    18 / zoom.value,
  ].join(" "),
);
function change(f) {
  zoom.value = Math.max(1, Math.min(16, zoom.value * f));
  center.value = zoom.value === 1 ? [53, 33] : [p.lng, p.lat];
}
function pick(e) {
  const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    e.currentTarget.getScreenCTM().inverse(),
  );
  if (Math.abs(x) <= 180 && Math.abs(y) <= 90) emit("pick", -y, x);
}
</script>
<template>
  <svg
    class="atlas"
    :viewBox="view"
    preserveAspectRatio="xMidYMid slice"
    @click="pick"
    aria-label="نقشهٔ منطقه‌ای آفلاین"
  >
    <path
      v-for="([iran, d], i) in shapes"
      :key="i"
      :d="d"
      :fill="iran ? 'var(--bg)' : 'var(--soft)'"
      stroke="var(--line)"
      stroke-width="1"
      vector-effect="non-scaling-stroke"
    />
    <g
      v-for="[name, y, x] in cities"
      :key="name"
      :transform="'translate(' + x + ' ' + -y + ') scale(' + 1 / zoom + ')'"
      fill="var(--muted)"
    >
      <circle r=".095" />
      <text text-anchor="middle" y=".78" font-size=".65">{{ name }}</text>
    </g>
    <g
      :transform="'translate(' + lng + ' ' + -lat + ') scale(' + 1 / zoom + ')'"
    >
      <circle r=".65" fill="var(--primary)" opacity=".18" />
      <circle
        r=".32"
        fill="var(--primary)"
        stroke="var(--bg)"
        stroke-width=".08"
      />
    </g>
  </svg>
  <div class="map-zoom">
    <button :disabled="zoom === 16" aria-label="بزرگ‌نمایی" @click="change(2)">
      +</button
    ><button
      :disabled="zoom === 1"
      aria-label="کوچک‌نمایی"
      @click="change(0.5)"
    >
      −
    </button>
  </div>
</template>
