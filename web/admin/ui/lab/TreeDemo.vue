<script setup>
import {defaults} from "./ChoiceTree.options.js";

import { ref } from "vue";
import ChoiceTree from "./ChoiceTree.vue";
const nodes = [
  {
    id: "ir",
    title: "ایران",
    children: [
      {
        id: "teh",
        title: "استان تهران",
        children: [
          { id: "tehran", title: "تهران" },
          { id: "rey", title: "ری" },
        ],
      },
      {
        id: "fr",
        title: "استان فارس",
        children: [
          { id: "shiraz", title: "شیراز" },
          { id: "fasa", title: "فسا" },
        ],
      },
      {
        id: "gi",
        title: "استان گیلان",
        children: [{ id: "rasht", title: "رشت" }],
      },
    ],
  },
];

import SelectBox from "../SelectBox.vue";
import Overlay from "./Overlay.vue";
const single = ref(nodes[0].children[0].children[0]),
  many = ref([single.value]);
const mode = ref(defaults.multiple?"multiple":"single"),
  appearance = ref(defaults.appearance),
  expanded = ref(["ir", "teh"]);
const detail = ref(null),
  open = ref(false);
function inspect(node) {
  detail.value = node;
  open.value = true;
}
</script>
<template>
  <div class="tree-demo">
    <div class="tree-tools">
      <label
        >نوع انتخاب<SelectBox
          ><select aria-label="نوع انتخاب" v-model="mode">
            <option value="single">تک‌انتخابی</option>
            <option value="multiple">چندانتخابی</option>
          </select></SelectBox
        ></label
      >
      <label
        >عملیات ردیف<SelectBox
          ><select aria-label="عملیات ردیف" v-model="appearance">
            <option value="both">متن و آیکون</option>
            <option value="icon">فقط آیکون</option>
            <option value="text">فقط متن</option>
          </select></SelectBox
        ></label
      >
    </div>
    <ChoiceTree
      :key="mode"
      label="انتخاب موقعیت"
      :nodes="nodes"
      :appearance="appearance"
      :multiple="mode === 'multiple'"
      :model-value="mode === 'single' ? single : many"
      @update:model-value="
        mode === 'single' ? (single = $event) : (many = $event)
      "
      v-model:expanded="expanded"
      @action="inspect"
    />
    <p role="status">
      {{
        mode === "single"
          ? single?.title
          : many.map((n) => n.title).join("، ") || "شهری انتخاب نشده است"
      }}
    </p>
    <Overlay v-model="open" title="جزئیات موقعیت"
      ><strong>{{ detail?.title }}</strong>
      <p>
        {{ detail?.children?.map((n) => n.title).join("، ") || "شهر" }}
      </p></Overlay
    >
  </div>
</template>
