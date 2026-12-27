<script setup lang="ts">
import SelectBox from "./ui/SelectBox.vue"
import DataTable from "./ui/DataTable.vue"
import RowAction from "./ui/RowAction.vue"
import Glyph from "./ui/Glyph.vue"
import {ask} from "./ui/confirm"
import { ref, computed } from "vue";
import MediaPicker from "./MediaPicker.vue";
import Field from "./ui/Field.vue";
import Choice from "./ui/Choice.vue";
const { t } = defineProps<{ t: (fa: string, en: string) => string }>();
type Term = {
  id: string;
  revision: number;
  kind: string;
  name: string;
  slug: string;
  parent?: string;
  position: number;
  image?: string;
  icon?: string;
  type?: string;
  options?: string[];
  children?: Term[];
};
type Group = { id: string; name: string };
type Profile = {
  revision: number;
  primary: string;
  brand: string;
  categories: string[];
  values: Record<string, string>;
};
const tabs = [
  ["category", t("دسته‌بندی", "Categories")],
  ["brand", t("برند", "Brands")],
  ["attribute", t("ویژگی", "Attributes")],
  ["group", t("اتصال به محصول", "Assign products")],
];
const types = [
  ["text", t("متن", "Text")],
  ["number", t("عدد", "Number")],
  ["choice", t("گزینه‌ای", "Choice")],
  ["boolean", t("بله یا خیر", "Boolean")],
];
const active = ref("category"),
  terms = ref<Term[]>([]),
  tree = ref<Term[]>([]),
  edit = ref<Term>(),
  choices = ref(""),
  busy = ref(false),
  message = ref(""),
  error = ref(""),
  ready = ref(false),
  groups = ref<Group[]>([]),
  selected = ref<Group>(),
  profile = ref<Profile>(),
  search = ref(""),
  cursor = ref("");
