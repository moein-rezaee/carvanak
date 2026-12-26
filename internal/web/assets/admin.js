function rt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const uo = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function ro(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((h) => h.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function u() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  const r = () => {
    var y, g;
    const h = rt(t.value);
    for (const C of a) C.hidden = !rt(C.textContent + " " + C.hash + (C.hash === "#support" ? " تیکت" : "") + " " + (((g = (y = C.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : g.textContent) || "")).includes(h);
    for (const C of i)
      C.hidden = !C.querySelector("a:not([hidden])"), C.open = h ? !C.hidden : !!o[C.dataset.group] || !!C.querySelector("[aria-current]");
    c.textContent = a.some((C) => !C.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [h, y, g] of [...uo, ["سایر", "Other", ""]]) {
    const C = [...s].filter((D) => !g || g.split(" ").includes(D.hash.slice(1)));
    if (!C.length) continue;
    const E = document.createElement("details"), O = document.createElement("summary");
    E.dataset.group = y, O.textContent = l(h, y);
    const j = document.createElement("small");
    j.className = "nav-count", j.textContent = C.length.toLocaleString(document.documentElement.lang), O.append(j), E.append(O, ...C);
    for (const D of C) s.delete(D);
    E.open = o[y] ?? i.length === 0, o[y] = E.open, O.addEventListener("click", () => {
      rt(t.value) || (o[y] = !E.open, u());
    }), i.push(E), e.append(E);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const p = () => {
    t.value = "", r();
  };
  t.addEventListener("input", r), t.addEventListener("keydown", (h) => {
    var y;
    h.isComposing || (h.key === "Escape" && p(), h.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const h of a) h.addEventListener("click", p);
  return function(y) {
    for (const g of a)
      if (g.hash === y) {
        g.setAttribute("aria-current", "page");
        const C = g.closest("details");
        C && (C.open = !0), e.clientHeight && (e.scrollTop += g.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else g.removeAttribute("aria-current");
  };
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function wa(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ve = {}, rl = [], St = () => {
}, zi = () => !1, Vn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ca = (e) => e.startsWith("onUpdate:"), Xe = Object.assign, Sa = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, co = Object.prototype.hasOwnProperty, Te = (e, t) => co.call(e, t), be = Array.isArray, dl = (e) => Wl(e) === "[object Map]", Sl = (e) => Wl(e) === "[object Set]", Xa = (e) => Wl(e) === "[object Date]", ke = (e) => typeof e == "function", Fe = (e) => typeof e == "string", gt = (e) => typeof e == "symbol", Ie = (e) => e !== null && typeof e == "object", Hi = (e) => (Ie(e) || ke(e)) && ke(e.then) && ke(e.catch), Ki = Object.prototype.toString, Wl = (e) => Ki.call(e), fo = (e) => Wl(e).slice(8, -1), Wi = (e) => Wl(e) === "[object Object]", $a = (e) => Fe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Il = /* @__PURE__ */ wa(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Pn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, vo = /-\w/g, vt = Pn(
  (e) => e.replace(vo, (t) => t.slice(1).toUpperCase())
), mo = /\B([A-Z])/g, Rt = Pn(
  (e) => e.replace(mo, "-$1").toLowerCase()
), Tn = Pn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Bn = Pn(
  (e) => e ? `on${Tn(e)}` : ""
), ut = (e, t) => !Object.is(e, t), an = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Ji = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, dn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ya;
const En = () => Ya || (Ya = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function qt(e) {
  if (be(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Fe(n) ? bo(n) : qt(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Fe(e) || Ie(e))
    return e;
}
const ho = /;(?![^(]*\))/g, po = /:([^]+)/, go = /\/\*[^]*?\*\//g;
function bo(e) {
  const t = {};
  return e.replace(go, "").split(ho).forEach((l) => {
    if (l) {
      const n = l.split(po);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function We(e) {
  let t = "";
  if (Fe(e))
    t = e;
  else if (be(e))
    for (let l = 0; l < e.length; l++) {
      const n = We(e[l]);
      n && (t += n + " ");
    }
  else if (Ie(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const yo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ko = /* @__PURE__ */ wa(yo);
function Gi(e) {
  return !!e || e === "";
}
function wo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = el(e[n], t[n]);
  return l;
}
function el(e, t) {
  if (e === t) return !0;
  let l = Xa(e), n = Xa(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = gt(e), n = gt(t), l || n)
    return e === t;
  if (l = be(e), n = be(t), l || n)
    return l && n ? wo(e, t) : !1;
  if (l = Ie(e), n = Ie(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), u = t.hasOwnProperty(s);
      if (o && !u || !o && u || !el(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function xa(e, t) {
  return e.findIndex((l) => el(l, t));
}
const Xi = (e) => !!(e && e.__v_isRef === !0), m = (e) => Fe(e) ? e : e == null ? "" : be(e) || Ie(e) && (e.toString === Ki || !ke(e.toString)) ? Xi(e) ? m(e.value) : JSON.stringify(e, Yi, 2) : String(e), Yi = (e, t) => Xi(t) ? Yi(e, t.value) : dl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[zn(n, i) + " =>"] = a, l),
    {}
  )
} : Sl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => zn(l))
} : gt(t) ? zn(t) : Ie(t) && !be(t) && !Wi(t) ? String(t) : t, zn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    gt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let st;
class Co {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = st, !t && st && (this.index = (st.scopes || (st.scopes = [])).push(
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
      const l = st;
      try {
        return st = this, t();
      } finally {
        st = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = st, st = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (st = this.prevScope, this.prevScope = void 0);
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
function So() {
  return st;
}
let Re;
const Hn = /* @__PURE__ */ new WeakSet();
class Zi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, st && st.active && st.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Hn.has(this) && (Hn.delete(this), this.trigger()));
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
    this.flags |= 2, Za(this), es(this);
    const t = Re, l = pt;
    Re = this, pt = !0;
    try {
      return this.fn();
    } finally {
      ts(this), Re = t, pt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ta(t);
      this.deps = this.depsTail = void 0, Za(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Hn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    la(this) && this.run();
  }
  get dirty() {
    return la(this);
  }
}
let Qi = 0, Al, Ul;
function _i(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ul, Ul = e;
    return;
  }
  e.next = Al, Al = e;
}
function Va() {
  Qi++;
}
function Pa() {
  if (--Qi > 0)
    return;
  if (Ul) {
    let t = Ul;
    for (Ul = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Al; ) {
    let t = Al;
    for (Al = void 0; t; ) {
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
function es(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ts(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Ta(n), $o(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function la(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ls(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ls(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ll) || (e.globalVersion = Ll, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !la(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Re, n = pt;
  Re = e, pt = !0;
  try {
    es(e);
    const a = e.fn(e._value);
    (t.version === 0 || ut(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Re = l, pt = n, ts(e), e.flags &= -3;
  }
}
function Ta(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Ta(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function $o(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let pt = !0;
const ns = [];
function At() {
  ns.push(pt), pt = !1;
}
function Ut() {
  const e = ns.pop();
  pt = e === void 0 ? !0 : e;
}
function Za(e) {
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
let Ll = 0;
class xo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class On {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Re || !pt || Re === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Re)
      l = this.activeLink = new xo(Re, this), Re.deps ? (l.prevDep = Re.depsTail, Re.depsTail.nextDep = l, Re.depsTail = l) : Re.deps = Re.depsTail = l, as(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = Re.depsTail, l.nextDep = void 0, Re.depsTail.nextDep = l, Re.depsTail = l, Re.deps === l && (Re.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Ll++, this.notify(t);
  }
  notify(t) {
    Va();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Pa();
    }
  }
}
function as(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        as(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const na = /* @__PURE__ */ new WeakMap(), _t = Symbol(
  ""
), aa = Symbol(
  ""
), ql = Symbol(
  ""
);
function Ze(e, t, l) {
  if (pt && Re) {
    let n = na.get(e);
    n || na.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new On()), a.map = n, a.key = l), a.track();
  }
}
function Et(e, t, l, n, a, i) {
  const s = na.get(e);
  if (!s) {
    Ll++;
    return;
  }
  const o = (u) => {
    u && u.trigger();
  };
  if (Va(), t === "clear")
    s.forEach(o);
  else {
    const u = be(e), r = u && $a(l);
    if (u && l === "length") {
      const c = Number(n);
      s.forEach((p, h) => {
        (h === "length" || h === ql || !gt(h) && h >= c) && o(p);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(ql)), t) {
        case "add":
          u ? r && o(s.get("length")) : (o(s.get(_t)), dl(e) && o(s.get(aa)));
          break;
        case "delete":
          u || (o(s.get(_t)), dl(e) && o(s.get(aa)));
          break;
        case "set":
          dl(e) && o(s.get(_t));
          break;
      }
  }
  Pa();
}
function il(e) {
  const t = Pe(e);
  return t === e ? t : (Ze(t, "iterate", ql), mt(e) ? t : t.map(Je));
}
function In(e) {
  return Ze(e = Pe(e), "iterate", ql), e;
}
const Vo = {
  __proto__: null,
  [Symbol.iterator]() {
    return Kn(this, Symbol.iterator, Je);
  },
  concat(...e) {
    return il(this).concat(
      ...e.map((t) => be(t) ? il(t) : t)
    );
  },
  entries() {
    return Kn(this, "entries", (e) => (e[1] = Je(e[1]), e));
  },
  every(e, t) {
    return Vt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Vt(this, "filter", e, t, (l) => l.map(Je), arguments);
  },
  find(e, t) {
    return Vt(this, "find", e, t, Je, arguments);
  },
  findIndex(e, t) {
    return Vt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Vt(this, "findLast", e, t, Je, arguments);
  },
  findLastIndex(e, t) {
    return Vt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Vt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Wn(this, "includes", e);
  },
  indexOf(...e) {
    return Wn(this, "indexOf", e);
  },
  join(e) {
    return il(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Wn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Vt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Vl(this, "pop");
  },
  push(...e) {
    return Vl(this, "push", e);
  },
  reduce(e, ...t) {
    return Qa(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Qa(this, "reduceRight", e, t);
  },
  shift() {
    return Vl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Vt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Vl(this, "splice", e);
  },
  toReversed() {
    return il(this).toReversed();
  },
  toSorted(e) {
    return il(this).toSorted(e);
  },
  toSpliced(...e) {
    return il(this).toSpliced(...e);
  },
  unshift(...e) {
    return Vl(this, "unshift", e);
  },
  values() {
    return Kn(this, "values", Je);
  }
};
function Kn(e, t, l) {
  const n = In(e), a = n[t]();
  return n !== e && !mt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const Po = Array.prototype;
function Vt(e, t, l, n, a, i) {
  const s = In(e), o = s !== e && !mt(e), u = s[t];
  if (u !== Po[t]) {
    const p = u.apply(e, i);
    return o ? Je(p) : p;
  }
  let r = l;
  s !== e && (o ? r = function(p, h) {
    return l.call(this, Je(p), h, e);
  } : l.length > 2 && (r = function(p, h) {
    return l.call(this, p, h, e);
  }));
  const c = u.call(s, r, n);
  return o && a ? a(c) : c;
}
function Qa(e, t, l, n) {
  const a = In(e);
  let i = l;
  return a !== e && (mt(e) ? l.length > 3 && (i = function(s, o, u) {
    return l.call(this, s, o, u, e);
  }) : i = function(s, o, u) {
    return l.call(this, s, Je(o), u, e);
  }), a[t](i, ...n);
}
function Wn(e, t, l) {
  const n = Pe(e);
  Ze(n, "iterate", ql);
  const a = n[t](...l);
  return (a === -1 || a === !1) && Aa(l[0]) ? (l[0] = Pe(l[0]), n[t](...l)) : a;
}
function Vl(e, t, l = []) {
  At(), Va();
  const n = Pe(e)[t].apply(e, l);
  return Pa(), Ut(), n;
}
const To = /* @__PURE__ */ wa("__proto__,__v_isRef,__isVue"), is = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(gt)
);
function Eo(e) {
  gt(e) || (e = String(e));
  const t = Pe(this);
  return Ze(t, "has", e), t.hasOwnProperty(e);
}
class ss {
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
      return n === (a ? i ? Lo : ds : i ? rs : us).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = be(t);
    if (!a) {
      let u;
      if (s && (u = Vo[l]))
        return u;
      if (l === "hasOwnProperty")
        return Eo;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      _e(t) ? t : n
    );
    if ((gt(l) ? is.has(l) : To(l)) || (a || Ze(t, "get", l), i))
      return o;
    if (_e(o)) {
      const u = s && $a(l) ? o : o.value;
      return a && Ie(u) ? sa(u) : u;
    }
    return Ie(o) ? a ? sa(o) : Oa(o) : o;
  }
}
class os extends ss {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const u = zt(i);
      if (!mt(n) && !zt(n) && (i = Pe(i), n = Pe(n)), !be(t) && _e(i) && !_e(n))
        return u || (i.value = n), !0;
    }
    const s = be(t) && $a(l) ? Number(l) < t.length : Te(t, l), o = Reflect.set(
      t,
      l,
      n,
      _e(t) ? t : a
    );
    return t === Pe(a) && (s ? ut(n, i) && Et(t, "set", l, n) : Et(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Te(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Et(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!gt(l) || !is.has(l)) && Ze(t, "has", l), n;
  }
  ownKeys(t) {
    return Ze(
      t,
      "iterate",
      be(t) ? "length" : _t
    ), Reflect.ownKeys(t);
  }
}
class Oo extends ss {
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
const Io = /* @__PURE__ */ new os(), Ao = /* @__PURE__ */ new Oo(), Uo = /* @__PURE__ */ new os(!0);
const ia = (e) => e, Zl = (e) => Reflect.getPrototypeOf(e);
function Mo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Pe(a), s = dl(i), o = e === "entries" || e === Symbol.iterator && s, u = e === "keys" && s, r = a[e](...n), c = l ? ia : t ? cn : Je;
    return !t && Ze(
      i,
      "iterate",
      u ? aa : _t
    ), {
      // iterator protocol
      next() {
        const { value: p, done: h } = r.next();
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
function Ql(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ro(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Pe(i), o = Pe(a);
      e || (ut(a, o) && Ze(s, "get", a), Ze(s, "get", o));
      const { has: u } = Zl(s), r = t ? ia : e ? cn : Je;
      if (u.call(s, a))
        return r(i.get(a));
      if (u.call(s, o))
        return r(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && Ze(Pe(a), "iterate", _t), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Pe(i), o = Pe(a);
      return e || (ut(a, o) && Ze(s, "has", a), Ze(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, u = Pe(o), r = t ? ia : e ? cn : Je;
      return !e && Ze(u, "iterate", _t), o.forEach((c, p) => a.call(i, r(c), r(p), s));
    }
  };
  return Xe(
    l,
    e ? {
      add: Ql("add"),
      set: Ql("set"),
      delete: Ql("delete"),
      clear: Ql("clear")
    } : {
      add(a) {
        !t && !mt(a) && !zt(a) && (a = Pe(a));
        const i = Pe(this);
        return Zl(i).has.call(i, a) || (i.add(a), Et(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !mt(i) && !zt(i) && (i = Pe(i));
        const s = Pe(this), { has: o, get: u } = Zl(s);
        let r = o.call(s, a);
        r || (a = Pe(a), r = o.call(s, a));
        const c = u.call(s, a);
        return s.set(a, i), r ? ut(i, c) && Et(s, "set", a, i) : Et(s, "add", a, i), this;
      },
      delete(a) {
        const i = Pe(this), { has: s, get: o } = Zl(i);
        let u = s.call(i, a);
        u || (a = Pe(a), u = s.call(i, a)), o && o.call(i, a);
        const r = i.delete(a);
        return u && Et(i, "delete", a, void 0), r;
      },
      clear() {
        const a = Pe(this), i = a.size !== 0, s = a.clear();
        return i && Et(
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
    l[a] = Mo(a, e, t);
  }), l;
}
function Ea(e, t) {
  const l = Ro(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Te(l, a) && a in n ? l : n,
    a,
    i
  );
}
const jo = {
  get: /* @__PURE__ */ Ea(!1, !1)
}, No = {
  get: /* @__PURE__ */ Ea(!1, !0)
}, Do = {
  get: /* @__PURE__ */ Ea(!0, !1)
};
const us = /* @__PURE__ */ new WeakMap(), rs = /* @__PURE__ */ new WeakMap(), ds = /* @__PURE__ */ new WeakMap(), Lo = /* @__PURE__ */ new WeakMap();
function qo(e) {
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
function Fo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : qo(fo(e));
}
function Oa(e) {
  return zt(e) ? e : Ia(
    e,
    !1,
    Io,
    jo,
    us
  );
}
function Bo(e) {
  return Ia(
    e,
    !1,
    Uo,
    No,
    rs
  );
}
function sa(e) {
  return Ia(
    e,
    !0,
    Ao,
    Do,
    ds
  );
}
function Ia(e, t, l, n, a) {
  if (!Ie(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Fo(e);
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
function cl(e) {
  return zt(e) ? cl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function zt(e) {
  return !!(e && e.__v_isReadonly);
}
function mt(e) {
  return !!(e && e.__v_isShallow);
}
function Aa(e) {
  return e ? !!e.__v_raw : !1;
}
function Pe(e) {
  const t = e && e.__v_raw;
  return t ? Pe(t) : e;
}
function zo(e) {
  return !Te(e, "__v_skip") && Object.isExtensible(e) && Ji(e, "__v_skip", !0), e;
}
const Je = (e) => Ie(e) ? Oa(e) : e, cn = (e) => Ie(e) ? sa(e) : e;
function _e(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function A(e) {
  return cs(e, !1);
}
function El(e) {
  return cs(e, !0);
}
function cs(e, t) {
  return _e(e) ? e : new Ho(e, t);
}
class Ho {
  constructor(t, l) {
    this.dep = new On(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Pe(t), this._value = l ? t : Je(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || mt(t) || zt(t);
    t = n ? t : Pe(t), ut(t, l) && (this._rawValue = t, this._value = n ? t : Je(t), this.dep.trigger());
  }
}
function le(e) {
  return _e(e) ? e.value : e;
}
const Ko = {
  get: (e, t, l) => t === "__v_raw" ? e : le(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return _e(a) && !_e(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function fs(e) {
  return cl(e) ? e : new Proxy(e, Ko);
}
class Wo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new On(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Jo(e) {
  return new Wo(e);
}
class Go {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new On(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ll - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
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
    return ls(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Xo(e, t, l = !1) {
  let n, a;
  return ke(e) ? n = e : (n = e.get, a = e.set), new Go(n, a, l);
}
const _l = {}, fn = /* @__PURE__ */ new WeakMap();
let Xt;
function Yo(e, t = !1, l = Xt) {
  if (l) {
    let n = fn.get(l);
    n || fn.set(l, n = []), n.push(e);
  }
}
function Zo(e, t, l = Ve) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: u } = l, r = (T) => a ? T : mt(T) || a === !1 || a === 0 ? Ot(T, 1) : Ot(T);
  let c, p, h, y, g = !1, C = !1;
  if (_e(e) ? (p = () => e.value, g = mt(e)) : cl(e) ? (p = () => r(e), g = !0) : be(e) ? (C = !0, g = e.some((T) => cl(T) || mt(T)), p = () => e.map((T) => {
    if (_e(T))
      return T.value;
    if (cl(T))
      return r(T);
    if (ke(T))
      return u ? u(T, 2) : T();
  })) : ke(e) ? t ? p = u ? () => u(e, 2) : e : p = () => {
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
      return u ? u(e, 3, [y]) : e(y);
    } finally {
      Xt = T;
    }
  } : p = St, t && a) {
    const T = p, W = a === !0 ? 1 / 0 : a;
    p = () => Ot(T(), W);
  }
  const E = So(), O = () => {
    c.stop(), E && E.active && Sa(E.effects, c);
  };
  if (i && t) {
    const T = t;
    t = (...W) => {
      T(...W), O();
    };
  }
  let j = C ? new Array(e.length).fill(_l) : _l;
  const D = (T) => {
    if (!(!(c.flags & 1) || !c.dirty && !T))
      if (t) {
        const W = c.run();
        if (a || g || (C ? W.some((J, _) => ut(J, j[_])) : ut(W, j))) {
          h && h();
          const J = Xt;
          Xt = c;
          try {
            const _ = [
              W,
              // pass undefined as the old value when it's changed for the first time
              j === _l ? void 0 : C && j[0] === _l ? [] : j,
              y
            ];
            j = W, u ? u(t, 3, _) : (
              // @ts-expect-error
              t(..._)
            );
          } finally {
            Xt = J;
          }
        }
      } else
        c.run();
  };
  return o && o(D), c = new Zi(p), c.scheduler = s ? () => s(D, !1) : D, y = (T) => Yo(T, !1, c), h = c.onStop = () => {
    const T = fn.get(c);
    if (T) {
      if (u)
        u(T, 4);
      else
        for (const W of T) W();
      fn.delete(c);
    }
  }, t ? n ? D(!0) : j = c.run() : s ? s(D.bind(null, !0), !0) : c.run(), O.pause = c.pause.bind(c), O.resume = c.resume.bind(c), O.stop = O, O;
}
function Ot(e, t = 1 / 0, l) {
  if (t <= 0 || !Ie(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, _e(e))
    Ot(e.value, t, l);
  else if (be(e))
    for (let n = 0; n < e.length; n++)
      Ot(e[n], t, l);
  else if (Sl(e) || dl(e))
    e.forEach((n) => {
      Ot(n, t, l);
    });
  else if (Wi(e)) {
    for (const n in e)
      Ot(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Ot(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Jl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    An(a, t, l);
  }
}
function $t(e, t, l, n) {
  if (ke(e)) {
    const a = Jl(e, t, l, n);
    return a && Hi(a) && a.catch((i) => {
      An(i, t, l);
    }), a;
  }
  if (be(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push($t(e[i], t, l, n));
    return a;
  }
}
function An(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ve;
  if (t) {
    let o = t.parent;
    const u = t.proxy, r = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let p = 0; p < c.length; p++)
          if (c[p](e, u, r) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      At(), Jl(i, null, 10, [
        e,
        u,
        r
      ]), Ut();
      return;
    }
  }
  Qo(e, l, a, n, s);
}
function Qo(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const lt = [];
let kt = -1;
const fl = [];
let Dt = null, ol = 0;
const vs = /* @__PURE__ */ Promise.resolve();
let vn = null;
function Un(e) {
  const t = vn || vs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function _o(e) {
  let t = kt + 1, l = lt.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = lt[n], i = Fl(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function Ua(e) {
  if (!(e.flags & 1)) {
    const t = Fl(e), l = lt[lt.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Fl(l) ? lt.push(e) : lt.splice(_o(t), 0, e), e.flags |= 1, ms();
  }
}
function ms() {
  vn || (vn = vs.then(ps));
}
function eu(e) {
  be(e) ? fl.push(...e) : Dt && e.id === -1 ? Dt.splice(ol + 1, 0, e) : e.flags & 1 || (fl.push(e), e.flags |= 1), ms();
}
function _a(e, t, l = kt + 1) {
  for (; l < lt.length; l++) {
    const n = lt[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      lt.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function hs(e) {
  if (fl.length) {
    const t = [...new Set(fl)].sort(
      (l, n) => Fl(l) - Fl(n)
    );
    if (fl.length = 0, Dt) {
      Dt.push(...t);
      return;
    }
    for (Dt = t, ol = 0; ol < Dt.length; ol++) {
      const l = Dt[ol];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Dt = null, ol = 0;
  }
}
const Fl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ps(e) {
  try {
    for (kt = 0; kt < lt.length; kt++) {
      const t = lt[kt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Jl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; kt < lt.length; kt++) {
      const t = lt[kt];
      t && (t.flags &= -2);
    }
    kt = -1, lt.length = 0, hs(), vn = null, (lt.length || fl.length) && ps();
  }
}
let Ge = null, gs = null;
function mn(e) {
  const t = Ge;
  return Ge = e, gs = e && e.type.__scopeId || null, t;
}
function fe(e, t = Ge, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && bn(-1);
    const i = mn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      mn(i), n._d && bn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ce(e, t) {
  if (Ge === null)
    return e;
  const l = Nn(Ge), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, u = Ve] = t[a];
    i && (ke(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Ot(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: u
    }));
  }
  return e;
}
function Jt(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let u = o.dir[n];
    u && (At(), $t(u, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Ut());
  }
}
const bs = Symbol("_vte"), tu = (e) => e.__isTeleport, Ml = (e) => e && (e.disabled || e.disabled === ""), ei = (e) => e && (e.defer || e.defer === ""), ti = (e) => typeof SVGElement < "u" && e instanceof SVGElement, li = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, oa = (e, t) => {
  const l = e && e.to;
  return Fe(l) ? t ? t(l) : null : l;
}, ys = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, u, r) {
    const {
      mc: c,
      pc: p,
      pbc: h,
      o: { insert: y, querySelector: g, createText: C, createComment: E }
    } = r, O = Ml(t.props);
    let { shapeFlag: j, children: D, dynamicChildren: T } = t;
    if (e == null) {
      const W = t.el = C(""), J = t.anchor = C("");
      y(W, l, n), y(J, l, n);
      const _ = (pe, we) => {
        j & 16 && c(
          D,
          pe,
          we,
          a,
          i,
          s,
          o,
          u
        );
      }, ve = () => {
        const pe = t.target = oa(t.props, g), we = ks(pe, t, C, y);
        pe && (s !== "svg" && ti(pe) ? s = "svg" : s !== "mathml" && li(pe) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(pe), O || (_(pe, we), sn(t, !1)));
      };
      O && (_(l, J), sn(t, !0)), ei(t.props) ? (t.el.__isMounted = !1, tt(() => {
        ve(), delete t.el.__isMounted;
      }, i)) : ve();
    } else {
      if (ei(t.props) && e.el.__isMounted === !1) {
        tt(() => {
          ys.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            u,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const W = t.anchor = e.anchor, J = t.target = e.target, _ = t.targetAnchor = e.targetAnchor, ve = Ml(e.props), pe = ve ? l : J, we = ve ? W : _;
      if (s === "svg" || ti(J) ? s = "svg" : (s === "mathml" || li(J)) && (s = "mathml"), T ? (h(
        e.dynamicChildren,
        T,
        pe,
        a,
        i,
        s,
        o
      ), Da(e, t, !0)) : u || p(
        e,
        t,
        pe,
        we,
        a,
        i,
        s,
        o,
        !1
      ), O)
        ve ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : en(
          t,
          l,
          W,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const oe = t.target = oa(
          t.props,
          g
        );
        oe && en(
          t,
          oe,
          null,
          r,
          0
        );
      } else ve && en(
        t,
        J,
        _,
        r,
        1
      );
      sn(t, O);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: u,
      targetStart: r,
      targetAnchor: c,
      target: p,
      props: h
    } = e;
    if (p && (a(r), a(c)), i && a(u), s & 16) {
      const y = i || !Ml(h);
      for (let g = 0; g < o.length; g++) {
        const C = o[g];
        n(
          C,
          t,
          l,
          y,
          !!C.dynamicChildren
        );
      }
    }
  },
  move: en,
  hydrate: lu
};
function en(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: u, children: r, props: c } = e, p = i === 2;
  if (p && n(s, t, l), (!p || Ml(c)) && u & 16)
    for (let h = 0; h < r.length; h++)
      a(
        r[h],
        t,
        l,
        2
      );
  p && n(o, t, l);
}
function lu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: u, insert: r, createText: c }
}, p) {
  function h(C, E, O, j) {
    E.anchor = p(
      s(C),
      E,
      o(C),
      l,
      n,
      a,
      i
    ), E.targetStart = O, E.targetAnchor = j;
  }
  const y = t.target = oa(
    t.props,
    u
  ), g = Ml(t.props);
  if (y) {
    const C = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (g)
        h(
          e,
          t,
          C,
          C && s(C)
        );
      else {
        t.anchor = s(e);
        let E = C;
        for (; E; ) {
          if (E && E.nodeType === 8) {
            if (E.data === "teleport start anchor")
              t.targetStart = E;
            else if (E.data === "teleport anchor") {
              t.targetAnchor = E, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          E = s(E);
        }
        t.targetAnchor || ks(y, t, c, r), p(
          C && s(C),
          t,
          y,
          l,
          n,
          a,
          i
        );
      }
    sn(t, g);
  } else g && t.shapeFlag & 16 && h(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const nu = ys;
function sn(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function ks(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[bs] = i, e && (n(a, e), n(i, e)), i;
}
const au = Symbol("_leaveCb");
function Ma(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ma(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Wt(e, t) {
  return ke(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Xe({ name: e.name }, t, { setup: e })
  ) : e;
}
function Gl() {
  const e = Fa();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ws(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const hn = /* @__PURE__ */ new WeakMap();
function Rl(e, t, l, n, a = !1) {
  if (be(e)) {
    e.forEach(
      (g, C) => Rl(
        g,
        t && (be(t) ? t[C] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (vl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Rl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Nn(n.component) : n.el, s = a ? null : i, { i: o, r: u } = e, r = t && t.r, c = o.refs === Ve ? o.refs = {} : o.refs, p = o.setupState, h = Pe(p), y = p === Ve ? zi : (g) => Te(h, g);
  if (r != null && r !== u) {
    if (ni(t), Fe(r))
      c[r] = null, y(r) && (p[r] = null);
    else if (_e(r)) {
      r.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (ke(u))
    Jl(u, o, 12, [s, c]);
  else {
    const g = Fe(u), C = _e(u);
    if (g || C) {
      const E = () => {
        if (e.f) {
          const O = g ? y(u) ? p[u] : c[u] : u.value;
          if (a)
            be(O) && Sa(O, i);
          else if (be(O))
            O.includes(i) || O.push(i);
          else if (g)
            c[u] = [i], y(u) && (p[u] = c[u]);
          else {
            const j = [i];
            u.value = j, e.k && (c[e.k] = j);
          }
        } else g ? (c[u] = s, y(u) && (p[u] = s)) : C && (u.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const O = () => {
          E(), hn.delete(e);
        };
        O.id = -1, hn.set(e, O), tt(O, l);
      } else
        ni(e), E();
    }
  }
}
function ni(e) {
  const t = hn.get(e);
  t && (t.flags |= 8, hn.delete(e));
}
En().requestIdleCallback;
En().cancelIdleCallback;
const vl = (e) => !!e.type.__asyncLoader, Cs = (e) => e.type.__isKeepAlive;
function iu(e, t) {
  Ss(e, "a", t);
}
function su(e, t) {
  Ss(e, "da", t);
}
function Ss(e, t, l = Qe) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Mn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      Cs(a.parent.vnode) && ou(n, t, l, a), a = a.parent;
  }
}
function ou(e, t, l, n) {
  const a = Mn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  $l(() => {
    Sa(n[t], a);
  }, l);
}
function Mn(e, t, l = Qe, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      At();
      const o = Xl(l), u = $t(t, l, e, s);
      return o(), Ut(), u;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const jt = (e) => (t, l = Qe) => {
  (!Hl || e === "sp") && Mn(e, (...n) => t(...n), l);
}, uu = jt("bm"), Nt = jt("m"), ru = jt(
  "bu"
), du = jt("u"), Ra = jt(
  "bum"
), $l = jt("um"), cu = jt(
  "sp"
), fu = jt("rtg"), vu = jt("rtc");
function mu(e, t = Qe) {
  Mn("ec", e, t);
}
const $s = "components";
function xs(e, t) {
  return Ts($s, e, !0, t) || e;
}
const Vs = Symbol.for("v-ndc");
function Ps(e) {
  return Fe(e) ? Ts($s, e, !1) || e : e || Vs;
}
function Ts(e, t, l = !0, n = !1) {
  const a = Ge || Qe;
  if (a) {
    const i = a.type;
    {
      const o = tr(
        i,
        !1
      );
      if (o && (o === t || o === vt(t) || o === Tn(vt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      ai(a[e] || i[e], t) || // global registration
      ai(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function ai(e, t) {
  return e && (e[t] || e[vt(t)] || e[Tn(vt(t))]);
}
function se(e, t, l, n) {
  let a;
  const i = l, s = be(e);
  if (s || Fe(e)) {
    const o = s && cl(e);
    let u = !1, r = !1;
    o && (u = !mt(e), r = zt(e), e = In(e)), a = new Array(e.length);
    for (let c = 0, p = e.length; c < p; c++)
      a[c] = t(
        u ? r ? cn(Je(e[c])) : Je(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (Ie(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, u) => t(o, u, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let u = 0, r = o.length; u < r; u++) {
        const c = o[u];
        a[u] = t(e[c], c, u, i);
      }
    }
  else
    a = [];
  return a;
}
function ot(e, t, l = {}, n, a) {
  if (Ge.ce || Ge.parent && vl(Ge.parent) && Ge.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), d(), me(
      F,
      null,
      [G("slot", l, n && n())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), d();
  const s = i && Es(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, u = me(
    F,
    {
      key: (o && !gt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), i && i._c && (i._d = !0), u;
}
function Es(e) {
  return e.some((t) => zl(t) ? !(t.type === Mt || t.type === F && !Es(t.children)) : !0) ? e : null;
}
const ua = (e) => e ? Gs(e) ? Nn(e) : ua(e.parent) : null, jl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Xe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ua(e.parent),
    $root: (e) => ua(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Is(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ua(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Un.bind(e.proxy)),
    $watch: (e) => Nu.bind(e)
  })
), Jn = (e, t) => e !== Ve && !e.__isScriptSetup && Te(e, t), hu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: u } = e;
    let r;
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
        if (Jn(n, t))
          return s[t] = 1, n[t];
        if (a !== Ve && Te(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Te(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ve && Te(l, t))
          return s[t] = 4, l[t];
        ra && (s[t] = 0);
      }
    }
    const c = jl[t];
    let p, h;
    if (c)
      return t === "$attrs" && Ze(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (l !== Ve && Te(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      h = u.config.globalProperties, Te(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return Jn(a, t) ? (a[t] = l, !0) : n !== Ve && Te(n, t) ? (n[t] = l, !0) : Te(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let u, r;
    return !!(l[o] || e !== Ve && o[0] !== "$" && Te(e, o) || Jn(t, o) || (u = i[0]) && Te(u, o) || Te(n, o) || Te(jl, o) || Te(a.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Te(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function pn(e) {
  return be(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function dt(e, t) {
  return !e || !t ? e || t : be(e) && be(t) ? e.concat(t) : Xe({}, pn(e), pn(t));
}
let ra = !0;
function pu(e) {
  const t = Is(e), l = e.proxy, n = e.ctx;
  ra = !1, t.beforeCreate && ii(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: u,
    inject: r,
    // lifecycle
    created: c,
    beforeMount: p,
    mounted: h,
    beforeUpdate: y,
    updated: g,
    activated: C,
    deactivated: E,
    beforeDestroy: O,
    beforeUnmount: j,
    destroyed: D,
    unmounted: T,
    render: W,
    renderTracked: J,
    renderTriggered: _,
    errorCaptured: ve,
    serverPrefetch: pe,
    // public API
    expose: we,
    inheritAttrs: oe,
    // assets
    components: R,
    directives: N,
    filters: q
  } = t;
  if (r && gu(r, n, null), s)
    for (const ue in s) {
      const k = s[ue];
      ke(k) && (n[ue] = k.bind(l));
    }
  if (a) {
    const ue = a.call(l, l);
    Ie(ue) && (e.data = Oa(ue));
  }
  if (ra = !0, i)
    for (const ue in i) {
      const k = i[ue], $ = ke(k) ? k.bind(l, l) : ke(k.get) ? k.get.bind(l, l) : St, x = !ke(k) && ke(k.set) ? k.set.bind(l) : St, ne = ie({
        get: $,
        set: x
      });
      Object.defineProperty(n, ue, {
        enumerable: !0,
        configurable: !0,
        get: () => ne.value,
        set: (ye) => ne.value = ye
      });
    }
  if (o)
    for (const ue in o)
      Os(o[ue], n, l, ue);
  if (u) {
    const ue = ke(u) ? u.call(l) : u;
    Reflect.ownKeys(ue).forEach((k) => {
      Su(k, ue[k]);
    });
  }
  c && ii(c, e, "c");
  function B(ue, k) {
    be(k) ? k.forEach(($) => ue($.bind(l))) : k && ue(k.bind(l));
  }
  if (B(uu, p), B(Nt, h), B(ru, y), B(du, g), B(iu, C), B(su, E), B(mu, ve), B(vu, J), B(fu, _), B(Ra, j), B($l, T), B(cu, pe), be(we))
    if (we.length) {
      const ue = e.exposed || (e.exposed = {});
      we.forEach((k) => {
        Object.defineProperty(ue, k, {
          get: () => l[k],
          set: ($) => l[k] = $,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  W && e.render === St && (e.render = W), oe != null && (e.inheritAttrs = oe), R && (e.components = R), N && (e.directives = N), pe && ws(e);
}
function gu(e, t, l = St) {
  be(e) && (e = da(e));
  for (const n in e) {
    const a = e[n];
    let i;
    Ie(a) ? "default" in a ? i = on(
      a.from || n,
      a.default,
      !0
    ) : i = on(a.from || n) : i = on(a), _e(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function ii(e, t, l) {
  $t(
    be(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Os(e, t, l, n) {
  let a = n.includes(".") ? Bs(l, n) : () => l[n];
  if (Fe(e)) {
    const i = t[e];
    ke(i) && De(a, i);
  } else if (ke(e))
    De(a, e.bind(l));
  else if (Ie(e))
    if (be(e))
      e.forEach((i) => Os(i, t, l, n));
    else {
      const i = ke(e.handler) ? e.handler.bind(l) : t[e.handler];
      ke(i) && De(a, i, e);
    }
}
function Is(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let u;
  return o ? u = o : !a.length && !l && !n ? u = t : (u = {}, a.length && a.forEach(
    (r) => gn(u, r, s, !0)
  ), gn(u, t, s)), Ie(t) && i.set(t, u), u;
}
function gn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && gn(e, i, l, !0), a && a.forEach(
    (s) => gn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = bu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const bu = {
  data: si,
  props: oi,
  emits: oi,
  // objects
  methods: Ol,
  computed: Ol,
  // lifecycle
  beforeCreate: et,
  created: et,
  beforeMount: et,
  mounted: et,
  beforeUpdate: et,
  updated: et,
  beforeDestroy: et,
  beforeUnmount: et,
  destroyed: et,
  unmounted: et,
  activated: et,
  deactivated: et,
  errorCaptured: et,
  serverPrefetch: et,
  // assets
  components: Ol,
  directives: Ol,
  // watch
  watch: ku,
  // provide / inject
  provide: si,
  inject: yu
};
function si(e, t) {
  return t ? e ? function() {
    return Xe(
      ke(e) ? e.call(this, this) : e,
      ke(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function yu(e, t) {
  return Ol(da(e), da(t));
}
function da(e) {
  if (be(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function et(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ol(e, t) {
  return e ? Xe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function oi(e, t) {
  return e ? be(e) && be(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Xe(
    /* @__PURE__ */ Object.create(null),
    pn(e),
    pn(t ?? {})
  ) : t;
}
function ku(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = Xe(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = et(e[n], t[n]);
  return l;
}
function As() {
  return {
    app: null,
    config: {
      isNativeTag: zi,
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
let wu = 0;
function Cu(e, t) {
  return function(n, a = null) {
    ke(n) || (n = Xe({}, n)), a != null && !Ie(a) && (a = null);
    const i = As(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let u = !1;
    const r = i.app = {
      _uid: wu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: nr,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...p) {
        return s.has(c) || (c && ke(c.install) ? (s.add(c), c.install(r, ...p)) : ke(c) && (s.add(c), c(r, ...p))), r;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), r;
      },
      component(c, p) {
        return p ? (i.components[c] = p, r) : i.components[c];
      },
      directive(c, p) {
        return p ? (i.directives[c] = p, r) : i.directives[c];
      },
      mount(c, p, h) {
        if (!u) {
          const y = r._ceVNode || G(n, a);
          return y.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(y, c, h), u = !0, r._container = c, c.__vue_app__ = r, Nn(y.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        u && ($t(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(c, p) {
        return i.provides[c] = p, r;
      },
      runWithContext(c) {
        const p = ml;
        ml = r;
        try {
          return c();
        } finally {
          ml = p;
        }
      }
    };
    return r;
  };
}
let ml = null;
function Su(e, t) {
  if (Qe) {
    let l = Qe.provides;
    const n = Qe.parent && Qe.parent.provides;
    n === l && (l = Qe.provides = Object.create(n)), l[e] = t;
  }
}
function on(e, t, l = !1) {
  const n = Fa();
  if (n || ml) {
    let a = ml ? ml._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && ke(t) ? t.call(n && n.proxy) : t;
  }
}
const Us = {}, Ms = () => Object.create(Us), Rs = (e) => Object.getPrototypeOf(e) === Us;
function $u(e, t, l, n = !1) {
  const a = {}, i = Ms();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), js(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : Bo(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function xu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Pe(a), [u] = e.propsOptions;
  let r = !1;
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
        if (Rn(e.emitsOptions, h))
          continue;
        const y = t[h];
        if (u)
          if (Te(i, h))
            y !== i[h] && (i[h] = y, r = !0);
          else {
            const g = vt(h);
            a[g] = ca(
              u,
              o,
              g,
              y,
              e,
              !1
            );
          }
        else
          y !== i[h] && (i[h] = y, r = !0);
      }
    }
  } else {
    js(e, t, a, i) && (r = !0);
    let c;
    for (const p in o)
      (!t || // for camelCase
      !Te(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Rt(p)) === p || !Te(t, c))) && (u ? l && // for camelCase
      (l[p] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[p] = ca(
        u,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete a[p]);
    if (i !== o)
      for (const p in i)
        (!t || !Te(t, p)) && (delete i[p], r = !0);
  }
  r && Et(e.attrs, "set", "");
}
function js(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let u in t) {
      if (Il(u))
        continue;
      const r = t[u];
      let c;
      a && Te(a, c = vt(u)) ? !i || !i.includes(c) ? l[c] = r : (o || (o = {}))[c] = r : Rn(e.emitsOptions, u) || (!(u in n) || r !== n[u]) && (n[u] = r, s = !0);
    }
  if (i) {
    const u = Pe(l), r = o || Ve;
    for (let c = 0; c < i.length; c++) {
      const p = i[c];
      l[p] = ca(
        a,
        u,
        p,
        r[p],
        e,
        !Te(r, p)
      );
    }
  }
  return s;
}
function ca(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Te(s, "default");
    if (o && n === void 0) {
      const u = s.default;
      if (s.type !== Function && !s.skipFactory && ke(u)) {
        const { propsDefaults: r } = a;
        if (l in r)
          n = r[l];
        else {
          const c = Xl(a);
          n = r[l] = u.call(
            null,
            t
          ), c();
        }
      } else
        n = u;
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
const Vu = /* @__PURE__ */ new WeakMap();
function Ns(e, t, l = !1) {
  const n = l ? Vu : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let u = !1;
  if (!ke(e)) {
    const c = (p) => {
      u = !0;
      const [h, y] = Ns(p, t, !0);
      Xe(s, h), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !u)
    return Ie(e) && n.set(e, rl), rl;
  if (be(i))
    for (let c = 0; c < i.length; c++) {
      const p = vt(i[c]);
      ui(p) && (s[p] = Ve);
    }
  else if (i)
    for (const c in i) {
      const p = vt(c);
      if (ui(p)) {
        const h = i[c], y = s[p] = be(h) || ke(h) ? { type: h } : Xe({}, h), g = y.type;
        let C = !1, E = !0;
        if (be(g))
          for (let O = 0; O < g.length; ++O) {
            const j = g[O], D = ke(j) && j.name;
            if (D === "Boolean") {
              C = !0;
              break;
            } else D === "String" && (E = !1);
          }
        else
          C = ke(g) && g.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = C, y[
          1
          /* shouldCastTrue */
        ] = E, (C || Te(y, "default")) && o.push(p);
      }
    }
  const r = [s, o];
  return Ie(e) && n.set(e, r), r;
}
function ui(e) {
  return e[0] !== "$" && !Il(e);
}
const ja = (e) => e === "_" || e === "_ctx" || e === "$stable", Na = (e) => be(e) ? e.map(wt) : [wt(e)], Pu = (e, t, l) => {
  if (t._n)
    return t;
  const n = fe((...a) => Na(t(...a)), l);
  return n._c = !1, n;
}, Ds = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (ja(a)) continue;
    const i = e[a];
    if (ke(i))
      t[a] = Pu(a, i, n);
    else if (i != null) {
      const s = Na(i);
      t[a] = () => s;
    }
  }
}, Ls = (e, t) => {
  const l = Na(t);
  e.slots.default = () => l;
}, qs = (e, t, l) => {
  for (const n in t)
    (l || !ja(n)) && (e[n] = t[n]);
}, Tu = (e, t, l) => {
  const n = e.slots = Ms();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (qs(n, t, l), l && Ji(n, "_", a, !0)) : Ds(t, n);
  } else t && Ls(e, t);
}, Eu = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Ve;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : qs(a, t, l) : (i = !t.$stable, Ds(t, a)), s = t;
  } else t && (Ls(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !ja(o) && s[o] == null && delete a[o];
}, tt = Hu;
function Ou(e) {
  return Iu(e);
}
function Iu(e, t) {
  const l = En();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: u,
    setText: r,
    setElementText: c,
    parentNode: p,
    nextSibling: h,
    setScopeId: y = St,
    insertStaticContent: g
  } = e, C = (w, S, b, V = null, I = null, M = null, K = void 0, te = null, Q = !!S.dynamicChildren) => {
    if (w === S)
      return;
    w && !Pl(w, S) && (V = Ae(w), ye(w, I, M, !0), w = null), S.patchFlag === -2 && (Q = !1, S.dynamicChildren = null);
    const { type: z, ref: H, shapeFlag: Z } = S;
    switch (z) {
      case jn:
        E(w, S, b, V);
        break;
      case Mt:
        O(w, S, b, V);
        break;
      case Xn:
        w == null && j(S, b, V, K);
        break;
      case F:
        R(
          w,
          S,
          b,
          V,
          I,
          M,
          K,
          te,
          Q
        );
        break;
      default:
        Z & 1 ? W(
          w,
          S,
          b,
          V,
          I,
          M,
          K,
          te,
          Q
        ) : Z & 6 ? N(
          w,
          S,
          b,
          V,
          I,
          M,
          K,
          te,
          Q
        ) : (Z & 64 || Z & 128) && z.process(
          w,
          S,
          b,
          V,
          I,
          M,
          K,
          te,
          Q,
          Ue
        );
    }
    H != null && I ? Rl(H, w && w.ref, M, S || w, !S) : H == null && w && w.ref != null && Rl(w.ref, null, M, w, !0);
  }, E = (w, S, b, V) => {
    if (w == null)
      n(
        S.el = o(S.children),
        b,
        V
      );
    else {
      const I = S.el = w.el;
      S.children !== w.children && r(I, S.children);
    }
  }, O = (w, S, b, V) => {
    w == null ? n(
      S.el = u(S.children || ""),
      b,
      V
    ) : S.el = w.el;
  }, j = (w, S, b, V) => {
    [w.el, w.anchor] = g(
      w.children,
      S,
      b,
      V,
      w.el,
      w.anchor
    );
  }, D = ({ el: w, anchor: S }, b, V) => {
    let I;
    for (; w && w !== S; )
      I = h(w), n(w, b, V), w = I;
    n(S, b, V);
  }, T = ({ el: w, anchor: S }) => {
    let b;
    for (; w && w !== S; )
      b = h(w), a(w), w = b;
    a(S);
  }, W = (w, S, b, V, I, M, K, te, Q) => {
    S.type === "svg" ? K = "svg" : S.type === "math" && (K = "mathml"), w == null ? J(
      S,
      b,
      V,
      I,
      M,
      K,
      te,
      Q
    ) : pe(
      w,
      S,
      I,
      M,
      K,
      te,
      Q
    );
  }, J = (w, S, b, V, I, M, K, te) => {
    let Q, z;
    const { props: H, shapeFlag: Z, transition: re, dirs: he } = w;
    if (Q = w.el = s(
      w.type,
      M,
      H && H.is,
      H
    ), Z & 8 ? c(Q, w.children) : Z & 16 && ve(
      w.children,
      Q,
      null,
      V,
      I,
      Gn(w, M),
      K,
      te
    ), he && Jt(w, null, V, "created"), _(Q, w, w.scopeId, K, V), H) {
      for (const Ee in H)
        Ee !== "value" && !Il(Ee) && i(Q, Ee, null, H[Ee], M, V);
      "value" in H && i(Q, "value", null, H.value, M), (z = H.onVnodeBeforeMount) && yt(z, V, w);
    }
    he && Jt(w, null, V, "beforeMount");
    const Ce = Au(I, re);
    Ce && re.beforeEnter(Q), n(Q, S, b), ((z = H && H.onVnodeMounted) || Ce || he) && tt(() => {
      z && yt(z, V, w), Ce && re.enter(Q), he && Jt(w, null, V, "mounted");
    }, I);
  }, _ = (w, S, b, V, I) => {
    if (b && y(w, b), V)
      for (let M = 0; M < V.length; M++)
        y(w, V[M]);
    if (I) {
      let M = I.subTree;
      if (S === M || Ks(M.type) && (M.ssContent === S || M.ssFallback === S)) {
        const K = I.vnode;
        _(
          w,
          K,
          K.scopeId,
          K.slotScopeIds,
          I.parent
        );
      }
    }
  }, ve = (w, S, b, V, I, M, K, te, Q = 0) => {
    for (let z = Q; z < w.length; z++) {
      const H = w[z] = te ? Lt(w[z]) : wt(w[z]);
      C(
        null,
        H,
        S,
        b,
        V,
        I,
        M,
        K,
        te
      );
    }
  }, pe = (w, S, b, V, I, M, K) => {
    const te = S.el = w.el;
    let { patchFlag: Q, dynamicChildren: z, dirs: H } = S;
    Q |= w.patchFlag & 16;
    const Z = w.props || Ve, re = S.props || Ve;
    let he;
    if (b && Gt(b, !1), (he = re.onVnodeBeforeUpdate) && yt(he, b, S, w), H && Jt(S, w, b, "beforeUpdate"), b && Gt(b, !0), (Z.innerHTML && re.innerHTML == null || Z.textContent && re.textContent == null) && c(te, ""), z ? we(
      w.dynamicChildren,
      z,
      te,
      b,
      V,
      Gn(S, I),
      M
    ) : K || k(
      w,
      S,
      te,
      null,
      b,
      V,
      Gn(S, I),
      M,
      !1
    ), Q > 0) {
      if (Q & 16)
        oe(te, Z, re, b, I);
      else if (Q & 2 && Z.class !== re.class && i(te, "class", null, re.class, I), Q & 4 && i(te, "style", Z.style, re.style, I), Q & 8) {
        const Ce = S.dynamicProps;
        for (let Ee = 0; Ee < Ce.length; Ee++) {
          const $e = Ce[Ee], Y = Z[$e], L = re[$e];
          (L !== Y || $e === "value") && i(te, $e, Y, L, I, b);
        }
      }
      Q & 1 && w.children !== S.children && c(te, S.children);
    } else !K && z == null && oe(te, Z, re, b, I);
    ((he = re.onVnodeUpdated) || H) && tt(() => {
      he && yt(he, b, S, w), H && Jt(S, w, b, "updated");
    }, V);
  }, we = (w, S, b, V, I, M, K) => {
    for (let te = 0; te < S.length; te++) {
      const Q = w[te], z = S[te], H = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Q.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (Q.type === F || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Pl(Q, z) || // - In the case of a component, it could contain anything.
        Q.shapeFlag & 198) ? p(Q.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          b
        )
      );
      C(
        Q,
        z,
        H,
        null,
        V,
        I,
        M,
        K,
        !0
      );
    }
  }, oe = (w, S, b, V, I) => {
    if (S !== b) {
      if (S !== Ve)
        for (const M in S)
          !Il(M) && !(M in b) && i(
            w,
            M,
            S[M],
            null,
            I,
            V
          );
      for (const M in b) {
        if (Il(M)) continue;
        const K = b[M], te = S[M];
        K !== te && M !== "value" && i(w, M, te, K, I, V);
      }
      "value" in b && i(w, "value", S.value, b.value, I);
    }
  }, R = (w, S, b, V, I, M, K, te, Q) => {
    const z = S.el = w ? w.el : o(""), H = S.anchor = w ? w.anchor : o("");
    let { patchFlag: Z, dynamicChildren: re, slotScopeIds: he } = S;
    he && (te = te ? te.concat(he) : he), w == null ? (n(z, b, V), n(H, b, V), ve(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      S.children || [],
      b,
      H,
      I,
      M,
      K,
      te,
      Q
    )) : Z > 0 && Z & 64 && re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    w.dynamicChildren ? (we(
      w.dynamicChildren,
      re,
      b,
      I,
      M,
      K,
      te
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (S.key != null || I && S === I.subTree) && Da(
      w,
      S,
      !0
      /* shallow */
    )) : k(
      w,
      S,
      b,
      H,
      I,
      M,
      K,
      te,
      Q
    );
  }, N = (w, S, b, V, I, M, K, te, Q) => {
    S.slotScopeIds = te, w == null ? S.shapeFlag & 512 ? I.ctx.activate(
      S,
      b,
      V,
      K,
      Q
    ) : q(
      S,
      b,
      V,
      I,
      M,
      K,
      Q
    ) : X(w, S, Q);
  }, q = (w, S, b, V, I, M, K) => {
    const te = w.component = Yu(
      w,
      V,
      I
    );
    if (Cs(w) && (te.ctx.renderer = Ue), Zu(te, !1, K), te.asyncDep) {
      if (I && I.registerDep(te, B, K), !w.el) {
        const Q = te.subTree = G(Mt);
        O(null, Q, S, b), w.placeholder = Q.el;
      }
    } else
      B(
        te,
        w,
        S,
        b,
        I,
        M,
        K
      );
  }, X = (w, S, b) => {
    const V = S.component = w.component;
    if (Bu(w, S, b))
      if (V.asyncDep && !V.asyncResolved) {
        ue(V, S, b);
        return;
      } else
        V.next = S, V.update();
    else
      S.el = w.el, V.vnode = S;
  }, B = (w, S, b, V, I, M, K) => {
    const te = () => {
      if (w.isMounted) {
        let { next: Z, bu: re, u: he, parent: Ce, vnode: Ee } = w;
        {
          const de = Fs(w);
          if (de) {
            Z && (Z.el = Ee.el, ue(w, Z, K)), de.asyncDep.then(() => {
              w.isUnmounted || te();
            });
            return;
          }
        }
        let $e = Z, Y;
        Gt(w, !1), Z ? (Z.el = Ee.el, ue(w, Z, K)) : Z = Ee, re && an(re), (Y = Z.props && Z.props.onVnodeBeforeUpdate) && yt(Y, Ce, Z, Ee), Gt(w, !0);
        const L = di(w), P = w.subTree;
        w.subTree = L, C(
          P,
          L,
          // parent may have changed if it's in a teleport
          p(P.el),
          // anchor may have changed if it's in a fragment
          Ae(P),
          w,
          I,
          M
        ), Z.el = L.el, $e === null && zu(w, L.el), he && tt(he, I), (Y = Z.props && Z.props.onVnodeUpdated) && tt(
          () => yt(Y, Ce, Z, Ee),
          I
        );
      } else {
        let Z;
        const { el: re, props: he } = S, { bm: Ce, m: Ee, parent: $e, root: Y, type: L } = w, P = vl(S);
        Gt(w, !1), Ce && an(Ce), !P && (Z = he && he.onVnodeBeforeMount) && yt(Z, $e, S), Gt(w, !0);
        {
          Y.ce && // @ts-expect-error _def is private
          Y.ce._def.shadowRoot !== !1 && Y.ce._injectChildStyle(L);
          const de = w.subTree = di(w);
          C(
            null,
            de,
            b,
            V,
            w,
            I,
            M
          ), S.el = de.el;
        }
        if (Ee && tt(Ee, I), !P && (Z = he && he.onVnodeMounted)) {
          const de = S;
          tt(
            () => yt(Z, $e, de),
            I
          );
        }
        (S.shapeFlag & 256 || $e && vl($e.vnode) && $e.vnode.shapeFlag & 256) && w.a && tt(w.a, I), w.isMounted = !0, S = b = V = null;
      }
    };
    w.scope.on();
    const Q = w.effect = new Zi(te);
    w.scope.off();
    const z = w.update = Q.run.bind(Q), H = w.job = Q.runIfDirty.bind(Q);
    H.i = w, H.id = w.uid, Q.scheduler = () => Ua(H), Gt(w, !0), z();
  }, ue = (w, S, b) => {
    S.component = w;
    const V = w.vnode.props;
    w.vnode = S, w.next = null, xu(w, S.props, V, b), Eu(w, S.children, b), At(), _a(w), Ut();
  }, k = (w, S, b, V, I, M, K, te, Q = !1) => {
    const z = w && w.children, H = w ? w.shapeFlag : 0, Z = S.children, { patchFlag: re, shapeFlag: he } = S;
    if (re > 0) {
      if (re & 128) {
        x(
          z,
          Z,
          b,
          V,
          I,
          M,
          K,
          te,
          Q
        );
        return;
      } else if (re & 256) {
        $(
          z,
          Z,
          b,
          V,
          I,
          M,
          K,
          te,
          Q
        );
        return;
      }
    }
    he & 8 ? (H & 16 && at(z, I, M), Z !== z && c(b, Z)) : H & 16 ? he & 16 ? x(
      z,
      Z,
      b,
      V,
      I,
      M,
      K,
      te,
      Q
    ) : at(z, I, M, !0) : (H & 8 && c(b, ""), he & 16 && ve(
      Z,
      b,
      V,
      I,
      M,
      K,
      te,
      Q
    ));
  }, $ = (w, S, b, V, I, M, K, te, Q) => {
    w = w || rl, S = S || rl;
    const z = w.length, H = S.length, Z = Math.min(z, H);
    let re;
    for (re = 0; re < Z; re++) {
      const he = S[re] = Q ? Lt(S[re]) : wt(S[re]);
      C(
        w[re],
        he,
        b,
        null,
        I,
        M,
        K,
        te,
        Q
      );
    }
    z > H ? at(
      w,
      I,
      M,
      !0,
      !1,
      Z
    ) : ve(
      S,
      b,
      V,
      I,
      M,
      K,
      te,
      Q,
      Z
    );
  }, x = (w, S, b, V, I, M, K, te, Q) => {
    let z = 0;
    const H = S.length;
    let Z = w.length - 1, re = H - 1;
    for (; z <= Z && z <= re; ) {
      const he = w[z], Ce = S[z] = Q ? Lt(S[z]) : wt(S[z]);
      if (Pl(he, Ce))
        C(
          he,
          Ce,
          b,
          null,
          I,
          M,
          K,
          te,
          Q
        );
      else
        break;
      z++;
    }
    for (; z <= Z && z <= re; ) {
      const he = w[Z], Ce = S[re] = Q ? Lt(S[re]) : wt(S[re]);
      if (Pl(he, Ce))
        C(
          he,
          Ce,
          b,
          null,
          I,
          M,
          K,
          te,
          Q
        );
      else
        break;
      Z--, re--;
    }
    if (z > Z) {
      if (z <= re) {
        const he = re + 1, Ce = he < H ? S[he].el : V;
        for (; z <= re; )
          C(
            null,
            S[z] = Q ? Lt(S[z]) : wt(S[z]),
            b,
            Ce,
            I,
            M,
            K,
            te,
            Q
          ), z++;
      }
    } else if (z > re)
      for (; z <= Z; )
        ye(w[z], I, M, !0), z++;
    else {
      const he = z, Ce = z, Ee = /* @__PURE__ */ new Map();
      for (z = Ce; z <= re; z++) {
        const Me = S[z] = Q ? Lt(S[z]) : wt(S[z]);
        Me.key != null && Ee.set(Me.key, z);
      }
      let $e, Y = 0;
      const L = re - Ce + 1;
      let P = !1, de = 0;
      const ze = new Array(L);
      for (z = 0; z < L; z++) ze[z] = 0;
      for (z = he; z <= Z; z++) {
        const Me = w[z];
        if (Y >= L) {
          ye(Me, I, M, !0);
          continue;
        }
        let He;
        if (Me.key != null)
          He = Ee.get(Me.key);
        else
          for ($e = Ce; $e <= re; $e++)
            if (ze[$e - Ce] === 0 && Pl(Me, S[$e])) {
              He = $e;
              break;
            }
        He === void 0 ? ye(Me, I, M, !0) : (ze[He - Ce] = z + 1, He >= de ? de = He : P = !0, C(
          Me,
          S[He],
          b,
          null,
          I,
          M,
          K,
          te,
          Q
        ), Y++);
      }
      const xt = P ? Uu(ze) : rl;
      for ($e = xt.length - 1, z = L - 1; z >= 0; z--) {
        const Me = Ce + z, He = S[Me], Ja = S[Me + 1], Ga = Me + 1 < H ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ja.el || Ja.placeholder
        ) : V;
        ze[z] === 0 ? C(
          null,
          He,
          b,
          Ga,
          I,
          M,
          K,
          te,
          Q
        ) : P && ($e < 0 || z !== xt[$e] ? ne(He, b, Ga, 2) : $e--);
      }
    }
  }, ne = (w, S, b, V, I = null) => {
    const { el: M, type: K, transition: te, children: Q, shapeFlag: z } = w;
    if (z & 6) {
      ne(w.component.subTree, S, b, V);
      return;
    }
    if (z & 128) {
      w.suspense.move(S, b, V);
      return;
    }
    if (z & 64) {
      K.move(w, S, b, Ue);
      return;
    }
    if (K === F) {
      n(M, S, b);
      for (let Z = 0; Z < Q.length; Z++)
        ne(Q[Z], S, b, V);
      n(w.anchor, S, b);
      return;
    }
    if (K === Xn) {
      D(w, S, b);
      return;
    }
    if (V !== 2 && z & 1 && te)
      if (V === 0)
        te.beforeEnter(M), n(M, S, b), tt(() => te.enter(M), I);
      else {
        const { leave: Z, delayLeave: re, afterLeave: he } = te, Ce = () => {
          w.ctx.isUnmounted ? a(M) : n(M, S, b);
        }, Ee = () => {
          M._isLeaving && M[au](
            !0
            /* cancelled */
          ), Z(M, () => {
            Ce(), he && he();
          });
        };
        re ? re(M, Ce, Ee) : Ee();
      }
    else
      n(M, S, b);
  }, ye = (w, S, b, V = !1, I = !1) => {
    const {
      type: M,
      props: K,
      ref: te,
      children: Q,
      dynamicChildren: z,
      shapeFlag: H,
      patchFlag: Z,
      dirs: re,
      cacheIndex: he
    } = w;
    if (Z === -2 && (I = !1), te != null && (At(), Rl(te, null, b, w, !0), Ut()), he != null && (S.renderCache[he] = void 0), H & 256) {
      S.ctx.deactivate(w);
      return;
    }
    const Ce = H & 1 && re, Ee = !vl(w);
    let $e;
    if (Ee && ($e = K && K.onVnodeBeforeUnmount) && yt($e, S, w), H & 6)
      Se(w.component, b, V);
    else {
      if (H & 128) {
        w.suspense.unmount(b, V);
        return;
      }
      Ce && Jt(w, null, S, "beforeUnmount"), H & 64 ? w.type.remove(
        w,
        S,
        b,
        Ue,
        V
      ) : z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (M !== F || Z > 0 && Z & 64) ? at(
        z,
        S,
        b,
        !1,
        !0
      ) : (M === F && Z & 384 || !I && H & 16) && at(Q, S, b), V && Ne(w);
    }
    (Ee && ($e = K && K.onVnodeUnmounted) || Ce) && tt(() => {
      $e && yt($e, S, w), Ce && Jt(w, null, S, "unmounted");
    }, b);
  }, Ne = (w) => {
    const { type: S, el: b, anchor: V, transition: I } = w;
    if (S === F) {
      Oe(b, V);
      return;
    }
    if (S === Xn) {
      T(w);
      return;
    }
    const M = () => {
      a(b), I && !I.persisted && I.afterLeave && I.afterLeave();
    };
    if (w.shapeFlag & 1 && I && !I.persisted) {
      const { leave: K, delayLeave: te } = I, Q = () => K(b, M);
      te ? te(w.el, M, Q) : Q();
    } else
      M();
  }, Oe = (w, S) => {
    let b;
    for (; w !== S; )
      b = h(w), a(w), w = b;
    a(S);
  }, Se = (w, S, b) => {
    const { bum: V, scope: I, job: M, subTree: K, um: te, m: Q, a: z } = w;
    ri(Q), ri(z), V && an(V), I.stop(), M && (M.flags |= 8, ye(K, w, S, b)), te && tt(te, S), tt(() => {
      w.isUnmounted = !0;
    }, S);
  }, at = (w, S, b, V = !1, I = !1, M = 0) => {
    for (let K = M; K < w.length; K++)
      ye(w[K], S, b, V, I);
  }, Ae = (w) => {
    if (w.shapeFlag & 6)
      return Ae(w.component.subTree);
    if (w.shapeFlag & 128)
      return w.suspense.next();
    const S = h(w.anchor || w.el), b = S && S[bs];
    return b ? h(b) : S;
  };
  let Be = !1;
  const it = (w, S, b) => {
    w == null ? S._vnode && ye(S._vnode, null, null, !0) : C(
      S._vnode || null,
      w,
      S,
      null,
      null,
      null,
      b
    ), S._vnode = w, Be || (Be = !0, _a(), hs(), Be = !1);
  }, Ue = {
    p: C,
    um: ye,
    m: ne,
    r: Ne,
    mt: q,
    mc: ve,
    pc: k,
    pbc: we,
    n: Ae,
    o: e
  };
  return {
    render: it,
    hydrate: void 0,
    createApp: Cu(it)
  };
}
function Gn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function Gt({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Au(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Da(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (be(n) && be(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Lt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Da(s, o)), o.type === jn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Mt && !o.el && (o.el = s.el);
    }
}
function Uu(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const u = e.length;
  for (n = 0; n < u; n++) {
    const r = e[n];
    if (r !== 0) {
      if (a = l[l.length - 1], e[a] < r) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < r ? i = o + 1 : s = o;
      r < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function Fs(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Fs(t);
}
function ri(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Mu = Symbol.for("v-scx"), Ru = () => on(Mu);
function ju(e, t) {
  return La(
    e,
    null,
    { flush: "sync" }
  );
}
function De(e, t, l) {
  return La(e, t, l);
}
function La(e, t, l = Ve) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = Xe({}, l), u = t && n || !t && i !== "post";
  let r;
  if (Hl) {
    if (i === "sync") {
      const y = Ru();
      r = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!u) {
      const y = () => {
      };
      return y.stop = St, y.resume = St, y.pause = St, y;
    }
  }
  const c = Qe;
  o.call = (y, g, C) => $t(y, c, g, C);
  let p = !1;
  i === "post" ? o.scheduler = (y) => {
    tt(y, c && c.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (y, g) => {
    g ? y() : Ua(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), p && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const h = Zo(e, t, o);
  return Hl && (r ? r.push(h) : u && h()), h;
}
function Nu(e, t, l) {
  const n = this.proxy, a = Fe(e) ? e.includes(".") ? Bs(n, e) : () => n[e] : e.bind(n, n);
  let i;
  ke(t) ? i = t : (i = t.handler, l = t);
  const s = Xl(this), o = La(a, i.bind(n), l);
  return s(), o;
}
function Bs(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function bt(e, t, l = Ve) {
  const n = Fa(), a = vt(t), i = Rt(t), s = zs(e, a), o = Jo((u, r) => {
    let c, p = Ve, h;
    return ju(() => {
      const y = e[a];
      ut(c, y) && (c = y, r());
    }), {
      get() {
        return u(), l.get ? l.get(c) : c;
      },
      set(y) {
        const g = l.set ? l.set(y) : y;
        if (!ut(g, c) && !(p !== Ve && ut(y, p)))
          return;
        const C = n.vnode.props;
        C && // check if parent has passed v-model
        (t in C || a in C || i in C) && (`onUpdate:${t}` in C || `onUpdate:${a}` in C || `onUpdate:${i}` in C) || (c = y, r()), n.emit(`update:${t}`, g), ut(y, g) && ut(y, p) && !ut(g, h) && r(), p = y, h = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? s || Ve : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const zs = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${vt(t)}Modifiers`] || e[`${Rt(t)}Modifiers`];
function Du(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ve;
  let a = l;
  const i = t.startsWith("update:"), s = i && zs(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => Fe(c) ? c.trim() : c)), s.number && (a = l.map(dn)));
  let o, u = n[o = Bn(t)] || // also try camelCase event handler (#2249)
  n[o = Bn(vt(t))];
  !u && i && (u = n[o = Bn(Rt(t))]), u && $t(
    u,
    e,
    6,
    a
  );
  const r = n[o + "Once"];
  if (r) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, $t(
      r,
      e,
      6,
      a
    );
  }
}
const Lu = /* @__PURE__ */ new WeakMap();
function Hs(e, t, l = !1) {
  const n = l ? Lu : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!ke(e)) {
    const u = (r) => {
      const c = Hs(r, t, !0);
      c && (o = !0, Xe(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !o ? (Ie(e) && n.set(e, null), null) : (be(i) ? i.forEach((u) => s[u] = null) : Xe(s, i), Ie(e) && n.set(e, s), s);
}
function Rn(e, t) {
  return !e || !Vn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Te(e, t[0].toLowerCase() + t.slice(1)) || Te(e, Rt(t)) || Te(e, t));
}
function di(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: u,
    render: r,
    renderCache: c,
    props: p,
    data: h,
    setupState: y,
    ctx: g,
    inheritAttrs: C
  } = e, E = mn(e);
  let O, j;
  try {
    if (l.shapeFlag & 4) {
      const T = a || n, W = T;
      O = wt(
        r.call(
          W,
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
      O = wt(
        T.length > 1 ? T(
          p,
          { attrs: o, slots: s, emit: u }
        ) : T(
          p,
          null
        )
      ), j = t.props ? o : qu(o);
    }
  } catch (T) {
    Nl.length = 0, An(T, e, 1), O = G(Mt);
  }
  let D = O;
  if (j && C !== !1) {
    const T = Object.keys(j), { shapeFlag: W } = D;
    T.length && W & 7 && (i && T.some(Ca) && (j = Fu(
      j,
      i
    )), D = yl(D, j, !1, !0));
  }
  return l.dirs && (D = yl(D, null, !1, !0), D.dirs = D.dirs ? D.dirs.concat(l.dirs) : l.dirs), l.transition && Ma(D, l.transition), O = D, mn(E), O;
}
const qu = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Vn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Fu = (e, t) => {
  const l = {};
  for (const n in e)
    (!Ca(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Bu(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: u } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return n ? ci(n, s, r) : !!s;
    if (u & 8) {
      const c = t.dynamicProps;
      for (let p = 0; p < c.length; p++) {
        const h = c[p];
        if (s[h] !== n[h] && !Rn(r, h))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? ci(n, s, r) : !0 : !!s;
  return !1;
}
function ci(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !Rn(l, i))
      return !0;
  }
  return !1;
}
function zu({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Ks = (e) => e.__isSuspense;
function Hu(e, t) {
  t && t.pendingBranch ? be(e) ? t.effects.push(...e) : t.effects.push(e) : eu(e);
}
const F = Symbol.for("v-fgt"), jn = Symbol.for("v-txt"), Mt = Symbol.for("v-cmt"), Xn = Symbol.for("v-stc"), Nl = [];
let ft = null;
function d(e = !1) {
  Nl.push(ft = e ? null : []);
}
function Ku() {
  Nl.pop(), ft = Nl[Nl.length - 1] || null;
}
let Bl = 1;
function bn(e, t = !1) {
  Bl += e, e < 0 && ft && t && (ft.hasOnce = !0);
}
function Ws(e) {
  return e.dynamicChildren = Bl > 0 ? ft || rl : null, Ku(), Bl > 0 && ft && ft.push(e), e;
}
function f(e, t, l, n, a, i) {
  return Ws(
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
function me(e, t, l, n, a) {
  return Ws(
    G(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function zl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Pl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Js = ({ key: e }) => e ?? null, un = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Fe(e) || _e(e) || ke(e) ? { i: Ge, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === F ? 0 : 1, s = !1, o = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Js(t),
    ref: t && un(t),
    scopeId: gs,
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
    ctx: Ge
  };
  return o ? (qa(u, l), i & 128 && e.normalize(u)) : l && (u.shapeFlag |= Fe(l) ? 8 : 16), Bl > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  ft && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && ft.push(u), u;
}
const G = Wu;
function Wu(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Vs) && (e = Mt), zl(e)) {
    const o = yl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && qa(o, l), Bl > 0 && !i && ft && (o.shapeFlag & 6 ? ft[ft.indexOf(e)] = o : ft.push(o)), o.patchFlag = -2, o;
  }
  if (lr(e) && (e = e.__vccOpts), t) {
    t = Ju(t);
    let { class: o, style: u } = t;
    o && !Fe(o) && (t.class = We(o)), Ie(u) && (Aa(u) && !be(u) && (u = Xe({}, u)), t.style = qt(u));
  }
  const s = Fe(e) ? 1 : Ks(e) ? 128 : tu(e) ? 64 : Ie(e) ? 4 : ke(e) ? 2 : 0;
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
function Ju(e) {
  return e ? Aa(e) || Rs(e) ? Xe({}, e) : e : null;
}
function yl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: u } = e, r = t ? Ft(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && Js(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? be(i) ? i.concat(un(t)) : [i, un(t)] : un(t)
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
    patchFlag: t && e.type !== F ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: u,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && yl(e.ssContent),
    ssFallback: e.ssFallback && yl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && n && Ma(
    c,
    u.clone(c)
  ), c;
}
function ee(e = " ", t = 0) {
  return G(jn, null, e, t);
}
function U(e = "", t = !1) {
  return t ? (d(), me(Mt, null, e)) : G(Mt, null, e);
}
function wt(e) {
  return e == null || typeof e == "boolean" ? G(Mt) : be(e) ? G(
    F,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : zl(e) ? Lt(e) : G(jn, null, String(e));
}
function Lt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : yl(e);
}
function qa(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (be(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), qa(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !Rs(t) ? t._ctx = Ge : a === 3 && Ge && (Ge.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ke(t) ? (t = { default: t, _ctx: Ge }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [ee(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Ft(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = We([t.class, n.class]));
      else if (a === "style")
        t.style = qt([t.style, n.style]);
      else if (Vn(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(be(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function yt(e, t, l, n = null) {
  $t(e, t, 7, [
    l,
    n
  ]);
}
const Gu = As();
let Xu = 0;
function Yu(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Gu, i = {
    uid: Xu++,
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
    scope: new Co(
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
    propsOptions: Ns(n, a),
    emitsOptions: Hs(n, a),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Du.bind(null, i), e.ce && e.ce(i), i;
}
let Qe = null;
const Fa = () => Qe || Ge;
let yn, fa;
{
  const e = En(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  yn = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => Qe = l
  ), fa = t(
    "__VUE_SSR_SETTERS__",
    (l) => Hl = l
  );
}
const Xl = (e) => {
  const t = Qe;
  return yn(e), e.scope.on(), () => {
    e.scope.off(), yn(t);
  };
}, fi = () => {
  Qe && Qe.scope.off(), yn(null);
};
function Gs(e) {
  return e.vnode.shapeFlag & 4;
}
let Hl = !1;
function Zu(e, t = !1, l = !1) {
  t && fa(t);
  const { props: n, children: a } = e.vnode, i = Gs(e);
  $u(e, n, i, t), Tu(e, a, l || t);
  const s = i ? Qu(e, t) : void 0;
  return t && fa(!1), s;
}
function Qu(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, hu);
  const { setup: n } = l;
  if (n) {
    At();
    const a = e.setupContext = n.length > 1 ? er(e) : null, i = Xl(e), s = Jl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Hi(s);
    if (Ut(), i(), (o || e.sp) && !vl(e) && ws(e), o) {
      if (s.then(fi, fi), t)
        return s.then((u) => {
          vi(e, u);
        }).catch((u) => {
          An(u, e, 0);
        });
      e.asyncDep = s;
    } else
      vi(e, s);
  } else
    Xs(e);
}
function vi(e, t, l) {
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ie(t) && (e.setupState = fs(t)), Xs(e);
}
function Xs(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || St);
  {
    const a = Xl(e);
    At();
    try {
      pu(e);
    } finally {
      Ut(), a();
    }
  }
}
const _u = {
  get(e, t) {
    return Ze(e, "get", ""), e[t];
  }
};
function er(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, _u),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Nn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(fs(zo(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in jl)
        return jl[l](e);
    },
    has(t, l) {
      return l in t || l in jl;
    }
  })) : e.proxy;
}
function tr(e, t = !0) {
  return ke(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function lr(e) {
  return ke(e) && "__vccOpts" in e;
}
const ie = (e, t) => Xo(e, t, Hl);
function ae(e, t, l) {
  try {
    bn(-1);
    const n = arguments.length;
    return n === 2 ? Ie(t) && !be(t) ? zl(t) ? G(e, null, [t]) : G(e, t) : G(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && zl(l) && (l = [l]), G(e, t, l));
  } finally {
    bn(1);
  }
}
const nr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let va;
const mi = typeof window < "u" && window.trustedTypes;
if (mi)
  try {
    va = /* @__PURE__ */ mi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ys = va ? (e) => va.createHTML(e) : (e) => e, ar = "http://www.w3.org/2000/svg", ir = "http://www.w3.org/1998/Math/MathML", Tt = typeof document < "u" ? document : null, hi = Tt && /* @__PURE__ */ Tt.createElement("template"), sr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Tt.createElementNS(ar, e) : t === "mathml" ? Tt.createElementNS(ir, e) : l ? Tt.createElement(e, { is: l }) : Tt.createElement(e);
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
      hi.innerHTML = Ys(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = hi.content;
      if (n === "svg" || n === "mathml") {
        const u = o.firstChild;
        for (; u.firstChild; )
          o.appendChild(u.firstChild);
        o.removeChild(u);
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
}, or = Symbol("_vtc");
function ur(e, t, l) {
  const n = e[or];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const kn = Symbol("_vod"), Zs = Symbol("_vsh"), hl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[kn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Tl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), Tl(e, !0), n.enter(e)) : n.leave(e, () => {
      Tl(e, !1);
    }) : Tl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Tl(e, t);
  }
};
function Tl(e, t) {
  e.style.display = t ? e[kn] : "none", e[Zs] = !t;
}
const rr = Symbol(""), dr = /(?:^|;)\s*display\s*:/;
function cr(e, t, l) {
  const n = e.style, a = Fe(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Fe(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && rn(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && rn(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), rn(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[rr];
      s && (l += ";" + s), n.cssText = l, i = dr.test(l);
    }
  } else t && e.removeAttribute("style");
  kn in e && (e[kn] = i ? n.display : "", e[Zs] && (n.display = "none"));
}
const pi = /\s*!important$/;
function rn(e, t, l) {
  if (be(l))
    l.forEach((n) => rn(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = fr(e, t);
    pi.test(l) ? e.setProperty(
      Rt(n),
      l.replace(pi, ""),
      "important"
    ) : e[n] = l;
  }
}
const gi = ["Webkit", "Moz", "ms"], Yn = {};
function fr(e, t) {
  const l = Yn[t];
  if (l)
    return l;
  let n = vt(t);
  if (n !== "filter" && n in e)
    return Yn[t] = n;
  n = Tn(n);
  for (let a = 0; a < gi.length; a++) {
    const i = gi[a] + n;
    if (i in e)
      return Yn[t] = i;
  }
  return t;
}
const bi = "http://www.w3.org/1999/xlink";
function yi(e, t, l, n, a, i = ko(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(bi, t.slice(6, t.length)) : e.setAttributeNS(bi, t, l) : l == null || i && !Gi(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : gt(l) ? String(l) : l
  );
}
function ki(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Ys(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== u || !("_value" in e)) && (e.value = u), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = Gi(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function It(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function vr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const wi = Symbol("_vei");
function mr(e, t, l, n, a = null) {
  const i = e[wi] || (e[wi] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, u] = hr(t);
    if (n) {
      const r = i[t] = br(
        n,
        a
      );
      It(e, o, r, u);
    } else s && (vr(e, o, s, u), i[t] = void 0);
  }
}
const Ci = /(?:Once|Passive|Capture)$/;
function hr(e) {
  let t;
  if (Ci.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Ci); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Rt(e.slice(2)), t];
}
let Zn = 0;
const pr = /* @__PURE__ */ Promise.resolve(), gr = () => Zn || (pr.then(() => Zn = 0), Zn = Date.now());
function br(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    $t(
      yr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = gr(), l;
}
function yr(e, t) {
  if (be(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const Si = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, kr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? ur(e, n, s) : t === "style" ? cr(e, l, n) : Vn(t) ? Ca(t) || mr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : wr(e, t, n, s)) ? (ki(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && yi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Fe(n)) ? ki(e, vt(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), yi(e, t, n, s));
};
function wr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Si(t) && ke(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Si(t) && Fe(l) ? !1 : t in e;
}
const Ht = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return be(t) ? (l) => an(t, l) : t;
};
function Cr(e) {
  e.target.composing = !0;
}
function $i(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ht = Symbol("_assign"), je = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[ht] = Ht(a);
    const i = n || a.props && a.props.type === "number";
    It(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = dn(o)), e[ht](o);
    }), l && It(e, "change", () => {
      e.value = e.value.trim();
    }), t || (It(e, "compositionstart", Cr), It(e, "compositionend", $i), It(e, "change", $i));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[ht] = Ht(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? dn(e.value) : e.value, u = t ?? "";
    o !== u && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === u) || (e.value = u));
  }
}, kl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[ht] = Ht(l), It(e, "change", () => {
      const n = e._modelValue, a = wl(e), i = e.checked, s = e[ht];
      if (be(n)) {
        const o = xa(n, a), u = o !== -1;
        if (i && !u)
          s(n.concat(a));
        else if (!i && u) {
          const r = [...n];
          r.splice(o, 1), s(r);
        }
      } else if (Sl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(_s(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: xi,
  beforeUpdate(e, t, l) {
    e[ht] = Ht(l), xi(e, t, l);
  }
};
function xi(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (be(t))
    a = xa(t, n.props.value) > -1;
  else if (Sl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = el(t, _s(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const Qs = {
  created(e, { value: t }, l) {
    e.checked = el(t, l.props.value), e[ht] = Ht(l), It(e, "change", () => {
      e[ht](wl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[ht] = Ht(n), t !== l && (e.checked = el(t, n.props.value));
  }
}, Ke = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = Sl(t);
    It(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? dn(wl(s)) : wl(s)
      );
      e[ht](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Un(() => {
        e._assigning = !1;
      });
    }), e[ht] = Ht(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Vi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[ht] = Ht(l);
  },
  updated(e, { value: t }) {
    e._assigning || Vi(e, t);
  }
};
function Vi(e, t) {
  const l = e.multiple, n = be(t);
  if (!(l && !n && !Sl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = wl(s);
      if (l)
        if (n) {
          const u = typeof o;
          u === "string" || u === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = xa(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (el(wl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function wl(e) {
  return "_value" in e ? e._value : e.value;
}
function _s(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const eo = {
  created(e, t, l) {
    tn(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    tn(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    tn(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    tn(e, t, l, n, "updated");
  }
};
function Sr(e, t) {
  switch (e) {
    case "SELECT":
      return Ke;
    case "TEXTAREA":
      return je;
    default:
      switch (t) {
        case "checkbox":
          return kl;
        case "radio":
          return Qs;
        default:
          return je;
      }
  }
}
function tn(e, t, l, n, a) {
  const s = Sr(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const $r = ["ctrl", "shift", "alt", "meta"], xr = {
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
  exact: (e, t) => $r.some((l) => e[`${l}Key`] && !t.includes(l))
}, xe = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = xr[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Vr = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Kt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = Rt(a.key);
    if (t.some(
      (s) => s === i || Vr[s] === i
    ))
      return e(a);
  }));
}, Pr = /* @__PURE__ */ Xe({ patchProp: kr }, sr);
let Pi;
function Tr() {
  return Pi || (Pi = Ou(Pr));
}
const Dn = ((...e) => {
  const t = Tr().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Or(n);
    if (!a) return;
    const i = t._component;
    !ke(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, Er(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function Er(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Or(e) {
  return Fe(e) ? document.querySelector(e) : e;
}
const Ir = ["width", "height"], Ar = ["innerHTML"], Ur = ["href"], Ye = {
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
      le(t) ? (d(), f("g", {
        key: 0,
        innerHTML: le(t)[e.name]
      }, null, 8, Ar)) : (d(), f("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Ur))
    ], 8, Ir));
  }
}, Mr = { class: "dt-photo" }, Rr = ["src", "alt"], Ti = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = A(!1);
    return De(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (d(), f("span", Mr, [
      e.src && !l.value ? (d(), f("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, Rr)) : (d(), me(Ye, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function jr(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = rt(l), o = t.filter((p) => p.searchable !== !1), u = [];
  for (const { key: p, type: h } of t) {
    const y = n[p];
    if (y != null) {
      if (h === "number" || h === "date") {
        const g = h === "number" ? (C) => Number(
          String(C).replace(/[۰-۹٠-٩]/g, (E) => E.charCodeAt(0) & 15)
        ) : String;
        for (const C of ["min", "max"]) {
          if (y[C] == null || y[C] === "") continue;
          const E = g(y[C]);
          u.push(
            (O) => O[p] != null && O[p] !== "" && (C === "min" ? g(O[p]) >= E : g(O[p]) <= E)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const g = new Set(y);
          u.push((C) => g.has(C[p]));
        }
      } else if (rt(y)) {
        const g = rt(y);
        u.push((C) => rt(C[p]).includes(g));
      }
    }
  }
  const r = s || u.length ? e.filter(
    (p) => u.every((h) => h(p)) && (!s || o.some((h) => rt(p[h.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((p, h) => {
    for (const { key: y, desc: g } of a) {
      const C = p[y], E = h[y];
      if (C == null && E == null) continue;
      if (C == null || E == null) return C == null ? 1 : -1;
      const O = typeof C == "number" && typeof E == "number" ? C - E : c(C, E);
      if (O) return g ? -O : O;
    }
    return 0;
  });
}
function Nr(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Dr(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function Lr(e, t) {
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
function ln(e, t = {}) {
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
const ma = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ae("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ae("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ae("span", { class: e ? "ck-hidden" : "" }, t)
]);
ma.props = { skeleton: Boolean, label: String };
const Ba = ({ title: e }, { slots: t }) => {
  var l, n;
  return ae("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ae("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Ba.props = ["title"];
const Ln = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (u, r) => ae(
    "button",
    {
      type: "button",
      "aria-label": r || (a === "fa" ? "صفحهٔ " : "Page ") + u.toLocaleString(a),
      disabled: u < 1 || u > t || l && !!r && u === e,
      "aria-current": !r && e === u ? "page" : void 0,
      onClick: () => i("update:modelValue", u)
    },
    r || u.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ae("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (u, r) => s(o + r)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
Ln.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Ln.emits = ["update:modelValue"];
const qr = { class: "ck-search" }, Fr = ["aria-label", "placeholder", "onKeydown"], to = {
  __name: "SearchBox",
  props: /* @__PURE__ */ dt({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = bt(e, "modelValue"), n = A(l.value);
    let a;
    De(l, (u) => {
      clearTimeout(a), n.value = u;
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
    return $l(() => clearTimeout(a)), (u, r) => (d(), f("label", qr, [
      ot(u.$slots, "default"),
      ce(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Kt(xe(i, ["prevent"]), ["enter"]),
          Kt(xe(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Fr), [
        [je, n.value]
      ])
    ]));
  }
}, Br = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], zr = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, qe = {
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
      class: We(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (d(), f("span", zr)) : ot(t.$slots, "icon", { key: 1 }),
      ot(t.$slots, "default")
    ], 10, Br));
  }
}, Hr = ["for"], Kr = { class: "ck-entry" }, Wr = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Jr = ["disabled"], Gr = ["aria-label", "disabled"], Xr = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Yr = ["role", "aria-label"], Zr = { key: 0 }, Qr = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], _r = { "aria-hidden": "true" }, ed = {
  key: 0,
  role: "status"
}, td = {
  key: 0,
  class: "ck-chips"
}, ld = ["disabled", "aria-label", "onClick"], nd = {
  key: 1,
  "aria-live": "polite"
}, pl = {
  __name: "ComboBox",
  props: /* @__PURE__ */ dt({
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
  emits: /* @__PURE__ */ dt(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = bt(e, "modelValue"), a = t, i = Gl(), s = A(), o = A(), u = A(!1), r = A(""), c = A(-1), p = ie(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), h = ie(
      () => l.options.map(
        (R) => typeof R == "string" ? { value: R, label: R } : R
      )
    ), y = ie(
      () => new Map(h.value.map((R) => [R.value, R.label]))
    ), g = ie(
      () => h.value.map((R) => {
        const N = l.grouped ? R.group || "سایر" : "";
        return {
          item: R,
          key: N,
          term: rt(R.label + " " + N + " " + (R.keywords || ""))
        };
      })
    ), C = ie(() => {
      const R = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const N = rt(r.value);
      for (const { item: X, key: B, term: ue } of g.value)
        ue.includes(N) && (R.has(B) || R.set(B, []), R.get(B).push(X));
      let q = 0;
      return Array.from(R, ([X, B]) => ({
        name: X,
        rows: B.map((ue) => ({ ...ue, index: q++ }))
      }));
    }), E = ie(() => C.value.flatMap((R) => R.rows)), O = (R) => p.value.includes(R.value), j = (R) => R.disabled || !O(R) && l.multiple && l.max != null && p.value.length >= l.max, D = ie(() => E.value.filter((R) => !j(R)));
    function T(R) {
      c.value = R, Un(
        () => {
          var N, q;
          return (q = (N = s.value) == null ? void 0 : N.querySelector('[data-active="true"]')) == null ? void 0 : q.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function W() {
      var R;
      T(((R = D.value.find(O) || D.value[0]) == null ? void 0 : R.index) ?? -1);
    }
    De(D, () => {
      u.value && W();
    }), De(r, (R) => a("search", R)), De(
      () => l.disabled,
      (R) => {
        R && _();
      }
    );
    function J() {
      l.disabled || u.value || (u.value = !0, W());
    }
    function _() {
      u.value = !1, r.value = "", c.value = -1;
    }
    function ve(R) {
      n.value = p.value.filter((N) => N !== R), o.value.focus();
    }
    function pe(R) {
      !R || j(R) || (l.multiple ? (O(R) ? ve(R.value) : n.value = [...p.value, R.value], r.value = "") : (n.value = R.value, _()), o.value.focus());
    }
    function we(R) {
      if (R.isComposing) return;
      if (R.key === "Backspace" && l.multiple && !r.value && p.value.length) {
        R.preventDefault(), ve(p.value.at(-1));
        return;
      }
      if (R.key === "Escape" && u.value) {
        R.preventDefault(), R.stopPropagation(), _();
        return;
      }
      if (R.key === "Tab") {
        _();
        return;
      }
      if (R.key === "Enter" || !l.searchable && R.key === " ") {
        R.preventDefault(), u.value ? pe(E.value[c.value]) : J();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(R.key) || l.searchable && ["Home", "End"].includes(R.key) && r.value)
        return;
      R.preventDefault();
      const N = D.value, q = u.value;
      if (J(), !N.length) return;
      const X = N.findIndex((ue) => ue.index === c.value), B = R.key === "Home" ? 0 : R.key === "End" ? N.length - 1 : q ? (X + (R.key === "ArrowDown" ? 1 : -1) + N.length) % N.length : R.key === "ArrowUp" ? N.length - 1 : Math.max(X, 0);
      T(N[B].index);
    }
    function oe(R) {
      var N;
      !s.value.contains(R.target) && !((N = s.value.closest("dialog")) != null && N.contains(R.target)) && _();
    }
    return Nt(() => document.addEventListener("pointerdown", oe)), $l(() => document.removeEventListener("pointerdown", oe)), (R, N) => (d(), f("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: N[5] || (N[5] = (q) => {
        s.value.contains(q.relatedTarget) || _();
      })
    }, [
      v("label", { for: le(i) }, m(e.label), 9, Hr),
      v("div", Kr, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !p.value.some((q) => q != null && q !== ""),
          id: le(i),
          "aria-expanded": u.value,
          "aria-controls": le(i) + "-list",
          "aria-activedescendant": u.value && c.value >= 0 ? le(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: u.value ? r.value : e.multiple ? "" : y.value.get(n.value) ?? n.value ?? "",
          placeholder: u.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: we,
          onClick: J,
          onInput: N[0] || (N[0] = (q) => {
            J(), r.value = q.target.value;
          })
        }, null, 40, Wr),
        e.clearable && p.value.length ? (d(), f("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: N[1] || (N[1] = (q) => {
            n.value = e.multiple ? [] : null, _(), o.value.focus();
          })
        }, " × ", 8, Jr)) : U("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": u.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: N[2] || (N[2] = xe(() => {
          }, ["prevent"])),
          onClick: N[3] || (N[3] = (q) => {
            o.value.focus(), u.value ? _() : J();
          })
        }, " ⌄ ", 40, Gr)
      ]),
      ce(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: le(i) + "-list",
        onMousedown: N[4] || (N[4] = xe(() => {
        }, ["prevent"]))
      }, [
        (d(!0), f(F, null, se(C.value, (q) => (d(), f("div", {
          key: q.name,
          role: q.name ? "group" : void 0,
          "aria-label": q.name || void 0
        }, [
          q.name ? (d(), f("strong", Zr, m(q.name), 1)) : U("", !0),
          (d(!0), f(F, null, se(q.rows, (X) => (d(), f("div", {
            key: X.value,
            role: "option",
            id: le(i) + "-opt" + X.index,
            "aria-selected": O(X),
            "aria-disabled": !!j(X),
            "data-active": c.value === X.index,
            onClick: (B) => pe(X)
          }, [
            ee(m(X.label), 1),
            v("span", _r, m(O(X) ? "✓" : ""), 1)
          ], 8, Qr))), 128))
        ], 8, Yr))), 128)),
        E.value.length ? U("", !0) : (d(), f("p", ed, m(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Xr), [
        [hl, u.value]
      ]),
      e.multiple && p.value.length ? (d(), f("div", td, [
        (d(!0), f(F, null, se(p.value, (q) => (d(), f("span", {
          class: "pill",
          key: q
        }, [
          ee(m(y.value.get(q) ?? q), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(q) ?? q),
            onClick: (X) => ve(q)
          }, " × ", 8, ld)
        ]))), 128))
      ])) : U("", !0),
      e.multiple && e.max != null ? (d(), f("small", nd, m(p.value.length) + " از " + m(e.max) + " انتخاب شده", 1)) : U("", !0)
    ], 544));
  }
}, Bt = 864e5, ad = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), id = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), ul = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function qn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    ad.formatToParts(e * Bt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const ha = (e) => new Date(e * Bt).toISOString().slice(0, 10), nn = (e) => Date.parse(e + "T00:00:00Z") / Bt;
function Qn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Bt;
}
function sd(e) {
  const { year: t, month: l, date: n } = qn(e);
  return ul(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function Fn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Bt;
  return l - qn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ei = Fn(1200), Oi = Fn(1600) - 1, _n = (e) => (e % 7 + 12) % 7;
function lo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function od(e) {
  const t = lo(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = Fn(l, n) + a - 1;
  return qn(i).month === n ? i : null;
}
const ud = { months: id, parts: qn, start: Fn, display: sd, parse: od }, no = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Bt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Bt;
  },
  display(e) {
    return ul(ha(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = lo(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Bt;
    return no.parts(i).month === n ? i : null;
  }
}, rd = { class: "ck-field" }, dd = ["for"], cd = { class: "ck-date" }, fd = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], vd = ["aria-label", "disabled"], md = ["id"], hd = ["aria-label"], pd = { class: "between" }, gd = { class: "ck-month" }, bd = ["disabled"], yd = ["value"], kd = ["value", "disabled"], wd = ["value"], Cd = ["value"], Sd = ["disabled"], $d = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], xd = { class: "ck-actions" }, Vd = ["disabled"], wn = {
  __name: "DatePicker",
  props: /* @__PURE__ */ dt({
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
    const t = e, l = ie(
      () => t.calendar === "gregory" ? no : ud
    ), n = (k) => l.value.parts(k), a = (k, $) => l.value.start(k, $), i = (k) => l.value.display(k), s = (k) => l.value.parse(k), o = ie(() => l.value.months), u = bt(e, "modelValue"), r = Gl(), c = A(), p = A(), h = A(""), y = A(""), g = A(Qn()), C = A(Qn()), E = ie(
      () => t.min ? Math.max(Ei, nn(t.min)) : Ei
    ), O = ie(
      () => t.max ? Math.min(Oi, nn(t.max)) : Oi
    ), j = ie(() => u.value ? nn(u.value) : null), D = ie(() => n(g.value)), T = ie(() => a(D.value.year, D.value.month)), W = ie(
      () => D.value.month === 12 ? a(D.value.year + 1) : a(D.value.year, D.value.month + 1)
    ), J = ie(
      () => Array.from(
        { length: Math.max(0, n(O.value).year - n(E.value).year + 1) },
        (k, $) => n(E.value).year + $
      )
    );
    function _(k) {
      return k >= E.value && k <= O.value;
    }
    function ve(k = "") {
      var $;
      y.value = k, ($ = p.value) == null || $.setCustomValidity(k);
    }
    function pe(k) {
      ve(
        k == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : _(k) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    De(
      [u, p, l],
      ([k]) => {
        const $ = k ? nn(k) : null;
        h.value = $ === null ? "" : Number.isFinite($) ? i($) : k, k ? pe($) : ve();
      },
      { immediate: !0 }
    ), De([E, O], () => pe(s(h.value)));
    function we() {
      const k = s(h.value);
      pe(k), y.value || (u.value = k === null ? "" : ha(k), k !== null && (h.value = i(k)));
    }
    function oe(k) {
      _(k) && (u.value = ha(k), h.value = i(k), ve(), c.value.close());
    }
    function R() {
      h.value = "", u.value = "", ve(), c.value.close(), p.value.focus();
    }
    function N(k, $ = !0) {
      g.value = Math.max(E.value, Math.min(O.value, k)), $ && Un(() => {
        var x;
        return (x = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : x.focus();
      });
    }
    function q() {
      C.value = Qn(), c.value.showModal(), N(Number.isFinite(j.value) ? j.value : C.value);
    }
    function X(k, $, x = !1) {
      const ne = $ === 12 ? a(k + 1) : a(k, $ + 1);
      N(Math.min(a(k, $) + D.value.date - 1, ne - 1), x);
    }
    function B(k, $ = !1) {
      const { year: x, month: ne } = n(k > 0 ? W.value : T.value - 1);
      X(x, ne, $);
    }
    function ue(k) {
      const $ = g.value, x = getComputedStyle(c.value).direction === "rtl", ne = {
        ArrowLeft: x ? 1 : -1,
        ArrowRight: x ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -_n($),
        End: 6 - _n($)
      }[k.key];
      if (ne !== void 0) N($ + ne);
      else if (["PageUp", "PageDown"].includes(k.key)) {
        const ye = k.key === "PageUp" ? -1 : 1;
        k.shiftKey ? X(D.value.year + ye, D.value.month, !0) : B(ye, !0);
      } else return;
      k.preventDefault();
    }
    return (k, $) => (d(), f("div", rd, [
      v("label", { for: le(r) }, m(e.label), 9, dd),
      v("div", cd, [
        ce(v("input", {
          ref_key: "input",
          ref: p,
          id: le(r),
          "onUpdate:modelValue": $[0] || ($[0] = (x) => h.value = x),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": le(r) + "hint",
          onInput: $[1] || ($[1] = (x) => ve()),
          onInvalid: $[2] || ($[2] = (x) => pe(s(h.value))),
          onBlur: we,
          onKeydown: [
            Kt(xe(we, ["prevent"]), ["enter"]),
            Kt(xe(q, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, fd), [
          [je, h.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || E.value > O.value,
          onClick: q
        }, [...$[10] || ($[10] = [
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
        id: le(r) + "hint",
        "aria-live": "polite",
        class: We({ "ck-error": y.value })
      }, m(y.value || "سال / ماه / روز"), 11, md),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: $[9] || ($[9] = xe((x) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", pd, [
            v("strong", null, m(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: $[3] || ($[3] = (x) => c.value.close())
            }, " × ")
          ]),
          v("div", gd, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: T.value <= E.value,
              onClick: $[4] || ($[4] = (x) => B(-1))
            }, " ‹ ", 8, bd),
            v("select", {
              "aria-label": "ماه",
              value: D.value.month,
              onChange: $[5] || ($[5] = (x) => X(D.value.year, +x.target.value))
            }, [
              (d(!0), f(F, null, se(o.value, (x, ne) => (d(), f("option", {
                key: x,
                value: ne + 1,
                disabled: ne + 1 < (D.value.year === n(E.value).year ? n(E.value).month : 1) || ne + 1 > (D.value.year === n(O.value).year ? n(O.value).month : 12)
              }, m(x), 9, kd))), 128))
            ], 40, yd),
            v("select", {
              "aria-label": "سال",
              value: D.value.year,
              onChange: $[6] || ($[6] = (x) => X(+x.target.value, D.value.month))
            }, [
              (d(!0), f(F, null, se(J.value, (x) => (d(), f("option", {
                key: x,
                value: x
              }, m(le(ul)(x)), 9, Cd))), 128))
            ], 40, wd),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: W.value > O.value,
              onClick: $[7] || ($[7] = (x) => B(1))
            }, " › ", 8, Sd)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: ue
          }, [
            (d(), f(F, null, se(["ش", "ی", "د", "س", "چ", "پ", "ج"], (x) => v("small", { key: x }, m(x), 1)), 64)),
            (d(!0), f(F, null, se(le(_n)(T.value), (x) => (d(), f("span", {
              key: "pad" + x
            }))), 128)),
            (d(!0), f(F, null, se(W.value - T.value, (x) => (d(), f("button", {
              type: "button",
              key: x,
              "aria-label": le(ul)(x) + " " + o.value[D.value.month - 1] + " " + le(ul)(D.value.year),
              tabindex: T.value + x - 1 === g.value ? 0 : -1,
              disabled: !_(T.value + x - 1),
              "aria-current": T.value + x - 1 === C.value ? "date" : void 0,
              "aria-pressed": T.value + x - 1 === j.value,
              onClick: (ne) => oe(T.value + x - 1)
            }, m(le(ul)(x)), 9, $d))), 128))
          ], 32),
          v("div", xd, [
            v("button", {
              type: "button",
              disabled: !_(C.value),
              onClick: $[8] || ($[8] = (x) => oe(C.value))
            }, " امروز", 8, Vd),
            e.required ? U("", !0) : (d(), f("button", {
              key: 0,
              type: "button",
              onClick: R
            }, " پاک کردن "))
          ])
        ])
      ], 8, hd)
    ]));
  }
}, Pd = { class: "ck-field" }, Td = ["for"], Ed = ["aria-required", "id", "aria-describedby", "aria-invalid"], Od = ["value"], Id = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ad = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ud = ["id"], Md = { key: 0 }, Le = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ dt({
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
    const t = bt(e, "modelValue"), l = Gl();
    return (n, a) => (d(), f("div", Pd, [
      v("label", { for: le(l) }, m(e.label), 9, Td),
      e.options ? ce((d(), f("select", Ft({ key: 0 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: le(l),
        "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
        "aria-describedby": le(l) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (d(!0), f(F, null, se(e.options, (i) => (d(), f("option", {
          key: i,
          value: i
        }, m(i), 9, Od))), 128))
      ], 16, Ed)), [
        [Ke, t.value]
      ]) : e.multiline ? ce((d(), f("textarea", Ft({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: le(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": le(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Id)), [
        [je, t.value]
      ]) : ce((d(), f("input", Ft({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: le(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": le(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Ad)), [
        [eo, t.value]
      ]),
      v("small", {
        id: le(l) + "-hint",
        class: We({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        ee(m(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (d(), f("span", Md, m(String(t.value ?? "").length) + " از " + m(n.$attrs.maxlength) + " نویسه", 1)) : U("", !0)
      ], 10, Ud)
    ]));
  }
}), Rd = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, jd = { key: 1 }, Nd = { class: "row" }, Dd = {
  __name: "TableFilters",
  props: /* @__PURE__ */ dt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ dt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = bt(e, "modelValue"), a = t, i = A({});
    De(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((u) => [
          u.key,
          JSON.parse(
            JSON.stringify(
              l.filters[u.key] ?? (u.options ? [] : ["number", "date"].includes(u.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [u, r] of Object.entries(i.value))
        r != null && (typeof r == "object" ? Object.values(r).some((c) => c != null && c !== "") : String(r).trim()) && (o[u] = r);
      a("apply", o), n.value = !1;
    }
    return (o, u) => n.value ? (d(), f("div", Rd, [
      n.value ? (d(), f("form", {
        key: 0,
        class: "dt-form",
        onSubmit: xe(s, ["prevent"])
      }, [
        (d(!0), f(F, null, se(e.columns, (r) => (d(), f(F, {
          key: r.key
        }, [
          r.options ? (d(), me(pl, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (d(), f("fieldset", jd, [
            v("legend", null, m(r.label), 1),
            r.type === "date" ? (d(), f(F, { key: 0 }, [
              G(wn, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              G(wn, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (d(), f(F, { key: 1 }, [
              G(Le, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              G(Le, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (d(), me(Le, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Nd, [
          G(qe, { type: "submit" }, {
            default: fe(() => [...u[1] || (u[1] = [
              ee("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          G(qe, {
            variant: "ghost",
            onClick: u[0] || (u[0] = (r) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: fe(() => [...u[2] || (u[2] = [
              ee("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : U("", !0)
    ])) : U("", !0);
  }
}, Ld = ["data-view", "data-density"], qd = { class: "dt-head" }, Fd = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Bd = ["title", "aria-label", "aria-pressed", "onClick"], zd = {
  key: 0,
  class: "dt-tools dt-primary"
}, Hd = { key: 0 }, Kd = ["aria-expanded"], Wd = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Jd = { class: "dt-form" }, Gd = { key: 0 }, Xd = { key: 1 }, Yd = ["checked", "disabled", "onChange"], Zd = ["aria-pressed", "aria-label", "onClick"], Qd = ["disabled", "aria-label", "onClick"], _d = ["disabled", "aria-label", "onClick"], ec = { key: 2 }, tc = {
  key: 3,
  class: "dt-tools"
}, lc = ["onClick"], nc = {
  key: 4,
  class: "dt-tools dt-selection"
}, ac = {
  key: 5,
  class: "dt-cardtools"
}, ic = { key: 0 }, sc = ["disabled", "checked", "indeterminate"], oc = ["value"], uc = ["onClick"], rc = {
  key: 6,
  class: "dt-records"
}, dc = { class: "dt-record-top" }, cc = ["type", "name", "aria-label", "checked", "onChange"], fc = { class: "dt-record-title" }, vc = ["aria-expanded", "onClick"], mc = {
  key: 1,
  class: "dt-description"
}, hc = ["aria-label", "aria-busy"], pc = ["aria-label"], gc = {
  key: 0,
  style: { width: "48px" }
}, bc = {
  key: 1,
  style: { width: "48px" }
}, yc = {
  key: 0,
  scope: "col"
}, kc = ["disabled", "checked", "indeterminate"], wc = {
  key: 1,
  class: "ck-hidden"
}, Cc = {
  key: 1,
  scope: "col"
}, Sc = ["aria-sort"], $c = ["onClick", "title"], xc = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Vc = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Pc = { key: 0 }, Tc = { key: 0 }, Ec = ["type", "name", "aria-label", "checked", "onChange"], Oc = { key: 1 }, Ic = ["aria-label", "aria-expanded", "onClick"], Ac = {
  key: 2,
  class: "dt-actions"
}, Uc = { key: 0 }, Mc = ["colspan"], Rc = {
  key: 8,
  class: "dt-message"
}, jc = {
  key: 9,
  class: "dt-message"
}, Nc = {
  key: 10,
  class: "dt-message"
}, Dc = {
  key: 11,
  class: "dt-foot"
}, Lc = {
  key: 0,
  class: "page-size"
}, qc = ["value"], Fc = { "aria-live": "polite" }, Yl = {
  __name: "DataTable",
  props: /* @__PURE__ */ dt({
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
  emits: /* @__PURE__ */ dt(["retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = bt(e, "selected"), i = ie(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = A(!1), o = Gl(), u = A(1), r = A(l.sizes[0]), c = A(""), p = A({}), h = A([]), y = A(/* @__PURE__ */ new Set()), g = A(!1), C = A(!1), E = El({ rows: [], total: 0 }), O = A(!1), j = A(!1), D = A(0), T = ie(() => l.loading || O.value), W = ie(
      () => l.error || (j.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), J = (Y) => Y.toLocaleString(l.locale), _ = (Y) => Y[l.rowKey], ve = ie(
      () => l.columns.filter((Y) => Y.filterable !== !1)
    ), pe = ie((Y) => {
      const L = {
        locale: l.locale,
        search: i.value.search ? c.value : "",
        sort: i.value.sort ? h.value : [],
        filters: i.value.filters ? { ...p.value } : {}
      };
      return Y && Y.search === L.search && Y.locale === L.locale && JSON.stringify(Y.sort) === JSON.stringify(L.sort) && JSON.stringify(Y.filters) === JSON.stringify(L.filters) ? Y : L;
    }), we = ie(() => i.value.pagination ? r.value : 0);
    De(
      [pe, we],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), De(
      () => l.sizes,
      (Y) => {
        Y.includes(r.value) || (r.value = Y[0]);
      }
    ), De(
      () => i.value.selection,
      () => a.value = []
    ), De(
      () => i.value.multiSort,
      (Y) => {
        Y || (h.value = h.value.slice(0, 1));
      }
    );
    const oe = ie(
      () => l.loadPage ? E.value.rows : jr(l.rows, l.columns, pe.value)
    ), R = ie(
      () => l.loadPage ? E.value.total : oe.value.length
    ), N = ie(
      () => we.value ? Math.max(1, Math.ceil(R.value / we.value)) : 1
    );
    De([u], () => y.value.clear()), De(N, (Y) => {
      u.value > Y && (u.value = Y);
    });
    const q = ie(
      () => l.loadPage ? oe.value : Nr(oe.value, u.value, we.value)
    );
    De(q, (Y) => n("visible", Y), { immediate: !0 }), De(
      [() => l.loadPage, pe, u, we, D],
      async ([Y, L, P, de], ze, xt) => {
        if (O.value = !1, j.value = !1, !Y) return;
        const Me = new AbortController();
        xt(() => Me.abort()), O.value = !0;
        try {
          const He = await Y(
            {
              ...L,
              sort: JSON.parse(JSON.stringify(L.sort)),
              filters: JSON.parse(JSON.stringify(L.filters)),
              page: P,
              size: de
            },
            Me.signal
          );
          if (Me.signal.aborted) return;
          if (!Array.isArray(He.rows) || !Number.isSafeInteger(He.total) || He.total < 0)
            throw Error("Invalid page");
          E.value = He, n("loaded", He.total);
        } catch (He) {
          Me.signal.aborted || (j.value = !0, n("load-error", He));
        } finally {
          Me.signal.aborted || (O.value = !1);
        }
      },
      { immediate: !0 }
    );
    function X() {
      D.value++, n("retry");
    }
    const B = ie(() => new Set(a.value)), ue = ie(
      () => q.value.filter((Y) => B.value.has(_(Y))).length
    );
    function k(Y) {
      const L = new Set(a.value);
      for (const P of q.value)
        Y ? L.add(_(P)) : L.delete(_(P));
      a.value = [...L];
    }
    function $(Y, L) {
      const P = _(Y);
      a.value = i.value.selection === "single" ? [P] : L ? [...a.value, P] : a.value.filter((de) => de !== P);
    }
    function x(Y) {
      y.value.has(Y) ? y.value.delete(Y) : y.value.add(Y);
    }
    const ne = ie(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), ye = A(!0);
    function Ne() {
      try {
        return ne.value ? JSON.parse(localStorage.getItem(ne.value)) : null;
      } catch {
        return ye.value = !1, null;
      }
    }
    const Oe = Ne();
    l.sizes.includes(Oe == null ? void 0 : Oe.size) && (r.value = Oe.size);
    const Se = A(ln(l.columns, Oe));
    De(ne, () => {
      ye.value = !0;
      const Y = Ne();
      Se.value = ln(l.columns, Y), r.value = l.sizes.includes(Y == null ? void 0 : Y.size) ? Y.size : l.sizes[0];
    }), De(
      () => l.columns,
      (Y) => Se.value = ln(Y, Se.value)
    );
    const at = A(!1);
    De(
      [Se, r, at],
      ([Y, L, P]) => {
        if (ne.value && !P)
          try {
            localStorage.setItem(ne.value, JSON.stringify({ ...Y, size: L })), ye.value = !0;
          } catch {
            ye.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ae = ie(
      () => ["density", "hide", "reorder", "pin"].some((Y) => i.value[Y])
    ), Be = ie(() => new Map(l.columns.map((Y) => [Y.key, Y]))), it = ie(() => i.value.pin ? Se.value.pin : null), Ue = ie(() => (i.value.reorder ? Se.value.order : [...Be.value.keys()]).filter((L) => !i.value.hide || !Se.value.hidden.includes(L)).map((L) => Be.value.get(L)).sort((L, P) => +(P.key === it.value) - +(L.key === it.value))), al = ie(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function w(Y, L) {
      const P = Se.value.order;
      P.splice(Y + L, 0, ...P.splice(Y, 1));
    }
    function S(Y) {
      return i.value.resize ? Se.value.widths[Y.key] : Y.width || 150;
    }
    function b(Y, L) {
      Se.value.widths[Y.key] = Math.max(100, Math.min(600, L));
    }
    function V(Y) {
      return getComputedStyle(Y).direction === "rtl";
    }
    function I(Y, L) {
      const P = Y.currentTarget, de = V(P) ? -1 : 1, ze = S(L), xt = Y.clientX;
      P.setPointerCapture(Y.pointerId), at.value = !0, P.onpointermove = (Me) => b(L, ze + de * (Me.clientX - xt)), P.onlostpointercapture = () => {
        P.onpointermove = null, at.value = !1;
      };
    }
    function M(Y) {
      return pe.value.sort.find((L) => L.key === Y.key);
    }
    function K(Y, L) {
      h.value = Dr(
        h.value,
        Y.key,
        i.value.multiSort && (L.shiftKey || s.value)
      );
    }
    function te() {
      const Y = Lr(
        l.loadPage ? q.value : oe.value,
        Ue.value.filter((P) => P.exportable !== !1)
      ), L = document.createElement("a");
      L.href = URL.createObjectURL(
        new Blob([Y], { type: "text/csv;charset=utf-8" })
      ), L.download = l.title + ".csv", L.click(), setTimeout(() => URL.revokeObjectURL(L.href), 1e3);
    }
    const Q = A(), z = A(!1), H = A(""), Z = A(!1), re = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, he = ie(
      () => l.views.includes(H.value) ? H.value : z.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Ce;
    Nt(() => {
      l.views.length > 1 && (Ce = new ResizeObserver(
        ([Y]) => z.value = Y.contentRect.width < 580
      ), Ce.observe(Q.value));
    }), $l(() => Ce == null ? void 0 : Ce.disconnect());
    const Ee = ie(() => l.imageKey && i.value.images !== !1), $e = A("");
    return (Y, L) => (d(), f("section", {
      ref_key: "host",
      ref: Q,
      class: We(["dt", { "dt-more": Z.value }]),
      "data-view": he.value,
      "data-density": i.value.density ? Se.value.density : "normal"
    }, [
      v("div", qd, [
        v("h2", null, [
          ee(m(e.title) + " ", 1),
          v("small", null, m(J(R.value)), 1)
        ]),
        e.views.length > 1 ? (d(), f("div", Fd, [
          (d(!0), f(F, null, se(e.views, (P) => (d(), f("button", {
            type: "button",
            key: P,
            title: re[P][0],
            "aria-label": re[P][0],
            "aria-pressed": he.value === P,
            onClick: (de) => H.value = P
          }, [
            G(Ye, {
              name: re[P][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, m(re[P][0]), 1)
          ], 8, Bd))), 128))
        ])) : U("", !0),
        ot(Y.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || Ae.value || i.value.csv || i.value.multiSort && i.value.sort ? (d(), f("div", zd, [
        i.value.search ? (d(), me(to, {
          key: 0,
          delay: e.delay,
          modelValue: c.value,
          "onUpdate:modelValue": L[0] || (L[0] = (P) => c.value = P),
          label: "جست‌وجو در " + e.title
        }, {
          default: fe(() => [
            G(Ye, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : U("", !0),
        i.value.filters ? (d(), me(qe, {
          key: 1,
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: L[1] || (L[1] = (P) => {
            C.value = !C.value, g.value = !1, Z.value = !1;
          })
        }, {
          default: fe(() => [
            G(Ye, {
              name: "funnel",
              size: 16
            }),
            L[19] || (L[19] = ee("فیلتر ", -1)),
            Object.keys(p.value).length ? (d(), f("span", Hd, m(J(Object.keys(p.value).length)), 1)) : U("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : U("", !0),
        Ae.value || i.value.csv || i.value.sort && i.value.multiSort ? (d(), f("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Z.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: L[2] || (L[2] = (P) => {
            Z.value = !Z.value, g.value = !1, C.value = !1;
          })
        }, [
          G(Ye, { name: "ellipsis" })
        ], 8, Kd)) : U("", !0),
        i.value.sort && i.value.multiSort ? ce((d(), me(qe, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: L[3] || (L[3] = (P) => s.value = !s.value)
        }, {
          default: fe(() => [
            G(Ye, {
              name: "list-filter",
              size: 16
            }),
            L[20] || (L[20] = ee("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [hl, Z.value]
        ]) : U("", !0),
        Ae.value ? ce((d(), me(qe, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": g.value,
          onClick: L[4] || (L[4] = (P) => {
            g.value = !g.value, C.value = !1;
          })
        }, {
          default: fe(() => [
            G(Ye, {
              name: "sliders-horizontal",
              size: 16
            }),
            L[21] || (L[21] = ee("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [hl, Z.value]
        ]) : U("", !0),
        i.value.csv ? ce((d(), me(qe, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: T.value || !!W.value || !q.value.length,
          onClick: te
        }, {
          default: fe(() => [
            G(Ye, {
              name: "download",
              size: 16
            }),
            ee(m(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [hl, Z.value]
        ]) : U("", !0)
      ])) : U("", !0),
      i.value.filters ? (d(), me(Dd, {
        key: 1,
        modelValue: C.value,
        "onUpdate:modelValue": L[5] || (L[5] = (P) => C.value = P),
        columns: ve.value,
        filters: p.value,
        onApply: L[6] || (L[6] = (P) => p.value = P)
      }, null, 8, ["modelValue", "columns", "filters"])) : U("", !0),
      g.value ? (d(), f("div", Wd, [
        v("div", Jd, [
          i.value.density ? (d(), f("label", Gd, [
            L[23] || (L[23] = ee("تراکم ردیف‌ها ", -1)),
            ce(v("select", {
              "onUpdate:modelValue": L[7] || (L[7] = (P) => Se.value.density = P)
            }, [...L[22] || (L[22] = [
              v("option", { value: "compact" }, "فشرده", -1),
              v("option", { value: "normal" }, "معمولی", -1),
              v("option", { value: "comfortable" }, "باز", -1)
            ])], 512), [
              [Ke, Se.value.density]
            ])
          ])) : U("", !0),
          i.value.pin ? (d(), f("p", Xd, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : U("", !0),
          (d(!0), f(F, null, se(Se.value.order, (P, de) => {
            var ze, xt;
            return d(), f("div", {
              class: "dt-config",
              key: P
            }, [
              v("label", null, [
                i.value.hide ? (d(), f("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Se.value.hidden.includes(P),
                  disabled: Ue.value.length === 1 && Ue.value[0].key === P,
                  onChange: (Me) => Se.value.hidden = Me.target.checked ? Se.value.hidden.filter((He) => He !== P) : [...Se.value.hidden, P]
                }, null, 40, Yd)) : U("", !0),
                ee(m((ze = Be.value.get(P)) == null ? void 0 : ze.label), 1)
              ]),
              i.value.pin ? (d(), f("button", {
                key: 0,
                type: "button",
                "aria-pressed": Se.value.pin === P,
                "aria-label": "ثابت کردن " + ((xt = Be.value.get(P)) == null ? void 0 : xt.label),
                onClick: (Me) => Se.value.pin = Se.value.pin === P ? null : P
              }, m(Se.value.pin === P ? "آزاد" : "ثابت"), 9, Zd)) : U("", !0),
              i.value.reorder ? (d(), f(F, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: de === 0,
                  "aria-label": "بالا " + P,
                  onClick: (Me) => w(de, -1)
                }, " ↑", 8, Qd),
                v("button", {
                  type: "button",
                  disabled: de === Se.value.order.length - 1,
                  "aria-label": "پایین " + P,
                  onClick: (Me) => w(de, 1)
                }, " ↓ ", 8, _d)
              ], 64)) : U("", !0)
            ]);
          }), 128)),
          ye.value ? U("", !0) : (d(), f("p", ec, "ذخیرهٔ محلی در دسترس نیست.")),
          G(qe, {
            variant: "outline",
            onClick: L[8] || (L[8] = (P) => {
              Se.value = le(ln)(l.columns), r.value = e.sizes[0];
            })
          }, {
            default: fe(() => [...L[24] || (L[24] = [
              ee("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          G(qe, {
            onClick: L[9] || (L[9] = (P) => g.value = !1)
          }, {
            default: fe(() => [...L[25] || (L[25] = [
              ee("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : U("", !0),
      Object.keys(pe.value.filters).length ? (d(), f("div", tc, [
        (d(!0), f(F, null, se(Object.keys(pe.value.filters), (P) => {
          var de;
          return d(), f("button", {
            type: "button",
            class: "pill",
            key: P,
            onClick: (ze) => delete p.value[P]
          }, m((de = Be.value.get(P)) == null ? void 0 : de.label) + " × ", 9, lc);
        }), 128))
      ])) : U("", !0),
      a.value.length && i.value.selection ? (d(), f("div", nc, [
        v("strong", null, m(J(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !T.value && !W.value ? ot(Y.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : U("", !0),
        v("button", {
          type: "button",
          onClick: L[10] || (L[10] = (P) => a.value = [])
        }, "لغو انتخاب")
      ])) : U("", !0),
      he.value !== "table" ? (d(), f("div", ac, [
        i.value.selection === "multiple" ? (d(), f("label", ic, [
          v("input", {
            type: "checkbox",
            disabled: T.value || !!W.value || !q.value.length,
            checked: !!q.value.length && ue.value === q.value.length,
            indeterminate: ue.value > 0 && ue.value < q.value.length,
            onChange: L[11] || (L[11] = (P) => k(P.target.checked))
          }, null, 40, sc),
          L[26] || (L[26] = ee(" انتخاب صفحه", -1))
        ])) : U("", !0),
        i.value.sort ? ce((d(), f("select", {
          key: 1,
          "aria-label": "مرتب‌سازی",
          "onUpdate:modelValue": L[12] || (L[12] = (P) => $e.value = P),
          onChange: L[13] || (L[13] = (P) => {
            $e.value ? K(Be.value.get($e.value), P) : h.value = [], $e.value = "";
          })
        }, [
          L[27] || (L[27] = v("option", {
            disabled: "",
            value: ""
          }, "مرتب‌سازی", -1)),
          (d(!0), f(F, null, se(Ue.value.filter((P) => P.sortable !== !1), (P) => (d(), f("option", {
            key: P.key,
            value: P.key
          }, m(P.label) + " " + m(M(P) ? M(P).desc ? "↓" : "↑" : ""), 9, oc))), 128))
        ], 544)), [
          [Ke, $e.value]
        ]) : U("", !0),
        (d(!0), f(F, null, se(pe.value.sort, (P) => (d(), f("button", {
          key: P.key,
          type: "button",
          class: "pill",
          onClick: (de) => K(Be.value.get(P.key), de)
        }, m(Be.value.get(P.key).label) + " " + m(P.desc ? "↓" : "↑"), 9, uc))), 128)),
        pe.value.sort.length ? (d(), f("button", {
          key: 2,
          type: "button",
          onClick: L[14] || (L[14] = (P) => h.value = [])
        }, " پاک کردن ترتیب ")) : U("", !0)
      ])) : U("", !0),
      he.value !== "table" && !T.value && !W.value && q.value.length ? (d(), f("div", rc, [
        (d(!0), f(F, null, se(q.value, (P) => (d(), f("article", {
          key: _(P),
          class: We({ "dt-chosen": B.value.has(_(P)) })
        }, [
          v("div", dc, [
            i.value.selection ? (d(), f("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: le(o),
              "aria-label": "انتخاب " + _(P),
              checked: B.value.has(_(P)),
              onChange: (de) => $(P, de.target.checked)
            }, null, 40, cc)) : U("", !0),
            Ee.value ? (d(), me(Ti, {
              key: 1,
              src: P[e.imageKey],
              alt: P[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : U("", !0),
            v("div", fc, [
              ot(Y.$slots, "heading", { row: P }, () => [
                v("bdi", null, m(P[Ue.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? ot(Y.$slots, "actions", {
              key: 2,
              row: P
            }) : U("", !0)
          ]),
          v("dl", null, [
            (d(!0), f(F, null, se(Ue.value.slice(1), (de) => (d(), f("div", {
              key: de.key
            }, [
              v("dt", null, m(de.label), 1),
              v("dd", null, [
                ot(Y.$slots, "cell-" + de.key, {
                  row: P,
                  value: P[de.key]
                }, () => [
                  v("bdi", null, m(de.format ? de.format(P[de.key]) : P[de.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (d(), f("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(_(P)),
            onClick: (de) => x(_(P))
          }, [
            ee(m(y.value.has(_(P)) ? "بستن جزئیات" : "جزئیات"), 1),
            G(Ye, {
              name: "chevron-down",
              size: 15
            })
          ], 8, vc)) : U("", !0),
          i.value.details && y.value.has(_(P)) ? (d(), f("div", mc, [
            ot(Y.$slots, "details", { row: P })
          ])) : U("", !0)
        ], 2))), 128))
      ])) : U("", !0),
      he.value === "table" ? (d(), f("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": T.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: We({ "dt-sticky": i.value.sticky }),
          style: qt({
            width: Ue.value.reduce((P, de) => P + S(de), al.value * 48 + (i.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            i.value.selection ? (d(), f("col", gc)) : U("", !0),
            i.value.details ? (d(), f("col", bc)) : U("", !0),
            (d(!0), f(F, null, se(Ue.value, (P) => (d(), f("col", {
              key: P.key,
              style: qt({ width: S(P) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (d(), f("col", {
              key: 2,
              style: qt({ width: e.actionWidth + "px" })
            }, null, 4)) : U("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              i.value.selection ? (d(), f("th", yc, [
                i.value.selection === "multiple" ? (d(), f("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: T.value || !!W.value || !q.value.length,
                  checked: !!q.value.length && ue.value === q.value.length,
                  indeterminate: ue.value > 0 && ue.value < q.value.length,
                  onChange: L[15] || (L[15] = (P) => k(P.target.checked))
                }, null, 40, kc)) : (d(), f("span", wc, "انتخاب"))
              ])) : U("", !0),
              i.value.details ? (d(), f("th", Cc, [...L[28] || (L[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : U("", !0),
              (d(!0), f(F, null, se(Ue.value, (P) => {
                var de;
                return d(), f("th", {
                  key: P.key,
                  scope: "col",
                  class: We({ "dt-pin": it.value === P.key }),
                  "aria-sort": M(P) && ((de = pe.value.sort[0]) == null ? void 0 : de.key) === P.key ? M(P).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && P.sortable !== !1 ? (d(), f("button", {
                    key: 0,
                    type: "button",
                    onClick: (ze) => K(P, ze),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : P.label
                  }, [
                    ee(m(P.label) + " ", 1),
                    v("span", null, m(M(P) ? M(P).desc ? "↓" : "↑" : "↕") + m(M(P) && h.value.length > 1 ? J(h.value.indexOf(M(P)) + 1) : ""), 1)
                  ], 8, $c)) : (d(), f(F, { key: 1 }, [
                    ee(m(P.label), 1)
                  ], 64)),
                  i.value.resize && P.resizable !== !1 ? (d(), f("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + P.label,
                    "aria-valuenow": S(P),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: xe((ze) => I(ze, P), ["prevent"]),
                    onKeydown: [
                      Kt(xe((ze) => b(P, S(P) + (V(ze.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Kt(xe((ze) => b(P, S(P) + (V(ze.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, xc)) : U("", !0)
                ], 10, Sc);
              }), 128)),
              i.value.actions ? (d(), f("th", Vc, [...L[29] || (L[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : U("", !0)
            ])
          ]),
          !T.value && !W.value ? (d(), f("tbody", Pc, [
            (d(!0), f(F, null, se(q.value, (P) => (d(), f(F, {
              key: _(P)
            }, [
              v("tr", {
                class: We({ "dt-chosen": B.value.has(_(P)) })
              }, [
                i.value.selection ? (d(), f("td", Tc, [
                  v("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: le(o),
                    "aria-label": "انتخاب " + _(P),
                    checked: B.value.has(_(P)),
                    onChange: (de) => $(P, de.target.checked)
                  }, null, 40, Ec)
                ])) : U("", !0),
                i.value.details ? (d(), f("td", Oc, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + _(P),
                    "aria-expanded": y.value.has(_(P)),
                    onClick: (de) => x(_(P))
                  }, [
                    G(Ye, {
                      name: y.value.has(_(P)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Ic)
                ])) : U("", !0),
                (d(!0), f(F, null, se(Ue.value, (de) => (d(), f("td", {
                  key: de.key,
                  class: We({ "dt-pin": it.value === de.key })
                }, [
                  Ee.value && de.key === Ue.value[0].key ? (d(), me(Ti, {
                    key: 0,
                    src: P[e.imageKey],
                    alt: P[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : U("", !0),
                  ot(Y.$slots, "cell-" + de.key, {
                    row: P,
                    value: P[de.key]
                  }, () => [
                    v("bdi", null, m(de.format ? de.format(P[de.key]) : P[de.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (d(), f("td", Ac, [
                  ot(Y.$slots, "actions", { row: P })
                ])) : U("", !0)
              ], 2),
              i.value.details && y.value.has(_(P)) ? (d(), f("tr", Uc, [
                v("td", {
                  colspan: Ue.value.length + al.value
                }, [
                  ot(Y.$slots, "details", { row: P })
                ], 8, Mc)
              ])) : U("", !0)
            ], 64))), 128))
          ])) : U("", !0)
        ], 14, pc)
      ], 8, hc)) : U("", !0),
      T.value ? (d(), f("div", Rc, [
        G(le(ma), { skeleton: "" }),
        G(le(ma))
      ])) : W.value ? (d(), f("div", jc, [
        G(le(ll), { tone: "danger" }, {
          default: fe(() => [
            ee(m(W.value), 1)
          ]),
          _: 1
        }),
        G(qe, {
          size: "sm",
          onClick: X
        }, {
          default: fe(() => [...L[30] || (L[30] = [
            ee("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : q.value.length ? U("", !0) : (d(), f("div", Nc, [
        G(le(Ba), { title: "نتیجه‌ای پیدا نشد" }, {
          default: fe(() => [
            c.value || Object.keys(pe.value.filters).length ? (d(), me(qe, {
              key: 0,
              variant: "soft",
              onClick: L[16] || (L[16] = (P) => {
                p.value = {}, c.value = "";
              })
            }, {
              default: fe(() => [...L[31] || (L[31] = [
                ee("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : U("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (d(), f("div", Dc, [
        i.value.size ? (d(), f("label", Lc, [
          L[32] || (L[32] = ee("ردیف ", -1)),
          ce(v("select", {
            "onUpdate:modelValue": L[17] || (L[17] = (P) => r.value = P),
            "aria-label": "تعداد ردیف"
          }, [
            (d(!0), f(F, null, se(e.sizes, (P) => (d(), f("option", {
              key: P,
              value: P
            }, m(J(P)), 9, qc))), 128))
          ], 512), [
            [Ke, r.value]
          ])
        ])) : U("", !0),
        v("span", Fc, m(J(R.value ? (u.value - 1) * r.value + 1 : 0)) + " تا " + m(J(Math.min(u.value * r.value, R.value))) + " از " + m(J(R.value)), 1),
        N.value > 1 ? (d(), me(le(Ln), {
          key: 1,
          total: N.value,
          modelValue: u.value,
          "onUpdate:modelValue": L[18] || (L[18] = (P) => u.value = P),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : U("", !0)
      ])) : U("", !0)
    ], 10, Ld));
  }
}, Bc = ["id", "data-module-id"], zc = ["data-module-id", "id"], Hc = ["href"], Kc = { key: 0 }, Wc = ["href"], Jc = {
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
    return (n, a) => (d(), me(Yl, {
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
      heading: fe(({ row: i }) => [
        v("strong", {
          id: t ? void 0 : i.id,
          "data-module-id": i.id
        }, m(i.name), 9, Bc)
      ]),
      "cell-name": fe(({ row: i }) => [
        v("strong", {
          "data-module-id": i.id,
          id: t ? void 0 : i.id
        }, m(i.name), 9, zc)
      ]),
      "cell-pages": fe(({ row: i }) => [
        (d(!0), f(F, null, se(i.controls, (s) => (d(), f("a", {
          key: s.href,
          href: s.href
        }, m(s.text), 9, Hc))), 128)),
        i.controls.length ? U("", !0) : (d(), f("span", Kc, "—"))
      ]),
      "cell-docs": fe(({ row: i }) => [
        (d(!0), f(F, null, se(i.references, (s) => (d(), f("a", {
          key: s.href,
          href: s.href
        }, m(s.text), 9, Wc))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
}, Gc = ["title", "aria-label"], tl = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (d(), f("button", {
      type: "button",
      class: We(["row-action", e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      G(Ye, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Gc));
  }
}, Xc = { class: "ck-choice" }, Yc = ["value"], Zc = ["aria-checked", "indeterminate", "role"], gl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ dt({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue");
    return (l, n) => (d(), f("label", Xc, [
      e.kind === "radio" ? ce((d(), f("input", Ft({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Yc)), [
        [Qs, t.value]
      ]) : ce((d(), f("input", Ft({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Zc)), [
        [kl, t.value]
      ]),
      ot(l.$slots, "default")
    ]));
  }
}), Qc = ["aria-labelledby"], _c = { class: "between" }, ef = ["id"], xl = {
  __name: "Overlay",
  props: /* @__PURE__ */ dt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue"), l = A(), n = Gl();
    let a;
    return Ra(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), De(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (d(), f("dialog", {
      ref_key: "el",
      ref: l,
      class: We(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": le(n),
      onClose: s[2] || (s[2] = (o) => {
        var u;
        t.value = !1, (u = le(a)) == null || u.focus();
      }),
      onClick: s[3] || (s[3] = xe((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", _c, [
          v("h2", { id: le(n) }, m(e.title), 9, ef),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = xe((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = xe(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        ot(i.$slots, "default")
      ])
    ], 42, Qc));
  }
}, Cl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = A(!1), i = A(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return De(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), Ra(() => clearTimeout(s)), (u, r) => e.message ? (d(), me(le(ll), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (c) => a.value = !0),
      onMouseleave: r[1] || (r[1] = (c) => a.value = !1),
      onFocusin: r[2] || (r[2] = (c) => i.value = !0),
      onFocusout: r[3] || (r[3] = (c) => i.value = !1),
      onKeydown: Kt(o, ["esc"])
    }, {
      default: fe(() => [
        ee(m(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : U("", !0);
  }
};
async function pa(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function Ii(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const tf = {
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
}, ao = {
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
}, Ai = {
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
}, Qt = (e, t) => t(tf[e] || ao[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), lf = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function nf(e, t, l, n, a, i) {
  var o, u;
  const s = [];
  for (const [r, c] of Object.entries(e.paths))
    if (!(r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && r === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [p, h] of Object.entries(c)) {
        if (!n && p !== "get") continue;
        const y = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((W) => !W.startsWith("{")), g = y[0], C = y.at(-1), E = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[p], O = l(
          lf[r] || (Ai[C] ? (["keys", "Preferences"].includes(C) ? E + " " : "") + Ai[C] : y.length > 1 ? E + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[C] || C) : E) + " " + (ao[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          p.toUpperCase() + " · " + y.join(" / ")
        ), j = ((o = h.requestBody) == null ? void 0 : o.content) || {}, D = ga(e, ((u = j["application/json"]) == null ? void 0 : u.schema) || {}), T = (h.parameters || []).filter(
          (W) => ["path", "query"].includes(W.in)
        );
        s.push({
          title: O,
          method: p,
          path: r,
          resource: g,
          params: T,
          schema: D,
          binary: !!h.requestBody && !j["application/json"],
          key: p + " " + r
        });
      }
  return s;
}
function ga(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Cn(e) {
  return Array.isArray(e) ? e.map(Cn) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Cn(l)])
  ) : e;
}
async function Ct(e, t = "get", l) {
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
function nl(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", u), r.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const u = () => o(!1), r = Dn({ render: () => ae(xl, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": u,
      class: "confirm-action"
    }, () => [ae("p", { dir: "auto" }, e), ae("div", { class: "confirm-buttons" }, [
      ae(qe, { variant: "outline", onClick: u }, () => l ? "انصراف" : "Cancel"),
      ae(qe, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", u), r.mount(a);
  });
}
const af = { class: "contacts" }, sf = { class: "op-actions" }, of = { class: "place-actions" }, uf = { class: "op-fields" }, rf = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = A(""), a = A(null), i = A([]), s = A(!1), o = A(""), u = A(""), r = ie(() => n.value === "Phone"), c = ie(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), p = ie(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), h = ie(() => p.value.map((E) => ({ key: E, label: Qt(E, e.t), width: E === "address" ? 280 : 155, format: (O) => typeof O == "boolean" ? O ? e.t("بله", "Yes") : e.t("خیر", "No") : O })));
    function y(E) {
      n.value = E, a.value = null, o.value = u.value = "";
    }
    async function g(E = {}) {
      var O, j;
      if (o.value = u.value = "", a.value = { ...E, cityId: (O = E.city) == null ? void 0 : O.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await pa("City")).map((D) => {
            var T, W, J;
            return { value: D.id, label: [D.name, (T = D.province) == null ? void 0 : T.name, (J = (W = D.province) == null ? void 0 : W.country) == null ? void 0 : J.name].filter(Boolean).join(" · ") };
          }), (j = E.city) != null && j.id && !i.value.some((D) => D.value === E.city.id) && i.value.push({ value: E.city.id, label: E.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function C(E, O = !1) {
      if (!e.write || s.value || !E || O && !await nl(e.t("حذف شود؟ ", "Delete? ") + (E.number || E.title || E.address))) return;
      const j = { customerId: e.customer.id };
      for (const D of p.value) j[D] = E[D];
      r.value || (j.cityId = E.cityId), s.value = !0;
      try {
        await Ct("/v1/api/" + n.value + (E.id ? "/" + E.id : ""), O ? "delete" : E.id ? "put" : "post", O ? void 0 : Cn(j)), a.value = null, o.value = "", u.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (D) {
        o.value = D.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (E, O) => (d(), f("div", af, [
      v("div", sf, [
        G(qe, {
          disabled: s.value,
          variant: "outline",
          onClick: O[0] || (O[0] = (j) => y("Phone"))
        }, {
          default: fe(() => {
            var j;
            return [
              ee(m(e.t("تلفن‌ها", "Phones")) + " (" + m(((j = e.customer.phones) == null ? void 0 : j.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        G(qe, {
          disabled: s.value,
          variant: "outline",
          onClick: O[1] || (O[1] = (j) => y("Address"))
        }, {
          default: fe(() => {
            var j;
            return [
              ee(m(e.t("نشانی‌ها", "Addresses")) + " (" + m(((j = e.customer.addresses) == null ? void 0 : j.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? U("", !0) : (d(), me(Cl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: O[2] || (O[2] = (j) => o.value = "")
      }, null, 8, ["message"])),
      G(Cl, {
        message: u.value,
        tone: "success",
        duration: 5e3,
        onDismiss: O[3] || (O[3] = (j) => u.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (d(), me(Yl, {
        key: n.value,
        title: c.value,
        columns: h.value,
        rows: (r.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards", "list"],
        locale: e.t("fa", "en")
      }, {
        toolbar: fe(() => [
          e.write ? (d(), me(qe, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: O[4] || (O[4] = (j) => g())
          }, {
            default: fe(() => [
              ee(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : U("", !0)
        ]),
        actions: fe(({ row: j }) => [
          v("div", of, [
            G(tl, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (D) => g(j)
            }, null, 8, ["label", "disabled", "onClick"]),
            G(tl, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (D) => C(j, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : U("", !0),
      a.value ? (d(), me(Ps(r.value ? xl : "div"), Ft({ key: 2 }, r.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": O[18] || (O[18] = (j) => {
          a.value = null, o.value = "";
        })
      }), {
        default: fe(() => [
          v("form", {
            onSubmit: O[17] || (O[17] = xe((j) => C(a.value), ["prevent"]))
          }, [
            o.value ? (d(), me(le(ll), {
              key: 0,
              tone: "danger"
            }, {
              default: fe(() => [
                ee(m(o.value), 1)
              ]),
              _: 1
            })) : U("", !0),
            v("div", uf, [
              r.value ? (d(), f(F, { key: 0 }, [
                G(Le, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": O[5] || (O[5] = (j) => a.value.number = j),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                G(Le, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": O[6] || (O[6] = (j) => a.value.type = j),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                G(gl, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": O[7] || (O[7] = (j) => a.value.isPrimary = j)
                }, {
                  default: fe(() => [
                    ee(m(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (d(), f(F, { key: 1 }, [
                G(Le, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": O[8] || (O[8] = (j) => a.value.title = j),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                G(pl, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": O[9] || (O[9] = (j) => a.value.cityId = j),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                G(Le, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": O[10] || (O[10] = (j) => a.value.address = j),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                G(Le, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": O[11] || (O[11] = (j) => a.value.postalCode = j),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                G(Le, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": O[12] || (O[12] = (j) => a.value.latitude = j),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                G(Le, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": O[13] || (O[13] = (j) => a.value.longitude = j),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                G(gl, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": O[14] || (O[14] = (j) => a.value.isMain = j)
                }, {
                  default: fe(() => [
                    ee(m(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              G(Le, {
                modelValue: a.value.description,
                "onUpdate:modelValue": O[15] || (O[15] = (j) => a.value.description = j),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            G(qe, {
              type: "submit",
              busy: s.value
            }, {
              default: fe(() => [
                ee(m(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            G(qe, {
              variant: "outline",
              disabled: s.value,
              onClick: O[16] || (O[16] = (j) => {
                a.value = null, o.value = "";
              })
            }, {
              default: fe(() => [
                ee(m(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : U("", !0)
    ]));
  }
}, df = ["accept", "disabled"], cf = ["disabled"], ff = ["aria-label", "disabled"], vf = {
  key: 1,
  role: "alert"
}, za = {
  __name: "DropFile",
  props: /* @__PURE__ */ dt({ label: String, accept: String, disabled: Boolean, limit: Number }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = bt(e, "modelValue"), n = A(), a = A(!1), i = A(""), s = document.documentElement.lang === "fa";
    function o(u) {
      if (i.value = "", l.value = null, !(u != null && u.length)) return;
      const r = u[0];
      u.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? r.name.toLowerCase().endsWith(c) : c === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, n.value.value = "";
    }
    return (u, r) => (d(), f("div", {
      class: We(["drop-file", { over: a.value }]),
      onDragover: r[3] || (r[3] = xe((c) => a.value = !e.disabled, ["prevent"])),
      onDragleave: r[4] || (r[4] = (c) => a.value = !1),
      onDrop: r[5] || (r[5] = xe((c) => {
        a.value = !1, e.disabled || o(c.dataTransfer.files);
      }, ["prevent"]))
    }, [
      v("input", {
        hidden: "",
        ref_key: "input",
        ref: n,
        type: "file",
        accept: e.accept,
        disabled: e.disabled,
        onChange: r[0] || (r[0] = (c) => o(c.target.files))
      }, null, 40, df),
      v("button", {
        type: "button",
        class: "drop-target",
        disabled: e.disabled,
        onClick: r[1] || (r[1] = (c) => n.value.click())
      }, [
        G(Ye, {
          name: "upload",
          size: 23
        }),
        v("span", null, [
          v("strong", null, m(l.value ? l.value.name : e.label), 1),
          v("small", null, m(l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
        ])
      ], 8, cf),
      l.value ? (d(), f("button", {
        key: 0,
        type: "button",
        class: "row-action danger",
        "aria-label": s ? "برداشتن فایل" : "Remove file",
        disabled: e.disabled,
        onClick: r[2] || (r[2] = (c) => l.value = null)
      }, [
        G(Ye, { name: "trash" })
      ], 8, ff)) : U("", !0),
      i.value ? (d(), f("small", vf, m(i.value), 1)) : U("", !0)
    ], 34));
  }
}, mf = { class: "operation-date" }, hf = ["aria-label", "value", "disabled", "required"], pf = ["name", "value"], gf = {
  __name: "OperationDate",
  props: /* @__PURE__ */ dt([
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
    const t = e, l = bt(e, "modelValue"), n = A(""), a = A("");
    De(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const u = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = u.slice(0, 10), a.value = u.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (d(), f("div", mf, [
      G(wn, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (u) => i(u, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (d(), f("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (u) => i(n.value, u.target.value))
      }, null, 40, hf)) : U("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, pf)
    ]));
  }
}, bf = {
  key: 0,
  class: "wide"
}, yf = ["checked", "onChange"], kf = ["disabled", "onClick"], wf = ["disabled"], Cf = {
  key: 1,
  class: "wide"
}, Sf = {
  key: 1,
  class: "op-fields"
}, $f = { key: 3 }, xf = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Vf = ["name", "required"], Pf = ["value"], Tf = ["name", "required"], Ef = { value: !0 }, Of = { value: !1 }, If = ["name", "minlength", "maxlength", "required"], Af = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], ea = {
  __name: "OpField",
  props: /* @__PURE__ */ dt(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = bt(e, "modelValue"), n = ie(() => ga(t.doc, t.schema) || {}), a = ie(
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
        ((o = ga(t.doc, n.value.items)) == null ? void 0 : o.type) === "object" ? {} : ""
      ];
    }
    return (o, u) => {
      var c, p;
      const r = xs("OpField", !0);
      return n.value.type === "array" ? (d(), f("fieldset", bf, [
        v("legend", null, m(le(Qt)(e.field, e.t)), 1),
        (c = n.value.items) != null && c.enum ? (d(!0), f(F, { key: 0 }, se(n.value.items.enum, (h) => {
          var y;
          return d(), f("label", {
            key: h,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (y = l.value) == null ? void 0 : y.includes(h),
              onChange: (g) => l.value = g.target.checked ? [...l.value || [], h] : l.value.filter((C) => C !== h)
            }, null, 40, yf),
            ee(m(h), 1)
          ]);
        }), 128)) : (d(), f(F, { key: 1 }, [
          (d(!0), f(F, null, se(l.value, (h, y) => (d(), f("fieldset", {
            class: "nested-row",
            key: y
          }, [
            v("legend", null, m(e.t("ردیف", "Row")) + " " + m((y + 1).toLocaleString(e.t("fa", "en"))), 1),
            G(r, {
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
            }, m(e.t("حذف ردیف", "Remove row")), 9, kf)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((p = l.value) == null ? void 0 : p.length) >= n.value.maxItems,
            onClick: s
          }, m(e.t("افزودن ردیف", "Add row")), 9, wf)
        ], 64))
      ])) : n.value.properties ? (d(), f("fieldset", Cf, [
        v("legend", null, m(le(Qt)(e.field, e.t)), 1),
        l.value ? (d(), f("div", Sf, [
          (d(!0), f(F, null, se(n.value.properties, (h, y) => {
            var g;
            return d(), me(r, {
              key: y,
              field: y,
              schema: h,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (g = n.value.required) == null ? void 0 : g.includes(y),
              modelValue: l.value[y],
              "onUpdate:modelValue": (C) => l.value[y] = C
            }, null, 8, ["field", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (d(), f("button", {
          key: 0,
          type: "button",
          onClick: u[0] || (u[0] = (h) => l.value = {})
        }, m(e.t("افزودن", "Add")), 1))
      ])) : ["date", "date-time"].includes(n.value.format) && !a.value ? (d(), me(gf, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": u[1] || (u[1] = (h) => l.value = h),
        field: e.field,
        label: le(Qt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": n.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (d(), f("label", $f, [
        v("span", null, [
          ee(m(le(Qt)(e.field, e.t)), 1),
          e.required ? (d(), f("b", xf, " *")) : U("", !0)
        ]),
        a.value ? ce((d(), f("select", {
          key: 0,
          name: e.field,
          "onUpdate:modelValue": u[2] || (u[2] = (h) => l.value = h),
          required: e.required
        }, [
          u[6] || (u[6] = v("option", { value: "" }, "—", -1)),
          (d(!0), f(F, null, se(a.value, (h) => (d(), f("option", { value: h }, m(e.t(i[h] || h, h)), 9, Pf))), 256))
        ], 8, Vf)), [
          [Ke, l.value]
        ]) : n.value.type === "boolean" ? ce((d(), f("select", {
          key: 1,
          name: e.field,
          "onUpdate:modelValue": u[3] || (u[3] = (h) => l.value = h),
          required: e.required
        }, [
          u[7] || (u[7] = v("option", { value: "" }, "—", -1)),
          v("option", Ef, m(e.t("بله", "Yes")), 1),
          v("option", Of, m(e.t("خیر", "No")), 1)
        ], 8, Tf)), [
          [Ke, l.value]
        ]) : ["text", "body", "description", "reason"].includes(e.field) ? ce((d(), f("textarea", {
          key: 2,
          name: e.field,
          minlength: n.value.minLength,
          maxlength: n.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": u[4] || (u[4] = (h) => l.value = h),
          required: e.required
        }, null, 8, If)), [
          [je, l.value]
        ]) : ce((d(), f("input", {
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
          "onUpdate:modelValue": u[5] || (u[5] = (h) => l.value = h)
        }, null, 8, Af)), [
          [eo, l.value]
        ])
      ]));
    };
  }
}, Uf = { key: 0 }, Mf = { key: 1 }, Rf = { key: 2 }, jf = { key: 3 }, Ui = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = xs("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (d(), f("span", Uf, m(e.t("بدون مقدار", "No value")), 1)) : Array.isArray(e.value) ? (d(), f("ol", Mf, [
        (d(!0), f(F, null, se(e.value, (a, i) => (d(), f("li", { key: i }, [
          G(n, {
            value: a,
            t: e.t
          }, null, 8, ["value", "t"])
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (d(), f("dl", Rf, [
        (d(!0), f(F, null, se(e.value, (a, i) => (d(), f(F, { key: i }, [
          v("dt", null, m(le(Qt)(i, e.t)), 1),
          v("dd", null, [
            G(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (d(), f("bdi", jf, m(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Nf = {
  key: 0,
  role: "alert"
}, Df = {
  key: 1,
  class: "team"
}, Lf = { class: "op-actions" }, qf = ["disabled"], Ff = { class: "op-fields" }, Bf = ["value"], zf = ["disabled"], Hf = ["required"], Kf = ["value"], Wf = { class: "check" }, Jf = ["disabled"], Gf = ["onClick"], Xf = ["disabled", "onClick"], Yf = { class: "op-actions" }, Zf = ["onClick"], Qf = { key: 2 }, _f = { class: "op-actions" }, Mi = "/admin/api/team", ev = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = A(), l = A(), n = A(), a = A(""), i = A(""), s = A(!1);
    async function o(p) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          p && await Ct(Mi, "post", p), l.value = n.value = null, a.value = "", t.value = await Ct(Mi);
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
    function u(p) {
      n.value = { ...p }, a.value = "", l.value = null;
    }
    async function r(p) {
      await nl(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: p, remove: !0 });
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
      return d(), f(F, null, [
        i.value ? (d(), f("p", Nf, m(i.value), 1)) : U("", !0),
        t.value ? (d(), f("div", Df, [
          v("p", null, m(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Lf, [
            v("button", {
              onClick: h[0] || (h[0] = (g) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, m(e.t("نقش جدید", "New role")), 1),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: h[1] || (h[1] = (g) => u({ email: "", roleId: "", active: !0 }))
            }, m(e.t("همکار جدید", "Add staff")), 9, qf)
          ]),
          l.value ? (d(), f("form", {
            key: 0,
            onSubmit: h[5] || (h[5] = xe((g) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              ee(m(e.t("نام نقش", "Role name")), 1),
              ce(v("input", {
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
            v("div", Ff, [
              (d(!0), f(F, null, se(t.value.available, (g) => (d(), f("label", {
                class: "check",
                key: g
              }, [
                ce(v("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": h[3] || (h[3] = (C) => l.value.scopes = C),
                  value: g
                }, null, 8, Bf), [
                  [kl, l.value.scopes]
                ]),
                ee(m(e.t(
                  (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                  g
                )), 1)
              ]))), 128))
            ]),
            (d(!0), f(F, null, se(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (d(), f("small", null, m(g) + " · " + m(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, m(e.t("ذخیره نقش", "Save role")), 9, zf),
            v("button", {
              type: "button",
              class: "link",
              onClick: h[4] || (h[4] = (g) => l.value = null)
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : U("", !0),
          n.value ? (d(), f("form", {
            key: 1,
            onSubmit: h[11] || (h[11] = xe((g) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              ee(m(e.t("ایمیل همکار", "Staff email")), 1),
              ce(v("input", {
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
              ee(m(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ce(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": h[7] || (h[7] = (g) => a.value = g)
              }, null, 8, Hf), [
                [je, a.value]
              ])
            ]),
            v("label", null, [
              ee(m(e.t("نقش", "Role")), 1),
              ce(v("select", {
                name: "roleId",
                "onUpdate:modelValue": h[8] || (h[8] = (g) => n.value.roleId = g),
                required: ""
              }, [
                h[12] || (h[12] = v("option", { value: "" }, "—", -1)),
                (d(!0), f(F, null, se(t.value.roles, (g) => (d(), f("option", {
                  value: g.id
                }, m(g.name), 9, Kf))), 256))
              ], 512), [
                [Ke, n.value.roleId]
              ])
            ]),
            v("label", Wf, [
              ce(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": h[9] || (h[9] = (g) => n.value.active = g)
              }, null, 512), [
                [kl, n.value.active]
              ]),
              ee(m(e.t("دسترسی فعال", "Enabled")), 1)
            ]),
            v("button", { disabled: s.value }, m(e.t("ذخیره همکار", "Save staff")), 9, Jf),
            v("button", {
              type: "button",
              class: "link",
              onClick: h[10] || (h[10] = (g) => {
                n.value = null, a.value = "";
              })
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : U("", !0),
          (d(!0), f(F, null, se(t.value.roles, (g) => (d(), f("div", {
            key: g.id,
            class: "op-actions"
          }, [
            v("strong", null, m(g.name), 1),
            v("button", {
              class: "link",
              onClick: (C) => {
                l.value = { ...g, scopes: [...g.scopes] }, n.value = null, a.value = "";
              }
            }, m(e.t("ویرایش نقش", "Edit role")), 9, Gf),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((C) => C.roleId === g.id),
              onClick: (C) => r(g)
            }, m(e.t("حذف نقش", "Remove role")), 9, Xf)
          ]))), 128)),
          (d(!0), f(F, null, se(t.value.members, (g) => {
            var C;
            return d(), f("div", Yf, [
              v("bdi", null, m(g.email), 1),
              ee(m((C = t.value.roles.find((E) => E.id === g.roleId)) == null ? void 0 : C.name) + " · " + m(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (E) => u(g)
              }, m(e.t("ویرایش همکار", "Edit staff")), 9, Zf)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (d(), f("details", Qf, [
            v("summary", null, m(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (d(!0), f(F, null, se(t.value.events, (g) => {
              var C;
              return d(), f("div", _f, [
                v("time", null, m(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, m(g.actor === "owner" ? e.t("مالک", "Owner") : ((C = t.value.members.find((E) => E.id === g.actor)) == null ? void 0 : C.email) || g.actor), 1),
                v("bdi", null, m(g.operation), 1),
                v("strong", null, m(g.status), 1)
              ]);
            }), 256))
          ])) : U("", !0)
        ])) : U("", !0)
      ], 64);
    };
  }
}, tv = ["id"], lv = { key: 0 }, nv = { class: "op-actions" }, av = ["aria-expanded"], iv = ["data-method"], sv = { class: "action-heading" }, ov = ["value", "disabled"], uv = ["value"], rv = ["disabled"], dv = { key: 0 }, cv = { key: 0 }, fv = {
  key: 4,
  class: "dt server-footer"
}, vv = { class: "dt-foot" }, mv = {
  key: 0,
  class: "page-size"
}, hv = ["disabled"], pv = ["value"], gv = { "aria-live": "polite" }, bv = {
  key: 1,
  class: "op-actions"
}, yv = ["onClick"], kv = {
  key: 2,
  role: "status"
}, wv = ["href"], Cv = {
  key: 6,
  class: "op-actions"
}, Sv = ["disabled", "onClick"], $v = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = El(), a = El([]), i = A(""), s = A({}), o = A({}), u = El(), r = El(), c = A(!1), p = A(""), h = A(""), y = A(!1), g = A(), C = A(), E = A(), O = document.querySelector("#app").dataset.grants.split(" "), j = O.includes("owner"), D = j || O.includes(t.module + ".write"), T = ie(() => a.value.find((b) => b.key === i.value)), W = A(!1), J = A(!1), _ = ie(() => a.value.find((b) => b.path === t.home && b.method === "get") || a.value.find((b) => b.method === "get")), ve = ie(() => a.value.filter((b) => b.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|Invoice|issue|Send)$/.test(b.path)));
    function pe(b, V) {
      oe();
      const I = Object.values(b.schema.properties || {});
      J.value = b.method !== "get" && !b.binary && b.schema.type !== "array" && I.length + b.params.length <= 5 && !I.some((M) => M.$ref || ["object", "array"].includes(M.type)), Ae(b, V);
    }
    const we = A();
    function oe() {
      var b;
      $.value && ((b = T.value) == null ? void 0 : b.method) === "get" && (we.value = { key: i.value, params: { ...s.value } });
    }
    async function R() {
      const b = S.value;
      try {
        const V = await Ct("/v1/api/Customer/" + encodeURIComponent(b.id));
        if (S.value !== b) return;
        r.value ? r.value = V : u.value = V;
      } catch {
        p.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function N() {
      if (c.value) return;
      J.value = W.value = !1;
      const b = we.value;
      we.value = void 0, b ? (Ae(a.value.find((V) => V.key === b.key)), s.value = b.params, Ue()) : _.value && (Ae(_.value), Ue());
    }
    const q = ie(() => {
      var K, te;
      const b = S.value;
      if (!b) return [];
      const V = b.orderId || (t.module === "order" ? b.id : null), I = b.invoiceId || (t.module === "invoice" ? b.id : null), M = b.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          V,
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
          I,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          V,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((te = (K = T.value) == null ? void 0 : K.resource) != null && te.endsWith("Customer")) ? b.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Q, , , z]) => z && Q !== t.anchor && document.getElementById(Q));
    });
    let X;
    function B([b, V, I, M]) {
      const K = document.getElementById(b);
      K && (location.hash && (location.hash = b), K.dispatchEvent(
        new CustomEvent("record", { detail: { path: V, key: I, value: M } })
      ), K.scrollIntoView({ block: "start" }));
    }
    function ue() {
      if (!X || c.value) return;
      const { path: b, key: V, value: I } = X;
      X = null;
      const M = a.value.find((K) => K.method === "get" && K.path === b);
      M && (Ae(M), s.value[V] = I, Ue());
    }
    function k(b) {
      c.value || (X = b.detail, E.value.open ? ue() : E.value.open = !0);
    }
    Nt(() => E.value.addEventListener("record", k)), $l(() => {
      X = null;
    });
    const $ = ie(() => {
      const b = u.value;
      return Array.isArray(b) ? b : Array.isArray(b == null ? void 0 : b.items) && !b.id && !b.ticket ? b.items : Array.isArray(b == null ? void 0 : b.keys) ? b.keys : null;
    }), x = ie(
      () => {
        var b;
        return ((b = $.value) == null ? void 0 : b.map((V, I) => ({ ...V, _idx: I }))) || [];
      }
    ), ne = ie(() => {
      const b = Array.from(new Set(x.value.flatMap((I) => Object.keys(I)))).filter(
        (I) => I !== "_idx" && x.value.some((M) => M[I] != null && typeof M[I] != "object")
      ), V = [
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
      return [...new Set(V.concat(b))].filter((I) => b.includes(I)).map((I) => {
        var M;
        return {
          key: I,
          label: Qt(I, l),
          width: 150,
          type: typeof ((M = x.value.find((K) => K[I] != null)) == null ? void 0 : M[I]) == "number" ? "number" : "text",
          format: (K) => typeof K == "boolean" ? K ? l("بله", "Yes") : l("خیر", "No") : K
        };
      });
    }), ye = ie(() => {
      var b, V, I;
      return ((I = (V = (b = n.value) == null ? void 0 : b.servers) == null ? void 0 : V[0]) == null ? void 0 : I.url) || "";
    }), Ne = ie(
      () => a.value.filter(
        (b) => {
          var V, I, M;
          return b.resource === ((V = T.value) == null ? void 0 : V.resource) && b !== T.value && (b.path.includes("{") || b.params.some((K) => K.name === "id") || ((I = b.schema.properties) == null ? void 0 : I.id) || ((M = b.schema.properties) == null ? void 0 : M.paymentId)) && !b.path.endsWith("/upload") && !b.path.endsWith("/download");
        }
      )
    ), Oe = ie(() => Number(s.value.pageNumber) || 1), Se = ie(
      () => {
        var b;
        return (b = T.value) == null ? void 0 : b.params.some((V) => V.name === "pageNumber");
      }
    ), at = ie(
      () => {
        var b, V, I;
        return ((b = u.value) == null ? void 0 : b.hasNext) ?? (((V = u.value) == null ? void 0 : V.totalCount) != null ? Oe.value * (u.value.pageSize || s.value.pageSize || 20) < u.value.totalCount : ((I = $.value) == null ? void 0 : I.length) >= (s.value.pageSize || 20));
      }
    );
    function Ae(b, V) {
      var I, M, K, te, Q;
      if (b) {
        i.value = b.key, s.value = {}, o.value = b.schema.type === "array" ? [] : {}, u.value = r.value = C.value = g.value = void 0, p.value = h.value = "";
        for (const z of b.params) {
          const H = (V == null ? void 0 : V[z.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[z.name];
          H != null && (s.value[z.name] = H);
        }
        if ((I = b.schema.properties) != null && I.tenantId && (o.value.tenantId = "local"), V) {
          if (b.method === "put" && !b.path.endsWith("/Status"))
            for (const z in b.schema.properties)
              V[z] != null && (o.value[z] = JSON.parse(JSON.stringify(V[z])));
          if (b.method === "put") for (const z of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit"])
            (M = b.schema.properties) != null && M[z + "Id"] && ((K = V[z]) != null && K.id) && (o.value[z + "Id"] = V[z].id);
          (te = b.schema.properties) != null && te.id && (o.value.id = V.id), (Q = b.schema.properties) != null && Q.paymentId && (o.value.paymentId = V.id), b.path === "/tickets/reply" && (C.value = V.id), b.method === "get" && b.params.every((z) => !z.required || s.value[z.name]) && Ue(), E.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Be(b) {
      if (y.value = b.target.open, !y.value) {
        we.value = void 0, J.value = W.value = !1, r.value = u.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await Ct("/admin/docs/" + t.module + "/openapi.json"), a.value = nf(n.value, t.module, l, D, j, t.anchor);
        } catch {
          p.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (X) {
        ue();
        return;
      }
      const V = a.value.find((I) => I.path === t.home && I.method === "get") || a.value.find((I) => I.method === "get");
      Ae(V), V && await Ue();
    }
    function it(b) {
      let V = b.path;
      const I = new URLSearchParams();
      for (const M of b.params) {
        const K = s.value[M.name];
        if (M.in === "path") {
          if (!K || [".", ".."].includes(K) || /[/?#\\]/.test(K))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          V = V.replace("{" + M.name + "}", encodeURIComponent(K));
        } else K != null && K !== "" && I.set(M.name, K);
      }
      return ye.value + V + (I.size ? "?" + I : "");
    }
    async function Ue() {
      if (c.value) return;
      const b = T.value;
      if (b.binary && !g.value) {
        p.value = l("فایل را انتخاب کنید.", "Choose a file.");
        return;
      }
      if (!(b.method !== "get" && !await nl(
        [
          b.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · "),
        b.method === "delete"
      ))) {
        c.value = !0, p.value = h.value = "", u.value = r.value = void 0;
        try {
          let V = Cn(o.value);
          if (b.binary && (V = g.value), b.path === "/tickets/reply" && g.value) {
            const M = await Ct(
              ye.value + "/tickets/upload?" + new URLSearchParams({ id: V.id, name: g.value.name }),
              "post",
              g.value
            );
            V.attachment = "media:" + M.id;
          }
          const I = await Ct(
            it(b),
            b.method,
            b.method === "get" ? void 0 : V
          );
          if (!y.value) return;
          u.value = I, b.method !== "get" && (J.value = !1, h.value = l("عملیات انجام شد.", "Saved."), b.path === "/tickets/reply" ? (Ae(a.value.find((M) => M.path === "/tickets/find")), s.value.id = V.id, u.value = await Ct(it(T.value))) : I || (Ae(
            a.value.find((M) => M.path === t.home && M.method === "get") || a.value.find((M) => M.method === "get")
          ), u.value = await Ct(it(T.value)), h.value = l("تغییر ثبت شد.", "Saved.")));
        } catch (V) {
          p.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[V.status] || V.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          c.value = !1;
        }
      }
    }
    function al(b) {
      s.value.pageNumber = Oe.value + b, Ue();
    }
    function w(b) {
      oe(), r.value = $.value[b._idx];
      const V = Ne.value.find(
        (I) => I.method === "get" && (I.path.endsWith("/{id}") || I.path.endsWith("/find"))
      );
      V && r.value.id && Ae(V, r.value);
    }
    const S = ie(
      () => {
        var b, V, I;
        return r.value || ((b = u.value) == null ? void 0 : b.ticket) || ((V = u.value) != null && V.id || (I = u.value) != null && I.code ? u.value : null);
      }
    );
    return (b, V) => {
      var I, M, K, te, Q, z;
      return d(), f("details", {
        ref_key: "root",
        ref: E,
        class: "op",
        id: e.anchor,
        onToggle: xe(Be, ["self"])
      }, [
        v("summary", null, [
          ee(m(e.title) + " ", 1),
          le(D) ? U("", !0) : (d(), f("small", lv, m(le(l)("فقط خواندن", "Read only")), 1))
        ]),
        y.value ? (d(), f(F, { key: 0 }, [
          e.module === "identity" ? (d(), me(ev, {
            key: 0,
            t: le(l)
          }, null, 8, ["t"])) : U("", !0),
          G(Cl, {
            message: p.value,
            tone: "danger",
            onDismiss: V[0] || (V[0] = (H) => p.value = "")
          }, null, 8, ["message"]),
          G(Cl, {
            message: h.value,
            tone: "success",
            duration: 5e3,
            onDismiss: V[1] || (V[1] = (H) => h.value = "")
          }, null, 8, ["message"]),
          T.value ? (d(), f(F, { key: 1 }, [
            v("div", nv, [
              T.value !== _.value || r.value ? (d(), me(qe, {
                key: 0,
                disabled: c.value,
                variant: "outline",
                onClick: N
              }, {
                default: fe(() => [
                  ee(m(le(l)("بازگشت به فهرست", "Back to list")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : (d(), f(F, { key: 1 }, [
                (d(!0), f(F, null, se(ve.value, (H) => (d(), me(qe, {
                  class: "add-action",
                  key: H.key,
                  disabled: c.value,
                  onClick: (Z) => pe(H)
                }, {
                  default: fe(() => [
                    ee(m(H.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                v("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": W.value,
                  onClick: V[2] || (V[2] = (H) => W.value = !W.value)
                }, m(le(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, av)
              ], 64))
            ]),
            (d(), me(Ps(J.value ? xl : "div"), Ft(J.value ? { modelValue: !0, title: T.value.title } : {}, {
              "onUpdate:modelValue": V[6] || (V[6] = (H) => {
                H || N();
              })
            }), {
              default: fe(() => [
                J.value && p.value ? (d(), me(le(ll), {
                  key: 0,
                  tone: "danger"
                }, {
                  default: fe(() => [
                    ee(m(p.value), 1)
                  ]),
                  _: 1
                })) : U("", !0),
                ce(v("form", {
                  class: "action-form",
                  "data-method": T.value.method,
                  onSubmit: xe(Ue, ["prevent"])
                }, [
                  v("div", sv, [
                    v("strong", null, m(T.value.title), 1),
                    v("span", null, m(T.value.method === "get" ? le(l)("مشاهده", "Read") : T.value.method === "delete" ? le(l)("حذف", "Delete") : T.value.method === "post" ? le(l)("ثبت یا اجرا", "Submit") : le(l)("ویرایش", "Edit")), 1)
                  ]),
                  ce(v("label", null, [
                    ee(m(le(l)("عملیات", "Action")), 1),
                    v("select", {
                      value: i.value,
                      disabled: c.value,
                      onChange: V[3] || (V[3] = (H) => Ae(a.value.find((Z) => Z.key === H.target.value)))
                    }, [
                      (d(!0), f(F, null, se(a.value, (H) => (d(), f("option", {
                        key: H.key,
                        value: H.key
                      }, m(H.title), 9, uv))), 128))
                    ], 40, ov)
                  ], 512), [
                    [hl, W.value || !J.value && !$.value && T.value === _.value]
                  ]),
                  (d(), f("fieldset", {
                    key: i.value,
                    disabled: c.value,
                    class: "op-fields"
                  }, [
                    (d(!0), f(F, null, se(T.value.params.filter((H) => !Se.value || !["pageNumber", "pageSize"].includes(H.name)), (H) => (d(), me(ea, {
                      key: H.name,
                      schema: H.schema,
                      doc: n.value,
                      field: H.name,
                      modelValue: s.value[H.name],
                      "onUpdate:modelValue": (Z) => s.value[H.name] = Z,
                      required: H.required,
                      path: T.value.path,
                      t: le(l)
                    }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                    (d(!0), f(F, null, se(T.value.schema.properties, (H, Z) => {
                      var re;
                      return d(), me(ea, {
                        key: "b" + Z,
                        schema: H,
                        doc: n.value,
                        field: Z,
                        modelValue: o.value[Z],
                        "onUpdate:modelValue": (he) => o.value[Z] = he,
                        required: (re = T.value.schema.required) == null ? void 0 : re.includes(Z),
                        path: T.value.path,
                        t: le(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]);
                    }), 128)),
                    T.value.schema.type === "array" ? (d(), me(ea, {
                      key: 0,
                      schema: T.value.schema,
                      doc: n.value,
                      field: "items",
                      modelValue: o.value,
                      "onUpdate:modelValue": V[4] || (V[4] = (H) => o.value = H),
                      path: T.value.path,
                      t: le(l)
                    }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : U("", !0),
                    T.value.binary || T.value.path === "/tickets/reply" ? (d(), me(za, {
                      key: 1,
                      modelValue: g.value,
                      "onUpdate:modelValue": V[5] || (V[5] = (H) => g.value = H),
                      label: le(l)("پیوست خصوصی", "Private attachment"),
                      disabled: c.value
                    }, null, 8, ["modelValue", "label", "disabled"])) : U("", !0)
                  ], 8, rv)),
                  T.value.method !== "get" ? (d(), f("small", dv, m(le(l)(
                    "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                    "Amounts in IRR. Review before submitting."
                  )), 1)) : U("", !0),
                  G(qe, {
                    class: "execute",
                    type: "submit",
                    tone: T.value.method === "delete" ? "danger" : "primary",
                    busy: c.value
                  }, {
                    default: fe(() => [
                      ee(m(c.value ? le(l)("در حال اجرا…", "Working…") : T.value.title), 1)
                    ]),
                    _: 1
                  }, 8, ["tone", "busy"])
                ], 40, iv), [
                  [hl, W.value || T.value !== _.value || !$.value && !c.value]
                ])
              ]),
              _: 1
            }, 16)),
            $.value ? (d(), f(F, { key: 0 }, [
              Se.value && $.value.length ? (d(), f("small", cv, m(le(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : U("", !0),
              ne.value.length ? (d(), me(Yl, {
                key: i.value + Oe.value,
                title: e.title,
                columns: ne.value,
                rows: x.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Se.value, size: !Se.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: le(l)("fa", "en")
              }, {
                actions: fe(({ row: H }) => [
                  G(tl, {
                    icon: "eye",
                    label: le(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (Z) => w(H)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : $.value.length ? (d(), me(Ui, {
                key: 2,
                value: $.value,
                t: le(l)
              }, null, 8, ["value", "t"])) : (d(), me(le(Ba), {
                key: 3,
                title: le(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Se.value ? (d(), f("div", fv, [
                v("div", vv, [
                  T.value.params.some((H) => H.name === "pageSize") ? (d(), f("label", mv, [
                    ee(m(le(l)("ردیف", "Rows")) + " ", 1),
                    ce(v("select", {
                      "onUpdate:modelValue": V[7] || (V[7] = (H) => s.value.pageSize = H),
                      disabled: c.value,
                      onChange: V[8] || (V[8] = (H) => al(1 - Oe.value))
                    }, [
                      (d(), f(F, null, se([10, 20, 50, 100], (H) => v("option", {
                        key: H,
                        value: H
                      }, m(H.toLocaleString(le(l)("fa", "en"))), 9, pv)), 64))
                    ], 40, hv), [
                      [
                        Ke,
                        s.value.pageSize,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])) : U("", !0),
                  v("span", gv, m(le(l)("صفحهٔ ", "Page ")) + m(Oe.value.toLocaleString(le(l)("fa", "en"))), 1),
                  Oe.value > 1 || at.value ? (d(), me(le(Ln), {
                    key: 1,
                    "model-value": Oe.value,
                    locale: le(l)("fa", "en"),
                    total: Math.max(Oe.value + +!!at.value, Math.ceil((((I = u.value) == null ? void 0 : I.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": V[9] || (V[9] = (H) => !c.value && al(H - Oe.value))
                  }, null, 8, ["model-value", "locale", "total"])) : U("", !0)
                ])
              ])) : U("", !0)
            ], 64)) : U("", !0),
            q.value.length ? (d(), f("div", bv, [
              (d(!0), f(F, null, se(q.value, (H) => (d(), f("button", {
                class: "link",
                onClick: (Z) => B(H)
              }, m(H[4]), 9, yv))), 256))
            ])) : U("", !0),
            (M = u.value) != null && M.token || (K = u.value) != null && K.activationKey ? (d(), f("p", kv, m(le(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : U("", !0),
            e.module === "customer" && ((te = S.value) != null && te.id) && ((Q = T.value.resource) != null && Q.endsWith("Customer")) && T.value.method === "get" ? (d(), me(rf, {
              key: S.value.id,
              customer: S.value,
              write: le(D),
              t: le(l),
              onReload: R
            }, null, 8, ["customer", "write", "t"])) : U("", !0),
            r.value != null || !$.value && u.value != null ? (d(), me(Ui, {
              key: 4,
              value: r.value ?? u.value,
              t: le(l)
            }, null, 8, ["value", "t"])) : U("", !0),
            (z = u.value) != null && z.ticket ? (d(!0), f(F, { key: 5 }, se(u.value.messages, (H) => {
              var Z;
              return d(), f(F, null, [
                (Z = H.attachment) != null && Z.startsWith("media:") ? (d(), f("a", {
                  key: 0,
                  href: ye.value + "/tickets/download?id=" + encodeURIComponent(u.value.ticket.id) + "&file=" + encodeURIComponent(H.attachment.slice(6)),
                  download: ""
                }, m(le(l)("دریافت پیوست", "Download attachment")) + " · " + m(H.authorName), 9, wv)) : U("", !0)
              ], 64);
            }), 256)) : U("", !0),
            S.value ? (d(), f("div", Cv, [
              (d(!0), f(F, null, se(Ne.value, (H) => (d(), f("button", {
                key: H.key,
                disabled: c.value,
                onClick: (Z) => pe(H, S.value)
              }, m(H.title), 9, Sv))), 128))
            ])) : U("", !0)
          ], 64)) : U("", !0)
        ], 64)) : U("", !0)
      ], 40, tv);
    };
  }
};
function nt(e, t, l, n, a) {
  return (i) => () => ae($v, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const xv = nt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Vv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xv
}, Symbol.toStringTag, { value: "Module" })), Pv = ["id"], Tv = { class: "place-actions" }, Ev = { key: 1 }, Ov = { key: 1 }, Ha = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = A([]), n = A([]), a = A(!1), i = A(""), s = A(""), o = A({}), u = A(!1), r = A(!1), c = ie(() => l.value.map(Ii)), p = ie(() => t[e.depth]), h = ie(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...p.value.code ? [{ key: p.value.code, label: p.value.caption, width: 140 }] : []]);
    async function y(j, D = "GET", T) {
      const W = await fetch("/v1/api/" + j, { method: D, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: T && JSON.stringify(T) });
      if (!W.ok) throw Error(W.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return D === "GET" ? W.json() : null;
    }
    let g;
    async function C() {
      g == null || g.abort();
      const j = g = new AbortController(), D = e.depth;
      a.value = !0, i.value = "";
      try {
        const [T, W] = await Promise.all([pa(t[D].api, j.signal), D ? pa(t[D - 1].api, j.signal) : []]);
        if (j.signal.aborted) return;
        n.value = T.map((J) => ({ ...J, parent: Ii(J.province || J.country || {}).label })), l.value = W;
      } catch {
        j.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        j === g && (a.value = !1);
      }
    }
    function E(j = {}, D = !1) {
      var T, W;
      i.value = s.value = "", o.value = { ...j, parentId: ((T = j.province) == null ? void 0 : T.id) || ((W = j.country) == null ? void 0 : W.id) }, r.value = D, u.value = !0;
    }
    async function O() {
      var ve, pe;
      if (a.value) return;
      const { id: j, name: D } = o.value;
      if (!(D != null && D.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: T, code: W } = p.value, J = l.value.find((we) => we.id === o.value.parentId);
      if (e.depth && !J && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const _ = { name: D.trim(), countryId: e.depth === 1 ? J == null ? void 0 : J.id : (ve = J == null ? void 0 : J.country) == null ? void 0 : ve.id, provinceId: e.depth === 2 ? J == null ? void 0 : J.id : void 0 };
      W && (_[W] = ((pe = o.value[W]) == null ? void 0 : pe.trim()) || null), a.value = !0;
      try {
        await y(T + (j ? "/" + j : ""), r.value ? "DELETE" : j ? "PUT" : "POST", r.value ? void 0 : _), u.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (we) {
        i.value = we.message;
        return;
      } finally {
        a.value = !1;
      }
      await C();
    }
    return (j, D) => (d(), f("details", {
      id: e.anchor,
      class: "places",
      onToggle: D[8] || (D[8] = xe((T) => T.target.open && C(), ["self"]))
    }, [
      v("summary", null, m(p.value.title), 1),
      u.value ? U("", !0) : (d(), me(Cl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: D[0] || (D[0] = (T) => i.value = "")
      }, null, 8, ["message"])),
      G(Cl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: D[1] || (D[1] = (T) => s.value = "")
      }, null, 8, ["message"]),
      (d(), me(Yl, {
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
        toolbar: fe(() => [
          G(qe, {
            class: "add-action",
            disabled: a.value,
            onClick: D[2] || (D[2] = (T) => E())
          }, {
            default: fe(() => [
              ee(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: fe(({ row: T }) => [
          v("div", Tv, [
            G(tl, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (W) => E(T)
            }, null, 8, ["label", "disabled", "onClick"]),
            G(tl, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (W) => E(T, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      G(xl, {
        modelValue: u.value,
        "onUpdate:modelValue": [
          D[6] || (D[6] = (T) => u.value = T),
          D[7] || (D[7] = (T) => i.value = "")
        ],
        title: p.value.title
      }, {
        default: fe(() => [
          v("form", {
            onSubmit: xe(O, ["prevent"])
          }, [
            i.value ? (d(), me(le(ll), {
              key: 0,
              tone: "danger"
            }, {
              default: fe(() => [
                ee(m(i.value), 1)
              ]),
              _: 1
            })) : U("", !0),
            r.value ? (d(), f("p", Ev, m(o.value.name) + " · " + m(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (d(), f(F, { key: 2 }, [
              G(Le, {
                modelValue: o.value.name,
                "onUpdate:modelValue": D[3] || (D[3] = (T) => o.value.name = T),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (d(), me(pl, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": D[4] || (D[4] = (T) => o.value.parentId = T),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : U("", !0),
              e.depth && o.value.id ? (d(), f("small", Ov, m(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : U("", !0),
              p.value.code ? (d(), me(Le, {
                key: 2,
                modelValue: o.value[p.value.code],
                "onUpdate:modelValue": D[5] || (D[5] = (T) => o.value[p.value.code] = T),
                name: p.value.code,
                label: p.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : U("", !0)
            ], 64)),
            G(qe, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: fe(() => [
                ee(m(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Pv));
  }
}, Iv = (e) => () => ae(Ha, { t: e, depth: 2, anchor: "cities" }), Av = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Iv
}, Symbol.toStringTag, { value: "Module" })), Uv = nt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Mv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Uv
}, Symbol.toStringTag, { value: "Module" })), Rv = { class: "library" }, jv = { class: "media-space" }, Nv = ["max", "value", "aria-label"], Dv = ["disabled"], Lv = { value: "" }, qv = ["disabled"], Fv = {
  key: 0,
  role: "alert"
}, Bv = { role: "status" }, zv = { class: "media-cards" }, Hv = ["onClick"], Kv = ["src", "alt"], Wv = { key: 1 }, Jv = { key: 1 }, Gv = {
  key: 2,
  class: "pair"
}, Xv = ["disabled"], Yv = ["disabled"], Zv = ["src", "alt"], Qv = ["href"], _v = {
  key: 1,
  role: "alert"
}, em = ["disabled"], tm = ["disabled"], io = /* @__PURE__ */ Wt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = A([]), a = A([]), i = A(0), s = A(0), o = A(0), u = A(0), r = A(""), c = A(""), p = A(!1), h = A(!1), y = A(""), g = A(""), C = A(!1), E = A(), O = A(), j = A(""), D = A(!!e.picker), T = (R) => "/media/library/" + R;
    function W(R) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        R >= 1073741824 ? R / 1073741824 : R >= 1048576 ? R / 1048576 : R / 1024
      ) + (R >= 1073741824 ? " GiB" : R >= 1048576 ? " MiB" : " KiB");
    }
    async function J(R, N = "GET", q) {
      const X = await fetch("/api/v1/media" + R, {
        method: N,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": q instanceof File ? "application/octet-stream" : "application/json"
        },
        body: q,
        cache: "no-store"
      });
      if (!X.ok) throw X.status;
      if (X.status !== 204) return X.json();
    }
    async function _(R) {
      if (!h.value) {
        h.value = !0, y.value = "", g.value = "";
        try {
          await R();
        } catch (N) {
          const q = {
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
          y.value = q[Number(N)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function ve(R = 0) {
      const N = await J(
        "?" + new URLSearchParams({
          q: r.value,
          folder: c.value,
          unused: p.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(R)
        })
      );
      n.value = N.files, a.value = N.folders, i.value = N.used, s.value = N.quota, o.value = N.total, u.value = R;
    }
    Nt(() => _(() => ve()));
    function pe() {
      const R = O.value;
      R && _(async () => {
        const N = await J(
          "?" + new URLSearchParams({
            name: R.name,
            imageOnly: String(!!e.picker),
            public: String(D.value),
            folder: j.value
          }),
          "POST",
          R
        );
        r.value = "", c.value = "", p.value = !1, O.value = void 0, await ve(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + N.name, e.picker && N.thumbnail && l("pick", N.id);
      });
    }
    function we(R) {
      y.value = "", E.value = { ...R }, C.value = !0;
    }
    async function oe(R = !1) {
      const N = E.value;
      R && !await nl(e.t("فایل حذف شود؟ ", "Delete file? ") + N.name) || _(async () => {
        await J(
          "/" + N.id,
          R ? "DELETE" : "PUT",
          JSON.stringify({
            name: N.name,
            folder: N.folder,
            public: N.public,
            alt: N.alt,
            revision: N.revision
          })
        ), C.value = !1, await ve(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (R, N) => (d(), f("div", Rv, [
      v("div", jv, [
        v("strong", null, m(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("bdi", null, m(W(i.value)) + " / " + m(W(s.value)), 1),
        v("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, Nv)
      ]),
      v("form", {
        class: "media-tools",
        onSubmit: xe(pe, ["prevent"])
      }, [
        G(za, {
          modelValue: O.value,
          "onUpdate:modelValue": N[0] || (N[0] = (q) => O.value = q),
          disabled: h.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        G(Le, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: j.value,
          "onUpdate:modelValue": N[1] || (N[1] = (q) => j.value = q),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? U("", !0) : (d(), me(gl, {
          key: 0,
          kind: "switch",
          modelValue: D.value,
          "onUpdate:modelValue": N[2] || (N[2] = (q) => D.value = q)
        }, {
          default: fe(() => [
            ee(m(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: h.value || !O.value
        }, m(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Dv)
      ], 32),
      v("small", null, m(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      v("form", {
        class: "media-tools",
        onSubmit: N[6] || (N[6] = xe((q) => _(() => ve()), ["prevent"]))
      }, [
        G(Le, {
          modelValue: r.value,
          "onUpdate:modelValue": N[3] || (N[3] = (q) => r.value = q),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          ee(m(e.t("پوشه", "Folder")), 1),
          ce(v("select", {
            "onUpdate:modelValue": N[4] || (N[4] = (q) => c.value = q)
          }, [
            v("option", Lv, m(e.t("همه", "All")), 1),
            (d(!0), f(F, null, se(a.value, (q) => (d(), f("option", { key: q }, m(q), 1))), 128))
          ], 512), [
            [Ke, c.value]
          ])
        ]),
        G(gl, {
          modelValue: p.value,
          "onUpdate:modelValue": N[5] || (N[5] = (q) => p.value = q)
        }, {
          default: fe(() => [
            ee(m(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: h.value }, m(e.t("جست‌وجو در رسانه", "Find media")), 9, qv)
      ], 32),
      y.value && !C.value ? (d(), f("p", Fv, m(y.value), 1)) : U("", !0),
      v("p", Bv, m(h.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      v("div", zv, [
        (d(!0), f(F, null, se(n.value, (q) => (d(), f("button", {
          key: q.id,
          type: "button",
          class: "asset",
          onClick: (X) => e.picker ? l("pick", q.id) : we(q)
        }, [
          q.thumbnail ? (d(), f("img", {
            key: 0,
            src: T(q.id) + "?thumb=1",
            alt: q.alt,
            loading: "lazy"
          }, null, 8, Kv)) : (d(), f("bdi", Wv, m(q.mime), 1)),
          N[16] || (N[16] = ee()),
          v("bdi", null, m(q.name), 1),
          v("small", null, m(q.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + m(W(q.size + q.thumbnail)) + " · " + m(q.references) + " " + m(e.t("ارجاع", "links")), 1)
        ], 8, Hv))), 128))
      ]),
      !o.value && !h.value ? (d(), f("p", Jv, m(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : U("", !0),
      o.value > 30 ? (d(), f("div", Gv, [
        v("button", {
          type: "button",
          disabled: !u.value,
          onClick: N[7] || (N[7] = (q) => _(() => ve(u.value - 30)))
        }, m(e.t("قبلی", "Previous")), 9, Xv),
        v("button", {
          type: "button",
          disabled: u.value + 30 >= o.value,
          onClick: N[8] || (N[8] = (q) => _(() => ve(u.value + 30)))
        }, m(e.t("بعدی", "Next")), 9, Yv)
      ])) : U("", !0),
      G(xl, {
        modelValue: C.value,
        "onUpdate:modelValue": N[15] || (N[15] = (q) => C.value = q),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: fe(() => [
          E.value ? (d(), f("form", {
            key: 0,
            onSubmit: N[14] || (N[14] = xe((q) => oe(), ["prevent"]))
          }, [
            v("bdi", null, m(E.value.id), 1),
            E.value.thumbnail ? (d(), f("img", {
              key: 0,
              src: T(E.value.id) + "?thumb=1",
              alt: E.value.alt
            }, null, 8, Zv)) : U("", !0),
            G(Le, {
              required: "",
              modelValue: E.value.name,
              "onUpdate:modelValue": N[9] || (N[9] = (q) => E.value.name = q),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            G(Le, {
              modelValue: E.value.folder,
              "onUpdate:modelValue": N[10] || (N[10] = (q) => E.value.folder = q),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            G(Le, {
              modelValue: E.value.alt,
              "onUpdate:modelValue": N[11] || (N[11] = (q) => E.value.alt = q),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            G(gl, {
              modelValue: E.value.public,
              "onUpdate:modelValue": N[12] || (N[12] = (q) => E.value.public = q),
              disabled: !!E.value.references
            }, {
              default: fe(() => [
                ee(m(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: T(E.value.id) + "?download=1"
            }, m(e.t("دریافت فایل", "Download")), 9, Qv),
            y.value ? (d(), f("p", _v, m(y.value), 1)) : U("", !0),
            v("button", { disabled: h.value }, m(e.t("ذخیرهٔ فایل", "Save file")), 9, em),
            v("button", {
              class: "link",
              type: "button",
              disabled: h.value || !!E.value.references,
              onClick: N[13] || (N[13] = (q) => oe(!0))
            }, m(e.t("حذف فایل", "Delete file")), 9, tm)
          ], 32)) : U("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Sn = /* @__PURE__ */ Wt({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = A(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (d(), f(F, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, m(e.label), 1),
      (d(), me(nu, { to: "body" }, [
        G(xl, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: fe(() => [
            l.value ? (d(), me(io, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : U("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : U("", !0);
  }
}), lm = ["id"], nm = ["aria-pressed", "onClick"], am = { class: "pub-grid" }, im = ["placeholder", "aria-label"], sm = { class: "pub-line" }, om = { key: 0 }, um = ["onClick", "aria-pressed"], rm = ["title"], dm = {
  key: 0,
  "aria-hidden": "true"
}, cm = ["value"], fm = { key: 0 }, vm = { key: 0 }, mm = { class: "pub-line" }, hm = ["aria-label"], pm = {
  key: 0,
  class: "pub-check"
}, gm = ["onUpdate:modelValue"], bm = ["value"], ym = { class: "pub-line" }, km = ["src"], wm = ["onClick"], Cm = { key: 6 }, Sm = { class: "pub-line" }, $m = ["onUpdate:modelValue", "aria-label"], xm = { class: "pub-check" }, Vm = ["disabled"], Pm = ["href"], Tm = ["disabled"], Em = {
  role: "status",
  "aria-live": "polite"
}, so = /* @__PURE__ */ Wt({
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
    }, i = A([]), s = A([]), o = A([]), u = A([]), r = A({}), c = A("page"), p = A("header"), h = A(!1), y = A(""), g = A(""), C = A(""), E = A(""), O = A({}), j = A({}), D = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function T(k) {
      const $ = k ? { ...i.value.find((x) => x.id === k.id) || k } : t ? {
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
      r.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...$
      }, E.value = ($.tags || []).join("، ");
      for (const x of Object.keys(D)) {
        const ne = $[x] ? new Date($[x]) : null, ye = ne ? new Date(ne.getTime() - ne.getTimezoneOffset() * 6e4).toISOString() : "";
        O.value[x] = ye.slice(0, 10), j.value[x] = ye.slice(11, 16) || "00:00";
      }
    }
    T();
    async function W(k, $ = "GET", x) {
      const ne = await fetch(k, {
        method: $,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: x ? JSON.stringify(x) : void 0
      });
      if (!ne.ok)
        throw new Error(
          ne.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : ne.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return ne.status === 204 ? null : ne.json();
    }
    async function J(k) {
      if (!h.value) {
        h.value = !0, y.value = "";
        try {
          await k();
        } catch ($) {
          y.value = $.message;
        } finally {
          h.value = !1;
        }
      }
    }
    async function _() {
      const [k, $, x] = await Promise.all([
        W(l),
        W("/api/v1/catalog/taxonomy"),
        t ? W("/api/v1/content") : null
      ]);
      i.value = k, o.value = $.terms, s.value = x || k, await ve();
    }
    async function ve() {
      const k = await W(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(C.value)
      ), $ = u.value.filter(
        (x) => {
          var ne;
          return r.value.target === x.id || ((ne = r.value.products) == null ? void 0 : ne.includes(x.id));
        }
      );
      u.value = [
        ...new Map([...$, ...k].map((x) => [x.id, x])).values()
      ];
    }
    function pe(k) {
      t ? p.value = k : c.value = k, g.value = "", y.value = "", T();
    }
    const we = ie(
      () => i.value.filter(
        (k) => t ? k.location === p.value : k.kind === c.value
      )
    );
    function oe(k, $) {
      const x = [k.title || k.name];
      let ne = k.parent;
      for (; ne && x.length < 10; ) {
        const ye = $.find((Ne) => Ne.id === ne);
        if (!ye) break;
        x.unshift(ye.title || ye.name), ne = ye.parent;
      }
      return x.join(" / ");
    }
    const R = ie(() => {
      const k = t ? we.value : i.value.filter((Oe) => Oe.kind === "category"), $ = /* @__PURE__ */ new Map(), x = new Set(k.map((Oe) => Oe.id));
      for (const Oe of k) {
        const Se = x.has(Oe.parent) ? Oe.parent : "";
        $.has(Se) || $.set(Se, []), $.get(Se).push(Oe);
      }
      const ne = [], ye = /* @__PURE__ */ new Set();
      function Ne(Oe, Se, at) {
        for (const Ae of ($.get(Oe) || []).sort((Be, it) => Be.position - it.position || Be.title.localeCompare(it.title, "fa"))) {
          if (ye.has(Ae.id)) continue;
          ye.add(Ae.id);
          const Be = at || Ae.id === r.value.id;
          ne.push({ ...Ae, depth: Se, omit: Be, label: oe(Ae, k), branch: $.has(Ae.id) }), Ne(Ae.id, Se + 1, Be);
        }
      }
      return Ne("", 0, !1), ne;
    }), N = ie(() => R.value.filter((k) => !k.omit)), q = ie(() => (t || c.value === "category" ? R.value : we.value.map(($) => ({ ...$, label: oe($, i.value), depth: 0 }))).filter(($) => rt($.label).includes(rt(g.value))));
    function X(k) {
      const $ = k === "product" ? u.value : k === "brand" || k === "category" ? o.value.filter((ne) => ne.kind === k) : s.value.filter(
        (ne) => ne.kind === (k === "topic" ? "category" : k)
      ), x = $.map((ne) => ({ value: ne.id, label: oe(ne, $) }));
      if (k === "product")
        for (const ne of t ? [r.value.target] : r.value.products || [])
          ne && !x.some((ye) => ye.value === ne) && x.push({
            value: ne,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + ne.slice(0, 8)
          });
      return x;
    }
    async function B(k = !1) {
      if (!k && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const $ = { ...r.value };
      delete $.label, !(k && !await nl(e.t("این مورد حذف شود؟", "Delete this entry?"))) && J(async () => {
        if (!t) {
          $.tags = E.value.split(/[,،]/).map((x) => x.trim()).filter(Boolean);
          for (const x of Object.keys(D))
            $[x] = O.value[x] ? (/* @__PURE__ */ new Date(
              O.value[x] + "T" + (j.value[x] || "00:00")
            )).toISOString() : null;
        }
        await W(
          l + ($.id ? "/" + $.id : ""),
          k ? "DELETE" : $.id ? "PUT" : "POST",
          k ? { revision: $.revision } : $
        ), T(), await _(), y.value = k ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function ue(k) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[k.kind] + "/" + encodeURIComponent(k.slug);
    }
    return (k, $) => (d(), f("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: $[25] || ($[25] = xe((x) => x.target.open && J(_), ["self"]))
    }, [
      v("summary", null, m(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (d(!0), f(F, null, se(t ? a : n, (x, ne) => (d(), f("button", {
          "aria-pressed": ne === (t ? p.value : c.value),
          onClick: (ye) => pe(String(ne))
        }, m(x), 9, nm))), 256))
      ]),
      v("div", am, [
        v("div", null, [
          ce(v("input", {
            type: "search",
            "onUpdate:modelValue": $[0] || ($[0] = (x) => g.value = x),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, im), [
            [je, g.value]
          ]),
          v("div", sm, [
            v("button", {
              class: "link",
              onClick: $[1] || ($[1] = (x) => T())
            }, m(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: $[2] || ($[2] = (x) => J(_))
            }, m(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !q.value.length && !h.value ? (d(), f("p", om, m(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : U("", !0),
          v("ul", null, [
            (d(!0), f(F, null, se(q.value, (x) => (d(), f("li", {
              key: x.id,
              class: We({ child: x.depth }),
              style: qt({ paddingInlineStart: Math.min(x.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (ne) => T(x),
                "aria-pressed": r.value.id === x.id
              }, [
                v("bdi", {
                  title: x.label
                }, [
                  x.depth ? (d(), f("span", dm, "↳ ")) : U("", !0),
                  ee(m(x.depth && !g.value ? x.title : x.label), 1)
                ], 8, rm),
                v("small", null, m(x.published ? x.start && Date.parse(x.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : x.end && Date.parse(x.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, um)
            ], 6))), 128))
          ])
        ]),
        (d(), f("form", {
          onSubmit: $[24] || ($[24] = xe((x) => B(), ["prevent"])),
          key: r.value.id || c.value + p.value
        }, [
          v("label", null, [
            ee(m(e.t("عنوان", "Title")), 1),
            ce(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": $[3] || ($[3] = (x) => r.value.title = x),
              dir: "auto"
            }, null, 512), [
              [je, r.value.title]
            ])
          ]),
          t ? (d(), f(F, { key: 0 }, [
            v("label", null, [
              ee(m(e.t("نوع مقصد", "Destination type")), 1),
              ce(v("select", {
                name: "destination",
                "onUpdate:modelValue": $[4] || ($[4] = (x) => r.value.kind = x),
                onChange: $[5] || ($[5] = (x) => {
                  r.value.target = "", r.value.auto = !1;
                })
              }, [
                (d(), f(F, null, se(n, (x, ne) => v("option", { value: ne }, m(x), 9, cm)), 64))
              ], 544), [
                [Ke, r.value.kind]
              ])
            ]),
            r.value.kind === "link" ? (d(), f("label", fm, [
              ee(m(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ce(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": $[6] || ($[6] = (x) => r.value.target = x),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [je, r.value.target]
              ])
            ])) : U("", !0)
          ], 64)) : (d(), f(F, { key: 1 }, [
            v("label", null, [
              ee(m(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ce(v("input", {
                name: "slug",
                "onUpdate:modelValue": $[7] || ($[7] = (x) => r.value.slug = x),
                dir: "auto"
              }, null, 512), [
                [je, r.value.slug]
              ])
            ]),
            c.value === "banner" ? (d(), f("label", vm, [
              ee(m(e.t("پیوند بنر", "Banner URL")), 1),
              ce(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": $[8] || ($[8] = (x) => r.value.link = x)
              }, null, 512), [
                [je, r.value.link]
              ])
            ])) : (d(), f(F, { key: 1 }, [
              v("label", null, [
                ee(m(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ce(v("textarea", {
                  "onUpdate:modelValue": $[9] || ($[9] = (x) => r.value.summary = x),
                  rows: "2"
                }, null, 512), [
                  [je, r.value.summary]
                ])
              ]),
              v("label", null, [
                ee(m(e.t("متن", "Body")), 1),
                ce(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": $[10] || ($[10] = (x) => r.value.body = x),
                  rows: "6"
                }, null, 512), [
                  [je, r.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (d(), f(F, { key: 2 }, [
              v("label", null, [
                ee(m(e.t("نویسنده", "Author")), 1),
                ce(v("input", {
                  "onUpdate:modelValue": $[11] || ($[11] = (x) => r.value.author = x)
                }, null, 512), [
                  [je, r.value.author]
                ])
              ]),
              v("label", null, [
                ee(m(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ce(v("input", {
                  "onUpdate:modelValue": $[12] || ($[12] = (x) => E.value = x)
                }, null, 512), [
                  [je, E.value]
                ])
              ])
            ], 64)) : U("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (d(), me(pl, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": $[13] || ($[13] = (x) => r.value.parent = x),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...N.value.map((x) => ({ label: x.label, value: x.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : U("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (d(), f(F, { key: 3 }, [
            v("div", mm, [
              ce(v("input", {
                "onUpdate:modelValue": $[14] || ($[14] = (x) => C.value = x),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: $[15] || ($[15] = Kt(xe((x) => J(ve), ["prevent"]), ["enter"]))
              }, null, 40, hm), [
                [je, C.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: $[16] || ($[16] = (x) => J(ve))
              }, m(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? U("", !0) : (d(), me(pl, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": $[17] || ($[17] = (x) => r.value.products = x),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: X("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : U("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (d(), f(F, { key: 4 }, [
            G(pl, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": $[18] || ($[18] = (x) => r.value.target = x),
              options: X(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (d(), f("label", pm, [
              ce(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": $[19] || ($[19] = (x) => r.value.auto = x)
              }, null, 512), [
                [kl, r.value.auto]
              ]),
              ee(m(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : U("", !0)
          ], 64)) : U("", !0),
          !t && c.value === "collection" ? (d(), f(F, { key: 5 }, [
            (d(), f(F, null, se(["category", "brand"], (x) => v("label", null, [
              ee(m(x === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              ce(v("select", {
                "onUpdate:modelValue": (ne) => r.value[x] = ne
              }, [
                $[26] || ($[26] = v("option", { value: "" }, "—", -1)),
                (d(!0), f(F, null, se(X(x), (ne) => (d(), f("option", {
                  value: ne.value
                }, m(ne.label), 9, bm))), 256))
              ], 8, gm), [
                [Ke, r.value[x]]
              ])
            ])), 64)),
            v("label", null, [
              ee(m(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ce(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": $[20] || ($[20] = (x) => r.value.maxPrice = x)
              }, null, 512), [
                [
                  je,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : U("", !0),
          (d(!0), f(F, null, se(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (x) => (d(), f("div", ym, [
            r.value[x] ? (d(), f("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[x] + "?thumb=1",
              alt: ""
            }, null, 8, km)) : U("", !0),
            G(Sn, {
              t: e.t,
              label: x === "icon" ? e.t("انتخاب آیکون", "Pick icon") : x === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (ne) => r.value[x] = ne
            }, null, 8, ["t", "label", "onPick"]),
            r.value[x] ? (d(), f("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (ne) => r.value[x] = ""
            }, m(e.t("برداشتن", "Remove")), 9, wm)) : U("", !0)
          ]))), 256)),
          v("label", null, [
            ee(m(e.t("ترتیب", "Position")), 1),
            ce(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": $[21] || ($[21] = (x) => r.value.position = x),
              required: ""
            }, null, 512), [
              [
                je,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? U("", !0) : (d(), f("details", Cm, [
            v("summary", null, m(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (d(), f(F, null, se(D, (x, ne) => v("div", Sm, [
              G(wn, {
                modelValue: O.value[ne],
                "onUpdate:modelValue": (ye) => O.value[ne] = ye,
                label: x,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ce(v("input", {
                type: "time",
                "onUpdate:modelValue": (ye) => j.value[ne] = ye,
                "aria-label": x
              }, null, 8, $m), [
                [je, j.value[ne]]
              ])
            ])), 64))
          ])),
          v("label", xm, [
            ce(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": $[22] || ($[22] = (x) => r.value.published = x)
            }, null, 512), [
              [kl, r.value.published]
            ]),
            ee(m(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: h.value }, m(e.t("ذخیره تغییرها", "Save entry")), 9, Vm),
          !t && r.value.id && r.value.published && c.value !== "banner" ? (d(), f("a", {
            key: 7,
            href: ue(r.value),
            target: "_blank",
            rel: "noopener"
          }, m(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Pm)) : U("", !0),
          r.value.id ? (d(), f("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: h.value,
            onClick: $[23] || ($[23] = (x) => B(!0))
          }, m(e.t("حذف مورد", "Delete entry")), 9, Tm)) : U("", !0),
          v("p", Em, m(h.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, lm));
  }
}), Om = (e) => () => ae(so, { t: e, module: "content" }), Im = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Om
}, Symbol.toStringTag, { value: "Module" })), Am = nt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Um = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Am
}, Symbol.toStringTag, { value: "Module" })), Mm = nt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), Rm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mm
}, Symbol.toStringTag, { value: "Module" })), jm = nt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jm
}, Symbol.toStringTag, { value: "Module" })), Dm = nt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Lm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dm
}, Symbol.toStringTag, { value: "Module" })), qm = (e) => {
  const t = A(!1);
  return () => ae("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ae("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ae(io, { t: e }) : null
  ]);
}, Fm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qm
}, Symbol.toStringTag, { value: "Module" })), Bm = nt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), zm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bm
}, Symbol.toStringTag, { value: "Module" })), Hm = (e) => () => ae(Ha, { t: e, depth: 0, anchor: "locations" }), Km = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hm
}, Symbol.toStringTag, { value: "Module" })), Wm = nt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Jm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wm
}, Symbol.toStringTag, { value: "Module" })), Gm = (e) => () => ae(so, { t: e, module: "navigation" }), Xm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gm
}, Symbol.toStringTag, { value: "Module" })), Ym = nt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Zm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ym
}, Symbol.toStringTag, { value: "Module" })), Qm = nt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), _m = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qm
}, Symbol.toStringTag, { value: "Module" })), eh = nt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), th = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eh
}, Symbol.toStringTag, { value: "Module" })), lh = { class: "place-actions" }, nh = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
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
    ], o = A({});
    async function u(c) {
      var h, y;
      const p = new URLSearchParams();
      for (const g of c) !g.photo && !(g.id in o.value) && (o.value[g.id] = null, p.append("preview", g.id));
      if (p.size)
        try {
          const g = await fetch("/api/v1/catalog/variants?" + p);
          if (!g.ok) throw Error();
          for (const C of (await g.json()).rows) o.value[C.item.id] = ((y = (h = C.images) == null ? void 0 : h[0]) == null ? void 0 : y.url) || null;
        } catch {
        }
    }
    const r = ie(() => t.rows.map((c) => {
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
    return (c, p) => (d(), me(Yl, {
      "action-width": 110,
      onVisible: u,
      rows: r.value,
      columns: s,
      locale: le(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards", "list"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: fe(() => [
        G(qe, {
          class: "add-action",
          onClick: p[0] || (p[0] = (h) => l())
        }, {
          default: fe(() => [
            ee(m(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": fe(({ row: h }) => [
        v("span", {
          class: We(["state-chip", h.source.item.isActive && h.source.item.isSellable && h.stock > 0 ? "success" : "warning"])
        }, m(h.state), 3)
      ]),
      "cell-price": fe(({ value: h }) => [
        ee(m(le(a).format(h)), 1)
      ]),
      "cell-stock": fe(({ value: h }) => [
        ee(m(le(a).format(h)), 1)
      ]),
      actions: fe(({ row: h }) => [
        v("div", lh, [
          G(tl, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + h.title,
            onClick: (y) => c.$emit("edit", h.source)
          }, null, 8, ["label", "onClick"]),
          G(tl, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + h.title,
            onClick: (y) => c.$emit("remove", h.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function ah(e) {
  const t = A(""), l = A(), n = A([]), a = A([]), i = A(), s = A(""), o = A(!1);
  async function u(y) {
    if (!(o.value || !await nl(e("این قلم حذف شود؟ ", "Delete this item? ") + y.item.title + " · " + y.item.code))) {
      o.value = !0;
      try {
        const g = await fetch("/v1/api/Item/" + encodeURIComponent(y.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!g.ok) {
          s.value = g.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await r(), s.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        s.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        o.value = !1;
      }
    }
  }
  async function r() {
    const y = await fetch("/api/v1/catalog/variants");
    if (!y.ok) throw Error();
    const g = await y.json();
    n.value = g.rows, a.value = g.units;
  }
  function c() {
    var g;
    const y = location.hash.slice(1);
    if (y === "products" && (i.value = void 0), y.startsWith("products-edit-")) {
      i.value = n.value.find((E) => E.item.id === y.slice(14)), l.value = void 0, t.value = "";
      const C = i.value;
      C && !((g = C.images) != null && g.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(C.item.id)).then((E) => E.json()).then((E) => {
        var O, j, D;
        i.value === C && (t.value = ((D = (j = (O = E.rows[0]) == null ? void 0 : O.images) == null ? void 0 : j[0]) == null ? void 0 : D.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", c), window.addEventListener("product-created", async () => {
    try {
      await r(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), r().then(c).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function p(y) {
    y.preventDefault();
    const g = i.value;
    if (!g || o.value) return;
    const C = new FormData(y.target), E = (j) => C.get(j) === "" ? null : Number(C.get(j)), O = {
      Media: l.value,
      Revision: g.revision,
      Code: C.get("code"),
      Barcode: C.get("barcode") || null,
      IsActive: C.has("active"),
      IsSellable: C.has("sellable"),
      Price: E("price"),
      Stock: E("stock"),
      TaxRate: E("tax"),
      DutyRate: E("duty"),
      PrimaryUnitId: C.get("primary") || null,
      SecondaryUnitId: C.get("secondary") || null,
      UnitsRatio: E("ratio"),
      ConsumerFee: E("consumerFee"),
      Weight: E("weight"),
      Volume: E("volume")
    };
    o.value = !0;
    try {
      const j = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(O) });
      if (j.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!j.ok) throw Error();
      await r(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function h(y) {
    var j, D;
    const g = y.item, C = (T, W, J, _ = "number", ve = {}) => ae("label", [T, ae("input", { type: _, name: W, value: J, dir: "ltr", min: 0, step: "any", ...ve })]), E = (T, W, J) => ae("label", [T, ae("select", { name: W, value: (J == null ? void 0 : J.id) || "" }, [ae("option", { value: "" }, "—"), ...a.value.map((_) => ae("option", { value: _.id }, _.title))])]), O = (T, W, J) => ae("label", { class: "check" }, [ae("input", { type: "checkbox", name: T, checked: J }), W]);
    return ae("form", { key: g.id, onSubmit: p }, [
      ae("h2", g.title),
      t.value && !((j = l.value) != null && j.length) ? ae("img", { src: t.value, alt: g.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ae("div", { class: "gallery" }, (l.value ?? ((D = y.images) == null ? void 0 : D.map((T) => T.url)) ?? []).map((T, W, J) => ae("div", { key: T }, [
        ae("img", { src: T, alt: g.title, width: 72, height: 72 }),
        ae("button", { type: "button", class: "link", disabled: W === 0, onClick: () => l.value = [T, ...J.filter((_) => _ !== T)] }, e("تصویر اصلی", "Cover")),
        ae("button", { type: "button", class: "link", onClick: () => l.value = J.filter((_) => _ !== T) }, e("برداشتن", "Remove"))
      ]))),
      ae(Sn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (T) => {
        var J;
        const W = l.value ?? ((J = y.images) == null ? void 0 : J.map((_) => _.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...W, "/media/library/" + T]));
      } }),
      ae("div", { class: "pair" }, [C(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), C(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      ae("div", { class: "pair" }, [C(e("قیمت به ریال", "Price in IRR"), "price", y.price, "number", { required: !0, min: 1, step: 1 }), C(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      ae("div", { class: "pair" }, [E(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), E(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      ae("div", { class: "pair" }, [C(e("وزن", "Weight"), "weight", g.weight), C(e("حجم", "Volume"), "volume", g.volume)]),
      C(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", g.consumerFee),
      C(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      ae("div", { class: "pair" }, [C(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), C(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      ae("div", { class: "pair" }, [O("active", e("فعال", "Active"), g.isActive), O("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      ae("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ae("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ae("section", { id: "products" }, [
    s.value ? ae("p", { role: "status" }, s.value) : null,
    i.value ? h(i.value) : ae(nh, { rows: n.value, t: e, onRemove: u, onEdit: (y) => {
      s.value = "", location.hash = "products-edit-" + y.item.id;
    } })
  ]);
}
const ih = "after", sh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ah,
  placement: ih
}, Symbol.toStringTag, { value: "Module" })), oh = (e) => () => ae(Ha, { t: e, depth: 1, anchor: "provinces" }), uh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oh
}, Symbol.toStringTag, { value: "Module" })), rh = { id: "ratings" }, dh = ["disabled"], ch = { role: "status" }, fh = ["disabled", "onClick"], vh = ["disabled", "onClick"], mh = /* @__PURE__ */ Wt({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = A([]), l = A(!1), n = A("");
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
          const u = await fetch(o);
          if (!u.ok) throw Error();
          const r = await u.json();
          t.value = r, window.dispatchEvent(new CustomEvent("ratings-count", { detail: t.value.length })), t.value.length || (n.value = e.t("امتیازی در صف نیست.", "Queue empty."));
        } catch {
          n.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          l.value = !1;
        }
      }
    }
    return (i, s) => (d(), f("section", rh, [
      v("h2", null, m(e.t("بررسی امتیازها", "Rating moderation")), 1),
      v("button", {
        disabled: l.value,
        onClick: s[0] || (s[0] = (o) => a())
      }, m(e.t("دریافت امتیازها", "Load pending ratings")), 9, dh),
      v("p", ch, m(n.value), 1),
      (d(!0), f(F, null, se(t.value, (o, u) => (d(), f("div", {
        key: o.id
      }, [
        v("b", null, [
          ee(m(o.kind === "seller" ? e.t("فروشگاه", "Store") : o.kind === "product" ? e.t("کالا", "Product") : o.kind) + " · ", 1),
          v("bdi", null, m(o.key), 1),
          ee(" · " + m("★".repeat(o.stars)), 1)
        ]),
        v("button", {
          disabled: l.value,
          onClick: (r) => a(o.id, !0)
        }, m(e.t("انتشار", "Publish")), 9, fh),
        v("button", {
          disabled: l.value,
          onClick: (r) => a(o.id, !1)
        }, m(e.t("رد", "Decline")), 9, vh)
      ]))), 128))
    ]));
  }
}), hh = (e) => () => ae(mh, { t: e }), ph = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hh
}, Symbol.toStringTag, { value: "Module" })), gh = nt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), bh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gh
}, Symbol.toStringTag, { value: "Module" })), yh = { id: "reviews" }, kh = ["disabled"], wh = { role: "status" }, Ch = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, Sh = ["disabled", "onClick"], $h = ["disabled", "onClick"], xh = /* @__PURE__ */ Wt({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = A([]), l = A([]), n = A(!1), a = A("");
    async function i(s = "", o = !1) {
      if (!n.value) {
        n.value = !0, a.value = "";
        try {
          const u = "/checkout/api/moderation";
          if (s && !(await fetch(u + "/" + s, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: o })
          })).ok)
            throw Error();
          const r = await fetch(u);
          if (!r.ok) throw Error();
          const c = await r.json();
          t.value = c.reviews, l.value = c.items, window.dispatchEvent(new CustomEvent("reviews-count", { detail: t.value.length })), t.value.length || (a.value = e.t("صف بررسی خالی است.", "Queue empty."));
        } catch {
          a.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (s, o) => (d(), f("section", yh, [
      v("h2", null, m(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      v("button", {
        disabled: n.value,
        onClick: o[0] || (o[0] = (u) => i())
      }, m(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, kh),
      v("p", wh, m(a.value), 1),
      (d(!0), f(F, null, se(t.value, (u, r) => {
        var c, p;
        return d(), f("div", {
          key: u.id
        }, [
          v("b", null, m((c = l.value[r]) == null ? void 0 : c.name) + " · " + m((p = l.value[r]) == null ? void 0 : p.code), 1),
          v("p", Ch, m(u.text), 1),
          v("button", {
            disabled: n.value,
            onClick: (h) => i(u.id, !0)
          }, m(e.t("انتشار", "Publish")), 9, Sh),
          v("button", {
            disabled: n.value,
            onClick: (h) => i(u.id, !1)
          }, m(e.t("رد", "Decline")), 9, $h)
        ]);
      }), 128))
    ]));
  }
}), Vh = (e) => () => ae(xh, { t: e }), Ph = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vh
}, Symbol.toStringTag, { value: "Module" })), Th = nt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Eh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Th
}, Symbol.toStringTag, { value: "Module" })), Oh = { class: "term-tree" }, Ih = ["aria-expanded", "disabled", "aria-label", "onClick"], Ah = ["aria-pressed", "onClick"], Uh = { key: 0 }, Mh = { key: 0 }, Rh = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = A(""), n = A(/* @__PURE__ */ new Set()), a = ie(() => {
      const s = rt(l.value);
      function o(u, r) {
        return u.flatMap((c) => {
          const p = c.children || [], h = !!s || !n.value.has(c.id), y = h ? o(p, r + 1) : [];
          return s && !rt(c.name).includes(s) && !y.length ? [] : [{ ...c, depth: r, open: h, count: p.length }, ...y];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      n.value.delete(s) || n.value.add(s);
    }
    return (s, o) => (d(), f("div", Oh, [
      G(to, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (u) => l.value = u),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: fe(() => [
          G(Ye, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      v("ul", null, [
        (d(!0), f(F, null, se(a.value, (u) => (d(), f("li", {
          key: u.id,
          style: qt({ paddingInlineStart: Math.min(u.depth, 8) * 14 + "px" })
        }, [
          u.count ? (d(), f("button", {
            key: 0,
            type: "button",
            "aria-expanded": u.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + u.name,
            onClick: (r) => i(u.id)
          }, [
            G(Ye, {
              name: u.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, Ih)) : (d(), me(Ye, {
            key: 1,
            name: "tags",
            size: 15
          })),
          v("button", {
            type: "button",
            class: "tax-entry",
            "aria-pressed": u.id === e.selected,
            onClick: (r) => s.$emit("pick", u.id)
          }, [
            ee(m(u.name), 1),
            u.count ? (d(), f("small", Uh, m(u.count.toLocaleString("fa")), 1)) : U("", !0)
          ], 8, Ah)
        ], 4))), 128))
      ]),
      a.value.length ? U("", !0) : (d(), f("p", Mh, m(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, jh = ["disabled", "aria-pressed", "onClick"], Nh = {
  key: 0,
  role: "alert"
}, Dh = {
  key: 1,
  role: "status"
}, Lh = ["inert"], qh = { key: 0 }, Fh = { value: "" }, Bh = ["disabled", "value"], zh = {
  key: 1,
  class: "pair"
}, Hh = {
  key: 0,
  class: "tax-asset"
}, Kh = {
  key: 1,
  class: "tax-asset"
}, Wh = ["value"], Jh = { key: 0 }, Gh = { key: 1 }, Xh = ["aria-pressed", "onClick"], Yh = { key: 0 }, Zh = ["value"], Qh = { key: 0 }, _h = { key: 1 }, ep = ["value"], tp = ["onUpdate:modelValue"], lp = ["value"], np = ["onUpdate:modelValue", "inputmode"], ap = /* @__PURE__ */ Wt({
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
    ], n = A("category"), a = A([]), i = A([]), s = A(), o = A(""), u = A(!1), r = A(""), c = A(""), p = A(!1), h = A([]), y = A(), g = A(), C = A(""), E = A(""), O = ie(() => {
      const X = [];
      function B(ue, k) {
        for (const $ of ue) {
          const x = k + $.name;
          X.push({ id: $.id, name: x }), B($.children || [], x + " / ");
        }
      }
      return B(i.value, ""), X;
    }), j = ie(() => a.value.filter((X) => X.kind === "brand")), D = ie(() => a.value.filter((X) => X.kind === "attribute")), T = ie(
      () => n.value === "category" ? O.value : n.value === "brand" ? j.value : D.value
    );
    async function W(X, B = "GET", ue) {
      const k = await fetch("/api/v1/catalog/" + X, {
        method: B,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(ue),
        cache: "no-store"
      });
      if (!k.ok) throw k.status;
      if (k.status !== 204) return k.json();
    }
    async function J(X) {
      if (!u.value) {
        u.value = !0, r.value = "", c.value = "";
        try {
          await X();
        } catch (B) {
          c.value = B === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : B === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : B === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          u.value = !1;
        }
      }
    }
    async function _() {
      const X = await W("taxonomy");
      a.value = X.terms, i.value = X.tree, p.value = !0;
    }
    function ve(X = "") {
      var ue;
      const B = a.value.find((k) => k.id === X);
      s.value = B ? { ...B, parent: B.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((ue = B == null ? void 0 : B.options) == null ? void 0 : ue.join(`
`)) || "";
    }
    function pe(X) {
      J(async () => {
        n.value = X, s.value = void 0, y.value = void 0, g.value = void 0, await _(), X === "group" && await R("");
      });
    }
    function we() {
      J(async () => {
        const X = { ...s.value };
        X.kind === "attribute" && (X.options = X.type === "choice" ? o.value.split(/\r?\n/).map((B) => B.trim()).filter(Boolean) : []), await W(X.id ? "terms/" + X.id : "terms", X.id ? "PUT" : "POST", X), s.value = void 0, await _(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function oe() {
      const X = s.value;
      await nl(e.t("حذف شود؟ ", "Delete? ") + X.name) && J(async () => {
        await W("terms/" + X.id, "DELETE", { revision: X.revision }), s.value = void 0, await _(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function R(X) {
      const B = await W(
        "groups?" + (X ? "after=" + X + "&" : "") + "q=" + encodeURIComponent(C.value)
      );
      h.value = B, E.value = X, y.value = void 0, g.value = void 0;
    }
    function N(X) {
      J(async () => {
        const B = await W("groups/" + X.id);
        y.value = X, g.value = B;
      });
    }
    function q() {
      J(async () => {
        const X = g.value, B = Object.fromEntries(
          Object.entries(X.values).filter(([, ue]) => ue == null ? void 0 : ue.trim())
        );
        await W("groups/" + y.value.id, "PUT", {
          ...X,
          values: B,
          primary: X.categories.length === 1 ? X.categories[0] : X.categories.length ? X.primary : ""
        }), X.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (X, B) => {
      var ue;
      return d(), f("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: B[18] || (B[18] = (k) => {
          k.target.open && !p.value && pe("category");
        })
      }, [
        v("summary", null, m(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        v("nav", null, [
          (d(), f(F, null, se(t, ([k, $]) => v("button", {
            key: k,
            type: "button",
            disabled: u.value,
            "aria-pressed": n.value === k,
            onClick: (x) => pe(k)
          }, m($), 9, jh)), 64))
        ]),
        c.value ? (d(), f("p", Nh, m(c.value), 1)) : U("", !0),
        r.value ? (d(), f("p", Dh, m(r.value), 1)) : U("", !0),
        p.value ? (d(), f("div", {
          key: 2,
          class: "tax-grid",
          inert: u.value
        }, [
          n.value !== "group" ? (d(), f(F, { key: 0 }, [
            v("div", null, [
              v("button", {
                type: "button",
                class: "add-action",
                onClick: B[0] || (B[0] = (k) => ve())
              }, m(e.t("افزودن", "Add")), 1),
              (d(), me(Rh, {
                key: n.value,
                nodes: n.value === "category" ? i.value : T.value,
                selected: (ue = s.value) == null ? void 0 : ue.id,
                t: e.t,
                onPick: ve
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (d(), f("form", {
              key: s.value.id,
              onSubmit: xe(we, ["prevent"])
            }, [
              G(Le, {
                modelValue: s.value.name,
                "onUpdate:modelValue": B[1] || (B[1] = (k) => s.value.name = k),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              G(Le, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": B[2] || (B[2] = (k) => s.value.slug = k),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              G(Le, {
                modelValue: s.value.position,
                "onUpdate:modelValue": B[3] || (B[3] = (k) => s.value.position = k),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (d(), f("label", qh, [
                ee(m(e.t("والد", "Parent")), 1),
                ce(v("select", {
                  "onUpdate:modelValue": B[4] || (B[4] = (k) => s.value.parent = k)
                }, [
                  v("option", Fh, m(e.t("ریشه", "Root")), 1),
                  (d(!0), f(F, null, se(O.value, (k) => (d(), f("option", {
                    key: k.id,
                    disabled: k.id === s.value.id,
                    value: k.id
                  }, m(k.name), 9, Bh))), 128))
                ], 512), [
                  [Ke, s.value.parent]
                ])
              ])) : U("", !0),
              n.value !== "attribute" ? (d(), f("div", zh, [
                G(Le, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": B[5] || (B[5] = (k) => s.value.image = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                G(Le, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": B[6] || (B[6] = (k) => s.value.icon = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                G(Sn, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: B[7] || (B[7] = (k) => {
                    s.value && (s.value.image = k);
                  })
                }, null, 8, ["t", "label"]),
                G(Sn, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: B[8] || (B[8] = (k) => {
                    s.value && (s.value.icon = k);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (d(), f("small", Hh, "media/taxonomy/" + m(s.value.image) + ".webp", 1)) : U("", !0),
                s.value.icon ? (d(), f("small", Kh, "media/icons/" + m(s.value.icon) + ".webp", 1)) : U("", !0)
              ])) : (d(), f(F, { key: 2 }, [
                v("label", null, [
                  ee(m(e.t("نوع مقدار", "Value type")), 1),
                  ce(v("select", {
                    "onUpdate:modelValue": B[9] || (B[9] = (k) => s.value.type = k)
                  }, [
                    (d(), f(F, null, se(l, ([k, $]) => v("option", {
                      key: k,
                      value: k
                    }, m($), 9, Wh)), 64))
                  ], 512), [
                    [Ke, s.value.type]
                  ])
                ]),
                s.value.type === "choice" ? (d(), f("label", Jh, [
                  ee(m(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  ce(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": B[10] || (B[10] = (k) => o.value = k)
                  }, null, 512), [
                    [je, o.value]
                  ])
                ])) : U("", !0)
              ], 64)),
              v("button", null, m(e.t("ذخیره", "Save")), 1),
              s.value.id ? (d(), f("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: oe
              }, m(e.t("حذف", "Delete")), 1)) : U("", !0)
            ], 32)) : (d(), f("p", Gh, m(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (d(), f(F, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: B[12] || (B[12] = xe((k) => J(() => R("")), ["prevent"]))
              }, [
                G(Le, {
                  modelValue: C.value,
                  "onUpdate:modelValue": B[11] || (B[11] = (k) => C.value = k),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, m(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (d(!0), f(F, null, se(h.value, (k) => {
                  var $;
                  return d(), f("li", {
                    key: k.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": k.id === (($ = y.value) == null ? void 0 : $.id),
                      onClick: (x) => N(k)
                    }, m(k.name) + " · " + m(k.id), 9, Xh)
                  ]);
                }), 128))
              ]),
              h.value.length ? U("", !0) : (d(), f("p", Yh, m(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              E.value ? (d(), f("button", {
                key: 1,
                class: "link",
                onClick: B[13] || (B[13] = (k) => J(() => R("")))
              }, m(e.t("از ابتدا", "First page")), 1)) : U("", !0),
              h.value.length === 50 ? (d(), f("button", {
                key: 2,
                onClick: B[14] || (B[14] = (k) => J(() => R(h.value.at(-1).id)))
              }, m(e.t("ادامه", "More")), 1)) : U("", !0)
            ]),
            g.value && y.value ? (d(), f("form", {
              key: 0,
              onSubmit: xe(q, ["prevent"])
            }, [
              v("h2", null, m(y.value.name), 1),
              v("label", null, [
                ee(m(e.t("برند", "Brand")), 1),
                ce(v("select", {
                  "onUpdate:modelValue": B[15] || (B[15] = (k) => g.value.brand = k)
                }, [
                  B[19] || (B[19] = v("option", { value: "" }, "—", -1)),
                  (d(!0), f(F, null, se(j.value, (k) => (d(), f("option", {
                    key: k.id,
                    value: k.id
                  }, m(k.name), 9, Zh))), 128))
                ], 512), [
                  [Ke, g.value.brand]
                ])
              ]),
              O.value.length ? (d(), f("fieldset", Qh, [
                v("legend", null, m(e.t("دسته‌ها", "Categories")), 1),
                (d(!0), f(F, null, se(O.value, (k) => (d(), me(gl, {
                  key: k.id,
                  value: k.id,
                  modelValue: g.value.categories,
                  "onUpdate:modelValue": B[16] || (B[16] = ($) => g.value.categories = $)
                }, {
                  default: fe(() => [
                    ee(m(k.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : U("", !0),
              g.value.categories.length > 1 ? (d(), f("label", _h, [
                ee(m(e.t("دستهٔ اصلی", "Primary category")), 1),
                ce(v("select", {
                  required: "",
                  "onUpdate:modelValue": B[17] || (B[17] = (k) => g.value.primary = k)
                }, [
                  (d(!0), f(F, null, se(O.value.filter(
                    (k) => g.value.categories.includes(k.id)
                  ), (k) => (d(), f("option", {
                    key: k.id,
                    value: k.id
                  }, m(k.name), 9, ep))), 128))
                ], 512), [
                  [Ke, g.value.primary]
                ])
              ])) : U("", !0),
              (d(!0), f(F, null, se(D.value, (k) => (d(), f("label", {
                key: k.id
              }, [
                ee(m(k.name) + " ", 1),
                k.type === "choice" || k.type === "boolean" ? ce((d(), f("select", {
                  key: 0,
                  "onUpdate:modelValue": ($) => g.value.values[k.id] = $
                }, [
                  B[20] || (B[20] = v("option", { value: "" }, "—", -1)),
                  (d(!0), f(F, null, se(k.type === "choice" ? k.options : ["true", "false"], ($) => (d(), f("option", {
                    key: $,
                    value: $
                  }, m(k.type === "boolean" ? $ === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : $), 9, lp))), 128))
                ], 8, tp)), [
                  [Ke, g.value.values[k.id]]
                ]) : ce((d(), f("input", {
                  key: 1,
                  "onUpdate:modelValue": ($) => g.value.values[k.id] = $,
                  inputmode: k.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, np)), [
                  [je, g.value.values[k.id]]
                ])
              ]))), 128)),
              v("button", null, m(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : U("", !0)
          ], 64))
        ], 8, Lh)) : U("", !0)
      ], 32);
    };
  }
}), ip = (e) => () => ae(ap, { t: e }), sp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ip
}, Symbol.toStringTag, { value: "Module" })), op = nt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), up = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: op
}, Symbol.toStringTag, { value: "Module" })), rp = { class: "home-editor" }, dp = ["disabled"], cp = ["onUpdate:modelValue"], fp = ["onUpdate:modelValue"], vp = { key: 0 }, mp = ["onUpdate:modelValue", "required"], hp = { value: "" }, pp = ["value"], gp = ["value"], bp = ["disabled", "onClick"], yp = ["disabled", "onClick"], kp = ["onClick"], wp = ["disabled", "onClick"], Cp = ["onClick"], Sp = ["value"], $p = ["disabled"], xp = { role: "status" }, Vp = ["disabled"], Ri = "/api/v1/themes/home", Pp = /* @__PURE__ */ Wt({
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
    }, l = A(), n = A([]), a = A("banner"), i = A(""), s = A(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, p] = await Promise.all([
          fetch(Ri),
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
    async function u() {
      s.value = !0;
      try {
        const c = await fetch(Ri, {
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
    function r(c, p) {
      const h = l.value.sections;
      h.splice(c + p, 0, h.splice(c, 1)[0]);
    }
    return Nt(o), (c, p) => (d(), f("details", rp, [
      v("summary", null, m(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, m(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (d(), f("form", {
        key: 0,
        onSubmit: xe(u, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (d(!0), f(F, null, se(l.value.sections, (h, y) => (d(), f("div", {
            key: y,
            class: "section-row"
          }, [
            v("strong", null, m(y + 1) + " · " + m(t[h.kind]), 1),
            v("label", null, [
              ee(m(e.t("عنوان دلخواه", "Heading")), 1),
              ce(v("input", {
                "onUpdate:modelValue": (g) => h.heading = g,
                maxlength: "90"
              }, null, 8, cp), [
                [je, h.heading]
              ])
            ]),
            v("label", null, [
              ee(m(h.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ce(v("input", {
                type: "number",
                "onUpdate:modelValue": (g) => h.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, fp), [
                [
                  je,
                  h.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(h.kind) ? (d(), f("label", vp, [
              ee(m(e.t("منبع", "Source")) + " ", 1),
              ce(v("select", {
                "onUpdate:modelValue": (g) => h.target = g,
                required: h.kind === "showcase"
              }, [
                v("option", hp, m(h.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (d(!0), f(F, null, se(n.value.filter(
                  (g) => g.kind === (h.kind === "showcase" ? "collection" : h.kind)
                ), (g) => (d(), f("option", {
                  key: g.id,
                  value: g.id
                }, m(g.title), 9, pp))), 128)),
                h.target && !n.value.some((g) => g.id === h.target) ? (d(), f("option", {
                  key: 0,
                  value: h.target,
                  disabled: ""
                }, m(e.t("حذف شده", "Deleted")), 9, gp)) : U("", !0)
              ], 8, mp), [
                [Ke, h.target]
              ])
            ])) : U("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (g) => r(y, -1)
              }, m(e.t("بالاتر", "Up")), 9, bp),
              v("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (g) => r(y, 1)
              }, m(e.t("پایین‌تر", "Down")), 9, yp),
              h.kind !== "products" ? (d(), f(F, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => h.hidden = !h.hidden
                }, m(h.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, kp),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(y + 1, 0, { ...h })
                }, m(e.t("تکثیر", "Duplicate")), 9, wp),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(y, 1)
                }, m(e.t("حذف", "Delete")), 9, Cp)
              ], 64)) : U("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            ee(m(e.t("بخش جدید", "New section")), 1),
            ce(v("select", {
              "onUpdate:modelValue": p[0] || (p[0] = (h) => a.value = h)
            }, [
              (d(!0), f(F, null, se(Object.keys(t).filter((h) => h !== "products"), (h) => (d(), f("option", {
                key: h,
                value: h
              }, m(t[h]), 9, Sp))), 128))
            ], 512), [
              [Ke, a.value]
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
            }, m(e.t("افزودن بخش", "Add section")), 9, $p),
            v("button", null, m(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, dp)
      ], 32)) : U("", !0),
      v("p", xp, m(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, m(e.t("بازخوانی", "Reload")), 9, Vp)
    ]));
  }
}), Tp = { class: "theme-panel" }, Ep = ["disabled"], Op = { role: "status" }, Ip = { key: 0 }, Ap = ["href"], Up = ["disabled"], Mp = ["disabled", "onClick"], ji = "/api/v1/themes", Rp = /* @__PURE__ */ Wt({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = A(), l = A(!1), n = A(""), a = A(), i = ie(() => {
      var r;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((r = t.value) == null ? void 0 : r.themes) ?? []
      ];
    });
    async function s() {
      const r = await fetch(ji);
      if (!r.ok) throw Error();
      t.value = await r.json();
    }
    async function o(r, c) {
      var p;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (r !== void 0) {
            const h = await fetch(ji + r, {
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
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), c && a.value && (a.value = void 0);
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
    function u() {
      const r = a.value;
      r && o("", r);
    }
    return Nt(() => o()), (r, c) => (d(), f("div", Tp, [
      G(Pp, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: xe(u, ["prevent"])
      }, [
        G(za, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (p) => a.value = p),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, m(e.t("نصب قالب", "Install theme")), 9, Ep)
      ], 32),
      v("p", Op, m(n.value), 1),
      t.value ? (d(!0), f(F, { key: 0 }, se(i.value, (p) => (d(), f("div", {
        class: "theme-version",
        key: p.id
      }, [
        v("strong", null, [
          v("bdi", null, m(p.name), 1),
          c[3] || (c[3] = ee()),
          v("bdi", null, m(p.version), 1)
        ]),
        t.value.active === p.id ? (d(), f("small", Ip, m(e.t("فعال", "Active")), 1)) : U("", !0),
        v("a", {
          href: "/?theme_preview=" + p.id,
          target: "_blank",
          rel: "noopener"
        }, m(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Ap),
        t.value.previous === p.id ? (d(), f("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (h) => o("/rollback"))
        }, m(e.t("بازگشت به این نسخه", "Restore this version")), 9, Up)) : t.value.active !== p.id ? (d(), f("button", {
          key: 2,
          disabled: l.value,
          onClick: (h) => o("/" + p.id + "/activate")
        }, m(e.t("فعال‌سازی", "Activate")), 9, Mp)) : U("", !0)
      ]))), 128)) : l.value ? U("", !0) : (d(), f("button", {
        key: 1,
        onClick: c[2] || (c[2] = (p) => o())
      }, m(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), jp = (e) => {
  const t = A(!1);
  return () => ae("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ae("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ae(Rp, { t: e }) : null
  ]);
}, Np = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jp
}, Symbol.toStringTag, { value: "Module" })), Dp = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Vv, "./pages/cities.ts": Av, "./pages/connections.ts": Mv, "./pages/content.ts": Im, "./pages/coupons.ts": Um, "./pages/customers.ts": Rm, "./pages/inventory.ts": Nm, "./pages/invoices.ts": Lm, "./pages/library.ts": Fm, "./pages/licenses.ts": zm, "./pages/locations.ts": Km, "./pages/messages.ts": Jm, "./pages/navigation.ts": Xm, "./pages/orders.ts": Zm, "./pages/payments.ts": _m, "./pages/popular.ts": th, "./pages/products.ts": sh, "./pages/provinces.ts": uh, "./pages/ratings.ts": ph, "./pages/referrals.ts": bh, "./pages/reviews.ts": Ph, "./pages/support.ts": Eh, "./pages/taxonomy.ts": sp, "./pages/team.ts": up, "./pages/themes.ts": Np });
function Lp(e, t) {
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
  for (const u of e) {
    const r = Dp["./pages/" + u + ".ts"];
    if (!r) continue;
    const c = r.placement === "after" ? i : a, p = n[u];
    p && !l.includes("owner") && !l.includes(p[0] + ".write") ? c.push(nt(p[0], u, p[1], p[2], p[3])(t)) : c.push(r.default(t));
  }
  return { before: a, after: i };
}
const qp = { class: "dash-title" }, Fp = {
  key: 0,
  href: "#orders"
}, Bp = { key: 0 }, zp = { class: "metrics" }, Hp = ["href"], Kp = { class: "plots" }, Wp = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Jp = ["points"], Gp = ["cx", "cy"], Xp = { class: "ring" }, Yp = { viewBox: "0 0 100 100" }, Zp = ["stroke-dasharray"], Qp = { class: "key" }, _p = { class: "latest" }, eg = { href: "#orders" }, tg = { key: 1 }, lg = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = A(), n = A(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => a.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), u = ie(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), r = ie(() => u.value.filter((y) => y.closed).length), c = ie(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(u.value.reduce((y, g) => y + (g.netPrice ?? g.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        a.format(u.value.length - r.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        a.format(r.value)
      ]
    ]), p = ie(() => {
      const y = u.value.slice().reverse().map((C) => C.netPrice ?? C.price), g = Math.max(1, ...y);
      return y.map((C, E) => [
        y.length === 1 ? 300 : 10 + 580 * E / (y.length - 1),
        140 - 125 * C / g
      ]);
    });
    async function h() {
      n.value = !1;
      try {
        l.value = await Ct("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Nt(() => {
      e.pages.has("orders") && h();
    }), (y, g) => (d(), f(F, null, [
      v("div", qp, [
        v("div", null, [
          v("h1", null, m(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          v("small", null, m(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + m(le(t)), 1)
        ]),
        e.pages.has("orders") ? (d(), f("a", Fp, m(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : U("", !0)
      ]),
      n.value ? (d(), f("p", Bp, [
        ee(m(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        v("button", { onClick: h }, m(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (d(), f(F, { key: 1 }, [
        v("div", zp, [
          (d(!0), f(F, null, se(c.value, ([C, E, O]) => (d(), f("article", { key: C }, [
            (d(), f("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + C
              }, null, 8, Hp)
            ])),
            ee(m(E), 1),
            v("strong", null, m(O), 1)
          ]))), 128))
        ]),
        u.value.length ? (d(), f(F, { key: 0 }, [
          v("div", Kp, [
            v("article", null, [
              v("h2", null, m(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, m(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (d(), f("svg", Wp, [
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
                }, null, 8, Jp),
                (d(!0), f(F, null, se(p.value, ([C, E]) => (d(), f("circle", {
                  key: C,
                  cx: C,
                  cy: E,
                  r: "5",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, Gp))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, m(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", Xp, [
                (d(), f("svg", Yp, [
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
                    "stroke-dasharray": r.value * 100 / u.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, Zp)
                ])),
                v("b", null, m(le(a).format(u.value.length)), 1)
              ]),
              v("div", Qp, m(e.t("باز", "Open")) + " " + m(le(a).format(u.value.length - r.value)) + " · " + m(e.t("بسته", "Closed")) + " " + m(le(a).format(r.value)), 1)
            ])
          ]),
          v("article", _p, [
            v("h2", null, m(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (d(!0), f(F, null, se([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (C) => (d(), f("th", { key: C }, m(C), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (d(!0), f(F, null, se(u.value.slice(0, 6), (C) => (d(), f("tr", {
                  key: C.id
                }, [
                  v("td", null, [
                    v("a", eg, [
                      v("bdi", null, m(C.number || C.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, m(le(o).format(new Date(C.date))), 1),
                  v("td", null, m(s(C.netPrice ?? C.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: We({ closed: C.closed })
                    }, m(C.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (d(), f("article", tg, m(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : U("", !0)
    ], 64));
  }
}, { mode: Ka, unit: ng, name: ag } = document.body.dataset, Yt = Ka === "setup", ct = Ka === "admin", Kl = A(document.documentElement.lang), ge = (e, t) => Kl.value === "fa" ? e : t, Dl = A(""), $n = A(!1), Wa = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Zt = A([Wa()]), xn = A(ng || "IRT");
function Pt(e, t, l = "text", n = {}) {
  return ae("label", [e, ae("input", { name: t, type: l, required: !0, ...n })]);
}
async function ba(e, t) {
  var l;
  $n.value = !0, Dl.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (Zt.value = [Wa()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (ct && n.status === 401) {
      location.reload();
      return;
    }
    Dl.value = n.status === 429 ? ge("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : ct ? ge("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : ge("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Dl.value = ge("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    $n.value = !1;
  }
}
function ig(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (ct) {
    const l = Zt.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (xn.value === "IRT" ? 10 : 1) }));
    return ba("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  ba(Yt ? "/setup" : "/login", Object.fromEntries(t));
}
function ta(e, t, l, n, a) {
  return ae("label", [e, ae("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ae("option", { value: i }, s)))]);
}
const sg = () => xn.value === "IRT" ? ge("تومان", "Toman") : ge("ریال", "Rial"), sl = document.querySelector("#workspace-search");
var Ni, Di;
const bl = new Set((Di = (Ni = document.getElementById("app")) == null ? void 0 : Ni.dataset.pages) == null ? void 0 : Di.trim().split(/\s+/));
var Li, qi;
const ya = ((qi = (Li = document.getElementById("app")) == null ? void 0 : Li.dataset.grants) == null ? void 0 : qi.split(" ")) || [], og = ya.includes("owner") || ya.includes("catalog.write");
function oo(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var r;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), u = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((r = i.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((c) => n.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: u.map((c) => c.text).join(" "),
      controls: o,
      references: u
    };
  });
  Dn(Jc, { rows: a, t: ge }).mount(e);
}
Ka === "guides" ? oo(document.querySelector(".module-index")) : Dn({ setup() {
  const e = Lp(bl, ge);
  return () => [...e.before.map((t) => t()), ct && (!bl.has("products") || !og) ? null : ae("form", { id: ct ? "products-new" : void 0, class: ct ? "create-product" : "access-form", onSubmit: ig }, [
    ae("small", Yt ? "CARVANAK   /   01" : ag),
    ae("h1", ct ? ge("افزودن کالا", "New product") : Yt ? ge("فروشگاه‌تان را بسازید", "Create your store") : ge("ورود مدیر", "Admin sign in")),
    ...Yt ? [
      ta(ge("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Kl.value, (t) => {
        Kl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Pt(ge("نام فروشگاه", "Store name"), "Name"),
      ae("div", { class: "pair" }, [ta(ge("نوع فروشگاه", "Store type"), "Kind", [["physical", ge("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), ta(ge("واحد نمایش", "Display currency"), "Unit", [["IRT", ge("تومان", "Toman")], ["IRR", ge("ریال", "Rial")]], xn.value, (t) => xn.value = t)]),
      Pt(ge("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...ct ? [
      ae("a", { href: "#products" }, ge("بازگشت به کالاها", "Back to products")),
      Pt(ge("نام کالا", "Product name"), "Name"),
      ...Zt.value.map((t, l) => ae("fieldset", { key: l }, [
        ae("legend", ge("قلم ", "Item ") + (l + 1)),
        ae("div", { class: "pair" }, [Pt(ge("رنگ", "Color"), "color" + l, "text", { required: !1 }), Pt(ge("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ae("div", { class: "pair" }, [Pt(ge("قیمت", "Price") + " (" + sg() + ")", "price" + l, "number", { min: 1 }), Pt(ge("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ae("button", { type: "button", class: "link", disabled: Zt.value.length >= 100, onClick: () => Zt.value.push(Wa()) }, ge("+ افزودن تنوع", "+ Add variant")),
      Zt.value.length > 1 ? ae("button", { type: "button", class: "link", onClick: () => Zt.value.pop() }, ge("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Pt(ge("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Pt(Yt ? ge("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : ge("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Yt ? "new-password" : "current-password" })],
    Dl.value ? ae("span", { role: "alert" }, Dl.value) : null,
    ae("button", { disabled: $n.value }, $n.value ? "…" : ct ? ge("انتشار کالا", "Publish product") : Yt ? ge("ساخت فروشگاه", "Create store") : ge("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function ka() {
  const e = location.hash.slice(1);
  if (!ct || !bl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
ct && (ka(), window.addEventListener("hashchange", ka));
var Fi;
if (ct) {
  let e = function() {
    p.close(), y.matches ? p.append(i) : C.after(i), h.setAttribute("aria-expanded", String(!y.matches && !document.body.classList.contains("nav-small")));
  }, t = function(oe, R, N) {
    oe.title = N, oe.setAttribute("aria-label", N), oe.classList.add("head-icon"), oe.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + R + '"/></svg>';
  }, l = function(oe) {
    document.body.classList.toggle("dark", oe), T.setAttribute("aria-pressed", String(oe)), T.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (oe ? "sun" : "moon") + '"/></svg>';
  }, n = function(oe, R) {
    const N = document.createElement("a");
    N.href = R, N.textContent = oe, ve.append(N);
  }, a = function() {
    const oe = location.hash.slice(1), R = pe && /^reference-[a-z]+$/.test(oe) ? oe.slice(10) : "", N = R ? "reference" : oe.startsWith("products-edit-") ? "products" : oe, q = [...W.children].find((k) => k.id === N && N);
    for (const k of W.children) k.classList.toggle("current-page", k === q);
    document.body.classList.toggle("focused", !!q), ve.replaceChildren(), _.replaceChildren();
    const X = N === "products-new" ? "products" : N, B = [...i.querySelectorAll("a")].find((k) => k.hash === "#" + X), ue = B == null ? void 0 : B.dataset.module;
    if (q && (n(ge("پیشخوان", "Overview"), "#overview"), B && n(B.textContent || "", B.hash), pe && ue && (n("Scalar", "#reference-" + ue), n("OpenAPI", "/admin/docs/" + ue + "/openapi.json")), N === "registry" && we(), R)) {
      n(ge("ماژول‌ها", "Modules"), "#registry"), n("OpenAPI", "/admin/docs/" + R + "/openapi.json");
      const k = document.createElement("iframe");
      k.title = "Scalar · " + R, k.src = "/admin/docs/" + R + "?panel=1", _.append(k);
    }
    window.scrollTo(0, 0), c(q ? "#" + X : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = ge("پیشخوان", "Overview"), i.prepend(o);
  const u = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  u && i.append(u), r && i.append(r), (Fi = s.querySelector(".brand svg")) == null || Fi.remove();
  const c = ro(i, sl, ge, "carvanak.nav.v1"), p = document.createElement("dialog");
  p.className = "nav-drawer", p.setAttribute("aria-label", ge("منوی مدیریت", "Management menu"));
  const h = document.createElement("button");
  h.type = "button", h.className = "nav-toggle", h.setAttribute("aria-label", ge("منوی مدیریت", "Management menu")), h.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const y = matchMedia("(max-width:1050px)"), g = document.createElement("button");
  g.textContent = ge("بستن منو", "Close menu"), g.onclick = () => p.close(), p.append(g);
  const C = document.createComment("workspace");
  i.before(C), document.body.append(p), s.prepend(h), e(), y.addEventListener("change", e), h.onclick = () => {
    y.matches ? (p.showModal(), h.setAttribute("aria-expanded", "true")) : h.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, p.onclose = () => {
    y.matches && h.setAttribute("aria-expanded", "false");
  }, p.onclick = (oe) => {
    oe.target === p && p.close();
  }, sl.addEventListener("input", () => {
    y.matches && sl.value && !p.open && (p.showModal(), h.setAttribute("aria-expanded", "true"), p.prepend(sl.closest(".admin-search")), sl.focus());
  }), p.addEventListener("close", () => {
    p.querySelector(".admin-search") && h.after(sl.closest(".admin-search"));
  });
  for (const oe of i.querySelectorAll("a"))
    oe.title = oe.textContent || "", oe.addEventListener("click", () => {
      p.close(), location.hash === oe.hash && ka();
    });
  const E = document.createElement("button");
  E.className = "sign-out", E.textContent = ge("خروج", "Sign out"), E.onclick = async () => {
    E.disabled = !0, await ba("/logout", {}), E.disabled = !1;
  }, t(E, "log-out", E.textContent);
  const O = s.querySelector('a[href="/"]:not(.brand)');
  if (O && t(O, "globe", O.textContent), bl.has("messages")) {
    const oe = document.createElement("a");
    oe.href = "#messages", t(oe, "bell", ge("اعلان‌ها", "Notifications")), s.append(oe);
    const R = document.createElement("details");
    R.className = "head-queue";
    const N = document.createElement("summary");
    t(N, "bell", ge("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const q = document.createElement("div");
    q.append(oe), oe.textContent = ge("مدیریت اعلان‌ها", "Manage notifications"), oe.className = "", R.append(N, q), s.append(R);
    const X = document.createElement("small");
    N.append(X);
    const B = /* @__PURE__ */ new Map(), ue = (k, $) => {
      B.set(k, $);
      const x = [...B.values()].reduce((ne, ye) => ne + ye, 0);
      X.hidden = !x, X.textContent = x.toLocaleString(Kl.value), N.setAttribute("aria-label", ge("اعلان‌ها، در انتظار بررسی ", "Notifications, pending ") + X.textContent);
    };
    X.hidden = !0;
    for (const [k, $, x] of [["reviews", "/checkout/api/moderation", ge("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", ge("امتیازها", "Ratings")]]) {
      if (!bl.has(k)) continue;
      const ne = document.createElement("a");
      ne.href = "#" + k, ne.textContent = x, q.append(ne);
      const ye = (Ne) => {
        ue(k, Ne), ne.textContent = x + " · " + Ne.toLocaleString(Kl.value);
      };
      fetch($).then((Ne) => Ne.ok ? Ne.json() : null).then((Ne) => {
        Ne && ye((Ne.reviews || Ne).length);
      }).catch(() => {
      }), window.addEventListener(k + "-count", (Ne) => ye(Ne.detail));
    }
    q.onclick = () => R.open = !1, document.addEventListener("pointerdown", (k) => {
      R.contains(k.target) || (R.open = !1);
    }), R.onkeydown = (k) => {
      k.key === "Escape" && (R.open = !1, N.focus());
    };
  }
  s.append(E);
  const j = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const oe of i.querySelectorAll("a")) {
    const R = oe.hash.slice(1);
    oe.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (j[R] || "layers") + '"/></svg>');
  }
  const D = document.querySelector(".admin-search");
  D.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), h.after(D);
  const T = document.createElement("button");
  T.type = "button", T.setAttribute("aria-label", ge("تغییر روشنایی", "Toggle theme")), T.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(T), Dn(lg, { pages: bl, t: ge }).mount("#overview");
  const W = document.getElementById("app"), J = document.createElement("section");
  J.className = "module-index", J.id = "registry";
  const _ = document.createElement("section");
  _.id = "reference";
  const ve = document.createElement("nav");
  ve.className = "page-tools";
  const pe = ya.includes("owner");
  pe && W.append(J, _), W.before(ve), J.addEventListener("click", (oe) => {
    const R = oe.target.closest("a");
    R && /^[/]admin[/]docs[/][a-z]+$/.test(R.pathname) && !oe.ctrlKey && !oe.metaKey && (oe.preventDefault(), location.hash = "reference-" + R.pathname.split("/").pop());
  });
  async function we() {
    if (!J.hasChildNodes()) {
      J.textContent = ge("در حال دریافت…", "Loading…");
      try {
        const oe = await fetch("/admin/modules");
        if (!oe.ok) throw Error();
        const R = new DOMParser().parseFromString(await oe.text(), "text/html").querySelector(".module-index");
        if (!R) throw Error();
        oo(J, R);
      } catch {
        J.textContent = ge("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  a(), window.addEventListener("hashchange", a);
}
var Bi;
ct && ((Bi = document.getElementById("app")) == null || Bi.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
