<script setup>
import { ref } from "vue";
import PartyProfile from "./PartyProfile.vue";
const personProfile=ref({}),companyProfile=ref({});
import Choice from "./Choice.vue";
import PartyControl from "./PartyControl.vue";
const online = ref(true),
  company = ref(false),
  readonly = ref(false);
const items = [
  "آرمان کیانی",
  "سارا کریمی",
  "کیان توکلی",
  "نیلوفر زمانی",
  "مهسا احمدی",
  "رضا حسینی",
  "شرکت آفتاب",
].map((officialName, i) => ({
  officialName,
  kind: i === 6 ? "organization" : "person",
  id: crypto.randomUUID(),
  version: 1,
}));
const links = ref({});
const provider = {
  list({ search, kind, page, size }) {
    const all = items.filter(
      (i) => i.kind === kind && i.officialName.includes(search),
    );
    return {
      items: all.slice((page - 1) * size, page * size),
      total: all.length,
    };
  },
  read({ id }) {
    return items.find((i) => i.id === id);
  },
  create(body) {
    const item = { ...body, version: 1 };
    items.push(item);
    return item;
  },
  update({ id, officialName, expectedVersion }) {
    const item = this.read({ id });
    if (item.version !== expectedVersion) throw Error();
    item.officialName = officialName;
    item.version++;
    return item;
  },
  link(partyId) {
    links.value[company.value] = { partyId };
  },
};
</script>
<template>
  <div class="party-demo">
    <div class="row">
      <Choice v-model="online">مرجع فعال</Choice
      ><Choice v-model="company">حقوقی</Choice
      ><Choice v-model="readonly">فقط مشاهده</Choice>
    </div>
    <PartyProfile v-if="company" v-model="companyProfile" :person="false" :readonly="readonly"/>
    <PartyProfile v-else v-model="personProfile" person :readonly="readonly"/>
    <PartyControl
      :provider="online ? provider : null"
      :current="links[company]"
      :kind="company ? 'organization' : 'person'"
      :readonly="readonly"
    />
  </div>
</template>
<style scoped>
.party-demo {
  display: grid;
  gap: 20px;
  inline-size: min(100%, 36rem);
  margin-inline: auto;
}
</style>
