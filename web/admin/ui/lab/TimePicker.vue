<script setup>
import { ref, nextTick } from "vue";
import { Time } from "@internationalized/date";
import {
  TimeFieldRoot,
  TimeFieldInput,
  PopoverRoot,
  PopoverTrigger,
  PopoverPortal,
  PopoverContent,
  RadioGroupRoot,
  RadioGroupItem,
} from "reka-ui";
import Tabs from "./Tabs.vue";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";
const mode = ref(1),
  value = ref(),
  open = ref(false),
  hour = ref(9),
  minute = ref(0);
const two = (n) => String(n).padStart(2, "0");
function now() {
  const d = new Date();
  hour.value = d.getHours();
  minute.value = d.getMinutes();
  reveal();
}
function focusHour() {
  nextTick(() => {
    document
      .querySelector(".times [aria-checked=true]")
      ?.focus({ preventScroll: true });
    reveal();
  });
}
function reveal() {
  nextTick(() =>
    document
      .querySelectorAll(".times [aria-checked=true]")
      .forEach((x) => x.scrollIntoView({ block: "nearest" })),
  );
}
function toggle(v) {
  open.value = v;
  if (v) {
    hour.value = value.value?.hour ?? 9;
    minute.value = value.value?.minute ?? 0;
    reveal();
  }
}
</script>
<template>
  <div class="time-demo">
    <Tabs :items="['ساده', 'کامل']" label="حالت انتخاب ساعت" v-model="mode" />
    <span id="hour-label">ساعت انتشار</span>
    <div class="hour-field">
      <TimeFieldRoot
        v-model="value"
        aria-labelledby="hour-label"
        dir="ltr"
        locale="en-GB"
        :hour-cycle="24"
        class="lab-hour"
        v-slot="{ segments }"
      >
        <TimeFieldInput
          v-for="part in segments"
          :key="part.part"
          :part="part.part"
          >{{ part.value }}</TimeFieldInput
        >
      </TimeFieldRoot>
      <button
        v-if="value"
        aria-label="پاک کردن ساعت"
        @click="value = undefined"
      >
        <Glyph name="x" :size="15" />
      </button>
      <PopoverRoot v-if="mode" :open="open" @update:open="toggle">
        <PopoverTrigger aria-label="انتخاب ساعت و دقیقه"
          ><Glyph name="clock"
        /></PopoverTrigger>
        <PopoverPortal
          ><PopoverContent
            class="lab-popup times"
            :side-offset="6"
            @open-auto-focus.prevent="focusHour"
          >
            <div dir="ltr" class="time-columns">
              <div v-for="(len, j) in [24, 60]" :key="len">
                <b>{{ j ? "دقیقه" : "ساعت" }}</b>
                <RadioGroupRoot
                  orientation="vertical"
                  :aria-label="j ? 'دقیقه' : 'ساعت'"
                  :model-value="j ? minute : hour"
                  @update:model-value="j ? (minute = $event) : (hour = $event)"
                >
                  <RadioGroupItem v-for="n in len" :key="n" :value="n - 1">{{
                    two(n - 1)
                  }}</RadioGroupItem>
                </RadioGroupRoot>
              </div>
            </div>
            <div class="between">
              <Button variant="ghost" @click="now">اکنون</Button
              ><Button
                @click="
                  value = new Time(hour, minute);
                  open = false;
                "
                >تأیید</Button
              >
            </div>
          </PopoverContent></PopoverPortal
        ></PopoverRoot
      >
    </div>
    <small>قالب ۲۴ ساعته · ساعت و دقیقه را تایپ کنید.</small>
  </div>
</template>
