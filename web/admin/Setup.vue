<script setup>
import { ref, watchEffect, computed } from "vue";
import Field from "./ui/lab/Field.vue";
import ComboBox from "./ui/lab/ComboBox.vue";
import Button from "./ui/Button.vue";
import Glyph from "./ui/Glyph.vue";
const props = defineProps(["busy", "error"]);
const emit = defineEmits(["install"]);
const reveal = ref(false);
const lang = ref("fa"),
  unit = ref("IRT"),
  name = ref(""),
  code = ref(""),
  email = ref(""),
  password = ref("");
const dark = ref(localStorage.getItem("admin-theme") === "dark");
const t = (fa, en) => (lang.value === "fa" ? fa : en);
const checked = ref(false);
const bytes = (s) => new TextEncoder().encode(s).length;
const invalidName = computed(
  () => !name.value.trim() || bytes(name.value.trim()) > 250,
);
const invalidPass = computed(
  () => password.value.length < 12 || bytes(password.value) > 256,
);
watchEffect(() => {
  document.documentElement.lang = lang.value;
  document.documentElement.dir = t("rtl", "ltr");
  document.body.classList.toggle("dark", dark.value);
  document.title = t("نصب کاروانک", "Install Carvanak");
});
function toggleTheme() {
  dark.value = !dark.value;
  localStorage.setItem("admin-theme", dark.value ? "dark" : "light");
}
function install(e) {
  if (props.busy) return;
  checked.value = true;
  const form = e.currentTarget;
  if (invalidName.value) return form.elements.Name.focus();
  if (invalidPass.value) return form.elements.Password.focus();
  if (!code.value.trim()) return form.elements.Code.focus();
  emit("install", {
    Name: name.value.trim(),
    Lang: lang.value,
    Kind: "physical",
    Unit: unit.value,
    Email: email.value.trim(),
    Password: password.value,
    Code: code.value.trim(),
  });
}
</script>
<template>
  <Teleport to="body > header">
    <div class="setup-bar">
      <strong>{{ t("کاروانک", "Carvanak") }}</strong>
      <b>{{ t("نصب فروشگاه", "Store setup") }}</b>
      <Button
        variant="outline"
        size="sm"
        :icon-label="t('تغییر روشنایی', 'Toggle theme')"
        :aria-pressed="dark"
        @click="toggleTheme"
      >
        <Glyph :name="dark ? 'sun' : 'moon'" />
      </Button>
    </div>
  </Teleport>
  <form class="setup-form" @submit.prevent="install">
    <div class="setup-heading">
      <h1>{{ t("فروشگاه‌تان را بسازید", "Create your store") }}</h1>
      <p>
        {{
          t(
            "برای شروع، مشخصات فروشگاه و مدیر اصلی را وارد کنید.",
            "Enter your store details and the owner’s credentials.",
          )
        }}
      </p>
    </div>
    <section>
      <h2><Glyph name="store" />{{ t("مشخصات فروشگاه", "Store details") }}</h2>
      <div class="setup-grid">
        <Field
          v-model="name"
          name="Name"
          required
          autocomplete="organization"
          :label="t('نام فروشگاه', 'Store name')"
          :error="
            checked && invalidName
              ? t(
                  'نام معتبر و کوتاه‌تری وارد کنید.',
                  'Enter a valid, shorter name.',
                )
              : ''
          "
        />
        <div>
          <ComboBox
            show-label
            v-model="lang"
            :label="t('زبان', 'Language')"
            :options="[
              { value: 'fa', label: 'فارسی' },
              { value: 'en', label: 'English' },
            ]"
          />
        </div>
        <div>
          <ComboBox
            show-label
            v-model="unit"
            :label="t('واحد نمایش', 'Display currency')"
            :options="[
              { value: 'IRT', label: t('تومان', 'Toman') },
              { value: 'IRR', label: t('ریال', 'Rial') },
            ]"
          />
        </div>
        <div>
          <span class="lab-caption">{{ t("نوع فروشگاه", "Store type") }}</span>
          <div class="setup-product">
            <Glyph name="package" :size="16" />{{
              t("کالای فیزیکی", "Physical goods")
            }}
          </div>
        </div>
      </div>
    </section>
    <section>
      <h2><Glyph name="user-round" />{{ t("مدیر فروشگاه", "Store owner") }}</h2>
      <div class="setup-grid">
        <Field
          v-model="email"
          name="Email"
          dir="ltr"
          type="email"
          maxlength="254"
          required
          autocomplete="username"
          :label="t('ایمیل مدیر', 'Admin email')"
        />
        <Field
          v-model="password"
          name="Password"
          dir="ltr"
          :type="reveal ? 'text' : 'password'"
          required
          autocomplete="new-password"
          :label="t('رمز عبور', 'Password')"
          :help="t('حداقل ۱۲ نویسه', 'At least 12 characters')"
          :error="
            checked && invalidPass
              ? t(
                  'حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.',
                  'Use 12 characters or more, up to 256 bytes.',
                )
              : ''
          "
        >
          <template #action="{ id }">
            <Button
              class="setup-eye"
              size="sm"
              variant="ghost"
              :icon-label="t('نمایش رمز عبور', 'Show password')"
              :aria-controls="id"
              :aria-pressed="reveal"
              @click="reveal = !reveal"
            >
              <Glyph :name="reveal ? 'eye' : 'eye-off'" :size="17" />
            </Button>
          </template>
        </Field>
      </div>
    </section>
    <section>
      <h2>
        <Glyph name="shield-check" />{{ t("تأیید نصب", "Verify installation") }}
      </h2>
      <div class="setup-grid">
        <Field
          v-model="code"
          name="Code"
          :help="t('کد یک‌بارمصرف را از فایل ⁦setup.key⁩ در پوشهٔ داده‌های سرور بردارید.', 'Copy the single-use code from setup.key in the server data directory.')"
          required
          dir="ltr"
          autocomplete="off"
          type="password"
          :label="t('کد نصب', 'Setup code')"
          :error="
            checked && !code.trim()
              ? t('کد نصب را وارد کنید.', 'Enter the setup code.')
              : ''
          "
        >
          <template #hintIcon><Glyph name="info" :size="14" /></template>
        </Field>
      </div>
    </section>
    <footer>
      <span role="alert" v-if="error">{{ error }}</span>
      <Button type="submit" size="sm" :busy="busy"
        >{{ t("ساخت فروشگاه", "Create store")
        }}<Glyph name="chevron-left" :size="16"
      /></Button>
    </footer>
  </form>
</template>
