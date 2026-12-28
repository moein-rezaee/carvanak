<script setup>
import RegionMap from "./RegionMap.vue";
import { onMounted, watch, ref, computed, onUnmounted, nextTick } from "vue";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";
const lat = ref(35.69974),
  lng = ref(51.33805),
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
let map, pin;
const address = ref("");
watch(
  point,
  (v, old, cleanup) => {
    address.value = "";
    if (!v || typeof window.CARVANAK_NESHAN_REVERSE !== "function") return;
    const abort = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const data = await window.CARVANAK_NESHAN_REVERSE(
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
  key = ref(window.CARVANAK_NESHAN_KEY || "");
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
      css.href =
        "https://cdn.jsdelivr.net/npm/@neshan-maps-platform/leaflet@1.0.8/dist/leaflet.css";
      css.integrity =
        "sha384-0gmKf9t9ibJam9g6ABl64XFoT9MP8uF8vLDvQMsPub+6W0EjHt325pYZkaiDm3/Z";
      css.crossOrigin = "anonymous";
      document.head.append(css);
      await new Promise((ok, fail) => {
        const script = document.createElement("script");
        script.src = css.href.replace(".css", ".js");
        script.integrity =
          "sha384-FmPB/jyM+URfAGdiQpxG9Fh7TLD1yb7NAqe9+QTp60z0RKxyEsnXve0PpqGvcyZk";
        script.crossOrigin = "anonymous";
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
      zoom: 15,
    });
    pin = window.L.marker(center, { draggable: true }).addTo(map);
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
    active.value = false;
    error.value = "نقشهٔ نشان بارگیری نشد.";
  } finally {
    loading.value = false;
  }
}
onUnmounted(() => map?.remove());
</script>
<template>
  <div class="suite">
    <div class="map-shell">
      <RegionMap
        v-if="!active"
        :lat="point ? lat : 35.7"
        :lng="point ? lng : 51.4"
        @pick="set"
      />
      <div v-show="active" data-map ref="host" style="height: 100%"></div>
      <button class="geo-me" @click="locate">
        <Glyph name="locate-fixed" />موقعیت من
      </button>
      <div class="geo-label" role="status">
        <small>{{ active ? "نشان" : "نقشهٔ آفلاین · Natural Earth" }}</small
        ><bdi dir="ltr">{{ point || "—" }}</bdi
        ><span v-if="address">{{ address }}</span>
      </div>
    </div>
    <small
      >برای انتخاب، روی نقشه کلیک کنید. برای دیدن خیابان‌ها نقشهٔ نشان را فعال
      کنید.</small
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
      <Button :disabled="!point" @click="saved = point">ثبت موقعیت</Button
      ><output v-if="saved"
        >ثبت محلی · <bdi dir="ltr">{{ saved }}</bdi></output
      >
    </div>
  </div>
</template>
