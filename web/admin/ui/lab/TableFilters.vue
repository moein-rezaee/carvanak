<script setup>
import ComboBox from "./ComboBox.vue";
import Overlay from "./Overlay.vue";
import DatePicker from "../DatePicker.vue";
import Field from "./Field.vue";

import Button from "../Button.vue";
import { ref, watch } from "vue";
const props = defineProps({ columns: Array, filters: Object });
const open = defineModel();
const emit = defineEmits(["apply"]);
const draft = ref({});
watch(open, (v) => {
  if (v)
    draft.value = Object.fromEntries(
      props.columns.map((c) => [
        c.key,
        JSON.parse(
          JSON.stringify(
            props.filters[c.key] ??
              (c.options ? [] : ["number", "date"].includes(c.type) ? {} : ""),
          ),
        ),
      ]),
    );
});
function apply() {
  const result = {};
  for (const [k, v] of Object.entries(draft.value)) {
    if (
      v != null &&
      (typeof v === "object"
        ? Object.values(v).some((x) => x != null && x !== "")
        : String(v).trim())
    )
      result[k] = v;
  }
  emit("apply", result);
  open.value = false;
}
</script>
<template>
  <Overlay v-model="open" drawer title="فیلتر ستون‌ها"
    ><form class="lab-filter" v-if="open" @submit.prevent="apply">
      <template v-for="c in columns" :key="c.key">
        <div v-if="c.options">
          <ComboBox
            show-label
            v-model="draft[c.key]"
            :label="c.label"
            :options="c.options"
            searchable
            multiple
            :grouped="false"
            clearable
          />
        </div>
        <fieldset v-else-if="c.type === 'date' || c.type === 'number'">
          <legend>{{ c.label }}</legend>
          <template v-if="c.type === 'date'"
            ><DatePicker
              label="از تاریخ"
              v-model="draft[c.key].min" /><DatePicker
              label="تا تاریخ"
              :min="draft[c.key].min"
              v-model="draft[c.key].max"
          /></template>
          <template v-else
            ><Field
              label="حداقل"
              type="number"
              step="any"
              v-model="draft[c.key].min" /><Field
              label="حداکثر"
              type="number"
              step="any"
              :min="draft[c.key].min"
              v-model="draft[c.key].max"
          /></template>
        </fieldset>
        <Field v-else :label="c.label" v-model="draft[c.key]" />
      </template>
      <div class="row">
        <Button type="submit" variant="soft" tone="primary">اعمال فیلتر</Button
        ><Button
          variant="soft" tone="neutral"
          @click="
            emit('apply', {});
            open = false;
          "
          >پاک کردن همه</Button
        >
      </div>
    </form></Overlay
  >
</template>
