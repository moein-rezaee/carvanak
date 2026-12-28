<script setup>
import Glyph from "./Glyph.vue";
defineProps({
  home: String, title: String, menu: String,
  brand: { default: "کاروانک" },
  lightLabel: { default: "حالت روشن" },
  darkLabel: { default: "حالت تاریک" },
  expandLabel: { default: "باز کردن فهرست" },
  collapseLabel: { default: "جمع کردن فهرست" },
});
defineEmits(["toggle"]);
const dark = defineModel("dark");
const rail = defineModel("rail");
</script>
<template>
  <header>
    <div class="between">
      <div class="row">
        <a class="brand" :href="home">{{ brand }}</a>
        <span class="divider"></span><strong>{{ title }}</strong>
        <slot name="version" />
      </div>
      <div class="row">
        <slot name="actions" />
        <button
          class="icon outline"
          :aria-label="dark ? lightLabel : darkLabel"
          :aria-pressed="dark"
          @click="dark = !dark"
        >
          <Glyph :name="dark ? 'sun' : 'moon'" />
        </button>
      </div>
    </div>
  </header>
  <div class="layout" :class="{ rail }">
    <aside>
      <div class="between catalog-top">
        <b v-if="!rail">{{ menu }}</b
        ><button
          :aria-label="rail ? expandLabel : collapseLabel"
          :aria-expanded="!rail"
          @click="
            rail = !rail;
            $emit('toggle');
          "
        >
          <Glyph name="panel-right" :size="18" />
        </button>
      </div>
      <slot name="navigation" />
    </aside>
    <main><slot /></main>
  </div>
</template>
