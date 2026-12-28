<script setup>
import { ref } from "vue";
import {
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "reka-ui";
import Button from "../Button.vue";
const result = ref("");
</script>
<template>
  <div class="row">
    <AlertDialogRoot
      v-for="[tone, action, title, detail] in [
        ['danger', 'حذف', 'فایل حذف شود؟', 'این اقدام قابل بازگشت نیست.'],
        [
          'warning',
          'خروج',
          'بدون ذخیره خارج شوید؟',
          'تغییرات ذخیره‌نشده از دست می‌رود.',
        ],
        [
          'success',
          'انتشار',
          'مطلب منتشر شود؟',
          'همهٔ کاربران مطلب را خواهند دید.',
        ],
        [
          'info',
          'اطلاع',
          'در حال بررسی',
          'نتیجه را در اعلان‌ها دریافت می‌کنید.',
        ],
      ]"
      :key="tone"
    >
      <AlertDialogTrigger as-child
        ><Button :tone="tone" variant="soft">{{
          action
        }}</Button></AlertDialogTrigger
      >
      <AlertDialogPortal
        ><AlertDialogOverlay class="confirm-shade" /><AlertDialogContent
          class="lab-confirm"
          dir="rtl"
        >
          <div class="dialog-head">
            <AlertDialogTitle>{{ title }}</AlertDialogTitle><AlertDialogCancel
              aria-label="بستن"
              >×</AlertDialogCancel
            >
          </div>
          <AlertDialogDescription>{{ detail }}</AlertDialogDescription>
          <div class="dialog-actions">
            <AlertDialogCancel as-child
              ><Button
                :variant="tone === 'info' ? 'solid' : 'ghost'"
                :tone="tone === 'info' ? 'info' : 'secondary'"
                >{{ tone === "info" ? "متوجه شدم" : "انصراف" }}</Button
              ></AlertDialogCancel
            ><AlertDialogAction v-if="tone !== 'info'" as-child
              ><Button :tone="tone" @click="result = action + ' تأیید شد'">{{
                action
              }}</Button></AlertDialogAction
            >
          </div>
        </AlertDialogContent></AlertDialogPortal
      ></AlertDialogRoot
    ><span role="status">{{ result }}</span>
  </div>
</template>
