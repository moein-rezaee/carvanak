function ft(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const ao = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses"]
];
function io(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((h) => h.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function r() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  const u = () => {
    var y, g;
    const h = ft(t.value);
    for (const w of a) w.hidden = !ft(w.textContent + " " + w.hash + (w.hash === "#support" ? " تیکت" : "") + " " + (((g = (y = w.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : g.textContent) || "")).includes(h);
    for (const w of i)
      w.hidden = !w.querySelector("a:not([hidden])"), w.open = h ? !w.hidden : !!o[w.dataset.group] || !!w.querySelector("[aria-current]");
    c.textContent = a.some((w) => !w.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [h, y, g] of [...ao, ["سایر", "Other", ""]]) {
    const w = [...s].filter((j) => !g || g.split(" ").includes(j.hash.slice(1)));
    if (!w.length) continue;
    const I = document.createElement("details"), P = document.createElement("summary");
    I.dataset.group = y, P.textContent = l(h, y), I.append(P, ...w);
    for (const j of w) s.delete(j);
    I.open = o[y] ?? i.length === 0, o[y] = I.open, P.addEventListener("click", () => {
      ft(t.value) || (o[y] = !I.open, r());
    }), i.push(I), e.append(I);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const p = () => {
    t.value = "", u();
  };
  t.addEventListener("input", u), t.addEventListener("keydown", (h) => {
    var y;
    h.isComposing || (h.key === "Escape" && p(), h.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const h of a) h.addEventListener("click", p);
  return function(y) {
    for (const g of a)
      if (g.hash === y) {
        g.setAttribute("aria-current", "page");
        const w = g.closest("details");
        w && (w.open = !0), e.clientHeight && (e.scrollTop += g.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else g.removeAttribute("aria-current");
  };
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ba(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ve = {}, rl = [], Ct = () => {
}, Li = () => !1, Sn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ka = (e) => e.startsWith("onUpdate:"), Je = Object.assign, wa = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, so = Object.prototype.hasOwnProperty, Te = (e, t) => so.call(e, t), me = Array.isArray, ul = (e) => Bl(e) === "[object Map]", kl = (e) => Bl(e) === "[object Set]", Ja = (e) => Bl(e) === "[object Date]", be = (e) => typeof e == "function", Le = (e) => typeof e == "string", pt = (e) => typeof e == "symbol", Ee = (e) => e !== null && typeof e == "object", Fi = (e) => (Ee(e) || be(e)) && be(e.then) && be(e.catch), Bi = Object.prototype.toString, Bl = (e) => Bi.call(e), oo = (e) => Bl(e).slice(8, -1), zi = (e) => Bl(e) === "[object Object]", Ca = (e) => Le(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Tl = /* @__PURE__ */ ba(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), $n = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, ro = /-\w/g, dt = $n(
  (e) => e.replace(ro, (t) => t.slice(1).toUpperCase())
), uo = /\B([A-Z])/g, Rt = $n(
  (e) => e.replace(uo, "-$1").toLowerCase()
), xn = $n((e) => e.charAt(0).toUpperCase() + e.slice(1)), Dn = $n(
  (e) => e ? `on${xn(e)}` : ""
), it = (e, t) => !Object.is(e, t), en = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Hi = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, sn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ga;
const Vn = () => Ga || (Ga = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Qt(e) {
  if (me(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Le(n) ? mo(n) : Qt(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Le(e) || Ee(e))
    return e;
}
const co = /;(?![^(]*\))/g, fo = /:([^]+)/, vo = /\/\*[^]*?\*\//g;
function mo(e) {
  const t = {};
  return e.replace(vo, "").split(co).forEach((l) => {
    if (l) {
      const n = l.split(fo);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Qe(e) {
  let t = "";
  if (Le(e))
    t = e;
  else if (me(e))
    for (let l = 0; l < e.length; l++) {
      const n = Qe(e[l]);
      n && (t += n + " ");
    }
  else if (Ee(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const ho = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", po = /* @__PURE__ */ ba(ho);
function Ki(e) {
  return !!e || e === "";
}
function go(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = tl(e[n], t[n]);
  return l;
}
function tl(e, t) {
  if (e === t) return !0;
  let l = Ja(e), n = Ja(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = pt(e), n = pt(t), l || n)
    return e === t;
  if (l = me(e), n = me(t), l || n)
    return l && n ? go(e, t) : !1;
  if (l = Ee(e), n = Ee(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), r = t.hasOwnProperty(s);
      if (o && !r || !o && r || !tl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Sa(e, t) {
  return e.findIndex((l) => tl(l, t));
}
const Wi = (e) => !!(e && e.__v_isRef === !0), m = (e) => Le(e) ? e : e == null ? "" : me(e) || Ee(e) && (e.toString === Bi || !be(e.toString)) ? Wi(e) ? m(e.value) : JSON.stringify(e, Ji, 2) : String(e), Ji = (e, t) => Wi(t) ? Ji(e, t.value) : ul(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[qn(n, i) + " =>"] = a, l),
    {}
  )
} : kl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => qn(l))
} : pt(t) ? qn(t) : Ee(t) && !me(t) && !zi(t) ? String(t) : t, qn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    pt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let nt;
class yo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = nt, !t && nt && (this.index = (nt.scopes || (nt.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, l;
      if (this.scopes)
        for (t = 0, l = this.scopes.length; t < l; t++)
          this.scopes[t].pause();
      for (t = 0, l = this.effects.length; t < l; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, l;
      if (this.scopes)
        for (t = 0, l = this.scopes.length; t < l; t++)
          this.scopes[t].resume();
      for (t = 0, l = this.effects.length; t < l; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const l = nt;
      try {
        return nt = this, t();
      } finally {
        nt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = nt, nt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (nt = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let l, n;
      for (l = 0, n = this.effects.length; l < n; l++)
        this.effects[l].stop();
      for (this.effects.length = 0, l = 0, n = this.cleanups.length; l < n; l++)
        this.cleanups[l]();
      if (this.cleanups.length = 0, this.scopes) {
        for (l = 0, n = this.scopes.length; l < n; l++)
          this.scopes[l].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const a = this.parent.scopes.pop();
        a && a !== this && (this.parent.scopes[this.index] = a, a.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function bo() {
  return nt;
}
let Re;
const Ln = /* @__PURE__ */ new WeakSet();
class Gi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, nt && nt.active && nt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ln.has(this) && (Ln.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || _i(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Xa(this), Yi(this);
    const t = Re, l = ht;
    Re = this, ht = !0;
    try {
      return this.fn();
    } finally {
      Zi(this), Re = t, ht = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Va(t);
      this.deps = this.depsTail = void 0, Xa(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ln.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Zn(this) && this.run();
  }
  get dirty() {
    return Zn(this);
  }
}
let Xi = 0, Ol, Il;
function _i(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Il, Il = e;
    return;
  }
  e.next = Ol, Ol = e;
}
function $a() {
  Xi++;
}
function xa() {
  if (--Xi > 0)
    return;
  if (Il) {
    let t = Il;
    for (Il = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Ol; ) {
    let t = Ol;
    for (Ol = void 0; t; ) {
      const l = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = l;
    }
  }
  if (e) throw e;
}
function Yi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Zi(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Va(n), ko(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function Zn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Qi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Qi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === jl) || (e.globalVersion = jl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Zn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Re, n = ht;
  Re = e, ht = !0;
  try {
    Yi(e);
    const a = e.fn(e._value);
    (t.version === 0 || it(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Re = l, ht = n, Zi(e), e.flags &= -3;
  }
}
function Va(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Va(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function ko(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let ht = !0;
const es = [];
function At() {
  es.push(ht), ht = !1;
}
function Ut() {
  const e = es.pop();
  ht = e === void 0 ? !0 : e;
}
function Xa(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = Re;
    Re = void 0;
    try {
      t();
    } finally {
      Re = l;
    }
  }
}
let jl = 0;
class wo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Pn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Re || !ht || Re === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Re)
      l = this.activeLink = new wo(Re, this), Re.deps ? (l.prevDep = Re.depsTail, Re.depsTail.nextDep = l, Re.depsTail = l) : Re.deps = Re.depsTail = l, ts(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = Re.depsTail, l.nextDep = void 0, Re.depsTail.nextDep = l, Re.depsTail = l, Re.deps === l && (Re.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, jl++, this.notify(t);
  }
  notify(t) {
    $a();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      xa();
    }
  }
}
function ts(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ts(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Qn = /* @__PURE__ */ new WeakMap(), el = Symbol(
  ""
), ea = Symbol(
  ""
), Nl = Symbol(
  ""
);
function Ge(e, t, l) {
  if (ht && Re) {
    let n = Qn.get(e);
    n || Qn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new Pn()), a.map = n, a.key = l), a.track();
  }
}
function Ot(e, t, l, n, a, i) {
  const s = Qn.get(e);
  if (!s) {
    jl++;
    return;
  }
  const o = (r) => {
    r && r.trigger();
  };
  if ($a(), t === "clear")
    s.forEach(o);
  else {
    const r = me(e), u = r && Ca(l);
    if (r && l === "length") {
      const c = Number(n);
      s.forEach((p, h) => {
        (h === "length" || h === Nl || !pt(h) && h >= c) && o(p);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Nl)), t) {
        case "add":
          r ? u && o(s.get("length")) : (o(s.get(el)), ul(e) && o(s.get(ea)));
          break;
        case "delete":
          r || (o(s.get(el)), ul(e) && o(s.get(ea)));
          break;
        case "set":
          ul(e) && o(s.get(el));
          break;
      }
  }
  xa();
}
function al(e) {
  const t = Pe(e);
  return t === e ? t : (Ge(t, "iterate", Nl), vt(e) ? t : t.map(Ke));
}
function Tn(e) {
  return Ge(e = Pe(e), "iterate", Nl), e;
}
const Co = {
  __proto__: null,
  [Symbol.iterator]() {
    return Fn(this, Symbol.iterator, Ke);
  },
  concat(...e) {
    return al(this).concat(
      ...e.map((t) => me(t) ? al(t) : t)
    );
  },
  entries() {
    return Fn(this, "entries", (e) => (e[1] = Ke(e[1]), e));
  },
  every(e, t) {
    return Vt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Vt(this, "filter", e, t, (l) => l.map(Ke), arguments);
  },
  find(e, t) {
    return Vt(this, "find", e, t, Ke, arguments);
  },
  findIndex(e, t) {
    return Vt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Vt(this, "findLast", e, t, Ke, arguments);
  },
  findLastIndex(e, t) {
    return Vt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Vt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Bn(this, "includes", e);
  },
  indexOf(...e) {
    return Bn(this, "indexOf", e);
  },
  join(e) {
    return al(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Bn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Vt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Sl(this, "pop");
  },
  push(...e) {
    return Sl(this, "push", e);
  },
  reduce(e, ...t) {
    return _a(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return _a(this, "reduceRight", e, t);
  },
  shift() {
    return Sl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Vt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Sl(this, "splice", e);
  },
  toReversed() {
    return al(this).toReversed();
  },
  toSorted(e) {
    return al(this).toSorted(e);
  },
  toSpliced(...e) {
    return al(this).toSpliced(...e);
  },
  unshift(...e) {
    return Sl(this, "unshift", e);
  },
  values() {
    return Fn(this, "values", Ke);
  }
};
function Fn(e, t, l) {
  const n = Tn(e), a = n[t]();
  return n !== e && !vt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const So = Array.prototype;
function Vt(e, t, l, n, a, i) {
  const s = Tn(e), o = s !== e && !vt(e), r = s[t];
  if (r !== So[t]) {
    const p = r.apply(e, i);
    return o ? Ke(p) : p;
  }
  let u = l;
  s !== e && (o ? u = function(p, h) {
    return l.call(this, Ke(p), h, e);
  } : l.length > 2 && (u = function(p, h) {
    return l.call(this, p, h, e);
  }));
  const c = r.call(s, u, n);
  return o && a ? a(c) : c;
}
function _a(e, t, l, n) {
  const a = Tn(e);
  let i = l;
  return a !== e && (vt(e) ? l.length > 3 && (i = function(s, o, r) {
    return l.call(this, s, o, r, e);
  }) : i = function(s, o, r) {
    return l.call(this, s, Ke(o), r, e);
  }), a[t](i, ...n);
}
function Bn(e, t, l) {
  const n = Pe(e);
  Ge(n, "iterate", Nl);
  const a = n[t](...l);
  return (a === -1 || a === !1) && Ia(l[0]) ? (l[0] = Pe(l[0]), n[t](...l)) : a;
}
function Sl(e, t, l = []) {
  At(), $a();
  const n = Pe(e)[t].apply(e, l);
  return xa(), Ut(), n;
}
const $o = /* @__PURE__ */ ba("__proto__,__v_isRef,__isVue"), ls = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(pt)
);
function xo(e) {
  pt(e) || (e = String(e));
  const t = Pe(this);
  return Ge(t, "has", e), t.hasOwnProperty(e);
}
class ns {
  constructor(t = !1, l = !1) {
    this._isReadonly = t, this._isShallow = l;
  }
  get(t, l, n) {
    if (l === "__v_skip") return t.__v_skip;
    const a = this._isReadonly, i = this._isShallow;
    if (l === "__v_isReactive")
      return !a;
    if (l === "__v_isReadonly")
      return a;
    if (l === "__v_isShallow")
      return i;
    if (l === "__v_raw")
      return n === (a ? i ? Ro : os : i ? ss : is).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = me(t);
    if (!a) {
      let r;
      if (s && (r = Co[l]))
        return r;
      if (l === "hasOwnProperty")
        return xo;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      _e(t) ? t : n
    );
    if ((pt(l) ? ls.has(l) : $o(l)) || (a || Ge(t, "get", l), i))
      return o;
    if (_e(o)) {
      const r = s && Ca(l) ? o : o.value;
      return a && Ee(r) ? la(r) : r;
    }
    return Ee(o) ? a ? la(o) : Ta(o) : o;
  }
}
class as extends ns {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const r = Bt(i);
      if (!vt(n) && !Bt(n) && (i = Pe(i), n = Pe(n)), !me(t) && _e(i) && !_e(n))
        return r || (i.value = n), !0;
    }
    const s = me(t) && Ca(l) ? Number(l) < t.length : Te(t, l), o = Reflect.set(
      t,
      l,
      n,
      _e(t) ? t : a
    );
    return t === Pe(a) && (s ? it(n, i) && Ot(t, "set", l, n) : Ot(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Te(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Ot(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!pt(l) || !ls.has(l)) && Ge(t, "has", l), n;
  }
  ownKeys(t) {
    return Ge(
      t,
      "iterate",
      me(t) ? "length" : el
    ), Reflect.ownKeys(t);
  }
}
class Vo extends ns {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, l) {
    return !0;
  }
  deleteProperty(t, l) {
    return !0;
  }
}
const Po = /* @__PURE__ */ new as(), To = /* @__PURE__ */ new Vo(), Oo = /* @__PURE__ */ new as(!0);
const ta = (e) => e, Jl = (e) => Reflect.getPrototypeOf(e);
function Io(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Pe(a), s = ul(i), o = e === "entries" || e === Symbol.iterator && s, r = e === "keys" && s, u = a[e](...n), c = l ? ta : t ? on : Ke;
    return !t && Ge(
      i,
      "iterate",
      r ? ea : el
    ), {
      // iterator protocol
      next() {
        const { value: p, done: h } = u.next();
        return h ? { value: p, done: h } : {
          value: o ? [c(p[0]), c(p[1])] : c(p),
          done: h
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Gl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Eo(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Pe(i), o = Pe(a);
      e || (it(a, o) && Ge(s, "get", a), Ge(s, "get", o));
      const { has: r } = Jl(s), u = t ? ta : e ? on : Ke;
      if (r.call(s, a))
        return u(i.get(a));
      if (r.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && Ge(Pe(a), "iterate", el), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Pe(i), o = Pe(a);
      return e || (it(a, o) && Ge(s, "has", a), Ge(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, r = Pe(o), u = t ? ta : e ? on : Ke;
      return !e && Ge(r, "iterate", el), o.forEach((c, p) => a.call(i, u(c), u(p), s));
    }
  };
  return Je(
    l,
    e ? {
      add: Gl("add"),
      set: Gl("set"),
      delete: Gl("delete"),
      clear: Gl("clear")
    } : {
      add(a) {
        !t && !vt(a) && !Bt(a) && (a = Pe(a));
        const i = Pe(this);
        return Jl(i).has.call(i, a) || (i.add(a), Ot(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !vt(i) && !Bt(i) && (i = Pe(i));
        const s = Pe(this), { has: o, get: r } = Jl(s);
        let u = o.call(s, a);
        u || (a = Pe(a), u = o.call(s, a));
        const c = r.call(s, a);
        return s.set(a, i), u ? it(i, c) && Ot(s, "set", a, i) : Ot(s, "add", a, i), this;
      },
      delete(a) {
        const i = Pe(this), { has: s, get: o } = Jl(i);
        let r = s.call(i, a);
        r || (a = Pe(a), r = s.call(i, a)), o && o.call(i, a);
        const u = i.delete(a);
        return r && Ot(i, "delete", a, void 0), u;
      },
      clear() {
        const a = Pe(this), i = a.size !== 0, s = a.clear();
        return i && Ot(
          a,
          "clear",
          void 0,
          void 0
        ), s;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((a) => {
    l[a] = Io(a, e, t);
  }), l;
}
function Pa(e, t) {
  const l = Eo(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Te(l, a) && a in n ? l : n,
    a,
    i
  );
}
const Ao = {
  get: /* @__PURE__ */ Pa(!1, !1)
}, Uo = {
  get: /* @__PURE__ */ Pa(!1, !0)
}, Mo = {
  get: /* @__PURE__ */ Pa(!0, !1)
};
const is = /* @__PURE__ */ new WeakMap(), ss = /* @__PURE__ */ new WeakMap(), os = /* @__PURE__ */ new WeakMap(), Ro = /* @__PURE__ */ new WeakMap();
function jo(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function No(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : jo(oo(e));
}
function Ta(e) {
  return Bt(e) ? e : Oa(
    e,
    !1,
    Po,
    Ao,
    is
  );
}
function Do(e) {
  return Oa(
    e,
    !1,
    Oo,
    Uo,
    ss
  );
}
function la(e) {
  return Oa(
    e,
    !0,
    To,
    Mo,
    os
  );
}
function Oa(e, t, l, n, a) {
  if (!Ee(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = No(e);
  if (i === 0)
    return e;
  const s = a.get(e);
  if (s)
    return s;
  const o = new Proxy(
    e,
    i === 2 ? n : l
  );
  return a.set(e, o), o;
}
function dl(e) {
  return Bt(e) ? dl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Bt(e) {
  return !!(e && e.__v_isReadonly);
}
function vt(e) {
  return !!(e && e.__v_isShallow);
}
function Ia(e) {
  return e ? !!e.__v_raw : !1;
}
function Pe(e) {
  const t = e && e.__v_raw;
  return t ? Pe(t) : e;
}
function qo(e) {
  return !Te(e, "__v_skip") && Object.isExtensible(e) && Hi(e, "__v_skip", !0), e;
}
const Ke = (e) => Ee(e) ? Ta(e) : e, on = (e) => Ee(e) ? la(e) : e;
function _e(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function U(e) {
  return rs(e, !1);
}
function Vl(e) {
  return rs(e, !0);
}
function rs(e, t) {
  return _e(e) ? e : new Lo(e, t);
}
class Lo {
  constructor(t, l) {
    this.dep = new Pn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Pe(t), this._value = l ? t : Ke(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || vt(t) || Bt(t);
    t = n ? t : Pe(t), it(t, l) && (this._rawValue = t, this._value = n ? t : Ke(t), this.dep.trigger());
  }
}
function te(e) {
  return _e(e) ? e.value : e;
}
const Fo = {
  get: (e, t, l) => t === "__v_raw" ? e : te(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return _e(a) && !_e(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function us(e) {
  return dl(e) ? e : new Proxy(e, Fo);
}
class Bo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new Pn(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function zo(e) {
  return new Bo(e);
}
class Ho {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Pn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = jl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Re !== this)
      return _i(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Qi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ko(e, t, l = !1) {
  let n, a;
  return be(e) ? n = e : (n = e.get, a = e.set), new Ho(n, a, l);
}
const Xl = {}, rn = /* @__PURE__ */ new WeakMap();
let Xt;
function Wo(e, t = !1, l = Xt) {
  if (l) {
    let n = rn.get(l);
    n || rn.set(l, n = []), n.push(e);
  }
}
function Jo(e, t, l = Ve) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: r } = l, u = (T) => a ? T : vt(T) || a === !1 || a === 0 ? It(T, 1) : It(T);
  let c, p, h, y, g = !1, w = !1;
  if (_e(e) ? (p = () => e.value, g = vt(e)) : dl(e) ? (p = () => u(e), g = !0) : me(e) ? (w = !0, g = e.some((T) => dl(T) || vt(T)), p = () => e.map((T) => {
    if (_e(T))
      return T.value;
    if (dl(T))
      return u(T);
    if (be(T))
      return r ? r(T, 2) : T();
  })) : be(e) ? t ? p = r ? () => r(e, 2) : e : p = () => {
    if (h) {
      At();
      try {
        h();
      } finally {
        Ut();
      }
    }
    const T = Xt;
    Xt = c;
    try {
      return r ? r(e, 3, [y]) : e(y);
    } finally {
      Xt = T;
    }
  } : p = Ct, t && a) {
    const T = p, J = a === !0 ? 1 / 0 : a;
    p = () => It(T(), J);
  }
  const I = bo(), P = () => {
    c.stop(), I && I.active && wa(I.effects, c);
  };
  if (i && t) {
    const T = t;
    t = (...J) => {
      T(...J), P();
    };
  }
  let j = w ? new Array(e.length).fill(Xl) : Xl;
  const D = (T) => {
    if (!(!(c.flags & 1) || !c.dirty && !T))
      if (t) {
        const J = c.run();
        if (a || g || (w ? J.some((F, _) => it(F, j[_])) : it(J, j))) {
          h && h();
          const F = Xt;
          Xt = c;
          try {
            const _ = [
              J,
              // pass undefined as the old value when it's changed for the first time
              j === Xl ? void 0 : w && j[0] === Xl ? [] : j,
              y
            ];
            j = J, r ? r(t, 3, _) : (
              // @ts-expect-error
              t(..._)
            );
          } finally {
            Xt = F;
          }
        }
      } else
        c.run();
  };
  return o && o(D), c = new Gi(p), c.scheduler = s ? () => s(D, !1) : D, y = (T) => Wo(T, !1, c), h = c.onStop = () => {
    const T = rn.get(c);
    if (T) {
      if (r)
        r(T, 4);
      else
        for (const J of T) J();
      rn.delete(c);
    }
  }, t ? n ? D(!0) : j = c.run() : s ? s(D.bind(null, !0), !0) : c.run(), P.pause = c.pause.bind(c), P.resume = c.resume.bind(c), P.stop = P, P;
}
function It(e, t = 1 / 0, l) {
  if (t <= 0 || !Ee(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, _e(e))
    It(e.value, t, l);
  else if (me(e))
    for (let n = 0; n < e.length; n++)
      It(e[n], t, l);
  else if (kl(e) || ul(e))
    e.forEach((n) => {
      It(n, t, l);
    });
  else if (zi(e)) {
    for (const n in e)
      It(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && It(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function zl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    On(a, t, l);
  }
}
function St(e, t, l, n) {
  if (be(e)) {
    const a = zl(e, t, l, n);
    return a && Fi(a) && a.catch((i) => {
      On(i, t, l);
    }), a;
  }
  if (me(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(St(e[i], t, l, n));
    return a;
  }
}
function On(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ve;
  if (t) {
    let o = t.parent;
    const r = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let p = 0; p < c.length; p++)
          if (c[p](e, r, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      At(), zl(i, null, 10, [
        e,
        r,
        u
      ]), Ut();
      return;
    }
  }
  Go(e, l, a, n, s);
}
function Go(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const et = [];
let bt = -1;
const cl = [];
let Dt = null, sl = 0;
const ds = /* @__PURE__ */ Promise.resolve();
let un = null;
function In(e) {
  const t = un || ds;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Xo(e) {
  let t = bt + 1, l = et.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = et[n], i = Dl(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function Ea(e) {
  if (!(e.flags & 1)) {
    const t = Dl(e), l = et[et.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Dl(l) ? et.push(e) : et.splice(Xo(t), 0, e), e.flags |= 1, cs();
  }
}
function cs() {
  un || (un = ds.then(vs));
}
function _o(e) {
  me(e) ? cl.push(...e) : Dt && e.id === -1 ? Dt.splice(sl + 1, 0, e) : e.flags & 1 || (cl.push(e), e.flags |= 1), cs();
}
function Ya(e, t, l = bt + 1) {
  for (; l < et.length; l++) {
    const n = et[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      et.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function fs(e) {
  if (cl.length) {
    const t = [...new Set(cl)].sort(
      (l, n) => Dl(l) - Dl(n)
    );
    if (cl.length = 0, Dt) {
      Dt.push(...t);
      return;
    }
    for (Dt = t, sl = 0; sl < Dt.length; sl++) {
      const l = Dt[sl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Dt = null, sl = 0;
  }
}
const Dl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function vs(e) {
  try {
    for (bt = 0; bt < et.length; bt++) {
      const t = et[bt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), zl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; bt < et.length; bt++) {
      const t = et[bt];
      t && (t.flags &= -2);
    }
    bt = -1, et.length = 0, fs(), un = null, (et.length || cl.length) && vs();
  }
}
let We = null, ms = null;
function dn(e) {
  const t = We;
  return We = e, ms = e && e.type.__scopeId || null, t;
}
function ue(e, t = We, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && mn(-1);
    const i = dn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      dn(i), n._d && mn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ve(e, t) {
  if (We === null)
    return e;
  const l = Mn(We), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, r = Ve] = t[a];
    i && (be(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && It(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: r
    }));
  }
  return e;
}
function Jt(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let r = o.dir[n];
    r && (At(), St(r, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Ut());
  }
}
const hs = Symbol("_vte"), Yo = (e) => e.__isTeleport, El = (e) => e && (e.disabled || e.disabled === ""), Za = (e) => e && (e.defer || e.defer === ""), Qa = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ei = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, na = (e, t) => {
  const l = e && e.to;
  return Le(l) ? t ? t(l) : null : l;
}, ps = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, r, u) {
    const {
      mc: c,
      pc: p,
      pbc: h,
      o: { insert: y, querySelector: g, createText: w, createComment: I }
    } = u, P = El(t.props);
    let { shapeFlag: j, children: D, dynamicChildren: T } = t;
    if (e == null) {
      const J = t.el = w(""), F = t.anchor = w("");
      y(J, l, n), y(F, l, n);
      const _ = (fe, ye) => {
        j & 16 && c(
          D,
          fe,
          ye,
          a,
          i,
          s,
          o,
          r
        );
      }, de = () => {
        const fe = t.target = na(t.props, g), ye = gs(fe, t, w, y);
        fe && (s !== "svg" && Qa(fe) ? s = "svg" : s !== "mathml" && ei(fe) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(fe), P || (_(fe, ye), tn(t, !1)));
      };
      P && (_(l, F), tn(t, !0)), Za(t.props) ? (t.el.__isMounted = !1, Ze(() => {
        de(), delete t.el.__isMounted;
      }, i)) : de();
    } else {
      if (Za(t.props) && e.el.__isMounted === !1) {
        Ze(() => {
          ps.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            r,
            u
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const J = t.anchor = e.anchor, F = t.target = e.target, _ = t.targetAnchor = e.targetAnchor, de = El(e.props), fe = de ? l : F, ye = de ? J : _;
      if (s === "svg" || Qa(F) ? s = "svg" : (s === "mathml" || ei(F)) && (s = "mathml"), T ? (h(
        e.dynamicChildren,
        T,
        fe,
        a,
        i,
        s,
        o
      ), ja(e, t, !0)) : r || p(
        e,
        t,
        fe,
        ye,
        a,
        i,
        s,
        o,
        !1
      ), P)
        de ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : _l(
          t,
          l,
          J,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const Ce = t.target = na(
          t.props,
          g
        );
        Ce && _l(
          t,
          Ce,
          null,
          u,
          0
        );
      } else de && _l(
        t,
        F,
        _,
        u,
        1
      );
      tn(t, P);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: r,
      targetStart: u,
      targetAnchor: c,
      target: p,
      props: h
    } = e;
    if (p && (a(u), a(c)), i && a(r), s & 16) {
      const y = i || !El(h);
      for (let g = 0; g < o.length; g++) {
        const w = o[g];
        n(
          w,
          t,
          l,
          y,
          !!w.dynamicChildren
        );
      }
    }
  },
  move: _l,
  hydrate: Zo
};
function _l(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: r, children: u, props: c } = e, p = i === 2;
  if (p && n(s, t, l), (!p || El(c)) && r & 16)
    for (let h = 0; h < u.length; h++)
      a(
        u[h],
        t,
        l,
        2
      );
  p && n(o, t, l);
}
function Zo(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: r, insert: u, createText: c }
}, p) {
  function h(w, I, P, j) {
    I.anchor = p(
      s(w),
      I,
      o(w),
      l,
      n,
      a,
      i
    ), I.targetStart = P, I.targetAnchor = j;
  }
  const y = t.target = na(
    t.props,
    r
  ), g = El(t.props);
  if (y) {
    const w = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (g)
        h(
          e,
          t,
          w,
          w && s(w)
        );
      else {
        t.anchor = s(e);
        let I = w;
        for (; I; ) {
          if (I && I.nodeType === 8) {
            if (I.data === "teleport start anchor")
              t.targetStart = I;
            else if (I.data === "teleport anchor") {
              t.targetAnchor = I, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          I = s(I);
        }
        t.targetAnchor || gs(y, t, c, u), p(
          w && s(w),
          t,
          y,
          l,
          n,
          a,
          i
        );
      }
    tn(t, g);
  } else g && t.shapeFlag & 16 && h(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Qo = ps;
function tn(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function gs(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[hs] = i, e && (n(a, e), n(i, e)), i;
}
const er = Symbol("_leaveCb");
function Aa(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Aa(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Kt(e, t) {
  return be(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Je({ name: e.name }, t, { setup: e })
  ) : e;
}
function Hl() {
  const e = qa();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ys(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const cn = /* @__PURE__ */ new WeakMap();
function Al(e, t, l, n, a = !1) {
  if (me(e)) {
    e.forEach(
      (g, w) => Al(
        g,
        t && (me(t) ? t[w] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (fl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Al(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Mn(n.component) : n.el, s = a ? null : i, { i: o, r } = e, u = t && t.r, c = o.refs === Ve ? o.refs = {} : o.refs, p = o.setupState, h = Pe(p), y = p === Ve ? Li : (g) => Te(h, g);
  if (u != null && u !== r) {
    if (ti(t), Le(u))
      c[u] = null, y(u) && (p[u] = null);
    else if (_e(u)) {
      u.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (be(r))
    zl(r, o, 12, [s, c]);
  else {
    const g = Le(r), w = _e(r);
    if (g || w) {
      const I = () => {
        if (e.f) {
          const P = g ? y(r) ? p[r] : c[r] : r.value;
          if (a)
            me(P) && wa(P, i);
          else if (me(P))
            P.includes(i) || P.push(i);
          else if (g)
            c[r] = [i], y(r) && (p[r] = c[r]);
          else {
            const j = [i];
            r.value = j, e.k && (c[e.k] = j);
          }
        } else g ? (c[r] = s, y(r) && (p[r] = s)) : w && (r.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const P = () => {
          I(), cn.delete(e);
        };
        P.id = -1, cn.set(e, P), Ze(P, l);
      } else
        ti(e), I();
    }
  }
}
function ti(e) {
  const t = cn.get(e);
  t && (t.flags |= 8, cn.delete(e));
}
Vn().requestIdleCallback;
Vn().cancelIdleCallback;
const fl = (e) => !!e.type.__asyncLoader, bs = (e) => e.type.__isKeepAlive;
function tr(e, t) {
  ks(e, "a", t);
}
function lr(e, t) {
  ks(e, "da", t);
}
function ks(e, t, l = Xe) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (En(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      bs(a.parent.vnode) && nr(n, t, l, a), a = a.parent;
  }
}
function nr(e, t, l, n) {
  const a = En(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  wl(() => {
    wa(n[t], a);
  }, l);
}
function En(e, t, l = Xe, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      At();
      const o = Kl(l), r = St(t, l, e, s);
      return o(), Ut(), r;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const jt = (e) => (t, l = Xe) => {
  (!Fl || e === "sp") && En(e, (...n) => t(...n), l);
}, ar = jt("bm"), Nt = jt("m"), ir = jt(
  "bu"
), sr = jt("u"), Ua = jt(
  "bum"
), wl = jt("um"), or = jt(
  "sp"
), rr = jt("rtg"), ur = jt("rtc");
function dr(e, t = Xe) {
  En("ec", e, t);
}
const ws = "components";
function Cs(e, t) {
  return xs(ws, e, !0, t) || e;
}
const Ss = Symbol.for("v-ndc");
function $s(e) {
  return Le(e) ? xs(ws, e, !1) || e : e || Ss;
}
function xs(e, t, l = !0, n = !1) {
  const a = We || Xe;
  if (a) {
    const i = a.type;
    {
      const o = Yr(
        i,
        !1
      );
      if (o && (o === t || o === dt(t) || o === xn(dt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      li(a[e] || i[e], t) || // global registration
      li(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function li(e, t) {
  return e && (e[t] || e[dt(t)] || e[xn(dt(t))]);
}
function oe(e, t, l, n) {
  let a;
  const i = l, s = me(e);
  if (s || Le(e)) {
    const o = s && dl(e);
    let r = !1, u = !1;
    o && (r = !vt(e), u = Bt(e), e = Tn(e)), a = new Array(e.length);
    for (let c = 0, p = e.length; c < p; c++)
      a[c] = t(
        r ? u ? on(Ke(e[c])) : Ke(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (Ee(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, r) => t(o, r, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let r = 0, u = o.length; r < u; r++) {
        const c = o[r];
        a[r] = t(e[c], c, r, i);
      }
    }
  else
    a = [];
  return a;
}
function at(e, t, l = {}, n, a) {
  if (We.ce || We.parent && fl(We.parent) && We.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), d(), pe(
      z,
      null,
      [Q("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), d();
  const s = i && Vs(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, r = pe(
    z,
    {
      key: (o && !pt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return r.scopeId && (r.slotScopeIds = [r.scopeId + "-s"]), i && i._c && (i._d = !0), r;
}
function Vs(e) {
  return e.some((t) => Ll(t) ? !(t.type === Mt || t.type === z && !Vs(t.children)) : !0) ? e : null;
}
const aa = (e) => e ? Ks(e) ? Mn(e) : aa(e.parent) : null, Ul = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Je(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => aa(e.parent),
    $root: (e) => aa(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ts(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ea(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = In.bind(e.proxy)),
    $watch: (e) => Ur.bind(e)
  })
), zn = (e, t) => e !== Ve && !e.__isScriptSetup && Te(e, t), cr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: r } = e;
    let u;
    if (t[0] !== "$") {
      const y = s[t];
      if (y !== void 0)
        switch (y) {
          case 1:
            return n[t];
          case 2:
            return a[t];
          case 4:
            return l[t];
          case 3:
            return i[t];
        }
      else {
        if (zn(n, t))
          return s[t] = 1, n[t];
        if (a !== Ve && Te(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Te(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ve && Te(l, t))
          return s[t] = 4, l[t];
        ia && (s[t] = 0);
      }
    }
    const c = Ul[t];
    let p, h;
    if (c)
      return t === "$attrs" && Ge(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (l !== Ve && Te(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      h = r.config.globalProperties, Te(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return zn(a, t) ? (a[t] = l, !0) : n !== Ve && Te(n, t) ? (n[t] = l, !0) : Te(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let r, u;
    return !!(l[o] || e !== Ve && o[0] !== "$" && Te(e, o) || zn(t, o) || (r = i[0]) && Te(r, o) || Te(n, o) || Te(Ul, o) || Te(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Te(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function fn(e) {
  return me(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : me(e) && me(t) ? e.concat(t) : Je({}, fn(e), fn(t));
}
let ia = !0;
function fr(e) {
  const t = Ts(e), l = e.proxy, n = e.ctx;
  ia = !1, t.beforeCreate && ni(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: r,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: p,
    mounted: h,
    beforeUpdate: y,
    updated: g,
    activated: w,
    deactivated: I,
    beforeDestroy: P,
    beforeUnmount: j,
    destroyed: D,
    unmounted: T,
    render: J,
    renderTracked: F,
    renderTriggered: _,
    errorCaptured: de,
    serverPrefetch: fe,
    // public API
    expose: ye,
    inheritAttrs: Ce,
    // assets
    components: L,
    directives: B,
    filters: H
  } = t;
  if (u && vr(u, n, null), s)
    for (const N in s) {
      const E = s[N];
      be(E) && (n[N] = E.bind(l));
    }
  if (a) {
    const N = a.call(l, l);
    Ee(N) && (e.data = Ta(N));
  }
  if (ia = !0, i)
    for (const N in i) {
      const E = i[N], V = be(E) ? E.bind(l, l) : be(E.get) ? E.get.bind(l, l) : Ct, S = !be(E) && be(E.set) ? E.set.bind(l) : Ct, le = se({
        get: V,
        set: S
      });
      Object.defineProperty(n, N, {
        enumerable: !0,
        configurable: !0,
        get: () => le.value,
        set: (ke) => le.value = ke
      });
    }
  if (o)
    for (const N in o)
      Ps(o[N], n, l, N);
  if (r) {
    const N = be(r) ? r.call(l) : r;
    Reflect.ownKeys(N).forEach((E) => {
      br(E, N[E]);
    });
  }
  c && ni(c, e, "c");
  function W(N, E) {
    me(E) ? E.forEach((V) => N(V.bind(l))) : E && N(E.bind(l));
  }
  if (W(ar, p), W(Nt, h), W(ir, y), W(sr, g), W(tr, w), W(lr, I), W(dr, de), W(ur, F), W(rr, _), W(Ua, j), W(wl, T), W(or, fe), me(ye))
    if (ye.length) {
      const N = e.exposed || (e.exposed = {});
      ye.forEach((E) => {
        Object.defineProperty(N, E, {
          get: () => l[E],
          set: (V) => l[E] = V,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  J && e.render === Ct && (e.render = J), Ce != null && (e.inheritAttrs = Ce), L && (e.components = L), B && (e.directives = B), fe && ys(e);
}
function vr(e, t, l = Ct) {
  me(e) && (e = sa(e));
  for (const n in e) {
    const a = e[n];
    let i;
    Ee(a) ? "default" in a ? i = ln(
      a.from || n,
      a.default,
      !0
    ) : i = ln(a.from || n) : i = ln(a), _e(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function ni(e, t, l) {
  St(
    me(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Ps(e, t, l, n) {
  let a = n.includes(".") ? qs(l, n) : () => l[n];
  if (Le(e)) {
    const i = t[e];
    be(i) && Ne(a, i);
  } else if (be(e))
    Ne(a, e.bind(l));
  else if (Ee(e))
    if (me(e))
      e.forEach((i) => Ps(i, t, l, n));
    else {
      const i = be(e.handler) ? e.handler.bind(l) : t[e.handler];
      be(i) && Ne(a, i, e);
    }
}
function Ts(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let r;
  return o ? r = o : !a.length && !l && !n ? r = t : (r = {}, a.length && a.forEach(
    (u) => vn(r, u, s, !0)
  ), vn(r, t, s)), Ee(t) && i.set(t, r), r;
}
function vn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && vn(e, i, l, !0), a && a.forEach(
    (s) => vn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = mr[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const mr = {
  data: ai,
  props: ii,
  emits: ii,
  // objects
  methods: Pl,
  computed: Pl,
  // lifecycle
  beforeCreate: Ye,
  created: Ye,
  beforeMount: Ye,
  mounted: Ye,
  beforeUpdate: Ye,
  updated: Ye,
  beforeDestroy: Ye,
  beforeUnmount: Ye,
  destroyed: Ye,
  unmounted: Ye,
  activated: Ye,
  deactivated: Ye,
  errorCaptured: Ye,
  serverPrefetch: Ye,
  // assets
  components: Pl,
  directives: Pl,
  // watch
  watch: pr,
  // provide / inject
  provide: ai,
  inject: hr
};
function ai(e, t) {
  return t ? e ? function() {
    return Je(
      be(e) ? e.call(this, this) : e,
      be(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function hr(e, t) {
  return Pl(sa(e), sa(t));
}
function sa(e) {
  if (me(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function Ye(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Pl(e, t) {
  return e ? Je(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ii(e, t) {
  return e ? me(e) && me(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Je(
    /* @__PURE__ */ Object.create(null),
    fn(e),
    fn(t ?? {})
  ) : t;
}
function pr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = Je(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = Ye(e[n], t[n]);
  return l;
}
function Os() {
  return {
    app: null,
    config: {
      isNativeTag: Li,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let gr = 0;
function yr(e, t) {
  return function(n, a = null) {
    be(n) || (n = Je({}, n)), a != null && !Ee(a) && (a = null);
    const i = Os(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let r = !1;
    const u = i.app = {
      _uid: gr++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Qr,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...p) {
        return s.has(c) || (c && be(c.install) ? (s.add(c), c.install(u, ...p)) : be(c) && (s.add(c), c(u, ...p))), u;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), u;
      },
      component(c, p) {
        return p ? (i.components[c] = p, u) : i.components[c];
      },
      directive(c, p) {
        return p ? (i.directives[c] = p, u) : i.directives[c];
      },
      mount(c, p, h) {
        if (!r) {
          const y = u._ceVNode || Q(n, a);
          return y.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(y, c, h), r = !0, u._container = c, c.__vue_app__ = u, Mn(y.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        r && (St(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, p) {
        return i.provides[c] = p, u;
      },
      runWithContext(c) {
        const p = vl;
        vl = u;
        try {
          return c();
        } finally {
          vl = p;
        }
      }
    };
    return u;
  };
}
let vl = null;
function br(e, t) {
  if (Xe) {
    let l = Xe.provides;
    const n = Xe.parent && Xe.parent.provides;
    n === l && (l = Xe.provides = Object.create(n)), l[e] = t;
  }
}
function ln(e, t, l = !1) {
  const n = qa();
  if (n || vl) {
    let a = vl ? vl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && be(t) ? t.call(n && n.proxy) : t;
  }
}
const Is = {}, Es = () => Object.create(Is), As = (e) => Object.getPrototypeOf(e) === Is;
function kr(e, t, l, n = !1) {
  const a = {}, i = Es();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Us(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : Do(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function wr(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Pe(a), [r] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let p = 0; p < c.length; p++) {
        let h = c[p];
        if (An(e.emitsOptions, h))
          continue;
        const y = t[h];
        if (r)
          if (Te(i, h))
            y !== i[h] && (i[h] = y, u = !0);
          else {
            const g = dt(h);
            a[g] = oa(
              r,
              o,
              g,
              y,
              e,
              !1
            );
          }
        else
          y !== i[h] && (i[h] = y, u = !0);
      }
    }
  } else {
    Us(e, t, a, i) && (u = !0);
    let c;
    for (const p in o)
      (!t || // for camelCase
      !Te(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Rt(p)) === p || !Te(t, c))) && (r ? l && // for camelCase
      (l[p] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[p] = oa(
        r,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete a[p]);
    if (i !== o)
      for (const p in i)
        (!t || !Te(t, p)) && (delete i[p], u = !0);
  }
  u && Ot(e.attrs, "set", "");
}
function Us(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let r in t) {
      if (Tl(r))
        continue;
      const u = t[r];
      let c;
      a && Te(a, c = dt(r)) ? !i || !i.includes(c) ? l[c] = u : (o || (o = {}))[c] = u : An(e.emitsOptions, r) || (!(r in n) || u !== n[r]) && (n[r] = u, s = !0);
    }
  if (i) {
    const r = Pe(l), u = o || Ve;
    for (let c = 0; c < i.length; c++) {
      const p = i[c];
      l[p] = oa(
        a,
        r,
        p,
        u[p],
        e,
        !Te(u, p)
      );
    }
  }
  return s;
}
function oa(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Te(s, "default");
    if (o && n === void 0) {
      const r = s.default;
      if (s.type !== Function && !s.skipFactory && be(r)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const c = Kl(a);
          n = u[l] = r.call(
            null,
            t
          ), c();
        }
      } else
        n = r;
      a.ce && a.ce._setProp(l, n);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Rt(l)) && (n = !0));
  }
  return n;
}
const Cr = /* @__PURE__ */ new WeakMap();
function Ms(e, t, l = !1) {
  const n = l ? Cr : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let r = !1;
  if (!be(e)) {
    const c = (p) => {
      r = !0;
      const [h, y] = Ms(p, t, !0);
      Je(s, h), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !r)
    return Ee(e) && n.set(e, rl), rl;
  if (me(i))
    for (let c = 0; c < i.length; c++) {
      const p = dt(i[c]);
      si(p) && (s[p] = Ve);
    }
  else if (i)
    for (const c in i) {
      const p = dt(c);
      if (si(p)) {
        const h = i[c], y = s[p] = me(h) || be(h) ? { type: h } : Je({}, h), g = y.type;
        let w = !1, I = !0;
        if (me(g))
          for (let P = 0; P < g.length; ++P) {
            const j = g[P], D = be(j) && j.name;
            if (D === "Boolean") {
              w = !0;
              break;
            } else D === "String" && (I = !1);
          }
        else
          w = be(g) && g.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = w, y[
          1
          /* shouldCastTrue */
        ] = I, (w || Te(y, "default")) && o.push(p);
      }
    }
  const u = [s, o];
  return Ee(e) && n.set(e, u), u;
}
function si(e) {
  return e[0] !== "$" && !Tl(e);
}
const Ma = (e) => e === "_" || e === "_ctx" || e === "$stable", Ra = (e) => me(e) ? e.map(kt) : [kt(e)], Sr = (e, t, l) => {
  if (t._n)
    return t;
  const n = ue((...a) => Ra(t(...a)), l);
  return n._c = !1, n;
}, Rs = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (Ma(a)) continue;
    const i = e[a];
    if (be(i))
      t[a] = Sr(a, i, n);
    else if (i != null) {
      const s = Ra(i);
      t[a] = () => s;
    }
  }
}, js = (e, t) => {
  const l = Ra(t);
  e.slots.default = () => l;
}, Ns = (e, t, l) => {
  for (const n in t)
    (l || !Ma(n)) && (e[n] = t[n]);
}, $r = (e, t, l) => {
  const n = e.slots = Es();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Ns(n, t, l), l && Hi(n, "_", a, !0)) : Rs(t, n);
  } else t && js(e, t);
}, xr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Ve;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : Ns(a, t, l) : (i = !t.$stable, Rs(t, a)), s = t;
  } else t && (js(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !Ma(o) && s[o] == null && delete a[o];
}, Ze = Lr;
function Vr(e) {
  return Pr(e);
}
function Pr(e, t) {
  const l = Vn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: r,
    setText: u,
    setElementText: c,
    parentNode: p,
    nextSibling: h,
    setScopeId: y = Ct,
    insertStaticContent: g
  } = e, w = (k, C, b, $ = null, O = null, M = null, K = void 0, ee = null, Z = !!C.dynamicChildren) => {
    if (k === C)
      return;
    k && !$l(k, C) && ($ = Ae(k), ke(k, O, M, !0), k = null), C.patchFlag === -2 && (Z = !1, C.dynamicChildren = null);
    const { type: A, ref: ie, shapeFlag: ne } = C;
    switch (A) {
      case Un:
        I(k, C, b, $);
        break;
      case Mt:
        P(k, C, b, $);
        break;
      case Kn:
        k == null && j(C, b, $, K);
        break;
      case z:
        L(
          k,
          C,
          b,
          $,
          O,
          M,
          K,
          ee,
          Z
        );
        break;
      default:
        ne & 1 ? J(
          k,
          C,
          b,
          $,
          O,
          M,
          K,
          ee,
          Z
        ) : ne & 6 ? B(
          k,
          C,
          b,
          $,
          O,
          M,
          K,
          ee,
          Z
        ) : (ne & 64 || ne & 128) && A.process(
          k,
          C,
          b,
          $,
          O,
          M,
          K,
          ee,
          Z,
          Ue
        );
    }
    ie != null && O ? Al(ie, k && k.ref, M, C || k, !C) : ie == null && k && k.ref != null && Al(k.ref, null, M, k, !0);
  }, I = (k, C, b, $) => {
    if (k == null)
      n(
        C.el = o(C.children),
        b,
        $
      );
    else {
      const O = C.el = k.el;
      C.children !== k.children && u(O, C.children);
    }
  }, P = (k, C, b, $) => {
    k == null ? n(
      C.el = r(C.children || ""),
      b,
      $
    ) : C.el = k.el;
  }, j = (k, C, b, $) => {
    [k.el, k.anchor] = g(
      k.children,
      C,
      b,
      $,
      k.el,
      k.anchor
    );
  }, D = ({ el: k, anchor: C }, b, $) => {
    let O;
    for (; k && k !== C; )
      O = h(k), n(k, b, $), k = O;
    n(C, b, $);
  }, T = ({ el: k, anchor: C }) => {
    let b;
    for (; k && k !== C; )
      b = h(k), a(k), k = b;
    a(C);
  }, J = (k, C, b, $, O, M, K, ee, Z) => {
    C.type === "svg" ? K = "svg" : C.type === "math" && (K = "mathml"), k == null ? F(
      C,
      b,
      $,
      O,
      M,
      K,
      ee,
      Z
    ) : fe(
      k,
      C,
      O,
      M,
      K,
      ee,
      Z
    );
  }, F = (k, C, b, $, O, M, K, ee) => {
    let Z, A;
    const { props: ie, shapeFlag: ne, transition: re, dirs: he } = k;
    if (Z = k.el = s(
      k.type,
      M,
      ie && ie.is,
      ie
    ), ne & 8 ? c(Z, k.children) : ne & 16 && de(
      k.children,
      Z,
      null,
      $,
      O,
      Hn(k, M),
      K,
      ee
    ), he && Jt(k, null, $, "created"), _(Z, k, k.scopeId, K, $), ie) {
      for (const Oe in ie)
        Oe !== "value" && !Tl(Oe) && i(Z, Oe, null, ie[Oe], M, $);
      "value" in ie && i(Z, "value", null, ie.value, M), (A = ie.onVnodeBeforeMount) && gt(A, $, k);
    }
    he && Jt(k, null, $, "beforeMount");
    const we = Tr(O, re);
    we && re.beforeEnter(Z), n(Z, C, b), ((A = ie && ie.onVnodeMounted) || we || he) && Ze(() => {
      A && gt(A, $, k), we && re.enter(Z), he && Jt(k, null, $, "mounted");
    }, O);
  }, _ = (k, C, b, $, O) => {
    if (b && y(k, b), $)
      for (let M = 0; M < $.length; M++)
        y(k, $[M]);
    if (O) {
      let M = O.subTree;
      if (C === M || Bs(M.type) && (M.ssContent === C || M.ssFallback === C)) {
        const K = O.vnode;
        _(
          k,
          K,
          K.scopeId,
          K.slotScopeIds,
          O.parent
        );
      }
    }
  }, de = (k, C, b, $, O, M, K, ee, Z = 0) => {
    for (let A = Z; A < k.length; A++) {
      const ie = k[A] = ee ? qt(k[A]) : kt(k[A]);
      w(
        null,
        ie,
        C,
        b,
        $,
        O,
        M,
        K,
        ee
      );
    }
  }, fe = (k, C, b, $, O, M, K) => {
    const ee = C.el = k.el;
    let { patchFlag: Z, dynamicChildren: A, dirs: ie } = C;
    Z |= k.patchFlag & 16;
    const ne = k.props || Ve, re = C.props || Ve;
    let he;
    if (b && Gt(b, !1), (he = re.onVnodeBeforeUpdate) && gt(he, b, C, k), ie && Jt(C, k, b, "beforeUpdate"), b && Gt(b, !0), (ne.innerHTML && re.innerHTML == null || ne.textContent && re.textContent == null) && c(ee, ""), A ? ye(
      k.dynamicChildren,
      A,
      ee,
      b,
      $,
      Hn(C, O),
      M
    ) : K || E(
      k,
      C,
      ee,
      null,
      b,
      $,
      Hn(C, O),
      M,
      !1
    ), Z > 0) {
      if (Z & 16)
        Ce(ee, ne, re, b, O);
      else if (Z & 2 && ne.class !== re.class && i(ee, "class", null, re.class, O), Z & 4 && i(ee, "style", ne.style, re.style, O), Z & 8) {
        const we = C.dynamicProps;
        for (let Oe = 0; Oe < we.length; Oe++) {
          const $e = we[Oe], G = ne[$e], q = re[$e];
          (q !== G || $e === "value") && i(ee, $e, G, q, O, b);
        }
      }
      Z & 1 && k.children !== C.children && c(ee, C.children);
    } else !K && A == null && Ce(ee, ne, re, b, O);
    ((he = re.onVnodeUpdated) || ie) && Ze(() => {
      he && gt(he, b, C, k), ie && Jt(C, k, b, "updated");
    }, $);
  }, ye = (k, C, b, $, O, M, K) => {
    for (let ee = 0; ee < C.length; ee++) {
      const Z = k[ee], A = C[ee], ie = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Z.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (Z.type === z || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !$l(Z, A) || // - In the case of a component, it could contain anything.
        Z.shapeFlag & 198) ? p(Z.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          b
        )
      );
      w(
        Z,
        A,
        ie,
        null,
        $,
        O,
        M,
        K,
        !0
      );
    }
  }, Ce = (k, C, b, $, O) => {
    if (C !== b) {
      if (C !== Ve)
        for (const M in C)
          !Tl(M) && !(M in b) && i(
            k,
            M,
            C[M],
            null,
            O,
            $
          );
      for (const M in b) {
        if (Tl(M)) continue;
        const K = b[M], ee = C[M];
        K !== ee && M !== "value" && i(k, M, ee, K, O, $);
      }
      "value" in b && i(k, "value", C.value, b.value, O);
    }
  }, L = (k, C, b, $, O, M, K, ee, Z) => {
    const A = C.el = k ? k.el : o(""), ie = C.anchor = k ? k.anchor : o("");
    let { patchFlag: ne, dynamicChildren: re, slotScopeIds: he } = C;
    he && (ee = ee ? ee.concat(he) : he), k == null ? (n(A, b, $), n(ie, b, $), de(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      C.children || [],
      b,
      ie,
      O,
      M,
      K,
      ee,
      Z
    )) : ne > 0 && ne & 64 && re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    k.dynamicChildren ? (ye(
      k.dynamicChildren,
      re,
      b,
      O,
      M,
      K,
      ee
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (C.key != null || O && C === O.subTree) && ja(
      k,
      C,
      !0
      /* shallow */
    )) : E(
      k,
      C,
      b,
      ie,
      O,
      M,
      K,
      ee,
      Z
    );
  }, B = (k, C, b, $, O, M, K, ee, Z) => {
    C.slotScopeIds = ee, k == null ? C.shapeFlag & 512 ? O.ctx.activate(
      C,
      b,
      $,
      K,
      Z
    ) : H(
      C,
      b,
      $,
      O,
      M,
      K,
      Z
    ) : Y(k, C, Z);
  }, H = (k, C, b, $, O, M, K) => {
    const ee = k.component = Wr(
      k,
      $,
      O
    );
    if (bs(k) && (ee.ctx.renderer = Ue), Jr(ee, !1, K), ee.asyncDep) {
      if (O && O.registerDep(ee, W, K), !k.el) {
        const Z = ee.subTree = Q(Mt);
        P(null, Z, C, b), k.placeholder = Z.el;
      }
    } else
      W(
        ee,
        k,
        C,
        b,
        O,
        M,
        K
      );
  }, Y = (k, C, b) => {
    const $ = C.component = k.component;
    if (Dr(k, C, b))
      if ($.asyncDep && !$.asyncResolved) {
        N($, C, b);
        return;
      } else
        $.next = C, $.update();
    else
      C.el = k.el, $.vnode = C;
  }, W = (k, C, b, $, O, M, K) => {
    const ee = () => {
      if (k.isMounted) {
        let { next: ne, bu: re, u: he, parent: we, vnode: Oe } = k;
        {
          const ce = Ds(k);
          if (ce) {
            ne && (ne.el = Oe.el, N(k, ne, K)), ce.asyncDep.then(() => {
              k.isUnmounted || ee();
            });
            return;
          }
        }
        let $e = ne, G;
        Gt(k, !1), ne ? (ne.el = Oe.el, N(k, ne, K)) : ne = Oe, re && en(re), (G = ne.props && ne.props.onVnodeBeforeUpdate) && gt(G, we, ne, Oe), Gt(k, !0);
        const q = ri(k), x = k.subTree;
        k.subTree = q, w(
          x,
          q,
          // parent may have changed if it's in a teleport
          p(x.el),
          // anchor may have changed if it's in a fragment
          Ae(x),
          k,
          O,
          M
        ), ne.el = q.el, $e === null && qr(k, q.el), he && Ze(he, O), (G = ne.props && ne.props.onVnodeUpdated) && Ze(
          () => gt(G, we, ne, Oe),
          O
        );
      } else {
        let ne;
        const { el: re, props: he } = C, { bm: we, m: Oe, parent: $e, root: G, type: q } = k, x = fl(C);
        Gt(k, !1), we && en(we), !x && (ne = he && he.onVnodeBeforeMount) && gt(ne, $e, C), Gt(k, !0);
        {
          G.ce && // @ts-expect-error _def is private
          G.ce._def.shadowRoot !== !1 && G.ce._injectChildStyle(q);
          const ce = k.subTree = ri(k);
          w(
            null,
            ce,
            b,
            $,
            k,
            O,
            M
          ), C.el = ce.el;
        }
        if (Oe && Ze(Oe, O), !x && (ne = he && he.onVnodeMounted)) {
          const ce = C;
          Ze(
            () => gt(ne, $e, ce),
            O
          );
        }
        (C.shapeFlag & 256 || $e && fl($e.vnode) && $e.vnode.shapeFlag & 256) && k.a && Ze(k.a, O), k.isMounted = !0, C = b = $ = null;
      }
    };
    k.scope.on();
    const Z = k.effect = new Gi(ee);
    k.scope.off();
    const A = k.update = Z.run.bind(Z), ie = k.job = Z.runIfDirty.bind(Z);
    ie.i = k, ie.id = k.uid, Z.scheduler = () => Ea(ie), Gt(k, !0), A();
  }, N = (k, C, b) => {
    C.component = k;
    const $ = k.vnode.props;
    k.vnode = C, k.next = null, wr(k, C.props, $, b), xr(k, C.children, b), At(), Ya(k), Ut();
  }, E = (k, C, b, $, O, M, K, ee, Z = !1) => {
    const A = k && k.children, ie = k ? k.shapeFlag : 0, ne = C.children, { patchFlag: re, shapeFlag: he } = C;
    if (re > 0) {
      if (re & 128) {
        S(
          A,
          ne,
          b,
          $,
          O,
          M,
          K,
          ee,
          Z
        );
        return;
      } else if (re & 256) {
        V(
          A,
          ne,
          b,
          $,
          O,
          M,
          K,
          ee,
          Z
        );
        return;
      }
    }
    he & 8 ? (ie & 16 && ot(A, O, M), ne !== A && c(b, ne)) : ie & 16 ? he & 16 ? S(
      A,
      ne,
      b,
      $,
      O,
      M,
      K,
      ee,
      Z
    ) : ot(A, O, M, !0) : (ie & 8 && c(b, ""), he & 16 && de(
      ne,
      b,
      $,
      O,
      M,
      K,
      ee,
      Z
    ));
  }, V = (k, C, b, $, O, M, K, ee, Z) => {
    k = k || rl, C = C || rl;
    const A = k.length, ie = C.length, ne = Math.min(A, ie);
    let re;
    for (re = 0; re < ne; re++) {
      const he = C[re] = Z ? qt(C[re]) : kt(C[re]);
      w(
        k[re],
        he,
        b,
        null,
        O,
        M,
        K,
        ee,
        Z
      );
    }
    A > ie ? ot(
      k,
      O,
      M,
      !0,
      !1,
      ne
    ) : de(
      C,
      b,
      $,
      O,
      M,
      K,
      ee,
      Z,
      ne
    );
  }, S = (k, C, b, $, O, M, K, ee, Z) => {
    let A = 0;
    const ie = C.length;
    let ne = k.length - 1, re = ie - 1;
    for (; A <= ne && A <= re; ) {
      const he = k[A], we = C[A] = Z ? qt(C[A]) : kt(C[A]);
      if ($l(he, we))
        w(
          he,
          we,
          b,
          null,
          O,
          M,
          K,
          ee,
          Z
        );
      else
        break;
      A++;
    }
    for (; A <= ne && A <= re; ) {
      const he = k[ne], we = C[re] = Z ? qt(C[re]) : kt(C[re]);
      if ($l(he, we))
        w(
          he,
          we,
          b,
          null,
          O,
          M,
          K,
          ee,
          Z
        );
      else
        break;
      ne--, re--;
    }
    if (A > ne) {
      if (A <= re) {
        const he = re + 1, we = he < ie ? C[he].el : $;
        for (; A <= re; )
          w(
            null,
            C[A] = Z ? qt(C[A]) : kt(C[A]),
            b,
            we,
            O,
            M,
            K,
            ee,
            Z
          ), A++;
      }
    } else if (A > re)
      for (; A <= ne; )
        ke(k[A], O, M, !0), A++;
    else {
      const he = A, we = A, Oe = /* @__PURE__ */ new Map();
      for (A = we; A <= re; A++) {
        const Me = C[A] = Z ? qt(C[A]) : kt(C[A]);
        Me.key != null && Oe.set(Me.key, A);
      }
      let $e, G = 0;
      const q = re - we + 1;
      let x = !1, ce = 0;
      const Be = new Array(q);
      for (A = 0; A < q; A++) Be[A] = 0;
      for (A = he; A <= ne; A++) {
        const Me = k[A];
        if (G >= q) {
          ke(Me, O, M, !0);
          continue;
        }
        let ze;
        if (Me.key != null)
          ze = Oe.get(Me.key);
        else
          for ($e = we; $e <= re; $e++)
            if (Be[$e - we] === 0 && $l(Me, C[$e])) {
              ze = $e;
              break;
            }
        ze === void 0 ? ke(Me, O, M, !0) : (Be[ze - we] = A + 1, ze >= ce ? ce = ze : x = !0, w(
          Me,
          C[ze],
          b,
          null,
          O,
          M,
          K,
          ee,
          Z
        ), G++);
      }
      const xt = x ? Or(Be) : rl;
      for ($e = xt.length - 1, A = q - 1; A >= 0; A--) {
        const Me = we + A, ze = C[Me], Ka = C[Me + 1], Wa = Me + 1 < ie ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ka.el || Ka.placeholder
        ) : $;
        Be[A] === 0 ? w(
          null,
          ze,
          b,
          Wa,
          O,
          M,
          K,
          ee,
          Z
        ) : x && ($e < 0 || A !== xt[$e] ? le(ze, b, Wa, 2) : $e--);
      }
    }
  }, le = (k, C, b, $, O = null) => {
    const { el: M, type: K, transition: ee, children: Z, shapeFlag: A } = k;
    if (A & 6) {
      le(k.component.subTree, C, b, $);
      return;
    }
    if (A & 128) {
      k.suspense.move(C, b, $);
      return;
    }
    if (A & 64) {
      K.move(k, C, b, Ue);
      return;
    }
    if (K === z) {
      n(M, C, b);
      for (let ne = 0; ne < Z.length; ne++)
        le(Z[ne], C, b, $);
      n(k.anchor, C, b);
      return;
    }
    if (K === Kn) {
      D(k, C, b);
      return;
    }
    if ($ !== 2 && A & 1 && ee)
      if ($ === 0)
        ee.beforeEnter(M), n(M, C, b), Ze(() => ee.enter(M), O);
      else {
        const { leave: ne, delayLeave: re, afterLeave: he } = ee, we = () => {
          k.ctx.isUnmounted ? a(M) : n(M, C, b);
        }, Oe = () => {
          M._isLeaving && M[er](
            !0
            /* cancelled */
          ), ne(M, () => {
            we(), he && he();
          });
        };
        re ? re(M, we, Oe) : Oe();
      }
    else
      n(M, C, b);
  }, ke = (k, C, b, $ = !1, O = !1) => {
    const {
      type: M,
      props: K,
      ref: ee,
      children: Z,
      dynamicChildren: A,
      shapeFlag: ie,
      patchFlag: ne,
      dirs: re,
      cacheIndex: he
    } = k;
    if (ne === -2 && (O = !1), ee != null && (At(), Al(ee, null, b, k, !0), Ut()), he != null && (C.renderCache[he] = void 0), ie & 256) {
      C.ctx.deactivate(k);
      return;
    }
    const we = ie & 1 && re, Oe = !fl(k);
    let $e;
    if (Oe && ($e = K && K.onVnodeBeforeUnmount) && gt($e, C, k), ie & 6)
      Se(k.component, b, $);
    else {
      if (ie & 128) {
        k.suspense.unmount(b, $);
        return;
      }
      we && Jt(k, null, C, "beforeUnmount"), ie & 64 ? k.type.remove(
        k,
        C,
        b,
        Ue,
        $
      ) : A && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !A.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (M !== z || ne > 0 && ne & 64) ? ot(
        A,
        C,
        b,
        !1,
        !0
      ) : (M === z && ne & 384 || !O && ie & 16) && ot(Z, C, b), $ && st(k);
    }
    (Oe && ($e = K && K.onVnodeUnmounted) || we) && Ze(() => {
      $e && gt($e, C, k), we && Jt(k, null, C, "unmounted");
    }, b);
  }, st = (k) => {
    const { type: C, el: b, anchor: $, transition: O } = k;
    if (C === z) {
      qe(b, $);
      return;
    }
    if (C === Kn) {
      T(k);
      return;
    }
    const M = () => {
      a(b), O && !O.persisted && O.afterLeave && O.afterLeave();
    };
    if (k.shapeFlag & 1 && O && !O.persisted) {
      const { leave: K, delayLeave: ee } = O, Z = () => K(b, M);
      ee ? ee(k.el, M, Z) : Z();
    } else
      M();
  }, qe = (k, C) => {
    let b;
    for (; k !== C; )
      b = h(k), a(k), k = b;
    a(C);
  }, Se = (k, C, b) => {
    const { bum: $, scope: O, job: M, subTree: K, um: ee, m: Z, a: A } = k;
    oi(Z), oi(A), $ && en($), O.stop(), M && (M.flags |= 8, ke(K, k, C, b)), ee && Ze(ee, C), Ze(() => {
      k.isUnmounted = !0;
    }, C);
  }, ot = (k, C, b, $ = !1, O = !1, M = 0) => {
    for (let K = M; K < k.length; K++)
      ke(k[K], C, b, $, O);
  }, Ae = (k) => {
    if (k.shapeFlag & 6)
      return Ae(k.component.subTree);
    if (k.shapeFlag & 128)
      return k.suspense.next();
    const C = h(k.anchor || k.el), b = C && C[hs];
    return b ? h(b) : C;
  };
  let Fe = !1;
  const lt = (k, C, b) => {
    k == null ? C._vnode && ke(C._vnode, null, null, !0) : w(
      C._vnode || null,
      k,
      C,
      null,
      null,
      null,
      b
    ), C._vnode = k, Fe || (Fe = !0, Ya(), fs(), Fe = !1);
  }, Ue = {
    p: w,
    um: ke,
    m: le,
    r: st,
    mt: H,
    mc: de,
    pc: E,
    pbc: ye,
    n: Ae,
    o: e
  };
  return {
    render: lt,
    hydrate: void 0,
    createApp: yr(lt)
  };
}
function Hn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function Gt({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Tr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ja(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (me(n) && me(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = qt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && ja(s, o)), o.type === Un && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Mt && !o.el && (o.el = s.el);
    }
}
function Or(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const r = e.length;
  for (n = 0; n < r; n++) {
    const u = e[n];
    if (u !== 0) {
      if (a = l[l.length - 1], e[a] < u) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < u ? i = o + 1 : s = o;
      u < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function Ds(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ds(t);
}
function oi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Ir = Symbol.for("v-scx"), Er = () => ln(Ir);
function Ar(e, t) {
  return Na(
    e,
    null,
    { flush: "sync" }
  );
}
function Ne(e, t, l) {
  return Na(e, t, l);
}
function Na(e, t, l = Ve) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = Je({}, l), r = t && n || !t && i !== "post";
  let u;
  if (Fl) {
    if (i === "sync") {
      const y = Er();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!r) {
      const y = () => {
      };
      return y.stop = Ct, y.resume = Ct, y.pause = Ct, y;
    }
  }
  const c = Xe;
  o.call = (y, g, w) => St(y, c, g, w);
  let p = !1;
  i === "post" ? o.scheduler = (y) => {
    Ze(y, c && c.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (y, g) => {
    g ? y() : Ea(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), p && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const h = Jo(e, t, o);
  return Fl && (u ? u.push(h) : r && h()), h;
}
function Ur(e, t, l) {
  const n = this.proxy, a = Le(e) ? e.includes(".") ? qs(n, e) : () => n[e] : e.bind(n, n);
  let i;
  be(t) ? i = t : (i = t.handler, l = t);
  const s = Kl(this), o = Na(a, i.bind(n), l);
  return s(), o;
}
function qs(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function $t(e, t, l = Ve) {
  const n = qa(), a = dt(t), i = Rt(t), s = Ls(e, a), o = zo((r, u) => {
    let c, p = Ve, h;
    return Ar(() => {
      const y = e[a];
      it(c, y) && (c = y, u());
    }), {
      get() {
        return r(), l.get ? l.get(c) : c;
      },
      set(y) {
        const g = l.set ? l.set(y) : y;
        if (!it(g, c) && !(p !== Ve && it(y, p)))
          return;
        const w = n.vnode.props;
        w && // check if parent has passed v-model
        (t in w || a in w || i in w) && (`onUpdate:${t}` in w || `onUpdate:${a}` in w || `onUpdate:${i}` in w) || (c = y, u()), n.emit(`update:${t}`, g), it(y, g) && it(y, p) && !it(g, h) && u(), p = y, h = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let r = 0;
    return {
      next() {
        return r < 2 ? { value: r++ ? s || Ve : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Ls = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${dt(t)}Modifiers`] || e[`${Rt(t)}Modifiers`];
function Mr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ve;
  let a = l;
  const i = t.startsWith("update:"), s = i && Ls(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => Le(c) ? c.trim() : c)), s.number && (a = l.map(sn)));
  let o, r = n[o = Dn(t)] || // also try camelCase event handler (#2249)
  n[o = Dn(dt(t))];
  !r && i && (r = n[o = Dn(Rt(t))]), r && St(
    r,
    e,
    6,
    a
  );
  const u = n[o + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, St(
      u,
      e,
      6,
      a
    );
  }
}
const Rr = /* @__PURE__ */ new WeakMap();
function Fs(e, t, l = !1) {
  const n = l ? Rr : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!be(e)) {
    const r = (u) => {
      const c = Fs(u, t, !0);
      c && (o = !0, Je(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  return !i && !o ? (Ee(e) && n.set(e, null), null) : (me(i) ? i.forEach((r) => s[r] = null) : Je(s, i), Ee(e) && n.set(e, s), s);
}
function An(e, t) {
  return !e || !Sn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Te(e, t[0].toLowerCase() + t.slice(1)) || Te(e, Rt(t)) || Te(e, t));
}
function ri(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: r,
    render: u,
    renderCache: c,
    props: p,
    data: h,
    setupState: y,
    ctx: g,
    inheritAttrs: w
  } = e, I = dn(e);
  let P, j;
  try {
    if (l.shapeFlag & 4) {
      const T = a || n, J = T;
      P = kt(
        u.call(
          J,
          T,
          c,
          p,
          y,
          h,
          g
        )
      ), j = o;
    } else {
      const T = t;
      P = kt(
        T.length > 1 ? T(
          p,
          { attrs: o, slots: s, emit: r }
        ) : T(
          p,
          null
        )
      ), j = t.props ? o : jr(o);
    }
  } catch (T) {
    Ml.length = 0, On(T, e, 1), P = Q(Mt);
  }
  let D = P;
  if (j && w !== !1) {
    const T = Object.keys(j), { shapeFlag: J } = D;
    T.length && J & 7 && (i && T.some(ka) && (j = Nr(
      j,
      i
    )), D = pl(D, j, !1, !0));
  }
  return l.dirs && (D = pl(D, null, !1, !0), D.dirs = D.dirs ? D.dirs.concat(l.dirs) : l.dirs), l.transition && Aa(D, l.transition), P = D, dn(I), P;
}
const jr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Sn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Nr = (e, t) => {
  const l = {};
  for (const n in e)
    (!ka(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Dr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: r } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && r >= 0) {
    if (r & 1024)
      return !0;
    if (r & 16)
      return n ? ui(n, s, u) : !!s;
    if (r & 8) {
      const c = t.dynamicProps;
      for (let p = 0; p < c.length; p++) {
        const h = c[p];
        if (s[h] !== n[h] && !An(u, h))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? ui(n, s, u) : !0 : !!s;
  return !1;
}
function ui(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !An(l, i))
      return !0;
  }
  return !1;
}
function qr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Bs = (e) => e.__isSuspense;
function Lr(e, t) {
  t && t.pendingBranch ? me(e) ? t.effects.push(...e) : t.effects.push(e) : _o(e);
}
const z = Symbol.for("v-fgt"), Un = Symbol.for("v-txt"), Mt = Symbol.for("v-cmt"), Kn = Symbol.for("v-stc"), Ml = [];
let ut = null;
function d(e = !1) {
  Ml.push(ut = e ? null : []);
}
function Fr() {
  Ml.pop(), ut = Ml[Ml.length - 1] || null;
}
let ql = 1;
function mn(e, t = !1) {
  ql += e, e < 0 && ut && t && (ut.hasOnce = !0);
}
function zs(e) {
  return e.dynamicChildren = ql > 0 ? ut || rl : null, Fr(), ql > 0 && ut && ut.push(e), e;
}
function f(e, t, l, n, a, i) {
  return zs(
    v(
      e,
      t,
      l,
      n,
      a,
      i,
      !0
    )
  );
}
function pe(e, t, l, n, a) {
  return zs(
    Q(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function Ll(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function $l(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Hs = ({ key: e }) => e ?? null, nn = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Le(e) || _e(e) || be(e) ? { i: We, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === z ? 0 : 1, s = !1, o = !1) {
  const r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Hs(t),
    ref: t && nn(t),
    scopeId: ms,
    slotScopeIds: null,
    children: l,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: a,
    dynamicChildren: null,
    appContext: null,
    ctx: We
  };
  return o ? (Da(r, l), i & 128 && e.normalize(r)) : l && (r.shapeFlag |= Le(l) ? 8 : 16), ql > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  ut && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && ut.push(r), r;
}
const Q = Br;
function Br(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Ss) && (e = Mt), Ll(e)) {
    const o = pl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Da(o, l), ql > 0 && !i && ut && (o.shapeFlag & 6 ? ut[ut.indexOf(e)] = o : ut.push(o)), o.patchFlag = -2, o;
  }
  if (Zr(e) && (e = e.__vccOpts), t) {
    t = zr(t);
    let { class: o, style: r } = t;
    o && !Le(o) && (t.class = Qe(o)), Ee(r) && (Ia(r) && !me(r) && (r = Je({}, r)), t.style = Qt(r));
  }
  const s = Le(e) ? 1 : Bs(e) ? 128 : Yo(e) ? 64 : Ee(e) ? 4 : be(e) ? 2 : 0;
  return v(
    e,
    t,
    l,
    n,
    a,
    s,
    i,
    !0
  );
}
function zr(e) {
  return e ? Ia(e) || As(e) ? Je({}, e) : e : null;
}
function pl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: r } = e, u = t ? Lt(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Hs(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? me(i) ? i.concat(nn(t)) : [i, nn(t)] : nn(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== z ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: r,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && pl(e.ssContent),
    ssFallback: e.ssFallback && pl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && n && Aa(
    c,
    r.clone(c)
  ), c;
}
function X(e = " ", t = 0) {
  return Q(Un, null, e, t);
}
function R(e = "", t = !1) {
  return t ? (d(), pe(Mt, null, e)) : Q(Mt, null, e);
}
function kt(e) {
  return e == null || typeof e == "boolean" ? Q(Mt) : me(e) ? Q(
    z,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ll(e) ? qt(e) : Q(Un, null, String(e));
}
function qt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : pl(e);
}
function Da(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (me(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Da(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !As(t) ? t._ctx = We : a === 3 && We && (We.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else be(t) ? (t = { default: t, _ctx: We }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [X(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Lt(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = Qe([t.class, n.class]));
      else if (a === "style")
        t.style = Qt([t.style, n.style]);
      else if (Sn(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(me(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function gt(e, t, l, n = null) {
  St(e, t, 7, [
    l,
    n
  ]);
}
const Hr = Os();
let Kr = 0;
function Wr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Hr, i = {
    uid: Kr++,
    vnode: e,
    type: n,
    parent: t,
    appContext: a,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new yo(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(a.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Ms(n, a),
    emitsOptions: Fs(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ve,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Ve,
    data: Ve,
    props: Ve,
    attrs: Ve,
    slots: Ve,
    refs: Ve,
    setupState: Ve,
    setupContext: null,
    // suspense related
    suspense: l,
    suspenseId: l ? l.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Mr.bind(null, i), e.ce && e.ce(i), i;
}
let Xe = null;
const qa = () => Xe || We;
let hn, ra;
{
  const e = Vn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  hn = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => Xe = l
  ), ra = t(
    "__VUE_SSR_SETTERS__",
    (l) => Fl = l
  );
}
const Kl = (e) => {
  const t = Xe;
  return hn(e), e.scope.on(), () => {
    e.scope.off(), hn(t);
  };
}, di = () => {
  Xe && Xe.scope.off(), hn(null);
};
function Ks(e) {
  return e.vnode.shapeFlag & 4;
}
let Fl = !1;
function Jr(e, t = !1, l = !1) {
  t && ra(t);
  const { props: n, children: a } = e.vnode, i = Ks(e);
  kr(e, n, i, t), $r(e, a, l || t);
  const s = i ? Gr(e, t) : void 0;
  return t && ra(!1), s;
}
function Gr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, cr);
  const { setup: n } = l;
  if (n) {
    At();
    const a = e.setupContext = n.length > 1 ? _r(e) : null, i = Kl(e), s = zl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Fi(s);
    if (Ut(), i(), (o || e.sp) && !fl(e) && ys(e), o) {
      if (s.then(di, di), t)
        return s.then((r) => {
          ci(e, r);
        }).catch((r) => {
          On(r, e, 0);
        });
      e.asyncDep = s;
    } else
      ci(e, s);
  } else
    Ws(e);
}
function ci(e, t, l) {
  be(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ee(t) && (e.setupState = us(t)), Ws(e);
}
function Ws(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Ct);
  {
    const a = Kl(e);
    At();
    try {
      fr(e);
    } finally {
      Ut(), a();
    }
  }
}
const Xr = {
  get(e, t) {
    return Ge(e, "get", ""), e[t];
  }
};
function _r(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Xr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Mn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(us(qo(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Ul)
        return Ul[l](e);
    },
    has(t, l) {
      return l in t || l in Ul;
    }
  })) : e.proxy;
}
function Yr(e, t = !0) {
  return be(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Zr(e) {
  return be(e) && "__vccOpts" in e;
}
const se = (e, t) => Ko(e, t, Fl);
function ae(e, t, l) {
  try {
    mn(-1);
    const n = arguments.length;
    return n === 2 ? Ee(t) && !me(t) ? Ll(t) ? Q(e, null, [t]) : Q(e, t) : Q(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Ll(l) && (l = [l]), Q(e, t, l));
  } finally {
    mn(1);
  }
}
const Qr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ua;
const fi = typeof window < "u" && window.trustedTypes;
if (fi)
  try {
    ua = /* @__PURE__ */ fi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Js = ua ? (e) => ua.createHTML(e) : (e) => e, eu = "http://www.w3.org/2000/svg", tu = "http://www.w3.org/1998/Math/MathML", Tt = typeof document < "u" ? document : null, vi = Tt && /* @__PURE__ */ Tt.createElement("template"), lu = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Tt.createElementNS(eu, e) : t === "mathml" ? Tt.createElementNS(tu, e) : l ? Tt.createElement(e, { is: l }) : Tt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => Tt.createTextNode(e),
  createComment: (e) => Tt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Tt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, l, n, a, i) {
    const s = l ? l.previousSibling : t.lastChild;
    if (a && (a === i || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), l), !(a === i || !(a = a.nextSibling)); )
        ;
    else {
      vi.innerHTML = Js(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = vi.content;
      if (n === "svg" || n === "mathml") {
        const r = o.firstChild;
        for (; r.firstChild; )
          o.appendChild(r.firstChild);
        o.removeChild(r);
      }
      t.insertBefore(o, l);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      l ? l.previousSibling : t.lastChild
    ];
  }
}, nu = Symbol("_vtc");
function au(e, t, l) {
  const n = e[nu];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const pn = Symbol("_vod"), Gs = Symbol("_vsh"), da = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[pn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : xl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), xl(e, !0), n.enter(e)) : n.leave(e, () => {
      xl(e, !1);
    }) : xl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    xl(e, t);
  }
};
function xl(e, t) {
  e.style.display = t ? e[pn] : "none", e[Gs] = !t;
}
const iu = Symbol(""), su = /(?:^|;)\s*display\s*:/;
function ou(e, t, l) {
  const n = e.style, a = Le(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Le(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && an(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && an(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), an(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[iu];
      s && (l += ";" + s), n.cssText = l, i = su.test(l);
    }
  } else t && e.removeAttribute("style");
  pn in e && (e[pn] = i ? n.display : "", e[Gs] && (n.display = "none"));
}
const mi = /\s*!important$/;
function an(e, t, l) {
  if (me(l))
    l.forEach((n) => an(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = ru(e, t);
    mi.test(l) ? e.setProperty(
      Rt(n),
      l.replace(mi, ""),
      "important"
    ) : e[n] = l;
  }
}
const hi = ["Webkit", "Moz", "ms"], Wn = {};
function ru(e, t) {
  const l = Wn[t];
  if (l)
    return l;
  let n = dt(t);
  if (n !== "filter" && n in e)
    return Wn[t] = n;
  n = xn(n);
  for (let a = 0; a < hi.length; a++) {
    const i = hi[a] + n;
    if (i in e)
      return Wn[t] = i;
  }
  return t;
}
const pi = "http://www.w3.org/1999/xlink";
function gi(e, t, l, n, a, i = po(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(pi, t.slice(6, t.length)) : e.setAttributeNS(pi, t, l) : l == null || i && !Ki(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : pt(l) ? String(l) : l
  );
}
function yi(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Js(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, r = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== r || !("_value" in e)) && (e.value = r), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = Ki(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function Et(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function uu(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const bi = Symbol("_vei");
function du(e, t, l, n, a = null) {
  const i = e[bi] || (e[bi] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, r] = cu(t);
    if (n) {
      const u = i[t] = mu(
        n,
        a
      );
      Et(e, o, u, r);
    } else s && (uu(e, o, s, r), i[t] = void 0);
  }
}
const ki = /(?:Once|Passive|Capture)$/;
function cu(e) {
  let t;
  if (ki.test(e)) {
    t = {};
    let n;
    for (; n = e.match(ki); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Rt(e.slice(2)), t];
}
let Jn = 0;
const fu = /* @__PURE__ */ Promise.resolve(), vu = () => Jn || (fu.then(() => Jn = 0), Jn = Date.now());
function mu(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    St(
      hu(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = vu(), l;
}
function hu(e, t) {
  if (me(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const wi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, pu = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? au(e, n, s) : t === "style" ? ou(e, l, n) : Sn(t) ? ka(t) || du(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : gu(e, t, n, s)) ? (yi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && gi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Le(n)) ? yi(e, dt(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), gi(e, t, n, s));
};
function gu(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && wi(t) && be(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return wi(t) && Le(l) ? !1 : t in e;
}
const zt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return me(t) ? (l) => en(t, l) : t;
};
function yu(e) {
  e.target.composing = !0;
}
function Ci(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const mt = Symbol("_assign"), je = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[mt] = zt(a);
    const i = n || a.props && a.props.type === "number";
    Et(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = sn(o)), e[mt](o);
    }), l && Et(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Et(e, "compositionstart", yu), Et(e, "compositionend", Ci), Et(e, "change", Ci));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[mt] = zt(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? sn(e.value) : e.value, r = t ?? "";
    o !== r && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === r) || (e.value = r));
  }
}, gl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[mt] = zt(l), Et(e, "change", () => {
      const n = e._modelValue, a = yl(e), i = e.checked, s = e[mt];
      if (me(n)) {
        const o = Sa(n, a), r = o !== -1;
        if (i && !r)
          s(n.concat(a));
        else if (!i && r) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (kl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(_s(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Si,
  beforeUpdate(e, t, l) {
    e[mt] = zt(l), Si(e, t, l);
  }
};
function Si(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (me(t))
    a = Sa(t, n.props.value) > -1;
  else if (kl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = tl(t, _s(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const Xs = {
  created(e, { value: t }, l) {
    e.checked = tl(t, l.props.value), e[mt] = zt(l), Et(e, "change", () => {
      e[mt](yl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[mt] = zt(n), t !== l && (e.checked = tl(t, n.props.value));
  }
}, He = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = kl(t);
    Et(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? sn(yl(s)) : yl(s)
      );
      e[mt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, In(() => {
        e._assigning = !1;
      });
    }), e[mt] = zt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    $i(e, t);
  },
  beforeUpdate(e, t, l) {
    e[mt] = zt(l);
  },
  updated(e, { value: t }) {
    e._assigning || $i(e, t);
  }
};
function $i(e, t) {
  const l = e.multiple, n = me(t);
  if (!(l && !n && !kl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = yl(s);
      if (l)
        if (n) {
          const r = typeof o;
          r === "string" || r === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = Sa(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (tl(yl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function yl(e) {
  return "_value" in e ? e._value : e.value;
}
function _s(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Ys = {
  created(e, t, l) {
    Yl(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    Yl(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    Yl(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    Yl(e, t, l, n, "updated");
  }
};
function bu(e, t) {
  switch (e) {
    case "SELECT":
      return He;
    case "TEXTAREA":
      return je;
    default:
      switch (t) {
        case "checkbox":
          return gl;
        case "radio":
          return Xs;
        default:
          return je;
      }
  }
}
function Yl(e, t, l, n, a) {
  const s = bu(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const ku = ["ctrl", "shift", "alt", "meta"], wu = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => ku.some((l) => e[`${l}Key`] && !t.includes(l))
}, xe = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = wu[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Cu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ht = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = Rt(a.key);
    if (t.some(
      (s) => s === i || Cu[s] === i
    ))
      return e(a);
  }));
}, Su = /* @__PURE__ */ Je({ patchProp: pu }, lu);
let xi;
function $u() {
  return xi || (xi = Vr(Su));
}
const Rn = ((...e) => {
  const t = $u().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Vu(n);
    if (!a) return;
    const i = t._component;
    !be(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, xu(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function xu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Vu(e) {
  return Le(e) ? document.querySelector(e) : e;
}
const Pu = ["width", "height"], Tu = ["innerHTML"], Ou = ["href"], yt = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (d(), f("svg", {
      "aria-hidden": "true",
      width: e.size,
      height: e.size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }, [
      te(t) ? (d(), f("g", {
        key: 0,
        innerHTML: te(t)[e.name]
      }, null, 8, Tu)) : (d(), f("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Ou))
    ], 8, Pu));
  }
}, Iu = { class: "dt-photo" }, Eu = ["src", "alt"], Vi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = U(!1);
    return Ne(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (d(), f("span", Iu, [
      e.src && !l.value ? (d(), f("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, Eu)) : (d(), pe(yt, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Au(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = ft(l), o = t.filter((p) => p.searchable !== !1), r = [];
  for (const { key: p, type: h } of t) {
    const y = n[p];
    if (y != null) {
      if (h === "number" || h === "date") {
        const g = h === "number" ? (w) => Number(
          String(w).replace(/[۰-۹٠-٩]/g, (I) => I.charCodeAt(0) & 15)
        ) : String;
        for (const w of ["min", "max"]) {
          if (y[w] == null || y[w] === "") continue;
          const I = g(y[w]);
          r.push(
            (P) => P[p] != null && P[p] !== "" && (w === "min" ? g(P[p]) >= I : g(P[p]) <= I)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const g = new Set(y);
          r.push((w) => g.has(w[p]));
        }
      } else if (ft(y)) {
        const g = ft(y);
        r.push((w) => ft(w[p]).includes(g));
      }
    }
  }
  const u = s || r.length ? e.filter(
    (p) => r.every((h) => h(p)) && (!s || o.some((h) => ft(p[h.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((p, h) => {
    for (const { key: y, desc: g } of a) {
      const w = p[y], I = h[y];
      if (w == null && I == null) continue;
      if (w == null || I == null) return w == null ? 1 : -1;
      const P = typeof w == "number" && typeof I == "number" ? w - I : c(w, I);
      if (P) return g ? -P : P;
    }
    return 0;
  });
}
function Uu(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Mu(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function Ru(e, t) {
  const l = (a) => {
    let i = String(a ?? "");
    return typeof a != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, n = (a) => a.map(l).join(",");
  return "\uFEFF" + [
    n(t.map((a) => a.label)),
    ...e.map((a) => n(t.map((i) => a[i.key])))
  ].join(`\r
`);
}
function Zl(e, t = {}) {
  const l = e.map((i) => i.key), n = (i) => Array.isArray(i) ? [...new Set(i.filter((s) => l.includes(s)))] : [], a = n(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...n(t == null ? void 0 : t.order), ...l])],
    hidden: a.length === l.length ? [] : a,
    pin: l.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((i) => {
        var s;
        return [
          i.key,
          Math.min(
            600,
            Math.max(100, Number((s = t == null ? void 0 : t.widths) == null ? void 0 : s[i.key]) || i.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const ll = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return ae(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && ae(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => n("dismiss")
        },
        "×"
      )
    ]
  );
};
ll.props = { tone: String, toast: Boolean };
ll.emits = ["dismiss"];
const ca = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ae("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ae("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ae("span", { class: e ? "ck-hidden" : "" }, t)
]);
ca.props = { skeleton: Boolean, label: String };
const La = ({ title: e }, { slots: t }) => {
  var l, n;
  return ae("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ae("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
La.props = ["title"];
const Fa = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (r, u) => ae(
    "button",
    {
      type: "button",
      "aria-label": u || (a === "fa" ? "صفحهٔ " : "Page ") + r.toLocaleString(a),
      disabled: r < 1 || r > t || l && !!u && r === e,
      "aria-current": !u && e === r ? "page" : void 0,
      onClick: () => i("update:modelValue", r)
    },
    u || r.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ae("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (r, u) => s(o + u)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
Fa.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Fa.emits = ["update:modelValue"];
const ju = ["aria-labelledby"], Nu = { class: "between" }, Du = ["id"], Wt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = $t(e, "modelValue"), l = U(), n = Hl();
    let a;
    return Ua(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Ne(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (d(), f("dialog", {
      ref_key: "el",
      ref: l,
      class: Qe(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": te(n),
      onClose: s[2] || (s[2] = (o) => {
        var r;
        t.value = !1, (r = te(a)) == null || r.focus();
      }),
      onClick: s[3] || (s[3] = xe((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", Nu, [
          v("h2", { id: te(n) }, m(e.title), 9, Du),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = xe((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = xe(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        at(i.$slots, "default")
      ])
    ], 42, ju));
  }
}, qu = { class: "ck-search" }, Lu = ["aria-label", "placeholder", "onKeydown"], Fu = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ct({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = U(l.value);
    let a;
    Ne(l, (r) => {
      clearTimeout(a), n.value = r;
    });
    function i() {
      clearTimeout(a), l.value = n.value;
    }
    function s() {
      n.value = "", i();
    }
    function o() {
      clearTimeout(a), a = setTimeout(i, t.delay);
    }
    return wl(() => clearTimeout(a)), (r, u) => (d(), f("label", qu, [
      at(r.$slots, "default"),
      ve(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Ht(xe(i, ["prevent"]), ["enter"]),
          Ht(xe(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Lu), [
        [je, n.value]
      ])
    ]));
  }
}, Bu = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], zu = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ie = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: "primary" },
    variant: { default: "solid" },
    size: { default: "md" },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, l) => (d(), f("button", {
      type: e.type,
      class: Qe(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (d(), f("span", zu)) : at(t.$slots, "icon", { key: 1 }),
      at(t.$slots, "default")
    ], 10, Bu));
  }
}, Hu = ["for"], Ku = { class: "ck-entry" }, Wu = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Ju = ["disabled"], Gu = ["aria-label", "disabled"], Xu = ["aria-label", "aria-multiselectable", "aria-busy", "id"], _u = ["role", "aria-label"], Yu = { key: 0 }, Zu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Qu = { "aria-hidden": "true" }, ed = {
  key: 0,
  role: "status"
}, td = {
  key: 0,
  class: "ck-chips"
}, ld = ["disabled", "aria-label", "onClick"], nd = {
  key: 1,
  "aria-live": "polite"
}, ml = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ct({
    label: { type: String, required: !0 },
    options: { type: Array, required: !0 },
    required: Boolean,
    multiple: Boolean,
    searchable: Boolean,
    grouped: Boolean,
    clearable: Boolean,
    disabled: Boolean,
    loading: Boolean,
    max: Number,
    placeholder: { default: "انتخاب کنید" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = $t(e, "modelValue"), a = t, i = Hl(), s = U(), o = U(), r = U(!1), u = U(""), c = U(-1), p = se(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), h = se(
      () => l.options.map(
        (L) => typeof L == "string" ? { value: L, label: L } : L
      )
    ), y = se(
      () => new Map(h.value.map((L) => [L.value, L.label]))
    ), g = se(
      () => h.value.map((L) => {
        const B = l.grouped ? L.group || "سایر" : "";
        return {
          item: L,
          key: B,
          term: ft(L.label + " " + B + " " + (L.keywords || ""))
        };
      })
    ), w = se(() => {
      const L = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const B = ft(u.value);
      for (const { item: Y, key: W, term: N } of g.value)
        N.includes(B) && (L.has(W) || L.set(W, []), L.get(W).push(Y));
      let H = 0;
      return Array.from(L, ([Y, W]) => ({
        name: Y,
        rows: W.map((N) => ({ ...N, index: H++ }))
      }));
    }), I = se(() => w.value.flatMap((L) => L.rows)), P = (L) => p.value.includes(L.value), j = (L) => L.disabled || !P(L) && l.multiple && l.max != null && p.value.length >= l.max, D = se(() => I.value.filter((L) => !j(L)));
    function T(L) {
      c.value = L, In(
        () => {
          var B, H;
          return (H = (B = s.value) == null ? void 0 : B.querySelector('[data-active="true"]')) == null ? void 0 : H.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function J() {
      var L;
      T(((L = D.value.find(P) || D.value[0]) == null ? void 0 : L.index) ?? -1);
    }
    Ne(D, () => {
      r.value && J();
    }), Ne(u, (L) => a("search", L)), Ne(
      () => l.disabled,
      (L) => {
        L && _();
      }
    );
    function F() {
      l.disabled || r.value || (r.value = !0, J());
    }
    function _() {
      r.value = !1, u.value = "", c.value = -1;
    }
    function de(L) {
      n.value = p.value.filter((B) => B !== L), o.value.focus();
    }
    function fe(L) {
      !L || j(L) || (l.multiple ? (P(L) ? de(L.value) : n.value = [...p.value, L.value], u.value = "") : (n.value = L.value, _()), o.value.focus());
    }
    function ye(L) {
      if (L.isComposing) return;
      if (L.key === "Backspace" && l.multiple && !u.value && p.value.length) {
        L.preventDefault(), de(p.value.at(-1));
        return;
      }
      if (L.key === "Escape" && r.value) {
        L.preventDefault(), L.stopPropagation(), _();
        return;
      }
      if (L.key === "Tab") {
        _();
        return;
      }
      if (L.key === "Enter" || !l.searchable && L.key === " ") {
        L.preventDefault(), r.value ? fe(I.value[c.value]) : F();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(L.key) || l.searchable && ["Home", "End"].includes(L.key) && u.value)
        return;
      L.preventDefault();
      const B = D.value, H = r.value;
      if (F(), !B.length) return;
      const Y = B.findIndex((N) => N.index === c.value), W = L.key === "Home" ? 0 : L.key === "End" ? B.length - 1 : H ? (Y + (L.key === "ArrowDown" ? 1 : -1) + B.length) % B.length : L.key === "ArrowUp" ? B.length - 1 : Math.max(Y, 0);
      T(B[W].index);
    }
    function Ce(L) {
      var B;
      !s.value.contains(L.target) && !((B = s.value.closest("dialog")) != null && B.contains(L.target)) && _();
    }
    return Nt(() => document.addEventListener("pointerdown", Ce)), wl(() => document.removeEventListener("pointerdown", Ce)), (L, B) => (d(), f("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: B[5] || (B[5] = (H) => {
        s.value.contains(H.relatedTarget) || _();
      })
    }, [
      v("label", { for: te(i) }, m(e.label), 9, Hu),
      v("div", Ku, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !p.value.some((H) => H != null && H !== ""),
          id: te(i),
          "aria-expanded": r.value,
          "aria-controls": te(i) + "-list",
          "aria-activedescendant": r.value && c.value >= 0 ? te(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : y.value.get(n.value) ?? n.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ye,
          onClick: F,
          onInput: B[0] || (B[0] = (H) => {
            F(), u.value = H.target.value;
          })
        }, null, 40, Wu),
        e.clearable && p.value.length ? (d(), f("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: B[1] || (B[1] = (H) => {
            n.value = e.multiple ? [] : null, _(), o.value.focus();
          })
        }, " × ", 8, Ju)) : R("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: B[2] || (B[2] = xe(() => {
          }, ["prevent"])),
          onClick: B[3] || (B[3] = (H) => {
            o.value.focus(), r.value ? _() : F();
          })
        }, " ⌄ ", 40, Gu)
      ]),
      ve(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: te(i) + "-list",
        onMousedown: B[4] || (B[4] = xe(() => {
        }, ["prevent"]))
      }, [
        (d(!0), f(z, null, oe(w.value, (H) => (d(), f("div", {
          key: H.name,
          role: H.name ? "group" : void 0,
          "aria-label": H.name || void 0
        }, [
          H.name ? (d(), f("strong", Yu, m(H.name), 1)) : R("", !0),
          (d(!0), f(z, null, oe(H.rows, (Y) => (d(), f("div", {
            key: Y.value,
            role: "option",
            id: te(i) + "-opt" + Y.index,
            "aria-selected": P(Y),
            "aria-disabled": !!j(Y),
            "data-active": c.value === Y.index,
            onClick: (W) => fe(Y)
          }, [
            X(m(Y.label), 1),
            v("span", Qu, m(P(Y) ? "✓" : ""), 1)
          ], 8, Zu))), 128))
        ], 8, _u))), 128)),
        I.value.length ? R("", !0) : (d(), f("p", ed, m(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Xu), [
        [da, r.value]
      ]),
      e.multiple && p.value.length ? (d(), f("div", td, [
        (d(!0), f(z, null, oe(p.value, (H) => (d(), f("span", {
          class: "pill",
          key: H
        }, [
          X(m(y.value.get(H) ?? H), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(H) ?? H),
            onClick: (Y) => de(H)
          }, " × ", 8, ld)
        ]))), 128))
      ])) : R("", !0),
      e.multiple && e.max != null ? (d(), f("small", nd, m(p.value.length) + " از " + m(e.max) + " انتخاب شده", 1)) : R("", !0)
    ], 544));
  }
}, Ft = 864e5, ad = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), id = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), ol = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function jn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    ad.formatToParts(e * Ft).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const fa = (e) => new Date(e * Ft).toISOString().slice(0, 10), Ql = (e) => Date.parse(e + "T00:00:00Z") / Ft;
function Gn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Ft;
}
function sd(e) {
  const { year: t, month: l, date: n } = jn(e);
  return ol(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function Nn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Ft;
  return l - jn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Pi = Nn(1200), Ti = Nn(1600) - 1, Xn = (e) => (e % 7 + 12) % 7;
function Zs(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function od(e) {
  const t = Zs(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = Nn(l, n) + a - 1;
  return jn(i).month === n ? i : null;
}
const rd = { months: id, parts: jn, start: Nn, display: sd, parse: od }, Qs = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Ft);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Ft;
  },
  display(e) {
    return ol(fa(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Zs(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Ft;
    return Qs.parts(i).month === n ? i : null;
  }
}, ud = { class: "ck-field" }, dd = ["for"], cd = { class: "ck-date" }, fd = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], vd = ["aria-label", "disabled"], md = ["id"], hd = ["aria-label"], pd = { class: "between" }, gd = { class: "ck-month" }, yd = ["disabled"], bd = ["value"], kd = ["value", "disabled"], wd = ["value"], Cd = ["value"], Sd = ["disabled"], $d = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], xd = { class: "ck-actions" }, Vd = ["disabled"], gn = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ct({
    label: { default: "تاریخ" },
    calendar: { default: "persian" },
    min: String,
    max: String,
    required: Boolean,
    disabled: Boolean
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = se(
      () => t.calendar === "gregory" ? Qs : rd
    ), n = (E) => l.value.parts(E), a = (E, V) => l.value.start(E, V), i = (E) => l.value.display(E), s = (E) => l.value.parse(E), o = se(() => l.value.months), r = $t(e, "modelValue"), u = Hl(), c = U(), p = U(), h = U(""), y = U(""), g = U(Gn()), w = U(Gn()), I = se(
      () => t.min ? Math.max(Pi, Ql(t.min)) : Pi
    ), P = se(
      () => t.max ? Math.min(Ti, Ql(t.max)) : Ti
    ), j = se(() => r.value ? Ql(r.value) : null), D = se(() => n(g.value)), T = se(() => a(D.value.year, D.value.month)), J = se(
      () => D.value.month === 12 ? a(D.value.year + 1) : a(D.value.year, D.value.month + 1)
    ), F = se(
      () => Array.from(
        { length: Math.max(0, n(P.value).year - n(I.value).year + 1) },
        (E, V) => n(I.value).year + V
      )
    );
    function _(E) {
      return E >= I.value && E <= P.value;
    }
    function de(E = "") {
      var V;
      y.value = E, (V = p.value) == null || V.setCustomValidity(E);
    }
    function fe(E) {
      de(
        E == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : _(E) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ne(
      [r, p, l],
      ([E]) => {
        const V = E ? Ql(E) : null;
        h.value = V === null ? "" : Number.isFinite(V) ? i(V) : E, E ? fe(V) : de();
      },
      { immediate: !0 }
    ), Ne([I, P], () => fe(s(h.value)));
    function ye() {
      const E = s(h.value);
      fe(E), y.value || (r.value = E === null ? "" : fa(E), E !== null && (h.value = i(E)));
    }
    function Ce(E) {
      _(E) && (r.value = fa(E), h.value = i(E), de(), c.value.close());
    }
    function L() {
      h.value = "", r.value = "", de(), c.value.close(), p.value.focus();
    }
    function B(E, V = !0) {
      g.value = Math.max(I.value, Math.min(P.value, E)), V && In(() => {
        var S;
        return (S = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : S.focus();
      });
    }
    function H() {
      w.value = Gn(), c.value.showModal(), B(Number.isFinite(j.value) ? j.value : w.value);
    }
    function Y(E, V, S = !1) {
      const le = V === 12 ? a(E + 1) : a(E, V + 1);
      B(Math.min(a(E, V) + D.value.date - 1, le - 1), S);
    }
    function W(E, V = !1) {
      const { year: S, month: le } = n(E > 0 ? J.value : T.value - 1);
      Y(S, le, V);
    }
    function N(E) {
      const V = g.value, S = getComputedStyle(c.value).direction === "rtl", le = {
        ArrowLeft: S ? 1 : -1,
        ArrowRight: S ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -Xn(V),
        End: 6 - Xn(V)
      }[E.key];
      if (le !== void 0) B(V + le);
      else if (["PageUp", "PageDown"].includes(E.key)) {
        const ke = E.key === "PageUp" ? -1 : 1;
        E.shiftKey ? Y(D.value.year + ke, D.value.month, !0) : W(ke, !0);
      } else return;
      E.preventDefault();
    }
    return (E, V) => (d(), f("div", ud, [
      v("label", { for: te(u) }, m(e.label), 9, dd),
      v("div", cd, [
        ve(v("input", {
          ref_key: "input",
          ref: p,
          id: te(u),
          "onUpdate:modelValue": V[0] || (V[0] = (S) => h.value = S),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": te(u) + "hint",
          onInput: V[1] || (V[1] = (S) => de()),
          onInvalid: V[2] || (V[2] = (S) => fe(s(h.value))),
          onBlur: ye,
          onKeydown: [
            Ht(xe(ye, ["prevent"]), ["enter"]),
            Ht(xe(H, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, fd), [
          [je, h.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || I.value > P.value,
          onClick: H
        }, [...V[10] || (V[10] = [
          v("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            v("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            v("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, vd)
      ]),
      v("small", {
        id: te(u) + "hint",
        "aria-live": "polite",
        class: Qe({ "ck-error": y.value })
      }, m(y.value || "سال / ماه / روز"), 11, md),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: V[9] || (V[9] = xe((S) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", pd, [
            v("strong", null, m(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: V[3] || (V[3] = (S) => c.value.close())
            }, " × ")
          ]),
          v("div", gd, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: T.value <= I.value,
              onClick: V[4] || (V[4] = (S) => W(-1))
            }, " ‹ ", 8, yd),
            v("select", {
              "aria-label": "ماه",
              value: D.value.month,
              onChange: V[5] || (V[5] = (S) => Y(D.value.year, +S.target.value))
            }, [
              (d(!0), f(z, null, oe(o.value, (S, le) => (d(), f("option", {
                key: S,
                value: le + 1,
                disabled: le + 1 < (D.value.year === n(I.value).year ? n(I.value).month : 1) || le + 1 > (D.value.year === n(P.value).year ? n(P.value).month : 12)
              }, m(S), 9, kd))), 128))
            ], 40, bd),
            v("select", {
              "aria-label": "سال",
              value: D.value.year,
              onChange: V[6] || (V[6] = (S) => Y(+S.target.value, D.value.month))
            }, [
              (d(!0), f(z, null, oe(F.value, (S) => (d(), f("option", {
                key: S,
                value: S
              }, m(te(ol)(S)), 9, Cd))), 128))
            ], 40, wd),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: J.value > P.value,
              onClick: V[7] || (V[7] = (S) => W(1))
            }, " › ", 8, Sd)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: N
          }, [
            (d(), f(z, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (S) => v("small", { key: S }, m(S), 1)), 64)),
            (d(!0), f(z, null, oe(te(Xn)(T.value), (S) => (d(), f("span", {
              key: "pad" + S
            }))), 128)),
            (d(!0), f(z, null, oe(J.value - T.value, (S) => (d(), f("button", {
              type: "button",
              key: S,
              "aria-label": te(ol)(S) + " " + o.value[D.value.month - 1] + " " + te(ol)(D.value.year),
              tabindex: T.value + S - 1 === g.value ? 0 : -1,
              disabled: !_(T.value + S - 1),
              "aria-current": T.value + S - 1 === w.value ? "date" : void 0,
              "aria-pressed": T.value + S - 1 === j.value,
              onClick: (le) => Ce(T.value + S - 1)
            }, m(te(ol)(S)), 9, $d))), 128))
          ], 32),
          v("div", xd, [
            v("button", {
              type: "button",
              disabled: !_(w.value),
              onClick: V[8] || (V[8] = (S) => Ce(w.value))
            }, " امروز", 8, Vd),
            e.required ? R("", !0) : (d(), f("button", {
              key: 0,
              type: "button",
              onClick: L
            }, " پاک کردن "))
          ])
        ])
      ], 8, hd)
    ]));
  }
}, Pd = { class: "ck-field" }, Td = ["for"], Od = ["aria-required", "id", "aria-describedby", "aria-invalid"], Id = ["value"], Ed = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ad = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ud = ["id"], Md = { key: 0 }, De = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ct({
    label: String,
    error: String,
    help: String,
    counter: Boolean,
    multiline: Boolean,
    options: Array
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = $t(e, "modelValue"), l = Hl();
    return (n, a) => (d(), f("div", Pd, [
      v("label", { for: te(l) }, m(e.label), 9, Td),
      e.options ? ve((d(), f("select", Lt({ key: 0 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (d(!0), f(z, null, oe(e.options, (i) => (d(), f("option", {
          key: i,
          value: i
        }, m(i), 9, Id))), 128))
      ], 16, Od)), [
        [He, t.value]
      ]) : e.multiline ? ve((d(), f("textarea", Lt({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Ed)), [
        [je, t.value]
      ]) : ve((d(), f("input", Lt({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Ad)), [
        [Ys, t.value]
      ]),
      v("small", {
        id: te(l) + "-hint",
        class: Qe({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        X(m(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (d(), f("span", Md, m(String(t.value ?? "").length) + " از " + m(n.$attrs.maxlength) + " نویسه", 1)) : R("", !0)
      ], 10, Ud)
    ]));
  }
}), Rd = { key: 1 }, jd = { class: "row" }, Nd = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = $t(e, "modelValue"), a = t, i = U({});
    Ne(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((r) => [
          r.key,
          JSON.parse(
            JSON.stringify(
              l.filters[r.key] ?? (r.options ? [] : ["number", "date"].includes(r.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [r, u] of Object.entries(i.value))
        u != null && (typeof u == "object" ? Object.values(u).some((c) => c != null && c !== "") : String(u).trim()) && (o[r] = u);
      a("apply", o), n.value = !1;
    }
    return (o, r) => (d(), pe(Wt, {
      title: "فیلتر ستون‌ها",
      drawer: "",
      modelValue: n.value,
      "onUpdate:modelValue": r[1] || (r[1] = (u) => n.value = u)
    }, {
      default: ue(() => [
        n.value ? (d(), f("form", {
          key: 0,
          class: "dt-form",
          onSubmit: xe(s, ["prevent"])
        }, [
          (d(!0), f(z, null, oe(e.columns, (u) => (d(), f(z, {
            key: u.key
          }, [
            u.options ? (d(), pe(ml, {
              key: 0,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (c) => i.value[u.key] = c,
              label: u.label,
              options: u.options,
              searchable: "",
              multiple: "",
              clearable: ""
            }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (d(), f("fieldset", Rd, [
              v("legend", null, m(u.label), 1),
              u.type === "date" ? (d(), f(z, { key: 0 }, [
                Q(gn, {
                  label: "از تاریخ",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (c) => i.value[u.key].min = c
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                Q(gn, {
                  label: "تا تاریخ",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (c) => i.value[u.key].max = c
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (d(), f(z, { key: 1 }, [
                Q(De, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (c) => i.value[u.key].min = c
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                Q(De, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (c) => i.value[u.key].max = c
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (d(), pe(De, {
              key: 2,
              label: u.label,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (c) => i.value[u.key] = c
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          v("div", jd, [
            Q(Ie, { type: "submit" }, {
              default: ue(() => [...r[2] || (r[2] = [
                X("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            Q(Ie, {
              variant: "ghost",
              onClick: r[0] || (r[0] = (u) => {
                a("apply", {}), n.value = !1;
              })
            }, {
              default: ue(() => [...r[3] || (r[3] = [
                X("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : R("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Dd = ["data-view", "data-density"], qd = { class: "dt-head" }, Ld = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Fd = ["title", "aria-label", "aria-pressed", "onClick"], Bd = {
  key: 0,
  class: "dt-tools dt-primary"
}, zd = { key: 0 }, Hd = ["aria-expanded"], Kd = {
  key: 1,
  class: "dt-tools"
}, Wd = ["onClick"], Jd = {
  key: 2,
  class: "dt-tools dt-selection"
}, Gd = {
  key: 3,
  class: "dt-cardtools"
}, Xd = { key: 0 }, _d = ["disabled", "checked", "indeterminate"], Yd = ["value"], Zd = ["onClick"], Qd = {
  key: 4,
  class: "dt-records"
}, ec = { class: "dt-record-top" }, tc = ["type", "name", "aria-label", "checked", "onChange"], lc = { class: "dt-record-title" }, nc = ["aria-expanded", "onClick"], ac = {
  key: 1,
  class: "dt-description"
}, ic = ["aria-label", "aria-busy"], sc = ["aria-label"], oc = {
  key: 0,
  style: { width: "48px" }
}, rc = {
  key: 1,
  style: { width: "48px" }
}, uc = {
  key: 0,
  scope: "col"
}, dc = ["disabled", "checked", "indeterminate"], cc = {
  key: 1,
  class: "ck-hidden"
}, fc = {
  key: 1,
  scope: "col"
}, vc = ["aria-sort"], mc = ["onClick", "title"], hc = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], pc = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, gc = { key: 0 }, yc = { key: 0 }, bc = ["type", "name", "aria-label", "checked", "onChange"], kc = { key: 1 }, wc = ["aria-label", "aria-expanded", "onClick"], Cc = {
  key: 2,
  class: "dt-actions"
}, Sc = { key: 0 }, $c = ["colspan"], xc = {
  key: 6,
  class: "dt-message"
}, Vc = {
  key: 7,
  class: "dt-message"
}, Pc = {
  key: 8,
  class: "dt-message"
}, Tc = {
  key: 9,
  class: "dt-foot"
}, Oc = { key: 0 }, Ic = ["value"], Ec = { "aria-live": "polite" }, Ac = { class: "dt-form" }, Uc = { key: 0 }, Mc = { key: 1 }, Rc = ["checked", "disabled", "onChange"], jc = ["aria-pressed", "aria-label", "onClick"], Nc = ["disabled", "aria-label", "onClick"], Dc = ["disabled", "aria-label", "onClick"], qc = { key: 2 }, Wl = {
  __name: "DataTable",
  props: /* @__PURE__ */ ct({
    actionWidth: { type: Number, default: 96 },
    imageKey: String,
    imageAltKey: String,
    views: { default: () => ["table"] },
    columns: { type: Array, required: !0 },
    rows: { type: Array, default: () => [] },
    title: { default: "جدول" },
    rowKey: { default: "id" },
    features: { default: () => ({}) },
    sizes: { default: () => [10, 25, 50] },
    storageKey: String,
    loadPage: Function,
    loading: Boolean,
    error: String,
    locale: { default: "fa" },
    delay: { default: 250 }
  }, {
    selected: { default: () => [] },
    selectedModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = $t(e, "selected"), i = se(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = U(!1), o = Hl(), r = U(1), u = U(l.sizes[0]), c = U(""), p = U({}), h = U([]), y = U(/* @__PURE__ */ new Set()), g = U(!1), w = U(!1), I = Vl({ rows: [], total: 0 }), P = U(!1), j = U(!1), D = U(0), T = se(() => l.loading || P.value), J = se(
      () => l.error || (j.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), F = (G) => G.toLocaleString(l.locale), _ = (G) => G[l.rowKey], de = se(
      () => l.columns.filter((G) => G.filterable !== !1)
    ), fe = se((G) => {
      const q = {
        locale: l.locale,
        search: i.value.search ? c.value : "",
        sort: i.value.sort ? h.value : [],
        filters: i.value.filters ? { ...p.value } : {}
      };
      return G && G.search === q.search && G.locale === q.locale && JSON.stringify(G.sort) === JSON.stringify(q.sort) && JSON.stringify(G.filters) === JSON.stringify(q.filters) ? G : q;
    }), ye = se(() => i.value.pagination ? u.value : 0);
    Ne(
      [fe, ye],
      () => {
        r.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), Ne(
      () => l.sizes,
      (G) => {
        G.includes(u.value) || (u.value = G[0]);
      }
    ), Ne(
      () => i.value.selection,
      () => a.value = []
    ), Ne(
      () => i.value.multiSort,
      (G) => {
        G || (h.value = h.value.slice(0, 1));
      }
    );
    const Ce = se(
      () => l.loadPage ? I.value.rows : Au(l.rows, l.columns, fe.value)
    ), L = se(
      () => l.loadPage ? I.value.total : Ce.value.length
    ), B = se(
      () => ye.value ? Math.max(1, Math.ceil(L.value / ye.value)) : 1
    );
    Ne([r], () => y.value.clear()), Ne(B, (G) => {
      r.value > G && (r.value = G);
    });
    const H = se(
      () => l.loadPage ? Ce.value : Uu(Ce.value, r.value, ye.value)
    );
    Ne(H, (G) => n("visible", G), { immediate: !0 }), Ne(
      [() => l.loadPage, fe, r, ye, D],
      async ([G, q, x, ce], Be, xt) => {
        if (P.value = !1, j.value = !1, !G) return;
        const Me = new AbortController();
        xt(() => Me.abort()), P.value = !0;
        try {
          const ze = await G(
            {
              ...q,
              sort: JSON.parse(JSON.stringify(q.sort)),
              filters: JSON.parse(JSON.stringify(q.filters)),
              page: x,
              size: ce
            },
            Me.signal
          );
          if (Me.signal.aborted) return;
          if (!Array.isArray(ze.rows) || !Number.isSafeInteger(ze.total) || ze.total < 0)
            throw Error("Invalid page");
          I.value = ze, n("loaded", ze.total);
        } catch (ze) {
          Me.signal.aborted || (j.value = !0, n("load-error", ze));
        } finally {
          Me.signal.aborted || (P.value = !1);
        }
      },
      { immediate: !0 }
    );
    function Y() {
      D.value++, n("retry");
    }
    const W = se(() => new Set(a.value)), N = se(
      () => H.value.filter((G) => W.value.has(_(G))).length
    );
    function E(G) {
      const q = new Set(a.value);
      for (const x of H.value)
        G ? q.add(_(x)) : q.delete(_(x));
      a.value = [...q];
    }
    function V(G, q) {
      const x = _(G);
      a.value = i.value.selection === "single" ? [x] : q ? [...a.value, x] : a.value.filter((ce) => ce !== x);
    }
    function S(G) {
      y.value.has(G) ? y.value.delete(G) : y.value.add(G);
    }
    const le = se(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), ke = U(!0);
    function st() {
      try {
        return le.value ? JSON.parse(localStorage.getItem(le.value)) : null;
      } catch {
        return ke.value = !1, null;
      }
    }
    const qe = st();
    l.sizes.includes(qe == null ? void 0 : qe.size) && (u.value = qe.size);
    const Se = U(Zl(l.columns, qe));
    Ne(le, () => {
      ke.value = !0;
      const G = st();
      Se.value = Zl(l.columns, G), u.value = l.sizes.includes(G == null ? void 0 : G.size) ? G.size : l.sizes[0];
    }), Ne(
      () => l.columns,
      (G) => Se.value = Zl(G, Se.value)
    );
    const ot = U(!1);
    Ne(
      [Se, u, ot],
      ([G, q, x]) => {
        if (le.value && !x)
          try {
            localStorage.setItem(le.value, JSON.stringify({ ...G, size: q })), ke.value = !0;
          } catch {
            ke.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ae = se(
      () => ["density", "hide", "reorder", "pin"].some((G) => i.value[G])
    ), Fe = se(() => new Map(l.columns.map((G) => [G.key, G]))), lt = se(() => i.value.pin ? Se.value.pin : null), Ue = se(() => (i.value.reorder ? Se.value.order : [...Fe.value.keys()]).filter((q) => !i.value.hide || !Se.value.hidden.includes(q)).map((q) => Fe.value.get(q)).sort((q, x) => +(x.key === lt.value) - +(q.key === lt.value))), nl = se(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function k(G, q) {
      const x = Se.value.order;
      x.splice(G + q, 0, ...x.splice(G, 1));
    }
    function C(G) {
      return i.value.resize ? Se.value.widths[G.key] : G.width || 150;
    }
    function b(G, q) {
      Se.value.widths[G.key] = Math.max(100, Math.min(600, q));
    }
    function $(G) {
      return getComputedStyle(G).direction === "rtl";
    }
    function O(G, q) {
      const x = G.currentTarget, ce = $(x) ? -1 : 1, Be = C(q), xt = G.clientX;
      x.setPointerCapture(G.pointerId), ot.value = !0, x.onpointermove = (Me) => b(q, Be + ce * (Me.clientX - xt)), x.onlostpointercapture = () => {
        x.onpointermove = null, ot.value = !1;
      };
    }
    function M(G) {
      return fe.value.sort.find((q) => q.key === G.key);
    }
    function K(G, q) {
      h.value = Mu(
        h.value,
        G.key,
        i.value.multiSort && (q.shiftKey || s.value)
      );
    }
    function ee() {
      const G = Ru(
        l.loadPage ? H.value : Ce.value,
        Ue.value.filter((x) => x.exportable !== !1)
      ), q = document.createElement("a");
      q.href = URL.createObjectURL(
        new Blob([G], { type: "text/csv;charset=utf-8" })
      ), q.download = l.title + ".csv", q.click(), setTimeout(() => URL.revokeObjectURL(q.href), 1e3);
    }
    const Z = U(), A = U(!1), ie = U(""), ne = U(!1), re = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, he = se(
      () => l.views.includes(ie.value) ? ie.value : A.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let we;
    Nt(() => {
      l.views.length > 1 && (we = new ResizeObserver(
        ([G]) => A.value = G.contentRect.width < 580
      ), we.observe(Z.value));
    }), wl(() => we == null ? void 0 : we.disconnect());
    const Oe = se(() => l.imageKey && i.value.images !== !1), $e = U("");
    return (G, q) => (d(), f("section", {
      ref_key: "host",
      ref: Z,
      class: Qe(["dt", { "dt-more": ne.value }]),
      "data-view": he.value,
      "data-density": i.value.density ? Se.value.density : "normal"
    }, [
      v("div", qd, [
        v("h2", null, [
          X(m(e.title) + " ", 1),
          v("small", null, m(F(L.value)), 1)
        ]),
        e.views.length > 1 ? (d(), f("div", Ld, [
          (d(!0), f(z, null, oe(e.views, (x) => (d(), f("button", {
            type: "button",
            key: x,
            title: re[x][0],
            "aria-label": re[x][0],
            "aria-pressed": he.value === x,
            onClick: (ce) => ie.value = x
          }, [
            Q(yt, {
              name: re[x][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, m(re[x][0]), 1)
          ], 8, Fd))), 128))
        ])) : R("", !0),
        at(G.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || Ae.value || i.value.csv || i.value.multiSort && i.value.sort ? (d(), f("div", Bd, [
        i.value.search ? (d(), pe(Fu, {
          key: 0,
          delay: e.delay,
          modelValue: c.value,
          "onUpdate:modelValue": q[0] || (q[0] = (x) => c.value = x),
          label: "جست‌وجو در " + e.title
        }, {
          default: ue(() => [
            Q(yt, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : R("", !0),
        i.value.filters ? (d(), pe(Ie, {
          key: 1,
          size: "sm",
          variant: "outline",
          onClick: q[1] || (q[1] = (x) => w.value = !0)
        }, {
          default: ue(() => [
            Q(yt, {
              name: "funnel",
              size: 16
            }),
            q[20] || (q[20] = X("فیلتر ", -1)),
            Object.keys(p.value).length ? (d(), f("span", zd, m(F(Object.keys(p.value).length)), 1)) : R("", !0)
          ]),
          _: 1
        })) : R("", !0),
        Ae.value || i.value.csv || i.value.sort && i.value.multiSort ? (d(), f("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": ne.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: q[2] || (q[2] = (x) => ne.value = !ne.value)
        }, [
          Q(yt, { name: "ellipsis" })
        ], 8, Hd)) : R("", !0),
        i.value.sort && i.value.multiSort ? (d(), pe(Ie, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: q[3] || (q[3] = (x) => s.value = !s.value)
        }, {
          default: ue(() => [
            Q(yt, {
              name: "list-filter",
              size: 16
            }),
            q[21] || (q[21] = X("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])) : R("", !0),
        Ae.value ? (d(), pe(Ie, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          onClick: q[4] || (q[4] = (x) => g.value = !0)
        }, {
          default: ue(() => [
            Q(yt, {
              name: "sliders-horizontal",
              size: 16
            }),
            q[22] || (q[22] = X("نمایش", -1))
          ]),
          _: 1
        })) : R("", !0),
        i.value.csv ? (d(), pe(Ie, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: T.value || !!J.value || !H.value.length,
          onClick: ee
        }, {
          default: ue(() => [
            Q(yt, {
              name: "download",
              size: 16
            }),
            X(m(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])) : R("", !0)
      ])) : R("", !0),
      Object.keys(fe.value.filters).length ? (d(), f("div", Kd, [
        (d(!0), f(z, null, oe(Object.keys(fe.value.filters), (x) => {
          var ce;
          return d(), f("button", {
            type: "button",
            class: "pill",
            key: x,
            onClick: (Be) => delete p.value[x]
          }, m((ce = Fe.value.get(x)) == null ? void 0 : ce.label) + " × ", 9, Wd);
        }), 128))
      ])) : R("", !0),
      a.value.length && i.value.selection ? (d(), f("div", Jd, [
        v("strong", null, m(F(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !T.value && !J.value ? at(G.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : R("", !0),
        v("button", {
          type: "button",
          onClick: q[5] || (q[5] = (x) => a.value = [])
        }, "لغو انتخاب")
      ])) : R("", !0),
      he.value !== "table" ? (d(), f("div", Gd, [
        i.value.selection === "multiple" ? (d(), f("label", Xd, [
          v("input", {
            type: "checkbox",
            disabled: T.value || !!J.value || !H.value.length,
            checked: !!H.value.length && N.value === H.value.length,
            indeterminate: N.value > 0 && N.value < H.value.length,
            onChange: q[6] || (q[6] = (x) => E(x.target.checked))
          }, null, 40, _d),
          q[23] || (q[23] = X(" انتخاب صفحه", -1))
        ])) : R("", !0),
        i.value.sort ? ve((d(), f("select", {
          key: 1,
          "aria-label": "مرتب‌سازی",
          "onUpdate:modelValue": q[7] || (q[7] = (x) => $e.value = x),
          onChange: q[8] || (q[8] = (x) => {
            $e.value ? K(Fe.value.get($e.value), x) : h.value = [], $e.value = "";
          })
        }, [
          q[24] || (q[24] = v("option", {
            disabled: "",
            value: ""
          }, "مرتب‌سازی", -1)),
          (d(!0), f(z, null, oe(Ue.value.filter((x) => x.sortable !== !1), (x) => (d(), f("option", {
            key: x.key,
            value: x.key
          }, m(x.label) + " " + m(M(x) ? M(x).desc ? "↓" : "↑" : ""), 9, Yd))), 128))
        ], 544)), [
          [He, $e.value]
        ]) : R("", !0),
        (d(!0), f(z, null, oe(fe.value.sort, (x) => (d(), f("button", {
          key: x.key,
          type: "button",
          class: "pill",
          onClick: (ce) => K(Fe.value.get(x.key), ce)
        }, m(Fe.value.get(x.key).label) + " " + m(x.desc ? "↓" : "↑"), 9, Zd))), 128)),
        fe.value.sort.length ? (d(), f("button", {
          key: 2,
          type: "button",
          onClick: q[9] || (q[9] = (x) => h.value = [])
        }, " پاک کردن ترتیب ")) : R("", !0)
      ])) : R("", !0),
      he.value !== "table" && !T.value && !J.value && H.value.length ? (d(), f("div", Qd, [
        (d(!0), f(z, null, oe(H.value, (x) => (d(), f("article", {
          key: _(x),
          class: Qe({ "dt-chosen": W.value.has(_(x)) })
        }, [
          v("div", ec, [
            i.value.selection ? (d(), f("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: te(o),
              "aria-label": "انتخاب " + _(x),
              checked: W.value.has(_(x)),
              onChange: (ce) => V(x, ce.target.checked)
            }, null, 40, tc)) : R("", !0),
            Oe.value ? (d(), pe(Vi, {
              key: 1,
              src: x[e.imageKey],
              alt: x[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : R("", !0),
            v("div", lc, [
              at(G.$slots, "heading", { row: x }, () => [
                v("bdi", null, m(x[Ue.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? at(G.$slots, "actions", {
              key: 2,
              row: x
            }) : R("", !0)
          ]),
          v("dl", null, [
            (d(!0), f(z, null, oe(Ue.value, (ce) => (d(), f("div", {
              key: ce.key
            }, [
              v("dt", null, m(ce.label), 1),
              v("dd", null, [
                at(G.$slots, "cell-" + ce.key, {
                  row: x,
                  value: x[ce.key]
                }, () => [
                  v("bdi", null, m(ce.format ? ce.format(x[ce.key]) : x[ce.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (d(), f("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(_(x)),
            onClick: (ce) => S(_(x))
          }, [
            X(m(y.value.has(_(x)) ? "بستن جزئیات" : "جزئیات"), 1),
            Q(yt, {
              name: "chevron-down",
              size: 15
            })
          ], 8, nc)) : R("", !0),
          i.value.details && y.value.has(_(x)) ? (d(), f("div", ac, [
            at(G.$slots, "details", { row: x })
          ])) : R("", !0)
        ], 2))), 128))
      ])) : R("", !0),
      he.value === "table" ? (d(), f("div", {
        key: 5,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": T.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: Qe({ "dt-sticky": i.value.sticky }),
          style: Qt({
            width: Ue.value.reduce((x, ce) => x + C(ce), nl.value * 48 + (i.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            i.value.selection ? (d(), f("col", oc)) : R("", !0),
            i.value.details ? (d(), f("col", rc)) : R("", !0),
            (d(!0), f(z, null, oe(Ue.value, (x) => (d(), f("col", {
              key: x.key,
              style: Qt({ width: C(x) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (d(), f("col", {
              key: 2,
              style: Qt({ width: e.actionWidth + "px" })
            }, null, 4)) : R("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              i.value.selection ? (d(), f("th", uc, [
                i.value.selection === "multiple" ? (d(), f("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: T.value || !!J.value || !H.value.length,
                  checked: !!H.value.length && N.value === H.value.length,
                  indeterminate: N.value > 0 && N.value < H.value.length,
                  onChange: q[10] || (q[10] = (x) => E(x.target.checked))
                }, null, 40, dc)) : (d(), f("span", cc, "انتخاب"))
              ])) : R("", !0),
              i.value.details ? (d(), f("th", fc, [...q[25] || (q[25] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : R("", !0),
              (d(!0), f(z, null, oe(Ue.value, (x) => {
                var ce;
                return d(), f("th", {
                  key: x.key,
                  scope: "col",
                  class: Qe({ "dt-pin": lt.value === x.key }),
                  "aria-sort": M(x) && ((ce = fe.value.sort[0]) == null ? void 0 : ce.key) === x.key ? M(x).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && x.sortable !== !1 ? (d(), f("button", {
                    key: 0,
                    type: "button",
                    onClick: (Be) => K(x, Be),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : x.label
                  }, [
                    X(m(x.label) + " ", 1),
                    v("span", null, m(M(x) ? M(x).desc ? "↓" : "↑" : "↕") + m(M(x) && h.value.length > 1 ? F(h.value.indexOf(M(x)) + 1) : ""), 1)
                  ], 8, mc)) : (d(), f(z, { key: 1 }, [
                    X(m(x.label), 1)
                  ], 64)),
                  i.value.resize && x.resizable !== !1 ? (d(), f("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + x.label,
                    "aria-valuenow": C(x),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: xe((Be) => O(Be, x), ["prevent"]),
                    onKeydown: [
                      Ht(xe((Be) => b(x, C(x) + ($(Be.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Ht(xe((Be) => b(x, C(x) + ($(Be.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, hc)) : R("", !0)
                ], 10, vc);
              }), 128)),
              i.value.actions ? (d(), f("th", pc, [...q[26] || (q[26] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : R("", !0)
            ])
          ]),
          !T.value && !J.value ? (d(), f("tbody", gc, [
            (d(!0), f(z, null, oe(H.value, (x) => (d(), f(z, {
              key: _(x)
            }, [
              v("tr", {
                class: Qe({ "dt-chosen": W.value.has(_(x)) })
              }, [
                i.value.selection ? (d(), f("td", yc, [
                  v("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: te(o),
                    "aria-label": "انتخاب " + _(x),
                    checked: W.value.has(_(x)),
                    onChange: (ce) => V(x, ce.target.checked)
                  }, null, 40, bc)
                ])) : R("", !0),
                i.value.details ? (d(), f("td", kc, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + _(x),
                    "aria-expanded": y.value.has(_(x)),
                    onClick: (ce) => S(_(x))
                  }, [
                    Q(yt, {
                      name: y.value.has(_(x)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, wc)
                ])) : R("", !0),
                (d(!0), f(z, null, oe(Ue.value, (ce) => (d(), f("td", {
                  key: ce.key,
                  class: Qe({ "dt-pin": lt.value === ce.key })
                }, [
                  Oe.value && ce.key === Ue.value[0].key ? (d(), pe(Vi, {
                    key: 0,
                    src: x[e.imageKey],
                    alt: x[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : R("", !0),
                  at(G.$slots, "cell-" + ce.key, {
                    row: x,
                    value: x[ce.key]
                  }, () => [
                    v("bdi", null, m(ce.format ? ce.format(x[ce.key]) : x[ce.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (d(), f("td", Cc, [
                  at(G.$slots, "actions", { row: x })
                ])) : R("", !0)
              ], 2),
              i.value.details && y.value.has(_(x)) ? (d(), f("tr", Sc, [
                v("td", {
                  colspan: Ue.value.length + nl.value
                }, [
                  at(G.$slots, "details", { row: x })
                ], 8, $c)
              ])) : R("", !0)
            ], 64))), 128))
          ])) : R("", !0)
        ], 14, sc)
      ], 8, ic)) : R("", !0),
      T.value ? (d(), f("div", xc, [
        Q(te(ca), { skeleton: "" }),
        Q(te(ca))
      ])) : J.value ? (d(), f("div", Vc, [
        Q(te(ll), { tone: "danger" }, {
          default: ue(() => [
            X(m(J.value), 1)
          ]),
          _: 1
        }),
        Q(Ie, {
          size: "sm",
          onClick: Y
        }, {
          default: ue(() => [...q[27] || (q[27] = [
            X("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : H.value.length ? R("", !0) : (d(), f("div", Pc, [
        Q(te(La), { title: "نتیجه‌ای پیدا نشد" }, {
          default: ue(() => [
            c.value || Object.keys(fe.value.filters).length ? (d(), pe(Ie, {
              key: 0,
              variant: "soft",
              onClick: q[11] || (q[11] = (x) => {
                p.value = {}, c.value = "";
              })
            }, {
              default: ue(() => [...q[28] || (q[28] = [
                X("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : R("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (d(), f("div", Tc, [
        i.value.size ? (d(), f("label", Oc, [
          q[29] || (q[29] = X("ردیف ", -1)),
          ve(v("select", {
            "onUpdate:modelValue": q[12] || (q[12] = (x) => u.value = x),
            "aria-label": "تعداد ردیف"
          }, [
            (d(!0), f(z, null, oe(e.sizes, (x) => (d(), f("option", {
              key: x,
              value: x
            }, m(F(x)), 9, Ic))), 128))
          ], 512), [
            [He, u.value]
          ])
        ])) : R("", !0),
        v("span", Ec, m(F(L.value ? (r.value - 1) * u.value + 1 : 0)) + " تا " + m(F(Math.min(r.value * u.value, L.value))) + " از " + m(F(L.value)), 1),
        B.value > 1 ? (d(), pe(te(Fa), {
          key: 1,
          total: B.value,
          modelValue: r.value,
          "onUpdate:modelValue": q[13] || (q[13] = (x) => r.value = x),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : R("", !0)
      ])) : R("", !0),
      i.value.filters ? (d(), pe(Nd, {
        key: 10,
        modelValue: w.value,
        "onUpdate:modelValue": q[14] || (q[14] = (x) => w.value = x),
        columns: de.value,
        filters: p.value,
        onApply: q[15] || (q[15] = (x) => p.value = x)
      }, null, 8, ["modelValue", "columns", "filters"])) : R("", !0),
      Q(Wt, {
        modelValue: g.value,
        "onUpdate:modelValue": q[19] || (q[19] = (x) => g.value = x),
        title: "تنظیمات نمایش",
        drawer: ""
      }, {
        default: ue(() => [
          v("div", Ac, [
            i.value.density ? (d(), f("label", Uc, [
              q[31] || (q[31] = X("تراکم ردیف‌ها ", -1)),
              ve(v("select", {
                "onUpdate:modelValue": q[16] || (q[16] = (x) => Se.value.density = x)
              }, [...q[30] || (q[30] = [
                v("option", { value: "compact" }, "فشرده", -1),
                v("option", { value: "normal" }, "معمولی", -1),
                v("option", { value: "comfortable" }, "باز", -1)
              ])], 512), [
                [He, Se.value.density]
              ])
            ])) : R("", !0),
            i.value.pin ? (d(), f("p", Mc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : R("", !0),
            (d(!0), f(z, null, oe(Se.value.order, (x, ce) => {
              var Be, xt;
              return d(), f("div", {
                class: "dt-config",
                key: x
              }, [
                v("label", null, [
                  i.value.hide ? (d(), f("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !Se.value.hidden.includes(x),
                    disabled: Ue.value.length === 1 && Ue.value[0].key === x,
                    onChange: (Me) => Se.value.hidden = Me.target.checked ? Se.value.hidden.filter((ze) => ze !== x) : [...Se.value.hidden, x]
                  }, null, 40, Rc)) : R("", !0),
                  X(m((Be = Fe.value.get(x)) == null ? void 0 : Be.label), 1)
                ]),
                i.value.pin ? (d(), f("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": Se.value.pin === x,
                  "aria-label": "ثابت کردن " + ((xt = Fe.value.get(x)) == null ? void 0 : xt.label),
                  onClick: (Me) => Se.value.pin = Se.value.pin === x ? null : x
                }, m(Se.value.pin === x ? "آزاد" : "ثابت"), 9, jc)) : R("", !0),
                i.value.reorder ? (d(), f(z, { key: 1 }, [
                  v("button", {
                    type: "button",
                    disabled: ce === 0,
                    "aria-label": "بالا " + x,
                    onClick: (Me) => k(ce, -1)
                  }, " ↑", 8, Nc),
                  v("button", {
                    type: "button",
                    disabled: ce === Se.value.order.length - 1,
                    "aria-label": "پایین " + x,
                    onClick: (Me) => k(ce, 1)
                  }, " ↓ ", 8, Dc)
                ], 64)) : R("", !0)
              ]);
            }), 128)),
            ke.value ? R("", !0) : (d(), f("p", qc, "ذخیرهٔ محلی در دسترس نیست.")),
            Q(Ie, {
              variant: "outline",
              onClick: q[17] || (q[17] = (x) => {
                Se.value = te(Zl)(l.columns), u.value = e.sizes[0];
              })
            }, {
              default: ue(() => [...q[32] || (q[32] = [
                X("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            Q(Ie, {
              onClick: q[18] || (q[18] = (x) => g.value = !1)
            }, {
              default: ue(() => [...q[33] || (q[33] = [
                X("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ], 10, Dd));
  }
}, Lc = ["data-module-id", "id"], Fc = ["href"], Bc = { key: 0 }, zc = ["href"], Hc = {
  __name: "ModuleGrid",
  props: ["rows", "t"],
  setup(e) {
    const t = document.body.dataset.mode === "admin", l = [
      { key: "name", label: e.t("ماژول", "Module"), width: 170 },
      { key: "guide", label: e.t("کاربرد", "Purpose"), width: 320 },
      { key: "requires", label: e.t("وابسته به", "Requires"), width: 180 },
      { key: "pages", label: e.t("مدیریت", "Manage"), width: 200 },
      { key: "docs", label: e.t("مستندات", "Documentation"), width: 165 }
    ];
    return (n, a) => (d(), pe(Wl, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: l,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards", "list"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: ue(({ row: i }) => [
        v("strong", null, m(i.name), 1)
      ]),
      "cell-name": ue(({ row: i }) => [
        v("strong", {
          "data-module-id": i.id,
          id: t ? void 0 : i.id
        }, m(i.name), 9, Lc)
      ]),
      "cell-pages": ue(({ row: i }) => [
        (d(!0), f(z, null, oe(i.controls, (s) => (d(), f("a", {
          key: s.href,
          href: s.href
        }, m(s.text), 9, Fc))), 128)),
        i.controls.length ? R("", !0) : (d(), f("span", Bc, "—"))
      ]),
      "cell-docs": ue(({ row: i }) => [
        (d(!0), f(z, null, oe(i.references, (s) => (d(), f("a", {
          key: s.href,
          href: s.href
        }, m(s.text), 9, zc))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
}, Kc = { class: "ck-choice" }, Wc = ["value"], Jc = ["aria-checked", "indeterminate", "role"], hl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ct({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = $t(e, "modelValue");
    return (l, n) => (d(), f("label", Kc, [
      e.kind === "radio" ? ve((d(), f("input", Lt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Wc)), [
        [Xs, t.value]
      ]) : ve((d(), f("input", Lt({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Jc)), [
        [gl, t.value]
      ]),
      at(l.$slots, "default")
    ]));
  }
}), bl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = U(!1), i = U(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Ne(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), Ua(() => clearTimeout(s)), (r, u) => e.message ? (d(), pe(te(ll), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: u[0] || (u[0] = (c) => a.value = !0),
      onMouseleave: u[1] || (u[1] = (c) => a.value = !1),
      onFocusin: u[2] || (u[2] = (c) => i.value = !0),
      onFocusout: u[3] || (u[3] = (c) => i.value = !1),
      onKeydown: Ht(o, ["esc"])
    }, {
      default: ue(() => [
        X(m(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : R("", !0);
  }
};
async function va(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function Oi(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const Gc = {
  sort: "مرتب‌سازی",
  order: "ترتیب",
  includeInactive: "همراه غیرفعال‌ها",
  minPrice: "حداقل قیمت",
  maxPrice: "حداکثر قیمت",
  saleTypeIds: "انواع فروش",
  sku: "شناسه کالا",
  trackId: "شناسه پیگیری",
  brokerSellable: "فروش واسطه",
  codingGroupId: "گروه کدگذاری",
  consumerFee: "قیمت مصرف‌کننده",
  dutyRate: "نرخ عوارض",
  isSellable: "قابل فروش",
  isTaxExempt: "معاف از مالیات",
  isUnitRatioConstant: "ضریب ثابت",
  purchaseGroupId: "گروه خرید",
  saleGroupId: "گروه فروش",
  taxRate: "نرخ مالیات",
  type: "نوع",
  unitsRatio: "ضریب تبدیل",
  volume: "حجم",
  weight: "وزن",
  primaryUnitId: "واحد اصلی",
  secondaryUnitId: "واحد دوم",
  additionRate: "نرخ اضافات",
  canChangeInvoiceDiscount: "تغییر تخفیف فاکتور",
  canChangeInvoiceFee: "تغییر نرخ فاکتور",
  customerCategoryId: "گروه مشتری",
  lowerMargin: "حد پایین",
  tracingId: "شناسه ردیابی",
  upperMargin: "حد بالا",
  unitId: "واحد",
  market: "بازار",
  precisionCount: "دقت اعشار",
  isoCode: "کد ایزو",
  isPrimary: "اصلی",
  latitude: "عرض جغرافیایی",
  longitude: "طول جغرافیایی",
  city: "شهر",
  province: "استان",
  fromDate: "از تاریخ",
  toDate: "تا تاریخ",
  addressId: "شناسه نشانی",
  rate: "نرخ",
  invoices: "فاکتورها",
  drafts: "پیش‌نویس‌ها",
  idempotencyKey: "شناسه یکتای درخواست",
  maxDeviceGroups: "سقف گروه دستگاه",
  machineHash: "اثر انگشت دستگاه",
  keyId: "شناسه کلید",
  actions: "اقدام‌ها",
  badge: "نشان",
  data: "داده تکمیلی",
  icon: "آیکون",
  image: "تصویر",
  basketId: "شناسه سبد",
  billingAddress: "نشانی صورتحساب",
  billingCity: "شهر صورتحساب",
  billingPostcode: "کد پستی صورتحساب",
  billingState: "استان صورتحساب",
  customerCode: "کد مشتری",
  customerEmail: "ایمیل مشتری",
  customerFirstName: "نام مشتری",
  customerLastName: "نام خانوادگی مشتری",
  customerLookupFields: "اطلاعات جست‌وجوی مشتری",
  customerNationalId: "کد ملی مشتری",
  customerPhone: "تلفن مشتری",
  notes: "یادداشت",
  ids: "شناسه‌ها",
  provider: "درگاه",
  referenceNumber: "شماره مرجع",
  refNum: "شماره مرجع بانک",
  resNum: "شماره درخواست",
  purchaseId: "شناسه خرید",
  purchaseRef: "مرجع خرید",
  settlementRef: "مرجع تسویه",
  templateKey: "نام الگوی پیامک",
  parameters: "پارامترهای الگو",
  pushPhoneNumber: "موبایل پوش",
  pushUserId: "کاربر پوش",
  closed: "بسته",
  id: "شناسه",
  number: "شماره",
  name: "نام",
  title: "عنوان",
  subject: "موضوع",
  code: "کد",
  firstName: "نام",
  lastName: "نام خانوادگی",
  companyName: "شرکت",
  phone: "شماره همراه",
  phoneNumber: "تلفن",
  email: "ایمیل",
  categoryId: "گروه مشتری",
  nationalId: "کد ملی",
  economicCode: "کد اقتصادی",
  provinceId: "استان",
  cityId: "شهر",
  countryId: "کشور",
  address: "نشانی",
  postalCode: "کد پستی",
  isMain: "اصلی",
  description: "توضیحات",
  birthDate: "تاریخ تولد",
  customerName: "نام مشتری",
  customerId: "شناسه مشتری",
  amount: "مبلغ",
  netPrice: "مبلغ خالص",
  totalAmount: "مبلغ کل",
  price: "قیمت",
  quantity: "تعداد",
  fee: "نرخ",
  totalCount: "تعداد کل",
  status: "وضعیت",
  statusCode: "کد وضعیت",
  createdAtUtc: "زمان ایجاد",
  updatedAtUtc: "زمان تغییر",
  date: "تاریخ",
  orderId: "شناسه سفارش",
  paymentId: "شناسه پرداخت",
  invoiceId: "شناسه فاکتور",
  quotationId: "شناسه پیش‌فاکتور",
  isPaid: "پرداخت شده",
  isClosed: "بسته",
  deliveryMethod: "روش تحویل",
  paymentMethod: "روش پرداخت",
  pageNumber: "صفحه",
  pageSize: "تعداد در صفحه",
  query: "جست‌وجو",
  sortBy: "مرتب‌سازی بر اساس",
  sortDirection: "ترتیب",
  fresh: "دریافت تازه",
  exact: "تطابق دقیق",
  text: "متن پاسخ",
  isInternal: "یادداشت داخلی",
  attachment: "پیوست",
  priority: "اولویت",
  category: "دسته",
  ownerId: "شناسه صاحب تیکت",
  assigneeId: "شناسه مسئول",
  assigneeName: "نام مسئول",
  unassigned: "بدون مسئول",
  ticketId: "شناسه تیکت",
  tenantId: "فروشگاه",
  body: "متن",
  url: "پیوند",
  userId: "شناسه کاربر",
  broadcast: "ارسال همگانی",
  orders: "سفارش‌ها",
  news: "اخبار",
  discounts: "تخفیف‌ها",
  stock: "موجودی",
  scopes: "دسترسی‌ها",
  key: "کلید",
  token: "کلید محرمانه",
  disabled: "غیرفعال",
  kind: "نوع تخفیف",
  value: "مقدار",
  minSubtotal: "حداقل خرید",
  maxDiscount: "سقف تخفیف",
  maxRedemptions: "سقف مصرف",
  perCustomerLimit: "سقف هر مشتری",
  startsAtUtc: "شروع",
  endsAtUtc: "پایان",
  expiresAtUtc: "انقضا",
  itemId: "شناسه تنوع",
  productId: "شناسه محصول",
  itemTitle: "نام کالا",
  saleTypeId: "نوع فروش",
  stockId: "انبار",
  currencyId: "ارز",
  reason: "دلیل",
  features: "امکانات",
  active: "فعال",
  count: "تعداد",
  reward: "پاداش",
  commissionPercent: "درصد کمیسیون",
  referrerId: "شناسه معرف",
  activeSessions: "نشست‌های فعال مالک",
  activeSubscriptions: "اشتراک فعال",
  inactiveSubscriptions: "اشتراک غیرفعال",
  items: "اقلام",
  messages: "گفتگو",
  ticket: "تیکت",
  authorName: "فرستنده",
  displayName: "نام نمایشی",
  color: "رنگ",
  size: "اندازه",
  available: "موجود",
  discount: "تخفیف",
  tax: "مالیات",
  duty: "عوارض",
  addition: "اضافات",
  barcode: "بارکد",
  isActive: "فعال",
  isAvailable: "قابل عرضه",
  action: "عملیات",
  reference: "مرجع",
  licenseId: "شناسه مجوز",
  maxDevices: "سقف دستگاه",
  maxCompanies: "سقف شرکت",
  license: "مجوز",
  payment: "پرداخت",
  enabled: "فعال",
  total: "مجموع",
  actor: "عامل",
  version: "نسخه",
  file: "فایل",
  roleId: "نقش"
}, eo = {
  Notifications: "پیامک",
  Customer: "مشتری",
  RealCustomer: "مشتری حقیقی",
  LegalCustomer: "مشتری حقوقی",
  Address: "نشانی",
  Phone: "تلفن",
  CustomerCategory: "گروه مشتری",
  City: "شهر",
  Province: "استان",
  Country: "کشور",
  Order: "سفارش",
  Invoice: "فاکتور",
  Payment: "پرداخت",
  Receipt: "رسید",
  Basket: "سبد",
  Coupons: "کد تخفیف",
  Item: "قلم کالا",
  Product: "محصول",
  Price: "قیمت",
  SaleType: "نوع فروش",
  Currency: "ارز",
  Stock: "انبار",
  Unit: "واحد",
  tickets: "تیکت",
  licenses: "مجوز",
  referrers: "معرف",
  attributions: "انتساب",
  "referrer-types": "نوع معرف",
  "ticket-events": "رویداد تیکت",
  "license-events": "رویداد مجوز",
  "signing-keys": "کلید امضا",
  integration: "اتصال",
  Push: "پوش",
  sessions: "نشست مالک",
  "popular-wishes": "محبوب‌ترین کالاها",
  Catalog: "کاتالوگ"
}, Ii = {
  Business: "ارسال",
  Paged: "فهرست",
  search: "فهرست",
  find: "جزئیات",
  reply: "پاسخ یا یادداشت",
  triage: "اولویت و دسته",
  assign: "تخصیص",
  release: "آزادسازی",
  resolve: "حل",
  close: "بستن",
  reopen: "بازگشایی",
  stats: "آمار",
  upload: "بارگذاری پیوست",
  download: "دریافت پیوست",
  summary: "خلاصه",
  activate: "فعال‌سازی",
  suspend: "تعلیق",
  issue: "صدور",
  renew: "تمدید",
  amend: "اصلاح",
  resume: "فعال‌سازی مجدد",
  revoke: "لغو",
  unbind: "آزادسازی دستگاه",
  rotate: "تعویض",
  export: "خروجی",
  record: "ثبت",
  settle: "تسویه",
  cancel: "لغو",
  update: "ویرایش",
  create: "ایجاد",
  Refund: "بازپرداخت",
  Verify: "تأیید",
  Status: "تغییر وضعیت",
  Close: "بستن",
  Unclose: "بازکردن",
  CloseBatch: "بستن گروهی",
  UncloseBatch: "بازکردن گروهی",
  BasedOnOrder: "صدور از سفارش",
  BasedOnQuotation: "صدور از پیش‌فاکتور",
  BasedOnInvoice: "ثبت از فاکتور",
  ByQuotation: "یافتن از پیش‌فاکتور",
  Batch: "ثبت گروهی",
  ByPhone: "جست‌وجو با تلفن",
  Redemptions: "سوابق مصرف",
  Counts: "وضعیت اشتراک",
  Send: "ارسال",
  Preferences: "تنظیمات",
  others: "خروج سایر نشست‌ها",
  audit: "تاریخچه",
  keys: "کلیدها",
  ByCode: "یافتن با کد",
  WithoutImageExcel: "گزارش بدون تصویر",
  ValidateBatch: "اعتبارسنجی گروهی",
  ResolveBatch: "محاسبه گروهی",
  CheckAvailabilityBatch: "بررسی موجودی",
  CheckoutValidate: "اعتبار خرید"
}, Zt = (e, t) => t(Gc[e] || eo[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Xc = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function _c(e, t, l, n, a, i) {
  var o, r;
  const s = [];
  for (const [u, c] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [p, h] of Object.entries(c)) {
        if (!n && p !== "get") continue;
        const y = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((J) => !J.startsWith("{")), g = y[0], w = y.at(-1), I = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[p], P = l(
          Xc[u] || (Ii[w] ? (["keys", "Preferences"].includes(w) ? I + " " : "") + Ii[w] : y.length > 1 ? I + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[w] || w) : I) + " " + (eo[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          p.toUpperCase() + " · " + y.join(" / ")
        ), j = ((o = h.requestBody) == null ? void 0 : o.content) || {}, D = ma(e, ((r = j["application/json"]) == null ? void 0 : r.schema) || {}), T = (h.parameters || []).filter(
          (J) => ["path", "query"].includes(J.in)
        );
        s.push({
          title: P,
          method: p,
          path: u,
          resource: g,
          params: T,
          schema: D,
          binary: !!h.requestBody && !j["application/json"],
          key: p + " " + u
        });
      }
  return s;
}
function ma(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function yn(e) {
  return Array.isArray(e) ? e.map(yn) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, yn(l)])
  ) : e;
}
async function wt(e, t = "get", l) {
  var s;
  const n = l instanceof File, a = await fetch(e, {
    method: t.toUpperCase(),
    cache: "no-store",
    redirect: "error",
    headers: {
      "X-Carvanak": "1",
      "Content-Type": n ? "application/octet-stream" : "application/json"
    },
    body: n ? l : l === void 0 ? void 0 : JSON.stringify(l)
  });
  if (!a.ok) {
    const o = await a.json().catch(() => ({}));
    throw Object.assign(
      new Error(o.detail || o.message || o.code || ""),
      { status: a.status }
    );
  }
  if (a.status === 204) return null;
  if (a.headers.get("content-disposition") || (s = a.headers.get("content-type")) != null && s.includes("spreadsheet")) {
    const o = document.createElement("a");
    return o.href = URL.createObjectURL(await a.blob()), o.download = "download", o.click(), setTimeout(() => URL.revokeObjectURL(o.href), 3e4), null;
  }
  const i = await a.text();
  if (!i) return null;
  try {
    return JSON.parse(i);
  } catch {
    return i;
  }
}
function Cl(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", r), u.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const r = () => o(!1), u = Rn({ render: () => ae(Wt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": r,
      class: "confirm-action"
    }, () => [ae("p", { dir: "auto" }, e), ae("div", { class: "confirm-buttons" }, [
      ae(Ie, { variant: "outline", onClick: r }, () => l ? "انصراف" : "Cancel"),
      ae(Ie, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", r), u.mount(a);
  });
}
const Yc = { class: "contacts" }, Zc = { class: "op-actions" }, Qc = { class: "place-actions" }, ef = { class: "op-fields" }, tf = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = U(""), a = U(null), i = U([]), s = U(!1), o = U(""), r = U(""), u = se(() => n.value === "Phone"), c = se(() => u.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), p = se(() => u.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), h = se(() => p.value.map((I) => ({ key: I, label: Zt(I, e.t), width: I === "address" ? 280 : 155, format: (P) => typeof P == "boolean" ? P ? e.t("بله", "Yes") : e.t("خیر", "No") : P })));
    function y(I) {
      n.value = I, a.value = null, o.value = r.value = "";
    }
    async function g(I = {}) {
      var P, j;
      if (o.value = r.value = "", a.value = { ...I, cityId: (P = I.city) == null ? void 0 : P.id }, !u.value) {
        s.value = !0;
        try {
          i.value = (await va("City")).map((D) => {
            var T, J, F;
            return { value: D.id, label: [D.name, (T = D.province) == null ? void 0 : T.name, (F = (J = D.province) == null ? void 0 : J.country) == null ? void 0 : F.name].filter(Boolean).join(" · ") };
          }), (j = I.city) != null && j.id && !i.value.some((D) => D.value === I.city.id) && i.value.push({ value: I.city.id, label: I.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function w(I, P = !1) {
      if (!e.write || s.value || !I || P && !await Cl(e.t("حذف شود؟ ", "Delete? ") + (I.number || I.title || I.address))) return;
      const j = { customerId: e.customer.id };
      for (const D of p.value) j[D] = I[D];
      u.value || (j.cityId = I.cityId), s.value = !0;
      try {
        await wt("/v1/api/" + n.value + (I.id ? "/" + I.id : ""), P ? "delete" : I.id ? "put" : "post", P ? void 0 : yn(j)), a.value = null, o.value = "", r.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (D) {
        o.value = D.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (I, P) => (d(), f("div", Yc, [
      v("div", Zc, [
        Q(Ie, {
          disabled: s.value,
          variant: "outline",
          onClick: P[0] || (P[0] = (j) => y("Phone"))
        }, {
          default: ue(() => {
            var j;
            return [
              X(m(e.t("تلفن‌ها", "Phones")) + " (" + m(((j = e.customer.phones) == null ? void 0 : j.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        Q(Ie, {
          disabled: s.value,
          variant: "outline",
          onClick: P[1] || (P[1] = (j) => y("Address"))
        }, {
          default: ue(() => {
            var j;
            return [
              X(m(e.t("نشانی‌ها", "Addresses")) + " (" + m(((j = e.customer.addresses) == null ? void 0 : j.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? R("", !0) : (d(), pe(bl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: P[2] || (P[2] = (j) => o.value = "")
      }, null, 8, ["message"])),
      Q(bl, {
        message: r.value,
        tone: "success",
        duration: 5e3,
        onDismiss: P[3] || (P[3] = (j) => r.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || u.value) ? (d(), pe(Wl, {
        key: n.value,
        title: c.value,
        columns: h.value,
        rows: (u.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards", "list"],
        locale: e.t("fa", "en")
      }, {
        toolbar: ue(() => [
          e.write ? (d(), pe(Ie, {
            key: 0,
            disabled: s.value,
            onClick: P[4] || (P[4] = (j) => g())
          }, {
            default: ue(() => [
              X(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : R("", !0)
        ]),
        actions: ue(({ row: j }) => [
          v("div", Qc, [
            Q(Ie, {
              size: "sm",
              variant: "outline",
              disabled: s.value,
              onClick: (D) => g(j)
            }, {
              default: ue(() => [
                X(m(e.t("ویرایش", "Edit")), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            Q(Ie, {
              size: "sm",
              tone: "danger",
              variant: "outline",
              disabled: s.value,
              onClick: (D) => w(j, !0)
            }, {
              default: ue(() => [
                X(m(e.t("حذف", "Delete")), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : R("", !0),
      a.value ? (d(), pe($s(u.value ? Wt : "div"), Lt({ key: 2 }, u.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": P[18] || (P[18] = (j) => {
          a.value = null, o.value = "";
        })
      }), {
        default: ue(() => [
          v("form", {
            onSubmit: P[17] || (P[17] = xe((j) => w(a.value), ["prevent"]))
          }, [
            o.value ? (d(), pe(te(ll), {
              key: 0,
              tone: "danger"
            }, {
              default: ue(() => [
                X(m(o.value), 1)
              ]),
              _: 1
            })) : R("", !0),
            v("div", ef, [
              u.value ? (d(), f(z, { key: 0 }, [
                Q(De, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": P[5] || (P[5] = (j) => a.value.number = j),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                Q(De, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": P[6] || (P[6] = (j) => a.value.type = j),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                Q(hl, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": P[7] || (P[7] = (j) => a.value.isPrimary = j)
                }, {
                  default: ue(() => [
                    X(m(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (d(), f(z, { key: 1 }, [
                Q(De, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": P[8] || (P[8] = (j) => a.value.title = j),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                Q(ml, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": P[9] || (P[9] = (j) => a.value.cityId = j),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                Q(De, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": P[10] || (P[10] = (j) => a.value.address = j),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                Q(De, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": P[11] || (P[11] = (j) => a.value.postalCode = j),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                Q(De, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": P[12] || (P[12] = (j) => a.value.latitude = j),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                Q(De, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": P[13] || (P[13] = (j) => a.value.longitude = j),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                Q(hl, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": P[14] || (P[14] = (j) => a.value.isMain = j)
                }, {
                  default: ue(() => [
                    X(m(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              Q(De, {
                modelValue: a.value.description,
                "onUpdate:modelValue": P[15] || (P[15] = (j) => a.value.description = j),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            Q(Ie, {
              type: "submit",
              busy: s.value
            }, {
              default: ue(() => [
                X(m(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            Q(Ie, {
              variant: "outline",
              disabled: s.value,
              onClick: P[16] || (P[16] = (j) => {
                a.value = null, o.value = "";
              })
            }, {
              default: ue(() => [
                X(m(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : R("", !0)
    ]));
  }
}, lf = { class: "operation-date" }, nf = ["aria-label", "value", "disabled", "required"], af = ["name", "value"], sf = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ct([
    "withTime",
    "label",
    "calendar",
    "field",
    "required"
  ], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = U(""), a = U("");
    Ne(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const r = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = r.slice(0, 10), a.value = r.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (d(), f("div", lf, [
      Q(gn, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (r) => i(r, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (d(), f("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (r) => i(n.value, r.target.value))
      }, null, 40, nf)) : R("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, af)
    ]));
  }
}, of = {
  key: 0,
  class: "wide"
}, rf = ["checked", "onChange"], uf = ["disabled", "onClick"], df = ["disabled"], cf = {
  key: 1,
  class: "wide"
}, ff = {
  key: 1,
  class: "op-fields"
}, vf = { key: 3 }, mf = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, hf = ["name", "required"], pf = ["value"], gf = ["name", "required"], yf = { value: !0 }, bf = { value: !1 }, kf = ["name", "minlength", "maxlength", "required"], wf = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], _n = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = se(() => ma(t.doc, t.schema) || {}), a = se(
      () => n.value.enum || {
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), i = {
      Low: "کم",
      Normal: "معمولی",
      High: "زیاد",
      Urgent: "فوری",
      Technical: "فنی",
      Billing: "مالی",
      Training: "آموزش",
      Feature: "پیشنهاد",
      Other: "سایر",
      Open: "باز",
      AwaitingSupport: "منتظر پشتیبانی",
      AwaitingCustomer: "منتظر مشتری",
      Resolved: "حل‌شده",
      Closed: "بسته",
      percent: "درصد",
      fixed: "مبلغ ثابت",
      1: "پیش‌نویس",
      2: "در انتظار",
      3: "تأییدشده",
      4: "پرداخت ناموفق",
      5: "لغو شده"
    };
    function s() {
      var o;
      l.value = [
        ...l.value || [],
        ((o = ma(t.doc, n.value.items)) == null ? void 0 : o.type) === "object" ? {} : ""
      ];
    }
    return (o, r) => {
      var c, p;
      const u = Cs("OpField", !0);
      return n.value.type === "array" ? (d(), f("fieldset", of, [
        v("legend", null, m(te(Zt)(e.field, e.t)), 1),
        (c = n.value.items) != null && c.enum ? (d(!0), f(z, { key: 0 }, oe(n.value.items.enum, (h) => {
          var y;
          return d(), f("label", {
            key: h,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (y = l.value) == null ? void 0 : y.includes(h),
              onChange: (g) => l.value = g.target.checked ? [...l.value || [], h] : l.value.filter((w) => w !== h)
            }, null, 40, rf),
            X(m(h), 1)
          ]);
        }), 128)) : (d(), f(z, { key: 1 }, [
          (d(!0), f(z, null, oe(l.value, (h, y) => (d(), f("fieldset", {
            class: "nested-row",
            key: y
          }, [
            v("legend", null, m(e.t("ردیف", "Row")) + " " + m((y + 1).toLocaleString(e.t("fa", "en"))), 1),
            Q(u, {
              schema: n.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: l.value[y],
              "onUpdate:modelValue": (g) => l.value[y] = g,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: l.value.length <= (n.value.minItems || 0),
              onClick: (g) => l.value.splice(y, 1)
            }, m(e.t("حذف ردیف", "Remove row")), 9, uf)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((p = l.value) == null ? void 0 : p.length) >= n.value.maxItems,
            onClick: s
          }, m(e.t("افزودن ردیف", "Add row")), 9, df)
        ], 64))
      ])) : n.value.properties ? (d(), f("fieldset", cf, [
        v("legend", null, m(te(Zt)(e.field, e.t)), 1),
        l.value ? (d(), f("div", ff, [
          (d(!0), f(z, null, oe(n.value.properties, (h, y) => {
            var g;
            return d(), pe(u, {
              key: y,
              field: y,
              schema: h,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (g = n.value.required) == null ? void 0 : g.includes(y),
              modelValue: l.value[y],
              "onUpdate:modelValue": (w) => l.value[y] = w
            }, null, 8, ["field", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (d(), f("button", {
          key: 0,
          type: "button",
          onClick: r[0] || (r[0] = (h) => l.value = {})
        }, m(e.t("افزودن", "Add")), 1))
      ])) : ["date", "date-time"].includes(n.value.format) && !a.value ? (d(), pe(sf, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": r[1] || (r[1] = (h) => l.value = h),
        field: e.field,
        label: te(Zt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": n.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (d(), f("label", vf, [
        v("span", null, [
          X(m(te(Zt)(e.field, e.t)), 1),
          e.required ? (d(), f("b", mf, " *")) : R("", !0)
        ]),
        a.value ? ve((d(), f("select", {
          key: 0,
          name: e.field,
          "onUpdate:modelValue": r[2] || (r[2] = (h) => l.value = h),
          required: e.required
        }, [
          r[6] || (r[6] = v("option", { value: "" }, "—", -1)),
          (d(!0), f(z, null, oe(a.value, (h) => (d(), f("option", { value: h }, m(e.t(i[h] || h, h)), 9, pf))), 256))
        ], 8, hf)), [
          [He, l.value]
        ]) : n.value.type === "boolean" ? ve((d(), f("select", {
          key: 1,
          name: e.field,
          "onUpdate:modelValue": r[3] || (r[3] = (h) => l.value = h),
          required: e.required
        }, [
          r[7] || (r[7] = v("option", { value: "" }, "—", -1)),
          v("option", yf, m(e.t("بله", "Yes")), 1),
          v("option", bf, m(e.t("خیر", "No")), 1)
        ], 8, gf)), [
          [He, l.value]
        ]) : ["text", "body", "description", "reason"].includes(e.field) ? ve((d(), f("textarea", {
          key: 2,
          name: e.field,
          minlength: n.value.minLength,
          maxlength: n.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": r[4] || (r[4] = (h) => l.value = h),
          required: e.required
        }, null, 8, kf)), [
          [je, l.value]
        ]) : ve((d(), f("input", {
          key: 3,
          name: e.field,
          type: ["integer", "number"].includes(n.value.type) ? "number" : ["date", "email", "password", "url"].includes(n.value.format) ? n.value.format : "text",
          step: n.value.type === "integer" ? 1 : "any",
          min: n.value.minimum,
          max: n.value.maximum,
          required: e.required,
          maxlength: n.value.maxLength,
          minlength: n.value.minLength,
          inputmode: n.value.type === "integer" ? "numeric" : n.value.type === "number" ? "decimal" : void 0,
          autocomplete: n.value.format === "password" ? "new-password" : void 0,
          dir: /(email|phone|mobile|barcode|url|sku|Id$)/i.test(e.field) ? "ltr" : "auto",
          "onUpdate:modelValue": r[5] || (r[5] = (h) => l.value = h)
        }, null, 8, wf)), [
          [Ys, l.value]
        ])
      ]));
    };
  }
}, Cf = { key: 0 }, Sf = { key: 1 }, $f = { key: 2 }, xf = { key: 3 }, Ei = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Cs("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (d(), f("span", Cf, m(e.t("بدون مقدار", "No value")), 1)) : Array.isArray(e.value) ? (d(), f("ol", Sf, [
        (d(!0), f(z, null, oe(e.value, (a, i) => (d(), f("li", { key: i }, [
          Q(n, {
            value: a,
            t: e.t
          }, null, 8, ["value", "t"])
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (d(), f("dl", $f, [
        (d(!0), f(z, null, oe(e.value, (a, i) => (d(), f(z, { key: i }, [
          v("dt", null, m(te(Zt)(i, e.t)), 1),
          v("dd", null, [
            Q(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (d(), f("bdi", xf, m(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Vf = {
  key: 0,
  role: "alert"
}, Pf = {
  key: 1,
  class: "team"
}, Tf = { class: "op-actions" }, Of = ["disabled"], If = { class: "op-fields" }, Ef = ["value"], Af = ["disabled"], Uf = ["required"], Mf = ["value"], Rf = { class: "check" }, jf = ["disabled"], Nf = ["onClick"], Df = ["disabled", "onClick"], qf = { class: "op-actions" }, Lf = ["onClick"], Ff = { key: 2 }, Bf = { class: "op-actions" }, Ai = "/admin/api/team", zf = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = U(), l = U(), n = U(), a = U(""), i = U(""), s = U(!1);
    async function o(p) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          p && await wt(Ai, "post", p), l.value = n.value = null, a.value = "", t.value = await wt(Ai);
        } catch (h) {
          i.value = h.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function r(p) {
      n.value = { ...p }, a.value = "", l.value = null;
    }
    async function u(p) {
      await Cl(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: p, remove: !0 });
    }
    const c = {
      catalog: "کاتالوگ",
      basket: "سبد",
      customer: "مشتری",
      discount: "تخفیف",
      order: "سفارش",
      payment: "پرداخت",
      invoice: "فاکتور",
      media: "رسانه",
      ticketing: "پشتیبانی",
      licensing: "مجوز",
      notification: "اعلان",
      referral: "ارجاع",
      content: "محتوا",
      navigation: "منو",
      reviews: "دیدگاه",
      ratings: "امتیاز",
      wishlist: "علاقه‌مندی"
    };
    return Nt(() => o()), (p, h) => {
      var y;
      return d(), f(z, null, [
        i.value ? (d(), f("p", Vf, m(i.value), 1)) : R("", !0),
        t.value ? (d(), f("div", Pf, [
          v("p", null, m(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Tf, [
            v("button", {
              onClick: h[0] || (h[0] = (g) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, m(e.t("نقش جدید", "New role")), 1),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: h[1] || (h[1] = (g) => r({ email: "", roleId: "", active: !0 }))
            }, m(e.t("همکار جدید", "Add staff")), 9, Of)
          ]),
          l.value ? (d(), f("form", {
            key: 0,
            onSubmit: h[5] || (h[5] = xe((g) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              X(m(e.t("نام نقش", "Role name")), 1),
              ve(v("input", {
                required: "",
                "onUpdate:modelValue": h[2] || (h[2] = (g) => l.value.name = g),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  je,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", If, [
              (d(!0), f(z, null, oe(t.value.available, (g) => (d(), f("label", {
                class: "check",
                key: g
              }, [
                ve(v("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": h[3] || (h[3] = (w) => l.value.scopes = w),
                  value: g
                }, null, 8, Ef), [
                  [gl, l.value.scopes]
                ]),
                X(m(e.t(
                  (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                  g
                )), 1)
              ]))), 128))
            ]),
            (d(!0), f(z, null, oe(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (d(), f("small", null, m(g) + " · " + m(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, m(e.t("ذخیره نقش", "Save role")), 9, Af),
            v("button", {
              type: "button",
              class: "link",
              onClick: h[4] || (h[4] = (g) => l.value = null)
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : R("", !0),
          n.value ? (d(), f("form", {
            key: 1,
            onSubmit: h[11] || (h[11] = xe((g) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              X(m(e.t("ایمیل همکار", "Staff email")), 1),
              ve(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": h[6] || (h[6] = (g) => n.value.email = g)
              }, null, 512), [
                [
                  je,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              X(m(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ve(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": h[7] || (h[7] = (g) => a.value = g)
              }, null, 8, Uf), [
                [je, a.value]
              ])
            ]),
            v("label", null, [
              X(m(e.t("نقش", "Role")), 1),
              ve(v("select", {
                name: "roleId",
                "onUpdate:modelValue": h[8] || (h[8] = (g) => n.value.roleId = g),
                required: ""
              }, [
                h[12] || (h[12] = v("option", { value: "" }, "—", -1)),
                (d(!0), f(z, null, oe(t.value.roles, (g) => (d(), f("option", {
                  value: g.id
                }, m(g.name), 9, Mf))), 256))
              ], 512), [
                [He, n.value.roleId]
              ])
            ]),
            v("label", Rf, [
              ve(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": h[9] || (h[9] = (g) => n.value.active = g)
              }, null, 512), [
                [gl, n.value.active]
              ]),
              X(m(e.t("دسترسی فعال", "Enabled")), 1)
            ]),
            v("button", { disabled: s.value }, m(e.t("ذخیره همکار", "Save staff")), 9, jf),
            v("button", {
              type: "button",
              class: "link",
              onClick: h[10] || (h[10] = (g) => {
                n.value = null, a.value = "";
              })
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : R("", !0),
          (d(!0), f(z, null, oe(t.value.roles, (g) => (d(), f("div", {
            key: g.id,
            class: "op-actions"
          }, [
            v("strong", null, m(g.name), 1),
            v("button", {
              class: "link",
              onClick: (w) => {
                l.value = { ...g, scopes: [...g.scopes] }, n.value = null, a.value = "";
              }
            }, m(e.t("ویرایش نقش", "Edit role")), 9, Nf),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((w) => w.roleId === g.id),
              onClick: (w) => u(g)
            }, m(e.t("حذف نقش", "Remove role")), 9, Df)
          ]))), 128)),
          (d(!0), f(z, null, oe(t.value.members, (g) => {
            var w;
            return d(), f("div", qf, [
              v("bdi", null, m(g.email), 1),
              X(m((w = t.value.roles.find((I) => I.id === g.roleId)) == null ? void 0 : w.name) + " · " + m(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (I) => r(g)
              }, m(e.t("ویرایش همکار", "Edit staff")), 9, Lf)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (d(), f("details", Ff, [
            v("summary", null, m(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (d(!0), f(z, null, oe(t.value.events, (g) => {
              var w;
              return d(), f("div", Bf, [
                v("time", null, m(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, m(g.actor === "owner" ? e.t("مالک", "Owner") : ((w = t.value.members.find((I) => I.id === g.actor)) == null ? void 0 : w.email) || g.actor), 1),
                v("bdi", null, m(g.operation), 1),
                v("strong", null, m(g.status), 1)
              ]);
            }), 256))
          ])) : R("", !0)
        ])) : R("", !0)
      ], 64);
    };
  }
}, Hf = ["id"], Kf = { key: 0 }, Wf = { class: "op-actions" }, Jf = ["aria-expanded"], Gf = ["data-method"], Xf = { class: "action-heading" }, _f = ["value", "disabled"], Yf = ["value"], Zf = ["disabled"], Qf = { key: 1 }, ev = ["required"], tv = { key: 0 }, lv = { key: 0 }, nv = ["disabled", "aria-label", "onClick"], av = {
  key: 4,
  class: "op-actions"
}, iv = ["disabled"], sv = ["disabled"], ov = {
  key: 1,
  class: "op-actions"
}, rv = ["onClick"], uv = {
  key: 2,
  role: "status"
}, dv = ["href"], cv = {
  key: 6,
  class: "op-actions"
}, fv = ["disabled", "onClick"], vv = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = Vl(), a = Vl([]), i = U(""), s = U({}), o = U({}), r = Vl(), u = Vl(), c = U(!1), p = U(""), h = U(""), y = U(!1), g = U(), w = U(), I = U(), P = document.querySelector("#app").dataset.grants.split(" "), j = P.includes("owner"), D = j || P.includes(t.module + ".write"), T = se(() => a.value.find((b) => b.key === i.value)), J = U(!1), F = U(!1), _ = se(() => a.value.find((b) => b.path === t.home && b.method === "get") || a.value.find((b) => b.method === "get")), de = se(() => a.value.filter((b) => b.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|Invoice|issue|Send)$/.test(b.path)));
    function fe(b, $) {
      Ce();
      const O = Object.values(b.schema.properties || {});
      F.value = b.method !== "get" && !b.binary && b.schema.type !== "array" && O.length + b.params.length <= 5 && !O.some((M) => M.$ref || ["object", "array"].includes(M.type)), Ae(b, $);
    }
    const ye = U();
    function Ce() {
      var b;
      V.value && ((b = T.value) == null ? void 0 : b.method) === "get" && (ye.value = { key: i.value, params: { ...s.value } });
    }
    async function L() {
      const b = C.value;
      try {
        const $ = await wt("/v1/api/Customer/" + encodeURIComponent(b.id));
        if (C.value !== b) return;
        u.value ? u.value = $ : r.value = $;
      } catch {
        p.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function B() {
      if (c.value) return;
      F.value = J.value = !1;
      const b = ye.value;
      ye.value = void 0, b ? (Ae(a.value.find(($) => $.key === b.key)), s.value = b.params, Ue()) : _.value && (Ae(_.value), Ue());
    }
    const H = se(() => {
      var K, ee;
      const b = C.value;
      if (!b) return [];
      const $ = b.orderId || (t.module === "order" ? b.id : null), O = b.invoiceId || (t.module === "invoice" ? b.id : null), M = b.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          $,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          M,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          O,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          $,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((ee = (K = T.value) == null ? void 0 : K.resource) != null && ee.endsWith("Customer")) ? b.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Z, , , A]) => A && Z !== t.anchor && document.getElementById(Z));
    });
    let Y;
    function W([b, $, O, M]) {
      const K = document.getElementById(b);
      K && (location.hash && (location.hash = b), K.dispatchEvent(
        new CustomEvent("record", { detail: { path: $, key: O, value: M } })
      ), K.scrollIntoView({ block: "start" }));
    }
    function N() {
      if (!Y || c.value) return;
      const { path: b, key: $, value: O } = Y;
      Y = null;
      const M = a.value.find((K) => K.method === "get" && K.path === b);
      M && (Ae(M), s.value[$] = O, Ue());
    }
    function E(b) {
      c.value || (Y = b.detail, I.value.open ? N() : I.value.open = !0);
    }
    Nt(() => I.value.addEventListener("record", E)), wl(() => {
      Y = null;
    });
    const V = se(() => {
      const b = r.value;
      return Array.isArray(b) ? b : Array.isArray(b == null ? void 0 : b.items) && !b.id && !b.ticket ? b.items : Array.isArray(b == null ? void 0 : b.keys) ? b.keys : null;
    }), S = se(
      () => {
        var b;
        return ((b = V.value) == null ? void 0 : b.map(($, O) => ({ ...$, _idx: O }))) || [];
      }
    ), le = se(() => {
      const b = Array.from(new Set(S.value.flatMap((O) => Object.keys(O)))).filter(
        (O) => O !== "_idx" && S.value.some((M) => M[O] != null && typeof M[O] != "object")
      ), $ = [
        "number",
        "subject",
        "title",
        "name",
        "firstName",
        "lastName",
        "companyName",
        "code",
        "amount",
        "netPrice",
        "status",
        "count",
        "active",
        "value",
        "isPaid",
        "isClosed",
        "phoneNumber",
        "createdAtUtc",
        "id"
      ];
      return [...new Set($.concat(b))].filter((O) => b.includes(O)).map((O) => {
        var M;
        return {
          key: O,
          label: Zt(O, l),
          width: 150,
          type: typeof ((M = S.value.find((K) => K[O] != null)) == null ? void 0 : M[O]) == "number" ? "number" : "text",
          format: (K) => typeof K == "boolean" ? K ? l("بله", "Yes") : l("خیر", "No") : K
        };
      });
    }), ke = se(() => {
      var b, $, O;
      return ((O = ($ = (b = n.value) == null ? void 0 : b.servers) == null ? void 0 : $[0]) == null ? void 0 : O.url) || "";
    }), st = se(
      () => a.value.filter(
        (b) => {
          var $, O, M;
          return b.resource === (($ = T.value) == null ? void 0 : $.resource) && b !== T.value && (b.path.includes("{") || b.params.some((K) => K.name === "id") || ((O = b.schema.properties) == null ? void 0 : O.id) || ((M = b.schema.properties) == null ? void 0 : M.paymentId)) && !b.path.endsWith("/upload") && !b.path.endsWith("/download");
        }
      )
    ), qe = se(() => Number(s.value.pageNumber) || 1), Se = se(
      () => {
        var b;
        return (b = T.value) == null ? void 0 : b.params.some(($) => $.name === "pageNumber");
      }
    ), ot = se(
      () => {
        var b, $, O;
        return ((b = r.value) == null ? void 0 : b.hasNext) ?? ((($ = r.value) == null ? void 0 : $.totalCount) != null ? qe.value * (r.value.pageSize || s.value.pageSize || 20) < r.value.totalCount : ((O = V.value) == null ? void 0 : O.length) >= (s.value.pageSize || 20));
      }
    );
    function Ae(b, $) {
      var O, M, K, ee, Z;
      if (b) {
        i.value = b.key, s.value = {}, o.value = b.schema.type === "array" ? [] : {}, r.value = u.value = w.value = g.value = void 0, p.value = h.value = "";
        for (const A of b.params) {
          const ie = ($ == null ? void 0 : $[A.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[A.name];
          ie != null && (s.value[A.name] = ie);
        }
        if ((O = b.schema.properties) != null && O.tenantId && (o.value.tenantId = "local"), $) {
          if (b.method === "put" && !b.path.endsWith("/Status"))
            for (const A in b.schema.properties)
              $[A] != null && (o.value[A] = JSON.parse(JSON.stringify($[A])));
          if (b.method === "put") for (const A of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit"])
            (M = b.schema.properties) != null && M[A + "Id"] && ((K = $[A]) != null && K.id) && (o.value[A + "Id"] = $[A].id);
          (ee = b.schema.properties) != null && ee.id && (o.value.id = $.id), (Z = b.schema.properties) != null && Z.paymentId && (o.value.paymentId = $.id), b.path === "/tickets/reply" && (w.value = $.id), b.method === "get" && b.params.every((A) => !A.required || s.value[A.name]) && Ue(), I.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Fe(b) {
      if (y.value = b.target.open, !y.value) {
        ye.value = void 0, F.value = J.value = !1, u.value = r.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await wt("/admin/docs/" + t.module + "/openapi.json"), a.value = _c(n.value, t.module, l, D, j, t.anchor);
        } catch {
          p.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Y) {
        N();
        return;
      }
      const $ = a.value.find((O) => O.path === t.home && O.method === "get") || a.value.find((O) => O.method === "get");
      Ae($), $ && await Ue();
    }
    function lt(b) {
      let $ = b.path;
      const O = new URLSearchParams();
      for (const M of b.params) {
        const K = s.value[M.name];
        if (M.in === "path") {
          if (!K || [".", ".."].includes(K) || /[/?#\\]/.test(K))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          $ = $.replace("{" + M.name + "}", encodeURIComponent(K));
        } else K != null && K !== "" && O.set(M.name, K);
      }
      return ke.value + $ + (O.size ? "?" + O : "");
    }
    async function Ue() {
      if (c.value) return;
      const b = T.value;
      if (!(b.method !== "get" && !await Cl(
        [
          b.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · "),
        b.method === "delete"
      ))) {
        c.value = !0, p.value = h.value = "", r.value = u.value = void 0;
        try {
          let $ = yn(o.value);
          if (b.binary && ($ = g.value), b.path === "/tickets/reply" && g.value) {
            const M = await wt(
              ke.value + "/tickets/upload?" + new URLSearchParams({ id: $.id, name: g.value.name }),
              "post",
              g.value
            );
            $.attachment = "media:" + M.id;
          }
          const O = await wt(
            lt(b),
            b.method,
            b.method === "get" ? void 0 : $
          );
          if (!y.value) return;
          r.value = O, b.method !== "get" && (F.value = !1, h.value = l("عملیات انجام شد.", "Saved."), b.path === "/tickets/reply" ? (Ae(a.value.find((M) => M.path === "/tickets/find")), s.value.id = $.id, r.value = await wt(lt(T.value))) : O || (Ae(
            a.value.find((M) => M.path === t.home && M.method === "get") || a.value.find((M) => M.method === "get")
          ), r.value = await wt(lt(T.value)), h.value = l("تغییر ثبت شد.", "Saved.")));
        } catch ($) {
          p.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[$.status] || $.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          c.value = !1;
        }
      }
    }
    function nl(b) {
      s.value.pageNumber = qe.value + b, Ue();
    }
    function k(b) {
      Ce(), u.value = V.value[b._idx];
      const $ = st.value.find(
        (O) => O.method === "get" && (O.path.endsWith("/{id}") || O.path.endsWith("/find"))
      );
      $ && u.value.id && Ae($, u.value);
    }
    const C = se(
      () => {
        var b, $, O;
        return u.value || ((b = r.value) == null ? void 0 : b.ticket) || (($ = r.value) != null && $.id || (O = r.value) != null && O.code ? r.value : null);
      }
    );
    return (b, $) => {
      var O, M, K, ee, Z;
      return d(), f("details", {
        ref_key: "root",
        ref: I,
        class: "op",
        id: e.anchor,
        onToggle: xe(Fe, ["self"])
      }, [
        v("summary", null, [
          X(m(e.title) + " ", 1),
          te(D) ? R("", !0) : (d(), f("small", Kf, m(te(l)("فقط خواندن", "Read only")), 1))
        ]),
        y.value ? (d(), f(z, { key: 0 }, [
          e.module === "identity" ? (d(), pe(zf, {
            key: 0,
            t: te(l)
          }, null, 8, ["t"])) : R("", !0),
          Q(bl, {
            message: p.value,
            tone: "danger",
            onDismiss: $[0] || ($[0] = (A) => p.value = "")
          }, null, 8, ["message"]),
          Q(bl, {
            message: h.value,
            tone: "success",
            duration: 5e3,
            onDismiss: $[1] || ($[1] = (A) => h.value = "")
          }, null, 8, ["message"]),
          T.value ? (d(), f(z, { key: 1 }, [
            v("div", Wf, [
              T.value !== _.value || u.value ? (d(), pe(Ie, {
                key: 0,
                disabled: c.value,
                variant: "outline",
                onClick: B
              }, {
                default: ue(() => [
                  X(m(te(l)("بازگشت به فهرست", "Back to list")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : (d(), f(z, { key: 1 }, [
                (d(!0), f(z, null, oe(de.value, (A) => (d(), pe(Ie, {
                  key: A.key,
                  disabled: c.value,
                  onClick: (ie) => fe(A)
                }, {
                  default: ue(() => [
                    X(m(A.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                v("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": J.value,
                  onClick: $[2] || ($[2] = (A) => J.value = !J.value)
                }, m(te(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, Jf)
              ], 64))
            ]),
            (d(), pe($s(F.value ? Wt : "div"), Lt(F.value ? { modelValue: !0, title: T.value.title } : {}, {
              "onUpdate:modelValue": $[6] || ($[6] = (A) => {
                A || B();
              })
            }), {
              default: ue(() => [
                F.value && p.value ? (d(), pe(te(ll), {
                  key: 0,
                  tone: "danger"
                }, {
                  default: ue(() => [
                    X(m(p.value), 1)
                  ]),
                  _: 1
                })) : R("", !0),
                ve(v("form", {
                  class: "action-form",
                  "data-method": T.value.method,
                  onSubmit: xe(Ue, ["prevent"])
                }, [
                  v("div", Xf, [
                    v("strong", null, m(T.value.title), 1),
                    v("span", null, m(T.value.method === "get" ? te(l)("مشاهده", "Read") : T.value.method === "delete" ? te(l)("حذف", "Delete") : T.value.method === "post" ? te(l)("ثبت یا اجرا", "Submit") : te(l)("ویرایش", "Edit")), 1)
                  ]),
                  ve(v("label", null, [
                    X(m(te(l)("عملیات", "Action")), 1),
                    v("select", {
                      value: i.value,
                      disabled: c.value,
                      onChange: $[3] || ($[3] = (A) => Ae(a.value.find((ie) => ie.key === A.target.value)))
                    }, [
                      (d(!0), f(z, null, oe(a.value, (A) => (d(), f("option", {
                        key: A.key,
                        value: A.key
                      }, m(A.title), 9, Yf))), 128))
                    ], 40, _f)
                  ], 512), [
                    [da, J.value || !F.value && !V.value && T.value === _.value]
                  ]),
                  (d(), f("fieldset", {
                    key: i.value,
                    disabled: c.value,
                    class: "op-fields"
                  }, [
                    (d(!0), f(z, null, oe(T.value.params, (A) => (d(), pe(_n, {
                      key: A.name,
                      schema: A.schema,
                      doc: n.value,
                      field: A.name,
                      modelValue: s.value[A.name],
                      "onUpdate:modelValue": (ie) => s.value[A.name] = ie,
                      required: A.required,
                      path: T.value.path,
                      t: te(l)
                    }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                    (d(!0), f(z, null, oe(T.value.schema.properties, (A, ie) => {
                      var ne;
                      return d(), pe(_n, {
                        key: "b" + ie,
                        schema: A,
                        doc: n.value,
                        field: ie,
                        modelValue: o.value[ie],
                        "onUpdate:modelValue": (re) => o.value[ie] = re,
                        required: (ne = T.value.schema.required) == null ? void 0 : ne.includes(ie),
                        path: T.value.path,
                        t: te(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]);
                    }), 128)),
                    T.value.schema.type === "array" ? (d(), pe(_n, {
                      key: 0,
                      schema: T.value.schema,
                      doc: n.value,
                      field: "items",
                      modelValue: o.value,
                      "onUpdate:modelValue": $[4] || ($[4] = (A) => o.value = A),
                      path: T.value.path,
                      t: te(l)
                    }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : R("", !0),
                    T.value.binary || T.value.path === "/tickets/reply" ? (d(), f("label", Qf, [
                      X(m(te(l)("پیوست خصوصی", "Private attachment")), 1),
                      v("input", {
                        type: "file",
                        required: T.value.binary,
                        onChange: $[5] || ($[5] = (A) => g.value = A.target.files[0])
                      }, null, 40, ev)
                    ])) : R("", !0)
                  ], 8, Zf)),
                  T.value.method !== "get" ? (d(), f("small", tv, m(te(l)(
                    "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                    "Amounts in IRR. Review before submitting."
                  )), 1)) : R("", !0),
                  Q(Ie, {
                    class: "execute",
                    type: "submit",
                    tone: T.value.method === "delete" ? "danger" : "primary",
                    busy: c.value
                  }, {
                    default: ue(() => [
                      X(m(c.value ? te(l)("در حال اجرا…", "Working…") : T.value.title), 1)
                    ]),
                    _: 1
                  }, 8, ["tone", "busy"])
                ], 40, Gf), [
                  [da, J.value || T.value !== _.value || !V.value && !c.value]
                ])
              ]),
              _: 1
            }, 16)),
            V.value ? (d(), f(z, { key: 0 }, [
              Se.value && V.value.length ? (d(), f("small", lv, m(te(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : R("", !0),
              le.value.length ? (d(), pe(Wl, {
                key: i.value + qe.value,
                title: e.title,
                columns: le.value,
                rows: S.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Se.value, size: !Se.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: te(l)("fa", "en")
              }, {
                actions: ue(({ row: A }) => [
                  v("button", {
                    type: "button",
                    class: "link",
                    disabled: c.value,
                    "aria-label": te(l)("جزئیات", "Details"),
                    onClick: (ie) => k(A)
                  }, m(te(l)("جزئیات", "Details")), 9, nv)
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : V.value.length ? (d(), pe(Ei, {
                key: 2,
                value: V.value,
                t: te(l)
              }, null, 8, ["value", "t"])) : (d(), pe(te(La), {
                key: 3,
                title: te(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Se.value ? (d(), f("div", av, [
                v("button", {
                  disabled: c.value || qe.value <= 1,
                  onClick: $[7] || ($[7] = (A) => nl(-1))
                }, m(te(l)("قبلی", "Previous")), 9, iv),
                X(m(qe.value), 1),
                v("button", {
                  disabled: c.value || !ot.value,
                  onClick: $[8] || ($[8] = (A) => nl(1))
                }, m(te(l)("بعدی", "Next")), 9, sv)
              ])) : R("", !0)
            ], 64)) : R("", !0),
            H.value.length ? (d(), f("div", ov, [
              (d(!0), f(z, null, oe(H.value, (A) => (d(), f("button", {
                class: "link",
                onClick: (ie) => W(A)
              }, m(A[4]), 9, rv))), 256))
            ])) : R("", !0),
            (O = r.value) != null && O.token || (M = r.value) != null && M.activationKey ? (d(), f("p", uv, m(te(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : R("", !0),
            e.module === "customer" && ((K = C.value) != null && K.id) && ((ee = T.value.resource) != null && ee.endsWith("Customer")) && T.value.method === "get" ? (d(), pe(tf, {
              key: C.value.id,
              customer: C.value,
              write: te(D),
              t: te(l),
              onReload: L
            }, null, 8, ["customer", "write", "t"])) : R("", !0),
            u.value != null || !V.value && r.value != null ? (d(), pe(Ei, {
              key: 4,
              value: u.value ?? r.value,
              t: te(l)
            }, null, 8, ["value", "t"])) : R("", !0),
            (Z = r.value) != null && Z.ticket ? (d(!0), f(z, { key: 5 }, oe(r.value.messages, (A) => {
              var ie;
              return d(), f(z, null, [
                (ie = A.attachment) != null && ie.startsWith("media:") ? (d(), f("a", {
                  key: 0,
                  href: ke.value + "/tickets/download?id=" + encodeURIComponent(r.value.ticket.id) + "&file=" + encodeURIComponent(A.attachment.slice(6)),
                  download: ""
                }, m(te(l)("دریافت پیوست", "Download attachment")) + " · " + m(A.authorName), 9, dv)) : R("", !0)
              ], 64);
            }), 256)) : R("", !0),
            C.value ? (d(), f("div", cv, [
              (d(!0), f(z, null, oe(st.value, (A) => (d(), f("button", {
                key: A.key,
                disabled: c.value,
                onClick: (ie) => fe(A, C.value)
              }, m(A.title), 9, fv))), 128))
            ])) : R("", !0)
          ], 64)) : R("", !0)
        ], 64)) : R("", !0)
      ], 40, Hf);
    };
  }
};
function tt(e, t, l, n, a) {
  return (i) => () => ae(vv, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const mv = tt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), hv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mv
}, Symbol.toStringTag, { value: "Module" })), pv = ["id"], gv = { class: "place-actions" }, yv = { key: 1 }, bv = { key: 1 }, Ba = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = U([]), n = U([]), a = U(!1), i = U(""), s = U(""), o = U({}), r = U(!1), u = U(!1), c = se(() => l.value.map(Oi)), p = se(() => t[e.depth]), h = se(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...p.value.code ? [{ key: p.value.code, label: p.value.caption, width: 140 }] : []]);
    async function y(j, D = "GET", T) {
      const J = await fetch("/v1/api/" + j, { method: D, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: T && JSON.stringify(T) });
      if (!J.ok) throw Error(J.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return D === "GET" ? J.json() : null;
    }
    let g;
    async function w() {
      g == null || g.abort();
      const j = g = new AbortController(), D = e.depth;
      a.value = !0, i.value = "";
      try {
        const [T, J] = await Promise.all([va(t[D].api, j.signal), D ? va(t[D - 1].api, j.signal) : []]);
        if (j.signal.aborted) return;
        n.value = T.map((F) => ({ ...F, parent: Oi(F.province || F.country || {}).label })), l.value = J;
      } catch {
        j.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        j === g && (a.value = !1);
      }
    }
    function I(j = {}, D = !1) {
      var T, J;
      i.value = s.value = "", o.value = { ...j, parentId: ((T = j.province) == null ? void 0 : T.id) || ((J = j.country) == null ? void 0 : J.id) }, u.value = D, r.value = !0;
    }
    async function P() {
      var de, fe;
      if (a.value) return;
      const { id: j, name: D } = o.value;
      if (!(D != null && D.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: T, code: J } = p.value, F = l.value.find((ye) => ye.id === o.value.parentId);
      if (e.depth && !F && !u.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const _ = { name: D.trim(), countryId: e.depth === 1 ? F == null ? void 0 : F.id : (de = F == null ? void 0 : F.country) == null ? void 0 : de.id, provinceId: e.depth === 2 ? F == null ? void 0 : F.id : void 0 };
      J && (_[J] = ((fe = o.value[J]) == null ? void 0 : fe.trim()) || null), a.value = !0;
      try {
        await y(T + (j ? "/" + j : ""), u.value ? "DELETE" : j ? "PUT" : "POST", u.value ? void 0 : _), r.value = !1, s.value = u.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (ye) {
        i.value = ye.message;
        return;
      } finally {
        a.value = !1;
      }
      await w();
    }
    return (j, D) => (d(), f("details", {
      id: e.anchor,
      class: "places",
      onToggle: D[8] || (D[8] = xe((T) => T.target.open && w(), ["self"]))
    }, [
      v("summary", null, m(p.value.title), 1),
      r.value ? R("", !0) : (d(), pe(bl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: D[0] || (D[0] = (T) => i.value = "")
      }, null, 8, ["message"])),
      Q(bl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: D[1] || (D[1] = (T) => s.value = "")
      }, null, 8, ["message"]),
      (d(), pe(Wl, {
        "action-width": 170,
        key: e.depth,
        title: p.value.title,
        rows: n.value,
        columns: h.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards", "list"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": a.value
      }, {
        toolbar: ue(() => [
          Q(Ie, {
            disabled: a.value,
            onClick: D[2] || (D[2] = (T) => I())
          }, {
            default: ue(() => [
              X(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: ue(({ row: T }) => [
          v("div", gv, [
            Q(Ie, {
              size: "sm",
              variant: "outline",
              disabled: a.value,
              onClick: (J) => I(T)
            }, {
              default: ue(() => [
                X(m(e.t("ویرایش", "Edit")), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            Q(Ie, {
              size: "sm",
              tone: "danger",
              variant: "outline",
              disabled: a.value,
              onClick: (J) => I(T, !0)
            }, {
              default: ue(() => [
                X(m(e.t("حذف", "Delete")), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      Q(Wt, {
        modelValue: r.value,
        "onUpdate:modelValue": [
          D[6] || (D[6] = (T) => r.value = T),
          D[7] || (D[7] = (T) => i.value = "")
        ],
        title: p.value.title
      }, {
        default: ue(() => [
          v("form", {
            onSubmit: xe(P, ["prevent"])
          }, [
            i.value ? (d(), pe(te(ll), {
              key: 0,
              tone: "danger"
            }, {
              default: ue(() => [
                X(m(i.value), 1)
              ]),
              _: 1
            })) : R("", !0),
            u.value ? (d(), f("p", yv, m(o.value.name) + " · " + m(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (d(), f(z, { key: 2 }, [
              Q(De, {
                modelValue: o.value.name,
                "onUpdate:modelValue": D[3] || (D[3] = (T) => o.value.name = T),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (d(), pe(ml, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": D[4] || (D[4] = (T) => o.value.parentId = T),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : R("", !0),
              e.depth && o.value.id ? (d(), f("small", bv, m(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : R("", !0),
              p.value.code ? (d(), pe(De, {
                key: 2,
                modelValue: o.value[p.value.code],
                "onUpdate:modelValue": D[5] || (D[5] = (T) => o.value[p.value.code] = T),
                name: p.value.code,
                label: p.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : R("", !0)
            ], 64)),
            Q(Ie, {
              type: "submit",
              tone: u.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: ue(() => [
                X(m(u.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, pv));
  }
}, kv = (e) => () => ae(Ba, { t: e, depth: 2, anchor: "cities" }), wv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: kv
}, Symbol.toStringTag, { value: "Module" })), Cv = tt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Sv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cv
}, Symbol.toStringTag, { value: "Module" })), $v = { class: "library" }, xv = { class: "media-space" }, Vv = ["max", "value", "aria-label"], Pv = ["accept"], Tv = ["disabled"], Ov = { value: "" }, Iv = ["disabled"], Ev = {
  key: 0,
  role: "alert"
}, Av = { role: "status" }, Uv = { class: "media-cards" }, Mv = ["onClick"], Rv = ["src", "alt"], jv = { key: 1 }, Nv = { key: 1 }, Dv = {
  key: 2,
  class: "pair"
}, qv = ["disabled"], Lv = ["disabled"], Fv = ["src", "alt"], Bv = ["href"], zv = {
  key: 1,
  role: "alert"
}, Hv = ["disabled"], Kv = ["disabled"], to = /* @__PURE__ */ Kt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = U([]), a = U([]), i = U(0), s = U(0), o = U(0), r = U(0), u = U(""), c = U(""), p = U(!1), h = U(!1), y = U(""), g = U(""), w = U(!1), I = U(), P = U(), j = U(""), D = U(!!e.picker), T = (L) => "/media/library/" + L;
    function J(L) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        L >= 1073741824 ? L / 1073741824 : L >= 1048576 ? L / 1048576 : L / 1024
      ) + (L >= 1073741824 ? " GiB" : L >= 1048576 ? " MiB" : " KiB");
    }
    async function F(L, B = "GET", H) {
      const Y = await fetch("/api/v1/media" + L, {
        method: B,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": H instanceof File ? "application/octet-stream" : "application/json"
        },
        body: H,
        cache: "no-store"
      });
      if (!Y.ok) throw Y.status;
      if (Y.status !== 204) return Y.json();
    }
    async function _(L) {
      if (!h.value) {
        h.value = !0, y.value = "", g.value = "";
        try {
          await L();
        } catch (B) {
          const H = {
            409: e.t(
              "فایل در حال استفاده، تکراری با دسترسی متفاوت یا نسخه قدیمی است.",
              "In use, different access for duplicate or stale version."
            ),
            413: e.t(
              "حجم یا ابعاد فایل بیش از حد مجاز است.",
              "Size or dimensions exceeded."
            ),
            507: e.t("فضای رسانه کافی نیست.", "Quota exceeded."),
            429: e.t("پردازشگر مشغول است. دوباره تلاش کنید.", "Busy. Try again."),
            400: e.t(
              "نام، مسیر پوشه یا محتوای فایل معتبر نیست.",
              "Invalid name, folder or file."
            )
          };
          y.value = H[Number(B)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function de(L = 0) {
      const B = await F(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: p.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(L)
        })
      );
      n.value = B.files, a.value = B.folders, i.value = B.used, s.value = B.quota, o.value = B.total, r.value = L;
    }
    Nt(() => _(() => de()));
    function fe() {
      var B, H;
      const L = (H = (B = P.value) == null ? void 0 : B.files) == null ? void 0 : H[0];
      L && _(async () => {
        const Y = await F(
          "?" + new URLSearchParams({
            name: L.name,
            imageOnly: String(!!e.picker),
            public: String(D.value),
            folder: j.value
          }),
          "POST",
          L
        );
        u.value = "", c.value = "", p.value = !1, P.value.value = "", await de(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + Y.name, e.picker && Y.thumbnail && l("pick", Y.id);
      });
    }
    function ye(L) {
      y.value = "", I.value = { ...L }, w.value = !0;
    }
    async function Ce(L = !1) {
      const B = I.value;
      L && !await Cl(e.t("فایل حذف شود؟ ", "Delete file? ") + B.name) || _(async () => {
        await F(
          "/" + B.id,
          L ? "DELETE" : "PUT",
          JSON.stringify({
            name: B.name,
            folder: B.folder,
            public: B.public,
            alt: B.alt,
            revision: B.revision
          })
        ), w.value = !1, await de(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (L, B) => (d(), f("div", $v, [
      v("div", xv, [
        v("strong", null, m(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("bdi", null, m(J(i.value)) + " / " + m(J(s.value)), 1),
        v("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, Vv)
      ]),
      v("form", {
        class: "media-tools",
        onSubmit: xe(fe, ["prevent"])
      }, [
        v("label", null, [
          X(m(e.t("فایل", "File")), 1),
          v("input", {
            ref_key: "input",
            ref: P,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, Pv)
        ]),
        Q(De, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: j.value,
          "onUpdate:modelValue": B[0] || (B[0] = (H) => j.value = H),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? R("", !0) : (d(), pe(hl, {
          key: 0,
          kind: "switch",
          modelValue: D.value,
          "onUpdate:modelValue": B[1] || (B[1] = (H) => D.value = H)
        }, {
          default: ue(() => [
            X(m(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", { disabled: h.value }, m(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Tv)
      ], 32),
      v("small", null, m(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      v("form", {
        class: "media-tools",
        onSubmit: B[5] || (B[5] = xe((H) => _(() => de()), ["prevent"]))
      }, [
        Q(De, {
          modelValue: u.value,
          "onUpdate:modelValue": B[2] || (B[2] = (H) => u.value = H),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          X(m(e.t("پوشه", "Folder")), 1),
          ve(v("select", {
            "onUpdate:modelValue": B[3] || (B[3] = (H) => c.value = H)
          }, [
            v("option", Ov, m(e.t("همه", "All")), 1),
            (d(!0), f(z, null, oe(a.value, (H) => (d(), f("option", { key: H }, m(H), 1))), 128))
          ], 512), [
            [He, c.value]
          ])
        ]),
        Q(hl, {
          modelValue: p.value,
          "onUpdate:modelValue": B[4] || (B[4] = (H) => p.value = H)
        }, {
          default: ue(() => [
            X(m(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: h.value }, m(e.t("جست‌وجو در رسانه", "Find media")), 9, Iv)
      ], 32),
      y.value && !w.value ? (d(), f("p", Ev, m(y.value), 1)) : R("", !0),
      v("p", Av, m(h.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      v("div", Uv, [
        (d(!0), f(z, null, oe(n.value, (H) => (d(), f("button", {
          key: H.id,
          type: "button",
          class: "asset",
          onClick: (Y) => e.picker ? l("pick", H.id) : ye(H)
        }, [
          H.thumbnail ? (d(), f("img", {
            key: 0,
            src: T(H.id) + "?thumb=1",
            alt: H.alt,
            loading: "lazy"
          }, null, 8, Rv)) : (d(), f("bdi", jv, m(H.mime), 1)),
          B[15] || (B[15] = X()),
          v("bdi", null, m(H.name), 1),
          v("small", null, m(H.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + m(J(H.size + H.thumbnail)) + " · " + m(H.references) + " " + m(e.t("ارجاع", "links")), 1)
        ], 8, Mv))), 128))
      ]),
      !o.value && !h.value ? (d(), f("p", Nv, m(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : R("", !0),
      o.value > 30 ? (d(), f("div", Dv, [
        v("button", {
          type: "button",
          disabled: !r.value,
          onClick: B[6] || (B[6] = (H) => _(() => de(r.value - 30)))
        }, m(e.t("قبلی", "Previous")), 9, qv),
        v("button", {
          type: "button",
          disabled: r.value + 30 >= o.value,
          onClick: B[7] || (B[7] = (H) => _(() => de(r.value + 30)))
        }, m(e.t("بعدی", "Next")), 9, Lv)
      ])) : R("", !0),
      Q(Wt, {
        modelValue: w.value,
        "onUpdate:modelValue": B[14] || (B[14] = (H) => w.value = H),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: ue(() => [
          I.value ? (d(), f("form", {
            key: 0,
            onSubmit: B[13] || (B[13] = xe((H) => Ce(), ["prevent"]))
          }, [
            v("bdi", null, m(I.value.id), 1),
            I.value.thumbnail ? (d(), f("img", {
              key: 0,
              src: T(I.value.id) + "?thumb=1",
              alt: I.value.alt
            }, null, 8, Fv)) : R("", !0),
            Q(De, {
              required: "",
              modelValue: I.value.name,
              "onUpdate:modelValue": B[8] || (B[8] = (H) => I.value.name = H),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            Q(De, {
              modelValue: I.value.folder,
              "onUpdate:modelValue": B[9] || (B[9] = (H) => I.value.folder = H),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            Q(De, {
              modelValue: I.value.alt,
              "onUpdate:modelValue": B[10] || (B[10] = (H) => I.value.alt = H),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            Q(hl, {
              modelValue: I.value.public,
              "onUpdate:modelValue": B[11] || (B[11] = (H) => I.value.public = H),
              disabled: !!I.value.references
            }, {
              default: ue(() => [
                X(m(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: T(I.value.id) + "?download=1"
            }, m(e.t("دریافت فایل", "Download")), 9, Bv),
            y.value ? (d(), f("p", zv, m(y.value), 1)) : R("", !0),
            v("button", { disabled: h.value }, m(e.t("ذخیرهٔ فایل", "Save file")), 9, Hv),
            v("button", {
              class: "link",
              type: "button",
              disabled: h.value || !!I.value.references,
              onClick: B[12] || (B[12] = (H) => Ce(!0))
            }, m(e.t("حذف فایل", "Delete file")), 9, Kv)
          ], 32)) : R("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), bn = /* @__PURE__ */ Kt({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = U(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (d(), f(z, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, m(e.label), 1),
      (d(), pe(Qo, { to: "body" }, [
        Q(Wt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: ue(() => [
            l.value ? (d(), pe(to, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : R("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : R("", !0);
  }
}), Wv = ["id"], Jv = ["aria-pressed", "onClick"], Gv = { class: "pub-grid" }, Xv = ["placeholder", "aria-label"], _v = { class: "pub-line" }, Yv = { key: 0 }, Zv = ["onClick", "aria-pressed"], Qv = ["title"], em = {
  key: 0,
  "aria-hidden": "true"
}, tm = ["value"], lm = { key: 0 }, nm = { key: 0 }, am = { class: "pub-line" }, im = ["aria-label"], sm = {
  key: 0,
  class: "pub-check"
}, om = ["onUpdate:modelValue"], rm = ["value"], um = { class: "pub-line" }, dm = ["src"], cm = ["onClick"], fm = { key: 6 }, vm = { class: "pub-line" }, mm = ["onUpdate:modelValue", "aria-label"], hm = { class: "pub-check" }, pm = ["disabled"], gm = ["href"], ym = ["disabled"], bm = {
  role: "status",
  "aria-live": "polite"
}, lo = /* @__PURE__ */ Kt({
  __name: "Publishing",
  props: {
    t: { type: Function },
    module: {}
  },
  setup(e) {
    const t = e.module === "navigation", l = "/api/v1/" + e.module, n = {
      page: e.t("صفحه", "Page"),
      article: e.t("مقاله", "Article"),
      category: t ? e.t("دستهٔ کالا", "Product category") : e.t("دستهٔ مقاله", "Topic"),
      collection: e.t("مجموعه", "Collection"),
      ...t ? {
        product: e.t("کالا", "Product"),
        brand: e.t("برند", "Brand"),
        topic: e.t("دستهٔ مجله", "Journal topic"),
        link: e.t("پیوند", "Link"),
        group: e.t("گروه", "Group")
      } : { banner: e.t("بنر", "Banner") }
    }, a = {
      header: e.t("بالای سایت", "Header"),
      mobile: e.t("موبایل", "Mobile"),
      account: e.t("حساب", "Account"),
      footer: e.t("پایین سایت", "Footer")
    }, i = U([]), s = U([]), o = U([]), r = U([]), u = U({}), c = U("page"), p = U("header"), h = U(!1), y = U(""), g = U(""), w = U(""), I = U(""), P = U({}), j = U({}), D = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function T(E) {
      const V = E ? { ...i.value.find((S) => S.id === E.id) || E } : t ? {
        location: p.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: c.value,
        products: [],
        tags: [],
        brand: "",
        category: "",
        maxPrice: 0
      };
      u.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...V
      }, I.value = (V.tags || []).join("، ");
      for (const S of Object.keys(D)) {
        const le = V[S] ? new Date(V[S]) : null, ke = le ? new Date(le.getTime() - le.getTimezoneOffset() * 6e4).toISOString() : "";
        P.value[S] = ke.slice(0, 10), j.value[S] = ke.slice(11, 16) || "00:00";
      }
    }
    T();
    async function J(E, V = "GET", S) {
      const le = await fetch(E, {
        method: V,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: S ? JSON.stringify(S) : void 0
      });
      if (!le.ok)
        throw new Error(
          le.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : le.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return le.status === 204 ? null : le.json();
    }
    async function F(E) {
      if (!h.value) {
        h.value = !0, y.value = "";
        try {
          await E();
        } catch (V) {
          y.value = V.message;
        } finally {
          h.value = !1;
        }
      }
    }
    async function _() {
      const [E, V, S] = await Promise.all([
        J(l),
        J("/api/v1/catalog/taxonomy"),
        t ? J("/api/v1/content") : null
      ]);
      i.value = E, o.value = V.terms, s.value = S || E, await de();
    }
    async function de() {
      const E = await J(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(w.value)
      ), V = r.value.filter(
        (S) => {
          var le;
          return u.value.target === S.id || ((le = u.value.products) == null ? void 0 : le.includes(S.id));
        }
      );
      r.value = [
        ...new Map([...V, ...E].map((S) => [S.id, S])).values()
      ];
    }
    function fe(E) {
      t ? p.value = E : c.value = E, g.value = "", y.value = "", T();
    }
    const ye = se(
      () => i.value.filter(
        (E) => t ? E.location === p.value : E.kind === c.value
      )
    );
    function Ce(E, V) {
      const S = [E.title || E.name];
      let le = E.parent;
      for (; le && S.length < 10; ) {
        const ke = V.find((st) => st.id === le);
        if (!ke) break;
        S.unshift(ke.title || ke.name), le = ke.parent;
      }
      return S.join(" / ");
    }
    const L = se(() => {
      const E = t ? ye.value : i.value.filter((qe) => qe.kind === "category"), V = /* @__PURE__ */ new Map(), S = new Set(E.map((qe) => qe.id));
      for (const qe of E) {
        const Se = S.has(qe.parent) ? qe.parent : "";
        V.has(Se) || V.set(Se, []), V.get(Se).push(qe);
      }
      const le = [], ke = /* @__PURE__ */ new Set();
      function st(qe, Se, ot) {
        for (const Ae of (V.get(qe) || []).sort((Fe, lt) => Fe.position - lt.position || Fe.title.localeCompare(lt.title, "fa"))) {
          if (ke.has(Ae.id)) continue;
          ke.add(Ae.id);
          const Fe = ot || Ae.id === u.value.id;
          le.push({ ...Ae, depth: Se, omit: Fe, label: Ce(Ae, E), branch: V.has(Ae.id) }), st(Ae.id, Se + 1, Fe);
        }
      }
      return st("", 0, !1), le;
    }), B = se(() => L.value.filter((E) => !E.omit)), H = se(() => (t || c.value === "category" ? L.value : ye.value.map((V) => ({ ...V, label: Ce(V, i.value), depth: 0 }))).filter((V) => ft(V.label).includes(ft(g.value))));
    function Y(E) {
      const V = E === "product" ? r.value : E === "brand" || E === "category" ? o.value.filter((le) => le.kind === E) : s.value.filter(
        (le) => le.kind === (E === "topic" ? "category" : E)
      ), S = V.map((le) => ({ value: le.id, label: Ce(le, V) }));
      if (E === "product")
        for (const le of t ? [u.value.target] : u.value.products || [])
          le && !S.some((ke) => ke.value === le) && S.push({
            value: le,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + le.slice(0, 8)
          });
      return S;
    }
    async function W(E = !1) {
      if (!E && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const V = { ...u.value };
      delete V.label, !(E && !await Cl(e.t("این مورد حذف شود؟", "Delete this entry?"))) && F(async () => {
        if (!t) {
          V.tags = I.value.split(/[,،]/).map((S) => S.trim()).filter(Boolean);
          for (const S of Object.keys(D))
            V[S] = P.value[S] ? (/* @__PURE__ */ new Date(
              P.value[S] + "T" + (j.value[S] || "00:00")
            )).toISOString() : null;
        }
        await J(
          l + (V.id ? "/" + V.id : ""),
          E ? "DELETE" : V.id ? "PUT" : "POST",
          E ? { revision: V.revision } : V
        ), T(), await _(), y.value = E ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function N(E) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[E.kind] + "/" + encodeURIComponent(E.slug);
    }
    return (E, V) => (d(), f("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: V[25] || (V[25] = xe((S) => S.target.open && F(_), ["self"]))
    }, [
      v("summary", null, m(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (d(!0), f(z, null, oe(t ? a : n, (S, le) => (d(), f("button", {
          "aria-pressed": le === (t ? p.value : c.value),
          onClick: (ke) => fe(String(le))
        }, m(S), 9, Jv))), 256))
      ]),
      v("div", Gv, [
        v("div", null, [
          ve(v("input", {
            type: "search",
            "onUpdate:modelValue": V[0] || (V[0] = (S) => g.value = S),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Xv), [
            [je, g.value]
          ]),
          v("div", _v, [
            v("button", {
              class: "link",
              onClick: V[1] || (V[1] = (S) => T())
            }, m(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: V[2] || (V[2] = (S) => F(_))
            }, m(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !H.value.length && !h.value ? (d(), f("p", Yv, m(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : R("", !0),
          v("ul", null, [
            (d(!0), f(z, null, oe(H.value, (S) => (d(), f("li", {
              key: S.id,
              class: Qe({ child: S.depth }),
              style: Qt({ paddingInlineStart: Math.min(S.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (le) => T(S),
                "aria-pressed": u.value.id === S.id
              }, [
                v("bdi", {
                  title: S.label
                }, [
                  S.depth ? (d(), f("span", em, "↳ ")) : R("", !0),
                  X(m(S.depth && !g.value ? S.title : S.label), 1)
                ], 8, Qv),
                v("small", null, m(S.published ? S.start && Date.parse(S.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : S.end && Date.parse(S.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Zv)
            ], 6))), 128))
          ])
        ]),
        (d(), f("form", {
          onSubmit: V[24] || (V[24] = xe((S) => W(), ["prevent"])),
          key: u.value.id || c.value + p.value
        }, [
          v("label", null, [
            X(m(e.t("عنوان", "Title")), 1),
            ve(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": V[3] || (V[3] = (S) => u.value.title = S),
              dir: "auto"
            }, null, 512), [
              [je, u.value.title]
            ])
          ]),
          t ? (d(), f(z, { key: 0 }, [
            v("label", null, [
              X(m(e.t("نوع مقصد", "Destination type")), 1),
              ve(v("select", {
                name: "destination",
                "onUpdate:modelValue": V[4] || (V[4] = (S) => u.value.kind = S),
                onChange: V[5] || (V[5] = (S) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (d(), f(z, null, oe(n, (S, le) => v("option", { value: le }, m(S), 9, tm)), 64))
              ], 544), [
                [He, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (d(), f("label", lm, [
              X(m(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ve(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": V[6] || (V[6] = (S) => u.value.target = S),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [je, u.value.target]
              ])
            ])) : R("", !0)
          ], 64)) : (d(), f(z, { key: 1 }, [
            v("label", null, [
              X(m(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ve(v("input", {
                name: "slug",
                "onUpdate:modelValue": V[7] || (V[7] = (S) => u.value.slug = S),
                dir: "auto"
              }, null, 512), [
                [je, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (d(), f("label", nm, [
              X(m(e.t("پیوند بنر", "Banner URL")), 1),
              ve(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": V[8] || (V[8] = (S) => u.value.link = S)
              }, null, 512), [
                [je, u.value.link]
              ])
            ])) : (d(), f(z, { key: 1 }, [
              v("label", null, [
                X(m(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ve(v("textarea", {
                  "onUpdate:modelValue": V[9] || (V[9] = (S) => u.value.summary = S),
                  rows: "2"
                }, null, 512), [
                  [je, u.value.summary]
                ])
              ]),
              v("label", null, [
                X(m(e.t("متن", "Body")), 1),
                ve(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": V[10] || (V[10] = (S) => u.value.body = S),
                  rows: "6"
                }, null, 512), [
                  [je, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (d(), f(z, { key: 2 }, [
              v("label", null, [
                X(m(e.t("نویسنده", "Author")), 1),
                ve(v("input", {
                  "onUpdate:modelValue": V[11] || (V[11] = (S) => u.value.author = S)
                }, null, 512), [
                  [je, u.value.author]
                ])
              ]),
              v("label", null, [
                X(m(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ve(v("input", {
                  "onUpdate:modelValue": V[12] || (V[12] = (S) => I.value = S)
                }, null, 512), [
                  [je, I.value]
                ])
              ])
            ], 64)) : R("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (d(), pe(ml, {
            key: 2,
            searchable: "",
            modelValue: u.value.parent,
            "onUpdate:modelValue": V[13] || (V[13] = (S) => u.value.parent = S),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...B.value.map((S) => ({ label: S.label, value: S.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : R("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (d(), f(z, { key: 3 }, [
            v("div", am, [
              ve(v("input", {
                "onUpdate:modelValue": V[14] || (V[14] = (S) => w.value = S),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: V[15] || (V[15] = Ht(xe((S) => F(de), ["prevent"]), ["enter"]))
              }, null, 40, im), [
                [je, w.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: V[16] || (V[16] = (S) => F(de))
              }, m(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? R("", !0) : (d(), pe(ml, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": V[17] || (V[17] = (S) => u.value.products = S),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: Y("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : R("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (d(), f(z, { key: 4 }, [
            Q(ml, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: u.value.target,
              "onUpdate:modelValue": V[18] || (V[18] = (S) => u.value.target = S),
              options: Y(u.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(u.value.kind) ? (d(), f("label", sm, [
              ve(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": V[19] || (V[19] = (S) => u.value.auto = S)
              }, null, 512), [
                [gl, u.value.auto]
              ]),
              X(m(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : R("", !0)
          ], 64)) : R("", !0),
          !t && c.value === "collection" ? (d(), f(z, { key: 5 }, [
            (d(), f(z, null, oe(["category", "brand"], (S) => v("label", null, [
              X(m(S === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              ve(v("select", {
                "onUpdate:modelValue": (le) => u.value[S] = le
              }, [
                V[26] || (V[26] = v("option", { value: "" }, "—", -1)),
                (d(!0), f(z, null, oe(Y(S), (le) => (d(), f("option", {
                  value: le.value
                }, m(le.label), 9, rm))), 256))
              ], 8, om), [
                [He, u.value[S]]
              ])
            ])), 64)),
            v("label", null, [
              X(m(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ve(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": V[20] || (V[20] = (S) => u.value.maxPrice = S)
              }, null, 512), [
                [
                  je,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : R("", !0),
          (d(!0), f(z, null, oe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (S) => (d(), f("div", um, [
            u.value[S] ? (d(), f("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[S] + "?thumb=1",
              alt: ""
            }, null, 8, dm)) : R("", !0),
            Q(bn, {
              t: e.t,
              label: S === "icon" ? e.t("انتخاب آیکون", "Pick icon") : S === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (le) => u.value[S] = le
            }, null, 8, ["t", "label", "onPick"]),
            u.value[S] ? (d(), f("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (le) => u.value[S] = ""
            }, m(e.t("برداشتن", "Remove")), 9, cm)) : R("", !0)
          ]))), 256)),
          v("label", null, [
            X(m(e.t("ترتیب", "Position")), 1),
            ve(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": V[21] || (V[21] = (S) => u.value.position = S),
              required: ""
            }, null, 512), [
              [
                je,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? R("", !0) : (d(), f("details", fm, [
            v("summary", null, m(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (d(), f(z, null, oe(D, (S, le) => v("div", vm, [
              Q(gn, {
                modelValue: P.value[le],
                "onUpdate:modelValue": (ke) => P.value[le] = ke,
                label: S,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ve(v("input", {
                type: "time",
                "onUpdate:modelValue": (ke) => j.value[le] = ke,
                "aria-label": S
              }, null, 8, mm), [
                [je, j.value[le]]
              ])
            ])), 64))
          ])),
          v("label", hm, [
            ve(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": V[22] || (V[22] = (S) => u.value.published = S)
            }, null, 512), [
              [gl, u.value.published]
            ]),
            X(m(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: h.value }, m(e.t("ذخیره تغییرها", "Save entry")), 9, pm),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (d(), f("a", {
            key: 7,
            href: N(u.value),
            target: "_blank",
            rel: "noopener"
          }, m(e.t("مشاهده در فروشگاه", "Open storefront")), 9, gm)) : R("", !0),
          u.value.id ? (d(), f("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: h.value,
            onClick: V[23] || (V[23] = (S) => W(!0))
          }, m(e.t("حذف مورد", "Delete entry")), 9, ym)) : R("", !0),
          v("p", bm, m(h.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, Wv));
  }
}), km = (e) => () => ae(lo, { t: e, module: "content" }), wm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: km
}, Symbol.toStringTag, { value: "Module" })), Cm = tt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Sm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cm
}, Symbol.toStringTag, { value: "Module" })), $m = tt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), xm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $m
}, Symbol.toStringTag, { value: "Module" })), Vm = tt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Pm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vm
}, Symbol.toStringTag, { value: "Module" })), Tm = tt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Om = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tm
}, Symbol.toStringTag, { value: "Module" })), Im = (e) => {
  const t = U(!1);
  return () => ae("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ae("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ae(to, { t: e }) : null
  ]);
}, Em = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Im
}, Symbol.toStringTag, { value: "Module" })), Am = tt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), Um = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Am
}, Symbol.toStringTag, { value: "Module" })), Mm = (e) => () => ae(Ba, { t: e, depth: 0, anchor: "locations" }), Rm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mm
}, Symbol.toStringTag, { value: "Module" })), jm = tt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jm
}, Symbol.toStringTag, { value: "Module" })), Dm = (e) => () => ae(lo, { t: e, module: "navigation" }), qm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dm
}, Symbol.toStringTag, { value: "Module" })), Lm = tt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Fm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lm
}, Symbol.toStringTag, { value: "Module" })), Bm = tt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), zm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bm
}, Symbol.toStringTag, { value: "Module" })), Hm = tt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Km = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hm
}, Symbol.toStringTag, { value: "Module" })), Wm = ["aria-label", "onClick"], Jm = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit"],
  setup(e) {
    const t = e;
    function l() {
      window.location.hash = "products-new";
    }
    const n = document.documentElement.lang, a = new Intl.NumberFormat(n), i = document.body.dataset.unit === "IRT", s = [
      { key: "title", label: t.t("نام کالا", "Product"), width: 240 },
      { key: "code", label: t.t("کد کالا", "SKU"), width: 126 },
      { key: "price", label: i ? t.t("قیمت (تومان)", "Price (IRT)") : t.t("قیمت (ریال)", "Price (IRR)"), width: 145 },
      { key: "stock", label: t.t("موجودی", "Stock"), width: 105 },
      { key: "state", label: t.t("وضعیت", "Status"), width: 115 },
      { key: "barcode", label: t.t("بارکد", "Barcode"), width: 130 }
    ], o = U({});
    async function r(c) {
      var h, y;
      const p = new URLSearchParams();
      for (const g of c) !g.photo && !(g.id in o.value) && (o.value[g.id] = null, p.append("preview", g.id));
      if (p.size)
        try {
          const g = await fetch("/api/v1/catalog/variants?" + p);
          if (!g.ok) throw Error();
          for (const w of (await g.json()).rows) o.value[w.item.id] = ((y = (h = w.images) == null ? void 0 : h[0]) == null ? void 0 : y.url) || null;
        } catch {
        }
    }
    const u = se(() => t.rows.map((c) => {
      var p, h;
      return {
        id: c.item.id,
        title: c.item.title,
        code: c.item.code,
        price: c.price / (i ? 10 : 1),
        stock: c.item.totalInventory,
        barcode: c.item.barcode,
        photo: ((h = (p = c.images) == null ? void 0 : p[0]) == null ? void 0 : h.url) || o.value[c.item.id],
        state: c.item.isActive ? c.item.isSellable ? c.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: c
      };
    }));
    return (c, p) => (d(), pe(Wl, {
      onVisible: r,
      rows: u.value,
      columns: s,
      locale: te(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards", "list"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: ue(() => [
        Q(Ie, {
          onClick: p[0] || (p[0] = (h) => l())
        }, {
          default: ue(() => [
            X(m(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-price": ue(({ value: h }) => [
        X(m(te(a).format(h)), 1)
      ]),
      "cell-stock": ue(({ value: h }) => [
        X(m(te(a).format(h)), 1)
      ]),
      actions: ue(({ row: h }) => [
        v("button", {
          type: "button",
          class: "edit-product",
          "aria-label": e.t("ویرایش ", "Edit ") + h.title,
          onClick: (y) => c.$emit("edit", h.source)
        }, m(e.t("ویرایش", "Edit")), 9, Wm)
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Gm(e) {
  const t = U(""), l = U(), n = U([]), a = U([]), i = U(), s = U(""), o = U(!1);
  async function r() {
    const h = await fetch("/api/v1/catalog/variants");
    if (!h.ok) throw Error();
    const y = await h.json();
    n.value = y.rows, a.value = y.units;
  }
  function u() {
    var y;
    const h = location.hash.slice(1);
    if (h === "products" && (i.value = void 0), h.startsWith("products-edit-")) {
      i.value = n.value.find((w) => w.item.id === h.slice(14)), l.value = void 0, t.value = "";
      const g = i.value;
      g && !((y = g.images) != null && y.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(g.item.id)).then((w) => w.json()).then((w) => {
        var I, P, j;
        i.value === g && (t.value = ((j = (P = (I = w.rows[0]) == null ? void 0 : I.images) == null ? void 0 : P[0]) == null ? void 0 : j.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", u), window.addEventListener("product-created", async () => {
    try {
      await r(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), r().then(u).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function c(h) {
    h.preventDefault();
    const y = i.value;
    if (!y || o.value) return;
    const g = new FormData(h.target), w = (P) => g.get(P) === "" ? null : Number(g.get(P)), I = {
      Media: l.value,
      Revision: y.revision,
      Code: g.get("code"),
      Barcode: g.get("barcode") || null,
      IsActive: g.has("active"),
      IsSellable: g.has("sellable"),
      Price: w("price"),
      Stock: w("stock"),
      TaxRate: w("tax"),
      DutyRate: w("duty"),
      PrimaryUnitId: g.get("primary") || null,
      SecondaryUnitId: g.get("secondary") || null,
      UnitsRatio: w("ratio"),
      ConsumerFee: w("consumerFee"),
      Weight: w("weight"),
      Volume: w("volume")
    };
    o.value = !0;
    try {
      const P = await fetch("/api/v1/catalog/variants/" + y.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(I) });
      if (P.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!P.ok) throw Error();
      await r(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function p(h) {
    var P, j;
    const y = h.item, g = (D, T, J, F = "number", _ = {}) => ae("label", [D, ae("input", { type: F, name: T, value: J, dir: "ltr", min: 0, step: "any", ..._ })]), w = (D, T, J) => ae("label", [D, ae("select", { name: T, value: (J == null ? void 0 : J.id) || "" }, [ae("option", { value: "" }, "—"), ...a.value.map((F) => ae("option", { value: F.id }, F.title))])]), I = (D, T, J) => ae("label", { class: "check" }, [ae("input", { type: "checkbox", name: D, checked: J }), T]);
    return ae("form", { key: y.id, onSubmit: c }, [
      ae("h2", y.title),
      t.value && !((P = l.value) != null && P.length) ? ae("img", { src: t.value, alt: y.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ae("div", { class: "gallery" }, (l.value ?? ((j = h.images) == null ? void 0 : j.map((D) => D.url)) ?? []).map((D, T, J) => ae("div", { key: D }, [
        ae("img", { src: D, alt: y.title, width: 72, height: 72 }),
        ae("button", { type: "button", class: "link", disabled: T === 0, onClick: () => l.value = [D, ...J.filter((F) => F !== D)] }, e("تصویر اصلی", "Cover")),
        ae("button", { type: "button", class: "link", onClick: () => l.value = J.filter((F) => F !== D) }, e("برداشتن", "Remove"))
      ]))),
      ae(bn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (D) => {
        var J;
        const T = l.value ?? ((J = h.images) == null ? void 0 : J.map((F) => F.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...T, "/media/library/" + D]));
      } }),
      ae("div", { class: "pair" }, [g(e("کد کالا", "SKU"), "code", y.code, "text", { required: !0 }), g(e("بارکد", "Barcode"), "barcode", y.barcode, "text")]),
      ae("div", { class: "pair" }, [g(e("قیمت به ریال", "Price in IRR"), "price", h.price, "number", { required: !0, min: 1, step: 1 }), g(e("موجودی", "Stock"), "stock", y.totalInventory, "number", { required: !0, step: 1 })]),
      ae("div", { class: "pair" }, [w(e("واحد اصلی", "Primary unit"), "primary", y.primaryUnit), w(e("واحد دوم", "Secondary unit"), "secondary", y.secondaryUnit)]),
      ae("div", { class: "pair" }, [g(e("وزن", "Weight"), "weight", y.weight), g(e("حجم", "Volume"), "volume", y.volume)]),
      g(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", y.consumerFee),
      g(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", y.unitsRatio),
      ae("div", { class: "pair" }, [g(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", y.taxRate), g(e("نرخ عوارض", "Duty rate"), "duty", y.dutyRate)]),
      ae("div", { class: "pair" }, [I("active", e("فعال", "Active"), y.isActive), I("sellable", e("قابل فروش", "Sellable"), y.isSellable)]),
      ae("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ae("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ae("section", { id: "products" }, [
    s.value ? ae("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : ae(Jm, { rows: n.value, t: e, onEdit: (h) => {
      s.value = "", location.hash = "products-edit-" + h.item.id;
    } })
  ]);
}
const Xm = "after", _m = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gm,
  placement: Xm
}, Symbol.toStringTag, { value: "Module" })), Ym = (e) => () => ae(Ba, { t: e, depth: 1, anchor: "provinces" }), Zm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ym
}, Symbol.toStringTag, { value: "Module" })), Qm = { id: "ratings" }, eh = ["disabled"], th = { role: "status" }, lh = ["disabled", "onClick"], nh = ["disabled", "onClick"], ah = /* @__PURE__ */ Kt({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = U([]), l = U(!1), n = U("");
    async function a(i = "", s = !1) {
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          const o = "/checkout/api/ratings/pending";
          if (i && !(await fetch(o + "/" + i, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: s })
          })).ok)
            throw Error();
          const r = await fetch(o);
          if (!r.ok) throw Error();
          const u = await r.json();
          t.value = u, t.value.length || (n.value = e.t("امتیازی در صف نیست.", "Queue empty."));
        } catch {
          n.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          l.value = !1;
        }
      }
    }
    return (i, s) => (d(), f("section", Qm, [
      v("h2", null, m(e.t("بررسی امتیازها", "Rating moderation")), 1),
      v("button", {
        disabled: l.value,
        onClick: s[0] || (s[0] = (o) => a())
      }, m(e.t("دریافت امتیازها", "Load pending ratings")), 9, eh),
      v("p", th, m(n.value), 1),
      (d(!0), f(z, null, oe(t.value, (o, r) => (d(), f("div", {
        key: o.id
      }, [
        v("b", null, [
          X(m(o.kind === "seller" ? e.t("فروشگاه", "Store") : o.kind === "product" ? e.t("کالا", "Product") : o.kind) + " · ", 1),
          v("bdi", null, m(o.key), 1),
          X(" · " + m("★".repeat(o.stars)), 1)
        ]),
        v("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !0)
        }, m(e.t("انتشار", "Publish")), 9, lh),
        v("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !1)
        }, m(e.t("رد", "Decline")), 9, nh)
      ]))), 128))
    ]));
  }
}), ih = (e) => () => ae(ah, { t: e }), sh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ih
}, Symbol.toStringTag, { value: "Module" })), oh = tt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), rh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oh
}, Symbol.toStringTag, { value: "Module" })), uh = { id: "reviews" }, dh = ["disabled"], ch = { role: "status" }, fh = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, vh = ["disabled", "onClick"], mh = ["disabled", "onClick"], hh = /* @__PURE__ */ Kt({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = U([]), l = U([]), n = U(!1), a = U("");
    async function i(s = "", o = !1) {
      if (!n.value) {
        n.value = !0, a.value = "";
        try {
          const r = "/checkout/api/moderation";
          if (s && !(await fetch(r + "/" + s, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: o })
          })).ok)
            throw Error();
          const u = await fetch(r);
          if (!u.ok) throw Error();
          const c = await u.json();
          t.value = c.reviews, l.value = c.items, t.value.length || (a.value = e.t("صف بررسی خالی است.", "Queue empty."));
        } catch {
          a.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (s, o) => (d(), f("section", uh, [
      v("h2", null, m(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      v("button", {
        disabled: n.value,
        onClick: o[0] || (o[0] = (r) => i())
      }, m(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, dh),
      v("p", ch, m(a.value), 1),
      (d(!0), f(z, null, oe(t.value, (r, u) => {
        var c, p;
        return d(), f("div", {
          key: r.id
        }, [
          v("b", null, m((c = l.value[u]) == null ? void 0 : c.name) + " · " + m((p = l.value[u]) == null ? void 0 : p.code), 1),
          v("p", fh, m(r.text), 1),
          v("button", {
            disabled: n.value,
            onClick: (h) => i(r.id, !0)
          }, m(e.t("انتشار", "Publish")), 9, vh),
          v("button", {
            disabled: n.value,
            onClick: (h) => i(r.id, !1)
          }, m(e.t("رد", "Decline")), 9, mh)
        ]);
      }), 128))
    ]));
  }
}), ph = (e) => () => ae(hh, { t: e }), gh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ph
}, Symbol.toStringTag, { value: "Module" })), yh = tt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), bh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yh
}, Symbol.toStringTag, { value: "Module" })), kh = ["disabled", "aria-pressed", "onClick"], wh = {
  key: 0,
  role: "alert"
}, Ch = {
  key: 1,
  role: "status"
}, Sh = ["inert"], $h = ["aria-pressed", "onClick"], xh = { key: 0 }, Vh = { value: "" }, Ph = ["disabled", "value"], Th = {
  key: 1,
  class: "pair"
}, Oh = {
  key: 0,
  class: "tax-asset"
}, Ih = {
  key: 1,
  class: "tax-asset"
}, Eh = ["value"], Ah = { key: 0 }, Uh = { key: 1 }, Mh = ["aria-pressed", "onClick"], Rh = { key: 0 }, jh = ["value"], Nh = { key: 0 }, Dh = { key: 1 }, qh = ["value"], Lh = ["onUpdate:modelValue"], Fh = ["value"], Bh = ["onUpdate:modelValue", "inputmode"], zh = /* @__PURE__ */ Kt({
  __name: "Taxonomy",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = [
      ["category", e.t("دسته‌بندی", "Categories")],
      ["brand", e.t("برند", "Brands")],
      ["attribute", e.t("ویژگی", "Attributes")],
      ["group", e.t("اتصال به محصول", "Assign products")]
    ], l = [
      ["text", e.t("متن", "Text")],
      ["number", e.t("عدد", "Number")],
      ["choice", e.t("گزینه‌ای", "Choice")],
      ["boolean", e.t("بله یا خیر", "Boolean")]
    ], n = U("category"), a = U([]), i = U([]), s = U(), o = U(""), r = U(!1), u = U(""), c = U(""), p = U(!1), h = U([]), y = U(), g = U(), w = U(""), I = U(""), P = se(() => {
      const Y = [];
      function W(N, E) {
        for (const V of N) {
          const S = E + V.name;
          Y.push({ id: V.id, name: S }), W(V.children || [], S + " / ");
        }
      }
      return W(i.value, ""), Y;
    }), j = se(() => a.value.filter((Y) => Y.kind === "brand")), D = se(() => a.value.filter((Y) => Y.kind === "attribute")), T = se(
      () => n.value === "category" ? P.value : n.value === "brand" ? j.value : D.value
    );
    async function J(Y, W = "GET", N) {
      const E = await fetch("/api/v1/catalog/" + Y, {
        method: W,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(N),
        cache: "no-store"
      });
      if (!E.ok) throw E.status;
      if (E.status !== 204) return E.json();
    }
    async function F(Y) {
      if (!r.value) {
        r.value = !0, u.value = "", c.value = "";
        try {
          await Y();
        } catch (W) {
          c.value = W === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : W === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : W === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          r.value = !1;
        }
      }
    }
    async function _() {
      const Y = await J("taxonomy");
      a.value = Y.terms, i.value = Y.tree, p.value = !0;
    }
    function de(Y = "") {
      var N;
      const W = a.value.find((E) => E.id === Y);
      s.value = W ? { ...W, parent: W.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((N = W == null ? void 0 : W.options) == null ? void 0 : N.join(`
`)) || "";
    }
    function fe(Y) {
      F(async () => {
        n.value = Y, s.value = void 0, y.value = void 0, g.value = void 0, await _(), Y === "group" && await L("");
      });
    }
    function ye() {
      F(async () => {
        const Y = { ...s.value };
        Y.kind === "attribute" && (Y.options = Y.type === "choice" ? o.value.split(/\r?\n/).map((W) => W.trim()).filter(Boolean) : []), await J(Y.id ? "terms/" + Y.id : "terms", Y.id ? "PUT" : "POST", Y), s.value = void 0, await _(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function Ce() {
      const Y = s.value;
      await Cl(e.t("حذف شود؟ ", "Delete? ") + Y.name) && F(async () => {
        await J("terms/" + Y.id, "DELETE", { revision: Y.revision }), s.value = void 0, await _(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function L(Y) {
      const W = await J(
        "groups?" + (Y ? "after=" + Y + "&" : "") + "q=" + encodeURIComponent(w.value)
      );
      h.value = W, I.value = Y, y.value = void 0, g.value = void 0;
    }
    function B(Y) {
      F(async () => {
        const W = await J("groups/" + Y.id);
        y.value = Y, g.value = W;
      });
    }
    function H() {
      F(async () => {
        const Y = g.value, W = Object.fromEntries(
          Object.entries(Y.values).filter(([, N]) => N == null ? void 0 : N.trim())
        );
        await J("groups/" + y.value.id, "PUT", {
          ...Y,
          values: W,
          primary: Y.categories.length === 1 ? Y.categories[0] : Y.categories.length ? Y.primary : ""
        }), Y.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (Y, W) => (d(), f("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: W[18] || (W[18] = (N) => {
        N.target.open && !p.value && fe("category");
      })
    }, [
      v("summary", null, m(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      v("nav", null, [
        (d(), f(z, null, oe(t, ([N, E]) => v("button", {
          key: N,
          type: "button",
          disabled: r.value,
          "aria-pressed": n.value === N,
          onClick: (V) => fe(N)
        }, m(E), 9, kh)), 64))
      ]),
      c.value ? (d(), f("p", wh, m(c.value), 1)) : R("", !0),
      u.value ? (d(), f("p", Ch, m(u.value), 1)) : R("", !0),
      p.value ? (d(), f("div", {
        key: 2,
        class: "tax-grid",
        inert: r.value
      }, [
        n.value !== "group" ? (d(), f(z, { key: 0 }, [
          v("div", null, [
            v("button", {
              type: "button",
              onClick: W[0] || (W[0] = (N) => de())
            }, m(e.t("افزودن", "Add")), 1),
            v("ul", null, [
              (d(!0), f(z, null, oe(T.value, (N) => {
                var E;
                return d(), f("li", {
                  key: N.id
                }, [
                  v("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": N.id === ((E = s.value) == null ? void 0 : E.id),
                    onClick: (V) => de(N.id)
                  }, m(N.name), 9, $h)
                ]);
              }), 128))
            ])
          ]),
          s.value ? (d(), f("form", {
            key: s.value.id,
            onSubmit: xe(ye, ["prevent"])
          }, [
            Q(De, {
              modelValue: s.value.name,
              "onUpdate:modelValue": W[1] || (W[1] = (N) => s.value.name = N),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            Q(De, {
              modelValue: s.value.slug,
              "onUpdate:modelValue": W[2] || (W[2] = (N) => s.value.slug = N),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            Q(De, {
              modelValue: s.value.position,
              "onUpdate:modelValue": W[3] || (W[3] = (N) => s.value.position = N),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            n.value === "category" ? (d(), f("label", xh, [
              X(m(e.t("والد", "Parent")), 1),
              ve(v("select", {
                "onUpdate:modelValue": W[4] || (W[4] = (N) => s.value.parent = N)
              }, [
                v("option", Vh, m(e.t("ریشه", "Root")), 1),
                (d(!0), f(z, null, oe(P.value, (N) => (d(), f("option", {
                  key: N.id,
                  disabled: N.id === s.value.id,
                  value: N.id
                }, m(N.name), 9, Ph))), 128))
              ], 512), [
                [He, s.value.parent]
              ])
            ])) : R("", !0),
            n.value !== "attribute" ? (d(), f("div", Th, [
              Q(De, {
                modelValue: s.value.image,
                "onUpdate:modelValue": W[5] || (W[5] = (N) => s.value.image = N),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              Q(De, {
                modelValue: s.value.icon,
                "onUpdate:modelValue": W[6] || (W[6] = (N) => s.value.icon = N),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              Q(bn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: W[7] || (W[7] = (N) => {
                  s.value && (s.value.image = N);
                })
              }, null, 8, ["t", "label"]),
              Q(bn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: W[8] || (W[8] = (N) => {
                  s.value && (s.value.icon = N);
                })
              }, null, 8, ["t", "label"]),
              s.value.image ? (d(), f("small", Oh, "media/taxonomy/" + m(s.value.image) + ".webp", 1)) : R("", !0),
              s.value.icon ? (d(), f("small", Ih, "media/icons/" + m(s.value.icon) + ".webp", 1)) : R("", !0)
            ])) : (d(), f(z, { key: 2 }, [
              v("label", null, [
                X(m(e.t("نوع مقدار", "Value type")), 1),
                ve(v("select", {
                  "onUpdate:modelValue": W[9] || (W[9] = (N) => s.value.type = N)
                }, [
                  (d(), f(z, null, oe(l, ([N, E]) => v("option", {
                    key: N,
                    value: N
                  }, m(E), 9, Eh)), 64))
                ], 512), [
                  [He, s.value.type]
                ])
              ]),
              s.value.type === "choice" ? (d(), f("label", Ah, [
                X(m(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                ve(v("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": W[10] || (W[10] = (N) => o.value = N)
                }, null, 512), [
                  [je, o.value]
                ])
              ])) : R("", !0)
            ], 64)),
            v("button", null, m(e.t("ذخیره", "Save")), 1),
            s.value.id ? (d(), f("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: Ce
            }, m(e.t("حذف", "Delete")), 1)) : R("", !0)
          ], 32)) : (d(), f("p", Uh, m(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (d(), f(z, { key: 1 }, [
          v("div", null, [
            v("form", {
              class: "tax-search",
              onSubmit: W[12] || (W[12] = xe((N) => F(() => L("")), ["prevent"]))
            }, [
              Q(De, {
                modelValue: w.value,
                "onUpdate:modelValue": W[11] || (W[11] = (N) => w.value = N),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              v("button", null, m(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            v("ul", null, [
              (d(!0), f(z, null, oe(h.value, (N) => {
                var E;
                return d(), f("li", {
                  key: N.id
                }, [
                  v("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": N.id === ((E = y.value) == null ? void 0 : E.id),
                    onClick: (V) => B(N)
                  }, m(N.name) + " · " + m(N.id), 9, Mh)
                ]);
              }), 128))
            ]),
            h.value.length ? R("", !0) : (d(), f("p", Rh, m(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            I.value ? (d(), f("button", {
              key: 1,
              class: "link",
              onClick: W[13] || (W[13] = (N) => F(() => L("")))
            }, m(e.t("از ابتدا", "First page")), 1)) : R("", !0),
            h.value.length === 50 ? (d(), f("button", {
              key: 2,
              onClick: W[14] || (W[14] = (N) => F(() => L(h.value.at(-1).id)))
            }, m(e.t("ادامه", "More")), 1)) : R("", !0)
          ]),
          g.value && y.value ? (d(), f("form", {
            key: 0,
            onSubmit: xe(H, ["prevent"])
          }, [
            v("h2", null, m(y.value.name), 1),
            v("label", null, [
              X(m(e.t("برند", "Brand")), 1),
              ve(v("select", {
                "onUpdate:modelValue": W[15] || (W[15] = (N) => g.value.brand = N)
              }, [
                W[19] || (W[19] = v("option", { value: "" }, "—", -1)),
                (d(!0), f(z, null, oe(j.value, (N) => (d(), f("option", {
                  key: N.id,
                  value: N.id
                }, m(N.name), 9, jh))), 128))
              ], 512), [
                [He, g.value.brand]
              ])
            ]),
            P.value.length ? (d(), f("fieldset", Nh, [
              v("legend", null, m(e.t("دسته‌ها", "Categories")), 1),
              (d(!0), f(z, null, oe(P.value, (N) => (d(), pe(hl, {
                key: N.id,
                value: N.id,
                modelValue: g.value.categories,
                "onUpdate:modelValue": W[16] || (W[16] = (E) => g.value.categories = E)
              }, {
                default: ue(() => [
                  X(m(N.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : R("", !0),
            g.value.categories.length > 1 ? (d(), f("label", Dh, [
              X(m(e.t("دستهٔ اصلی", "Primary category")), 1),
              ve(v("select", {
                required: "",
                "onUpdate:modelValue": W[17] || (W[17] = (N) => g.value.primary = N)
              }, [
                (d(!0), f(z, null, oe(P.value.filter(
                  (N) => g.value.categories.includes(N.id)
                ), (N) => (d(), f("option", {
                  key: N.id,
                  value: N.id
                }, m(N.name), 9, qh))), 128))
              ], 512), [
                [He, g.value.primary]
              ])
            ])) : R("", !0),
            (d(!0), f(z, null, oe(D.value, (N) => (d(), f("label", {
              key: N.id
            }, [
              X(m(N.name) + " ", 1),
              N.type === "choice" || N.type === "boolean" ? ve((d(), f("select", {
                key: 0,
                "onUpdate:modelValue": (E) => g.value.values[N.id] = E
              }, [
                W[20] || (W[20] = v("option", { value: "" }, "—", -1)),
                (d(!0), f(z, null, oe(N.type === "choice" ? N.options : ["true", "false"], (E) => (d(), f("option", {
                  key: E,
                  value: E
                }, m(N.type === "boolean" ? E === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : E), 9, Fh))), 128))
              ], 8, Lh)), [
                [He, g.value.values[N.id]]
              ]) : ve((d(), f("input", {
                key: 1,
                "onUpdate:modelValue": (E) => g.value.values[N.id] = E,
                inputmode: N.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, Bh)), [
                [je, g.value.values[N.id]]
              ])
            ]))), 128)),
            v("button", null, m(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : R("", !0)
        ], 64))
      ], 8, Sh)) : R("", !0)
    ], 32));
  }
}), Hh = (e) => () => ae(zh, { t: e }), Kh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hh
}, Symbol.toStringTag, { value: "Module" })), Wh = tt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Jh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wh
}, Symbol.toStringTag, { value: "Module" })), Gh = { class: "home-editor" }, Xh = ["disabled"], _h = ["onUpdate:modelValue"], Yh = ["onUpdate:modelValue"], Zh = { key: 0 }, Qh = ["onUpdate:modelValue", "required"], ep = { value: "" }, tp = ["value"], lp = ["value"], np = ["disabled", "onClick"], ap = ["disabled", "onClick"], ip = ["onClick"], sp = ["disabled", "onClick"], op = ["onClick"], rp = ["value"], up = ["disabled"], dp = { role: "status" }, cp = ["disabled"], Ui = "/api/v1/themes/home", fp = /* @__PURE__ */ Kt({
  __name: "HomeSections",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = {
      banner: e.t("بنر", "Banner"),
      category: e.t("دسته‌ها", "Categories"),
      products: e.t("کالاها", "Products"),
      brand: e.t("برندها", "Brands"),
      showcase: e.t("کالاهای یک مجموعه", "Collection products"),
      collection: e.t("مجموعه‌ها", "Collections"),
      article: e.t("مجله", "Journal")
    }, l = U(), n = U([]), a = U("banner"), i = U(""), s = U(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, p] = await Promise.all([
          fetch(Ui),
          fetch("/api/v1/content")
        ]);
        if (!c.ok || !p.ok) throw Error();
        l.value = await c.json(), n.value = await p.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function r() {
      s.value = !0;
      try {
        const c = await fetch(Ui, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (c.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!c.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function u(c, p) {
      const h = l.value.sections;
      h.splice(c + p, 0, h.splice(c, 1)[0]);
    }
    return Nt(o), (c, p) => (d(), f("details", Gh, [
      v("summary", null, m(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, m(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (d(), f("form", {
        key: 0,
        onSubmit: xe(r, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (d(!0), f(z, null, oe(l.value.sections, (h, y) => (d(), f("div", {
            key: y,
            class: "section-row"
          }, [
            v("strong", null, m(y + 1) + " · " + m(t[h.kind]), 1),
            v("label", null, [
              X(m(e.t("عنوان دلخواه", "Heading")), 1),
              ve(v("input", {
                "onUpdate:modelValue": (g) => h.heading = g,
                maxlength: "90"
              }, null, 8, _h), [
                [je, h.heading]
              ])
            ]),
            v("label", null, [
              X(m(h.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ve(v("input", {
                type: "number",
                "onUpdate:modelValue": (g) => h.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Yh), [
                [
                  je,
                  h.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(h.kind) ? (d(), f("label", Zh, [
              X(m(e.t("منبع", "Source")) + " ", 1),
              ve(v("select", {
                "onUpdate:modelValue": (g) => h.target = g,
                required: h.kind === "showcase"
              }, [
                v("option", ep, m(h.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (d(!0), f(z, null, oe(n.value.filter(
                  (g) => g.kind === (h.kind === "showcase" ? "collection" : h.kind)
                ), (g) => (d(), f("option", {
                  key: g.id,
                  value: g.id
                }, m(g.title), 9, tp))), 128)),
                h.target && !n.value.some((g) => g.id === h.target) ? (d(), f("option", {
                  key: 0,
                  value: h.target,
                  disabled: ""
                }, m(e.t("حذف شده", "Deleted")), 9, lp)) : R("", !0)
              ], 8, Qh), [
                [He, h.target]
              ])
            ])) : R("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (g) => u(y, -1)
              }, m(e.t("بالاتر", "Up")), 9, np),
              v("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (g) => u(y, 1)
              }, m(e.t("پایین‌تر", "Down")), 9, ap),
              h.kind !== "products" ? (d(), f(z, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => h.hidden = !h.hidden
                }, m(h.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, ip),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(y + 1, 0, { ...h })
                }, m(e.t("تکثیر", "Duplicate")), 9, sp),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(y, 1)
                }, m(e.t("حذف", "Delete")), 9, op)
              ], 64)) : R("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            X(m(e.t("بخش جدید", "New section")), 1),
            ve(v("select", {
              "onUpdate:modelValue": p[0] || (p[0] = (h) => a.value = h)
            }, [
              (d(!0), f(z, null, oe(Object.keys(t).filter((h) => h !== "products"), (h) => (d(), f("option", {
                key: h,
                value: h
              }, m(t[h]), 9, rp))), 128))
            ], 512), [
              [He, a.value]
            ])
          ]),
          v("nav", null, [
            v("button", {
              type: "button",
              class: "link",
              disabled: l.value.sections.length >= 16,
              onClick: p[1] || (p[1] = (h) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, m(e.t("افزودن بخش", "Add section")), 9, up),
            v("button", null, m(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Xh)
      ], 32)) : R("", !0),
      v("p", dp, m(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, m(e.t("بازخوانی", "Reload")), 9, cp)
    ]));
  }
}), vp = { class: "theme-panel" }, mp = ["disabled"], hp = { role: "status" }, pp = { key: 0 }, gp = ["href"], yp = ["disabled"], bp = ["disabled", "onClick"], Mi = "/api/v1/themes", kp = /* @__PURE__ */ Kt({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = U(), l = U(!1), n = U(""), a = U(), i = se(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(Mi);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, c) {
      var p;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const h = await fetch(Mi + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (p = t.value) == null ? void 0 : p.revision })
            });
            if (h.status === 409)
              n.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (h.status === 400 || h.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (h.ok) n.value = c ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), c && a.value && (a.value.value = "");
            else
              throw Error();
          }
          await s();
        } catch {
          n.value = e.t(
            "دریافت وضعیت یا انجام عملیات ممکن نشد.",
            "Could not load or update themes."
          );
        } finally {
          l.value = !1;
        }
      }
    }
    function r() {
      var c, p;
      const u = (p = (c = a.value) == null ? void 0 : c.files) == null ? void 0 : p[0];
      u && o("", u);
    }
    return Nt(() => o()), (u, c) => (d(), f("div", vp, [
      Q(fp, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: xe(r, ["prevent"])
      }, [
        v("label", null, [
          X(m(e.t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB"
          )), 1),
          v("input", {
            ref_key: "upload",
            ref: a,
            type: "file",
            accept: ".zip",
            required: ""
          }, null, 512)
        ]),
        v("button", { disabled: l.value }, m(e.t("نصب قالب", "Install theme")), 9, mp)
      ], 32),
      v("p", hp, m(n.value), 1),
      t.value ? (d(!0), f(z, { key: 0 }, oe(i.value, (p) => (d(), f("div", {
        class: "theme-version",
        key: p.id
      }, [
        v("strong", null, [
          v("bdi", null, m(p.name), 1),
          c[2] || (c[2] = X()),
          v("bdi", null, m(p.version), 1)
        ]),
        t.value.active === p.id ? (d(), f("small", pp, m(e.t("فعال", "Active")), 1)) : R("", !0),
        v("a", {
          href: "/?theme_preview=" + p.id,
          target: "_blank",
          rel: "noopener"
        }, m(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, gp),
        t.value.previous === p.id ? (d(), f("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[0] || (c[0] = (h) => o("/rollback"))
        }, m(e.t("بازگشت به این نسخه", "Restore this version")), 9, yp)) : t.value.active !== p.id ? (d(), f("button", {
          key: 2,
          disabled: l.value,
          onClick: (h) => o("/" + p.id + "/activate")
        }, m(e.t("فعال‌سازی", "Activate")), 9, bp)) : R("", !0)
      ]))), 128)) : l.value ? R("", !0) : (d(), f("button", {
        key: 1,
        onClick: c[1] || (c[1] = (p) => o())
      }, m(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), wp = (e) => {
  const t = U(!1);
  return () => ae("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ae("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ae(kp, { t: e }) : null
  ]);
}, Cp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wp
}, Symbol.toStringTag, { value: "Module" })), Sp = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": hv, "./pages/cities.ts": wv, "./pages/connections.ts": Sv, "./pages/content.ts": wm, "./pages/coupons.ts": Sm, "./pages/customers.ts": xm, "./pages/inventory.ts": Pm, "./pages/invoices.ts": Om, "./pages/library.ts": Em, "./pages/licenses.ts": Um, "./pages/locations.ts": Rm, "./pages/messages.ts": Nm, "./pages/navigation.ts": qm, "./pages/orders.ts": Fm, "./pages/payments.ts": zm, "./pages/popular.ts": Km, "./pages/products.ts": _m, "./pages/provinces.ts": Zm, "./pages/ratings.ts": sh, "./pages/referrals.ts": rh, "./pages/reviews.ts": gh, "./pages/support.ts": bh, "./pages/taxonomy.ts": Kh, "./pages/team.ts": Jh, "./pages/themes.ts": Cp });
function $p(e, t) {
  var s, o;
  const l = ((o = (s = document.getElementById("app")) == null ? void 0 : s.dataset.grants) == null ? void 0 : o.split(" ")) || [], n = {
    taxonomy: ["catalog", "طبقه‌بندی", "Taxonomy", "/api/v1/catalog/taxonomy"],
    products: ["catalog", "محصولات", "Products", "/api/v1/catalog/variants"],
    locations: ["customer", "کشورها", "Countries", "/v1/api/Country/Paged"],
    provinces: ["customer", "استان‌ها", "Provinces", "/v1/api/Province/Paged"],
    cities: ["customer", "شهرها", "Cities", "/v1/api/City/Paged"],
    library: ["media", "کتابخانه", "Library", "/api/v1/media"],
    content: ["content", "محتوا", "Content", "/api/v1/content"],
    navigation: ["navigation", "منوها", "Navigation", "/api/v1/navigation"],
    reviews: ["reviews", "دیدگاه‌ها", "Reviews", "/checkout/api/moderation"],
    ratings: ["ratings", "امتیازها", "Ratings", "/checkout/api/ratings/pending"]
  }, a = [], i = [];
  for (const r of e) {
    const u = Sp["./pages/" + r + ".ts"];
    if (!u) continue;
    const c = u.placement === "after" ? i : a, p = n[r];
    p && !l.includes("owner") && !l.includes(p[0] + ".write") ? c.push(tt(p[0], r, p[1], p[2], p[3])(t)) : c.push(u.default(t));
  }
  return { before: a, after: i };
}
const xp = { class: "dash-title" }, Vp = {
  key: 0,
  href: "#orders"
}, Pp = { key: 0 }, Tp = { class: "metrics" }, Op = ["href"], Ip = { class: "plots" }, Ep = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Ap = ["points"], Up = ["cx", "cy"], Mp = { class: "ring" }, Rp = { viewBox: "0 0 100 100" }, jp = ["stroke-dasharray"], Np = { class: "key" }, Dp = { class: "latest" }, qp = { href: "#orders" }, Lp = { key: 1 }, Fp = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = U(), n = U(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => a.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = se(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), u = se(() => r.value.filter((y) => y.closed).length), c = se(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(r.value.reduce((y, g) => y + (g.netPrice ?? g.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        a.format(r.value.length - u.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        a.format(u.value)
      ]
    ]), p = se(() => {
      const y = r.value.slice().reverse().map((w) => w.netPrice ?? w.price), g = Math.max(1, ...y);
      return y.map((w, I) => [
        y.length === 1 ? 300 : 10 + 580 * I / (y.length - 1),
        140 - 125 * w / g
      ]);
    });
    async function h() {
      n.value = !1;
      try {
        l.value = await wt("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Nt(() => {
      e.pages.has("orders") && h();
    }), (y, g) => (d(), f(z, null, [
      v("div", xp, [
        v("div", null, [
          v("h1", null, m(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          v("small", null, m(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + m(te(t)), 1)
        ]),
        e.pages.has("orders") ? (d(), f("a", Vp, m(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : R("", !0)
      ]),
      n.value ? (d(), f("p", Pp, [
        X(m(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        v("button", { onClick: h }, m(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (d(), f(z, { key: 1 }, [
        v("div", Tp, [
          (d(!0), f(z, null, oe(c.value, ([w, I, P]) => (d(), f("article", { key: w }, [
            (d(), f("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + w
              }, null, 8, Op)
            ])),
            X(m(I), 1),
            v("strong", null, m(P), 1)
          ]))), 128))
        ]),
        r.value.length ? (d(), f(z, { key: 0 }, [
          v("div", Ip, [
            v("article", null, [
              v("h2", null, m(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, m(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (d(), f("svg", Ep, [
                g[0] || (g[0] = v("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                v("polyline", {
                  points: p.value.join(" "),
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "3"
                }, null, 8, Ap),
                (d(!0), f(z, null, oe(p.value, ([w, I]) => (d(), f("circle", {
                  key: w,
                  cx: w,
                  cy: I,
                  r: "5",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, Up))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, m(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", Mp, [
                (d(), f("svg", Rp, [
                  g[1] || (g[1] = v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--info)"
                  }, null, -1)),
                  v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": u.value * 100 / r.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, jp)
                ])),
                v("b", null, m(te(a).format(r.value.length)), 1)
              ]),
              v("div", Np, m(e.t("باز", "Open")) + " " + m(te(a).format(r.value.length - u.value)) + " · " + m(e.t("بسته", "Closed")) + " " + m(te(a).format(u.value)), 1)
            ])
          ]),
          v("article", Dp, [
            v("h2", null, m(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (d(!0), f(z, null, oe([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (w) => (d(), f("th", { key: w }, m(w), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (d(!0), f(z, null, oe(r.value.slice(0, 6), (w) => (d(), f("tr", {
                  key: w.id
                }, [
                  v("td", null, [
                    v("a", qp, [
                      v("bdi", null, m(w.number || w.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, m(te(o).format(new Date(w.date))), 1),
                  v("td", null, m(s(w.netPrice ?? w.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: Qe({ closed: w.closed })
                    }, m(w.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (d(), f("article", Lp, m(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : R("", !0)
    ], 64));
  }
}, { mode: za, unit: Bp, name: zp } = document.body.dataset, _t = za === "setup", rt = za === "admin", ha = U(document.documentElement.lang), ge = (e, t) => ha.value === "fa" ? e : t, Rl = U(""), kn = U(!1), Ha = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Yt = U([Ha()]), wn = U(Bp || "IRT");
function Pt(e, t, l = "text", n = {}) {
  return ae("label", [e, ae("input", { name: t, type: l, required: !0, ...n })]);
}
async function pa(e, t) {
  var l;
  kn.value = !0, Rl.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (Yt.value = [Ha()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (rt && n.status === 401) {
      location.reload();
      return;
    }
    Rl.value = n.status === 429 ? ge("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : rt ? ge("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : ge("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Rl.value = ge("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    kn.value = !1;
  }
}
function Hp(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (rt) {
    const l = Yt.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (wn.value === "IRT" ? 10 : 1) }));
    return pa("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  pa(_t ? "/setup" : "/login", Object.fromEntries(t));
}
function Yn(e, t, l, n, a) {
  return ae("label", [e, ae("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ae("option", { value: i }, s)))]);
}
const Kp = () => wn.value === "IRT" ? ge("تومان", "Toman") : ge("ریال", "Rial"), il = document.querySelector("#workspace-search");
var Ri, ji;
const Cn = new Set((ji = (Ri = document.getElementById("app")) == null ? void 0 : Ri.dataset.pages) == null ? void 0 : ji.trim().split(/\s+/));
var Ni, Di;
const ga = ((Di = (Ni = document.getElementById("app")) == null ? void 0 : Ni.dataset.grants) == null ? void 0 : Di.split(" ")) || [], Wp = ga.includes("owner") || ga.includes("catalog.write");
function no(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var u;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), r = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((u = i.dataset.requires) == null ? void 0 : u.trim().split(/\s+/).filter(Boolean).map((c) => n.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: r.map((c) => c.text).join(" "),
      controls: o,
      references: r
    };
  });
  Rn(Hc, { rows: a, t: ge }).mount(e);
}
za === "guides" ? no(document.querySelector(".module-index")) : Rn({ setup() {
  const e = $p(Cn, ge);
  return () => [...e.before.map((t) => t()), rt && (!Cn.has("products") || !Wp) ? null : ae("form", { id: rt ? "products-new" : void 0, class: rt ? "create-product" : "access-form", onSubmit: Hp }, [
    ae("small", _t ? "CARVANAK   /   01" : zp),
    ae("h1", rt ? ge("افزودن کالا", "New product") : _t ? ge("فروشگاه‌تان را بسازید", "Create your store") : ge("ورود مدیر", "Admin sign in")),
    ..._t ? [
      Yn(ge("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], ha.value, (t) => {
        ha.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Pt(ge("نام فروشگاه", "Store name"), "Name"),
      ae("div", { class: "pair" }, [Yn(ge("نوع فروشگاه", "Store type"), "Kind", [["physical", ge("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Yn(ge("واحد نمایش", "Display currency"), "Unit", [["IRT", ge("تومان", "Toman")], ["IRR", ge("ریال", "Rial")]], wn.value, (t) => wn.value = t)]),
      Pt(ge("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...rt ? [
      ae("a", { href: "#products" }, ge("بازگشت به کالاها", "Back to products")),
      Pt(ge("نام کالا", "Product name"), "Name"),
      ...Yt.value.map((t, l) => ae("fieldset", { key: l }, [
        ae("legend", ge("قلم ", "Item ") + (l + 1)),
        ae("div", { class: "pair" }, [Pt(ge("رنگ", "Color"), "color" + l, "text", { required: !1 }), Pt(ge("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ae("div", { class: "pair" }, [Pt(ge("قیمت", "Price") + " (" + Kp() + ")", "price" + l, "number", { min: 1 }), Pt(ge("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ae("button", { type: "button", class: "link", disabled: Yt.value.length >= 100, onClick: () => Yt.value.push(Ha()) }, ge("+ افزودن تنوع", "+ Add variant")),
      Yt.value.length > 1 ? ae("button", { type: "button", class: "link", onClick: () => Yt.value.pop() }, ge("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Pt(ge("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Pt(_t ? ge("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : ge("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: _t ? "new-password" : "current-password" })],
    Rl.value ? ae("span", { role: "alert" }, Rl.value) : null,
    ae("button", { disabled: kn.value }, kn.value ? "…" : rt ? ge("انتشار کالا", "Publish product") : _t ? ge("ساخت فروشگاه", "Create store") : ge("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function ya() {
  const e = location.hash.slice(1);
  if (!rt || !Cn.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
rt && (ya(), window.addEventListener("hashchange", ya));
if (rt) {
  let e = function() {
    r.close(), c.matches ? r.append(a) : h.after(a), u.setAttribute("aria-expanded", String(!c.matches && !document.body.classList.contains("nav-small")));
  }, t = function(F) {
    document.body.classList.toggle("dark", F), w.setAttribute("aria-pressed", String(F)), w.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (F ? "sun" : "moon") + '"/></svg>';
  }, l = function(F, _) {
    const de = document.createElement("a");
    de.href = _, de.textContent = F, D.append(de);
  }, n = function() {
    const F = location.hash.slice(1), _ = T && /^reference-[a-z]+$/.test(F) ? F.slice(10) : "", de = _ ? "reference" : F.startsWith("products-edit-") ? "products" : F, fe = [...I.children].find((B) => B.id === de && de);
    for (const B of I.children) B.classList.toggle("current-page", B === fe);
    document.body.classList.toggle("focused", !!fe), D.replaceChildren(), j.replaceChildren();
    const ye = de === "products-new" ? "products" : de, Ce = [...a.querySelectorAll("a")].find((B) => B.hash === "#" + ye), L = Ce == null ? void 0 : Ce.dataset.module;
    if (fe && (l(ge("پیشخوان", "Overview"), "#overview"), Ce && l(Ce.textContent || "", Ce.hash), T && L && (l("Scalar", "#reference-" + L), l("OpenAPI", "/admin/docs/" + L + "/openapi.json")), de === "registry" && J(), _)) {
      l(ge("ماژول‌ها", "Modules"), "#registry"), l("OpenAPI", "/admin/docs/" + _ + "/openapi.json");
      const B = document.createElement("iframe");
      B.title = "Scalar · " + _, B.src = "/admin/docs/" + _ + "?panel=1", j.append(B);
    }
    window.scrollTo(0, 0), o(fe ? "#" + ye : "#overview");
  };
  const a = document.querySelector(".workbar"), i = document.querySelector("body>header"), s = document.createElement("a");
  s.href = "#overview", s.textContent = ge("پیشخوان", "Overview"), a.prepend(s);
  const o = io(a, il, ge, "carvanak.nav.v1"), r = document.createElement("dialog");
  r.className = "nav-drawer", r.setAttribute("aria-label", ge("منوی مدیریت", "Management menu"));
  const u = document.createElement("button");
  u.type = "button", u.className = "nav-toggle", u.setAttribute("aria-label", ge("منوی مدیریت", "Management menu")), u.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const c = matchMedia("(max-width:1050px)"), p = document.createElement("button");
  p.textContent = ge("بستن منو", "Close menu"), p.onclick = () => r.close(), r.append(p);
  const h = document.createComment("workspace");
  a.before(h), document.body.append(r), i.prepend(u), e(), c.addEventListener("change", e), u.onclick = () => {
    c.matches ? (r.showModal(), u.setAttribute("aria-expanded", "true")) : u.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, r.onclose = () => {
    c.matches && u.setAttribute("aria-expanded", "false");
  }, r.onclick = (F) => {
    F.target === r && r.close();
  }, il.addEventListener("input", () => {
    c.matches && il.value && !r.open && (r.showModal(), u.setAttribute("aria-expanded", "true"), r.prepend(il.closest(".admin-search")), il.focus());
  }), r.addEventListener("close", () => {
    r.querySelector(".admin-search") && u.after(il.closest(".admin-search"));
  });
  for (const F of a.querySelectorAll("a"))
    F.title = F.textContent || "", F.addEventListener("click", () => {
      r.close(), location.hash === F.hash && ya();
    });
  const y = document.createElement("button");
  y.className = "sign-out", y.textContent = ge("خروج", "Sign out"), y.onclick = async () => {
    y.disabled = !0, await pa("/logout", {}), y.disabled = !1;
  }, i.append(y);
  const g = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const F of a.querySelectorAll("a")) {
    const _ = F.hash.slice(1);
    F.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (g[_] || "layers") + '"/></svg>');
  }
  i.prepend(document.querySelector(".admin-search"));
  const w = document.createElement("button");
  w.type = "button", w.setAttribute("aria-label", ge("تغییر روشنایی", "Toggle theme")), w.onclick = () => {
    t(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, t(localStorage.getItem("admin-theme") === "dark"), i.append(w), Rn(Fp, { pages: Cn, t: ge }).mount("#overview");
  const I = document.getElementById("app"), P = document.createElement("section");
  P.className = "module-index", P.id = "registry";
  const j = document.createElement("section");
  j.id = "reference";
  const D = document.createElement("nav");
  D.className = "page-tools";
  const T = ga.includes("owner");
  T && I.append(P, j), I.before(D), P.addEventListener("click", (F) => {
    const _ = F.target.closest("a");
    _ && /^[/]admin[/]docs[/][a-z]+$/.test(_.pathname) && !F.ctrlKey && !F.metaKey && (F.preventDefault(), location.hash = "reference-" + _.pathname.split("/").pop());
  });
  async function J() {
    if (!P.hasChildNodes()) {
      P.textContent = ge("در حال دریافت…", "Loading…");
      try {
        const F = await fetch("/admin/modules");
        if (!F.ok) throw Error();
        const _ = new DOMParser().parseFromString(await F.text(), "text/html").querySelector(".module-index");
        if (!_) throw Error();
        no(P, _);
      } catch {
        P.textContent = ge("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  n(), window.addEventListener("hashchange", n);
}
var qi;
rt && ((qi = document.getElementById("app")) == null || qi.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
