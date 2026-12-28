<script setup>
import { ref, computed, onUnmounted, nextTick } from "vue";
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
let map, listener, pin;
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
    pin.setPosition(pos);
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
  try {
    if (!window.google?.maps) {
      const key = window.CARVANAK_MAPS_KEY;
      if (!key) {
        error.value =
          "برای نقشهٔ تعاملی، کلید Google Maps لازم است. می‌توانید مختصات را دستی ثبت کنید.";
        return;
      }
      await new Promise((ok, fail) => {
        const s = document.createElement("script");
        s.src =
          "https://maps.googleapis.com/maps/api/js?language=fa&key=" +
          encodeURIComponent(key);
        s.onload = ok;
        s.onerror = fail;
        document.head.append(s);
      });
    }
    if (!host.value || !point.value) return;
    active.value = true; await nextTick(); if(!host.value)return;
    const pos = { lat: lat.value, lng: lng.value };
    map = new window.google.maps.Map(host.value, { center: pos, zoom: 15 });
    pin = new window.google.maps.Marker({ map, position: pos });
    listener = map.addListener("click", (e) =>
      set(e.latLng.lat(), e.latLng.lng()),
    );
    sync();
    error.value = "";
  } catch {
    active.value=false;
    error.value = "نقشه بارگیری نشد. مختصات را دستی ثبت کنید.";
  }
}
onUnmounted(() => listener?.remove());
</script>
<template>
  <div class="suite">
    <div v-show="active" ref="host" style="height: 280px"></div>
    <div class="row">
      <Glyph name="map-pin" /><Button
        v-if="!active"
        :disabled="!point"
        variant="soft"
        @click="load"
        >فعال‌سازی نقشه</Button
      ><Button variant="ghost" @click="locate">موقعیت من</Button
      ><a
        v-if="point"
        target="_blank"
        rel="noopener noreferrer"
        :href="
          'https://www.google.com/maps/search/?api=1&query=' +
          encodeURIComponent(point)
        "
        >مشاهده در Google Maps ↗</a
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
