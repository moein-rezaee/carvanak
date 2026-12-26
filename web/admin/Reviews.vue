<script setup lang="ts">
import { ref } from "vue";
const { t } = defineProps<{ t: (a: string, b: string) => string }>();
type Entry = { id: string; text: string; item: string };
const rows = ref<Entry[]>([]),
  items = ref<{ name: string; code: string }[]>([]),
  busy = ref(false),
  message = ref("");
async function load(id = "", approve = false) {
  if (busy.value) return;
  busy.value = true;
  message.value = "";
  try {
    const path = "/checkout/api/moderation";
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
    rows.value = v.reviews;
    items.value = v.items;
    window.dispatchEvent(new CustomEvent("reviews-count",{detail:rows.value.length}))
    if (!rows.value.length)
      message.value = t("صف بررسی خالی است.", "Queue empty.");
  } catch {
    message.value = t("فهرست را دوباره دریافت کنید.", "Please reload.");
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <section id="reviews">
    <h2>{{ t("بررسی دیدگاه‌ها", "Review moderation") }}</h2>
    <button :disabled="busy" @click="load()">
      {{ t("دریافت دیدگاه‌ها", "Load pending reviews") }}
    </button>
    <p role="status">{{ message }}</p>
    <div v-for="(row, i) in rows" :key="row.id">
      <b>{{ items[i]?.name }} · {{ items[i]?.code }}</b>
      <p dir="auto" style="overflow-wrap: anywhere">{{ row.text }}</p>
      <button :disabled="busy" @click="load(row.id, true)">
        {{ t("انتشار", "Publish") }}
      </button>
      <button :disabled="busy" @click="load(row.id, false)">
        {{ t("رد", "Decline") }}
      </button>
    </div>
  </section>
</template>
