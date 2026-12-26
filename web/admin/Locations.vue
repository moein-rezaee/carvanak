<script setup lang="ts">
import { ref } from "vue";
const { t } = defineProps<{ t: (fa: string, en: string) => string }>();
type Place = { id: string; name: string };
const busy = ref(false),
  countries = ref<Place[]>([]),
  provinces = ref<Place[]>([]),
  cities = ref<Place[]>([]),
  country = ref(""),
  province = ref(""),
  name = ref(""),
  error = ref("");
async function api(path: string, data?: object) {
  const r = await fetch("/v1/api/" + path, {
    method: data ? "POST" : "GET",
    headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined,
  });
  if (!r.ok) throw Error();
  return r.json();
}
async function load(add = false) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try {
    if (add) {
      const value = name.value.trim();
      if (!value) throw Error();
      const payload = { name: value, countryId: country.value };
      if (!country.value)
        country.value = (await api("Country", { name: value })).id;
      else if (!province.value)
        province.value = (await api("Province", payload)).id;
      else await api("City", { ...payload, provinceId: province.value });
      name.value = "";
    }
    countries.value = await api("Country");
    provinces.value = country.value
      ? await api("Province/ByCountry/" + country.value)
      : [];
    cities.value = province.value
      ? await api("City/ByProvince/" + province.value)
      : [];
  } catch {
    error.value = t(
      "نام یا دسترسی را بررسی کنید.",
      "Check the name or permissions.",
    );
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <details
    id="locations"
    class="tax"
    @toggle="($event.target as HTMLDetailsElement).open && load()"
  >
    <summary>{{ t("کشور، استان و شهر", "Address locations") }}</summary>
    <form @submit.prevent="load(true)">
      <label
        >{{ t("کشور", "Country")
        }}<select
          :disabled="busy"
          v-model="country"
          @change="
            province = '';
            load();
          "
        >
          <option value="">{{ t("کشور جدید", "New country") }}</option>
          <option v-for="x in countries" :key="x.id" :value="x.id">
            {{ x.name }}
          </option>
        </select></label
      >
      <label v-if="country"
        >{{ t("استان", "Province")
        }}<select :disabled="busy" v-model="province" @change="load()">
          <option value="">{{ t("استان جدید", "New province") }}</option>
          <option v-for="x in provinces" :key="x.id" :value="x.id">
            {{ x.name }}
          </option>
        </select></label
      >
      <p v-if="cities.length">{{ cities.map((x) => x.name).join("، ") }}</p>
      <label
        >{{
          province
            ? t("نام شهر", "City name")
            : country
              ? t("نام استان", "Province name")
              : t("نام کشور", "Country name")
        }}<input required maxlength="100" v-model="name" :disabled="busy"
      /></label>
      <button :disabled="busy">{{ t("ثبت موقعیت", "Save location") }}</button>
      <p role="status">{{ error }}</p>
    </form>
  </details>
</template>
