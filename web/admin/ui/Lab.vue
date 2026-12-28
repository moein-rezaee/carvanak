<script setup>
import {operations} from "./lab/semantics"
import hljs from "highlight.js/lib/core"
import xml from "highlight.js/lib/languages/xml"
import SelectBox from "./SelectBox.vue"
import { ref, computed, watch } from "vue";
import {normalize} from "./normalize";
import { stories } from "./stories.js";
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
  () => stories.find((s) => s.id === hash.value) || stories[1],
);
import Insights from "./lab/Insights.vue"
import LocationDemo from "./lab/LocationDemo.vue"
import Community from "./lab/Community.vue"
import MediaDesk from "./lab/MediaDesk.vue"
import TicketChat from "./lab/TicketChat.vue"
import AuthPages from "./lab/AuthPages.vue"
const groups = [
  "جدول‌ها",
  "ورودی و عملیات",
  "نمایش و بازخورد",
  "تعامل و پیمایش", "داده و وضعیت", "موقعیت مکانی", "تعامل کاربران", "رسانه و پشتیبانی", "صفحه‌های آماده",
];
const filtered = computed(() =>
  stories.filter((s) =>
    normalize(s.title+" "+s.en+" "+s.id).includes(normalize(query.value)),
  ),
);
const tone = ref("primary"),
  variant = ref("solid"),
  size = ref("md"),
  state = ref("normal");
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
      Object.entries(operations).map(([key,action]) => '<Button tone="' + action.tone + '" variant="' + (key==="save"?"solid":"soft") + '">' + action.label + '</Button>').join("\n"),
);
hljs.registerLanguage("xml", xml)
const highlighted = computed(() => hljs.highlight(code.value, {language:"xml"}).value)
function select(id) {
  location.hash = id;
}
function reset() {
  rev.value++;
  result.value = "";
  copied.value = "";
  tone.value = "primary";
  variant.value = "solid";
  size.value = "md";
  state.value = "normal";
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
  <header>
    <div class="between">
      <div class="row">
        <a class="brand" href="index.html"
          ><svg viewBox="0 0 48 48" aria-hidden="true">
            <path
              fill="currentColor"
              d="M3 39V24Q3 10 24 2Q45 10 45 24V39Q45 44 40 44H8Q3 44 3 39Z"
            />
            <circle cx="31" cy="16" r="4" fill="var(--accent)" />
            <path
              d="M9 35L20 18L31 35M24 35L32 24L39 35"
              fill="none"
              stroke="white"
              stroke-width="3.3"
              stroke-linecap="round"
              stroke-linejoin="round"
            /></svg
          >کاروانک</a
        ><span class="divider"></span><strong>آزمایشگاه کنترل‌ها</strong><small class="lab-version" dir="ltr">Reka UI</small>
      </div>
      <div class="row">
        <a class="guide" href="system.html"
          ><Glyph name="layers" />راهنمای طراحی</a
        ><button
          class="icon outline"
          :aria-label="dark ? 'حالت روشن' : 'حالت تاریک'"
          @click="dark = !dark"
        >
          <Glyph :name="dark ? 'sun' : 'moon'" />
        </button>
      </div>
    </div>
  </header>
  <div class="layout">
    <aside>
      <label class="find"
        ><Glyph name="search" /><input
          type="search"
          aria-label="جست‌وجوی کنترل"
          placeholder="جست‌وجوی کنترل…"
          v-model="query"
      /></label>
      <nav aria-label="کنترل‌ها">
        <p v-if="!filtered.length">کنترلی پیدا نشد.</p>
        <template v-for="group in groups" :key="group"
          ><template v-if="filtered.some((s) => s.group === group)"
            ><h3>{{ group }}</h3>
            <a
              v-for="s in filtered.filter((x) => x.group === group)"
              :key="s.id"
              :href="'#' + s.id"
              :aria-current="s === current ? 'page' : undefined"
              ><Glyph :name="s.icon" :size="18" />{{ s.title
              }}<Glyph
                v-if="s === current"
                name="chevron-left"
                :size="16" /></a></template
        ></template>
      </nav>
    </aside>
    <main>
      <div class="mobile"><SelectBox><select aria-label="انتخاب کنترل" :value="current.id" @change="e=>select(e.target.value)">
        <option v-for="s in stories" :key="s.id" :value="s.id">{{s.title}}</option>
      </select></SelectBox></div>
      <div class="crumb">
        {{current.group==="صفحه‌های آماده"?"الگوها":"کنترل‌ها"}} <Glyph name="chevron-left" :size="14" /> {{ current.group }}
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
            <Insights v-if='["chart", "stats", "progress"].includes(current.id)' :key="current.id+rev" :id="current.id"/>
<LocationDemo v-else-if='["location"].includes(current.id)' :key="current.id+rev" />
<Community v-else-if='["comments", "notifications", "favorites", "ratings"].includes(current.id)' :key="current.id+rev" :id="current.id"/>
<MediaDesk v-else-if='["explorer", "manager"].includes(current.id)' :key="current.id+rev" :id="current.id"/>
<TicketChat v-else-if='["ticket"].includes(current.id)' :key="current.id+rev" />
<AuthPages v-else-if='["login", "signup", "otp"].includes(current.id)' :key="current.id+rev" :id="current.id"/>
<WorkspaceDemo v-else-if="current.id==='sidebar'" :key="rev"/><TableDemo v-else-if="current.id === 'table'" :key="rev" /><Demo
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
            >رنگ معنایی<SelectBox><select v-model="tone">
              <option v-for="(label, key) in tones" :value="key" :key="key">
                {{ label }}
              </option>
            </select></SelectBox></label
          ><label
            >سبک<SelectBox><select v-model="variant">
              <option value="solid">توپر</option>
              <option value="soft">ملایم</option>
              <option value="outline">خطی</option>
              <option value="ghost">بدون قاب</option>
            </select></SelectBox></label
          ><label
            >اندازه<SelectBox><select v-model="size">
              <option value="sm">کوچک</option>
              <option value="md">متوسط</option>
              <option value="lg">بزرگ</option>
            </select></SelectBox></label
          ><label
            >وضعیت<SelectBox><select v-model="state">
              <option value="normal">عادی</option>
              <option value="disabled">غیرفعال</option>
              <option value="busy">بارگذاری</option>
            </select></SelectBox></label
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
    </main>
  </div>
</template>
