<script setup>
import {defaults as dateOptions} from "./DatePicker.options.js";
import {defaults as combo} from "./lab/ComboBox.options.js";
import {defaults as overlay} from "./lab/Overlay.options.js";
import {defaults as tabs} from "./lab/Tabs.options.js";
import {defaults as notice} from "./lab/Toast.options.js";

import { operations, messages } from "./lab/semantics"
import SelectBox from "./SelectBox.vue"
import Toast from "./lab/Toast.vue"
const toastTone=ref(notice.tone),timed=ref(notice.duration>0)
import ComboBox from "./lab/ComboBox.vue";
import DatePicker from "./DatePicker.vue";
import { today, iso } from "./calendar.js";
import { ref, watch, computed } from "vue";
import Button from "./Button.vue";
import UploadDemo from "./lab/UploadDemo.vue";
import TipDemo from "./lab/TipDemo.vue"
import ConfirmDemo from "./lab/ConfirmDemo.vue"
import SpecialDemo from "./lab/SpecialDemo.vue";
import TreeDemo from "./lab/TreeDemo.vue";
import TagsDemo from "./lab/TagsDemo.vue";
import InputGallery from "./lab/InputGallery.vue";
import Field from "./lab/Field.vue";
import Choice from "./lab/Choice.vue";
import {DropdownMenuRoot,DropdownMenuTrigger,DropdownMenuPortal,DropdownMenuContent,DropdownMenuItem,
  RadioGroupRoot,RadioGroupItem,RadioGroupIndicator,TooltipRoot,TooltipTrigger,TooltipPortal,TooltipContent,
  AccordionRoot,AccordionItem,AccordionHeader,AccordionTrigger,AccordionContent} from "reka-ui"
import Overlay from "./lab/Overlay.vue";
import Tabs from "./lab/Tabs.vue";
import Glyph from "./Glyph.vue";
import {
  Badge,
  Notice,
  Empty,
  Loading,

  Pagination,
  Breadcrumb,

} from "./lab/parts.js";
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
const tags=ref(["سفر","طبیعت‌گردی"]);
const value = ref(""),
  active = ref(true),
  accepted = ref(false),
  delivery = ref("پست"),
  miladi = ref(dateOptions.calendar==="gregory"),
  searchable = ref(combo.searchable),
  grouped = ref(combo.grouped),
  limited = ref(false),
  clearable = ref(combo.clearable),
  extra = ref(false),
  city = ref("تهران"),
  colors = ref(["نیلی"]),
  tag = ref(true),
  toast = ref(false),
  busy = ref(true),
  empty = ref(true),
  drawer = ref(overlay.drawer), head=ref(overlay.header),titleOn=ref(true),closeOn=ref(overlay.close),foot=ref(overlay.footer),actions=ref(true),
  open = ref(false),
  tab = ref(0), groupMode=ref(tabs.display), foldIcon=ref(tabs.foldIcon),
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
      @click="emit('result', 'ادامه · ' + ++count + ' بار')"
      ><template #icon><Glyph name="shopping-bag" /></template
      >{{ settings.busy ? "در حال پردازش" : "ادامه" }}</Button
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
    <div class="lab-actions" role="group" aria-label="کاربرد رنگ در عملیات">
      <Button v-for="(action,key) in operations" :key="key" :tone="action.tone"
        :data-operation="key" :variant="key==='save'?'solid':'soft'"
        @click="emit('result', action.label + ' · ' + action.tone)">
        <template #icon><Glyph :name="action.icon" :size="16"/></template>
        {{action.label}}
      </Button>
    </div>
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
  <InputGallery v-else-if="id === 'field'" />
  <div class="stack" v-else-if="id === 'select'">
    <ComboBox show-label
      label="شهر"
      v-model="city"
      :options="cities"
      :grouped="grouped"
      :searchable="searchable"
      :clearable="clearable"
    />
    <ComboBox show-label
      label="رنگ‌ها"
      multiple
      v-model="colors"
      :options="[
        { label: 'نیلی', value: 'نیلی', group: 'گرم' },
        { label: 'زعفرانی', value: 'زعفرانی', group: 'گرم' },
        { label: 'بنفش', value: 'بنفش', group: 'سرد' },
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
    <Choice mixed disabled aria-label="انتخاب بخشی از ردیف‌ها">انتخاب جزئی</Choice>
    <Choice kind="switch" disabled :model-value="true">ارسال فوری</Choice>
    <fieldset>
      <legend>روش ارسال</legend>
      <RadioGroupRoot v-model="delivery" aria-label="روش ارسال" class="row">
        <label v-for="d in ['پست','پیک']" :key="d" class="lab-choice">
         <RadioGroupItem :value="d"><RadioGroupIndicator/></RadioGroupItem>{{d}}
        </label>
      </RadioGroupRoot>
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
    ><Badge tone="info">ارسال شده</Badge><Badge tone="danger">لغو شده</Badge><Badge tone="warning">در انتظار ارسال</Badge
    ><Badge
      v-if="tag"
      tone="secondary"
      remove-label="حذف برچسب سفر"
      @remove="tag = false"
      >سفر</Badge
    ><Button v-else variant="outline" @click="tag = true"
      >بازگردانی برچسب</Button
    >
  </div>
  <div v-else-if="id === 'notice'" class="stack">
    <Notice tone="warning">تنها ۲ عدد از این کالا باقی مانده است.</Notice
    ><Button tone="info" @click="toast = true">نمایش پیام</Button
    ><label>رنگ پیام<SelectBox><select v-model="toastTone"><option v-for="(text,tone) in {success:'موفقیت',info:'اطلاع',warning:'هشدار',danger:'خطا'}" :key="tone" :value="tone">{{text}}</option></select></SelectBox></label>
    <Choice v-model="timed">بستن خودکار پس از ۵ ثانیه</Choice>
    <Toast v-if="toast" :message="messages[toastTone]" :tone="toastTone" :duration="timed?5000:0" @dismiss="toast=false"/>
  </div>
  <div v-else-if="id === 'loading'" class="stack">
    <template v-if="busy"><Loading skeleton /></template>
    <p v-else>۱۲ سفارش دریافت شد.</p>
    <Button variant="outline" @click="busy = !busy">{{
      busy ? "پایان بارگذاری" : "شروع دوباره"
    }}</Button>
  </div>
  <template v-else-if="id === 'empty'"
    ><Empty v-if="empty" title="محصولی با این فیلتر پیدا نشد"
      ><Button variant="soft" @click="empty = false"
        >پاک کردن فیلتر</Button
      ></Empty
    ><Button v-else @click="empty = true">اعمال دوبارهٔ فیلتر</Button></template
  >
  <div v-else-if="id === 'overlay'" class="demo-row dialog-options">
