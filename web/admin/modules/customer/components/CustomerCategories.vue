<script setup>
import { ref, onMounted } from "vue";
import ui from "catalog:customer";
import DataTable from "../../../ui/DataTable.vue";
import Button from "../../../ui/Button.vue";
import Glyph from "../../../ui/Glyph.vue";
import PopupAction from "../../../ui/PopupAction.vue";
import Field from "../../../ui/lab/Field.vue";
import Overlay from "../../../ui/lab/Overlay.vue";
import { operations } from "../../../ui/lab/semantics.js";
import { contactDigits } from "../../../ui/contactList.js";
import { checkResponse, PanelProblem, usePanelError } from "../../../ui/panelErrors.js";

const props = defineProps({ grants: { type: Set, required: true } });
const allowed = action => props.grants.has("owner") || props.grants.has("plugin.customer.category-" + action);
const actions = ["update", "delete"].filter(allowed);
const labels = {create:ui.categoryAdd, update:ui.categoryEdit, delete:ui.categoryDelete};
const intent = {update:"edit",delete:"delete"};
const columns = [
  {key:"title",label:ui.categoryTitle,width:210},
  {key:"code",label:ui.categoryCode,width:144},
];
const endpoint = "/v1/api/CustomerCategory";
const rows = ref([]), loading = ref(false), error = ref("");
const open = ref(false), saving = ref(false), mode = ref("create");
const draft = ref({}), errors = ref({});
const notify = usePanelError();
async function load() {
  loading.value = true;
  error.value = "";
  try {
    const response = await fetch(endpoint,{cache:"no-store"});
    await checkResponse(response);
    // Keep the API's int64 codes exact in browsers with JSON source support.
    rows.value = JSON.parse(await response.text(), (key,value,context) =>
      key === "code" && typeof value === "number" ? context?.source ?? value : value);
  } catch (e) {
    rows.value = [];
    error.value = e instanceof PanelProblem ? e.message : ui.categoryError;
    notify(error.value);
  } finally { loading.value = false; }
}
onMounted(load);
function show(action,row) {
  if (!allowed(action) || saving.value) return;
  mode.value = action;
  draft.value = row ? {...row} : {title:"",code:"0"};
  errors.value = {};
  open.value = true;
}
async function submit() {
  const action = mode.value;
  if (!allowed(action) || saving.value) return;
  const {id,title,code} = draft.value;
  const number = contactDigits(code);
  const deleting = action === "delete";
  if (!deleting) {
    errors.value = {};
    if (!title.trim()) errors.value.title = ui.required;
    if (!/^[0-9]{1,19}$/.test(number) || BigInt(number)>9223372036854775807n ||
        (typeof code==="number" && !Number.isSafeInteger(code))) errors.value.code = ui.categoryCodeError;
    if (Object.keys(errors.value).length) return;
  }
  saving.value = true;
  try {
    const response = await fetch(endpoint + (id ? "/" + encodeURIComponent(id) : ""), {
      method: deleting ? "DELETE" : id ? "PUT" : "POST",
      headers: {"X-Carvanak":"1","Content-Type":"application/json"},
      body: deleting ? undefined : '{"title":'+JSON.stringify(title.trim())+',"code":'+BigInt(number).toString()+'}',
    });
    await checkResponse(response);
    open.value = false;
    await load();
  } catch (e) {
    notify(e instanceof PanelProblem ? e.message : ui.saveError);
  } finally { saving.value = false; }
}
</script>
<template>
  <DataTable class="customer-directory" :title="ui.categories" storage-key="customer-categories"
    :rows="rows" :columns="columns" :loading="loading" :error="error" @retry="load"
    :features="{actions:!!actions.length,hide:true,density:true,persist:true}" :action-width="120">
    <template v-if="allowed('create')" #toolbar>
      <Button variant="soft" :tone="operations.create.tone" @click="show('create')">{{ui.categoryAdd}}<Glyph name="plus"/></Button>
    </template>
    <template #actions="{row}">
      <Button v-for="action in actions" :key="action" size="sm" variant="soft"
        :tone="operations[intent[action]].tone" :title="labels[action]"
        :icon-label="labels[action]+' '+row.title" @click.stop="show(action,row)">
        <template #icon><Glyph :name="operations[intent[action]].icon" :size="16"/></template>
      </Button>
    </template>
  </DataTable>
  <Overlay :model-value="open" @update:model-value="!saving && (open=$event)" :title="labels[mode]">
    <form id="customer-category-editor" class="category-fields" @submit.prevent="submit">
      <template v-if="mode==='delete'">
        <strong>{{draft.title}} · {{draft.code}}</strong>
        <span>{{ui.categoryConfirm}}</span>
      </template>
      <template v-else>
        <Field v-model="draft.title" :label="ui.categoryTitle" maxlength="200" :readonly="saving"
          :error="errors.title" @update:model-value="errors.title=''"/>
        <Field v-model="draft.code" :label="ui.categoryCode" inputmode="numeric" dir="ltr" maxlength="19" :readonly="saving"
          :error="errors.code" @update:model-value="errors.code=''"/>
      </template>
    </form>
    <template #footer>
      <PopupAction :intent="mode==='delete'?'delete':'save'" type="submit" form="customer-category-editor" :busy="saving"/>
    </template>
  </Overlay>
</template>
<style scoped>
.customer-directory { margin-block-start: 16px; }
.category-fields { display:grid; gap:16px; overflow-wrap:anywhere; }
</style>
