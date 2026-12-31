<script setup>
import * as examples from "./examples.js";
import {defaults as navDefaults} from "./lab/NavGroups.options.js";

import Frame from "./Frame.vue";
import NavGroups from "./lab/NavGroups.vue";
import Choice from "./lab/Choice.vue";
import {
  TooltipRoot,
  TooltipTrigger,
  TooltipPortal,
  TooltipContent,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from "reka-ui";
import StatusPage from "./lab/StatusPage.vue";
const opened = ref([]),
  multi = ref(navDefaults.multiple),
  rail = ref(navDefaults.compact);

import { operations } from "./lab/semantics";
import hljs from "highlight.js/lib/core";
import xml from "highlight.js/lib/languages/xml";
import SelectBox from "./SelectBox.vue";
import { ref, computed, watch } from "vue";
import { normalize } from "./normalize";
import { catalog, stories } from "./stories.js";
import Glyph from "./Glyph.vue";
import TableDemo from "./TableDemo.vue";
import WorkspaceDemo from "./WorkspaceDemo.vue";
import Demo from "./Demo.vue";
const hash = ref(location.hash.slice(1)),
  query = ref(""),
  dark = ref(false),
  result = ref(""),
  rev = ref(0),
  copied = ref(""),
  codeEl = ref(),
  mobile = ref(false);
const current = computed(
  () =>
    stories.find((s) => s.id === hash.value) ||
    stories.find((s) => s.id === "button"),
);
import Insights from "./lab/Insights.vue";
import LocationDemo from "./lab/LocationDemo.vue";
import Community from "./lab/Community.vue";
import MediaDesk from "./lab/MediaDesk.vue";
import ContactDemo from "./lab/ContactDemo.vue";
import PartyDemo from "./lab/PartyDemo.vue";
import TicketChat from "./lab/TicketChat.vue";
import OtpPreview from "./lab/OtpPreview.vue";
import AuthPages from "./lab/AuthPages.vue";
const exampleData=computed(()=>{
 const id=current.value.id
 rev.value
 if(id==="ticket")return reactive({clients:examples.clients()})
 if(id==="media"||id==="manager")return reactive({files:examples.files(),folders:examples.folders()})
 return reactive({comments:examples.comments(),alerts:examples.alerts()})
})
const groups = catalog.map(([group]) => group);
const filtered = computed(() =>
  stories.filter((s) =>
    normalize(s.group + " " + s.title + " " + s.en + " " + s.id).includes(
      normalize(query.value),
    ),
  ),
);
const visibleGroups = computed(() =>
  groups
    .map((name) => {
      const entries = filtered.value.filter((s) => s.group === name);
      return { name, entries, icon: entries[0]?.icon, page: entries[0]?.page };
    })
    .filter((g) => g.entries.length),
);
function expand(name) {
  opened.value = multi.value ? [...new Set([...opened.value, name])] : [name];
  query.value = "";
  rail.value = false;
}
import {buttonDefaults} from "./Button.options.js";
import {reactive,toRefs} from "vue";
const buttonOptions=reactive({...buttonDefaults})
const {tone,variant,size,state}=toRefs(buttonOptions)
const tones = {
  primary: "اصلی",
  secondary: "ثانویه",
  accent: "تأکید",
  info: "اطلاع",
  success: "موفق",
  warning: "هشدار",
  danger: "خطر",
  neutral: "خنثی",
  default: "پیش‌فرض",
};
const code = computed(
  () =>
    current.value.code ||
    '<Button tone="' +
      tone.value +
      '" variant="' +
      variant.value +
      '" size="' +
      size.value +
      '"' +
      (state.value === "normal" ? "" : " " + state.value) +
      '>\n  <template #icon><Glyph name="shopping-bag" /></template>\n  ' +
      (state.value === "busy" ? "در حال پردازش" : "ادامه") +
      "\n</Button>\n" +
      Object.entries(operations)
        .map(
          ([key, action]) =>
            '<Button tone="' +
            action.tone +
            '" variant="' +
            (key === "save" ? "solid" : "soft") +
            '">' +
            action.label +
            "</Button>",
        )
        .join("\n"),
);
hljs.registerLanguage("xml", xml);
const highlighted = computed(
  () => hljs.highlight(code.value, { language: "xml" }).value,
);
function select(id) {
  location.hash = id;
}
function reset() {
  rev.value++;
  result.value = "";
  copied.value = "";
  Object.assign(buttonOptions,buttonDefaults);
}
window.addEventListener("hashchange", () => {
  hash.value = location.hash.slice(1);
  reset();
  window.scrollTo(0, 0);
});
watch(dark, (v) => document.body.classList.toggle("dark", v));
watch(code, () => (copied.value = ""));
async function copy() {
  try {
    await navigator.clipboard.writeText(code.value);
    copied.value = "کپی شد";
  } catch {
    window.getSelection().selectAllChildren(codeEl.value);
    copied.value = "متن انتخاب شد";
  }
}
</script>
<template>
  <Frame v-model:dark="dark" v-model:rail="rail" home="index.html"
    title="آزمایشگاه کنترل‌ها" menu="فهرست آزمایشگاه" @toggle="query = ''">
    <template #version><small class="lab-version" dir="ltr">Reka UI</small></template>
    <template #actions><a class="guide" href="system.html"><Glyph name="layers" />راهنمای طراحی</a></template>
    <template #navigation>
      <div class="mini-nav" v-if="rail">
        <TooltipRoot v-for="group in visibleGroups" :key="group.name"
          ><TooltipTrigger
            :aria-label="group.name"
            :aria-current="group.name === current.group ? 'true' : undefined"
            @click="expand(group.name)"
            ><Glyph :name="group.icon" :size="18" /></TooltipTrigger
          ><TooltipPortal
            ><TooltipContent class="nav-hint" side="left" :side-offset="9">{{
              group.name
            }}</TooltipContent></TooltipPortal
          ></TooltipRoot
        >
      </div>
      <template v-else>
        <label class="find"
          ><Glyph name="search" /><input
            type="search"
            aria-label="جست‌وجوی کنترل"
            placeholder="جست‌وجوی کنترل یا صفحه…"
            v-model="query"
        /></label>
        <Choice kind="switch" v-model="multi">باز ماندن چند گروه</Choice>
        <nav aria-label="کنترل‌ها" class="catalog-nav">
          <NavGroups
            v-model="opened"
            :multiple="multi"
            :results="query ? groups : undefined"
          >
            <p v-if="!filtered.length">موردی پیدا نشد.</p>
            <template v-for="(group, index) in visibleGroups" :key="group.name">
              <strong
                class="catalog-label"
                v-if="group.page !== visibleGroups[index - 1]?.page"
                >{{ group.page ? "صفحه‌های آماده" : "کنترل‌ها" }}</strong
              >
              <AccordionItem :value="group.name"
                ><AccordionHeader
                  ><AccordionTrigger :disabled="!!query"
                    ><Glyph :name="group.icon" :size="17" />{{ group.name
                    }}<Glyph
                      name="chevron-down"
                      :size="15" /></AccordionTrigger></AccordionHeader
                ><AccordionContent>
                  <a
                    v-for="s in group.entries"
                    :key="s.id"
                    :href="'#' + s.id"
                    @click="expand(group.name)"
                    :aria-current="s === current ? 'page' : undefined"
                    ><Glyph :name="s.icon" :size="17" />{{ s.title }}</a
                  >
                </AccordionContent></AccordionItem
              ></template
            >
          </NavGroups>
        </nav></template
      >
    </template>
      <div class="mobile">
        <SelectBox
          ><select
            aria-label="انتخاب کنترل"
            :value="current.id"
            @change="(e) => select(e.target.value)"
          >
            <option v-for="s in stories" :key="s.id" :value="s.id">
              {{ s.title }}
            </option>
          </select></SelectBox
        >
      </div>
      <div class="crumb">
        {{ current.page ? "صفحه‌های آماده" : "کنترل‌ها" }}
        <Glyph name="chevron-left" :size="14" /> {{ current.group }}
      </div>
      <div class="heading">
        <h1>{{ current.title }}</h1>
        <span dir="ltr">{{ current.en }}</span>
      </div>
      <p class="hint">{{ current.help }}</p>
      <section class="box preview">
        <div class="toolbar between">
          <strong><i></i>پیش‌نمایش زنده</strong>
          <div class="row">
            <button :aria-pressed="mobile" @click="mobile = !mobile">
              <Glyph name="panel-right" :size="17" />عرض موبایل</button
            ><button @click="reset">
              <Glyph name="rotate-ccw" :size="16" />بازنشانی
            </button>
          </div>
        </div>
        <div class="canvas">
          <div :class="['stage', { narrow: mobile }]">
            <StatusPage
              v-if="
                ['403', '404', '500', '503', 'development'].includes(current.id)
              "
              :id="current.id"
            /><Insights
              v-else-if="['chart', 'stats', 'progress'].includes(current.id)"
              :key="current.id + rev"
              :id="current.id"
            />
            <LocationDemo
              v-else-if="['location'].includes(current.id)"
              :key="current.id + rev"
            />
            <Community v-model:comments="exampleData.comments" v-model:alerts="exampleData.alerts" title="دیدگاه‌های محصول · چادر مسافرتی"
              v-else-if="['comments', 'notifications'].includes(current.id)"
              :key="current.id + rev"
              :id="current.id"
            />
            <MediaDesk preview v-model:files="exampleData.files" v-model:folders="exampleData.folders"
              v-else-if="['manager', 'media'].includes(current.id)"
              :key="current.id + rev"
              :id="current.id"
            />
            <ContactDemo v-else-if="current.id==='contacts'" :key="rev"/>
            <PartyDemo v-else-if="current.id==='party'" :key="rev"/>
            <TicketChat preview v-model:clients="exampleData.clients"
              v-else-if="['ticket'].includes(current.id)"
              :key="current.id + rev"
            />
            <OtpPreview v-else-if="current.id === 'otp'" :key="rev" />
            <AuthPages
              v-else-if="['login', 'signup'].includes(current.id)"
              :key="current.id + rev"
              :id="current.id"
            />
            <WorkspaceDemo
              v-else-if="current.id === 'sidebar'"
              :key="rev"
            /><TableDemo v-else-if="current.id === 'table'" :key="rev" /><Demo
              v-else
              :key="current.id + rev"
              :id="current.id"
              :tone="tone"
              :variant="variant"
              :size="size"
              :state="state"
              @result="result = $event"
            />
          </div>
          <output aria-live="polite">{{ result }}</output>
        </div>
        <div class="knobs" v-if="current.id === 'button'">
          <label
            >رنگ معنایی<SelectBox
              ><select v-model="tone">
                <option v-for="(label, key) in tones" :value="key" :key="key">
                  {{ label }}
                </option>
              </select></SelectBox
            ></label
          ><label
            >سبک<SelectBox
              ><select v-model="variant">
                <option value="solid">توپر</option>
                <option value="soft">ملایم</option>
                <option value="outline">خطی</option>
                <option value="ghost">بدون قاب</option>
              </select></SelectBox
            ></label
          ><label
            >اندازه<SelectBox
              ><select v-model="size">
                <option value="sm">کوچک</option>
                <option value="md">متوسط</option>
                <option value="lg">بزرگ</option>
              </select></SelectBox
            ></label
          ><label
            >وضعیت<SelectBox
              ><select v-model="state">
                <option value="normal">عادی</option>
                <option value="disabled">غیرفعال</option>
                <option value="busy">بارگذاری</option>
              </select></SelectBox
            ></label
          >
        </div>
      </section>
      <section class="box snippet">
        <div class="toolbar between">
          <strong>نمونه‌کد <small>Vue 3</small></strong
          ><button @click="copy">
            <Glyph name="clipboard-list" :size="16" />{{ copied || "کپی کد" }}
          </button>
        </div>
        <pre dir="ltr"><code ref="codeEl" v-html="highlighted"></code></pre>
      </section>
      <section class="box contract">
        <div>
          ورودی‌ها<code dir="ltr">{{ current.props }}</code>
        </div>
        <div>
          رویداد یا خروجی<code dir="ltr">{{ current.event }}</code>
        </div>
      </section>
      <p class="hint">
        برای توسعه‌دهنده و دستیار آینده · از کنترل موجود و نقش‌های معنایی
        استفاده کنید. اجرای عملیات و بررسی مجوز با ماژول میزبان است.
      </p>
  </Frame>
</template>