<div class="row"><Choice v-model="head">سربرگ</Choice><Choice v-model="titleOn">عنوان</Choice><Choice v-model="closeOn">ضربدر</Choice><Choice v-model="foot">پاورقی</Choice><Choice v-model="actions">دکمه‌ها</Choice></div>
<div class="row"><Button @click="show(false)">باز کردن دیالوگ</Button
    ><Button variant="outline" @click="show(true)">نمایش کشو</Button
    ><Overlay
      v-model="open"
      :drawer="drawer"
      :header="head" :close="closeOn" :footer="foot" label="سفارش" :title="titleOn?(drawer ? 'جزئیات سفارش' : 'تأیید سفارش'):''"
      ><p>یک کوله‌پشتی سفر · ارسال با پست</p>
      <template #footer><template v-if="actions"><Button v-if="!head || !closeOn" variant="soft" tone="neutral" @click="open=false">انصراف</Button><Button variant="soft" :tone="operations.approve.tone"
        @click="
          open = false;
          emit('result', 'تأیید شد');
        "
        >تأیید</Button
      ></template><small v-else>سفارش آزمایشی</small></template></Overlay></div>
<ConfirmDemo/></div>
  <div v-else-if="id === 'dropdown'" class="demo-row">
    <DropdownMenuRoot>
     <DropdownMenuTrigger class="btn outline">عملیات <Glyph name="chevron-down"/></DropdownMenuTrigger>
     <DropdownMenuPortal><DropdownMenuContent class="lab-popup" :side-offset="6">
      <DropdownMenuItem v-for="key in ['view','edit','delete']" :key="key" :data-tone="operations[key].tone" @select="emit('result', operations[key].label)"><Glyph :name="operations[key].icon" :size="16"/>{{operations[key].label}}</DropdownMenuItem>
     </DropdownMenuContent></DropdownMenuPortal>
    </DropdownMenuRoot>
    <TipDemo/>
  </div>
  <div v-else-if="id === 'tabs'" class="stack">
    <label>نمای گروه دکمه<SelectBox><select v-model="groupMode"><option value="text">متن</option><option value="icon">آیکون</option><option value="both">آیکون و متن</option></select></SelectBox></label>
    <Choice v-model="foldIcon">آیکون عنوان آکاردئون</Choice>
    <Tabs :display="groupMode" :icons="['panels-top-left','send','circle-check']"
      v-model="tab"
      :items="['مشخصات', 'ارسال', 'ضمانت']"
      label="اطلاعات محصول"
      v-slot="{ index }"
      >{{
        ["وزن ۳۰۰ گرم", "ارسال رایگان", "تا ۱۲ ماه"][index]
      }}</Tabs><AccordionRoot type="single" collapsible>
      <AccordionItem value="return" class="lab-disclosure"><AccordionHeader><AccordionTrigger class="lab-fold"><span><Glyph v-if="foldIcon" name="reply" :size="16"/>شرایط بازگشت</span> <Glyph name="chevron-down"/></AccordionTrigger></AccordionHeader>
       <AccordionContent class="lab-answer">تا ۷ روز پس از تحویل</AccordionContent>
      </AccordionItem>
    </AccordionRoot>
  </div>
  <div class="stack" v-else-if="id === 'pages'">
    <Pagination v-model="page" :total="12" />
    <p>صفحهٔ {{ page }} از ۱۲</p>
  </div>
  <UploadDemo preview v-else-if="id==='upload'"/>
  <SpecialDemo v-else-if="['time','composer'].includes(id)" :id="id" :key="id"/>
  <TreeDemo v-else-if="id==='tree'"/>
  <TagsDemo v-model="tags" v-else-if="id==='tags'"/>
  <Breadcrumb
    v-else
    :items="[
      { text: 'فروشگاه', href: 'index.html' },
      { text: 'کوله‌پشتی', href: 'product.html' },
      { text: 'مشخصات' },
    ]"
  />
</template>
