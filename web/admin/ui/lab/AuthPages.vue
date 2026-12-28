<script setup>
import { ref, onUnmounted } from "vue";
import { PinInputRoot, PinInputInput } from "reka-ui";
import Field from "./Field.vue";
import Button from "../Button.vue";
import Choice from "./Choice.vue";

const p = defineProps({ id: String });
const name = ref(""),
  email = ref(""),
  password = ref(""),
  code = ref([]),
  visible = ref(false),
  agreed = ref(false),
  message = ref(""),
  seconds = ref(30);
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
function submit(e) {
  if (p.id !== "otp") {
    const invalid = e.target.querySelector("input:invalid");
    if (invalid) {
      message.value =
        invalid.type === "email"
          ? "نشانی ایمیل معتبر وارد کنید."
          : "رمز عبور را با طول مجاز وارد کنید.";
      invalid.focus();
      return;
    }
  }
  if (p.id === "otp" && code.value.join("") !== "123456") {
    message.value = "کد اشتباه است. دوباره تلاش کنید.";
    return;
  }
  message.value = "نمونه با موفقیت تأیید شد.";
  password.value = "";
}
</script>
<template>
  <form
    class="suite auth-preview"
    autocomplete="off"
    novalidate
    @submit.prevent="submit"
    @input="message = ''"
  >
    <h2>
      {{
        id === "login"
          ? "ورود به کاروانک"
          : id === "signup"
            ? "ساخت حساب"
            : "تأیید شمارهٔ همراه"
      }}
    </h2>
    <small>نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.</small>
    <template v-if="id === 'otp'">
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
          seconds = 30;
          code = [];
          message = 'کد نمونه دوباره فعال شد.';
        "
        >ارسال مجدد
        {{ seconds ? seconds.toLocaleString("fa") + " ثانیه" : "" }}</Button
      >
    </template>
    <template v-else>
      <Field
        v-if="id === 'signup'"
        label="نام و نام خانوادگی"
        required
        v-model="name"
      />
      <Field
        label="ایمیل"
        type="email"
        placeholder="name@example.com"
        dir="ltr"
        required
        v-model="email"
      />
      <Field
        label="رمز عبور"
        :type="visible ? 'text' : 'password'"
        autocomplete="new-password"
        dir="ltr"
        required
        :minlength="id === 'signup' ? 8 : 1"
        :help="id === 'signup' ? 'حداقل ۸ نویسه' : ''"
        v-model="password"
      />
      <Choice v-model="visible">نمایش رمز عبور</Choice>
      <Choice v-if="id === 'signup'" v-model="agreed"
        >شرایط استفاده را می‌پذیرم</Choice
      >
      <a v-else href="#otp">ورود با کد یک‌بارمصرف</a>
    </template>
    <Button
      type="submit"
      :disabled="
        id === 'otp'
          ? code.length !== 6
          : id === 'signup' && (!agreed || !name.trim())
      "
      >{{
        id === "login" ? "ورود" : id === "signup" ? "ثبت‌نام" : "تأیید کد"
      }}</Button
    >
    <output
      :role="message.includes('موفقیت') ? 'status' : 'alert'"
      v-if="message"
      >{{ message }}</output
    >
    <a :href="id === 'login' ? '#signup' : '#login'">{{
      id === "login" ? "ساخت حساب جدید" : "بازگشت به ورود"
    }}</a>
  </form>
</template>
