<script setup>
import { computed, ref } from "vue";
import PasswordField from "./PasswordField.vue";
import Field from "./Field.vue";
import Button from "../Button.vue";

const p = defineProps({
  id: String,
  request: Function,
  en: Boolean,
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
  message = ref("");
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
  const fullName = firstName.value.trim() + " " + lastName.value.trim();
  if (bytes(fullName) > 150 || Array.from(fullName).length > 90)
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
const emitFailure=defineEmits(["failure"]);
async function submit(e) {
  if (busy.value) return;
  success.value = false;
  checked.value = true;
  const firstError = Object.keys(errors.value)[0];
  if (firstError) {
    emitFailure("failure",errors.value[firstError]);
    e.target.elements.namedItem(firstError)?.focus();
    return;
  }
  {
    const invalid = e.target.querySelector("input:invalid");
    if (invalid) {
      message.value =
        invalid.type === "email"
          ? t("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.")
          : t("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password.");
      emitFailure("failure",message.value);
      invalid.focus();
      return;
    }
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
      if (message.value) emitFailure("failure",message.value);
      if (!message.value && p.id === "signup") {
        firstName.value =
          lastName.value =
          phone.value =
          email.value =
          password.value =
          confirmPassword.value =
            "";
        checked.value = false;
        success.value = true;
        message.value = t("درخواست بررسی شد. حساب جدید پس از تأیید مدیر فعال می‌شود.", "New accounts require administrator approval before sign-in.");
      }
    } catch {
      message.value = t(
        "اتصال برقرار نشد. دوباره تلاش کنید.",
        "Connection failed. Try again.",
      );
      emitFailure("failure",message.value);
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
    :class="{ 'signup-form': id === 'signup' }"
    :autocomplete="request ? 'on' : 'off'"
    novalidate
    @submit.prevent="submit"
    @input="message = ''"
  >
    <h2>
      {{
        id === "login"
          ? t("ورود به کاروانک", "Sign in to Carvanak")
          : t("ایجاد حساب کاربری", "Create account")
      }}
    </h2>
    <small v-if="request && id === 'signup'">{{ t("ورود پس از تأیید مدیر امکان‌پذیر است.", "Sign-in requires administrator approval.") }}</small>
    <small v-else-if="!request"
      >نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.</small
    >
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
    <Button
      :class="{ 'signup-submit': id === 'signup' }"
      type="submit"
      :busy="busy"
      >{{
        id === "login"
          ? t("ورود", "Sign in")
          : t("ایجاد حساب کاربری", "Create account")
      }}</Button
    >
    <output :role="success ? 'status' : 'alert'" v-if="message && (success || !request)">{{
      message
    }}</output>
    <a v-if="request" :href="id === 'signup' ? '/admin' : '/admin/signup'">{{
      id === "signup" ? t("ورود به حساب کاربری", "Sign in") : t("ایجاد حساب کاربری", "Create account")
    }}</a>
    <a v-else :href="id === 'login' ? '#signup' : '#login'">{{
      id === "login" ? "ایجاد حساب کاربری" : "بازگشت به ورود"
    }}</a>
  </form>
</template>
