<script setup>
import { ref, onUnmounted } from "vue";
import { PinInputRoot, PinInputInput } from "reka-ui";
import Field from "./Field.vue";
import Button from "../Button.vue";
import Choice from "./Choice.vue";

const p = defineProps({
  id: String,
  request: Function,
  en: Boolean,
  gate: Boolean,
});
const t = (fa, en) => (p.en ? en : fa);
const busy = ref(false),
  success = ref(false);
const name = ref(""),
  email = ref(""),
  password = ref(""),
  code = ref([]),
  visible = ref(false),
  agreed = ref(false),
  message = ref(""),
  seconds = ref(30);
const timer =
  p.id === "otp" &&
  setInterval(() => {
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
async function submit(e) {
  if (busy.value) return;
  success.value = false;
  if (p.id !== "otp") {
    const invalid = e.target.querySelector("input:invalid");
    if (invalid) {
      message.value =
        invalid.type === "email"
          ? t("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.")
          : t("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password.");
      invalid.focus();
      return;
    }
  }
  if (p.id === "otp" && code.value.join("") !== "123456") {
    message.value = "کد اشتباه است. دوباره تلاش کنید.";
    return;
  }
  if (p.request) {
    busy.value = true;
    try {
      message.value = await p.request({
        name: name.value.trim(),
        email: email.value.trim(),
        password: password.value,
      });
      if (!message.value && p.id === "signup") {
        name.value = email.value = password.value = "";
        agreed.value = visible.value = false;
        success.value = true;
        message.value = t("حساب همکار ساخته شد.", "Staff account created.");
      }
    } catch {
      message.value = t(
        "اتصال برقرار نشد. دوباره تلاش کنید.",
        "Connection failed. Try again.",
      );
    } finally {
      busy.value = false;
    }
    return;
  }
  success.value = true;
  message.value = "نمونه با موفقیت تأیید شد.";
  password.value = "";
}
</script>
<template>
  <form
    class="suite auth-preview"
    :autocomplete="request ? 'on' : 'off'"
    novalidate
    @submit.prevent="submit"
    @input="message = ''"
  >
    <h2>
      {{
        id === "login"
          ? t("ورود به کاروانک", "Sign in to Carvanak")
          : id === "signup"
            ? t("ساخت حساب", "Create account")
            : "تأیید شمارهٔ همراه"
      }}
    </h2>
    <small v-if="request && id === 'signup'">{{
      t(
        "حساب همکار بدون دسترسی به ماژول‌ها ساخته می‌شود.",
        "New staff accounts start without module permissions.",
      )
    }}</small>
    <small v-else-if="request && gate">{{
      t(
        "برای ساخت حساب همکار، با حساب مالک وارد شوید.",
        "Sign in as the owner to create a staff account.",
      )
    }}</small>
    <small v-else-if="!request"
      >نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.</small
    >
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
        :label="t('نام و نام خانوادگی', 'Full name')"
        autocomplete="name"
        name="name"
        maxlength="150"
        required
        v-model="name"
      />
      <Field
        :label="t('ایمیل', 'Email')"
        autocomplete="username"
        name="email"
        type="email"
        placeholder="name@example.com"
        dir="ltr"
        required
        v-model="email"
      />
      <Field
        :label="t('رمز عبور', 'Password')"
        name="password"
        :type="visible ? 'text' : 'password'"
        :autocomplete="id === 'signup' ? 'new-password' : 'current-password'"
        dir="ltr"
        required
        :minlength="id === 'signup' ? 12 : 1"
        :help="
          id === 'signup' ? t('حداقل ۱۲ نویسه', 'At least 12 characters') : ''
        "
        v-model="password"
      />
      <Choice v-model="visible">{{
        t("نمایش رمز عبور", "Show password")
      }}</Choice>
      <Choice v-if="id === 'signup'" v-model="agreed">{{
        request
          ? t(
              "ساخت حساب بدون دسترسی را تأیید می‌کنم",
              "Create this account without permissions",
            )
          : "شرایط استفاده را می‌پذیرم"
      }}</Choice>
      <a v-else-if="!request" href="#otp">ورود با کد یک‌بارمصرف</a>
    </template>
    <Button
      type="submit"
      :busy="busy"
      :disabled="
        id === 'otp'
          ? code.length !== 6
          : id === 'signup' && (!agreed || !name.trim())
      "
      >{{
        id === "login"
          ? t("ورود", "Sign in")
          : id === "signup"
            ? t("ثبت‌نام", "Create account")
            : "تأیید کد"
      }}</Button
    >
    <output :role="success ? 'status' : 'alert'" v-if="message">{{
      message
    }}</output>
    <a v-if="request" :href="gate ? '/admin' : '/admin/signup'">{{
      id === "signup"
        ? t("بازگشت به پیشخوان", "Back to dashboard")
        : gate
          ? t("بازگشت به ورود", "Back to sign in")
          : t("ساخت حساب همکار", "Create staff account")
    }}</a>
    <a v-else :href="id === 'login' ? '#signup' : '#login'">{{
      id === "login" ? "ساخت حساب جدید" : "بازگشت به ورود"
    }}</a>
  </form>
</template>
