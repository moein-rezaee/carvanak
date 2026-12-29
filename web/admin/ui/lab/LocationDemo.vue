<script setup>
import { onMounted, watch, ref, computed, onUnmounted, nextTick } from "vue";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";
const props=defineProps({latitude:{type:Number,default:35.689},longitude:{type:Number,default:51.389},apiKey:String,reverse:Function,sdkBase:{type:String,default:"neshan/"}})
const emit=defineEmits(["select"])
const lat = ref(props.latitude),
  lng = ref(props.longitude),
  saved = ref(""),
  error = ref(""),
  host = ref(),
  active = ref(false);
const point = computed(() =>
  Number.isFinite(lat.value) &&
  Number.isFinite(lng.value) &&
  Math.abs(lat.value) <= 90 &&
  Math.abs(lng.value) <= 180
    ? lat.value + "," + lng.value
    : "",
);
let map, pin, observer;
const link = ref("");
function importLink() {
  const m = link.value
    .trim()
    .match(
      /^https?:\/\/(?:www\.)?neshan\.org\/maps\/?#c(-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)(?:-\d+(?:\.\d+)?z(?:-\d+(?:\.\d+)?p)?)?$/i,
    );
  if (!m || Math.abs(+m[1]) > 90 || Math.abs(+m[2]) > 180) {
    error.value = "نشانی مرکز نقشهٔ نشان با ‎#c‎ لازم است.";
    return;
  }
  set(+m[1], +m[2]);
  link.value = "";
}
function resetMap() {
  observer?.disconnect();
  map?.remove();
  map = pin = null;
  active.value = false;
}
const address = ref("");
watch(
  point,
  (v, old, cleanup) => {
    address.value = "";
    if (!v || typeof (props.reverse || window.CARVANAK_NESHAN_REVERSE) !== "function") return;
    const abort = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const data = await (props.reverse || window.CARVANAK_NESHAN_REVERSE)(
          lat.value,
          lng.value,
          abort.signal,
        );
        if (!abort.signal.aborted)
          address.value =
            data?.formatted_address || data?.formattedAddress || "";
      } catch {
        if (!abort.signal.aborted) address.value = "نشانی در دسترس نیست";
      }
    }, 350);
    cleanup(() => {
      clearTimeout(timer);
      abort.abort();
    });
  },
  { immediate: true },
);
onMounted(() => {
  if (key.value) load();
});

const loading = ref(false),
  key = ref(props.apiKey || window.CARVANAK_NESHAN_KEY || "");
