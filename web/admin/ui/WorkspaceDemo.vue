<script setup>
import {defaults as navDefaults} from "./lab/NavGroups.options.js";

import NavGroups from "./lab/NavGroups.vue";
import Choice from "./lab/Choice.vue";
const multiple = ref(navDefaults.multiple);

import { computed, ref, nextTick } from "vue";
import {
  TooltipRoot,
  TooltipPortal,
  TooltipContent,
  TooltipTrigger,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
  FieldRoot,
  FieldControl,
} from "reka-ui";
import Glyph from "./Glyph.vue";
import { normalize } from "./normalize";
const groups = [
  ["فروش و مالی", "wallet", ["سفارش‌ها", "پرداخت‌ها"]],
  ["کاتالوگ", "boxes", ["محصولات", "دسته‌بندی‌ها", "موجودی"]],
  ["ارتباط با مشتری", "messages-square", ["تیکت‌ها"]],
  ["موقعیت‌ها", "map-pin", ["کشورها", "استان‌ها", "شهرها"]],
  ["ویترین و محتوا", "layers", ["فهرست‌ها"]],
];
const badges = {
  محصولات: { tone: "primary", text: "جدید" },
  تیکت‌ها: { tone: "danger", text: "۱ فوری" },
};
function badgeFor(items) {
  return items.map((item) => badges[item]).find(Boolean);
}
const compact = ref(navDefaults.compact),
  bar = ref();
async function reveal(group) {
  compact.value = false;
  query.value = "";
  open.value = multiple.value ? [...new Set([...open.value, group])] : [group];
  await nextTick();
  bar.value
    .querySelectorAll("h3 button")
    [groups.findIndex((g) => g[0] === group)]?.focus();
}
const active = ref("سفارش‌ها"),
  query = ref(""),
  open = ref([]);
const term = computed(() => normalize(query.value));
const matches = computed(() =>
  groups
    .map(([name, icon, items]) => [
      name,
      icon,
      items.filter((item) => normalize(name + item).includes(term.value)),
    ])
    .filter((g) => g[2].length),
);
const expanded = computed({
  get: () => (term.value ? matches.value.map((g) => g[0]) : open.value),
  set: (keys) => {
    if (!term.value) open.value = keys;
  },
});
function select(item, group) {
  active.value = item;
  if (group)
    open.value = multiple.value
      ? [...new Set([...open.value, group])]
      : [group];
  query.value = "";
}
</script>
<template>
  <nav
    ref="bar"
    class="workspace-story"
    :class="{ compact }"
    aria-label="نمونهٔ پیمایش مدیریت"
  >
    <div class="nav-caption">
      <strong v-if="!compact">مدیریت</strong>
      <button
        class="nav-toggle"
        :aria-label="compact ? 'باز کردن منو' : 'جمع کردن منو'"
        :aria-expanded="!compact"
        @click="
          compact = !compact;
          query = '';
        "
      >
        <Glyph name="panel-right" :size="18" />
      </button>
    </div>
    <template v-if="compact">
      <TooltipRoot
        v-for="[name, icon, items] in [
          ['پیشخوان', 'layout-dashboard', ['پیشخوان']],
          ...groups,
        ]"
        :key="name"
      >
        <TooltipTrigger
          :aria-label="
            badgeFor(items) ? name + '، ' + badgeFor(items).text : name
          "
          :aria-current="items.includes(active) ? 'true' : undefined"
          @click="name === 'پیشخوان' ? select(name) : reveal(name)"
          ><Glyph :name="icon" :size="18" /><span
            v-if="badgeFor(items)"
            class="nav-dot"
            aria-hidden="true"
            :data-tone="badgeFor(items).tone"
        /></TooltipTrigger>
        <TooltipPortal
          ><TooltipContent class="nav-hint" side="left" :side-offset="9">{{
            badgeFor(items) ? name + " · " + badgeFor(items).text : name
          }}</TooltipContent></TooltipPortal
        >
      </TooltipRoot>
    </template>
    <template v-else>
      <FieldRoot class="section-search">
        <Glyph name="search" :size="17" />
        <FieldControl
          v-model="query"
          type="search"
          aria-label="جست‌وجوی بخش‌ها"
          placeholder="جست‌وجوی بخش‌ها"
          @keydown.esc="query = ''"
        />
      </FieldRoot>
      <button
        v-if="normalize('پیشخوان').includes(term)"
        :aria-current="active === 'پیشخوان' ? 'page' : undefined"
        @click="select('پیشخوان')"
      >
        <Glyph name="layout-dashboard" :size="18" />پیشخوان
      </button>
      <Choice kind="switch" v-model="multiple">باز ماندن چند گروه</Choice
      ><NavGroups :multiple="multiple" v-model="expanded">
        <AccordionItem
          v-for="[name, icon, items] in matches"
          :key="name"
          :value="name"
        >
          <AccordionHeader
            ><AccordionTrigger :disabled="!!term">
              <Glyph :name="icon" :size="18" />{{ name
              }}<span
                v-if="!expanded.includes(name) && badgeFor(items)"
                class="nav-badge"
                :data-tone="badgeFor(items).tone"
                >{{ badgeFor(items).text }}</span
              ><Glyph
                v-if="!term"
                class="disclosure-arrow"
                name="chevron-down"
                :size="15"
              /> </AccordionTrigger
          ></AccordionHeader>
          <AccordionContent class="section-items">
            <button
              v-for="item in items"
              :key="item"
              :aria-current="active === item ? 'page' : undefined"
              @click="select(item, name)"
            >
              <span>{{ item }}</span>
              <span
                v-if="badges[item]"
                class="nav-badge"
                :data-tone="badges[item].tone"
                >{{ badges[item].text }}</span
              >
            </button>
          </AccordionContent>
        </AccordionItem>
      </NavGroups>
      <p
        role="status"
        v-if="!matches.length && !normalize('پیشخوان').includes(term)"
      >
        بخشی پیدا نشد.
      </p>
    </template>
  </nav>
</template>
