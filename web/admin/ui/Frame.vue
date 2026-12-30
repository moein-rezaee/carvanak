<script setup>
import { ref } from "vue";
const expanded = ref(false);
const toggle = ref();
function closeMenu(event) {
  if (!expanded.value) return;
  if (event.type === "click" && !event.target.closest("a, .mini-nav button")) return;
  expanded.value = false;
  if (event.type === "keydown") toggle.value.focus();
}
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
        <button ref="toggle" class="frame-toggle" type="button" aria-controls="frame-navigation"
          :aria-label="expanded ? collapseLabel : expandLabel" :aria-expanded="expanded"
          @click="expanded = !expanded" @keydown.esc="closeMenu">
          <Glyph name="panel-right" :size="20" />
        </button>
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
    <aside id="frame-navigation" :class="{ expanded }" @click="closeMenu" @keydown.esc="closeMenu">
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
