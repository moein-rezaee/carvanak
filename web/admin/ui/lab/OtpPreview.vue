<script setup>
import { ref, onUnmounted } from "vue";
import { PinInputRoot, PinInputInput } from "reka-ui";
import Button from "../Button.vue";

const code = ref([]), seconds = ref(30), message = ref(""), success = ref(false);
const timer = setInterval(() => {
  if (seconds.value) seconds.value--;
}, 1000);
onUnmounted(() => clearInterval(timer));
function fixDigits(e) {
  if (e.target instanceof HTMLInputElement)
    e.target.value = e.target.value.replace(
      /[۰-۹٠-٩]/g,
      (d) => d.charCodeAt(0) & 15,
    );
}
function verify() {
  success.value = code.value.join("") === "123456";
  message.value = success.value ? "نمونه با موفقیت تأیید شد." : "کد اشتباه است. دوباره تلاش کنید.";
}
</script>
<template>
  <form class="suite auth-preview" @submit.prevent="verify" @input="message = ''">
    <h2>تأیید شمارهٔ همراه</h2>
      <span>کد نمونه برای ۰۹۱۲•••۱۲۳۴ برابر ۱۲۳۴۵۶ است.</span>
      <PinInputRoot
        class="pin-row"
        @input.capture="fixDigits"
        dir="ltr"
        type="number"
        otp
        v-model="code"
        aria-label="کد تأیید"
        ><PinInputInput
          v-for="i in 6"
          :key="i"
          :index="i - 1"
          :aria-label="'رقم ' + i"
      /></PinInputRoot>
      <Button
        type="button"
        variant="ghost"
        :disabled="seconds > 0"
        @click="
          success = false;
          seconds = 30;
          code = [];
          message = 'کد نمونه دوباره فعال شد.';
        "
        >ارسال مجدد
        {{ seconds ? seconds.toLocaleString("fa") + " ثانیه" : "" }}</Button
      >
    <Button type="submit" :disabled="code.length !== 6">تأیید کد</Button>
    <output v-if="message" :role="success ? 'status' : 'alert'">{{ message }}</output>
    <a href="#login">بازگشت به ورود</a>
  </form>
</template>
