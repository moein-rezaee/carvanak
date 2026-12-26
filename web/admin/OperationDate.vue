<script setup>
import { ref, watch } from "vue";
import DatePicker from "./ui/DatePicker.vue";
const props = defineProps([
  "withTime",
  "label",
  "calendar",
  "field",
  "required",
]);
const value = defineModel();
const day = ref(""),
  time = ref("");
watch(
  value,
  (v) => {
    if (!v || !props.withTime) {
      day.value = v || "";
      time.value = "";
      return;
    }
    const instant = new Date(v);
    if (!Number.isFinite(instant.getTime())) return;
    const local = new Date(
      instant.getTime() - instant.getTimezoneOffset() * 60000,
    ).toISOString();
    day.value = local.slice(0, 10);
    time.value = local.slice(11, 16);
  },
  { immediate: true },
);
function change(d, h) {
  day.value = d;
  time.value = d ? h : "";
  value.value =
    props.withTime && d ? new Date(d + "T" + (h || "00:00")).toISOString() : d;
}
</script>
<template>
  <div class="operation-date">
    <DatePicker
      :label="label"
      :calendar="calendar"
      :required="required"
      :model-value="day"
      @update:model-value="change($event, time)"
    />
    <input
      v-if="withTime"
      type="time"
      :aria-label="label"
      :value="time"
      :disabled="!day"
      :required="!!day"
      @change="change(day, $event.target.value)"
    />
    <input type="hidden" :name="field" :value="value" />
  </div>
</template>
