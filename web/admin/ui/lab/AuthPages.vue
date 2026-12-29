<script setup>
import { computed, ref, onUnmounted } from "vue";
import { PinInputRoot, PinInputInput } from "reka-ui";
import PasswordField from "./PasswordField.vue";
import Field from "./Field.vue";
import Button from "../Button.vue";
import Choice from "./Choice.vue";

const p = defineProps({
  id: String,
  request: Function,
  en: Boolean,
  gate: Boolean,
  locked: Boolean,
});
const t = (fa, en) => (p.en ? en : fa);
const busy = ref(false),
  success = ref(false);
const firstName = ref(""),
  lastName = ref(""),
  phone = ref(""),
  confirmPassword = ref(""),
  checked = ref(false),
  email = ref(""),
  password = ref(""),
  code = ref([]),
  agreed = ref(false),
  message = ref(""),
  seconds = ref(30);
const mobile = computed(() => phone.value.trim().replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15)));
const errors = computed(() => {
  if (p.id !== "signup") return {};
  const result = {};
  const bytes = (text) => new TextEncoder().encode(text).length;
  for (const [field, value] of Object.entries({
    firstName: firstName.value,
    lastName: lastName.value,
  })) {
    if (!/\p{L}/u.test(value) || /\p{Cc}/u.test(value.trim()))
      result[field] =
        field === "firstName"
          ? t("نام را وارد کنید.", "Enter a first name.")
          : t("نام خانوادگی را وارد کنید.", "Enter a last name.");
  }
  if (bytes(firstName.value.trim() + " " + lastName.value.trim()) > 150)
    result.lastName = t(
      "نام و نام خانوادگی بیش از حد طولانی است.",
      "Full name is too long.",
    );
  if (!/^09[0-9]{9}$/.test(mobile.value))
    result.phone = t("شماره همراه ۱۱ رقمی را با ۰۹ وارد کنید.", "Enter an 11-digit mobile number starting with 09.");
  if (Array.from(password.value).length < 12 || bytes(password.value) > 256)
    result.password = t(
      "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
      "Use at least 12 characters and at most 256 bytes.",
    );
  if (!confirmPassword.value)
    result.confirmPassword = t(
      "رمز عبور را دوباره وارد کنید.",
      "Repeat your password.",
    );
  else if (confirmPassword.value !== password.value)
    result.confirmPassword = t(
      "تکرار رمز عبور با رمز عبور یکسان نیست.",
      "Passwords do not match.",
    );
  return result;
});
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
  if (p.locked) return;
  if (busy.value) return;
  success.value = false;
  checked.value = true;
  const firstError = Object.keys(errors.value)[0];
  if (firstError) {
    e.target.elements.namedItem(firstError)?.focus();
    return;
  }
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
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        phone: mobile.value,
        confirmPassword: confirmPassword.value,
        email: email.value.trim(),
        password: password.value,
      });
      if (!message.value && p.id === "signup") {
        firstName.value =
          lastName.value =
          phone.value =
          email.value =
          password.value =
          confirmPassword.value =
            "";
        checked.value = false;
        agreed.value = false;
        success.value = true;
        message.value = t("حساب کاربری ایجاد شد.", "Account created.");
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
  checked.value = false;
  confirmPassword.value = password.value = "";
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
            ? t("ایجاد حساب کاربری", "Create account")
            : "تأیید شمارهٔ همراه"
      }}
    </h2>
    <small v-if="locked">{{ t("برای فعال شدن فرم، ابتدا با حساب مالک وارد شوید.", "Sign in as the owner to enable this form.") }}</small>
    <a v-if="locked" href="/admin/signup?login">{{ t("ورود مالک", "Owner sign in") }}</a>
    <small v-else-if="request && id === 'signup'">{{
      t(
        "حساب کاربری بدون دسترسی به ماژول‌ها ساخته می‌شود.",
        "New accounts start without module permissions.",
      )
    }}</small>
    <small v-else-if="request && gate">{{
      t(
        "برای ایجاد حساب کاربری، با حساب مالک وارد شوید.",
        "Sign in as the owner to create an account.",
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
    <fieldset v-else class="auth-fields" :disabled="locked">
      <div v-if="id === 'signup'" class="account-name">
        <Field
          :label="t('نام', 'First name')"
          autocomplete="given-name"
          name="firstName"
          required
          v-model="firstName"
          :error="checked ? errors.firstName : ''"
        />
        <Field
          :label="t('نام خانوادگی', 'Last name')"
          autocomplete="family-name"
          name="lastName"
          required
          v-model="lastName"
          :error="checked ? errors.lastName : ''"
        />
      </div>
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
      <Field v-if="id === 'signup'" :label="t('شماره همراه', 'Mobile number')"
        name="phone" type="tel" autocomplete="tel-national" dir="ltr"
        placeholder="09xxxxxxxxx" required v-model="phone" :error="checked ? errors.phone : ''" />
      <PasswordField
        :label="t('رمز عبور', 'Password')"
        name="password"
        :show-label="t('نمایش رمز عبور', 'Show password')"
        :autocomplete="id === 'signup' ? 'new-password' : 'current-password'"
        required
        :minlength="id === 'signup' ? 12 : 1"
        :help="
          id === 'signup' ? t('حداقل ۱۲ نویسه', 'At least 12 characters') : ''
        "
        :error="checked ? errors.password : ''"
        v-model="password"
      />
      <PasswordField
        v-if="id === 'signup'"
        name="confirmPassword"
        :label="t('تکرار رمز عبور', 'Repeat password')"
        :show-label="t('نمایش تکرار رمز عبور', 'Show repeated password')"
        autocomplete="new-password"
        required
        :error="checked || confirmPassword ? errors.confirmPassword : ''"
        v-model="confirmPassword"
      />
      <Choice v-if="id === 'signup'" v-model="agreed">{{
        request
          ? t(
              "ایجاد حساب بدون دسترسی را تأیید می‌کنم",
              "Create this account without permissions",
            )
          : "شرایط استفاده را می‌پذیرم"
      }}</Choice>
      <a v-else-if="!request" href="#otp">ورود با کد یک‌بارمصرف</a>
    </fieldset>
    <Button
      v-if="!locked"
      type="submit"
      :busy="busy"
      :disabled="id === 'otp' ? code.length !== 6 : id === 'signup' && !agreed"
      >{{
        id === "login"
          ? t("ورود", "Sign in")
          : id === "signup"
            ? t("ایجاد حساب کاربری", "Create account")
            : "تأیید کد"
      }}</Button
    >
    <output :role="success ? 'status' : 'alert'" v-if="message">{{
      message
    }}</output>
    <a v-if="request" :href="gate ? '/admin' : '/admin/signup'">{{
      id === "signup" && !locked
        ? t("بازگشت به پیشخوان", "Back to dashboard")
        : gate
          ? t("بازگشت به ورود", "Back to sign in")
          : t("ایجاد حساب کاربری", "Create account")
    }}</a>
    <a v-else :href="id === 'login' ? '#signup' : '#login'">{{
      id === "login" ? "ایجاد حساب کاربری" : "بازگشت به ورود"
    }}</a>
  </form>
</template>
