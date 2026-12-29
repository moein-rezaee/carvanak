<script setup>
import {defaults} from "./ChoiceTree.options.js";

import {
  TreeRoot,
  TreeItem,
  RadioGroupRoot,
  RadioGroupItem,
  RadioGroupIndicator,
  CheckboxRoot,
  CheckboxIndicator,
} from "reka-ui";
import Glyph from "../Glyph.vue";
import Button from "../Button.vue";
defineProps({
  nodes: { type: Array, required: true },
  multiple: {type:Boolean,default:defaults.multiple},
  label: { type: String, required: true },
  appearance: {
    default:defaults.appearance,
    type: String,
    validator: (v) => ["both", "icon", "text"].includes(v),
  },
  actionText: { type: String, default: "مشاهده" },
  actionIcon: { type: String, default: "eye" },
});
const selection = defineModel();
const expanded = defineModel("expanded", { default: () => [] });
const emit = defineEmits(["action"]);
</script>
<template>
  <TreeRoot
    v-slot="{ flattenItems }"
    v-model="selection"
    v-model:expanded="expanded"
    :multiple="multiple"
    :selection-behavior="!multiple ? 'replace' : 'toggle'"
    class="lab-tree"
    dir="rtl"
    :aria-label="label"
    :items="nodes"
    :get-key="(node) => node.id"
  >
    <TreeItem
      v-for="node in flattenItems"
      :key="node.value.id"
      v-slot="{ isExpanded, isSelected }"
      v-bind="node.bind"
      :style="{ '--depth': node.level - 1 }"
      @select="node.value.children && $event.preventDefault()"
    >
      <Glyph
        v-if="node.value.children"
        :size="16"
        :name="isExpanded ? 'chevron-down' : 'chevron-left'"
      />
      <span v-else class="lab-choice tree-choice" inert aria-hidden="true">
        <CheckboxRoot
          v-if="multiple"
          as="span"
          tabindex="-1"
          :model-value="isSelected"
          ><CheckboxIndicator
            ><Glyph name="check" :size="14" /></CheckboxIndicator
        ></CheckboxRoot>
        <RadioGroupRoot v-else :model-value="isSelected ? node.value.id : ''"
          ><RadioGroupItem as="span" :value="node.value.id"
            ><RadioGroupIndicator /></RadioGroupItem
        ></RadioGroupRoot>
      </span>
      {{ node.value.title }}
      <Button
        v-if="appearance"
        size="sm"
        variant="ghost"
        :aria-label="actionText + ' ' + node.value.title"
        :icon-label="
          appearance === 'icon'
            ? actionText + ' ' + node.value.title
            : undefined
        "
        @pointerdown.stop
        @keydown.stop
        @click.stop="emit('action', node.value)"
      >
        <template v-if="appearance !== 'text'" #icon
          ><Glyph :name="actionIcon" /></template
        ><template v-if="appearance !== 'icon'">{{
          actionText
        }}</template></Button
      >
    </TreeItem>
  </TreeRoot>
</template>
