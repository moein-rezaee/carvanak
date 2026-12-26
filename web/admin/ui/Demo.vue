<script setup>
import Toast from "./Toast.vue"
const toastTone=ref("success"),timed=ref(false)
import ComboBox from "./ComboBox.vue";
import DatePicker from "./DatePicker.vue";
import { today, iso } from "./calendar.js";
import { ref, watch, computed } from "vue";
import Button from "./Button.vue";
import Field from "./Field.vue";
import Choice from "./Choice.vue";
import Dropdown from "./Dropdown.vue";
import Overlay from "./Overlay.vue";
import Tabs from "./Tabs.vue";
import Glyph from "./Glyph.vue";
import {
  Badge,
  Notice,
  Empty,
  Loading,
  Accordion,
  Pagination,
  Breadcrumb,
  Tooltip,
} from "./parts.js";
const start = ref(iso(today())),
  end = ref("");
const props = defineProps({
  id: String,
  tone: String,
  size: String,
  variant: String,
  state: String,
});
const emit = defineEmits(["result"]);
const value = ref(""),
  notes = ref(""),
  active = ref(true),
  accepted = ref(false),
  delivery = ref("پست"),
  miladi = ref(false),
  searchable = ref(true),
  grouped = ref(true),
  limited = ref(false),
  clearable = ref(true),
  extra = ref(false),
  city = ref("تهران"),
  colors = ref(["اناری"]),
  tag = ref(true),
  toast = ref(false),
  busy = ref(true),
  empty = ref(true),
  drawer = ref(false),
  open = ref(false),
  tab = ref(0),
  page = ref(1),
  attempt = ref(false),
  count = ref(0);
