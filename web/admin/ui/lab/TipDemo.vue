<script setup>
import { ref } from "vue";
import {
  TooltipRoot,
  TooltipTrigger,
  TooltipPortal,
  TooltipContent,
  TooltipArrow,
} from "reka-ui";
import Choice from "./Choice.vue";
import Glyph from "../Glyph.vue";
const props=defineProps({arrow:{type:Boolean,default:true},delay:Boolean,detail:Boolean})
const arrow = ref(props.arrow),
  delay = ref(props.delay),
  detail = ref(props.detail);
</script>
<template>
  <div class="tip-demo">
    <div class="row">
      <Choice v-model="arrow">پیکان</Choice
      ><Choice v-model="detail">توضیح تکمیلی</Choice
      ><Choice v-model="delay">مکث بیشتر</Choice>
    </div>
    <div class="row">
      <TooltipRoot
        v-for="[side, label, icon, text] in [
          ['right', 'راست', 'search', 'جست‌وجو'],
          ['top', 'بالا', 'plus', 'افزودن'],
          ['bottom', 'پایین', 'eye', 'مشاهده'],
          ['left', 'چپ', 'trash', 'حذف'],
        ]"
        :key="side"
        :delay-duration="delay ? 650 : 150"
      >
        <TooltipTrigger :aria-label="text"
          ><Glyph :name="icon" />{{ label }}</TooltipTrigger
        >
        <TooltipPortal
          ><TooltipContent
            class="nav-hint lab-tip"
            :side="side"
            :side-offset="7"
            >{{ text }}<small v-if="detail"> · {{ text }} در فهرست کنونی</small
            ><TooltipArrow v-if="arrow" /></TooltipContent
        ></TooltipPortal>
      </TooltipRoot>
    </div>
  </div>
</template>
