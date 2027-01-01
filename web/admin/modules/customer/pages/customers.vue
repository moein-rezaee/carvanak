<script setup>
import Tabs from "../../../ui/lab/Tabs.vue";
import GeographyDirectory from "../components/GeographyDirectory.vue";
import CustomerCategories from "../components/CustomerCategories.vue";
import ContactList from "../../../ui/ContactList.vue";
import PartyContactPicker from "../../../ui/PartyContactPicker.vue";
import AddressLocation from "../components/AddressLocation.vue";
import {addressDirectory} from "../directory.js";
import {localContacts,copyContact,contactPatch,locationError} from "../contacts.js";
const contacts=ref({}),original=ref({});

import PartyHint from "../../../ui/PartyHint.vue";
import PartyField from "../../../ui/PartyField.vue";
import { prefill, creationHeaders, loadReferences } from "../../../ui/partyReference.js";
import { ref, computed, nextTick, watch } from "vue";
import ui from "catalog:customer";
import Button from "../../../ui/Button.vue";
import PopupAction from "../../../ui/PopupAction.vue";
import Glyph from "../../../ui/Glyph.vue";
import { operations } from "../../../ui/lab/semantics.js";
import Field from "../../../ui/lab/Field.vue";
import Overlay from "../../../ui/lab/Overlay.vue";
import ComboBox from "../../../ui/lab/ComboBox.vue";
import DatePicker from "../../../ui/DatePicker.vue";
import { iso, today } from "../../../ui/calendar.js";
import DataTable from "../../../ui/DataTable.vue";
import { Badge } from "../../../ui/parts.js";
import { checkResponse, PanelProblem, usePanelError } from "../../../ui/panelErrors.js";
import "../../../ui/table.css";

const directory=ref(null);
const phoneTypes=["Mobile","Home","Work","Fax","Voip","Emergency","Other"].map((key,i)=>({label:ui["phone"+key],value:String(i)}));
const error = ref("");
const notify = usePanelError();
const types = [{ value: "1", label: "حقیقی" }, { value: "2", label: "حقوقی" }];
const columns = [
  { key: "name", label: "نام مشتری", width: 135, filterable: false, sortable: false },
  { key: "customerType", label: "نوع مشتری", width: 105, options: types, sortable: false },
  { key: "code", label: "کد مشتری", width: 105, filterable: false },
  { key: "phone", label: "تلفن اصلی", width: 124, sortable: false, filterable: false },
  { key: "email", label: "ایمیل", width: 190, sortable: false, filterable: false },
  { key: "category", label: "دسته‌بندی", width: 110, sortable: false, filterable: false },
];
function failed(e) {
  error.value = e instanceof PanelProblem ? e.message : ui.loadError;
  notify(error.value);
}
async function load({ page, size, search, sort, filters }, signal) {
  const query = new URLSearchParams({ pageNumber: page, pageSize: size, includePhone: true });
  if (search) query.set("search", search.trim().replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15)));
  const selected = filters.customerType || [];
  if (selected.length === 1) query.set("customerType", selected[0]);
  if (sort[0]?.key === "code") {
    query.set("sortBy", "code");
    query.set("sortDirection", sort[0].desc ? "desc" : "asc");
  }
  const response = await fetch("/v1/api/Customer/Paged?" + query, { signal });
  await checkResponse(response);
  const data = await response.json();
  const rows = data.items.map(item => ({
    id: item.id, source: item,
    name: (item.customerType == 2 ? item.companyName : [item.firstName, item.lastName].filter(Boolean).join(" ")) || item.title || "-",
    customerType: String(item.customerType),
    code: item.code || "-",
    phone: item.phones?.find(p => p.isPrimary)?.number || item.phoneNumber || "-",
    email: item.email || "-",
    category: item.category?.title || "-",
  }));
  if (grants.has("owner")) await loadReferences("customer", rows, signal);
  return { rows, total: data.totalCount };
}