const error = computed(() =>
  attempt.value && value.value.trim().length < 3
    ? "عنوان باید دست‌کم سه نویسه داشته باشد."
    : "",
);
const cities = computed(() => [
  { label: "تهران", value: "تهران", group: "مرکز" },
  { label: "کاشان", value: "کاشان", group: "مرکز" },
  { label: "شیراز", value: "شیراز", group: "جنوب" },
  { label: "کیش", value: "کیش", group: "جنوب", disabled: true },
  ...(extra.value ? [{ label: "رشت", value: "رشت", group: "شمال" }] : []),
]);
watch(extra, (v) => {
  if (!v && city.value === "رشت") city.value = null;
});
const calendar = computed(() => (miladi.value ? "gregory" : "persian"));
function validate(e) {
  attempt.value = true;
  if (error.value) e.target.querySelector("input").focus();
  emit("result", error.value || "عنوان معتبر است");
}
function show(side) {
  drawer.value = side;
  open.value = true;
}
const settings = computed(() => ({
  tone: props.tone,
  size: props.size,
  variant: props.variant,
  disabled: props.state === "disabled",
  busy: props.state === "busy",
}));
</script>
<template>
  <div class="demo-row" v-if="id === 'button'">
    <Button
      v-bind="settings"
      @click="emit('result', 'افزودن به سبد · ' + ++count + ' بار')"
      ><template #icon><Glyph name="shopping-bag" /></template
      >{{ settings.busy ? "در حال افزودن" : "افزودن به سبد" }}</Button
    ><Button
      v-bind="settings"
      icon-label="افزودن به علاقه‌مندی‌ها"
      :aria-pressed="accepted"
      @click="
        accepted = !accepted;
        emit(
          'result',
          accepted ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها حذف شد',
        );
      "
      ><template #icon
        ><Glyph
          name="heart"
          :fill="accepted ? 'currentColor' : 'none'" /></template
    ></Button>
  </div>
  <div class="stack" v-else-if="id === 'date'">
    <Choice kind="switch" v-model="miladi">تقویم میلادی</Choice
    ><DatePicker
      :calendar="calendar"
      label="تاریخ آغاز"
      v-model="start"
    /><DatePicker
      :calendar="calendar"
      label="تاریخ پایان"
      :min="start"
      v-model="end"
    /><output style="position: static" dir="ltr"
      >{{ start || "…" }} → {{ end || "…" }}</output
    >
  </div>
  <div class="stack" v-else-if="id === 'field'">
    <Field
      label="نام محصول"
      v-model="value"
      placeholder="کوله‌پشتی سفر"
      maxlength="60"
      counter
    /><Field
      label="توضیح کوتاه"
      multiline
      v-model="notes"
      rows="2"
      placeholder="ویژگی‌های محصول را بنویسید"
    />
  </div>
  <div class="stack" v-else-if="id === 'select'">
    <ComboBox
      label="شهر"
      v-model="city"
      :options="cities"
      :grouped="grouped"
      :searchable="searchable"
      :clearable="clearable"
    />
    <ComboBox
      label="رنگ‌ها"
      multiple
      v-model="colors"
      :options="[
        { label: 'اناری', value: 'اناری', group: 'گرم' },
        { label: 'زعفرانی', value: 'زعفرانی', group: 'گرم' },
        { label: 'سرمه‌ای', value: 'سرمه‌ای', group: 'سرد' },
      ]"
      :max="limited ? 2 : undefined"
      :grouped="grouped"
      :searchable="searchable"
      :clearable="clearable"
    />
    <p>{{ city || "بدون شهر" }} · {{ colors.join("، ") || "بدون رنگ" }}</p>
    <details class="ck-fold" open>
      <summary>تنظیمات نمونه</summary>
      <Choice kind="switch" v-model="searchable">جست‌وجو</Choice>
      <Choice kind="switch" v-model="grouped">گروه‌بندی</Choice>
      <Choice kind="switch" v-model="clearable">پاک کردن انتخاب</Choice>
      <Choice kind="switch" v-model="limited">حداکثر دو رنگ</Choice>
      <Choice kind="switch" v-model="extra">افزودن رشت به گزینه‌ها</Choice>
    </details>
  </div>
  <div class="stack" v-else-if="id === 'choice'">
    <Choice v-model="active" kind="switch">نمایش در فروشگاه</Choice
    ><Choice v-model="accepted">بسته‌بندی هدیه</Choice>
    <fieldset>
      <legend>روش ارسال</legend>
      <Choice
        v-for="d in ['پست', 'پیک']"
        :key="d"
        name="delivery"
        v-model="delivery"
        kind="radio"
        :option="d"
        >{{ d }}</Choice
      >
    </fieldset>
  </div>
  <form
    class="stack"
    v-else-if="id === 'validation'"
    novalidate
    @submit.prevent="validate"
  >
    <Field
      required
      label="عنوان محصول"
      v-model="value"
      :error="error"
      help="حداقل ۳ نویسه"
    /><Button type="submit">بررسی عنوان</Button>
  </form>
  <div v-else-if="id === 'badge'" class="demo-row">
    <Badge tone="success">پرداخت شده</Badge
    ><Badge tone="warning">در انتظار ارسال</Badge
    ><Badge
      v-if="tag"
      tone="primary"
      remove-label="حذف برچسب سفر"
      @remove="tag = false"
      >سفر</Badge
    ><Button v-else variant="outline" @click="tag = true"
      >بازگردانی برچسب</Button
    >
  </div>
  <div v-else-if="id === 'notice'" class="stack">
    <Notice tone="warning">تنها ۲ عدد از این کالا باقی مانده است.</Notice
    ><Button @click="toast = true">نمایش پیام</Button
    ><label>رنگ پیام<select v-model="toastTone"><option v-for="tone in ['default','primary','success','info','warning','danger']" :key="tone">{{tone}}</option></select></label>
    <label><input v-model="timed" type="checkbox"> بستن خودکار پس از ۵ ثانیه</label>
    <Toast v-if="toast" message="تغییرات ذخیره شد." :tone="toastTone" :duration="timed?5000:0" @dismiss="toast=false"/>
  </div>
  <div v-else-if="id === 'loading'" class="stack">
    <template v-if="busy"><Loading skeleton /><Loading /></template>
    <p v-else>۱۲ سفارش دریافت شد.</p>
    <Button variant="outline" @click="busy = !busy">{{
      busy ? "پایان بارگذاری" : "شروع دوباره"
    }}</Button>
  </div>
  <template v-else-if="id === 'empty'"
    ><Empty v-if="empty" title="محصولی با این فیلتر پیدا نشد"
      ><template #icon><Glyph name="folder-open" :size="42" /></template
      ><Button variant="soft" @click="empty = false"
        >پاک کردن فیلتر</Button
      ></Empty
    ><Button v-else @click="empty = true">اعمال دوبارهٔ فیلتر</Button></template
  >
  <div v-else-if="id === 'overlay'" class="demo-row">
    <Button @click="show(false)">باز کردن دیالوگ</Button
    ><Button variant="outline" @click="show(true)">نمایش کشو</Button
    ><Overlay
      v-model="open"
      :drawer="drawer"
      :title="drawer ? 'جزئیات سفارش' : 'تأیید سفارش'"
      ><p>یک کوله‌پشتی سفر · ارسال با پست</p>
      <Button
        @click="
          open = false;
          emit('result', 'تأیید شد');
        "
        >تأیید</Button
      ></Overlay
    >
  </div>
  <div v-else-if="id === 'dropdown'" class="demo-row">
    <Dropdown
      ><template #label>عملیات</template
      ><template #default="{ close }"
        ><button
          v-for="action in ['ویرایش', 'بایگانی']"
          :key="action"
          @click="
            close();
            emit('result', action);
          "
        >
          {{ action }}
        </button></template
      ></Dropdown
    ><Tooltip text="راهنمای عملیات" v-slot="{ id: tip }"
      ><button
        aria-label="راهنما"
        :aria-describedby="tip"
        @click="emit('result', 'یک گزینه از منوی عملیات انتخاب کنید')"
      >
        <Glyph name="circle-help" /></button
    ></Tooltip>
  </div>
  <div v-else-if="id === 'tabs'" class="stack">
    <Tabs
      v-model="tab"
      :items="['مشخصات', 'ارسال', 'ضمانت']"
      label="اطلاعات محصول"
      v-slot="{ index }"
      >{{
        ["وزن ۳۰۰ گرم", "ارسال رایگان", "تا ۱۲ ماه"][index]
      }}</Tabs><Accordion title="شرایط بازگشت">تا ۷ روز پس از تحویل</Accordion>
  </div>
  <div class="stack" v-else-if="id === 'pages'">
    <Pagination v-model="page" :total="12" />
    <p>صفحهٔ {{ page }} از ۱۲</p>
  </div>
  <Breadcrumb
    v-else
    :items="[
      { text: 'فروشگاه', href: 'index.html' },
      { text: 'کوله‌پشتی', href: 'product.html' },
      { text: 'مشخصات' },
    ]"
  />
</template>
