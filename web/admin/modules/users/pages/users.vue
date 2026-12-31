<script setup>
import PartyContactPicker from "../../../ui/PartyContactPicker.vue";
import {contactDigits,validMobile} from "../../../ui/contactList.js";
import PartyHint from "../../../ui/PartyHint.vue";
import PartyField from "../../../ui/PartyField.vue";
import { prefill, creationHeaders, loadReferences } from "../../../ui/partyReference.js";
import ui from "catalog:users";
import { operations as intents } from "../../../ui/lab/semantics.js";
import { computed, ref, watch } from "vue";
import Choice from "../../../ui/lab/Choice.vue";
import Upload from "../../../ui/lab/UploadDemo.vue";
import Glyph from "../../../ui/Glyph.vue";
import ComboBox from "../../../ui/lab/ComboBox.vue";
import PasswordField from "../../../ui/lab/PasswordField.vue";
import PopupAction from "../../../ui/PopupAction.vue";
import Button from "../../../ui/Button.vue";
import Field from "../../../ui/lab/Field.vue";
import Overlay from "../../../ui/lab/Overlay.vue";
import DataTable from "../../../ui/DataTable.vue";
import { Badge, Notice } from "../../../ui/parts.js";
import "../../../ui/table.css";
const fa = document.documentElement.lang === "fa";
const t = (a, b) => (fa ? a : b);
import {
  checkResponse,
  PanelProblem,
  usePanelError,
} from "../../../ui/panelErrors.js";
const notifyError = usePanelError();
const states = {
  pending: { label: t(ui.pending, "Pending"), tone: "warning" },
  active: { label: t(ui.active, "Active"), tone: "success" },
  disabled: { label: t(ui.disabled, "Disabled"), tone: "danger" },
};
const showRoleHelp = ref(true);
const roles = ref([]),
  confirmRemoval = ref(false),
  uploadKey = ref(0);
const opened = ref(false),
  saving = ref(false),
  profile = ref({});

watch(opened, (value) => {
  if (!value) {
    confirmRemoval.value = false;
    profile.value.password = "";
    profile.value.confirmation = "";
    delete profile.value.portrait;
  }
});
const listProblem = ref("");
function listFailed(reason) {
  listProblem.value =
    reason instanceof PanelProblem ? reason.message : ui.loadError;
  notifyError(listProblem.value);
}
const loader = ref(load);
const assignable = ref([]),
  action = ref("profile");
