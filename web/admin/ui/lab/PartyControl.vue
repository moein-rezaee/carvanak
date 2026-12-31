<script setup>
import { ref, watch, computed, onUnmounted } from "vue";
import SearchBox from "../SearchBox.vue";
import Field from "./Field.vue";
import Pagination from "./Pagination.vue";
import PopupAction from "../PopupAction.vue";
import Glyph from "../Glyph.vue";
import { Notice } from "../parts.js";

const props = defineProps({
  provider: Object,
  kind: { type: String, required: true },
  current: Object,
  readonly: Boolean,
  draft: Boolean,
  size: { type: Number, default: 5 },
});
const emit = defineEmits(["changed", "failure"]);
const search = ref(""),
  page = ref(1),
  rows = ref([]),
  total = ref(0),
  selected = ref(null),
  candidate = ref(null);
const mode = ref(""),
  name = ref(""),
  busy = ref(false),
  error = ref(""),
  help = ref(true);
const ready = computed(
  () => props.provider && props.current?.available !== false,
);
const count = computed(() => Math.ceil(total.value / props.size));
let sequence = 0,
  timer,
  retry;
function stop() {
  clearTimeout(timer);
  sequence++;
  busy.value = false;
}
onUnmounted(stop);
async function run(task, done) {
  const token = ++sequence;
  busy.value = true;
  error.value = "";
  try {
    const result = await task();
    if (token === sequence) done(result);
  } catch (e) {
    if (token === sequence) {
      error.value = "عملیات انجام نشد. دسترسی و اتصال را بررسی کنید.";
      emit("failure", e);
    }
  } finally {
    if (token === sequence) busy.value = false;
  }
}
function list() {
  stop();
  rows.value = [];
  total.value = 0;
  if (
    !ready.value ||
    selected.value ||
    props.readonly ||
    !props.provider.list ||
    mode.value
  )
    return;
  busy.value = true;
  timer = setTimeout(
    () =>
      run(
        () =>
          props.provider.list({
            search: search.value.trim(),
            kind: props.kind,
            page: page.value,
            size: props.size,
          }),
        (value) => {
          rows.value = value.items.filter((item) => item.kind === props.kind);
          total.value = value.total;
        },
      ),
    200,
  );
}
watch(search, () => {
  page.value = 1;
  candidate.value = null;
  list();
});
watch(page, () => {
  candidate.value = null;
  list();
});
watch(
  () => [props.current, props.provider, props.kind, props.readonly],
  () => {
    stop();
    help.value = true;
    error.value = mode.value = search.value = "";
    page.value = 1;
    candidate.value = null;
    retry = null;
    const id = props.current?.partyId;
    selected.value = id ? { id } : null;
    if (id && ready.value && props.provider.read)
      run(
        () => props.provider.read({ id }),
        (item) => {
          if (item.id !== id || item.kind !== props.kind)
            throw Error("Invalid reference");
          selected.value = item;
        },
      );
    else list();
  },
  { immediate: true },
);
function begin(action) {
  stop();
  help.value = true;
  mode.value = action;
  error.value = "";
  retry = null;
  name.value = action === "update" ? selected.value.officialName : "";
  if (!action) list();
}
function save() {
  const officialName = name.value.trim(),
    old = selected.value;
  if (!officialName || busy.value || !/[\p{L}\p{N}]/u.test(officialName))
    return;
  const payload = old
    ? { id: old.id, expectedVersion: old.version, officialName }
    : { id: (retry ??= crypto.randomUUID()), kind: props.kind, officialName };
  run(
    () => props.provider[mode.value](payload),
    (receipt) => {
      const item = { ...receipt, kind: props.kind, officialName };
      mode.value = "";
      retry = null;
      if (old) selected.value = item;
      else candidate.value = item;
      emit("changed", item);
    },
  );
}
function link(item) {
  if (busy.value) return;
  run(
    () => props.provider.link(item?.id || ""),
    () => {
      selected.value = item;
      candidate.value = null;
      search.value = "";
      page.value = 1;
      emit("changed", item);
      list();
    },
  );
}
</script>
<template>
  <section class="party-control party-reference" :aria-busy="busy">
    <div class="party-line">
      <strong>{{ kind === "person" ? "شخص حقیقی" : "شخص حقوقی" }}</strong>
      <PopupAction
        v-if="
          ready &&
          !readonly &&
          !selected &&
          !candidate &&
          !mode &&
          provider.create
        "
        type="button"
        intent="create"
        @click="begin('create')"
        ><template #icon><Glyph name="plus" /></template>ایجاد شخص</PopupAction
      >
    </div>
    <Notice
      v-if="help && !draft"
      :key="!!ready"
      dismissible
      :tone="ready ? 'info' : 'warning'"
      @dismiss="help = false"
      ><Glyph name="info" :size="18" /><span>{{
        !ready
          ? selected
            ? "مرجع در دسترس نیست. پیوند حفظ شده است."
            : "مرجع در دسترس نیست. اطلاعات محلی را می‌توانید ویرایش کنید."
          : mode === "update"
            ? "تغییر نام رسمی برای همهٔ پرونده‌های متصل اعمال می‌شود."
            : "پیوند به شخص، دسترسی جدید نمی‌دهد و نام محلی را تغییر نمی‌دهد."
      }}</span></Notice
    >
    <Notice v-if="error" dismissible tone="danger" @dismiss="error = ''"
      ><Glyph name="info" />{{ error }}</Notice
    >
    <template v-if="mode">
      <Field
        v-model="name"
        label="نام رسمی"
        maxlength="160"
        :disabled="busy"
        @keydown.enter.prevent.stop="save"
      />
      <div class="party-line">
        <PopupAction
          type="button"
          intent="save"
          :disabled="busy || !/[\p{L}\p{N}]/u.test(name)"
          @click="save"
        /><PopupAction
          type="button"
          intent="cancel"
          :disabled="busy"
          @click="begin('')"
        />
      </div>
    </template>
    <div v-else-if="selected || candidate" class="party-line">
      <bdi>{{ (selected || candidate).officialName || "شخص متصل" }}</bdi>
      <template v-if="ready && !readonly">
        <PopupAction
          v-if="selected?.version && provider.update"
          type="button"
          intent="edit"
          :disabled="busy"
          @click="begin('update')"
        />
        <PopupAction
          v-if="provider.link"
          type="button"
          :intent="selected ? 'delete' : 'save'"
          :disabled="busy"
          @click="link(selected ? null : candidate)"
          >{{ selected ? "قطع پیوند" : "اتصال به شخص" }}</PopupAction
        >
        <PopupAction
          v-if="candidate && !draft"
          type="button"
          intent="cancel"
          :disabled="busy"
          @click="
            candidate = null;
            list();
          "
        />
      </template>
    </div>
    <template v-else-if="ready && !readonly && provider.list">
      <SearchBox
        v-model="search"
        :delay="0"
        clear-label="پاک کردن جست‌وجو"
        placeholder="جست‌وجوی نام رسمی"
        label="جست‌وجوی نام رسمی"
        maxlength="160"
        @keydown.enter.prevent.stop
      />
      <span v-if="busy" role="status">در حال جست‌وجو…</span>
      <span v-else-if="!rows.length && !error" role="status"
        >شخصی پیدا نشد.</span
      >
      <div v-for="item in rows" :key="item.id" class="party-line">
        <bdi>{{ item.officialName }}</bdi
        ><PopupAction type="button" intent="view" @click="candidate = item; if (draft) emit('changed', item)"
          >انتخاب</PopupAction
        >
      </div>
      <Pagination v-if="count > 1" v-model="page" :total="count" />
    </template>
  </section>
</template>
<style scoped>
.party-control {
  display: grid;
  gap: 12px;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.party-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.party-line bdi {
  flex: 1;
  min-inline-size: 6rem;
}
.party-control :deep(.ck-notice) {
  display: flex;
  align-items: center;
  gap: 8px;
}
.party-control :deep(.ck-notice span) {
  flex: 1;
}
.party-control :deep(.lab-pages) {
  justify-content: center;
}
</style>
