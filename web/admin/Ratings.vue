<script setup lang="ts">
import { ref } from "vue";
const { t } = defineProps<{ t: (a: string, b: string) => string }>();
type Entry = { id: string; stars: number; kind: string; key: string };
const rows = ref<Entry[]>([]),
  busy = ref(false),
  message = ref("");
async function load(id = "", approve = false) {
  if (busy.value) return;
  busy.value = true;
  message.value = "";
  try {
    const path = "/checkout/api/ratings/pending";
    if (id) {
      const r = await fetch(path + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify({ approve }),
      });
      if (!r.ok) throw Error();
    }
    const r = await fetch(path);
    if (!r.ok) throw Error();
    const v = await r.json();
    rows.value = v;

    window.dispatchEvent(new CustomEvent("ratings-count",{detail:rows.value.length}))
    if (!rows.value.length)
      message.value = t("امتیازی در صف نیست.", "Queue empty.");
  } catch {
    message.value = t("فهرست را دوباره دریافت کنید.", "Please reload.");
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <section id="ratings">
    <h2>{{ t("بررسی امتیازها", "Rating moderation") }}</h2>
    <button :disabled="busy" @click="load()">
      {{ t("دریافت امتیازها", "Load pending ratings") }}
    </button>
    <p role="status">{{ message }}</p>
    <div v-for="(row, i) in rows" :key="row.id">
      <b
        >{{
          row.kind === "seller"
            ? t("فروشگاه", "Store")
            : row.kind === "product"
              ? t("کالا", "Product")
              : row.kind
        }}
        · <bdi>{{ row.key }}</bdi> · {{ "★".repeat(row.stars) }}</b
      >
      <button :disabled="busy" @click="load(row.id, true)">
        {{ t("انتشار", "Publish") }}
      </button>
      <button :disabled="busy" @click="load(row.id, false)">
        {{ t("رد", "Decline") }}
      </button>
    </div>
  </section>
</template>