const paths = computed(() => {
  const list: { id: string; name: string }[] = [];
  function flatten(nodes: Term[], prefix: string) {
    for (const node of nodes) {
      const name = prefix + node.name;
      list.push({ id: node.id, name });
      flatten(node.children || [], name + " / ");
    }
  }
  flatten(tree.value, "");
  return list;
});
const brands = computed(() => terms.value.filter((v) => v.kind === "brand"));
const attrs = computed(() => terms.value.filter((v) => v.kind === "attribute"));
const entries = computed(()=>{
 const parents=new Map(paths.value.map(x=>[x.id,x.name]))
 return terms.value.filter(x=>x.kind===active.value).map(x=>({
 id:x.id,name:x.name,slug:x.slug,position:x.position,
 parent:parents.get(x.parent||"")||t("ریشه","Root"),
 type:types.find(([key])=>key===x.type)?.[1]||"—"
 }))
})
const columns=computed(()=>[
 {key:"name",label:t("نام","Name")},
 ...(active.value==="category"?[{key:"parent",label:t("مسیر والد","Parent path")}]:[]),
 ...(active.value==="attribute"?[{key:"type",label:t("نوع مقدار","Value type")}]:[{key:"slug",label:t("نامک","Slug")}]),
 {key:"position",label:t("ترتیب","Position"),type:"number" as const}
])
function invalidParent(id:string){
 const byId=new Map(terms.value.map(x=>[x.id,x.parent]))
 const seen=new Set<string>()
 while(id&&!seen.has(id)){
  if(id===edit.value?.id)return true
  seen.add(id)
  id=byId.get(id)||""
 }
 return false
}
async function request(path: string, method = "GET", data?: object) {
  const res = await fetch("/api/v1/catalog/" + path, {
    method,
    headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
    body: JSON.stringify(data),
    cache: "no-store",
  });
  if (!res.ok) throw res.status;
  if (res.status !== 204) return res.json();
}
async function run(fn: () => Promise<void>) {
  if (busy.value) return;
  busy.value = true;
  message.value = "";
  error.value = "";
  try {
    await fn();
  } catch (e) {
    error.value =
      e === 409
        ? t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use.",
          )
        : e === 400
          ? t(
              "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
              "Check fields, primary category and attribute type.",
            )
          : e === 401
            ? t("دوباره وارد شوید.", "Sign in again.")
            : t(
                "درخواست انجام نشد. دوباره تلاش کنید.",
                "Request failed. Retry.",
              );
  } finally {
    busy.value = false;
  }
}
async function refresh() {
  const data = await request("taxonomy");
  terms.value = data.terms;
  tree.value = data.tree;
  ready.value = true;
}
function start(id = "") {
  const term = terms.value.find((v) => v.id === id);
  edit.value = term
    ? { ...term, parent: term.parent || "" }
    : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: active.value,
        ...(active.value === "attribute" ? { type: "text" } : { parent: "" }),
      };
  choices.value = term?.options?.join("\n") || "";
}
function selectTab(kind: string) {
  run(async () => {
    active.value = kind;
    edit.value = undefined;
    selected.value = undefined;
    profile.value = undefined;
    await refresh();
    if (kind === "group") await load('');
  });
}
function save() {
  run(async () => {
    const v = { ...edit.value! };
    if (v.kind === "attribute")
      v.options =
        v.type === "choice"
          ? choices.value
              .split(/\r?\n/)
              .map((x) => x.trim())
              .filter(Boolean)
          : [];
    await request(v.id ? "terms/" + v.id : "terms", v.id ? "PUT" : "POST", v);
    edit.value = undefined;
    await refresh();
    message.value = t("ذخیره شد.", "Saved.");
  });
}
async function remove(id:string) {
  const v = terms.value.find(x=>x.id===id)!;
  if (!await ask(t("حذف شود؟ ", "Delete? ") + v.name)) return;
  run(async () => {
    await request("terms/" + v.id, "DELETE", { revision: v.revision });
    edit.value = undefined;
    await refresh();
    message.value = t("حذف شد.", "Deleted.");
  });
}
async function load(after: string) {
  const rows = await request(
    "groups?" + (after ? "after="+after+"&" : "") + "q=" + encodeURIComponent(search.value),
  );
  groups.value = rows;
  cursor.value = after;
  selected.value = undefined;
  profile.value = undefined;
}
function choose(g: Group) {
  run(async () => {
    const p = await request("groups/" + g.id);
    selected.value = g;
    profile.value = p;
  });
}
function assign() {
  run(async () => {
    const p = profile.value!;
    const values = Object.fromEntries(
      Object.entries(p.values).filter(([, v]) => v?.trim()),
    );
    await request("groups/" + selected.value!.id, "PUT", {
      ...p,
      values,
      primary:
        p.categories.length === 1
          ? p.categories[0]
          : p.categories.length
            ? p.primary
            : "",
    });
    p.revision++;
    message.value = t(
      "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
      "Classification saved for all variants.",
    );
  });
}
</script>
<template>
  <details
    id="taxonomy" class="tax"
    @toggle="
      (e) => {
        if (e.target.open && !ready) selectTab('category');
      }
    "
  >
    <summary>
      {{
        t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes",
        )
      }}
    </summary>
    <div class="resource-bar" v-if="!edit">
      <SelectBox><select class="resource-list" :value="active" :disabled="busy" :aria-label="t('نوع فهرست','List type')" @change="selectTab(($event.target as HTMLSelectElement).value)">
        <option v-for="[key,title] in tabs" :key="key" :value="key">{{title}}</option>
      </select></SelectBox>
      <button v-if="active!=='group'" type="button" class="add-action" :disabled="busy" @click="start()"><Glyph name="plus"/>{{t("افزودن","Add")}}</button>
    </div>
    <div class="term-heading" v-else><strong>{{edit.id?t("ویرایش","Edit"):t("افزودن","Add")}} · {{tabs.find(x=>x[0]===active)?.[1]}}</strong>
    <button class="return-list" :aria-label="t('بازگشت به فهرست','Back to list')" @click="edit=undefined"><Glyph name="chevron-left"/></button></div>
    <p v-if="error" role="alert">{{ error }}</p>
    <p v-if="message" role="status">{{ message }}</p>
    <div v-if="ready" class="tax-grid" :inert="busy">
      <template v-if="active !== 'group'">
        <DataTable v-if="!edit" :key="active" :columns="columns" :rows="entries" :title="tabs.find(x=>x[0]===active)?.[1]" row-key="id" :views="['table','cards']" :features="{actions:true,filters:true}" :locale="t('fa','en')" @open="start($event.id)">
          <template #actions="{row}"><RowAction icon="pencil" :label="t('ویرایش','Edit')" @click="start(row.id)"/><RowAction icon="trash" tone="danger" :label="t('حذف','Delete')" @click="remove(row.id)"/></template>
        </DataTable>
        <form v-else :key="edit.id" class="term-editor" @submit.prevent="save">
          <Field
            v-model="edit.name"
            :label="t('نام', 'Name')"
            required
            maxlength="100"
          />
          <Field
            v-model="edit.slug"
            :label="t('نامک', 'Slug')"
            :help="
              t(
                'در صورت خالی بودن از نام ساخته می‌شود.',
                'Leave blank to generate from name.',
              )
            "
            maxlength="120"
          />
          <Field
            v-model="edit.position"
            type="number"
            min="0"
            max="1000000"
            required
            :label="t('ترتیب', 'Position')"
          />
          <label v-if="active === 'category'"
            >{{ t("والد", "Parent")
            }}<SelectBox><select v-model="edit.parent">
              <option value="">{{ t("ریشه", "Root") }}</option>
              <option
                v-for="p in paths"
                :key="p.id"
                :disabled="invalidParent(p.id)"
                :value="p.id"
              >
                {{ p.name }}
              </option>
            </select></SelectBox></label
          >
          <div v-if="active !== 'attribute'" class="pair">
            <Field
              v-model="edit.image"
              pattern="[a-zA-Z0-9][a-zA-Z0-9_\-]{0,127}"
              dir="ltr"
              :label="t('شناسهٔ تصویر', 'Image ID')"
            /><Field
              v-model="edit.icon"
              pattern="[a-zA-Z0-9][a-zA-Z0-9_\-]{0,127}"
              dir="ltr"
              :label="t('کلید آیکون', 'Icon key')"
            />
            <MediaPicker
              :t="t"
              :label="t('انتخاب تصویر', 'Pick image')"
              @pick="
                (id) => {
                  if (edit) edit.image = id;
                }
              "
            />
            <MediaPicker
              :t="t"
              :label="t('انتخاب آیکون', 'Pick icon')"
              @pick="
                (id) => {
                  if (edit) edit.icon = id;
                }
              "
            />
            <small class="tax-asset" v-if="edit.image"
              >media/taxonomy/{{ edit.image }}.webp</small
            >
            <small class="tax-asset" v-if="edit.icon"
              >media/icons/{{ edit.icon }}.webp</small
            >
          </div>
          <template v-else
            ><label
              >{{ t("نوع مقدار", "Value type")
              }}<SelectBox><select v-model="edit.type">
                <option v-for="[key, label] in types" :key="key" :value="key">
                  {{ label }}
                </option>
              </select></SelectBox></label
            >
            <label v-if="edit.type === 'choice'"
              >{{ t("هر گزینه در یک سطر", "One option per line")
              }}<textarea required rows="4" v-model="choices" /></label
          ></template>
          <div class="term-actions"><button type="submit" class="add-action"><Glyph name="check"/>{{ t("ذخیره", "Save") }}</button></div>
        </form>
      </template>
      <template v-else>
        <div>
          <form class="tax-search" @submit.prevent="run(() => load(''))">
            <Field
              v-model="search"
              type="search"
              :label="t('نام محصول', 'Product name')"
            /><button>{{ t("جست‌وجو", "Find") }}</button>
          </form>
          <ul>
            <li v-for="g in groups" :key="g.id">
              <button
                type="button"
                class="tax-entry"
                :aria-pressed="g.id === selected?.id"
                @click="choose(g)"
              >
                {{ g.name }} · {{ g.id }}
              </button>
            </li>
          </ul>
          <p v-if="!groups.length">
            {{ t("کالایی پیدا نشد.", "No product found.") }}
          </p>
          <button v-if="cursor" class="link" @click="run(() => load(''))">
            {{ t("از ابتدا", "First page") }}
          </button>
          <button
            v-if="groups.length === 50"
            @click="run(() => load(groups.at(-1)!.id))"
          >
            {{ t("ادامه", "More") }}
          </button>
        </div>
        <form v-if="profile && selected" @submit.prevent="assign">
          <h2>{{ selected.name }}</h2>
          <label
            >{{ t("برند", "Brand")
            }}<SelectBox><select v-model="profile.brand">
              <option value="">—</option>
              <option v-for="b in brands" :key="b.id" :value="b.id">
                {{ b.name }}
              </option>
            </select></SelectBox></label
          >
          <fieldset v-if="paths.length">
            <legend>{{ t("دسته‌ها", "Categories") }}</legend>
            <Choice
              v-for="p in paths"
              :key="p.id"
              :value="p.id"
              v-model="profile.categories"
              >{{ p.name }}</Choice
            >
          </fieldset>
          <label v-if="profile.categories.length > 1"
            >{{ t("دستهٔ اصلی", "Primary category")
            }}<SelectBox><select required v-model="profile.primary">
              <option
                v-for="p in paths.filter((p) =>
                  profile.categories.includes(p.id),
                )"
                :key="p.id"
                :value="p.id"
              >
                {{ p.name }}
              </option>
            </select></SelectBox></label
          >
          <label v-for="a in attrs" :key="a.id"
            >{{ a.name }}
            <SelectBox v-if="a.type === 'choice' || a.type === 'boolean'"><select

              v-model="profile.values[a.id]"
            >
              <option value="">—</option>
              <option
                v-for="opt in a.type === 'choice'
                  ? a.options
                  : ['true', 'false']"
                :key="opt"
                :value="opt"
              >
                {{
                  a.type === "boolean"
                    ? opt === "true"
                      ? t("بله", "Yes")
                      : t("خیر", "No")
                    : opt
                }}
              </option>
            </select></SelectBox>
            <input
              v-else
              v-model="profile.values[a.id]"
              :inputmode="a.type === 'number' ? 'decimal' : 'text'"
              maxlength="300"
          /></label>
          <button>
            {{ t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants") }}
          </button>
        </form></template
      >
    </div>
  </details>
</template>