const api = "/admin/api/modules/users/members";
const operations = {
  create: [
    t("افزودن کاربر", "Add user"),
    intents.create.icon,
    intents.create.tone,
  ],
  details: [t("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
  profile: [
    t("ویرایش نمایه", "Edit profile"),
    intents.edit.icon,
    intents.edit.tone,
  ],
  approve: [t("تأیید عضویت", "Approve membership"), "check", intents.approve.tone],
  activate: [t("فعال‌سازی", "Activate"), "check", intents.approve.tone],
  suspend: [t("غیرفعال‌سازی", "Deactivate"), "x", intents.reject.tone],
  role: [t("تغییر نقش", "Change role"), "shield-check", intents.edit.tone],
  password: [t("تغییر رمز", "Change password"), "rotate-ccw", intents.edit.tone],
};
const meta = document.querySelector('template[data-module="users"]')?.dataset;
const delegated = Boolean(meta?.bundle && meta.actor && meta.actor !== "owner");
const permissions = meta?.permissions?.split(" ") || [];
const can = (op) => !delegated || permissions.includes("plugin.users." + ({role:"assign-role",password:"reset-password"}[op] || op));
function actions(row) {
  if (delegated && (row.restricted || row.id === "owner" || row.id === meta.actor)) return [];
  const items = ["profile"];
  if (row.id === "owner") return items;
  if (row.status !== "pending") items.push("password");
  if (assignable.value.length) {
    if (row.status !== "active")
      items.push(row.status === "pending" ? "approve" : "activate");
    if (
      row.status !== "pending" &&
      assignable.value.some((x) => x.value !== row.roleId)
    )
      items.push("role");
  }
  if (row.status === "active") items.push("suspend");
  return items.filter(can);
}
const loadingAction = ref(false);
async function show(row, op = "details") {
  if (loadingAction.value) return;
  if (
    saving.value ||
    (!["create", "details"].includes(op) && !actions(row).includes(op))
  )
    return;
  if (["create", "role", "approve", "activate"].includes(op)) {
    loadingAction.value = true;
    try {
      const response = await fetch(delegated ? "/admin/api/modules/users/members" : "/admin/api/modules/users/assignable-roles");
      await checkResponse(response);
      const data = await response.json();
      assignable.value = delegated ? data.assignable : data;
    } catch (reason) {
      notifyError(
        reason instanceof PanelProblem
          ? reason.message
          : t(ui.roleError, "Could not load roles."),
      );
      return;
    } finally {
      loadingAction.value = false;
    }
  }
  if (op === "details") {
    loadingAction.value = true;
    try {
      const res = await fetch(api + "/" + encodeURIComponent(row.id));
      await checkResponse(res);
      row = { ...await res.json(), reference: row.reference };
    } catch (reason) {
      notifyError(
        reason instanceof PanelProblem
          ? reason.message
          : t(ui.profileError, "Could not load profile."),
      );
      return;
    } finally {
      loadingAction.value = false;
    }
  }
  showRoleHelp.value = true;
  action.value = op;
  profile.value = {
    requestId: crypto.randomUUID(),
    name: "",
    phone: "",
    email: "",
    firstName: "",
    lastName: "",
    ...row,
    enabled: row.status === "active",
    nextRole:
      op === "activate" && assignable.value.some((x) => x.value === row.roleId)
        ? row.roleId
        : null,
    password: "",
    confirmation: "",
  };
  opened.value = true;
}
const owner = computed(() => profile.value.id === "owner");
const needsRole = computed(() =>
  ["create", "approve", "activate", "role"].includes(action.value),
);
const canToggle = computed(
  () =>
    !delegated &&
    !owner.value &&
    (profile.value.status === "active" ||
      (profile.value.status === "disabled" &&
        assignable.value.some((r) => r.value === profile.value.roleId))),
);
const photoBusy = ref(false);
async function portrait(file) {
  if (photoBusy.value) throw Error();
  const target = profile.value;
  photoBusy.value = true;
  try {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      throw Error();
    const img = await createImageBitmap(file);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const ctx = canvas.getContext("2d");
      const size = Math.min(img.width, img.height);
      ctx.drawImage(
        img,
        (img.width - size) / 2,
        (img.height - size) / 2,
        size,
        size,
        0,
        0,
        256,
        256,
      );
      target.portrait = canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
    } finally {
      img.close();
    }
  } catch {
    notifyError(t(ui.decodeError, "Cannot decode image."));
    throw Error();
  } finally {
    photoBusy.value = false;
  }
}
const photo = computed(() => profile.value.portrait ?? profile.value.thumbnail);
async function removePhoto() {
  const target = profile.value;
  if (saving.value || photoBusy.value) return;
  saving.value = true;
  try {
    if (target.thumbnail) {
      const res = await fetch(api + "/" + encodeURIComponent(target.id), {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify(
          target.id === "owner"
            ? { portrait: "" }
            : { portrait: "", roleId: target.roleId, status: target.status },
        ),
      });
      await checkResponse(res);
      loader.value = (...args) => load(...args);
    }
    target.thumbnail = "";
    delete target.portrait;
    uploadKey.value++;
  } catch (reason) {
    notifyError(
      reason instanceof PanelProblem
        ? reason.message
        : t(ui.removeError, "Could not remove photo."),
    );
  } finally {
    saving.value = false;
    confirmRemoval.value = false;
  }
}
async function save() {
  if (saving.value || photoBusy.value || action.value === "details") return;
  const { id, roleId, status, nextRole, password, confirmation, portrait } =
    profile.value;
  const create = action.value === "create";
  if(create && profile.value.partyId==="pending") return notifyError("ابتدا شخص را انتخاب کنید.");
  const name = profile.value.name.trim(),
    firstName = profile.value.firstName.trim(),
    lastName = profile.value.lastName.trim();
  const email = profile.value.email.trim().toLowerCase();
  const phone = contactDigits(profile.value.phone);
  const fail = (fa, en) => {
    notifyError(t(fa, en));
  };
  if (create || action.value === "profile") {
    const parts = create ? [firstName, lastName] : [name];
    if (parts.some((x) => !/[\p{L}]/u.test(x) || /[\p{Cc}]/u.test(x)))
      return fail(ui.nameError, "Enter a valid name.");
    if (
      create &&
      ([...parts.join(" ")].length > 90 ||
        new TextEncoder().encode(parts.join(" ")).length > 150)
    )
      return fail(ui.longName, "Full name exceeds 90 characters or 150 bytes.");
    if (!create && [...name].length > 90)
      return fail(ui.nameError, "Enter a valid name.");
    if ((create || phone) && !validMobile(phone))
      return fail(ui.phoneError, "Enter 11 digits starting with 09.");
    if (
      create &&
      (!/^[^@\s]+@[^@\s]+$/.test(email) ||
        new TextEncoder().encode(email).length > 254)
    )
      return fail(ui.emailError, "Enter a valid email.");
  }
  if (create || action.value === "password") {
    if (
      [...password].length < 12 ||
      new TextEncoder().encode(password).length > 256
    )
      return fail(
        ui.passwordError,
        "Use at least 12 characters and at most 256 bytes.",
      );
    if (password !== confirmation)
      return fail(ui.confirmationError, "Passwords must match.");
  }
  if (needsRole.value && !nextRole) return;
  const edit = action.value === "profile";
  const data = create
    ? { firstName, lastName, jobTitle:profile.value.jobTitle?.trim() || "", email, phone, password, confirmation, nextRole }
    : {
        ...(owner.value ? {} : { roleId, status }),
        ...(edit
          ? {
              name,
              jobTitle:profile.value.jobTitle?.trim() || "",
              phone,
              portrait,
              ...(canToggle.value &&
              profile.value.enabled !== (status === "active")
                ? { nextStatus: profile.value.enabled ? "active" : "disabled" }
                : {}),
            }
          : needsRole.value
            ? { nextRole }
            : action.value === "password"
              ? { password, confirmation }
              : {}),
      };
  saving.value = true;
  try {
    const res = await fetch(
      create
        ? api
        : api + "/" + encodeURIComponent(id) + (edit ? "" : "/" + action.value),
      {
        method: edit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1", ...(create && !delegated ? creationHeaders(profile.value) : {}) },
        body: JSON.stringify(data),
      },
    );
    await checkResponse(res);
    loader.value = (...args) => load(...args);
    opened.value = false;
  } catch (reason) {
    notifyError(
      reason instanceof PanelProblem
        ? reason.message
        : t(ui.saveError, "Could not save. Try again."),
    );
  } finally {
    saving.value = false;
  }
}
const columns = computed(() => [
  {
    key: "name",
    label: t("نام و نام خانوادگی", "Full name"),
    filterable: false,
    width: 142,
  },
  { key: "email", label: t("ایمیل", "Email"), filterable: false, width: 160 },
  { key: "phone", label: t("همراه", "Phone"), filterable: false, width: 108 },
  { key: "role", label: t("نقش", "Role"), options: roles.value, width: 100 },
  {
    key: "status",
    label: t("وضعیت", "Status"),
    options: Object.entries(states).map(([value, { label }]) => ({
      value,
      label,
    })),
    width: 110,
  },
]);
async function load({ page, size, search, sort, filters }, signal) {
  const query = new URLSearchParams({ page, size, search });
  for (const { key, desc } of sort)
    query.append("sort", (desc ? "-" : "") + key);
  for (const key of ["status", "role"])
    for (const value of filters[key] ?? []) query.append(key, value);
  const response = await fetch("/admin/api/modules/users/members?" + query, {
    signal,
  });
  await checkResponse(response);
  const data = await response.json();
  if (!delegated) await loadReferences("users", data.rows, signal);
  if (!signal.aborted) {
    roles.value = data.roles;
    assignable.value = data.assignable || [];
  }
  return data;
}
</script>
<template>
  <DataTable
    :error="listProblem"
    @loaded="listProblem = ''"
    @load-error="listFailed"
    class="users-directory"
    :title="t('فهرست کاربران', 'User list')"
    :locale="fa ? 'fa' : 'en'"
    :columns="columns"
    storage-key="users-directory"
    :features="{
      filters: true,
      actions:
        ['profile','suspend','approve','activate','role','password'].some(can),
      hide: true,
      pin: true,
      reorder: true,
      density: true,
      persist: true,
    }"
    :action-width="164"
    :load-page="loader"
    @open="show($event)"
  >
    <template v-if="can('create')" #toolbar>
      <Button
        variant="soft"
        :tone="intents.create.tone"
        @click="show({}, 'create')"
        >{{ operations.create[0] }}<Glyph name="plus"
      /></Button>
    </template>
    <template #actions="{ row }">
      <Button
        v-for="op in actions(row)"
        :key="op"
        size="sm"
        variant="soft"
        :tone="operations[op][2]"
        :icon-label="
          row.id === 'owner'
            ? t('ویرایش نمایهٔ مالک', 'Edit owner profile')
            : operations[op][0]
        "
        :title="operations[op][0]"
        @click.stop="show(row, op)"
      >
        <template #icon
          ><Glyph :name="operations[op][1]" :size="16"
        /></template>
      </Button>
    </template>
    <template #cell-name="{ row }">
      <span class="member-name"
        ><img
          v-if="row.thumbnail"
          alt=""
          :src="'data:image/jpeg;base64,' + row.thumbnail"
        /><span v-else aria-hidden="true">{{
          Array.from(row.name || row.email)[0]
        }}</span
        ><Button
          size="sm"
          variant="ghost"
          tone="info"
          :aria-label="operations.details[0] + ' ' + row.email"
          @click.stop="show(row, 'details')"
          ><bdi>{{ row.name || "—" }}</bdi></Button
        ></span
      ><small v-if="row.jobTitle"> · {{row.jobTitle}}</small><small v-if="row.partyLabel"> · {{ row.partyLabel }}</small>
    </template>
    <template #cell-email="{ value }"
      ><bdi dir="ltr">{{ value }}</bdi></template
    >
    <template #cell-phone="{ value }"
      ><bdi dir="ltr">{{ value || "—" }}</bdi></template
    >
    <template #cell-role="{ row }"
      ><Badge v-if="row.id === 'owner'" tone="info">{{
        t("مالک", "Owner")
      }}</Badge
      ><Badge v-else tone="info">{{ row.role || "—" }}</Badge></template
    >
    <template #cell-status="{ value }"
      ><Badge :tone="states[value].tone">{{
        states[value].label
      }}</Badge></template
    >
  </DataTable>
  <Overlay
    v-model="opened"
    :title="
      ['profile', 'details'].includes(action)
        ? t('نمایه کاربر', 'User profile')
        : operations[action][0]
    "
    drawer
  >
    <form novalidate class="owner-profile" @submit.prevent="save">
      <Notice
        v-if="action === 'create' && !assignable.length && showRoleHelp"
        dismissible
        tone="info"
        class="role-help"
        @dismiss="showRoleHelp = false"
      >
        <Glyph name="info" :size="18" /><span>
          {{
            t(
              "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
              "Create an assignable IAM role to add or approve members.",
            )
          }}
        </span></Notice
      >

      <template v-if="action === 'profile' || action === 'details'">
        <div class="member-name profile-summary">
          <img
            v-if="photo"
            :src="'data:image/jpeg;base64,' + photo"
            alt=""
          /><span aria-hidden="true" v-else>{{
            (profile.name || profile.email || "—")[0]
          }}</span>
          <div class="profile-identity">
            <strong
              ><bdi>{{ profile.name || "—" }}</bdi></strong
            >
            <small>{{ profile.role || "—" }} {{ profile.jobTitle || "" }}</small>
          </div>
          <Choice
            v-if="action === 'profile'"
            kind="switch"
            v-model="profile.enabled"
            :disabled="saving || !canToggle"
            :aria-label="t('وضعیت کاربر', 'User status')"
            >{{
              states[
                profile.status === "pending"
                  ? "pending"
                  : profile.enabled
                    ? "active"
                    : "disabled"
              ].label
            }}</Choice
          >
          <Badge
            v-else-if="profile.status"
            :tone="states[profile.status].tone"
            >{{ states[profile.status].label }}</Badge
          >
        </div>


        <PartyField v-if="['details','profile'].includes(action) && (profile.reference?.available || profile.reference?.partyId)" :key="profile.id" module="users" :record="profile.id" :current="profile.reference" kind="person" :readonly="action === 'details'" @changed="profile.pickedParty=$event?.id || ''; loader = (...args) => load(...args)" />
        <dl v-if="action === 'details'" class="profile-facts">
          <dt>{{ t("ایمیل ورود", "Sign-in email") }}</dt>
          <dd>
            <bdi dir="ltr">{{ profile.email || "—" }}</bdi>
          </dd>
          <dt>{{ t("شماره همراه", "Mobile") }}</dt>
          <dd>
            <bdi dir="ltr">{{ profile.phone || "—" }}</bdi>
          </dd>
          <dt>{{ t("شناسه کاربر", "User ID") }}</dt>
          <dd>
            <bdi dir="ltr">{{ profile.id }}</bdi>
          </dd>
        </dl>
      </template>
      <template v-else-if="action === 'create'">
        <PartyHint v-if="!delegated" module="users" @selected="prefill(profile,$event,{firstName:'firstName',lastName:'lastName'})" kind="person" v-model="profile.partyId" />
        <Field v-model="profile.jobTitle" label="سمت شغلی" maxlength="100" />
        <Field
          v-model="profile.firstName"
          :label="t('نام', 'First name')"
          required
          maxlength="90"
          autocomplete="given-name"
        />
        <Field
          v-model="profile.lastName"
          :label="t('نام خانوادگی', 'Last name')"
          required
          maxlength="90"
          autocomplete="family-name"
        />
        <Field
          v-model="profile.email"
          :label="t('ایمیل', 'Email')"
          type="email"
          required
          maxlength="254"
          dir="ltr"
          autocomplete="email"
        />
        <PartyContactPicker v-if="!delegated && profile.id!=='owner'" module="users" kind="phones" mobile
          :party-id="action==='create'?profile.partyId:(profile.pickedParty ?? (profile.reference?.available?profile.reference.partyId:''))"
          @pick="profile.phone=$event.number"/>
        <Field
          v-model="profile.phone"
          :label="t('شماره همراه', 'Mobile')"
          type="tel"
          required
          maxlength="11"
          dir="ltr"
          autocomplete="tel"
        />

      </template>
      <template v-else
        ><bdi>{{ profile.name || profile.email }}</bdi
        ><small>{{
          action === "approve"
            ? t(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role.",
              )
            : t(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end.",
              )
        }}</small></template
      >
      <ComboBox
        v-if="needsRole"
        v-model="profile.nextRole"
        :options="
          assignable.filter(
            (x) => action === 'activate' && !can('role') ? x.value === profile.roleId : action !== 'role' || x.value !== profile.roleId,
          )
        "
        show-label
        :label="t('نقش', 'Role')"
        :grouped="false"
        required
      />
      <template v-if="action === 'password' || action === 'create'">
        <PasswordField
          v-model="profile.password"
          :show-label="t('نمایش رمز', 'Show password')"
          :label="t('رمز جدید', 'New password')"
          autocomplete="new-password"
          required
        />
        <PasswordField
          v-model="profile.confirmation"
          :show-label="t('نمایش تکرار رمز', 'Show confirmation')"
          :label="t('تکرار رمز', 'Confirm password')"
          autocomplete="new-password"
          required
        />
      </template>
      <template v-if="action === 'profile'">
        <Field v-model="profile.jobTitle" label="سمت شغلی" maxlength="100" />
        <Field
          v-model="profile.name"
          :label="t('نام و نام خانوادگی', 'Full name')"
          required
          maxlength="90"
          autocomplete="name"
        />
        <PartyContactPicker v-if="!delegated && profile.id!=='owner'" module="users" kind="phones" mobile
          :party-id="action==='create'?profile.partyId:(profile.pickedParty ?? (profile.reference?.available?profile.reference.partyId:''))"
          @pick="profile.phone=$event.number"/>
        <Field
          v-model="profile.phone"
          :label="t('شمارهٔ تماس', 'Phone')"
          type="tel"
          dir="ltr"
          maxlength="11"
          autocomplete="tel"
        />
        <Field
          v-model="profile.email"
          :label="t('ایمیل ورود', 'Sign-in email')"
          readonly
          dir="ltr"
        />
        <div class="portrait-upload">
          <Upload
            :key="profile.id + uploadKey"
            single
            automatic
            extensions=".jpg,.jpeg,.png,.webp"
            :max-m-b="5"
            :upload="portrait"
          />
          <Button
            class="remove-photo"
            v-if="photo"
            variant="soft"
            :tone="intents.delete.tone"
            :disabled="saving || photoBusy"
            size="sm"
            :icon-label="t('حذف تصویر', 'Remove photo')"
            @click="confirmRemoval = true"
            ><template #icon><Glyph name="trash" /></template
          ></Button>
        </div>
      </template>

      <div v-if="action !== 'details'" class="dialog-actions">
        <PopupAction
          v-if="['create','profile'].includes(action)"
          intent="save" type="submit" :busy="saving"
          :disabled="photoBusy || (needsRole && !profile.nextRole)"
        ><template v-if="!fa">Save</template></PopupAction>
        <PopupAction v-else type="submit" :busy="saving"
          :disabled="photoBusy || (needsRole && !profile.nextRole)"
          :tone="operations[action][2]">{{ operations[action][0] }}</PopupAction>
      </div>
    </form>
    <Overlay
      v-model="confirmRemoval"
      :title="t('تصویر نمایه حذف شود؟', 'Remove profile photo?')"
    >
      <div class="dialog-actions">
        <PopupAction intent="delete" :busy="saving" @click="removePhoto">{{ t("حذف", "Delete") }}</PopupAction>
      </div>
    </Overlay></Overlay
  >
