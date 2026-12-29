<script setup>
import PasswordField from "./ui/lab/PasswordField.vue"
import Glyph from "./ui/Glyph.vue"
import Choice from "./ui/Choice.vue"
import SelectBox from "./ui/SelectBox.vue"
import {ask} from "./ui/confirm"
import { ref, onMounted } from "vue";
import { send } from "./operations";
const { t } = defineProps(["t"]);
const data = ref(),
  role = ref(),
  member = ref(),
  password = ref(""),
  error = ref(""),
  busy = ref(false);
const path = "/admin/api/team";
async function load(body) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try {
    if (body) await send(path, "post", body);
    role.value = member.value = null;
    password.value = "";
    data.value = await send(path);
  } catch (e) {
    error.value =
      e.status === 409
        ? t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role.",
          )
        : t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
  } finally {
    busy.value = false;
  }
}
function edit(m) {
  member.value = { ...m };
  password.value = "";
  role.value = null;
}
async function remove(r) {
  if (await ask(t("این نقش حذف شود؟", "Delete role?")))
    load({ role: r, remove: true });
}
const labels = {
  catalog: "کاتالوگ",
  basket: "سبد",
  customer: "مشتری",
  discount: "تخفیف",
  order: "سفارش",
  payment: "پرداخت",
  invoice: "فاکتور",
  media: "رسانه",
  ticketing: "پشتیبانی",
  licensing: "مجوز",
  notification: "اعلان",
  referral: "ارجاع",
  content: "محتوا",
  navigation: "منو",
  reviews: "دیدگاه",
  ratings: "امتیاز",
  wishlist: "علاقه‌مندی",
};
onMounted(() => load());
</script>
<template>
  <p role="alert" v-if="error">{{ error }}</p>
  <div v-if="data" class="team">
    <p>
      {{
        t(
          "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
          "Write includes read. Editing staff signs them out.",
        )
      }}
    </p>
    <div class="op-actions">
      <button
        @click="
          role = { name: '', scopes: [] };
          member = null;
          password = '';
        "
      >
        <Glyph name="plus" :size="16"/>{{ t("نقش جدید", "New role") }}</button
      ><button
        :disabled="!data.roles.length"
        @click="edit({ email: '', roleId: '', active: true })"
      >
        <Glyph name="plus" :size="16"/>{{ t("همکار جدید", "Add staff") }}
      </button>
    </div>
    <form v-if="role" @submit.prevent="load({ role })">
      <label
        >{{ t("نام نقش", "Role name")
        }}<input
          required
          v-model.trim="role.name"
          name="roleName"
          maxlength="60"
      /></label>
      <div class="op-fields">
        <Choice class="check" v-for="k in data.available" :key="k" v-model="role.scopes" :value="k">{{
            t(
              (k.endsWith(".read") ? "خواندن " : "نوشتن ") +
                (labels[k.split(".")[0]] || k),
              k,
            )
          }}</Choice>
      </div>
      <small v-for="k in role.scopes.filter((k) => !data.available.includes(k))"
        >{{ k }} · {{ t("ماژول غیرفعال", "Inactive module") }}</small
      >
      <button :disabled="busy || !role.scopes.length">
        <Glyph name="badge-check" :size="16"/>{{ t("ذخیره نقش", "Save role") }}</button><button
        type="button"
        class="link"
        @click="role = null"
      >
        {{ t("لغو", "Cancel") }}
      </button>
    </form>
    <form v-if="member" @submit.prevent="load({ member, password })">
      <label
        >{{ t("ایمیل همکار", "Staff email")
        }}<input
          type="email"
          name="staffEmail"
          autocomplete="off"
          required
          v-model.trim="member.email"
      /></label>
      <PasswordField
          :label="t('گذرواژه جدید (حداقل ۱۲ نویسه)', 'New password (12+ characters)')"
          :show-label="t('نمایش رمز عبور','Show password')"
          name="staffPassword"
          minlength="12"
          maxlength="256"
          autocomplete="new-password"
          :required="!member.id"
          v-model="password"
      />
      <label
        >{{ t("نقش", "Role")
        }}<SelectBox><select name="roleId" v-model="member.roleId" required>
          <option value="">—</option>
          <option v-for="r in data.roles" :value="r.id">{{ r.name }}</option>
        </select></SelectBox></label
      >
      <Choice kind="switch" v-model="member.active">{{
          t("دسترسی فعال", "Enabled")
        }}</Choice
      >
      <button :disabled="busy">
        <Glyph name="badge-check" :size="16"/>{{ t("ذخیره همکار", "Save staff") }}</button><button
        type="button"
        class="link"
        @click="
          member = null;
          password = '';
        "
      >
        {{ t("لغو", "Cancel") }}
      </button>
    </form>
    <p v-if="!data.roles.length&&!role">{{t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.","Create a role before adding staff.")}}</p>
    <h3 v-if="data.roles.length">{{t("نقش‌ها","Roles")}}</h3>
    <div v-for="r in data.roles" :key="r.id" class="op-actions">
      <strong>{{ r.name }}</strong
      ><button
        class="link"
        @click="
          role = { ...r, scopes: [...r.scopes] };
          member = null;
          password = '';
        "
      >
        <Glyph name="pencil" :size="16"/>{{ t("ویرایش نقش", "Edit role") }}</button
      ><button
        class="link"
        :disabled="busy || data.members.some((m) => m.roleId === r.id)"
        @click="remove(r)"
      >
        <Glyph name="trash" :size="16"/>{{ t("حذف نقش", "Remove role") }}
      </button>
    </div>
    <h3 v-if="data.members.length">{{t("همکاران","Staff")}}</h3>
    <div v-for="m in data.members" class="op-actions">
      <bdi>{{ m.email }}</bdi
      >{{ data.roles.find((r) => r.id === m.roleId)?.name }} ·
      {{ m.active ? t("فعال", "Active") : t("غیرفعال", "Disabled")
      }}<button class="link" @click="edit(m)">
        <Glyph name="pencil" :size="16"/>{{ t("ویرایش همکار", "Edit staff") }}
      </button>
    </div>
    <details v-if="data.events?.length">
      <summary>
        {{
          t(
            "آخرین تغییرات دسترسی و عملیات همکاران",
            "Recent access changes and staff activity",
          )
        }}
      </summary>
      <div v-for="e in data.events" class="op-actions">
        <time>{{ new Date(e.at * 1000).toLocaleString(t("fa-IR", "en")) }}</time
        ><bdi>{{
          e.actor === "owner"
            ? t("مالک", "Owner")
            : data.members.find((m) => m.id === e.actor)?.email || e.actor
        }}</bdi
        ><bdi>{{ e.operation }}</bdi
        ><strong>{{ e.status }}</strong>
      </div>
    </details>
  </div>
</template>
