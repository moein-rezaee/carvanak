<script setup>
import { reactive, ref } from "vue";
import {
  FieldRoot,
  FieldControl,
  FieldLabel,
  FieldDescription,
  FieldError,
  NumberFieldRoot,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
} from "reka-ui";
import PasswordField from "./PasswordField.vue";
import Glyph from "../Glyph.vue";
const entries = [
  {
    key: "title",
    label: "نام محصول",
    placeholder: "مثلاً کوله‌پشتی سفر",
    required: true,
    minlength: 3,
    help: "دست‌کم ۳ نویسه",
    error: "نام را با حداقل ۳ نویسه وارد کنید.",
  },
  {
    key: "search",
    type: "search",
    label: "جست‌وجو",
    placeholder: "نام یا کد محصول",
    icon: "search",
  },
  {
    key: "email",
    type: "email",
    label: "ایمیل",
    placeholder: "name@example.com",
    dir: "ltr",
    icon: "user-round",
    required: true,
    error: "نشانی ایمیل را کامل وارد کنید.",
  },
  {
    key: "phone",
    type: "tel",
    label: "شمارهٔ همراه",
    placeholder: "0912 345 6789",
    dir: "ltr",
    inputmode: "tel",
    error: "شماره باید ۱۱ رقم و با ۰۹ شروع شود.",
  },
  {
    key: "url",
    type: "url",
    label: "نشانی وب",
    placeholder: "https://example.com",
    dir: "ltr",
    icon: "globe",
    error: "نشانی را با https:// یا http:// وارد کنید.",
  },
  {
    key: "password",
    type: "password",
    label: "گذرواژه",
    placeholder: "حداقل ۱۲ نویسه",
    dir: "ltr",
    minlength: 12,
    error: "حداقل ۱۲ نویسه وارد کنید.",
  },
  { key: "code", label: "کد محصول", dir: "ltr", readonly: true, side: true },
  { key: "locked", label: "انبار", disabled: true, side: true },
  {
    key: "description",
    label: "توضیح کوتاه",
    multiline: true,
    maxlength: 120,
    placeholder: "ویژگی‌های محصول را بنویسید…",
  },
];
const values = reactive({
  title: "",
  email: "sample@",
  phone: "09123456789",
  code: "CRV-204",
  locked: "انبار مرکزی",
});
const touched = reactive({ email: true, phone: true });
const quantity = ref(4);
function state(f) {
  if (!touched[f.key] || f.readonly || f.disabled || !f.error) return "default";
  const text = (values[f.key] ?? "").trim();
  if (!text) return f.required ? "danger" : "default";
  if (f.minlength && text.length < f.minlength) return "danger";
  if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text))
    return "danger";
  if (
    f.type === "tel" &&
    !/^09\d{9}$/.test(
      text
        .replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15)
        .replace(/[ -]/g, ""),
    )
  )
    return "danger";
  if (f.type === "url") {
    try {
      if (!["http:", "https:"].includes(new URL(text).protocol))
        return "danger";
    } catch {
      return "danger";
    }
  }
  return "success";
}
</script>
<template>
  <div class="field-gallery">
    <template v-for="f in entries" :key="f.key">
      <PasswordField
        v-if="f.type === 'password'"
        v-model="values[f.key]"
        :name="f.key"
        :label="f.label"
        show-label="نمایش گذرواژه"
        :placeholder="f.placeholder"
        :minlength="f.minlength"
        autocomplete="new-password"
        :error="state(f) === 'danger' ? f.error : ''"
        :help="state(f) === 'success' ? 'قالب ورودی درست است.' : ''"
        @blur="touched[f.key] = true"
      />
      <FieldRoot
        v-else
        :name="f.key"
        class="sample-field"
        :class="{ side: f.side }"
        :data-tone="state(f)"
        :invalid="state(f) === 'danger'"
        :required="f.required"
        :disabled="f.disabled"
      >
        <FieldLabel
          >{{ f.label
          }}<span v-if="f.required" aria-hidden="true"> *</span></FieldLabel
        >
        <div class="sample-input">
          <Glyph v-if="f.icon" :name="f.icon" :size="17" />
          <FieldControl
            :as="f.multiline ? 'textarea' : 'input'"
            v-model="values[f.key]"
            :type="f.multiline ? undefined : f.type || 'text'"
            :readonly="f.readonly"
            :placeholder="f.placeholder"
            :dir="f.dir || 'rtl'"
            autocomplete="off"
            :maxlength="f.maxlength"
            :minlength="f.minlength"
            :inputmode="f.inputmode"
            @blur="touched[f.key] = true"
          />
          <Glyph
            v-if="state(f) !== 'default'"
            :name="state(f) === 'success' ? 'circle-check' : 'x'"
            :size="16"
          />
        </div>
        <FieldError v-if="state(f) === 'danger'" role="alert">{{
          f.error
        }}</FieldError>
        <FieldDescription v-else-if="state(f) === 'success'" role="status"
          >قالب ورودی درست است.</FieldDescription
        >
        <FieldDescription v-else-if="f.maxlength"
          >{{ (values[f.key]?.length || 0).toLocaleString("fa") }} از ۱۲۰
          نویسه</FieldDescription
        >
        <FieldDescription v-else-if="f.help">{{ f.help }}</FieldDescription>
      </FieldRoot>
    </template>
    <div class="sample-field">
      <label for="lab-count">تعداد در بسته</label>
      <NumberFieldRoot
        v-model="quantity"
        :min="1"
        :max="99"
        locale="fa-IR"
        class="sample-input"
      >
        <NumberFieldIncrement aria-label="افزایش تعداد"
          ><Glyph name="plus" :size="16"
        /></NumberFieldIncrement>
        <NumberFieldInput id="lab-count" />
        <NumberFieldDecrement aria-label="کاهش تعداد"
          ><Glyph name="minus" :size="16"
        /></NumberFieldDecrement>
      </NumberFieldRoot>
    </div>
  </div>
</template>