</template>
<style scoped>
.role-help {
  font-size: 13px;
  line-height: 1.8;
}
.role-help :deep(svg) {
  flex: none;
}
.role-help :deep(button) {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  align-self: start;
  margin-inline-start: auto;
  cursor: pointer;
}
.portrait-upload {
  position: relative;
  min-width: 0;
}
.remove-photo {
  position: absolute;
  top: 8px;
  left: 8px;
}
.profile-facts {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: 12px 16px;
  margin: 0;
  align-items: baseline;
}
.profile-facts dt {
  color: var(--muted);
}
.profile-facts dd {
  margin: 0;
  text-align: end;
  overflow-wrap: anywhere;
}
.owner-profile {
  display: grid;
  gap: 16px;
  margin: 0;
}
.users-directory {
  margin-block-start: 16px;
}
.users-directory :deep(.dt-scroll) {
  max-height: min(660px, 72vh);
}
.member-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.users-directory .member-name .ck-button[data-size="sm"] {
  padding: 3px 8px;
  min-height: 26px;
  line-height: 20px;
  max-width: 100%;
  min-width: 0;
  height: auto;
  white-space: normal;
}
.member-name bdi {
  overflow-wrap: anywhere;
  white-space: normal;
}
.member-name img,
.member-name > span[aria-hidden] {
  display: grid;
  place-items: center;
  flex: none;
  inline-size: 28px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary-text);
}
.profile-summary {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) auto;
  gap: 12px;
}
.profile-summary :deep(.lab-choice) {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-direction: row-reverse;
}
.profile-summary img,
.profile-summary > span[aria-hidden] {
  inline-size: 44px;
  block-size: 44px;
}
.profile-identity {
  display: grid;
  gap: 2px;
  overflow-wrap: anywhere;
}
.profile-identity strong {
  font-size: 16px;
  line-height: 24px;
}
.profile-identity small {
  color: var(--muted);
  font-size: 13px;
  line-height: 18px;
}
</style>