const details=ref(null);
const loader = ref(load);
const grants = new Set(document.querySelector('template[data-module="customer"]')?.dataset.permissions?.split(" ") || []);
const resource = { "1": "RealCustomer", "2": "LegalCustomer" };
function can(type, action) {
  return !!resource[type] && (grants.has("owner") ||
    grants.has("plugin.customer." + resource[type].toLowerCase() + "-" + action));
}
const available = types.filter(t => can(t.value, "create"));
const canEdit = types.some(t => can(t.value, "update"));
const opened = ref(false), saving = ref(false), loading = ref(false);
const draft = ref({}), errors = ref({}), categories = ref([]), form = ref();
const real = computed(() => draft.value.type === "1");
import {contactDigits as digits,validPhone} from "../../../ui/contactList.js";
watch(() => ({ ...draft.value }), (next, previous) => {
  for (const key of Object.keys(errors.value))
    if (next[key] !== previous[key]) delete errors.value[key];
});
let request = 0;
async function show(row) {
  if (saving.value) return;
  const type = row?.customerType || available[0]?.value;
  if (!can(type, row ? "update" : "create")) return;
  const item = row?.source || {};
  directory.value=addressDirectory();
  original.value=localContacts(item);
  contacts.value=localContacts(item);
  draft.value = { requestId:crypto.randomUUID(), reference: row?.reference, type, id: item.id, firstName: item.firstName || "", lastName: item.lastName || "",
    organizationId:item.organizationId || "", registrationNumber:item.registrationNumber || "", incorporationDate:item.incorporationDate?.slice(0,10) || "",
    companyName: item.companyName || "", economicCode: item.economicCode || "",
    nationalId: item.nationalId || "", address:"",city:"",province:"",postalCode:"",phoneNumber: "", email: item.email || "",
    birthDate: item.birthDate?.slice(0,10) || "", originalBirth: item.birthDate,
    categoryId: item.category?.id || "" };
  errors.value = {};
  categories.value = [];
  opened.value = true;
  loading.value = true;
  const ticket = ++request;
  try {
    const response = await fetch("/v1/api/CustomerCategory");
    await checkResponse(response);
    const list = await response.json();
    if (ticket === request) categories.value = list.map(c => ({ label: c.title, value: c.id }));
  } catch (e) {
    if (ticket === request && opened.value) notify(e instanceof PanelProblem ? e.message : ui.categoryError);
  } finally {
    if (ticket === request) loading.value = false;
  }
}
async function save() {
  const d = draft.value;
  if (saving.value || !can(d.type, d.id ? "update" : "create")) return;
  const issues = {};
  const data = { email: d.email.trim() || null, categoryId: d.categoryId || null };
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) issues.email = ui.emailError;
  if (real.value) {
    data.firstName = d.firstName.trim();
    data.lastName = d.lastName.trim() || null;
    for (const key of ["firstName","lastName"])
      if (data[key] && !/^[آ-ی ء‌]+$/.test(data[key])) issues[key] = ui.nameError;
    if (!data.firstName) issues.firstName = ui.required;
    data.nationalId = digits(d.nationalId.trim()) || null;
    if (data.nationalId && !/^\d{10}$/.test(data.nationalId)) issues.nationalId = ui.nationalError;
    data.birthDate = !d.birthDate ? null : d.birthDate === d.originalBirth?.slice(0,10)
      ? d.originalBirth : d.birthDate + "T00:00:00Z";
    if (!d.id && !grants.has("owner")) {
      if(d.address.trim()){
        Object.assign(data,{address:d.address.trim(),province:d.province.trim()||null,city:d.city.trim()||null,postalCode:digits(d.postalCode.trim())||null});
      }else if(d.province || d.city || d.postalCode) issues.address=ui.required;
      data.phoneNumber = digits(d.phoneNumber.trim()) || null;
      if (data.phoneNumber && !validPhone(data.phoneNumber,15)) issues.phoneNumber = ui.phoneError;
    }
  } else {
    for(const key of ["organizationId","registrationNumber","incorporationDate"]) data[key]=digits(d[key].trim()) || null;
    if(data.organizationId && !/^\d{11}$/.test(data.organizationId)) issues.organizationId="شناسه ملی باید ۱۱ رقم باشد.";
    data.companyName = d.companyName.trim();
    if (!data.companyName) issues.companyName = ui.required;
    data.economicCode = digits(d.economicCode.trim()) || null;
    if (data.economicCode && !/^[0-9A-Za-z-]{5,20}$/.test(data.economicCode)) issues.economicCode = ui.economicError;
  }
  if(!d.id && d.partyId==="pending") return notify("ابتدا شخص را انتخاب کنید.");
  if(grants.has("owner")){
    for(const address of contacts.value.addresses){
      const issue=locationError(address);
      if(issue)return notify(ui[issue]);
    }
    data.contacts=contactPatch(original.value,contacts.value);
  }
  errors.value = issues;
  await nextTick();
  if (Object.keys(issues).length || !form.value?.checkValidity()) {
    form.value?.querySelector('[aria-invalid="true"],:invalid')?.focus();
    return;
  }
  saving.value = true;
  try {
    const response = await fetch("/v1/api/" + resource[d.type] + (d.id ? "/" + encodeURIComponent(d.id) : ""), {
      method: d.id ? "PUT" : "POST", headers: { "Content-Type":"application/json", "X-Carvanak":"1", ...(!d.id && grants.has("owner") ? creationHeaders(d) : {}) },
      body: JSON.stringify(data),
    });
    await checkResponse(response);
    opened.value = false;
    loader.value = (...args) => load(...args);
  } catch (e) {
    notify(e instanceof PanelProblem ? e.message : ui.saveError);
  } finally {
    saving.value = false;
  }
}
</script>
<template>
  <Tabs class="customer-directory" direction="rtl" :label="ui.directory" :items="[ui.directoryTab,ui.categoryTab,ui.geoTab]" v-slot="{index}">
  <CustomerCategories v-if="index===1" :grants="grants"/>
  <GeographyDirectory v-else-if="index===2" :grants="grants"/>
  <DataTable v-else class="customer-directory" title="فهرست مشتریان" locale="fa" storage-key="customer-directory"
    :columns="columns" :load-page="loader" :action-width="76" :error="error"
    :features="{ actions: canEdit, filters: true, hide: true, pin: true, reorder: true, density: true, persist: true, multiSort: false }"
    @loaded="error = ''" @load-error="failed">
    <template v-if="available.length" #toolbar>
      <Button variant="soft" :tone="operations.create.tone" @click="show()">{{ ui.add }}<Glyph name="plus" /></Button>
    </template>
    <template #actions="{ row }">
      <Button v-if="can(row.customerType, 'update')" variant="soft" size="sm" :tone="operations.edit.tone"
        :icon-label="ui.edit + ' ' + row.name" :title="ui.edit" @click.stop="show(row)">
        <template #icon><Glyph :name="operations.edit.icon" :size="16" /></template>
      </Button>
    </template>
    <template #cell-customerType="{ value }">
      <Badge :tone="value === '2' ? 'info' : 'primary'">{{ types.find(t => t.value === value)?.label || "-" }}</Badge>
    </template>
    <template #cell-name="{ row }"><Button variant="ghost" tone="info" @click="details=row.source">{{row.name}}</Button> <small v-if="row.partyLabel">· {{ row.partyLabel }}</small></template>
    <template #cell-phone="{ value }"><bdi dir="ltr">{{ value }}</bdi></template>
    <template #cell-email="{ value }"><bdi dir="ltr">{{ value }}</bdi></template>
  </DataTable>
  </Tabs>
  <Overlay :model-value="!!details" @update:model-value="!$event && (details=null)" title="مشخصات مشتری" drawer>
    <div v-if="details" class="customer-fields">
      <strong>{{details.companyName || [details.firstName,details.lastName].filter(Boolean).join(" ")}}</strong>
      <span>{{details.email || "—"}}</span>
      <template v-if="details.customerType==2">
        <span>شناسه ملی · {{details.organizationId || "—"}}</span>
        <span>شماره ثبت · {{details.registrationNumber || "—"}}</span>
        <span>تاریخ تأسیس · {{details.incorporationDate?.slice(0,10) || "—"}}</span>
        <span>کد اقتصادی · {{details.economicCode || "—"}}</span>
      </template>
      <template v-else>
        <span>کد ملی · {{details.nationalId || "—"}}</span>
        <span>تاریخ تولد · {{details.birthDate?.slice(0,10) || "—"}}</span>
      </template>
      <div v-for="phone in details.phones" :key="phone.id">
        <strong v-if="phone.type!=null">{{phoneTypes[phone.type]?.label || phone.type}} · </strong>
        <bdi dir="ltr">{{phone.number}}</bdi> <Badge v-if="phone.isPrimary" tone="info">اصلی</Badge>
        <div v-if="phone.description">{{phone.description}}</div>
      </div>
      <div v-for="address in details.addresses" :key="address.id">
        <strong>{{address.title}}</strong>
        <div>{{[address.city?.province?.country?.name,address.city?.province?.country?.isoCode,address.city?.province?.name || address.province,address.city?.province?.code,address.city?.name,address.address,address.postalCode].filter(Boolean).join(" · ")}}</div>
        <div v-if="address.description">{{address.description}}</div>
        <bdi v-if="address.latitude!=null && address.longitude!=null" dir="ltr">{{address.latitude}}, {{address.longitude}}</bdi>
        <Badge v-if="address.isMain" tone="info">تحویل اصلی</Badge> <Badge v-if="address.isBilling" tone="info">صورتحساب اصلی</Badge>
      </div>
    </div>
  </Overlay>
  <Overlay :model-value="opened" @update:model-value="v => { if (!saving) opened = v }"
    :title="draft.id ? ui.edit + ' ' + (real ? 'حقیقی' : 'حقوقی') : ui.add" drawer>
    <form id="customer-editor" ref="form" novalidate class="customer-fields" @submit.prevent="save">
      <div v-if="!draft.id && available.length > 1"><ComboBox v-model="draft.type" :options="available"
        :label="ui.type" show-label :clearable="false" :searchable="false" :grouped="false" @update:model-value="errors = {}" /></div>
      <PartyHint @selected="prefill(draft,$event,real ? {firstName:'firstName',lastName:'lastName',email:'contactEmail'} : {companyName:'companyName',email:'contactEmail'})" module="customer" :kind="real?'person':'organization'" v-model="draft.partyId" v-if="!draft.id && grants.has('owner')" />
      <template v-if="real">
        <Field v-model="draft.firstName" :label="ui.first" required maxlength="200" :error="errors.firstName" />
        <Field v-model="draft.lastName" :label="ui.last" maxlength="200" :error="errors.lastName" />
        <Field v-model="draft.nationalId" :label="ui.national" inputmode="numeric" dir="ltr" maxlength="10" :error="errors.nationalId" />
        <DatePicker v-model="draft.birthDate" :label="ui.birth" :max="iso(today())" />
        <Field v-if="!draft.id && !grants.has('owner')" v-model="draft.phoneNumber" :label="ui.phone" type="tel" dir="ltr" maxlength="16" :error="errors.phoneNumber" />
        <template v-if="!draft.id && !grants.has('owner')">
          <Field v-model="draft.address" label="نشانی اولیه" :error="errors.address" maxlength="500"/>
          <template v-if="draft.address || draft.province || draft.city || draft.postalCode">
            <Field v-model="draft.province" label="استان"/>
            <Field v-model="draft.city" label="شهر"/>
            <Field v-model="draft.postalCode" label="کد پستی" maxlength="10" inputmode="numeric"/>
          </template>
        </template>
      </template>
      <template v-else>
        <Field v-model="draft.companyName" :label="ui.company" required maxlength="200" :error="errors.companyName" />
        <Field v-model="draft.organizationId" label="شناسه ملی" dir="ltr" maxlength="11" :error="errors.organizationId"/>
        <Field v-model="draft.registrationNumber" label="شماره ثبت" maxlength="32"/>
        <DatePicker v-model="draft.incorporationDate" label="تاریخ تأسیس" :max="iso(today())"/>
        <Field v-model="draft.economicCode" :label="ui.economic" dir="ltr" maxlength="20" :error="errors.economicCode" />
      </template>
      <Field v-model="draft.email" :label="ui.email" dir="ltr" type="email" maxlength="254" :error="errors.email" />
      <div v-if="categories.length || loading"><ComboBox v-model="draft.categoryId" :options="categories"
        :label="ui.category" show-label :grouped="false" :loading="loading" clearable /></div>

      <template v-if="grants.has('owner')">
        <template v-for="group in ['phones','addresses']" :key="group">
          <ContactList v-model="contacts" :kind="group" :billing="group==='addresses'" :readonly="saving" :phone-max="15" :postal-min="5" :address-max="512">
            <template #details="{item}">
              <template v-if="group==='addresses'">
                <Field v-model="item.title" :label="ui.addressTitle" maxlength="128" :readonly="saving"/>
                <AddressLocation :item="item" :directory="directory" :readonly="saving" @patch="Object.assign(item,$event)"/>
                <Field v-model="item.latitude" :label="ui.latitude" dir="ltr" inputmode="decimal" :readonly="saving"/>
                <Field v-model="item.longitude" :label="ui.longitude" dir="ltr" inputmode="decimal" :readonly="saving"/>
                <Field v-model="item.description" :label="ui.addressDescription" maxlength="512" :readonly="saving"/>
              </template>
              <template v-else>
                <div><ComboBox v-model="item.type" :options="phoneTypes" :label="ui.phoneType" show-label :grouped="false" :disabled="saving"/></div>
                <Field v-model="item.description" :label="ui.phoneDescription" maxlength="256" :readonly="saving"/>
              </template>
            </template>
          </ContactList>
          <PartyContactPicker v-if="!saving && contacts[group].length<20" module="customer" :kind="group"
            :party-id="draft.id ? (draft.pickedParty ?? (draft.reference?.available ? draft.reference.partyId : '')) : draft.partyId"
            @pick="contacts=copyContact(contacts,group,$event)"/>
        </template>
      </template>
      <PartyField v-if="draft.id && (draft.reference?.available || draft.reference?.partyId)" :key="draft.id" module="customer" :record="draft.id" :current="draft.reference" :kind="real ? 'person' : 'organization'" @changed="draft.pickedParty=$event?.id || ''; loader = (...args) => load(...args)" />
    </form>
    <template #footer><PopupAction intent="save" type="submit" form="customer-editor" :busy="saving" /></template>
  </Overlay>
</template>
<style scoped>
.customer-directory { margin-block-start: 16px; }
.customer-fields { display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); }
</style>
