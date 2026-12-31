<script setup>
import { computed } from "vue";
import PartyControl from "./lab/PartyControl.vue";
import { partyAdapter } from "./partyReference.js";
import { usePanelError } from "./panelErrors.js";
const props = defineProps({
  module: String,
  record: String,
  current: Object,
  kind: String,
  readonly: Boolean,
  provider: Object,
});
defineEmits(["changed"]);
const notify = usePanelError();
const adapter = computed(
  () =>
    props.provider ??
    partyAdapter(props.module, props.record, props.current.version || 0),
);
</script>
<template>
  <PartyControl
    :provider="adapter"
    :current="current"
    :kind="kind"
    :readonly="readonly"
    @failure="notify($event.message)"
    @changed="$emit('changed')"
  />
</template>