function set(a, b) {
  lat.value = +a.toFixed(6);
  lng.value = +b.toFixed(6);
  error.value = "";
  sync();
}
function sync() {
  if (map && point.value) {
    const pos = { lat: lat.value, lng: lng.value };
    map.panTo(pos);
    pin.setLatLng(pos);
  }
}
function locate() {
  if (!navigator.geolocation) {
    error.value = "مکان‌یابی در دسترس نیست";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (p) => set(p.coords.latitude, p.coords.longitude),
    () => (error.value = "موقعیت دریافت نشد. مختصات را وارد کنید."),
    { timeout: 8000 },
  );
}
async function load() {
  if (!key.value.trim()) {
    error.value = "کلید وب نشان برای نمایش نقشه لازم است.";
    return;
  }
  loading.value = true;
  try {
    if (!window.L) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = props.sdkBase+"leaflet.css";
      document.head.append(css);
      await new Promise((ok, fail) => {
        const script = document.createElement("script");
        script.src = props.sdkBase+"leaflet.js";
        script.onload = ok;
        script.onerror = fail;
        document.head.append(script);
      });
    }
    active.value = true;
    await nextTick();
    if (!host.value) return;
    const center = [lat.value, lng.value];
    map = new window.L.Map(host.value, {
      key: key.value.trim(),
      maptype: "neshan",
      center,
      zoom: 11,
    });
    pin = window.L.marker(center, {
      draggable: true,
      icon: window.L.divIcon({
        className: "neshan-point",
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      }),
    }).addTo(map);
    map.invalidateSize();
    observer = new MutationObserver(() => {
      if (
        active.value &&
        host.value &&
        !host.value.querySelector(".neshan-point")
      ) {
        error.value =
          "اتصال به نشان برقرار نشد. کلید و دامنه را بررسی کنید یا از نشانی نقشه استفاده کنید.";
      }
    });
    observer.observe(host.value, { childList: true, subtree: true });
    map.on("click", ({ latlng }) => set(latlng.lat, latlng.lng));
    pin.on("dragend", () => {
      const pos = pin.getLatLng();
      set(pos.lat, pos.lng);
    });
    map.on(
      "tileerror",
      () =>
        (error.value = "نقشهٔ نشان در دسترس نیست. کلید و دامنه را بررسی کنید."),
    );
    error.value = "";
  } catch {
    resetMap();
    error.value = "نقشهٔ نشان بارگیری نشد.";
  } finally {
    loading.value = false;
  }
}
onUnmounted(resetMap);
</script>
<template>
  <div class="suite">
    <div class="map-shell">
      <div v-if="!active" class="map-intro">
        <Glyph name="map-pin" :size="30" /><b>انتخاب موقعیت روی نشان</b
        ><span>برای انتخاب مستقیم، کلید وب نشان را وارد کنید.</span
        ><a
          :href="
            'https://neshan.org/maps#c' +
            (point ? lat : 35.689) +
            '-' +
            (point ? lng : 51.389) +
            '-11z-0p'
          "
          target="_blank"
          rel="noopener noreferrer"
          >باز کردن نقشهٔ نشان ↗</a
        >
      </div>
      <div v-if="active" data-map ref="host" style="height: 100%"></div>
      <button class="geo-me" @click="locate">
        <Glyph name="locate-fixed" />موقعیت من
      </button>
      <div class="geo-label" role="status">
        <small>{{ active ? "نشان" : "مختصات" }}</small><bdi dir="ltr">{{
          point || "—"
        }}</bdi
        ><span v-if="address">{{ address }}</span>
      </div>
    </div>
    <div class="row" v-if="active">
      <small>روی نقشه کلیک کنید یا نشانگر را بکشید.</small
      ><Button variant="ghost" @click="resetMap">تغییر کلید</Button>
    </div>
    <template v-else
      ><small
        >بدون کلید، نقطه را در مرکز نقشهٔ نشان قرار دهید و نشانی نوار مرورگر را
        اینجا بچسبانید.</small
      >
      <form class="row" @submit.prevent="importLink">
        <input
          aria-label="نشانی نقشه نشان"
          v-model="link"
          dir="ltr"
          placeholder="https://neshan.org/maps#c…"
        /><Button type="submit" variant="soft">انتخاب مرکز نقشه</Button>
      </form></template
    >
    <div class="row" v-if="!active">
      <input
        aria-label="کلید وب نشان"
        placeholder="کلید وب نشان"
        autocomplete="off"
        type="password"
        v-model="key"
      /><Button :disabled="!point || loading" variant="soft" @click="load"
        >نمایش نقشهٔ نشان</Button
      >
    </div>
    <div class="pair">
      <label
        >عرض جغرافیایی<input
          type="number"
          dir="ltr"
          step="any"
          min="-90"
          max="90"
          v-model.number="lat"
          @change="sync" /></label
      ><label
        >طول جغرافیایی<input
          type="number"
          step="any"
          dir="ltr"
          min="-180"
          max="180"
          v-model.number="lng"
          @change="sync"
      /></label>
    </div>
    <small role="alert" v-if="!point || error">{{
      !point ? "عرض بین ۹۰± و طول بین ۱۸۰± باشد." : error
    }}</small>
    <div class="row">
      <Button :disabled="!point" @click="saved = point;emit('select',{lat,lng,address})">ثبت موقعیت</Button
      ><output v-if="saved"
        >ثبت محلی · <bdi dir="ltr">{{ saved }}</bdi></output
      >
    </div>
  </div>
</template>
