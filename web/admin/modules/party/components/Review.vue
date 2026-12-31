<script setup>
import { computed, ref, watch, onUnmounted } from "vue";
import {
  partyRequest,
  references,
  partyAdapter,
} from "../../../ui/partyReference.js";
import { usePanelError, PanelProblem } from "../../../ui/panelErrors.js";
import PopupAction from "../../../ui/PopupAction.vue";
import Field from "../../../ui/lab/Field.vue";
import PartyControl from "../../../ui/lab/PartyControl.vue";
import { Notice } from "../../../ui/parts.js";
import Glyph from "../../../ui/Glyph.vue";
const props = defineProps({ sources: Array, party: String });
const emit = defineEmits(["busy", "changed"]);
const notify = usePanelError();
const states = {
  conflict: "تعارض",
  broken: "پیوند نامعتبر",
  unlinked: "بدون پیوند",
  local: "محلی",
  linked: "متصل",
  "": "همه وضعیت‌ها",
};
const actions = {
  keep: "حفظ هر دو نام",
  detach: "قطع پیوند",
  create: "ساخت شخص از نام محلی",
  link: "اتصال به شخص",
  undo: "بازگردانی تصمیم",
};
const options = props.sources.map((s) => ({
  ...s,
  label: props.sources.some((t) => t.id !== s.id && t.label === s.label)
    ? s.label + " (" + s.id + ")"
    : s.label,
}));
const source = ref(options[0].label),
  status = ref(states.conflict);
const moduleId = computed(
  () => options.find((s) => s.label === source.value).id,
);
const endpoint = computed(() => references(moduleId.value) + "/reconcile");
const provider = computed(() => ({ list: partyAdapter(moduleId.value).list }));
const result = ref(null),
  history = ref([""]),
  busy = ref(false),
  loading = ref(false),
  help = ref(true),
  pending = ref(null),
  receipt = ref(null),
  chosen = ref(null);
