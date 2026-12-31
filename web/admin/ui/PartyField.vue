<script setup>
import { ref, watch } from "vue";
import Field from "./lab/Field.vue";
import PopupAction from "./PopupAction.vue";
import { partyRequest, references } from "./partyReference.js";
import { usePanelError } from "./panelErrors.js";
const props = defineProps({ module: String, record: String, current: Object, kind: String, readonly: Boolean });
const emit = defineEmits(["changed"]);
const notify = usePanelError();
const selected = ref(""), candidate = ref(""), version = ref(0), preview = ref(null), busy = ref(false);
let retry;
async function lookup() {
  if (busy.value || !candidate.value.trim()) return;
  const id = candidate.value.trim();
  busy.value = true;
  preview.value = null;
  try {
    const item = await partyRequest("/api/v1/extensions/party/read", { id });
    if (item.kind !== props.kind) return notify("نوع شخص با این پرونده سازگار نیست.");
    if (id === candidate.value.trim()) preview.value = item;
  } catch (e) { notify(e.message); }
  finally { busy.value = false; }
}
watch(() => props.current, value => {
  selected.value = candidate.value = value.partyId || "";
  version.value = value.version || 0;
  preview.value = null;
  if (selected.value && value.available) lookup();
}, { immediate: true });
async function change(partyId) {
  busy.value = true;
  try {
    if (!retry || retry.partyId !== partyId || retry.expectedVersion !== version.value)
      retry = { id: props.record, partyId, expectedVersion: version.value, requestId: crypto.randomUUID() };
    const result = await partyRequest(references(props.module), retry, "PUT");
    selected.value = candidate.value = result.partyId;
    version.value = result.version;
    if (!partyId) preview.value = null;
    emit("changed");
  } catch (e) { notify(e.message); }
  finally { busy.value = false; }
}
</script>
<template>
  <section class="party-reference" aria-live="polite" :aria-busy="busy">
    <strong>{{ kind === 'person' ? 'شخص حقیقی' : 'شخص حقوقی' }} · {{ selected ? 'متصل' : 'بدون پیوند' }}</strong>
    <bdi v-if="selected" dir="ltr">{{ selected }}</bdi>
    <small v-if="!current.available">مرجع در دسترس نیست. پیوند حفظ شده است.</small>
    <template v-else-if="!readonly && !selected">
      <Field v-model="candidate" label="شناسه شخص در Party" dir="ltr" maxlength="36" @keydown.enter.prevent.stop="lookup" :disabled="busy" @update:model-value="preview = null" />
      <PopupAction v-if="!preview" type="button" intent="view" :disabled="busy || !candidate.trim()" @click="lookup">بررسی شناسه</PopupAction>
    </template>
    <bdi v-if="preview">{{ preview.officialName }}</bdi>
    <small v-if="!readonly">تغییر پیوند مستقل از ذخیرهٔ فرم است و دسترسی نمی‌دهد.</small>
    <PopupAction v-if="!readonly && selected" type="button" intent="delete" :disabled="busy" @click="change('')">قطع پیوند</PopupAction>
    <PopupAction v-else-if="!readonly && preview" type="button" intent="save" :disabled="busy" @click="change(preview.id)">اتصال به شخص</PopupAction>
  </section>
</template>
<style scoped>
.party-reference { display:grid; gap: 8px; min-inline-size: 0; overflow-wrap:anywhere; }
.party-reference :deep(button) { justify-self:start; }
</style>