let controller;
onUnmounted(() => controller?.abort());
function fail(e) {
  notify(
    e instanceof PanelProblem
      ? e.message
      : "بررسی پیوندها ممکن نشد. دوباره تلاش کنید.",
  );
}
async function load() {
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;
  result.value = null;
  pending.value = null;
  chosen.value = null;
  loading.value = true;
  try {
    const page = await partyRequest(
      endpoint.value,
      {
        compare: true,
        partyId: props.party,
        after: history.value.at(-1),
        status: props.party
          ? ""
          : Object.keys(states).find((k) => states[k] === status.value),
      },
      "POST",
      signal,
    );
    if (!signal.aborted) result.value = page;
  } catch (e) {
    if (!signal.aborted) fail(e);
  } finally {
    if (!signal.aborted) loading.value = false;
  }
}
watch(
  [source, status, () => props.party],
  () => {
    history.value = [""];
    receipt.value = null;
    load();
  },
  { immediate: true },
);
function choose(row, action) {
  chosen.value = null;
  pending.value = { row, action, requestId: crypto.randomUUID() };
}
async function apply() {
  if (busy.value || !pending.value) return;
  const { row, action, requestId } = pending.value;
  const body = {
    action,
    requestId,
    id: row.id,
    generation: row.generation,
    revision: result.value.revision,
  };
  if (action === "link")
    Object.assign(body, {
      partyId: chosen.value.id,
      partyVersion: chosen.value.version,
    });
  if (action === "undo") body.undoOf = receipt.value.requestId;
  busy.value = true;
  emit("busy", true);
  try {
    const updated = await partyRequest(endpoint.value, body, "PUT");
    receipt.value =
      action === "undo"
        ? null
        : {
            row: {
              ...updated,
              comparison: { localName: row.comparison?.localName },
            },
            requestId,
          };
    emit("changed");
    history.value = [""];
    await load();
  } catch (e) {
    fail(e);
    await load();
  } finally {
    busy.value = false;
    emit("busy", false);
  }
}
</script>
<template>
  <section class="review">
    <Field
      v-model="source"
      :disabled="busy"
      label="ماژول"
      :options="options.map((s) => s.label)"
    />
    <Field
      v-if="!party"
      v-model="status"
      :disabled="busy"
      label="وضعیت پیوند"
      :options="Object.values(states)"
    />
    <Notice v-if="help" tone="info" dismissible @dismiss="help = false"
      ><Glyph name="info" />نام رسمی در اشخاص و نام محلی در ماژول مربوط ویرایش
      می‌شود. حفظ هر دو نام، تفاوت فعلی را می‌پذیرد.</Notice
    >
    <span v-if="loading">در حال بررسی…</span>
    <PopupAction v-else-if="!result" tone="info" @click="load"
      >تلاش دوباره</PopupAction
    >
    <template v-else>
      <PopupAction
        v-if="receipt && !pending"
        tone="warning"
        @click="choose(receipt.row, 'undo')"
        >بازگردانی آخرین تصمیم</PopupAction
      >
      <div v-if="!result.items.length && !pending">
        موردی برای این انتخاب پیدا نشد.
      </div>
      <article
        v-for="row in pending ? [pending.row] : result.items"
        :key="row.id"
        class="review-item"
      >
        <strong
          >{{ states[row.status] }} ·
          {{ row.kind === "person" ? "حقیقی" : "حقوقی" }}</strong
        >
        <small dir="ltr">{{ row.id }}</small>
        <template v-if="row.comparison">
          <span>نام محلی · {{ row.comparison.localName || "—" }}</span>
          <span v-if="pending?.action !== 'undo'"
            >نام رسمی · {{ row.comparison.officialName || "—" }}</span
          >
        </template>
        <div v-if="!party && !pending" class="review-actions">
          <PopupAction
            v-if="row.status === 'conflict' || row.status === 'unlinked'"
            tone="success"
            @click="choose(row, 'keep')"
            >{{ row.partyId ? actions.keep : "حفظ مستقل" }}</PopupAction
          >
          <PopupAction
            v-if="row.partyId"
            tone="danger"
            @click="choose(row, 'detach')"
            >{{ actions.detach }}</PopupAction
          >
          <template v-else>
            <PopupAction tone="info" @click="choose(row, 'link')">{{
              actions.link
            }}</PopupAction>
            <PopupAction tone="success" @click="choose(row, 'create')">{{
              actions.create
            }}</PopupAction>
          </template>
        </div>
        <template v-if="pending">
          <PartyControl
            v-if="pending.action === 'link'"
            :provider="provider"
            draft
            :kind="row.kind"
            @changed="chosen = $event"
            @failure="fail"
          />
          <span v-if="pending.action === 'undo'"
            >بازگردانی، پیوند و وضعیت قبلی را برمی‌گرداند. شخص ایجادشده حذف
            نمی‌شود.</span
          >
          <strong
            >{{
              pending.action === "keep" && !row.partyId
                ? "حفظ مستقل"
                : actions[pending.action]
            }}
            {{ chosen?.officialName }} انجام شود؟</strong
          >
          <div class="review-actions">
            <PopupAction
              :tone="pending.action === 'detach' ? 'danger' : 'success'"
              :disabled="busy || (pending.action === 'link' && !chosen)"
              @click="apply"
              >تأیید</PopupAction
            >
            <PopupAction tone="neutral" :disabled="busy" @click="pending = null"
              >بازگشت</PopupAction
            >
          </div>
        </template>
      </article>
      <div v-if="!pending" class="review-actions">
        <PopupAction
          v-if="history.length > 1"
          tone="neutral"
          @click="
            history.pop();
            load();
          "
          >قبلی</PopupAction
        >
        <PopupAction
          v-if="result.next"
          tone="info"
          @click="
            history.push(result.next);
            load();
          "
          >بعدی</PopupAction
        >
      </div>
    </template>
  </section>
</template>
<style scoped>
.review,
.review-item {
  display: grid;
  gap: 0.75rem;
  min-width: 0;
}
.review-item {
  background: var(--soft);
  border-radius: var(--control);
  padding: 1rem;
}
.review-item small {
  overflow-wrap: anywhere;
}
.review-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
