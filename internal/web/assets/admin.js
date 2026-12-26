function vt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Qs = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers locations support messages reviews ratings"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses"]
];
function eo(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((m) => m.hash !== "#overview"));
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
    var y, k;
    const m = vt(t.value);
    for (const w of a) w.hidden = !vt(w.textContent + " " + w.hash + (w.hash === "#support" ? " تیکت" : "") + " " + (((k = (y = w.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : k.textContent) || "")).includes(m);
    for (const w of i)
      w.hidden = !w.querySelector("a:not([hidden])"), w.open = m ? !w.hidden : !!o[w.dataset.group] || !!w.querySelector("[aria-current]");
    d.textContent = a.some((w) => !w.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [m, y, k] of [...Qs, ["سایر", "Other", ""]]) {
    const w = [...s].filter((le) => !k || k.split(" ").includes(le.hash.slice(1)));
    if (!w.length) continue;
    const U = document.createElement("details"), N = document.createElement("summary");
    U.dataset.group = y, N.textContent = l(m, y), U.append(N, ...w);
    for (const le of w) s.delete(le);
    U.open = o[y] ?? i.length === 0, o[y] = U.open, N.addEventListener("click", () => {
      vt(t.value) || (o[y] = !U.open, r());
    }), i.push(U), e.append(U);
  }
  const d = document.createElement("span");
  d.className = "search-empty", d.setAttribute("role", "status"), e.append(d);
  const g = () => {
    t.value = "", u();
  };
  t.addEventListener("input", u), t.addEventListener("keydown", (m) => {
    var y;
    m.isComposing || (m.key === "Escape" && g(), m.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const m of a) m.addEventListener("click", g);
  return function(y) {
    for (const k of a)
      if (k.hash === y) {
        k.setAttribute("aria-current", "page");
        const w = k.closest("details");
        w && (w.open = !0), e.clientHeight && (e.scrollTop += k.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else k.removeAttribute("aria-current");
  };
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ma(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Te = {}, il = [], Ct = () => {
}, ji = () => !1, bn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ha = (e) => e.startsWith("onUpdate:"), Ke = Object.assign, pa = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, to = Object.prototype.hasOwnProperty, Ve = (e, t) => to.call(e, t), ve = Array.isArray, sl = (e) => jl(e) === "[object Map]", hl = (e) => jl(e) === "[object Set]", Ba = (e) => jl(e) === "[object Date]", ge = (e) => typeof e == "function", _e = (e) => typeof e == "string", gt = (e) => typeof e == "symbol", Ee = (e) => e !== null && typeof e == "object", Ni = (e) => (Ee(e) || ge(e)) && ge(e.then) && ge(e.catch), Di = Object.prototype.toString, jl = (e) => Di.call(e), lo = (e) => jl(e).slice(8, -1), _i = (e) => jl(e) === "[object Object]", ga = (e) => _e(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Cl = /* @__PURE__ */ ma(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), kn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, no = /-\w/g, ut = kn(
  (e) => e.replace(no, (t) => t.slice(1).toUpperCase())
), ao = /\B([A-Z])/g, Rt = kn(
  (e) => e.replace(ao, "-$1").toLowerCase()
), wn = kn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Un = kn(
  (e) => e ? `on${wn(e)}` : ""
), it = (e, t) => !Object.is(e, t), Gl = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, qi = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, ln = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let za;
const Cn = () => za || (za = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function dl(e) {
  if (ve(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = _e(n) ? ro(n) : dl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (_e(e) || Ee(e))
    return e;
}
const io = /;(?![^(]*\))/g, so = /:([^]+)/, oo = /\/\*[^]*?\*\//g;
function ro(e) {
  const t = {};
  return e.replace(oo, "").split(io).forEach((l) => {
    if (l) {
      const n = l.split(so);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Qe(e) {
  let t = "";
  if (_e(e))
    t = e;
  else if (ve(e))
    for (let l = 0; l < e.length; l++) {
      const n = Qe(e[l]);
      n && (t += n + " ");
    }
  else if (Ee(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const uo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", co = /* @__PURE__ */ ma(uo);
function Li(e) {
  return !!e || e === "";
}
function fo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = Qt(e[n], t[n]);
  return l;
}
function Qt(e, t) {
  if (e === t) return !0;
  let l = Ba(e), n = Ba(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = gt(e), n = gt(t), l || n)
    return e === t;
  if (l = ve(e), n = ve(t), l || n)
    return l && n ? fo(e, t) : !1;
  if (l = Ee(e), n = Ee(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), r = t.hasOwnProperty(s);
      if (o && !r || !o && r || !Qt(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ya(e, t) {
  return e.findIndex((l) => Qt(l, t));
}
const Fi = (e) => !!(e && e.__v_isRef === !0), h = (e) => _e(e) ? e : e == null ? "" : ve(e) || Ee(e) && (e.toString === Di || !ge(e.toString)) ? Fi(e) ? h(e.value) : JSON.stringify(e, Bi, 2) : String(e), Bi = (e, t) => Fi(t) ? Bi(e, t.value) : sl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[Mn(n, i) + " =>"] = a, l),
    {}
  )
} : hl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => Mn(l))
} : gt(t) ? Mn(t) : Ee(t) && !ve(t) && !_i(t) ? String(t) : t, Mn = (e, t = "") => {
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
let lt;
class vo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = lt, !t && lt && (this.index = (lt.scopes || (lt.scopes = [])).push(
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
      const l = lt;
      try {
        return lt = this, t();
      } finally {
        lt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = lt, lt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (lt = this.prevScope, this.prevScope = void 0);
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
function mo() {
  return lt;
}
let Re;
const Rn = /* @__PURE__ */ new WeakSet();
class zi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, lt && lt.active && lt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Rn.has(this) && (Rn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ki(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ha(this), Wi(this);
    const t = Re, l = pt;
    Re = this, pt = !0;
    try {
      return this.fn();
    } finally {
      Ji(this), Re = t, pt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        wa(t);
      this.deps = this.depsTail = void 0, Ha(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Rn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Wn(this) && this.run();
  }
  get dirty() {
    return Wn(this);
  }
}
let Hi = 0, $l, Sl;
function Ki(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Sl, Sl = e;
    return;
  }
  e.next = $l, $l = e;
}
function ba() {
  Hi++;
}
function ka() {
  if (--Hi > 0)
    return;
  if (Sl) {
    let t = Sl;
    for (Sl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; $l; ) {
    let t = $l;
    for ($l = void 0; t; ) {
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
function Wi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ji(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), wa(n), ho(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function Wn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Gi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Gi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Al) || (e.globalVersion = Al, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Wn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Re, n = pt;
  Re = e, pt = !0;
  try {
    Wi(e);
    const a = e.fn(e._value);
    (t.version === 0 || it(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Re = l, pt = n, Ji(e), e.flags &= -3;
  }
}
function wa(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      wa(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function ho(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let pt = !0;
const Xi = [];
function Et() {
  Xi.push(pt), pt = !1;
}
function Ut() {
  const e = Xi.pop();
  pt = e === void 0 ? !0 : e;
}
function Ha(e) {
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
let Al = 0;
class po {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class $n {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Re || !pt || Re === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Re)
      l = this.activeLink = new po(Re, this), Re.deps ? (l.prevDep = Re.depsTail, Re.depsTail.nextDep = l, Re.depsTail = l) : Re.deps = Re.depsTail = l, Yi(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = Re.depsTail, l.nextDep = void 0, Re.depsTail.nextDep = l, Re.depsTail = l, Re.deps === l && (Re.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Al++, this.notify(t);
  }
  notify(t) {
    ba();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      ka();
    }
  }
}
function Yi(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Yi(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Jn = /* @__PURE__ */ new WeakMap(), Yt = Symbol(
  ""
), Gn = Symbol(
  ""
), Il = Symbol(
  ""
);
function We(e, t, l) {
  if (pt && Re) {
    let n = Jn.get(e);
    n || Jn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new $n()), a.map = n, a.key = l), a.track();
  }
}
function Ot(e, t, l, n, a, i) {
  const s = Jn.get(e);
  if (!s) {
    Al++;
    return;
  }
  const o = (r) => {
    r && r.trigger();
  };
  if (ba(), t === "clear")
    s.forEach(o);
  else {
    const r = ve(e), u = r && ga(l);
    if (r && l === "length") {
      const d = Number(n);
      s.forEach((g, m) => {
        (m === "length" || m === Il || !gt(m) && m >= d) && o(g);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Il)), t) {
        case "add":
          r ? u && o(s.get("length")) : (o(s.get(Yt)), sl(e) && o(s.get(Gn)));
          break;
        case "delete":
          r || (o(s.get(Yt)), sl(e) && o(s.get(Gn)));
          break;
        case "set":
          sl(e) && o(s.get(Yt));
          break;
      }
  }
  ka();
}
function el(e) {
  const t = Pe(e);
  return t === e ? t : (We(t, "iterate", Il), mt(e) ? t : t.map(ze));
}
function Sn(e) {
  return We(e = Pe(e), "iterate", Il), e;
}
const go = {
  __proto__: null,
  [Symbol.iterator]() {
    return jn(this, Symbol.iterator, ze);
  },
  concat(...e) {
    return el(this).concat(
      ...e.map((t) => ve(t) ? el(t) : t)
    );
  },
  entries() {
    return jn(this, "entries", (e) => (e[1] = ze(e[1]), e));
  },
  every(e, t) {
    return Tt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Tt(this, "filter", e, t, (l) => l.map(ze), arguments);
  },
  find(e, t) {
    return Tt(this, "find", e, t, ze, arguments);
  },
  findIndex(e, t) {
    return Tt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Tt(this, "findLast", e, t, ze, arguments);
  },
  findLastIndex(e, t) {
    return Tt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Tt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Nn(this, "includes", e);
  },
  indexOf(...e) {
    return Nn(this, "indexOf", e);
  },
  join(e) {
    return el(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Nn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Tt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return gl(this, "pop");
  },
  push(...e) {
    return gl(this, "push", e);
  },
  reduce(e, ...t) {
    return Ka(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ka(this, "reduceRight", e, t);
  },
  shift() {
    return gl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Tt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return gl(this, "splice", e);
  },
  toReversed() {
    return el(this).toReversed();
  },
  toSorted(e) {
    return el(this).toSorted(e);
  },
  toSpliced(...e) {
    return el(this).toSpliced(...e);
  },
  unshift(...e) {
    return gl(this, "unshift", e);
  },
  values() {
    return jn(this, "values", ze);
  }
};
function jn(e, t, l) {
  const n = Sn(e), a = n[t]();
  return n !== e && !mt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const yo = Array.prototype;
function Tt(e, t, l, n, a, i) {
  const s = Sn(e), o = s !== e && !mt(e), r = s[t];
  if (r !== yo[t]) {
    const g = r.apply(e, i);
    return o ? ze(g) : g;
  }
  let u = l;
  s !== e && (o ? u = function(g, m) {
    return l.call(this, ze(g), m, e);
  } : l.length > 2 && (u = function(g, m) {
    return l.call(this, g, m, e);
  }));
  const d = r.call(s, u, n);
  return o && a ? a(d) : d;
}
function Ka(e, t, l, n) {
  const a = Sn(e);
  let i = l;
  return a !== e && (mt(e) ? l.length > 3 && (i = function(s, o, r) {
    return l.call(this, s, o, r, e);
  }) : i = function(s, o, r) {
    return l.call(this, s, ze(o), r, e);
  }), a[t](i, ...n);
}
function Nn(e, t, l) {
  const n = Pe(e);
  We(n, "iterate", Il);
  const a = n[t](...l);
  return (a === -1 || a === !1) && xa(l[0]) ? (l[0] = Pe(l[0]), n[t](...l)) : a;
}
function gl(e, t, l = []) {
  Et(), ba();
  const n = Pe(e)[t].apply(e, l);
  return ka(), Ut(), n;
}
const bo = /* @__PURE__ */ ma("__proto__,__v_isRef,__isVue"), Zi = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(gt)
);
function ko(e) {
  gt(e) || (e = String(e));
  const t = Pe(this);
  return We(t, "has", e), t.hasOwnProperty(e);
}
class Qi {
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
      return n === (a ? i ? Ao : ns : i ? ls : ts).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = ve(t);
    if (!a) {
      let r;
      if (s && (r = go[l]))
        return r;
      if (l === "hasOwnProperty")
        return ko;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ge(t) ? t : n
    );
    if ((gt(l) ? Zi.has(l) : bo(l)) || (a || We(t, "get", l), i))
      return o;
    if (Ge(o)) {
      const r = s && ga(l) ? o : o.value;
      return a && Ee(r) ? Yn(r) : r;
    }
    return Ee(o) ? a ? Yn(o) : $a(o) : o;
  }
}
class es extends Qi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const r = Bt(i);
      if (!mt(n) && !Bt(n) && (i = Pe(i), n = Pe(n)), !ve(t) && Ge(i) && !Ge(n))
        return r || (i.value = n), !0;
    }
    const s = ve(t) && ga(l) ? Number(l) < t.length : Ve(t, l), o = Reflect.set(
      t,
      l,
      n,
      Ge(t) ? t : a
    );
    return t === Pe(a) && (s ? it(n, i) && Ot(t, "set", l, n) : Ot(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ve(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Ot(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!gt(l) || !Zi.has(l)) && We(t, "has", l), n;
  }
  ownKeys(t) {
    return We(
      t,
      "iterate",
      ve(t) ? "length" : Yt
    ), Reflect.ownKeys(t);
  }
}
class wo extends Qi {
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
const Co = /* @__PURE__ */ new es(), $o = /* @__PURE__ */ new wo(), So = /* @__PURE__ */ new es(!0);
const Xn = (e) => e, Fl = (e) => Reflect.getPrototypeOf(e);
function xo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Pe(a), s = sl(i), o = e === "entries" || e === Symbol.iterator && s, r = e === "keys" && s, u = a[e](...n), d = l ? Xn : t ? nn : ze;
    return !t && We(
      i,
      "iterate",
      r ? Gn : Yt
    ), {
      // iterator protocol
      next() {
        const { value: g, done: m } = u.next();
        return m ? { value: g, done: m } : {
          value: o ? [d(g[0]), d(g[1])] : d(g),
          done: m
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Bl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function To(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Pe(i), o = Pe(a);
      e || (it(a, o) && We(s, "get", a), We(s, "get", o));
      const { has: r } = Fl(s), u = t ? Xn : e ? nn : ze;
      if (r.call(s, a))
        return u(i.get(a));
      if (r.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && We(Pe(a), "iterate", Yt), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Pe(i), o = Pe(a);
      return e || (it(a, o) && We(s, "has", a), We(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, r = Pe(o), u = t ? Xn : e ? nn : ze;
      return !e && We(r, "iterate", Yt), o.forEach((d, g) => a.call(i, u(d), u(g), s));
    }
  };
  return Ke(
    l,
    e ? {
      add: Bl("add"),
      set: Bl("set"),
      delete: Bl("delete"),
      clear: Bl("clear")
    } : {
      add(a) {
        !t && !mt(a) && !Bt(a) && (a = Pe(a));
        const i = Pe(this);
        return Fl(i).has.call(i, a) || (i.add(a), Ot(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !mt(i) && !Bt(i) && (i = Pe(i));
        const s = Pe(this), { has: o, get: r } = Fl(s);
        let u = o.call(s, a);
        u || (a = Pe(a), u = o.call(s, a));
        const d = r.call(s, a);
        return s.set(a, i), u ? it(i, d) && Ot(s, "set", a, i) : Ot(s, "add", a, i), this;
      },
      delete(a) {
        const i = Pe(this), { has: s, get: o } = Fl(i);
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
    l[a] = xo(a, e, t);
  }), l;
}
function Ca(e, t) {
  const l = To(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ve(l, a) && a in n ? l : n,
    a,
    i
  );
}
const Po = {
  get: /* @__PURE__ */ Ca(!1, !1)
}, Vo = {
  get: /* @__PURE__ */ Ca(!1, !0)
}, Oo = {
  get: /* @__PURE__ */ Ca(!0, !1)
};
const ts = /* @__PURE__ */ new WeakMap(), ls = /* @__PURE__ */ new WeakMap(), ns = /* @__PURE__ */ new WeakMap(), Ao = /* @__PURE__ */ new WeakMap();
function Io(e) {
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
function Eo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Io(lo(e));
}
function $a(e) {
  return Bt(e) ? e : Sa(
    e,
    !1,
    Co,
    Po,
    ts
  );
}
function Uo(e) {
  return Sa(
    e,
    !1,
    So,
    Vo,
    ls
  );
}
function Yn(e) {
  return Sa(
    e,
    !0,
    $o,
    Oo,
    ns
  );
}
function Sa(e, t, l, n, a) {
  if (!Ee(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Eo(e);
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
function ol(e) {
  return Bt(e) ? ol(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Bt(e) {
  return !!(e && e.__v_isReadonly);
}
function mt(e) {
  return !!(e && e.__v_isShallow);
}
function xa(e) {
  return e ? !!e.__v_raw : !1;
}
function Pe(e) {
  const t = e && e.__v_raw;
  return t ? Pe(t) : e;
}
function Mo(e) {
  return !Ve(e, "__v_skip") && Object.isExtensible(e) && qi(e, "__v_skip", !0), e;
}
const ze = (e) => Ee(e) ? $a(e) : e, nn = (e) => Ee(e) ? Yn(e) : e;
function Ge(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function V(e) {
  return as(e, !1);
}
function kl(e) {
  return as(e, !0);
}
function as(e, t) {
  return Ge(e) ? e : new Ro(e, t);
}
class Ro {
  constructor(t, l) {
    this.dep = new $n(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Pe(t), this._value = l ? t : ze(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || mt(t) || Bt(t);
    t = n ? t : Pe(t), it(t, l) && (this._rawValue = t, this._value = n ? t : ze(t), this.dep.trigger());
  }
}
function te(e) {
  return Ge(e) ? e.value : e;
}
const jo = {
  get: (e, t, l) => t === "__v_raw" ? e : te(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return Ge(a) && !Ge(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function is(e) {
  return ol(e) ? e : new Proxy(e, jo);
}
class No {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new $n(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Do(e) {
  return new No(e);
}
class _o {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new $n(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Al - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Re !== this)
      return Ki(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Gi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function qo(e, t, l = !1) {
  let n, a;
  return ge(e) ? n = e : (n = e.get, a = e.set), new _o(n, a, l);
}
const zl = {}, an = /* @__PURE__ */ new WeakMap();
let Jt;
function Lo(e, t = !1, l = Jt) {
  if (l) {
    let n = an.get(l);
    n || an.set(l, n = []), n.push(e);
  }
}
function Fo(e, t, l = Te) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: r } = l, u = (I) => a ? I : mt(I) || a === !1 || a === 0 ? At(I, 1) : At(I);
  let d, g, m, y, k = !1, w = !1;
  if (Ge(e) ? (g = () => e.value, k = mt(e)) : ol(e) ? (g = () => u(e), k = !0) : ve(e) ? (w = !0, k = e.some((I) => ol(I) || mt(I)), g = () => e.map((I) => {
    if (Ge(I))
      return I.value;
    if (ol(I))
      return u(I);
    if (ge(I))
      return r ? r(I, 2) : I();
  })) : ge(e) ? t ? g = r ? () => r(e, 2) : e : g = () => {
    if (m) {
      Et();
      try {
        m();
      } finally {
        Ut();
      }
    }
    const I = Jt;
    Jt = d;
    try {
      return r ? r(e, 3, [y]) : e(y);
    } finally {
      Jt = I;
    }
  } : g = Ct, t && a) {
    const I = g, G = a === !0 ? 1 / 0 : a;
    g = () => At(I(), G);
  }
  const U = mo(), N = () => {
    d.stop(), U && U.active && pa(U.effects, d);
  };
  if (i && t) {
    const I = t;
    t = (...G) => {
      I(...G), N();
    };
  }
  let le = w ? new Array(e.length).fill(zl) : zl;
  const J = (I) => {
    if (!(!(d.flags & 1) || !d.dirty && !I))
      if (t) {
        const G = d.run();
        if (a || k || (w ? G.some((B, K) => it(B, le[K])) : it(G, le))) {
          m && m();
          const B = Jt;
          Jt = d;
          try {
            const K = [
              G,
              // pass undefined as the old value when it's changed for the first time
              le === zl ? void 0 : w && le[0] === zl ? [] : le,
              y
            ];
            le = G, r ? r(t, 3, K) : (
              // @ts-expect-error
              t(...K)
            );
          } finally {
            Jt = B;
          }
        }
      } else
        d.run();
  };
  return o && o(J), d = new zi(g), d.scheduler = s ? () => s(J, !1) : J, y = (I) => Lo(I, !1, d), m = d.onStop = () => {
    const I = an.get(d);
    if (I) {
      if (r)
        r(I, 4);
      else
        for (const G of I) G();
      an.delete(d);
    }
  }, t ? n ? J(!0) : le = d.run() : s ? s(J.bind(null, !0), !0) : d.run(), N.pause = d.pause.bind(d), N.resume = d.resume.bind(d), N.stop = N, N;
}
function At(e, t = 1 / 0, l) {
  if (t <= 0 || !Ee(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, Ge(e))
    At(e.value, t, l);
  else if (ve(e))
    for (let n = 0; n < e.length; n++)
      At(e[n], t, l);
  else if (hl(e) || sl(e))
    e.forEach((n) => {
      At(n, t, l);
    });
  else if (_i(e)) {
    for (const n in e)
      At(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && At(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Nl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    xn(a, t, l);
  }
}
function $t(e, t, l, n) {
  if (ge(e)) {
    const a = Nl(e, t, l, n);
    return a && Ni(a) && a.catch((i) => {
      xn(i, t, l);
    }), a;
  }
  if (ve(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push($t(e[i], t, l, n));
    return a;
  }
}
function xn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Te;
  if (t) {
    let o = t.parent;
    const r = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const d = o.ec;
      if (d) {
        for (let g = 0; g < d.length; g++)
          if (d[g](e, r, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Et(), Nl(i, null, 10, [
        e,
        r,
        u
      ]), Ut();
      return;
    }
  }
  Bo(e, l, a, n, s);
}
function Bo(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const et = [];
let kt = -1;
const rl = [];
let _t = null, ll = 0;
const ss = /* @__PURE__ */ Promise.resolve();
let sn = null;
function Tn(e) {
  const t = sn || ss;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function zo(e) {
  let t = kt + 1, l = et.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = et[n], i = El(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function Ta(e) {
  if (!(e.flags & 1)) {
    const t = El(e), l = et[et.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= El(l) ? et.push(e) : et.splice(zo(t), 0, e), e.flags |= 1, os();
  }
}
function os() {
  sn || (sn = ss.then(us));
}
function Ho(e) {
  ve(e) ? rl.push(...e) : _t && e.id === -1 ? _t.splice(ll + 1, 0, e) : e.flags & 1 || (rl.push(e), e.flags |= 1), os();
}
function Wa(e, t, l = kt + 1) {
  for (; l < et.length; l++) {
    const n = et[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      et.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function rs(e) {
  if (rl.length) {
    const t = [...new Set(rl)].sort(
      (l, n) => El(l) - El(n)
    );
    if (rl.length = 0, _t) {
      _t.push(...t);
      return;
    }
    for (_t = t, ll = 0; ll < _t.length; ll++) {
      const l = _t[ll];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    _t = null, ll = 0;
  }
}
const El = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function us(e) {
  try {
    for (kt = 0; kt < et.length; kt++) {
      const t = et[kt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Nl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; kt < et.length; kt++) {
      const t = et[kt];
      t && (t.flags &= -2);
    }
    kt = -1, et.length = 0, rs(), sn = null, (et.length || rl.length) && us();
  }
}
let He = null, cs = null;
function on(e) {
  const t = He;
  return He = e, cs = e && e.type.__scopeId || null, t;
}
function Ce(e, t = He, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && dn(-1);
    const i = on(t);
    let s;
    try {
      s = e(...a);
    } finally {
      on(i), n._d && dn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ce(e, t) {
  if (He === null)
    return e;
  const l = An(He), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, r = Te] = t[a];
    i && (ge(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && At(s), n.push({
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
function Kt(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let r = o.dir[n];
    r && (Et(), $t(r, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Ut());
  }
}
const ds = Symbol("_vte"), Ko = (e) => e.__isTeleport, xl = (e) => e && (e.disabled || e.disabled === ""), Ja = (e) => e && (e.defer || e.defer === ""), Ga = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Xa = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Zn = (e, t) => {
  const l = e && e.to;
  return _e(l) ? t ? t(l) : null : l;
}, fs = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, r, u) {
    const {
      mc: d,
      pc: g,
      pbc: m,
      o: { insert: y, querySelector: k, createText: w, createComment: U }
    } = u, N = xl(t.props);
    let { shapeFlag: le, children: J, dynamicChildren: I } = t;
    if (e == null) {
      const G = t.el = w(""), B = t.anchor = w("");
      y(G, l, n), y(B, l, n);
      const K = (he, $e) => {
        le & 16 && d(
          J,
          he,
          $e,
          a,
          i,
          s,
          o,
          r
        );
      }, de = () => {
        const he = t.target = Zn(t.props, k), $e = vs(he, t, w, y);
        he && (s !== "svg" && Ga(he) ? s = "svg" : s !== "mathml" && Xa(he) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(he), N || (K(he, $e), Xl(t, !1)));
      };
      N && (K(l, B), Xl(t, !0)), Ja(t.props) ? (t.el.__isMounted = !1, Ze(() => {
        de(), delete t.el.__isMounted;
      }, i)) : de();
    } else {
      if (Ja(t.props) && e.el.__isMounted === !1) {
        Ze(() => {
          fs.process(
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
      const G = t.anchor = e.anchor, B = t.target = e.target, K = t.targetAnchor = e.targetAnchor, de = xl(e.props), he = de ? l : B, $e = de ? G : K;
      if (s === "svg" || Ga(B) ? s = "svg" : (s === "mathml" || Xa(B)) && (s = "mathml"), I ? (m(
        e.dynamicChildren,
        I,
        he,
        a,
        i,
        s,
        o
      ), Ia(e, t, !0)) : r || g(
        e,
        t,
        he,
        $e,
        a,
        i,
        s,
        o,
        !1
      ), N)
        de ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Hl(
          t,
          l,
          G,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const we = t.target = Zn(
          t.props,
          k
        );
        we && Hl(
          t,
          we,
          null,
          u,
          0
        );
      } else de && Hl(
        t,
        B,
        K,
        u,
        1
      );
      Xl(t, N);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: r,
      targetStart: u,
      targetAnchor: d,
      target: g,
      props: m
    } = e;
    if (g && (a(u), a(d)), i && a(r), s & 16) {
      const y = i || !xl(m);
      for (let k = 0; k < o.length; k++) {
        const w = o[k];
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
  move: Hl,
  hydrate: Wo
};
function Hl(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: r, children: u, props: d } = e, g = i === 2;
  if (g && n(s, t, l), (!g || xl(d)) && r & 16)
    for (let m = 0; m < u.length; m++)
      a(
        u[m],
        t,
        l,
        2
      );
  g && n(o, t, l);
}
function Wo(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: r, insert: u, createText: d }
}, g) {
  function m(w, U, N, le) {
    U.anchor = g(
      s(w),
      U,
      o(w),
      l,
      n,
      a,
      i
    ), U.targetStart = N, U.targetAnchor = le;
  }
  const y = t.target = Zn(
    t.props,
    r
  ), k = xl(t.props);
  if (y) {
    const w = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (k)
        m(
          e,
          t,
          w,
          w && s(w)
        );
      else {
        t.anchor = s(e);
        let U = w;
        for (; U; ) {
          if (U && U.nodeType === 8) {
            if (U.data === "teleport start anchor")
              t.targetStart = U;
            else if (U.data === "teleport anchor") {
              t.targetAnchor = U, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          U = s(U);
        }
        t.targetAnchor || vs(y, t, d, u), g(
          w && s(w),
          t,
          y,
          l,
          n,
          a,
          i
        );
      }
    Xl(t, k);
  } else k && t.shapeFlag & 16 && m(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Jo = fs;
function Xl(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function vs(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[ds] = i, e && (n(a, e), n(i, e)), i;
}
const Go = Symbol("_leaveCb");
function Pa(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Pa(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function jt(e, t) {
  return ge(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ke({ name: e.name }, t, { setup: e })
  ) : e;
}
function Dl() {
  const e = Ma();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ms(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const rn = /* @__PURE__ */ new WeakMap();
function Tl(e, t, l, n, a = !1) {
  if (ve(e)) {
    e.forEach(
      (k, w) => Tl(
        k,
        t && (ve(t) ? t[w] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (ul(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Tl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? An(n.component) : n.el, s = a ? null : i, { i: o, r } = e, u = t && t.r, d = o.refs === Te ? o.refs = {} : o.refs, g = o.setupState, m = Pe(g), y = g === Te ? ji : (k) => Ve(m, k);
  if (u != null && u !== r) {
    if (Ya(t), _e(u))
      d[u] = null, y(u) && (g[u] = null);
    else if (Ge(u)) {
      u.value = null;
      const k = t;
      k.k && (d[k.k] = null);
    }
  }
  if (ge(r))
    Nl(r, o, 12, [s, d]);
  else {
    const k = _e(r), w = Ge(r);
    if (k || w) {
      const U = () => {
        if (e.f) {
          const N = k ? y(r) ? g[r] : d[r] : r.value;
          if (a)
            ve(N) && pa(N, i);
          else if (ve(N))
            N.includes(i) || N.push(i);
          else if (k)
            d[r] = [i], y(r) && (g[r] = d[r]);
          else {
            const le = [i];
            r.value = le, e.k && (d[e.k] = le);
          }
        } else k ? (d[r] = s, y(r) && (g[r] = s)) : w && (r.value = s, e.k && (d[e.k] = s));
      };
      if (s) {
        const N = () => {
          U(), rn.delete(e);
        };
        N.id = -1, rn.set(e, N), Ze(N, l);
      } else
        Ya(e), U();
    }
  }
}
function Ya(e) {
  const t = rn.get(e);
  t && (t.flags |= 8, rn.delete(e));
}
Cn().requestIdleCallback;
Cn().cancelIdleCallback;
const ul = (e) => !!e.type.__asyncLoader, hs = (e) => e.type.__isKeepAlive;
function Xo(e, t) {
  ps(e, "a", t);
}
function Yo(e, t) {
  ps(e, "da", t);
}
function ps(e, t, l = Je) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Pn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      hs(a.parent.vnode) && Zo(n, t, l, a), a = a.parent;
  }
}
function Zo(e, t, l, n) {
  const a = Pn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  pl(() => {
    pa(n[t], a);
  }, l);
}
function Pn(e, t, l = Je, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Et();
      const o = _l(l), r = $t(t, l, e, s);
      return o(), Ut(), r;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const Nt = (e) => (t, l = Je) => {
  (!Rl || e === "sp") && Pn(e, (...n) => t(...n), l);
}, Qo = Nt("bm"), Dt = Nt("m"), er = Nt(
  "bu"
), tr = Nt("u"), Va = Nt(
  "bum"
), pl = Nt("um"), lr = Nt(
  "sp"
), nr = Nt("rtg"), ar = Nt("rtc");
function ir(e, t = Je) {
  Pn("ec", e, t);
}
const gs = "components";
function ys(e, t) {
  return ks(gs, e, !0, t) || e;
}
const bs = Symbol.for("v-ndc");
function sr(e) {
  return _e(e) ? ks(gs, e, !1) || e : e || bs;
}
function ks(e, t, l = !0, n = !1) {
  const a = He || Je;
  if (a) {
    const i = a.type;
    {
      const o = Wr(
        i,
        !1
      );
      if (o && (o === t || o === ut(t) || o === wn(ut(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      Za(a[e] || i[e], t) || // global registration
      Za(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function Za(e, t) {
  return e && (e[t] || e[ut(t)] || e[wn(ut(t))]);
}
function ae(e, t, l, n) {
  let a;
  const i = l, s = ve(e);
  if (s || _e(e)) {
    const o = s && ol(e);
    let r = !1, u = !1;
    o && (r = !mt(e), u = Bt(e), e = Sn(e)), a = new Array(e.length);
    for (let d = 0, g = e.length; d < g; d++)
      a[d] = t(
        r ? u ? nn(ze(e[d])) : ze(e[d]) : e[d],
        d,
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
        const d = o[r];
        a[r] = t(e[d], d, r, i);
      }
    }
  else
    a = [];
  return a;
}
function nt(e, t, l = {}, n, a) {
  if (He.ce || He.parent && ul(He.parent) && He.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), c(), ke(
      _,
      null,
      [oe("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), c();
  const s = i && ws(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, r = ke(
    _,
    {
      key: (o && !gt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return r.scopeId && (r.slotScopeIds = [r.scopeId + "-s"]), i && i._c && (i._d = !0), r;
}
function ws(e) {
  return e.some((t) => Ml(t) ? !(t.type === Mt || t.type === _ && !ws(t.children)) : !0) ? e : null;
}
const Qn = (e) => e ? qs(e) ? An(e) : Qn(e.parent) : null, Pl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ke(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Qn(e.parent),
    $root: (e) => Qn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => $s(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ta(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Tn.bind(e.proxy)),
    $watch: (e) => Or.bind(e)
  })
), Dn = (e, t) => e !== Te && !e.__isScriptSetup && Ve(e, t), or = {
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
        if (Dn(n, t))
          return s[t] = 1, n[t];
        if (a !== Te && Ve(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Ve(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Te && Ve(l, t))
          return s[t] = 4, l[t];
        ea && (s[t] = 0);
      }
    }
    const d = Pl[t];
    let g, m;
    if (d)
      return t === "$attrs" && We(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (g = o.__cssModules) && (g = g[t])
    )
      return g;
    if (l !== Te && Ve(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      m = r.config.globalProperties, Ve(m, t)
    )
      return m[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return Dn(a, t) ? (a[t] = l, !0) : n !== Te && Ve(n, t) ? (n[t] = l, !0) : Ve(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let r, u;
    return !!(l[o] || e !== Te && o[0] !== "$" && Ve(e, o) || Dn(t, o) || (r = i[0]) && Ve(r, o) || Ve(n, o) || Ve(Pl, o) || Ve(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ve(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function un(e) {
  return ve(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : ve(e) && ve(t) ? e.concat(t) : Ke({}, un(e), un(t));
}
let ea = !0;
function rr(e) {
  const t = $s(e), l = e.proxy, n = e.ctx;
  ea = !1, t.beforeCreate && Qa(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: r,
    inject: u,
    // lifecycle
    created: d,
    beforeMount: g,
    mounted: m,
    beforeUpdate: y,
    updated: k,
    activated: w,
    deactivated: U,
    beforeDestroy: N,
    beforeUnmount: le,
    destroyed: J,
    unmounted: I,
    render: G,
    renderTracked: B,
    renderTriggered: K,
    errorCaptured: de,
    serverPrefetch: he,
    // public API
    expose: $e,
    inheritAttrs: we,
    // assets
    components: R,
    directives: q,
    filters: L
  } = t;
  if (u && ur(u, n, null), s)
    for (const O in s) {
      const T = s[O];
      ge(T) && (n[O] = T.bind(l));
    }
  if (a) {
    const O = a.call(l, l);
    Ee(O) && (e.data = $a(O));
  }
  if (ea = !0, i)
    for (const O in i) {
      const T = i[O], x = ge(T) ? T.bind(l, l) : ge(T.get) ? T.get.bind(l, l) : Ct, C = !ge(T) && ge(T.set) ? T.set.bind(l) : Ct, Z = se({
        get: x,
        set: C
      });
      Object.defineProperty(n, O, {
        enumerable: !0,
        configurable: !0,
        get: () => Z.value,
        set: (ye) => Z.value = ye
      });
    }
  if (o)
    for (const O in o)
      Cs(o[O], n, l, O);
  if (r) {
    const O = ge(r) ? r.call(l) : r;
    Reflect.ownKeys(O).forEach((T) => {
      hr(T, O[T]);
    });
  }
  d && Qa(d, e, "c");
  function D(O, T) {
    ve(T) ? T.forEach((x) => O(x.bind(l))) : T && O(T.bind(l));
  }
  if (D(Qo, g), D(Dt, m), D(er, y), D(tr, k), D(Xo, w), D(Yo, U), D(ir, de), D(ar, B), D(nr, K), D(Va, le), D(pl, I), D(lr, he), ve($e))
    if ($e.length) {
      const O = e.exposed || (e.exposed = {});
      $e.forEach((T) => {
        Object.defineProperty(O, T, {
          get: () => l[T],
          set: (x) => l[T] = x,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  G && e.render === Ct && (e.render = G), we != null && (e.inheritAttrs = we), R && (e.components = R), q && (e.directives = q), he && ms(e);
}
function ur(e, t, l = Ct) {
  ve(e) && (e = ta(e));
  for (const n in e) {
    const a = e[n];
    let i;
    Ee(a) ? "default" in a ? i = Yl(
      a.from || n,
      a.default,
      !0
    ) : i = Yl(a.from || n) : i = Yl(a), Ge(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function Qa(e, t, l) {
  $t(
    ve(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Cs(e, t, l, n) {
  let a = n.includes(".") ? Ms(l, n) : () => l[n];
  if (_e(e)) {
    const i = t[e];
    ge(i) && je(a, i);
  } else if (ge(e))
    je(a, e.bind(l));
  else if (Ee(e))
    if (ve(e))
      e.forEach((i) => Cs(i, t, l, n));
    else {
      const i = ge(e.handler) ? e.handler.bind(l) : t[e.handler];
      ge(i) && je(a, i, e);
    }
}
function $s(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let r;
  return o ? r = o : !a.length && !l && !n ? r = t : (r = {}, a.length && a.forEach(
    (u) => cn(r, u, s, !0)
  ), cn(r, t, s)), Ee(t) && i.set(t, r), r;
}
function cn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && cn(e, i, l, !0), a && a.forEach(
    (s) => cn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = cr[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const cr = {
  data: ei,
  props: ti,
  emits: ti,
  // objects
  methods: wl,
  computed: wl,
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
  components: wl,
  directives: wl,
  // watch
  watch: fr,
  // provide / inject
  provide: ei,
  inject: dr
};
function ei(e, t) {
  return t ? e ? function() {
    return Ke(
      ge(e) ? e.call(this, this) : e,
      ge(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function dr(e, t) {
  return wl(ta(e), ta(t));
}
function ta(e) {
  if (ve(e)) {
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
function wl(e, t) {
  return e ? Ke(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ti(e, t) {
  return e ? ve(e) && ve(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ke(
    /* @__PURE__ */ Object.create(null),
    un(e),
    un(t ?? {})
  ) : t;
}
function fr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = Ke(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = Ye(e[n], t[n]);
  return l;
}
function Ss() {
  return {
    app: null,
    config: {
      isNativeTag: ji,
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
let vr = 0;
function mr(e, t) {
  return function(n, a = null) {
    ge(n) || (n = Ke({}, n)), a != null && !Ee(a) && (a = null);
    const i = Ss(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let r = !1;
    const u = i.app = {
      _uid: vr++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Gr,
      get config() {
        return i.config;
      },
      set config(d) {
      },
      use(d, ...g) {
        return s.has(d) || (d && ge(d.install) ? (s.add(d), d.install(u, ...g)) : ge(d) && (s.add(d), d(u, ...g))), u;
      },
      mixin(d) {
        return i.mixins.includes(d) || i.mixins.push(d), u;
      },
      component(d, g) {
        return g ? (i.components[d] = g, u) : i.components[d];
      },
      directive(d, g) {
        return g ? (i.directives[d] = g, u) : i.directives[d];
      },
      mount(d, g, m) {
        if (!r) {
          const y = u._ceVNode || oe(n, a);
          return y.appContext = i, m === !0 ? m = "svg" : m === !1 && (m = void 0), e(y, d, m), r = !0, u._container = d, d.__vue_app__ = u, An(y.component);
        }
      },
      onUnmount(d) {
        o.push(d);
      },
      unmount() {
        r && ($t(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(d, g) {
        return i.provides[d] = g, u;
      },
      runWithContext(d) {
        const g = cl;
        cl = u;
        try {
          return d();
        } finally {
          cl = g;
        }
      }
    };
    return u;
  };
}
let cl = null;
function hr(e, t) {
  if (Je) {
    let l = Je.provides;
    const n = Je.parent && Je.parent.provides;
    n === l && (l = Je.provides = Object.create(n)), l[e] = t;
  }
}
function Yl(e, t, l = !1) {
  const n = Ma();
  if (n || cl) {
    let a = cl ? cl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && ge(t) ? t.call(n && n.proxy) : t;
  }
}
const xs = {}, Ts = () => Object.create(xs), Ps = (e) => Object.getPrototypeOf(e) === xs;
function pr(e, t, l, n = !1) {
  const a = {}, i = Ts();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Vs(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : Uo(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function gr(e, t, l, n) {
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
      const d = e.vnode.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        let m = d[g];
        if (Vn(e.emitsOptions, m))
          continue;
        const y = t[m];
        if (r)
          if (Ve(i, m))
            y !== i[m] && (i[m] = y, u = !0);
          else {
            const k = ut(m);
            a[k] = la(
              r,
              o,
              k,
              y,
              e,
              !1
            );
          }
        else
          y !== i[m] && (i[m] = y, u = !0);
      }
    }
  } else {
    Vs(e, t, a, i) && (u = !0);
    let d;
    for (const g in o)
      (!t || // for camelCase
      !Ve(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = Rt(g)) === g || !Ve(t, d))) && (r ? l && // for camelCase
      (l[g] !== void 0 || // for kebab-case
      l[d] !== void 0) && (a[g] = la(
        r,
        o,
        g,
        void 0,
        e,
        !0
      )) : delete a[g]);
    if (i !== o)
      for (const g in i)
        (!t || !Ve(t, g)) && (delete i[g], u = !0);
  }
  u && Ot(e.attrs, "set", "");
}
function Vs(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let r in t) {
      if (Cl(r))
        continue;
      const u = t[r];
      let d;
      a && Ve(a, d = ut(r)) ? !i || !i.includes(d) ? l[d] = u : (o || (o = {}))[d] = u : Vn(e.emitsOptions, r) || (!(r in n) || u !== n[r]) && (n[r] = u, s = !0);
    }
  if (i) {
    const r = Pe(l), u = o || Te;
    for (let d = 0; d < i.length; d++) {
      const g = i[d];
      l[g] = la(
        a,
        r,
        g,
        u[g],
        e,
        !Ve(u, g)
      );
    }
  }
  return s;
}
function la(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ve(s, "default");
    if (o && n === void 0) {
      const r = s.default;
      if (s.type !== Function && !s.skipFactory && ge(r)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const d = _l(a);
          n = u[l] = r.call(
            null,
            t
          ), d();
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
const yr = /* @__PURE__ */ new WeakMap();
function Os(e, t, l = !1) {
  const n = l ? yr : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let r = !1;
  if (!ge(e)) {
    const d = (g) => {
      r = !0;
      const [m, y] = Os(g, t, !0);
      Ke(s, m), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!i && !r)
    return Ee(e) && n.set(e, il), il;
  if (ve(i))
    for (let d = 0; d < i.length; d++) {
      const g = ut(i[d]);
      li(g) && (s[g] = Te);
    }
  else if (i)
    for (const d in i) {
      const g = ut(d);
      if (li(g)) {
        const m = i[d], y = s[g] = ve(m) || ge(m) ? { type: m } : Ke({}, m), k = y.type;
        let w = !1, U = !0;
        if (ve(k))
          for (let N = 0; N < k.length; ++N) {
            const le = k[N], J = ge(le) && le.name;
            if (J === "Boolean") {
              w = !0;
              break;
            } else J === "String" && (U = !1);
          }
        else
          w = ge(k) && k.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = w, y[
          1
          /* shouldCastTrue */
        ] = U, (w || Ve(y, "default")) && o.push(g);
      }
    }
  const u = [s, o];
  return Ee(e) && n.set(e, u), u;
}
function li(e) {
  return e[0] !== "$" && !Cl(e);
}
const Oa = (e) => e === "_" || e === "_ctx" || e === "$stable", Aa = (e) => ve(e) ? e.map(wt) : [wt(e)], br = (e, t, l) => {
  if (t._n)
    return t;
  const n = Ce((...a) => Aa(t(...a)), l);
  return n._c = !1, n;
}, As = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (Oa(a)) continue;
    const i = e[a];
    if (ge(i))
      t[a] = br(a, i, n);
    else if (i != null) {
      const s = Aa(i);
      t[a] = () => s;
    }
  }
}, Is = (e, t) => {
  const l = Aa(t);
  e.slots.default = () => l;
}, Es = (e, t, l) => {
  for (const n in t)
    (l || !Oa(n)) && (e[n] = t[n]);
}, kr = (e, t, l) => {
  const n = e.slots = Ts();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Es(n, t, l), l && qi(n, "_", a, !0)) : As(t, n);
  } else t && Is(e, t);
}, wr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Te;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : Es(a, t, l) : (i = !t.$stable, As(t, a)), s = t;
  } else t && (Is(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !Oa(o) && s[o] == null && delete a[o];
}, Ze = jr;
function Cr(e) {
  return $r(e);
}
function $r(e, t) {
  const l = Cn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: r,
    setText: u,
    setElementText: d,
    parentNode: g,
    nextSibling: m,
    setScopeId: y = Ct,
    insertStaticContent: k
  } = e, w = (p, b, S, M = null, P = null, E = null, Q = void 0, ee = null, Y = !!b.dynamicChildren) => {
    if (p === b)
      return;
    p && !yl(p, b) && (M = Ne(p), ye(p, P, E, !0), p = null), b.patchFlag === -2 && (Y = !1, b.dynamicChildren = null);
    const { type: H, ref: fe, shapeFlag: ne } = b;
    switch (H) {
      case On:
        U(p, b, S, M);
        break;
      case Mt:
        N(p, b, S, M);
        break;
      case qn:
        p == null && le(b, S, M, Q);
        break;
      case _:
        R(
          p,
          b,
          S,
          M,
          P,
          E,
          Q,
          ee,
          Y
        );
        break;
      default:
        ne & 1 ? G(
          p,
          b,
          S,
          M,
          P,
          E,
          Q,
          ee,
          Y
        ) : ne & 6 ? q(
          p,
          b,
          S,
          M,
          P,
          E,
          Q,
          ee,
          Y
        ) : (ne & 64 || ne & 128) && H.process(
          p,
          b,
          S,
          M,
          P,
          E,
          Q,
          ee,
          Y,
          De
        );
    }
    fe != null && P ? Tl(fe, p && p.ref, E, b || p, !b) : fe == null && p && p.ref != null && Tl(p.ref, null, E, p, !0);
  }, U = (p, b, S, M) => {
    if (p == null)
      n(
        b.el = o(b.children),
        S,
        M
      );
    else {
      const P = b.el = p.el;
      b.children !== p.children && u(P, b.children);
    }
  }, N = (p, b, S, M) => {
    p == null ? n(
      b.el = r(b.children || ""),
      S,
      M
    ) : b.el = p.el;
  }, le = (p, b, S, M) => {
    [p.el, p.anchor] = k(
      p.children,
      b,
      S,
      M,
      p.el,
      p.anchor
    );
  }, J = ({ el: p, anchor: b }, S, M) => {
    let P;
    for (; p && p !== b; )
      P = m(p), n(p, S, M), p = P;
    n(b, S, M);
  }, I = ({ el: p, anchor: b }) => {
    let S;
    for (; p && p !== b; )
      S = m(p), a(p), p = S;
    a(b);
  }, G = (p, b, S, M, P, E, Q, ee, Y) => {
    b.type === "svg" ? Q = "svg" : b.type === "math" && (Q = "mathml"), p == null ? B(
      b,
      S,
      M,
      P,
      E,
      Q,
      ee,
      Y
    ) : he(
      p,
      b,
      P,
      E,
      Q,
      ee,
      Y
    );
  }, B = (p, b, S, M, P, E, Q, ee) => {
    let Y, H;
    const { props: fe, shapeFlag: ne, transition: re, dirs: me } = p;
    if (Y = p.el = s(
      p.type,
      E,
      fe && fe.is,
      fe
    ), ne & 8 ? d(Y, p.children) : ne & 16 && de(
      p.children,
      Y,
      null,
      M,
      P,
      _n(p, E),
      Q,
      ee
    ), me && Kt(p, null, M, "created"), K(Y, p, p.scopeId, Q, M), fe) {
      for (const Oe in fe)
        Oe !== "value" && !Cl(Oe) && i(Y, Oe, null, fe[Oe], E, M);
      "value" in fe && i(Y, "value", null, fe.value, E), (H = fe.onVnodeBeforeMount) && yt(H, M, p);
    }
    me && Kt(p, null, M, "beforeMount");
    const be = Sr(P, re);
    be && re.beforeEnter(Y), n(Y, b, S), ((H = fe && fe.onVnodeMounted) || be || me) && Ze(() => {
      H && yt(H, M, p), be && re.enter(Y), me && Kt(p, null, M, "mounted");
    }, P);
  }, K = (p, b, S, M, P) => {
    if (S && y(p, S), M)
      for (let E = 0; E < M.length; E++)
        y(p, M[E]);
    if (P) {
      let E = P.subTree;
      if (b === E || Ns(E.type) && (E.ssContent === b || E.ssFallback === b)) {
        const Q = P.vnode;
        K(
          p,
          Q,
          Q.scopeId,
          Q.slotScopeIds,
          P.parent
        );
      }
    }
  }, de = (p, b, S, M, P, E, Q, ee, Y = 0) => {
    for (let H = Y; H < p.length; H++) {
      const fe = p[H] = ee ? qt(p[H]) : wt(p[H]);
      w(
        null,
        fe,
        b,
        S,
        M,
        P,
        E,
        Q,
        ee
      );
    }
  }, he = (p, b, S, M, P, E, Q) => {
    const ee = b.el = p.el;
    let { patchFlag: Y, dynamicChildren: H, dirs: fe } = b;
    Y |= p.patchFlag & 16;
    const ne = p.props || Te, re = b.props || Te;
    let me;
    if (S && Wt(S, !1), (me = re.onVnodeBeforeUpdate) && yt(me, S, b, p), fe && Kt(b, p, S, "beforeUpdate"), S && Wt(S, !0), (ne.innerHTML && re.innerHTML == null || ne.textContent && re.textContent == null) && d(ee, ""), H ? $e(
      p.dynamicChildren,
      H,
      ee,
      S,
      M,
      _n(b, P),
      E
    ) : Q || T(
      p,
      b,
      ee,
      null,
      S,
      M,
      _n(b, P),
      E,
      !1
    ), Y > 0) {
      if (Y & 16)
        we(ee, ne, re, S, P);
      else if (Y & 2 && ne.class !== re.class && i(ee, "class", null, re.class, P), Y & 4 && i(ee, "style", ne.style, re.style, P), Y & 8) {
        const be = b.dynamicProps;
        for (let Oe = 0; Oe < be.length; Oe++) {
          const xe = be[Oe], z = ne[xe], j = re[xe];
          (j !== z || xe === "value") && i(ee, xe, z, j, P, S);
        }
      }
      Y & 1 && p.children !== b.children && d(ee, b.children);
    } else !Q && H == null && we(ee, ne, re, S, P);
    ((me = re.onVnodeUpdated) || fe) && Ze(() => {
      me && yt(me, S, b, p), fe && Kt(b, p, S, "updated");
    }, M);
  }, $e = (p, b, S, M, P, E, Q) => {
    for (let ee = 0; ee < b.length; ee++) {
      const Y = p[ee], H = b[ee], fe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Y.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (Y.type === _ || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !yl(Y, H) || // - In the case of a component, it could contain anything.
        Y.shapeFlag & 198) ? g(Y.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      w(
        Y,
        H,
        fe,
        null,
        M,
        P,
        E,
        Q,
        !0
      );
    }
  }, we = (p, b, S, M, P) => {
    if (b !== S) {
      if (b !== Te)
        for (const E in b)
          !Cl(E) && !(E in S) && i(
            p,
            E,
            b[E],
            null,
            P,
            M
          );
      for (const E in S) {
        if (Cl(E)) continue;
        const Q = S[E], ee = b[E];
        Q !== ee && E !== "value" && i(p, E, ee, Q, P, M);
      }
      "value" in S && i(p, "value", b.value, S.value, P);
    }
  }, R = (p, b, S, M, P, E, Q, ee, Y) => {
    const H = b.el = p ? p.el : o(""), fe = b.anchor = p ? p.anchor : o("");
    let { patchFlag: ne, dynamicChildren: re, slotScopeIds: me } = b;
    me && (ee = ee ? ee.concat(me) : me), p == null ? (n(H, S, M), n(fe, S, M), de(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      b.children || [],
      S,
      fe,
      P,
      E,
      Q,
      ee,
      Y
    )) : ne > 0 && ne & 64 && re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    p.dynamicChildren ? ($e(
      p.dynamicChildren,
      re,
      S,
      P,
      E,
      Q,
      ee
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (b.key != null || P && b === P.subTree) && Ia(
      p,
      b,
      !0
      /* shallow */
    )) : T(
      p,
      b,
      S,
      fe,
      P,
      E,
      Q,
      ee,
      Y
    );
  }, q = (p, b, S, M, P, E, Q, ee, Y) => {
    b.slotScopeIds = ee, p == null ? b.shapeFlag & 512 ? P.ctx.activate(
      b,
      S,
      M,
      Q,
      Y
    ) : L(
      b,
      S,
      M,
      P,
      E,
      Q,
      Y
    ) : W(p, b, Y);
  }, L = (p, b, S, M, P, E, Q) => {
    const ee = p.component = Fr(
      p,
      M,
      P
    );
    if (hs(p) && (ee.ctx.renderer = De), Br(ee, !1, Q), ee.asyncDep) {
      if (P && P.registerDep(ee, D, Q), !p.el) {
        const Y = ee.subTree = oe(Mt);
        N(null, Y, b, S), p.placeholder = Y.el;
      }
    } else
      D(
        ee,
        p,
        b,
        S,
        P,
        E,
        Q
      );
  }, W = (p, b, S) => {
    const M = b.component = p.component;
    if (Mr(p, b, S))
      if (M.asyncDep && !M.asyncResolved) {
        O(M, b, S);
        return;
      } else
        M.next = b, M.update();
    else
      b.el = p.el, M.vnode = b;
  }, D = (p, b, S, M, P, E, Q) => {
    const ee = () => {
      if (p.isMounted) {
        let { next: ne, bu: re, u: me, parent: be, vnode: Oe } = p;
        {
          const ue = Us(p);
          if (ue) {
            ne && (ne.el = Oe.el, O(p, ne, Q)), ue.asyncDep.then(() => {
              p.isUnmounted || ee();
            });
            return;
          }
        }
        let xe = ne, z;
        Wt(p, !1), ne ? (ne.el = Oe.el, O(p, ne, Q)) : ne = Oe, re && Gl(re), (z = ne.props && ne.props.onVnodeBeforeUpdate) && yt(z, be, ne, Oe), Wt(p, !0);
        const j = ai(p), $ = p.subTree;
        p.subTree = j, w(
          $,
          j,
          // parent may have changed if it's in a teleport
          g($.el),
          // anchor may have changed if it's in a fragment
          Ne($),
          p,
          P,
          E
        ), ne.el = j.el, xe === null && Rr(p, j.el), me && Ze(me, P), (z = ne.props && ne.props.onVnodeUpdated) && Ze(
          () => yt(z, be, ne, Oe),
          P
        );
      } else {
        let ne;
        const { el: re, props: me } = b, { bm: be, m: Oe, parent: xe, root: z, type: j } = p, $ = ul(b);
        Wt(p, !1), be && Gl(be), !$ && (ne = me && me.onVnodeBeforeMount) && yt(ne, xe, b), Wt(p, !0);
        {
          z.ce && // @ts-expect-error _def is private
          z.ce._def.shadowRoot !== !1 && z.ce._injectChildStyle(j);
          const ue = p.subTree = ai(p);
          w(
            null,
            ue,
            S,
            M,
            p,
            P,
            E
          ), b.el = ue.el;
        }
        if (Oe && Ze(Oe, P), !$ && (ne = me && me.onVnodeMounted)) {
          const ue = b;
          Ze(
            () => yt(ne, xe, ue),
            P
          );
        }
        (b.shapeFlag & 256 || xe && ul(xe.vnode) && xe.vnode.shapeFlag & 256) && p.a && Ze(p.a, P), p.isMounted = !0, b = S = M = null;
      }
    };
    p.scope.on();
    const Y = p.effect = new zi(ee);
    p.scope.off();
    const H = p.update = Y.run.bind(Y), fe = p.job = Y.runIfDirty.bind(Y);
    fe.i = p, fe.id = p.uid, Y.scheduler = () => Ta(fe), Wt(p, !0), H();
  }, O = (p, b, S) => {
    b.component = p;
    const M = p.vnode.props;
    p.vnode = b, p.next = null, gr(p, b.props, M, S), wr(p, b.children, S), Et(), Wa(p), Ut();
  }, T = (p, b, S, M, P, E, Q, ee, Y = !1) => {
    const H = p && p.children, fe = p ? p.shapeFlag : 0, ne = b.children, { patchFlag: re, shapeFlag: me } = b;
    if (re > 0) {
      if (re & 128) {
        C(
          H,
          ne,
          S,
          M,
          P,
          E,
          Q,
          ee,
          Y
        );
        return;
      } else if (re & 256) {
        x(
          H,
          ne,
          S,
          M,
          P,
          E,
          Q,
          ee,
          Y
        );
        return;
      }
    }
    me & 8 ? (fe & 16 && Xe(H, P, E), ne !== H && d(S, ne)) : fe & 16 ? me & 16 ? C(
      H,
      ne,
      S,
      M,
      P,
      E,
      Q,
      ee,
      Y
    ) : Xe(H, P, E, !0) : (fe & 8 && d(S, ""), me & 16 && de(
      ne,
      S,
      M,
      P,
      E,
      Q,
      ee,
      Y
    ));
  }, x = (p, b, S, M, P, E, Q, ee, Y) => {
    p = p || il, b = b || il;
    const H = p.length, fe = b.length, ne = Math.min(H, fe);
    let re;
    for (re = 0; re < ne; re++) {
      const me = b[re] = Y ? qt(b[re]) : wt(b[re]);
      w(
        p[re],
        me,
        S,
        null,
        P,
        E,
        Q,
        ee,
        Y
      );
    }
    H > fe ? Xe(
      p,
      P,
      E,
      !0,
      !1,
      ne
    ) : de(
      b,
      S,
      M,
      P,
      E,
      Q,
      ee,
      Y,
      ne
    );
  }, C = (p, b, S, M, P, E, Q, ee, Y) => {
    let H = 0;
    const fe = b.length;
    let ne = p.length - 1, re = fe - 1;
    for (; H <= ne && H <= re; ) {
      const me = p[H], be = b[H] = Y ? qt(b[H]) : wt(b[H]);
      if (yl(me, be))
        w(
          me,
          be,
          S,
          null,
          P,
          E,
          Q,
          ee,
          Y
        );
      else
        break;
      H++;
    }
    for (; H <= ne && H <= re; ) {
      const me = p[ne], be = b[re] = Y ? qt(b[re]) : wt(b[re]);
      if (yl(me, be))
        w(
          me,
          be,
          S,
          null,
          P,
          E,
          Q,
          ee,
          Y
        );
      else
        break;
      ne--, re--;
    }
    if (H > ne) {
      if (H <= re) {
        const me = re + 1, be = me < fe ? b[me].el : M;
        for (; H <= re; )
          w(
            null,
            b[H] = Y ? qt(b[H]) : wt(b[H]),
            S,
            be,
            P,
            E,
            Q,
            ee,
            Y
          ), H++;
      }
    } else if (H > re)
      for (; H <= ne; )
        ye(p[H], P, E, !0), H++;
    else {
      const me = H, be = H, Oe = /* @__PURE__ */ new Map();
      for (H = be; H <= re; H++) {
        const Me = b[H] = Y ? qt(b[H]) : wt(b[H]);
        Me.key != null && Oe.set(Me.key, H);
      }
      let xe, z = 0;
      const j = re - be + 1;
      let $ = !1, ue = 0;
      const Le = new Array(j);
      for (H = 0; H < j; H++) Le[H] = 0;
      for (H = me; H <= ne; H++) {
        const Me = p[H];
        if (z >= j) {
          ye(Me, P, E, !0);
          continue;
        }
        let Fe;
        if (Me.key != null)
          Fe = Oe.get(Me.key);
        else
          for (xe = be; xe <= re; xe++)
            if (Le[xe - be] === 0 && yl(Me, b[xe])) {
              Fe = xe;
              break;
            }
        Fe === void 0 ? ye(Me, P, E, !0) : (Le[Fe - be] = H + 1, Fe >= ue ? ue = Fe : $ = !0, w(
          Me,
          b[Fe],
          S,
          null,
          P,
          E,
          Q,
          ee,
          Y
        ), z++);
      }
      const xt = $ ? xr(Le) : il;
      for (xe = xt.length - 1, H = j - 1; H >= 0; H--) {
        const Me = be + H, Fe = b[Me], La = b[Me + 1], Fa = Me + 1 < fe ? (
          // #13559, fallback to el placeholder for unresolved async component
          La.el || La.placeholder
        ) : M;
        Le[H] === 0 ? w(
          null,
          Fe,
          S,
          Fa,
          P,
          E,
          Q,
          ee,
          Y
        ) : $ && (xe < 0 || H !== xt[xe] ? Z(Fe, S, Fa, 2) : xe--);
      }
    }
  }, Z = (p, b, S, M, P = null) => {
    const { el: E, type: Q, transition: ee, children: Y, shapeFlag: H } = p;
    if (H & 6) {
      Z(p.component.subTree, b, S, M);
      return;
    }
    if (H & 128) {
      p.suspense.move(b, S, M);
      return;
    }
    if (H & 64) {
      Q.move(p, b, S, De);
      return;
    }
    if (Q === _) {
      n(E, b, S);
      for (let ne = 0; ne < Y.length; ne++)
        Z(Y[ne], b, S, M);
      n(p.anchor, b, S);
      return;
    }
    if (Q === qn) {
      J(p, b, S);
      return;
    }
    if (M !== 2 && H & 1 && ee)
      if (M === 0)
        ee.beforeEnter(E), n(E, b, S), Ze(() => ee.enter(E), P);
      else {
        const { leave: ne, delayLeave: re, afterLeave: me } = ee, be = () => {
          p.ctx.isUnmounted ? a(E) : n(E, b, S);
        }, Oe = () => {
          E._isLeaving && E[Go](
            !0
            /* cancelled */
          ), ne(E, () => {
            be(), me && me();
          });
        };
        re ? re(E, be, Oe) : Oe();
      }
    else
      n(E, b, S);
  }, ye = (p, b, S, M = !1, P = !1) => {
    const {
      type: E,
      props: Q,
      ref: ee,
      children: Y,
      dynamicChildren: H,
      shapeFlag: fe,
      patchFlag: ne,
      dirs: re,
      cacheIndex: me
    } = p;
    if (ne === -2 && (P = !1), ee != null && (Et(), Tl(ee, null, S, p, !0), Ut()), me != null && (b.renderCache[me] = void 0), fe & 256) {
      b.ctx.deactivate(p);
      return;
    }
    const be = fe & 1 && re, Oe = !ul(p);
    let xe;
    if (Oe && (xe = Q && Q.onVnodeBeforeUnmount) && yt(xe, b, p), fe & 6)
      Se(p.component, S, M);
    else {
      if (fe & 128) {
        p.suspense.unmount(S, M);
        return;
      }
      be && Kt(p, null, b, "beforeUnmount"), fe & 64 ? p.type.remove(
        p,
        b,
        S,
        De,
        M
      ) : H && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !H.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (E !== _ || ne > 0 && ne & 64) ? Xe(
        H,
        b,
        S,
        !1,
        !0
      ) : (E === _ && ne & 384 || !P && fe & 16) && Xe(Y, b, S), M && dt(p);
    }
    (Oe && (xe = Q && Q.onVnodeUnmounted) || be) && Ze(() => {
      xe && yt(xe, b, p), be && Kt(p, null, b, "unmounted");
    }, S);
  }, dt = (p) => {
    const { type: b, el: S, anchor: M, transition: P } = p;
    if (b === _) {
      Ue(S, M);
      return;
    }
    if (b === qn) {
      I(p);
      return;
    }
    const E = () => {
      a(S), P && !P.persisted && P.afterLeave && P.afterLeave();
    };
    if (p.shapeFlag & 1 && P && !P.persisted) {
      const { leave: Q, delayLeave: ee } = P, Y = () => Q(S, E);
      ee ? ee(p.el, E, Y) : Y();
    } else
      E();
  }, Ue = (p, b) => {
    let S;
    for (; p !== b; )
      S = m(p), a(p), p = S;
    a(b);
  }, Se = (p, b, S) => {
    const { bum: M, scope: P, job: E, subTree: Q, um: ee, m: Y, a: H } = p;
    ni(Y), ni(H), M && Gl(M), P.stop(), E && (E.flags |= 8, ye(Q, p, b, S)), ee && Ze(ee, b), Ze(() => {
      p.isUnmounted = !0;
    }, b);
  }, Xe = (p, b, S, M = !1, P = !1, E = 0) => {
    for (let Q = E; Q < p.length; Q++)
      ye(p[Q], b, S, M, P);
  }, Ne = (p) => {
    if (p.shapeFlag & 6)
      return Ne(p.component.subTree);
    if (p.shapeFlag & 128)
      return p.suspense.next();
    const b = m(p.anchor || p.el), S = b && b[ds];
    return S ? m(S) : b;
  };
  let qe = !1;
  const ft = (p, b, S) => {
    p == null ? b._vnode && ye(b._vnode, null, null, !0) : w(
      b._vnode || null,
      p,
      b,
      null,
      null,
      null,
      S
    ), b._vnode = p, qe || (qe = !0, Wa(), rs(), qe = !1);
  }, De = {
    p: w,
    um: ye,
    m: Z,
    r: dt,
    mt: L,
    mc: de,
    pc: T,
    pbc: $e,
    n: Ne,
    o: e
  };
  return {
    render: ft,
    hydrate: void 0,
    createApp: mr(ft)
  };
}
function _n({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function Wt({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Sr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ia(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (ve(n) && ve(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = qt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Ia(s, o)), o.type === On && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Mt && !o.el && (o.el = s.el);
    }
}
function xr(e) {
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
function Us(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Us(t);
}
function ni(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Tr = Symbol.for("v-scx"), Pr = () => Yl(Tr);
function Vr(e, t) {
  return Ea(
    e,
    null,
    { flush: "sync" }
  );
}
function je(e, t, l) {
  return Ea(e, t, l);
}
function Ea(e, t, l = Te) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = Ke({}, l), r = t && n || !t && i !== "post";
  let u;
  if (Rl) {
    if (i === "sync") {
      const y = Pr();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!r) {
      const y = () => {
      };
      return y.stop = Ct, y.resume = Ct, y.pause = Ct, y;
    }
  }
  const d = Je;
  o.call = (y, k, w) => $t(y, d, k, w);
  let g = !1;
  i === "post" ? o.scheduler = (y) => {
    Ze(y, d && d.suspense);
  } : i !== "sync" && (g = !0, o.scheduler = (y, k) => {
    k ? y() : Ta(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), g && (y.flags |= 2, d && (y.id = d.uid, y.i = d));
  };
  const m = Fo(e, t, o);
  return Rl && (u ? u.push(m) : r && m()), m;
}
function Or(e, t, l) {
  const n = this.proxy, a = _e(e) ? e.includes(".") ? Ms(n, e) : () => n[e] : e.bind(n, n);
  let i;
  ge(t) ? i = t : (i = t.handler, l = t);
  const s = _l(this), o = Ea(a, i.bind(n), l);
  return s(), o;
}
function Ms(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function St(e, t, l = Te) {
  const n = Ma(), a = ut(t), i = Rt(t), s = Rs(e, a), o = Do((r, u) => {
    let d, g = Te, m;
    return Vr(() => {
      const y = e[a];
      it(d, y) && (d = y, u());
    }), {
      get() {
        return r(), l.get ? l.get(d) : d;
      },
      set(y) {
        const k = l.set ? l.set(y) : y;
        if (!it(k, d) && !(g !== Te && it(y, g)))
          return;
        const w = n.vnode.props;
        w && // check if parent has passed v-model
        (t in w || a in w || i in w) && (`onUpdate:${t}` in w || `onUpdate:${a}` in w || `onUpdate:${i}` in w) || (d = y, u()), n.emit(`update:${t}`, k), it(y, k) && it(y, g) && !it(k, m) && u(), g = y, m = k;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let r = 0;
    return {
      next() {
        return r < 2 ? { value: r++ ? s || Te : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Rs = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ut(t)}Modifiers`] || e[`${Rt(t)}Modifiers`];
function Ar(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Te;
  let a = l;
  const i = t.startsWith("update:"), s = i && Rs(n, t.slice(7));
  s && (s.trim && (a = l.map((d) => _e(d) ? d.trim() : d)), s.number && (a = l.map(ln)));
  let o, r = n[o = Un(t)] || // also try camelCase event handler (#2249)
  n[o = Un(ut(t))];
  !r && i && (r = n[o = Un(Rt(t))]), r && $t(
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
    e.emitted[o] = !0, $t(
      u,
      e,
      6,
      a
    );
  }
}
const Ir = /* @__PURE__ */ new WeakMap();
function js(e, t, l = !1) {
  const n = l ? Ir : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!ge(e)) {
    const r = (u) => {
      const d = js(u, t, !0);
      d && (o = !0, Ke(s, d));
    };
    !l && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  return !i && !o ? (Ee(e) && n.set(e, null), null) : (ve(i) ? i.forEach((r) => s[r] = null) : Ke(s, i), Ee(e) && n.set(e, s), s);
}
function Vn(e, t) {
  return !e || !bn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ve(e, t[0].toLowerCase() + t.slice(1)) || Ve(e, Rt(t)) || Ve(e, t));
}
function ai(e) {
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
    renderCache: d,
    props: g,
    data: m,
    setupState: y,
    ctx: k,
    inheritAttrs: w
  } = e, U = on(e);
  let N, le;
  try {
    if (l.shapeFlag & 4) {
      const I = a || n, G = I;
      N = wt(
        u.call(
          G,
          I,
          d,
          g,
          y,
          m,
          k
        )
      ), le = o;
    } else {
      const I = t;
      N = wt(
        I.length > 1 ? I(
          g,
          { attrs: o, slots: s, emit: r }
        ) : I(
          g,
          null
        )
      ), le = t.props ? o : Er(o);
    }
  } catch (I) {
    Vl.length = 0, xn(I, e, 1), N = oe(Mt);
  }
  let J = N;
  if (le && w !== !1) {
    const I = Object.keys(le), { shapeFlag: G } = J;
    I.length && G & 7 && (i && I.some(ha) && (le = Ur(
      le,
      i
    )), J = fl(J, le, !1, !0));
  }
  return l.dirs && (J = fl(J, null, !1, !0), J.dirs = J.dirs ? J.dirs.concat(l.dirs) : l.dirs), l.transition && Pa(J, l.transition), N = J, on(U), N;
}
const Er = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || bn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Ur = (e, t) => {
  const l = {};
  for (const n in e)
    (!ha(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Mr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: r } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && r >= 0) {
    if (r & 1024)
      return !0;
    if (r & 16)
      return n ? ii(n, s, u) : !!s;
    if (r & 8) {
      const d = t.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        const m = d[g];
        if (s[m] !== n[m] && !Vn(u, m))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? ii(n, s, u) : !0 : !!s;
  return !1;
}
function ii(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !Vn(l, i))
      return !0;
  }
  return !1;
}
function Rr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Ns = (e) => e.__isSuspense;
function jr(e, t) {
  t && t.pendingBranch ? ve(e) ? t.effects.push(...e) : t.effects.push(e) : Ho(e);
}
const _ = Symbol.for("v-fgt"), On = Symbol.for("v-txt"), Mt = Symbol.for("v-cmt"), qn = Symbol.for("v-stc"), Vl = [];
let rt = null;
function c(e = !1) {
  Vl.push(rt = e ? null : []);
}
function Nr() {
  Vl.pop(), rt = Vl[Vl.length - 1] || null;
}
let Ul = 1;
function dn(e, t = !1) {
  Ul += e, e < 0 && rt && t && (rt.hasOnce = !0);
}
function Ds(e) {
  return e.dynamicChildren = Ul > 0 ? rt || il : null, Nr(), Ul > 0 && rt && rt.push(e), e;
}
function v(e, t, l, n, a, i) {
  return Ds(
    f(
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
function ke(e, t, l, n, a) {
  return Ds(
    oe(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function Ml(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function yl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const _s = ({ key: e }) => e ?? null, Zl = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? _e(e) || Ge(e) || ge(e) ? { i: He, r: e, k: t, f: !!l } : e : null);
function f(e, t = null, l = null, n = 0, a = null, i = e === _ ? 0 : 1, s = !1, o = !1) {
  const r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && _s(t),
    ref: t && Zl(t),
    scopeId: cs,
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
    ctx: He
  };
  return o ? (Ua(r, l), i & 128 && e.normalize(r)) : l && (r.shapeFlag |= _e(l) ? 8 : 16), Ul > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  rt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && rt.push(r), r;
}
const oe = Dr;
function Dr(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === bs) && (e = Mt), Ml(e)) {
    const o = fl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Ua(o, l), Ul > 0 && !i && rt && (o.shapeFlag & 6 ? rt[rt.indexOf(e)] = o : rt.push(o)), o.patchFlag = -2, o;
  }
  if (Jr(e) && (e = e.__vccOpts), t) {
    t = _r(t);
    let { class: o, style: r } = t;
    o && !_e(o) && (t.class = Qe(o)), Ee(r) && (xa(r) && !ve(r) && (r = Ke({}, r)), t.style = dl(r));
  }
  const s = _e(e) ? 1 : Ns(e) ? 128 : Ko(e) ? 64 : Ee(e) ? 4 : ge(e) ? 2 : 0;
  return f(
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
function _r(e) {
  return e ? xa(e) || Ps(e) ? Ke({}, e) : e : null;
}
function fl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: r } = e, u = t ? Zt(a || {}, t) : a, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && _s(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? ve(i) ? i.concat(Zl(t)) : [i, Zl(t)] : Zl(t)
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
    patchFlag: t && e.type !== _ ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && fl(e.ssContent),
    ssFallback: e.ssFallback && fl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && n && Pa(
    d,
    r.clone(d)
  ), d;
}
function X(e = " ", t = 0) {
  return oe(On, null, e, t);
}
function A(e = "", t = !1) {
  return t ? (c(), ke(Mt, null, e)) : oe(Mt, null, e);
}
function wt(e) {
  return e == null || typeof e == "boolean" ? oe(Mt) : ve(e) ? oe(
    _,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ml(e) ? qt(e) : oe(On, null, String(e));
}
function qt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : fl(e);
}
function Ua(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (ve(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Ua(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !Ps(t) ? t._ctx = He : a === 3 && He && (He.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ge(t) ? (t = { default: t, _ctx: He }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [X(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Zt(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = Qe([t.class, n.class]));
      else if (a === "style")
        t.style = dl([t.style, n.style]);
      else if (bn(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(ve(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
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
const qr = Ss();
let Lr = 0;
function Fr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || qr, i = {
    uid: Lr++,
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
    scope: new vo(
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
    propsOptions: Os(n, a),
    emitsOptions: js(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Te,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Te,
    data: Te,
    props: Te,
    attrs: Te,
    slots: Te,
    refs: Te,
    setupState: Te,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Ar.bind(null, i), e.ce && e.ce(i), i;
}
let Je = null;
const Ma = () => Je || He;
let fn, na;
{
  const e = Cn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  fn = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => Je = l
  ), na = t(
    "__VUE_SSR_SETTERS__",
    (l) => Rl = l
  );
}
const _l = (e) => {
  const t = Je;
  return fn(e), e.scope.on(), () => {
    e.scope.off(), fn(t);
  };
}, si = () => {
  Je && Je.scope.off(), fn(null);
};
function qs(e) {
  return e.vnode.shapeFlag & 4;
}
let Rl = !1;
function Br(e, t = !1, l = !1) {
  t && na(t);
  const { props: n, children: a } = e.vnode, i = qs(e);
  pr(e, n, i, t), kr(e, a, l || t);
  const s = i ? zr(e, t) : void 0;
  return t && na(!1), s;
}
function zr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, or);
  const { setup: n } = l;
  if (n) {
    Et();
    const a = e.setupContext = n.length > 1 ? Kr(e) : null, i = _l(e), s = Nl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Ni(s);
    if (Ut(), i(), (o || e.sp) && !ul(e) && ms(e), o) {
      if (s.then(si, si), t)
        return s.then((r) => {
          oi(e, r);
        }).catch((r) => {
          xn(r, e, 0);
        });
      e.asyncDep = s;
    } else
      oi(e, s);
  } else
    Ls(e);
}
function oi(e, t, l) {
  ge(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ee(t) && (e.setupState = is(t)), Ls(e);
}
function Ls(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Ct);
  {
    const a = _l(e);
    Et();
    try {
      rr(e);
    } finally {
      Ut(), a();
    }
  }
}
const Hr = {
  get(e, t) {
    return We(e, "get", ""), e[t];
  }
};
function Kr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Hr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function An(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(is(Mo(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Pl)
        return Pl[l](e);
    },
    has(t, l) {
      return l in t || l in Pl;
    }
  })) : e.proxy;
}
function Wr(e, t = !0) {
  return ge(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Jr(e) {
  return ge(e) && "__vccOpts" in e;
}
const se = (e, t) => qo(e, t, Rl);
function ie(e, t, l) {
  try {
    dn(-1);
    const n = arguments.length;
    return n === 2 ? Ee(t) && !ve(t) ? Ml(t) ? oe(e, null, [t]) : oe(e, t) : oe(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Ml(l) && (l = [l]), oe(e, t, l));
  } finally {
    dn(1);
  }
}
const Gr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let aa;
const ri = typeof window < "u" && window.trustedTypes;
if (ri)
  try {
    aa = /* @__PURE__ */ ri.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Fs = aa ? (e) => aa.createHTML(e) : (e) => e, Xr = "http://www.w3.org/2000/svg", Yr = "http://www.w3.org/1998/Math/MathML", Vt = typeof document < "u" ? document : null, ui = Vt && /* @__PURE__ */ Vt.createElement("template"), Zr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Vt.createElementNS(Xr, e) : t === "mathml" ? Vt.createElementNS(Yr, e) : l ? Vt.createElement(e, { is: l }) : Vt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => Vt.createTextNode(e),
  createComment: (e) => Vt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Vt.querySelector(e),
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
      ui.innerHTML = Fs(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = ui.content;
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
}, Qr = Symbol("_vtc");
function eu(e, t, l) {
  const n = e[Qr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const vn = Symbol("_vod"), Bs = Symbol("_vsh"), ia = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[vn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : bl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), bl(e, !0), n.enter(e)) : n.leave(e, () => {
      bl(e, !1);
    }) : bl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    bl(e, t);
  }
};
function bl(e, t) {
  e.style.display = t ? e[vn] : "none", e[Bs] = !t;
}
const tu = Symbol(""), lu = /(?:^|;)\s*display\s*:/;
function nu(e, t, l) {
  const n = e.style, a = _e(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (_e(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && Ql(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && Ql(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), Ql(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[tu];
      s && (l += ";" + s), n.cssText = l, i = lu.test(l);
    }
  } else t && e.removeAttribute("style");
  vn in e && (e[vn] = i ? n.display : "", e[Bs] && (n.display = "none"));
}
const ci = /\s*!important$/;
function Ql(e, t, l) {
  if (ve(l))
    l.forEach((n) => Ql(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = au(e, t);
    ci.test(l) ? e.setProperty(
      Rt(n),
      l.replace(ci, ""),
      "important"
    ) : e[n] = l;
  }
}
const di = ["Webkit", "Moz", "ms"], Ln = {};
function au(e, t) {
  const l = Ln[t];
  if (l)
    return l;
  let n = ut(t);
  if (n !== "filter" && n in e)
    return Ln[t] = n;
  n = wn(n);
  for (let a = 0; a < di.length; a++) {
    const i = di[a] + n;
    if (i in e)
      return Ln[t] = i;
  }
  return t;
}
const fi = "http://www.w3.org/1999/xlink";
function vi(e, t, l, n, a, i = co(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(fi, t.slice(6, t.length)) : e.setAttributeNS(fi, t, l) : l == null || i && !Li(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : gt(l) ? String(l) : l
  );
}
function mi(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Fs(l) : l);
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
    o === "boolean" ? l = Li(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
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
function iu(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const hi = Symbol("_vei");
function su(e, t, l, n, a = null) {
  const i = e[hi] || (e[hi] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, r] = ou(t);
    if (n) {
      const u = i[t] = cu(
        n,
        a
      );
      It(e, o, u, r);
    } else s && (iu(e, o, s, r), i[t] = void 0);
  }
}
const pi = /(?:Once|Passive|Capture)$/;
function ou(e) {
  let t;
  if (pi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(pi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Rt(e.slice(2)), t];
}
let Fn = 0;
const ru = /* @__PURE__ */ Promise.resolve(), uu = () => Fn || (ru.then(() => Fn = 0), Fn = Date.now());
function cu(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    $t(
      du(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = uu(), l;
}
function du(e, t) {
  if (ve(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const gi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fu = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? eu(e, n, s) : t === "style" ? nu(e, l, n) : bn(t) ? ha(t) || su(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : vu(e, t, n, s)) ? (mi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && vi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !_e(n)) ? mi(e, ut(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), vi(e, t, n, s));
};
function vu(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && gi(t) && ge(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return gi(t) && _e(l) ? !1 : t in e;
}
const zt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ve(t) ? (l) => Gl(t, l) : t;
};
function mu(e) {
  e.target.composing = !0;
}
function yi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ht = Symbol("_assign"), Ie = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[ht] = zt(a);
    const i = n || a.props && a.props.type === "number";
    It(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = ln(o)), e[ht](o);
    }), l && It(e, "change", () => {
      e.value = e.value.trim();
    }), t || (It(e, "compositionstart", mu), It(e, "compositionend", yi), It(e, "change", yi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[ht] = zt(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? ln(e.value) : e.value, r = t ?? "";
    o !== r && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === r) || (e.value = r));
  }
}, vl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[ht] = zt(l), It(e, "change", () => {
      const n = e._modelValue, a = ml(e), i = e.checked, s = e[ht];
      if (ve(n)) {
        const o = ya(n, a), r = o !== -1;
        if (i && !r)
          s(n.concat(a));
        else if (!i && r) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (hl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(Hs(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: bi,
  beforeUpdate(e, t, l) {
    e[ht] = zt(l), bi(e, t, l);
  }
};
function bi(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (ve(t))
    a = ya(t, n.props.value) > -1;
  else if (hl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = Qt(t, Hs(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const zs = {
  created(e, { value: t }, l) {
    e.checked = Qt(t, l.props.value), e[ht] = zt(l), It(e, "change", () => {
      e[ht](ml(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[ht] = zt(n), t !== l && (e.checked = Qt(t, n.props.value));
  }
}, Be = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = hl(t);
    It(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? ln(ml(s)) : ml(s)
      );
      e[ht](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Tn(() => {
        e._assigning = !1;
      });
    }), e[ht] = zt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    ki(e, t);
  },
  beforeUpdate(e, t, l) {
    e[ht] = zt(l);
  },
  updated(e, { value: t }) {
    e._assigning || ki(e, t);
  }
};
function ki(e, t) {
  const l = e.multiple, n = ve(t);
  if (!(l && !n && !hl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = ml(s);
      if (l)
        if (n) {
          const r = typeof o;
          r === "string" || r === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = ya(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Qt(ml(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function ml(e) {
  return "_value" in e ? e._value : e.value;
}
function Hs(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Ks = {
  created(e, t, l) {
    Kl(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    Kl(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    Kl(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    Kl(e, t, l, n, "updated");
  }
};
function hu(e, t) {
  switch (e) {
    case "SELECT":
      return Be;
    case "TEXTAREA":
      return Ie;
    default:
      switch (t) {
        case "checkbox":
          return vl;
        case "radio":
          return zs;
        default:
          return Ie;
      }
  }
}
function Kl(e, t, l, n, a) {
  const s = hu(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const pu = ["ctrl", "shift", "alt", "meta"], gu = {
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
  exact: (e, t) => pu.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ae = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = gu[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, yu = {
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
      (s) => s === i || yu[s] === i
    ))
      return e(a);
  }));
}, bu = /* @__PURE__ */ Ke({ patchProp: fu }, Zr);
let wi;
function ku() {
  return wi || (wi = Cr(bu));
}
const Ra = ((...e) => {
  const t = ku().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Cu(n);
    if (!a) return;
    const i = t._component;
    !ge(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, wu(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function wu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Cu(e) {
  return _e(e) ? document.querySelector(e) : e;
}
const $u = ["width", "height"], Su = ["innerHTML"], xu = ["href"], bt = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (c(), v("svg", {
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
      te(t) ? (c(), v("g", {
        key: 0,
        innerHTML: te(t)[e.name]
      }, null, 8, Su)) : (c(), v("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, xu))
    ], 8, $u));
  }
}, Tu = { class: "dt-photo" }, Pu = ["src", "alt"], Ci = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = V(!1);
    return je(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (c(), v("span", Tu, [
      e.src && !l.value ? (c(), v("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, Pu)) : (c(), ke(bt, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Vu(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = vt(l), o = t.filter((g) => g.searchable !== !1), r = [];
  for (const { key: g, type: m } of t) {
    const y = n[g];
    if (y != null) {
      if (m === "number" || m === "date") {
        const k = m === "number" ? (w) => Number(
          String(w).replace(/[۰-۹٠-٩]/g, (U) => U.charCodeAt(0) & 15)
        ) : String;
        for (const w of ["min", "max"]) {
          if (y[w] == null || y[w] === "") continue;
          const U = k(y[w]);
          r.push(
            (N) => N[g] != null && N[g] !== "" && (w === "min" ? k(N[g]) >= U : k(N[g]) <= U)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const k = new Set(y);
          r.push((w) => k.has(w[g]));
        }
      } else if (vt(y)) {
        const k = vt(y);
        r.push((w) => vt(w[g]).includes(k));
      }
    }
  }
  const u = s || r.length ? e.filter(
    (g) => r.every((m) => m(g)) && (!s || o.some((m) => vt(g[m.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const d = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((g, m) => {
    for (const { key: y, desc: k } of a) {
      const w = g[y], U = m[y];
      if (w == null && U == null) continue;
      if (w == null || U == null) return w == null ? 1 : -1;
      const N = typeof w == "number" && typeof U == "number" ? w - U : d(w, U);
      if (N) return k ? -N : N;
    }
    return 0;
  });
}
function Ou(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Au(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function Iu(e, t) {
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
function Wl(e, t = {}) {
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
const ql = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return ie(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && ie(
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
ql.props = { tone: String, toast: Boolean };
ql.emits = ["dismiss"];
const sa = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ie("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ie("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ie("span", { class: e ? "ck-hidden" : "" }, t)
]);
sa.props = { skeleton: Boolean, label: String };
const ja = ({ title: e }, { slots: t }) => {
  var l, n;
  return ie("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ie("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
ja.props = ["title"];
const Na = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (r, u) => ie(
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
  return ie("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (r, u) => s(o + u)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
Na.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Na.emits = ["update:modelValue"];
const Eu = ["aria-labelledby"], Uu = { class: "between" }, Mu = ["id"], Ll = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = St(e, "modelValue"), l = V(), n = Dl();
    let a;
    return Va(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), je(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (c(), v("dialog", {
      ref_key: "el",
      ref: l,
      class: Qe(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": te(n),
      onClose: s[1] || (s[1] = (o) => {
        var r;
        t.value = !1, (r = te(a)) == null || r.focus();
      }),
      onClick: s[2] || (s[2] = Ae((o) => l.value.close(), ["self"]))
    }, [
      f("div", null, [
        f("div", Uu, [
          f("h2", { id: te(n) }, h(e.title), 9, Mu),
          f("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = (o) => l.value.close())
          }, " × ")
        ]),
        nt(i.$slots, "default")
      ])
    ], 42, Eu));
  }
}, Ru = { class: "ck-search" }, ju = ["aria-label", "placeholder", "onKeydown"], Nu = {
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
    const t = e, l = St(e, "modelValue"), n = V(l.value);
    let a;
    je(l, (r) => {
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
    return pl(() => clearTimeout(a)), (r, u) => (c(), v("label", Ru, [
      nt(r.$slots, "default"),
      ce(f("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (d) => n.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Ht(Ae(i, ["prevent"]), ["enter"]),
          Ht(Ae(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, ju), [
        [Ie, n.value]
      ])
    ]));
  }
}, Du = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], _u = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, at = {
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
    return (t, l) => (c(), v("button", {
      type: e.type,
      class: Qe(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (c(), v("span", _u)) : nt(t.$slots, "icon", { key: 1 }),
      nt(t.$slots, "default")
    ], 10, Du));
  }
}, qu = ["for"], Lu = { class: "ck-entry" }, Fu = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Bu = ["disabled"], zu = ["aria-label", "disabled"], Hu = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Ku = ["role", "aria-label"], Wu = { key: 0 }, Ju = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Gu = { "aria-hidden": "true" }, Xu = {
  key: 0,
  role: "status"
}, Yu = {
  key: 0,
  class: "ck-chips"
}, Zu = ["disabled", "aria-label", "onClick"], Qu = {
  key: 1,
  "aria-live": "polite"
}, en = {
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
    const l = e, n = St(e, "modelValue"), a = t, i = Dl(), s = V(), o = V(), r = V(!1), u = V(""), d = V(-1), g = se(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), m = se(
      () => l.options.map(
        (R) => typeof R == "string" ? { value: R, label: R } : R
      )
    ), y = se(
      () => new Map(m.value.map((R) => [R.value, R.label]))
    ), k = se(
      () => m.value.map((R) => {
        const q = l.grouped ? R.group || "سایر" : "";
        return {
          item: R,
          key: q,
          term: vt(R.label + " " + q + " " + (R.keywords || ""))
        };
      })
    ), w = se(() => {
      const R = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const q = vt(u.value);
      for (const { item: W, key: D, term: O } of k.value)
        O.includes(q) && (R.has(D) || R.set(D, []), R.get(D).push(W));
      let L = 0;
      return Array.from(R, ([W, D]) => ({
        name: W,
        rows: D.map((O) => ({ ...O, index: L++ }))
      }));
    }), U = se(() => w.value.flatMap((R) => R.rows)), N = (R) => g.value.includes(R.value), le = (R) => R.disabled || !N(R) && l.multiple && l.max != null && g.value.length >= l.max, J = se(() => U.value.filter((R) => !le(R)));
    function I(R) {
      d.value = R, Tn(
        () => {
          var q, L;
          return (L = (q = s.value) == null ? void 0 : q.querySelector('[data-active="true"]')) == null ? void 0 : L.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function G() {
      var R;
      I(((R = J.value.find(N) || J.value[0]) == null ? void 0 : R.index) ?? -1);
    }
    je(J, () => {
      r.value && G();
    }), je(u, (R) => a("search", R)), je(
      () => l.disabled,
      (R) => {
        R && K();
      }
    );
    function B() {
      l.disabled || r.value || (r.value = !0, G());
    }
    function K() {
      r.value = !1, u.value = "", d.value = -1;
    }
    function de(R) {
      n.value = g.value.filter((q) => q !== R), o.value.focus();
    }
    function he(R) {
      !R || le(R) || (l.multiple ? (N(R) ? de(R.value) : n.value = [...g.value, R.value], u.value = "") : (n.value = R.value, K()), o.value.focus());
    }
    function $e(R) {
      if (R.isComposing) return;
      if (R.key === "Backspace" && l.multiple && !u.value && g.value.length) {
        R.preventDefault(), de(g.value.at(-1));
        return;
      }
      if (R.key === "Escape" && r.value) {
        R.preventDefault(), R.stopPropagation(), K();
        return;
      }
      if (R.key === "Tab") {
        K();
        return;
      }
      if (R.key === "Enter" || !l.searchable && R.key === " ") {
        R.preventDefault(), r.value ? he(U.value[d.value]) : B();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(R.key) || l.searchable && ["Home", "End"].includes(R.key) && u.value)
        return;
      R.preventDefault();
      const q = J.value, L = r.value;
      if (B(), !q.length) return;
      const W = q.findIndex((O) => O.index === d.value), D = R.key === "Home" ? 0 : R.key === "End" ? q.length - 1 : L ? (W + (R.key === "ArrowDown" ? 1 : -1) + q.length) % q.length : R.key === "ArrowUp" ? q.length - 1 : Math.max(W, 0);
      I(q[D].index);
    }
    function we(R) {
      s.value.contains(R.target) || K();
    }
    return Dt(() => document.addEventListener("pointerdown", we)), pl(() => document.removeEventListener("pointerdown", we)), (R, q) => (c(), v("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: q[5] || (q[5] = (L) => {
        s.value.contains(L.relatedTarget) || K();
      })
    }, [
      f("label", { for: te(i) }, h(e.label), 9, qu),
      f("div", Lu, [
        f("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !g.value.some((L) => L != null && L !== ""),
          id: te(i),
          "aria-expanded": r.value,
          "aria-controls": te(i) + "-list",
          "aria-activedescendant": r.value && d.value >= 0 ? te(i) + "-opt" + d.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : y.value.get(n.value) ?? n.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: $e,
          onClick: B,
          onInput: q[0] || (q[0] = (L) => {
            B(), u.value = L.target.value;
          })
        }, null, 40, Fu),
        e.clearable && g.value.length ? (c(), v("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: q[1] || (q[1] = (L) => {
            n.value = e.multiple ? [] : null, K(), o.value.focus();
          })
        }, " × ", 8, Bu)) : A("", !0),
        f("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: q[2] || (q[2] = Ae(() => {
          }, ["prevent"])),
          onClick: q[3] || (q[3] = (L) => {
            o.value.focus(), r.value ? K() : B();
          })
        }, " ⌄ ", 40, zu)
      ]),
      ce(f("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: te(i) + "-list",
        onMousedown: q[4] || (q[4] = Ae(() => {
        }, ["prevent"]))
      }, [
        (c(!0), v(_, null, ae(w.value, (L) => (c(), v("div", {
          key: L.name,
          role: L.name ? "group" : void 0,
          "aria-label": L.name || void 0
        }, [
          L.name ? (c(), v("strong", Wu, h(L.name), 1)) : A("", !0),
          (c(!0), v(_, null, ae(L.rows, (W) => (c(), v("div", {
            key: W.value,
            role: "option",
            id: te(i) + "-opt" + W.index,
            "aria-selected": N(W),
            "aria-disabled": !!le(W),
            "data-active": d.value === W.index,
            onClick: (D) => he(W)
          }, [
            X(h(W.label), 1),
            f("span", Gu, h(N(W) ? "✓" : ""), 1)
          ], 8, Ju))), 128))
        ], 8, Ku))), 128)),
        U.value.length ? A("", !0) : (c(), v("p", Xu, h(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Hu), [
        [ia, r.value]
      ]),
      e.multiple && g.value.length ? (c(), v("div", Yu, [
        (c(!0), v(_, null, ae(g.value, (L) => (c(), v("span", {
          class: "pill",
          key: L
        }, [
          X(h(y.value.get(L) ?? L), 1),
          f("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(L) ?? L),
            onClick: (W) => de(L)
          }, " × ", 8, Zu)
        ]))), 128))
      ])) : A("", !0),
      e.multiple && e.max != null ? (c(), v("small", Qu, h(g.value.length) + " از " + h(e.max) + " انتخاب شده", 1)) : A("", !0)
    ], 544));
  }
}, Ft = 864e5, ec = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), tc = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), nl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function In(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    ec.formatToParts(e * Ft).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const oa = (e) => new Date(e * Ft).toISOString().slice(0, 10), Jl = (e) => Date.parse(e + "T00:00:00Z") / Ft;
function Bn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Ft;
}
function lc(e) {
  const { year: t, month: l, date: n } = In(e);
  return nl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function En(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Ft;
  return l - In(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const $i = En(1200), Si = En(1600) - 1, zn = (e) => (e % 7 + 12) % 7;
function Ws(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function nc(e) {
  const t = Ws(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = En(l, n) + a - 1;
  return In(i).month === n ? i : null;
}
const ac = { months: tc, parts: In, start: En, display: lc, parse: nc }, Js = {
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
    return nl(oa(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Ws(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Ft;
    return Js.parts(i).month === n ? i : null;
  }
}, ic = { class: "ck-field" }, sc = ["for"], oc = { class: "ck-date" }, rc = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], uc = ["aria-label", "disabled"], cc = ["id"], dc = ["aria-label"], fc = { class: "between" }, vc = { class: "ck-month" }, mc = ["disabled"], hc = ["value"], pc = ["value", "disabled"], gc = ["value"], yc = ["value"], bc = ["disabled"], kc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], wc = { class: "ck-actions" }, Cc = ["disabled"], mn = {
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
      () => t.calendar === "gregory" ? Js : ac
    ), n = (T) => l.value.parts(T), a = (T, x) => l.value.start(T, x), i = (T) => l.value.display(T), s = (T) => l.value.parse(T), o = se(() => l.value.months), r = St(e, "modelValue"), u = Dl(), d = V(), g = V(), m = V(""), y = V(""), k = V(Bn()), w = V(Bn()), U = se(
      () => t.min ? Math.max($i, Jl(t.min)) : $i
    ), N = se(
      () => t.max ? Math.min(Si, Jl(t.max)) : Si
    ), le = se(() => r.value ? Jl(r.value) : null), J = se(() => n(k.value)), I = se(() => a(J.value.year, J.value.month)), G = se(
      () => J.value.month === 12 ? a(J.value.year + 1) : a(J.value.year, J.value.month + 1)
    ), B = se(
      () => Array.from(
        { length: Math.max(0, n(N.value).year - n(U.value).year + 1) },
        (T, x) => n(U.value).year + x
      )
    );
    function K(T) {
      return T >= U.value && T <= N.value;
    }
    function de(T = "") {
      var x;
      y.value = T, (x = g.value) == null || x.setCustomValidity(T);
    }
    function he(T) {
      de(
        T == null ? m.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : K(T) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    je(
      [r, g, l],
      ([T]) => {
        const x = T ? Jl(T) : null;
        m.value = x === null ? "" : Number.isFinite(x) ? i(x) : T, T ? he(x) : de();
      },
      { immediate: !0 }
    ), je([U, N], () => he(s(m.value)));
    function $e() {
      const T = s(m.value);
      he(T), y.value || (r.value = T === null ? "" : oa(T), T !== null && (m.value = i(T)));
    }
    function we(T) {
      K(T) && (r.value = oa(T), m.value = i(T), de(), d.value.close());
    }
    function R() {
      m.value = "", r.value = "", de(), d.value.close(), g.value.focus();
    }
    function q(T, x = !0) {
      k.value = Math.max(U.value, Math.min(N.value, T)), x && Tn(() => {
        var C;
        return (C = d.value.querySelector('[tabindex="0"]')) == null ? void 0 : C.focus();
      });
    }
    function L() {
      w.value = Bn(), d.value.showModal(), q(Number.isFinite(le.value) ? le.value : w.value);
    }
    function W(T, x, C = !1) {
      const Z = x === 12 ? a(T + 1) : a(T, x + 1);
      q(Math.min(a(T, x) + J.value.date - 1, Z - 1), C);
    }
    function D(T, x = !1) {
      const { year: C, month: Z } = n(T > 0 ? G.value : I.value - 1);
      W(C, Z, x);
    }
    function O(T) {
      const x = k.value, C = getComputedStyle(d.value).direction === "rtl", Z = {
        ArrowLeft: C ? 1 : -1,
        ArrowRight: C ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -zn(x),
        End: 6 - zn(x)
      }[T.key];
      if (Z !== void 0) q(x + Z);
      else if (["PageUp", "PageDown"].includes(T.key)) {
        const ye = T.key === "PageUp" ? -1 : 1;
        T.shiftKey ? W(J.value.year + ye, J.value.month, !0) : D(ye, !0);
      } else return;
      T.preventDefault();
    }
    return (T, x) => (c(), v("div", ic, [
      f("label", { for: te(u) }, h(e.label), 9, sc),
      f("div", oc, [
        ce(f("input", {
          ref_key: "input",
          ref: g,
          id: te(u),
          "onUpdate:modelValue": x[0] || (x[0] = (C) => m.value = C),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": te(u) + "hint",
          onInput: x[1] || (x[1] = (C) => de()),
          onInvalid: x[2] || (x[2] = (C) => he(s(m.value))),
          onBlur: $e,
          onKeydown: [
            Ht(Ae($e, ["prevent"]), ["enter"]),
            Ht(Ae(L, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, rc), [
          [Ie, m.value]
        ]),
        f("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || U.value > N.value,
          onClick: L
        }, [...x[10] || (x[10] = [
          f("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            f("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            f("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, uc)
      ]),
      f("small", {
        id: te(u) + "hint",
        "aria-live": "polite",
        class: Qe({ "ck-error": y.value })
      }, h(y.value || "سال / ماه / روز"), 11, cc),
      f("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: d,
        "aria-label": "انتخاب " + e.label,
        onClick: x[9] || (x[9] = Ae((C) => d.value.close(), ["self"]))
      }, [
        f("div", null, [
          f("div", fc, [
            f("strong", null, h(e.label), 1),
            f("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: x[3] || (x[3] = (C) => d.value.close())
            }, " × ")
          ]),
          f("div", vc, [
            f("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: I.value <= U.value,
              onClick: x[4] || (x[4] = (C) => D(-1))
            }, " ‹ ", 8, mc),
            f("select", {
              "aria-label": "ماه",
              value: J.value.month,
              onChange: x[5] || (x[5] = (C) => W(J.value.year, +C.target.value))
            }, [
              (c(!0), v(_, null, ae(o.value, (C, Z) => (c(), v("option", {
                key: C,
                value: Z + 1,
                disabled: Z + 1 < (J.value.year === n(U.value).year ? n(U.value).month : 1) || Z + 1 > (J.value.year === n(N.value).year ? n(N.value).month : 12)
              }, h(C), 9, pc))), 128))
            ], 40, hc),
            f("select", {
              "aria-label": "سال",
              value: J.value.year,
              onChange: x[6] || (x[6] = (C) => W(+C.target.value, J.value.month))
            }, [
              (c(!0), v(_, null, ae(B.value, (C) => (c(), v("option", {
                key: C,
                value: C
              }, h(te(nl)(C)), 9, yc))), 128))
            ], 40, gc),
            f("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: G.value > N.value,
              onClick: x[7] || (x[7] = (C) => D(1))
            }, " › ", 8, bc)
          ]),
          f("div", {
            class: "ck-grid",
            onKeydown: O
          }, [
            (c(), v(_, null, ae(["ش", "ی", "د", "س", "چ", "پ", "ج"], (C) => f("small", { key: C }, h(C), 1)), 64)),
            (c(!0), v(_, null, ae(te(zn)(I.value), (C) => (c(), v("span", {
              key: "pad" + C
            }))), 128)),
            (c(!0), v(_, null, ae(G.value - I.value, (C) => (c(), v("button", {
              type: "button",
              key: C,
              "aria-label": te(nl)(C) + " " + o.value[J.value.month - 1] + " " + te(nl)(J.value.year),
              tabindex: I.value + C - 1 === k.value ? 0 : -1,
              disabled: !K(I.value + C - 1),
              "aria-current": I.value + C - 1 === w.value ? "date" : void 0,
              "aria-pressed": I.value + C - 1 === le.value,
              onClick: (Z) => we(I.value + C - 1)
            }, h(te(nl)(C)), 9, kc))), 128))
          ], 32),
          f("div", wc, [
            f("button", {
              type: "button",
              disabled: !K(w.value),
              onClick: x[8] || (x[8] = (C) => we(w.value))
            }, " امروز", 8, Cc),
            e.required ? A("", !0) : (c(), v("button", {
              key: 0,
              type: "button",
              onClick: R
            }, " پاک کردن "))
          ])
        ])
      ], 8, dc)
    ]));
  }
}, $c = { class: "ck-field" }, Sc = ["for"], xc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Tc = ["value"], Pc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Vc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Oc = ["id"], Ac = { key: 0 }, st = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = St(e, "modelValue"), l = Dl();
    return (n, a) => (c(), v("div", $c, [
      f("label", { for: te(l) }, h(e.label), 9, Sc),
      e.options ? ce((c(), v("select", Zt({ key: 0 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (c(!0), v(_, null, ae(e.options, (i) => (c(), v("option", {
          key: i,
          value: i
        }, h(i), 9, Tc))), 128))
      ], 16, xc)), [
        [Be, t.value]
      ]) : e.multiline ? ce((c(), v("textarea", Zt({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Pc)), [
        [Ie, t.value]
      ]) : ce((c(), v("input", Zt({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Vc)), [
        [Ks, t.value]
      ]),
      f("small", {
        id: te(l) + "-hint",
        class: Qe({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        X(h(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (c(), v("span", Ac, h(String(t.value ?? "").length) + " از " + h(n.$attrs.maxlength) + " نویسه", 1)) : A("", !0)
      ], 10, Oc)
    ]));
  }
}), Ic = { key: 1 }, Ec = { class: "row" }, Uc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = St(e, "modelValue"), a = t, i = V({});
    je(n, (o) => {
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
        u != null && (typeof u == "object" ? Object.values(u).some((d) => d != null && d !== "") : String(u).trim()) && (o[r] = u);
      a("apply", o), n.value = !1;
    }
    return (o, r) => (c(), ke(Ll, {
      title: "فیلتر ستون‌ها",
      drawer: "",
      modelValue: n.value,
      "onUpdate:modelValue": r[1] || (r[1] = (u) => n.value = u)
    }, {
      default: Ce(() => [
        n.value ? (c(), v("form", {
          key: 0,
          class: "dt-form",
          onSubmit: Ae(s, ["prevent"])
        }, [
          (c(!0), v(_, null, ae(e.columns, (u) => (c(), v(_, {
            key: u.key
          }, [
            u.options ? (c(), ke(en, {
              key: 0,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (d) => i.value[u.key] = d,
              label: u.label,
              options: u.options,
              searchable: "",
              multiple: "",
              clearable: ""
            }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (c(), v("fieldset", Ic, [
              f("legend", null, h(u.label), 1),
              u.type === "date" ? (c(), v(_, { key: 0 }, [
                oe(mn, {
                  label: "از تاریخ",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (d) => i.value[u.key].min = d
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                oe(mn, {
                  label: "تا تاریخ",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (d) => i.value[u.key].max = d
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (c(), v(_, { key: 1 }, [
                oe(st, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (d) => i.value[u.key].min = d
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                oe(st, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (d) => i.value[u.key].max = d
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (c(), ke(st, {
              key: 2,
              label: u.label,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (d) => i.value[u.key] = d
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          f("div", Ec, [
            oe(at, { type: "submit" }, {
              default: Ce(() => [...r[2] || (r[2] = [
                X("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            oe(at, {
              variant: "ghost",
              onClick: r[0] || (r[0] = (u) => {
                a("apply", {}), n.value = !1;
              })
            }, {
              default: Ce(() => [...r[3] || (r[3] = [
                X("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : A("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Mc = ["data-view", "data-density"], Rc = { class: "dt-head" }, jc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Nc = ["title", "aria-label", "aria-pressed", "onClick"], Dc = {
  key: 0,
  class: "dt-tools dt-primary"
}, _c = { key: 0 }, qc = ["aria-expanded"], Lc = {
  key: 1,
  class: "dt-tools"
}, Fc = ["onClick"], Bc = {
  key: 2,
  class: "dt-tools dt-selection"
}, zc = {
  key: 3,
  class: "dt-cardtools"
}, Hc = { key: 0 }, Kc = ["disabled", "checked", "indeterminate"], Wc = ["value"], Jc = ["onClick"], Gc = {
  key: 4,
  class: "dt-records"
}, Xc = { class: "dt-record-top" }, Yc = ["type", "name", "aria-label", "checked", "onChange"], Zc = { class: "dt-record-title" }, Qc = ["aria-expanded", "onClick"], ed = {
  key: 1,
  class: "dt-description"
}, td = ["aria-label", "aria-busy"], ld = ["aria-label"], nd = {
  key: 0,
  style: { width: "48px" }
}, ad = {
  key: 1,
  style: { width: "48px" }
}, id = {
  key: 2,
  style: { width: "96px" }
}, sd = {
  key: 0,
  scope: "col"
}, od = ["disabled", "checked", "indeterminate"], rd = {
  key: 1,
  class: "ck-hidden"
}, ud = {
  key: 1,
  scope: "col"
}, cd = ["aria-sort"], dd = ["onClick", "title"], fd = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], vd = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, md = { key: 0 }, hd = { key: 0 }, pd = ["type", "name", "aria-label", "checked", "onChange"], gd = { key: 1 }, yd = ["aria-label", "aria-expanded", "onClick"], bd = {
  key: 2,
  class: "dt-actions"
}, kd = { key: 0 }, wd = ["colspan"], Cd = {
  key: 6,
  class: "dt-message"
}, $d = {
  key: 7,
  class: "dt-message"
}, Sd = {
  key: 8,
  class: "dt-message"
}, xd = {
  key: 9,
  class: "dt-foot"
}, Td = { key: 0 }, Pd = ["value"], Vd = { "aria-live": "polite" }, Od = { class: "dt-form" }, Ad = { key: 0 }, Id = { key: 1 }, Ed = ["checked", "disabled", "onChange"], Ud = ["aria-pressed", "aria-label", "onClick"], Md = ["disabled", "aria-label", "onClick"], Rd = ["disabled", "aria-label", "onClick"], jd = { key: 2 }, Da = {
  __name: "DataTable",
  props: /* @__PURE__ */ ct({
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
    const l = e, n = t, a = St(e, "selected"), i = se(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = V(!1), o = Dl(), r = V(1), u = V(l.sizes[0]), d = V(""), g = V({}), m = V([]), y = V(/* @__PURE__ */ new Set()), k = V(!1), w = V(!1), U = kl({ rows: [], total: 0 }), N = V(!1), le = V(!1), J = V(0), I = se(() => l.loading || N.value), G = se(
      () => l.error || (le.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), B = (z) => z.toLocaleString(l.locale), K = (z) => z[l.rowKey], de = se(
      () => l.columns.filter((z) => z.filterable !== !1)
    ), he = se((z) => {
      const j = {
        locale: l.locale,
        search: i.value.search ? d.value : "",
        sort: i.value.sort ? m.value : [],
        filters: i.value.filters ? { ...g.value } : {}
      };
      return z && z.search === j.search && z.locale === j.locale && JSON.stringify(z.sort) === JSON.stringify(j.sort) && JSON.stringify(z.filters) === JSON.stringify(j.filters) ? z : j;
    }), $e = se(() => i.value.pagination ? u.value : 0);
    je(
      [he, $e],
      () => {
        r.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), je(
      () => l.sizes,
      (z) => {
        z.includes(u.value) || (u.value = z[0]);
      }
    ), je(
      () => i.value.selection,
      () => a.value = []
    ), je(
      () => i.value.multiSort,
      (z) => {
        z || (m.value = m.value.slice(0, 1));
      }
    );
    const we = se(
      () => l.loadPage ? U.value.rows : Vu(l.rows, l.columns, he.value)
    ), R = se(
      () => l.loadPage ? U.value.total : we.value.length
    ), q = se(
      () => $e.value ? Math.max(1, Math.ceil(R.value / $e.value)) : 1
    );
    je([r], () => y.value.clear()), je(q, (z) => {
      r.value > z && (r.value = z);
    });
    const L = se(
      () => l.loadPage ? we.value : Ou(we.value, r.value, $e.value)
    );
    je(L, (z) => n("visible", z), { immediate: !0 }), je(
      [() => l.loadPage, he, r, $e, J],
      async ([z, j, $, ue], Le, xt) => {
        if (N.value = !1, le.value = !1, !z) return;
        const Me = new AbortController();
        xt(() => Me.abort()), N.value = !0;
        try {
          const Fe = await z(
            {
              ...j,
              sort: JSON.parse(JSON.stringify(j.sort)),
              filters: JSON.parse(JSON.stringify(j.filters)),
              page: $,
              size: ue
            },
            Me.signal
          );
          if (Me.signal.aborted) return;
          if (!Array.isArray(Fe.rows) || !Number.isSafeInteger(Fe.total) || Fe.total < 0)
            throw Error("Invalid page");
          U.value = Fe, n("loaded", Fe.total);
        } catch (Fe) {
          Me.signal.aborted || (le.value = !0, n("load-error", Fe));
        } finally {
          Me.signal.aborted || (N.value = !1);
        }
      },
      { immediate: !0 }
    );
    function W() {
      J.value++, n("retry");
    }
    const D = se(() => new Set(a.value)), O = se(
      () => L.value.filter((z) => D.value.has(K(z))).length
    );
    function T(z) {
      const j = new Set(a.value);
      for (const $ of L.value)
        z ? j.add(K($)) : j.delete(K($));
      a.value = [...j];
    }
    function x(z, j) {
      const $ = K(z);
      a.value = i.value.selection === "single" ? [$] : j ? [...a.value, $] : a.value.filter((ue) => ue !== $);
    }
    function C(z) {
      y.value.has(z) ? y.value.delete(z) : y.value.add(z);
    }
    const Z = se(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), ye = V(!0);
    function dt() {
      try {
        return Z.value ? JSON.parse(localStorage.getItem(Z.value)) : null;
      } catch {
        return ye.value = !1, null;
      }
    }
    const Ue = dt();
    l.sizes.includes(Ue == null ? void 0 : Ue.size) && (u.value = Ue.size);
    const Se = V(Wl(l.columns, Ue));
    je(Z, () => {
      ye.value = !0;
      const z = dt();
      Se.value = Wl(l.columns, z), u.value = l.sizes.includes(z == null ? void 0 : z.size) ? z.size : l.sizes[0];
    }), je(
      () => l.columns,
      (z) => Se.value = Wl(z, Se.value)
    );
    const Xe = V(!1);
    je(
      [Se, u, Xe],
      ([z, j, $]) => {
        if (Z.value && !$)
          try {
            localStorage.setItem(Z.value, JSON.stringify({ ...z, size: j })), ye.value = !0;
          } catch {
            ye.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ne = se(
      () => ["density", "hide", "reorder", "pin"].some((z) => i.value[z])
    ), qe = se(() => new Map(l.columns.map((z) => [z.key, z]))), ft = se(() => i.value.pin ? Se.value.pin : null), De = se(() => (i.value.reorder ? Se.value.order : [...qe.value.keys()]).filter((j) => !i.value.hide || !Se.value.hidden.includes(j)).map((j) => qe.value.get(j)).sort((j, $) => +($.key === ft.value) - +(j.key === ft.value))), F = se(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function p(z, j) {
      const $ = Se.value.order;
      $.splice(z + j, 0, ...$.splice(z, 1));
    }
    function b(z) {
      return i.value.resize ? Se.value.widths[z.key] : z.width || 150;
    }
    function S(z, j) {
      Se.value.widths[z.key] = Math.max(100, Math.min(600, j));
    }
    function M(z) {
      return getComputedStyle(z).direction === "rtl";
    }
    function P(z, j) {
      const $ = z.currentTarget, ue = M($) ? -1 : 1, Le = b(j), xt = z.clientX;
      $.setPointerCapture(z.pointerId), Xe.value = !0, $.onpointermove = (Me) => S(j, Le + ue * (Me.clientX - xt)), $.onlostpointercapture = () => {
        $.onpointermove = null, Xe.value = !1;
      };
    }
    function E(z) {
      return he.value.sort.find((j) => j.key === z.key);
    }
    function Q(z, j) {
      m.value = Au(
        m.value,
        z.key,
        i.value.multiSort && (j.shiftKey || s.value)
      );
    }
    function ee() {
      const z = Iu(
        l.loadPage ? L.value : we.value,
        De.value.filter(($) => $.exportable !== !1)
      ), j = document.createElement("a");
      j.href = URL.createObjectURL(
        new Blob([z], { type: "text/csv;charset=utf-8" })
      ), j.download = l.title + ".csv", j.click(), setTimeout(() => URL.revokeObjectURL(j.href), 1e3);
    }
    const Y = V(), H = V(!1), fe = V(""), ne = V(!1), re = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, me = se(
      () => l.views.includes(fe.value) ? fe.value : H.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let be;
    Dt(() => {
      l.views.length > 1 && (be = new ResizeObserver(
        ([z]) => H.value = z.contentRect.width < 580
      ), be.observe(Y.value));
    }), pl(() => be == null ? void 0 : be.disconnect());
    const Oe = se(() => l.imageKey && i.value.images !== !1), xe = V("");
    return (z, j) => (c(), v("section", {
      ref_key: "host",
      ref: Y,
      class: Qe(["dt", { "dt-more": ne.value }]),
      "data-view": me.value,
      "data-density": i.value.density ? Se.value.density : "normal"
    }, [
      f("div", Rc, [
        f("h2", null, [
          X(h(e.title) + " ", 1),
          f("small", null, h(B(R.value)), 1)
        ]),
        e.views.length > 1 ? (c(), v("div", jc, [
          (c(!0), v(_, null, ae(e.views, ($) => (c(), v("button", {
            type: "button",
            key: $,
            title: re[$][0],
            "aria-label": re[$][0],
            "aria-pressed": me.value === $,
            onClick: (ue) => fe.value = $
          }, [
            oe(bt, {
              name: re[$][1],
              size: 17
            }, null, 8, ["name"]),
            f("span", null, h(re[$][0]), 1)
          ], 8, Nc))), 128))
        ])) : A("", !0),
        nt(z.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || Ne.value || i.value.csv || i.value.multiSort && i.value.sort ? (c(), v("div", Dc, [
        i.value.search ? (c(), ke(Nu, {
          key: 0,
          delay: e.delay,
          modelValue: d.value,
          "onUpdate:modelValue": j[0] || (j[0] = ($) => d.value = $),
          label: "جست‌وجو در " + e.title
        }, {
          default: Ce(() => [
            oe(bt, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : A("", !0),
        i.value.filters ? (c(), ke(at, {
          key: 1,
          size: "sm",
          variant: "outline",
          onClick: j[1] || (j[1] = ($) => w.value = !0)
        }, {
          default: Ce(() => [
            oe(bt, {
              name: "funnel",
              size: 16
            }),
            j[20] || (j[20] = X("فیلتر ", -1)),
            Object.keys(g.value).length ? (c(), v("span", _c, h(B(Object.keys(g.value).length)), 1)) : A("", !0)
          ]),
          _: 1
        })) : A("", !0),
        Ne.value || i.value.csv || i.value.sort && i.value.multiSort ? (c(), v("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": ne.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: j[2] || (j[2] = ($) => ne.value = !ne.value)
        }, [
          oe(bt, { name: "ellipsis" })
        ], 8, qc)) : A("", !0),
        i.value.sort && i.value.multiSort ? (c(), ke(at, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: j[3] || (j[3] = ($) => s.value = !s.value)
        }, {
          default: Ce(() => [
            oe(bt, {
              name: "list-filter",
              size: 16
            }),
            j[21] || (j[21] = X("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])) : A("", !0),
        Ne.value ? (c(), ke(at, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          onClick: j[4] || (j[4] = ($) => k.value = !0)
        }, {
          default: Ce(() => [
            oe(bt, {
              name: "sliders-horizontal",
              size: 16
            }),
            j[22] || (j[22] = X("نمایش", -1))
          ]),
          _: 1
        })) : A("", !0),
        i.value.csv ? (c(), ke(at, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: I.value || !!G.value || !L.value.length,
          onClick: ee
        }, {
          default: Ce(() => [
            oe(bt, {
              name: "download",
              size: 16
            }),
            X(h(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])) : A("", !0)
      ])) : A("", !0),
      Object.keys(he.value.filters).length ? (c(), v("div", Lc, [
        (c(!0), v(_, null, ae(Object.keys(he.value.filters), ($) => {
          var ue;
          return c(), v("button", {
            type: "button",
            class: "pill",
            key: $,
            onClick: (Le) => delete g.value[$]
          }, h((ue = qe.value.get($)) == null ? void 0 : ue.label) + " × ", 9, Fc);
        }), 128))
      ])) : A("", !0),
      a.value.length && i.value.selection ? (c(), v("div", Bc, [
        f("strong", null, h(B(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !I.value && !G.value ? nt(z.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : A("", !0),
        f("button", {
          type: "button",
          onClick: j[5] || (j[5] = ($) => a.value = [])
        }, "لغو انتخاب")
      ])) : A("", !0),
      me.value !== "table" ? (c(), v("div", zc, [
        i.value.selection === "multiple" ? (c(), v("label", Hc, [
          f("input", {
            type: "checkbox",
            disabled: I.value || !!G.value || !L.value.length,
            checked: !!L.value.length && O.value === L.value.length,
            indeterminate: O.value > 0 && O.value < L.value.length,
            onChange: j[6] || (j[6] = ($) => T($.target.checked))
          }, null, 40, Kc),
          j[23] || (j[23] = X(" انتخاب صفحه", -1))
        ])) : A("", !0),
        i.value.sort ? ce((c(), v("select", {
          key: 1,
          "aria-label": "مرتب‌سازی",
          "onUpdate:modelValue": j[7] || (j[7] = ($) => xe.value = $),
          onChange: j[8] || (j[8] = ($) => {
            xe.value ? Q(qe.value.get(xe.value), $) : m.value = [], xe.value = "";
          })
        }, [
          j[24] || (j[24] = f("option", {
            disabled: "",
            value: ""
          }, "مرتب‌سازی", -1)),
          (c(!0), v(_, null, ae(De.value.filter(($) => $.sortable !== !1), ($) => (c(), v("option", {
            key: $.key,
            value: $.key
          }, h($.label) + " " + h(E($) ? E($).desc ? "↓" : "↑" : ""), 9, Wc))), 128))
        ], 544)), [
          [Be, xe.value]
        ]) : A("", !0),
        (c(!0), v(_, null, ae(he.value.sort, ($) => (c(), v("button", {
          key: $.key,
          type: "button",
          class: "pill",
          onClick: (ue) => Q(qe.value.get($.key), ue)
        }, h(qe.value.get($.key).label) + " " + h($.desc ? "↓" : "↑"), 9, Jc))), 128)),
        he.value.sort.length ? (c(), v("button", {
          key: 2,
          type: "button",
          onClick: j[9] || (j[9] = ($) => m.value = [])
        }, " پاک کردن ترتیب ")) : A("", !0)
      ])) : A("", !0),
      me.value !== "table" && !I.value && !G.value && L.value.length ? (c(), v("div", Gc, [
        (c(!0), v(_, null, ae(L.value, ($) => (c(), v("article", {
          key: K($),
          class: Qe({ "dt-chosen": D.value.has(K($)) })
        }, [
          f("div", Xc, [
            i.value.selection ? (c(), v("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: te(o),
              "aria-label": "انتخاب " + K($),
              checked: D.value.has(K($)),
              onChange: (ue) => x($, ue.target.checked)
            }, null, 40, Yc)) : A("", !0),
            Oe.value ? (c(), ke(Ci, {
              key: 1,
              src: $[e.imageKey],
              alt: $[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : A("", !0),
            f("div", Zc, [
              nt(z.$slots, "heading", { row: $ }, () => [
                f("bdi", null, h($[De.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? nt(z.$slots, "actions", {
              key: 2,
              row: $
            }) : A("", !0)
          ]),
          f("dl", null, [
            (c(!0), v(_, null, ae(De.value, (ue) => (c(), v("div", {
              key: ue.key
            }, [
              f("dt", null, h(ue.label), 1),
              f("dd", null, [
                nt(z.$slots, "cell-" + ue.key, {
                  row: $,
                  value: $[ue.key]
                }, () => [
                  f("bdi", null, h(ue.format ? ue.format($[ue.key]) : $[ue.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (c(), v("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(K($)),
            onClick: (ue) => C(K($))
          }, [
            X(h(y.value.has(K($)) ? "بستن جزئیات" : "جزئیات"), 1),
            oe(bt, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Qc)) : A("", !0),
          i.value.details && y.value.has(K($)) ? (c(), v("div", ed, [
            nt(z.$slots, "details", { row: $ })
          ])) : A("", !0)
        ], 2))), 128))
      ])) : A("", !0),
      me.value === "table" ? (c(), v("div", {
        key: 5,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": I.value
      }, [
        f("table", {
          "aria-label": e.title,
          class: Qe({ "dt-sticky": i.value.sticky }),
          style: dl({
            width: De.value.reduce(($, ue) => $ + b(ue), F.value * 48 + (i.value.actions ? 48 : 0)) + "px"
          })
        }, [
          f("colgroup", null, [
            i.value.selection ? (c(), v("col", nd)) : A("", !0),
            i.value.details ? (c(), v("col", ad)) : A("", !0),
            (c(!0), v(_, null, ae(De.value, ($) => (c(), v("col", {
              key: $.key,
              style: dl({ width: b($) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (c(), v("col", id)) : A("", !0)
          ]),
          f("thead", null, [
            f("tr", null, [
              i.value.selection ? (c(), v("th", sd, [
                i.value.selection === "multiple" ? (c(), v("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: I.value || !!G.value || !L.value.length,
                  checked: !!L.value.length && O.value === L.value.length,
                  indeterminate: O.value > 0 && O.value < L.value.length,
                  onChange: j[10] || (j[10] = ($) => T($.target.checked))
                }, null, 40, od)) : (c(), v("span", rd, "انتخاب"))
              ])) : A("", !0),
              i.value.details ? (c(), v("th", ud, [...j[25] || (j[25] = [
                f("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : A("", !0),
              (c(!0), v(_, null, ae(De.value, ($) => {
                var ue;
                return c(), v("th", {
                  key: $.key,
                  scope: "col",
                  class: Qe({ "dt-pin": ft.value === $.key }),
                  "aria-sort": E($) && ((ue = he.value.sort[0]) == null ? void 0 : ue.key) === $.key ? E($).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && $.sortable !== !1 ? (c(), v("button", {
                    key: 0,
                    type: "button",
                    onClick: (Le) => Q($, Le),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : $.label
                  }, [
                    X(h($.label) + " ", 1),
                    f("span", null, h(E($) ? E($).desc ? "↓" : "↑" : "↕") + h(E($) && m.value.length > 1 ? B(m.value.indexOf(E($)) + 1) : ""), 1)
                  ], 8, dd)) : (c(), v(_, { key: 1 }, [
                    X(h($.label), 1)
                  ], 64)),
                  i.value.resize && $.resizable !== !1 ? (c(), v("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + $.label,
                    "aria-valuenow": b($),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ae((Le) => P(Le, $), ["prevent"]),
                    onKeydown: [
                      Ht(Ae((Le) => S($, b($) + (M(Le.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Ht(Ae((Le) => S($, b($) + (M(Le.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, fd)) : A("", !0)
                ], 10, cd);
              }), 128)),
              i.value.actions ? (c(), v("th", vd, [...j[26] || (j[26] = [
                f("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : A("", !0)
            ])
          ]),
          !I.value && !G.value ? (c(), v("tbody", md, [
            (c(!0), v(_, null, ae(L.value, ($) => (c(), v(_, {
              key: K($)
            }, [
              f("tr", {
                class: Qe({ "dt-chosen": D.value.has(K($)) })
              }, [
                i.value.selection ? (c(), v("td", hd, [
                  f("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: te(o),
                    "aria-label": "انتخاب " + K($),
                    checked: D.value.has(K($)),
                    onChange: (ue) => x($, ue.target.checked)
                  }, null, 40, pd)
                ])) : A("", !0),
                i.value.details ? (c(), v("td", gd, [
                  f("button", {
                    type: "button",
                    "aria-label": "جزئیات " + K($),
                    "aria-expanded": y.value.has(K($)),
                    onClick: (ue) => C(K($))
                  }, [
                    oe(bt, {
                      name: y.value.has(K($)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, yd)
                ])) : A("", !0),
                (c(!0), v(_, null, ae(De.value, (ue) => (c(), v("td", {
                  key: ue.key,
                  class: Qe({ "dt-pin": ft.value === ue.key })
                }, [
                  Oe.value && ue.key === De.value[0].key ? (c(), ke(Ci, {
                    key: 0,
                    src: $[e.imageKey],
                    alt: $[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : A("", !0),
                  nt(z.$slots, "cell-" + ue.key, {
                    row: $,
                    value: $[ue.key]
                  }, () => [
                    f("bdi", null, h(ue.format ? ue.format($[ue.key]) : $[ue.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (c(), v("td", bd, [
                  nt(z.$slots, "actions", { row: $ })
                ])) : A("", !0)
              ], 2),
              i.value.details && y.value.has(K($)) ? (c(), v("tr", kd, [
                f("td", {
                  colspan: De.value.length + F.value
                }, [
                  nt(z.$slots, "details", { row: $ })
                ], 8, wd)
              ])) : A("", !0)
            ], 64))), 128))
          ])) : A("", !0)
        ], 14, ld)
      ], 8, td)) : A("", !0),
      I.value ? (c(), v("div", Cd, [
        oe(te(sa), { skeleton: "" }),
        oe(te(sa))
      ])) : G.value ? (c(), v("div", $d, [
        oe(te(ql), { tone: "danger" }, {
          default: Ce(() => [
            X(h(G.value), 1)
          ]),
          _: 1
        }),
        oe(at, {
          size: "sm",
          onClick: W
        }, {
          default: Ce(() => [...j[27] || (j[27] = [
            X("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : L.value.length ? A("", !0) : (c(), v("div", Sd, [
        oe(te(ja), { title: "نتیجه‌ای پیدا نشد" }, {
          default: Ce(() => [
            d.value || Object.keys(he.value.filters).length ? (c(), ke(at, {
              key: 0,
              variant: "soft",
              onClick: j[11] || (j[11] = ($) => {
                g.value = {}, d.value = "";
              })
            }, {
              default: Ce(() => [...j[28] || (j[28] = [
                X("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : A("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (c(), v("div", xd, [
        i.value.size ? (c(), v("label", Td, [
          j[29] || (j[29] = X("ردیف ", -1)),
          ce(f("select", {
            "onUpdate:modelValue": j[12] || (j[12] = ($) => u.value = $),
            "aria-label": "تعداد ردیف"
          }, [
            (c(!0), v(_, null, ae(e.sizes, ($) => (c(), v("option", {
              key: $,
              value: $
            }, h(B($)), 9, Pd))), 128))
          ], 512), [
            [Be, u.value]
          ])
        ])) : A("", !0),
        f("span", Vd, h(B(R.value ? (r.value - 1) * u.value + 1 : 0)) + " تا " + h(B(Math.min(r.value * u.value, R.value))) + " از " + h(B(R.value)), 1),
        q.value > 1 ? (c(), ke(te(Na), {
          key: 1,
          total: q.value,
          modelValue: r.value,
          "onUpdate:modelValue": j[13] || (j[13] = ($) => r.value = $),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : A("", !0)
      ])) : A("", !0),
      i.value.filters ? (c(), ke(Uc, {
        key: 10,
        modelValue: w.value,
        "onUpdate:modelValue": j[14] || (j[14] = ($) => w.value = $),
        columns: de.value,
        filters: g.value,
        onApply: j[15] || (j[15] = ($) => g.value = $)
      }, null, 8, ["modelValue", "columns", "filters"])) : A("", !0),
      oe(Ll, {
        modelValue: k.value,
        "onUpdate:modelValue": j[19] || (j[19] = ($) => k.value = $),
        title: "تنظیمات نمایش",
        drawer: ""
      }, {
        default: Ce(() => [
          f("div", Od, [
            i.value.density ? (c(), v("label", Ad, [
              j[31] || (j[31] = X("تراکم ردیف‌ها ", -1)),
              ce(f("select", {
                "onUpdate:modelValue": j[16] || (j[16] = ($) => Se.value.density = $)
              }, [...j[30] || (j[30] = [
                f("option", { value: "compact" }, "فشرده", -1),
                f("option", { value: "normal" }, "معمولی", -1),
                f("option", { value: "comfortable" }, "باز", -1)
              ])], 512), [
                [Be, Se.value.density]
              ])
            ])) : A("", !0),
            i.value.pin ? (c(), v("p", Id, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : A("", !0),
            (c(!0), v(_, null, ae(Se.value.order, ($, ue) => {
              var Le, xt;
              return c(), v("div", {
                class: "dt-config",
                key: $
              }, [
                f("label", null, [
                  i.value.hide ? (c(), v("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !Se.value.hidden.includes($),
                    disabled: De.value.length === 1 && De.value[0].key === $,
                    onChange: (Me) => Se.value.hidden = Me.target.checked ? Se.value.hidden.filter((Fe) => Fe !== $) : [...Se.value.hidden, $]
                  }, null, 40, Ed)) : A("", !0),
                  X(h((Le = qe.value.get($)) == null ? void 0 : Le.label), 1)
                ]),
                i.value.pin ? (c(), v("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": Se.value.pin === $,
                  "aria-label": "ثابت کردن " + ((xt = qe.value.get($)) == null ? void 0 : xt.label),
                  onClick: (Me) => Se.value.pin = Se.value.pin === $ ? null : $
                }, h(Se.value.pin === $ ? "آزاد" : "ثابت"), 9, Ud)) : A("", !0),
                i.value.reorder ? (c(), v(_, { key: 1 }, [
                  f("button", {
                    type: "button",
                    disabled: ue === 0,
                    "aria-label": "بالا " + $,
                    onClick: (Me) => p(ue, -1)
                  }, " ↑", 8, Md),
                  f("button", {
                    type: "button",
                    disabled: ue === Se.value.order.length - 1,
                    "aria-label": "پایین " + $,
                    onClick: (Me) => p(ue, 1)
                  }, " ↓ ", 8, Rd)
                ], 64)) : A("", !0)
              ]);
            }), 128)),
            ye.value ? A("", !0) : (c(), v("p", jd, "ذخیرهٔ محلی در دسترس نیست.")),
            oe(at, {
              variant: "outline",
              onClick: j[17] || (j[17] = ($) => {
                Se.value = te(Wl)(l.columns), u.value = e.sizes[0];
              })
            }, {
              default: Ce(() => [...j[32] || (j[32] = [
                X("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            oe(at, {
              onClick: j[18] || (j[18] = ($) => k.value = !1)
            }, {
              default: Ce(() => [...j[33] || (j[33] = [
                X("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ], 10, Mc));
  }
}, Nd = ["data-module-id", "id"], Dd = ["href"], _d = { key: 0 }, qd = ["href"], Ld = {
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
    return (n, a) => (c(), ke(Da, {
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
      heading: Ce(({ row: i }) => [
        f("strong", null, h(i.name), 1)
      ]),
      "cell-name": Ce(({ row: i }) => [
        f("strong", {
          "data-module-id": i.id,
          id: t ? void 0 : i.id
        }, h(i.name), 9, Nd)
      ]),
      "cell-pages": Ce(({ row: i }) => [
        (c(!0), v(_, null, ae(i.controls, (s) => (c(), v("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, Dd))), 128)),
        i.controls.length ? A("", !0) : (c(), v("span", _d, "—"))
      ]),
      "cell-docs": Ce(({ row: i }) => [
        (c(!0), v(_, null, ae(i.references, (s) => (c(), v("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, qd))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
}, xi = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = V(!1), i = V(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return je(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), Va(() => clearTimeout(s)), (r, u) => e.message ? (c(), ke(te(ql), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: u[0] || (u[0] = (d) => a.value = !0),
      onMouseleave: u[1] || (u[1] = (d) => a.value = !1),
      onFocusin: u[2] || (u[2] = (d) => i.value = !0),
      onFocusout: u[3] || (u[3] = (d) => i.value = !1),
      onKeydown: Ht(o, ["esc"])
    }, {
      default: Ce(() => [
        X(h(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : A("", !0);
  }
}, Fd = { class: "operation-date" }, Bd = ["aria-label", "value", "disabled", "required"], zd = ["name", "value"], Hd = {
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
    const t = e, l = St(e, "modelValue"), n = V(""), a = V("");
    je(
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
    return (s, o) => (c(), v("div", Fd, [
      oe(mn, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (r) => i(r, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (c(), v("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (r) => i(n.value, r.target.value))
      }, null, 40, Bd)) : A("", !0),
      f("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, zd)
    ]));
  }
}, Kd = {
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
}, Gs = {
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
}, Ti = {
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
}, al = (e, t) => t(Kd[e] || Gs[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Wd = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function Jd(e, t, l, n, a, i) {
  var o, r;
  const s = [];
  for (const [u, d] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [g, m] of Object.entries(d)) {
        if (!n && g !== "get") continue;
        const y = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((G) => !G.startsWith("{")), k = y[0], w = y.at(-1), U = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[g], N = l(
          Wd[u] || (Ti[w] ? (["keys", "Preferences"].includes(w) ? U + " " : "") + Ti[w] : y.length > 1 ? U + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[w] || w) : U) + " " + (Gs[k] || { api: "فروشگاه", media: "رسانه" }[k] || k),
          g.toUpperCase() + " · " + y.join(" / ")
        ), le = ((o = m.requestBody) == null ? void 0 : o.content) || {}, J = ra(e, ((r = le["application/json"]) == null ? void 0 : r.schema) || {}), I = (m.parameters || []).filter(
          (G) => ["path", "query"].includes(G.in)
        );
        s.push({
          title: N,
          method: g,
          path: u,
          resource: k,
          params: I,
          schema: J,
          binary: !!m.requestBody && !le["application/json"],
          key: g + " " + u
        });
      }
  return s;
}
function ra(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function ua(e) {
  return Array.isArray(e) ? e.map(ua) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, ua(l)])
  ) : e;
}
async function Lt(e, t = "get", l) {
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
const Gd = {
  key: 0,
  class: "wide"
}, Xd = ["checked", "onChange"], Yd = ["onClick"], Zd = {
  key: 1,
  class: "wide"
}, Qd = {
  key: 1,
  class: "op-fields"
}, ef = { key: 3 }, tf = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, lf = ["name", "required"], nf = ["value"], af = ["name", "required"], sf = { value: !0 }, of = { value: !1 }, rf = ["name", "required"], uf = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete"], Hn = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = St(e, "modelValue"), n = se(() => ra(t.doc, t.schema) || {}), a = se(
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
        ((o = ra(t.doc, n.value.items)) == null ? void 0 : o.type) === "object" ? {} : ""
      ];
    }
    return (o, r) => {
      var d;
      const u = ys("OpField", !0);
      return n.value.type === "array" ? (c(), v("fieldset", Gd, [
        f("legend", null, h(te(al)(e.field, e.t)), 1),
        (d = n.value.items) != null && d.enum ? (c(!0), v(_, { key: 0 }, ae(n.value.items.enum, (g) => {
          var m;
          return c(), v("label", {
            key: g,
            class: "check"
          }, [
            f("input", {
              type: "checkbox",
              checked: (m = l.value) == null ? void 0 : m.includes(g),
              onChange: (y) => l.value = y.target.checked ? [...l.value || [], g] : l.value.filter((k) => k !== g)
            }, null, 40, Xd),
            X(h(g), 1)
          ]);
        }), 128)) : (c(), v(_, { key: 1 }, [
          (c(!0), v(_, null, ae(l.value, (g, m) => (c(), v("div", { key: m }, [
            oe(u, {
              schema: n.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: l.value[m],
              "onUpdate:modelValue": (y) => l.value[m] = y,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            f("button", {
              type: "button",
              class: "link",
              onClick: (y) => l.value.splice(m, 1)
            }, h(e.t("حذف ردیف", "Remove row")), 9, Yd)
          ]))), 128)),
          f("button", {
            type: "button",
            class: "link",
            onClick: s
          }, h(e.t("افزودن ردیف", "Add row")), 1)
        ], 64))
      ])) : n.value.properties ? (c(), v("fieldset", Zd, [
        f("legend", null, h(te(al)(e.field, e.t)), 1),
        l.value ? (c(), v("div", Qd, [
          (c(!0), v(_, null, ae(n.value.properties, (g, m) => (c(), ke(u, {
            key: m,
            field: m,
            schema: g,
            doc: e.doc,
            t: e.t,
            path: e.path,
            modelValue: l.value[m],
            "onUpdate:modelValue": (y) => l.value[m] = y
          }, null, 8, ["field", "schema", "doc", "t", "path", "modelValue", "onUpdate:modelValue"]))), 128))
        ])) : (c(), v("button", {
          key: 0,
          type: "button",
          onClick: r[0] || (r[0] = (g) => l.value = {})
        }, h(e.t("افزودن", "Add")), 1))
      ])) : ["date", "date-time"].includes(n.value.format) && !a.value ? (c(), ke(Hd, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": r[1] || (r[1] = (g) => l.value = g),
        field: e.field,
        label: te(al)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": n.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (c(), v("label", ef, [
        f("span", null, [
          X(h(te(al)(e.field, e.t)), 1),
          e.required ? (c(), v("b", tf, " *")) : A("", !0)
        ]),
        a.value ? ce((c(), v("select", {
          key: 0,
          name: e.field,
          "onUpdate:modelValue": r[2] || (r[2] = (g) => l.value = g),
          required: e.required
        }, [
          r[6] || (r[6] = f("option", { value: "" }, "—", -1)),
          (c(!0), v(_, null, ae(a.value, (g) => (c(), v("option", { value: g }, h(e.t(i[g] || g, g)), 9, nf))), 256))
        ], 8, lf)), [
          [Be, l.value]
        ]) : n.value.type === "boolean" ? ce((c(), v("select", {
          key: 1,
          name: e.field,
          "onUpdate:modelValue": r[3] || (r[3] = (g) => l.value = g),
          required: e.required
        }, [
          r[7] || (r[7] = f("option", { value: "" }, "—", -1)),
          f("option", sf, h(e.t("بله", "Yes")), 1),
          f("option", of, h(e.t("خیر", "No")), 1)
        ], 8, af)), [
          [Be, l.value]
        ]) : ["text", "body", "description", "reason"].includes(e.field) ? ce((c(), v("textarea", {
          key: 2,
          name: e.field,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": r[4] || (r[4] = (g) => l.value = g),
          required: e.required
        }, null, 8, rf)), [
          [Ie, l.value]
        ]) : ce((c(), v("input", {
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
          dir: "auto",
          "onUpdate:modelValue": r[5] || (r[5] = (g) => l.value = g)
        }, null, 8, uf)), [
          [Ks, l.value]
        ])
      ]));
    };
  }
}, cf = { key: 0 }, df = { key: 1 }, ff = { key: 2 }, vf = { key: 3 }, Pi = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = ys("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (c(), v("span", cf, h(e.t("بدون مقدار", "No value")), 1)) : Array.isArray(e.value) ? (c(), v("ol", df, [
        (c(!0), v(_, null, ae(e.value, (a, i) => (c(), v("li", { key: i }, [
          oe(n, {
            value: a,
            t: e.t
          }, null, 8, ["value", "t"])
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (c(), v("dl", ff, [
        (c(!0), v(_, null, ae(e.value, (a, i) => (c(), v(_, { key: i }, [
          f("dt", null, h(te(al)(i, e.t)), 1),
          f("dd", null, [
            oe(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (c(), v("bdi", vf, h(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, mf = {
  key: 0,
  role: "alert"
}, hf = {
  key: 1,
  class: "team"
}, pf = { class: "op-actions" }, gf = ["disabled"], yf = { class: "op-fields" }, bf = ["value"], kf = ["disabled"], wf = ["required"], Cf = ["value"], $f = { class: "check" }, Sf = ["disabled"], xf = ["onClick"], Tf = ["disabled", "onClick"], Pf = { class: "op-actions" }, Vf = ["onClick"], Of = { key: 2 }, Af = { class: "op-actions" }, Vi = "/admin/api/team", If = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = V(), l = V(), n = V(), a = V(""), i = V(""), s = V(!1);
    async function o(g) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          g && await Lt(Vi, "post", g), l.value = n.value = null, a.value = "", t.value = await Lt(Vi);
        } catch (m) {
          i.value = m.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function r(g) {
      n.value = { ...g }, a.value = "", l.value = null;
    }
    function u(g) {
      confirm(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: g, remove: !0 });
    }
    const d = {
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
    return Dt(() => o()), (g, m) => {
      var y;
      return c(), v(_, null, [
        i.value ? (c(), v("p", mf, h(i.value), 1)) : A("", !0),
        t.value ? (c(), v("div", hf, [
          f("p", null, h(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          f("div", pf, [
            f("button", {
              onClick: m[0] || (m[0] = (k) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, h(e.t("نقش جدید", "New role")), 1),
            f("button", {
              disabled: !t.value.roles.length,
              onClick: m[1] || (m[1] = (k) => r({ email: "", roleId: "", active: !0 }))
            }, h(e.t("همکار جدید", "Add staff")), 9, gf)
          ]),
          l.value ? (c(), v("form", {
            key: 0,
            onSubmit: m[5] || (m[5] = Ae((k) => o({ role: l.value }), ["prevent"]))
          }, [
            f("label", null, [
              X(h(e.t("نام نقش", "Role name")), 1),
              ce(f("input", {
                required: "",
                "onUpdate:modelValue": m[2] || (m[2] = (k) => l.value.name = k),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Ie,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("div", yf, [
              (c(!0), v(_, null, ae(t.value.available, (k) => (c(), v("label", {
                class: "check",
                key: k
              }, [
                ce(f("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": m[3] || (m[3] = (w) => l.value.scopes = w),
                  value: k
                }, null, 8, bf), [
                  [vl, l.value.scopes]
                ]),
                X(h(e.t(
                  (k.endsWith(".read") ? "خواندن " : "نوشتن ") + (d[k.split(".")[0]] || k),
                  k
                )), 1)
              ]))), 128))
            ]),
            (c(!0), v(_, null, ae(l.value.scopes.filter((k) => !t.value.available.includes(k)), (k) => (c(), v("small", null, h(k) + " · " + h(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            f("button", {
              disabled: s.value || !l.value.scopes.length
            }, h(e.t("ذخیره نقش", "Save role")), 9, kf),
            f("button", {
              type: "button",
              class: "link",
              onClick: m[4] || (m[4] = (k) => l.value = null)
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : A("", !0),
          n.value ? (c(), v("form", {
            key: 1,
            onSubmit: m[11] || (m[11] = Ae((k) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            f("label", null, [
              X(h(e.t("ایمیل همکار", "Staff email")), 1),
              ce(f("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": m[6] || (m[6] = (k) => n.value.email = k)
              }, null, 512), [
                [
                  Ie,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("label", null, [
              X(h(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ce(f("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": m[7] || (m[7] = (k) => a.value = k)
              }, null, 8, wf), [
                [Ie, a.value]
              ])
            ]),
            f("label", null, [
              X(h(e.t("نقش", "Role")), 1),
              ce(f("select", {
                name: "roleId",
                "onUpdate:modelValue": m[8] || (m[8] = (k) => n.value.roleId = k),
                required: ""
              }, [
                m[12] || (m[12] = f("option", { value: "" }, "—", -1)),
                (c(!0), v(_, null, ae(t.value.roles, (k) => (c(), v("option", {
                  value: k.id
                }, h(k.name), 9, Cf))), 256))
              ], 512), [
                [Be, n.value.roleId]
              ])
            ]),
            f("label", $f, [
              ce(f("input", {
                type: "checkbox",
                "onUpdate:modelValue": m[9] || (m[9] = (k) => n.value.active = k)
              }, null, 512), [
                [vl, n.value.active]
              ]),
              X(h(e.t("دسترسی فعال", "Enabled")), 1)
            ]),
            f("button", { disabled: s.value }, h(e.t("ذخیره همکار", "Save staff")), 9, Sf),
            f("button", {
              type: "button",
              class: "link",
              onClick: m[10] || (m[10] = (k) => {
                n.value = null, a.value = "";
              })
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : A("", !0),
          (c(!0), v(_, null, ae(t.value.roles, (k) => (c(), v("div", {
            key: k.id,
            class: "op-actions"
          }, [
            f("strong", null, h(k.name), 1),
            f("button", {
              class: "link",
              onClick: (w) => {
                l.value = { ...k, scopes: [...k.scopes] }, n.value = null, a.value = "";
              }
            }, h(e.t("ویرایش نقش", "Edit role")), 9, xf),
            f("button", {
              class: "link",
              disabled: s.value || t.value.members.some((w) => w.roleId === k.id),
              onClick: (w) => u(k)
            }, h(e.t("حذف نقش", "Remove role")), 9, Tf)
          ]))), 128)),
          (c(!0), v(_, null, ae(t.value.members, (k) => {
            var w;
            return c(), v("div", Pf, [
              f("bdi", null, h(k.email), 1),
              X(h((w = t.value.roles.find((U) => U.id === k.roleId)) == null ? void 0 : w.name) + " · " + h(k.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              f("button", {
                class: "link",
                onClick: (U) => r(k)
              }, h(e.t("ویرایش همکار", "Edit staff")), 9, Vf)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (c(), v("details", Of, [
            f("summary", null, h(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (c(!0), v(_, null, ae(t.value.events, (k) => {
              var w;
              return c(), v("div", Af, [
                f("time", null, h(new Date(k.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                f("bdi", null, h(k.actor === "owner" ? e.t("مالک", "Owner") : ((w = t.value.members.find((U) => U.id === k.actor)) == null ? void 0 : w.email) || k.actor), 1),
                f("bdi", null, h(k.operation), 1),
                f("strong", null, h(k.status), 1)
              ]);
            }), 256))
          ])) : A("", !0)
        ])) : A("", !0)
      ], 64);
    };
  }
}, Ef = ["id"], Uf = { key: 0 }, Mf = { class: "op-actions" }, Rf = ["aria-expanded"], jf = ["data-method"], Nf = { class: "action-heading" }, Df = ["value", "disabled"], _f = ["value"], qf = ["disabled"], Lf = { key: 1 }, Ff = ["required"], Bf = { key: 0 }, zf = { key: 0 }, Hf = ["disabled", "aria-label", "onClick"], Kf = {
  key: 4,
  class: "op-actions"
}, Wf = ["disabled"], Jf = ["disabled"], Gf = {
  key: 1,
  class: "op-actions"
}, Xf = ["onClick"], Yf = {
  key: 2,
  role: "status"
}, Zf = ["href"], Qf = {
  key: 5,
  class: "op-actions"
}, ev = ["disabled", "onClick"], tv = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = kl(), a = kl([]), i = V(""), s = V({}), o = V({}), r = kl(), u = kl(), d = V(!1), g = V(""), m = V(""), y = V(!1), k = V(), w = V(), U = V(), N = document.querySelector("#app").dataset.grants.split(" "), le = N.includes("owner"), J = le || N.includes(t.module + ".write"), I = se(() => a.value.find((F) => F.key === i.value)), G = V(!1), B = V(!1), K = se(() => a.value.find((F) => F.path === t.home && F.method === "get") || a.value.find((F) => F.method === "get")), de = se(() => a.value.filter((F) => F.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|Invoice|issue|Send)$/.test(F.path)));
    function he(F, p) {
      const b = Object.values(F.schema.properties || {});
      B.value = F.method !== "get" && !F.binary && F.schema.type !== "array" && b.length + F.params.length <= 5 && !b.some((S) => S.$ref || ["object", "array"].includes(S.type)), Ue(F, p);
    }
    function $e() {
      d.value || (B.value = G.value = !1, K.value && (Ue(K.value), Ne()));
    }
    const we = se(() => {
      var M, P;
      const F = De.value;
      if (!F) return [];
      const p = F.orderId || (t.module === "order" ? F.id : null), b = F.invoiceId || (t.module === "invoice" ? F.id : null), S = F.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          p,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          S,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          b,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          p,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((P = (M = I.value) == null ? void 0 : M.resource) != null && P.endsWith("Customer")) ? F.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([E, , , Q]) => Q && E !== t.anchor && document.getElementById(E));
    });
    let R;
    function q([F, p, b, S]) {
      const M = document.getElementById(F);
      M && (location.hash && (location.hash = F), M.dispatchEvent(
        new CustomEvent("record", { detail: { path: p, key: b, value: S } })
      ), M.scrollIntoView({ block: "start" }));
    }
    function L() {
      if (!R || d.value) return;
      const { path: F, key: p, value: b } = R;
      R = null;
      const S = a.value.find((M) => M.method === "get" && M.path === F);
      S && (Ue(S), s.value[p] = b, Ne());
    }
    function W(F) {
      d.value || (R = F.detail, U.value.open ? L() : U.value.open = !0);
    }
    Dt(() => U.value.addEventListener("record", W)), pl(() => {
      R = null;
    });
    const D = se(() => {
      const F = r.value;
      return Array.isArray(F) ? F : Array.isArray(F == null ? void 0 : F.items) && !F.id && !F.ticket ? F.items : Array.isArray(F == null ? void 0 : F.keys) ? F.keys : null;
    }), O = se(
      () => {
        var F;
        return ((F = D.value) == null ? void 0 : F.map((p, b) => ({ ...p, _idx: b }))) || [];
      }
    ), T = se(() => {
      const F = Array.from(new Set(O.value.flatMap((b) => Object.keys(b)))).filter(
        (b) => b !== "_idx" && O.value.some((S) => S[b] != null && typeof S[b] != "object")
      ), p = [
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
      return [...new Set(p.concat(F))].filter((b) => F.includes(b)).map((b) => {
        var S;
        return {
          key: b,
          label: al(b, l),
          width: 150,
          type: typeof ((S = O.value.find((M) => M[b] != null)) == null ? void 0 : S[b]) == "number" ? "number" : "text",
          format: (M) => typeof M == "boolean" ? M ? l("بله", "Yes") : l("خیر", "No") : M
        };
      });
    }), x = se(() => {
      var F, p, b;
      return ((b = (p = (F = n.value) == null ? void 0 : F.servers) == null ? void 0 : p[0]) == null ? void 0 : b.url) || "";
    }), C = se(
      () => a.value.filter(
        (F) => {
          var p, b, S;
          return F.resource === ((p = I.value) == null ? void 0 : p.resource) && F !== I.value && (F.path.includes("{") || F.params.some((M) => M.name === "id") || ((b = F.schema.properties) == null ? void 0 : b.id) || ((S = F.schema.properties) == null ? void 0 : S.paymentId)) && !F.path.endsWith("/upload") && !F.path.endsWith("/download");
        }
      )
    ), Z = se(() => Number(s.value.pageNumber) || 1), ye = se(
      () => {
        var F;
        return (F = I.value) == null ? void 0 : F.params.some((p) => p.name === "pageNumber");
      }
    ), dt = se(
      () => {
        var F, p, b;
        return ((F = r.value) == null ? void 0 : F.hasNext) ?? (((p = r.value) == null ? void 0 : p.totalCount) != null ? Z.value * (r.value.pageSize || s.value.pageSize || 20) < r.value.totalCount : ((b = D.value) == null ? void 0 : b.length) >= (s.value.pageSize || 20));
      }
    );
    function Ue(F, p) {
      var b, S, M;
      if (F) {
        i.value = F.key, s.value = {}, o.value = F.schema.type === "array" ? [] : {}, r.value = u.value = w.value = k.value = void 0, g.value = m.value = "";
        for (const P of F.params) {
          const E = (p == null ? void 0 : p[P.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[P.name];
          E != null && (s.value[P.name] = E);
        }
        if ((b = F.schema.properties) != null && b.tenantId && (o.value.tenantId = "local"), p) {
          if (F.method === "put" && !F.path.endsWith("/Status"))
            for (const P in F.schema.properties)
              p[P] != null && (o.value[P] = JSON.parse(JSON.stringify(p[P])));
          (S = F.schema.properties) != null && S.id && (o.value.id = p.id), (M = F.schema.properties) != null && M.paymentId && (o.value.paymentId = p.id), F.path === "/tickets/reply" && (w.value = p.id), F.method === "get" && F.params.every((P) => !P.required || s.value[P.name]) && Ne(), U.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Se(F) {
      if (y.value = F.target.open, !y.value) {
        B.value = G.value = !1, u.value = r.value = void 0, k.value = null, s.value = {}, o.value = {};
        return;
      }
      if (d.value) return;
      if (!n.value)
        try {
          n.value = await Lt("/admin/docs/" + t.module + "/openapi.json"), a.value = Jd(n.value, t.module, l, J, le, t.anchor);
        } catch {
          g.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (R) {
        L();
        return;
      }
      const p = a.value.find((b) => b.path === t.home && b.method === "get") || a.value.find((b) => b.method === "get");
      Ue(p), p && await Ne();
    }
    function Xe(F) {
      let p = F.path;
      const b = new URLSearchParams();
      for (const S of F.params) {
        const M = s.value[S.name];
        if (S.in === "path") {
          if (!M || [".", ".."].includes(M) || /[/?#\\]/.test(M))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          p = p.replace("{" + S.name + "}", encodeURIComponent(M));
        } else M != null && M !== "" && b.set(S.name, M);
      }
      return x.value + p + (b.size ? "?" + b : "");
    }
    async function Ne() {
      if (d.value) return;
      const F = I.value;
      if (!(F.method !== "get" && !confirm(
        [
          F.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · ")
      ))) {
        d.value = !0, g.value = m.value = "", r.value = u.value = void 0;
        try {
          let p = ua(o.value);
          if (F.binary && (p = k.value), F.path === "/tickets/reply" && k.value) {
            const S = await Lt(
              x.value + "/tickets/upload?" + new URLSearchParams({ id: p.id, name: k.value.name }),
              "post",
              k.value
            );
            p.attachment = "media:" + S.id;
          }
          const b = await Lt(
            Xe(F),
            F.method,
            F.method === "get" ? void 0 : p
          );
          if (!y.value) return;
          r.value = b, F.method !== "get" && (B.value = !1, m.value = l("عملیات انجام شد.", "Saved."), F.path === "/tickets/reply" ? (Ue(a.value.find((S) => S.path === "/tickets/find")), s.value.id = p.id, r.value = await Lt(Xe(I.value))) : b || (Ue(
            a.value.find((S) => S.path === t.home && S.method === "get") || a.value.find((S) => S.method === "get")
          ), r.value = await Lt(Xe(I.value)), m.value = l("تغییر ثبت شد.", "Saved.")));
        } catch (p) {
          g.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[p.status] || p.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          d.value = !1;
        }
      }
    }
    function qe(F) {
      s.value.pageNumber = Z.value + F, Ne();
    }
    function ft(F) {
      u.value = D.value[F._idx];
      const p = C.value.find(
        (b) => b.method === "get" && (b.path.endsWith("/{id}") || b.path.endsWith("/find"))
      );
      p && u.value.id && Ue(p, u.value);
    }
    const De = se(
      () => {
        var F, p, b;
        return u.value || ((F = r.value) == null ? void 0 : F.ticket) || ((p = r.value) != null && p.id || (b = r.value) != null && b.code ? r.value : null);
      }
    );
    return (F, p) => {
      var b, S, M;
      return c(), v("details", {
        ref_key: "root",
        ref: U,
        class: "op",
        id: e.anchor,
        onToggle: Ae(Se, ["self"])
      }, [
        f("summary", null, [
          X(h(e.title) + " ", 1),
          te(J) ? A("", !0) : (c(), v("small", Uf, h(te(l)("فقط خواندن", "Read only")), 1))
        ]),
        y.value ? (c(), v(_, { key: 0 }, [
          e.module === "identity" ? (c(), ke(If, {
            key: 0,
            t: te(l)
          }, null, 8, ["t"])) : A("", !0),
          oe(xi, {
            message: g.value,
            tone: "danger",
            onDismiss: p[0] || (p[0] = (P) => g.value = "")
          }, null, 8, ["message"]),
          oe(xi, {
            message: m.value,
            tone: "success",
            duration: 5e3,
            onDismiss: p[1] || (p[1] = (P) => m.value = "")
          }, null, 8, ["message"]),
          I.value ? (c(), v(_, { key: 1 }, [
            f("div", Mf, [
              I.value !== K.value || u.value ? (c(), ke(at, {
                key: 0,
                disabled: d.value,
                variant: "outline",
                onClick: $e
              }, {
                default: Ce(() => [
                  X(h(te(l)("بازگشت به فهرست", "Back to list")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : (c(), v(_, { key: 1 }, [
                (c(!0), v(_, null, ae(de.value, (P) => (c(), ke(at, {
                  key: P.key,
                  disabled: d.value,
                  onClick: (E) => he(P)
                }, {
                  default: Ce(() => [
                    X(h(P.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                f("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": G.value,
                  onClick: p[2] || (p[2] = (P) => G.value = !G.value)
                }, h(te(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, Rf)
              ], 64))
            ]),
            (c(), ke(sr(B.value ? Ll : "div"), Zt(B.value ? { modelValue: !0, title: I.value.title } : {}, {
              "onUpdate:modelValue": p[6] || (p[6] = (P) => {
                P || $e();
              })
            }), {
              default: Ce(() => [
                B.value && g.value ? (c(), ke(te(ql), {
                  key: 0,
                  tone: "danger"
                }, {
                  default: Ce(() => [
                    X(h(g.value), 1)
                  ]),
                  _: 1
                })) : A("", !0),
                ce(f("form", {
                  class: "action-form",
                  "data-method": I.value.method,
                  onSubmit: Ae(Ne, ["prevent"])
                }, [
                  f("div", Nf, [
                    f("strong", null, h(I.value.title), 1),
                    f("span", null, h(I.value.method === "get" ? te(l)("مشاهده", "Read") : I.value.method === "delete" ? te(l)("حذف", "Delete") : I.value.method === "post" ? te(l)("ثبت یا اجرا", "Submit") : te(l)("ویرایش", "Edit")), 1)
                  ]),
                  ce(f("label", null, [
                    X(h(te(l)("عملیات", "Action")), 1),
                    f("select", {
                      value: i.value,
                      disabled: d.value,
                      onChange: p[3] || (p[3] = (P) => Ue(a.value.find((E) => E.key === P.target.value)))
                    }, [
                      (c(!0), v(_, null, ae(a.value, (P) => (c(), v("option", {
                        key: P.key,
                        value: P.key
                      }, h(P.title), 9, _f))), 128))
                    ], 40, Df)
                  ], 512), [
                    [ia, G.value || !B.value && !D.value && I.value === K.value]
                  ]),
                  (c(), v("fieldset", {
                    key: i.value,
                    disabled: d.value,
                    class: "op-fields"
                  }, [
                    (c(!0), v(_, null, ae(I.value.params, (P) => (c(), ke(Hn, {
                      key: P.name,
                      schema: P.schema,
                      doc: n.value,
                      field: P.name,
                      modelValue: s.value[P.name],
                      "onUpdate:modelValue": (E) => s.value[P.name] = E,
                      required: P.required,
                      path: I.value.path,
                      t: te(l)
                    }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                    (c(!0), v(_, null, ae(I.value.schema.properties, (P, E) => {
                      var Q;
                      return c(), ke(Hn, {
                        key: "b" + E,
                        schema: P,
                        doc: n.value,
                        field: E,
                        modelValue: o.value[E],
                        "onUpdate:modelValue": (ee) => o.value[E] = ee,
                        required: (Q = I.value.schema.required) == null ? void 0 : Q.includes(E),
                        path: I.value.path,
                        t: te(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]);
                    }), 128)),
                    I.value.schema.type === "array" ? (c(), ke(Hn, {
                      key: 0,
                      schema: I.value.schema,
                      doc: n.value,
                      field: "items",
                      modelValue: o.value,
                      "onUpdate:modelValue": p[4] || (p[4] = (P) => o.value = P),
                      path: I.value.path,
                      t: te(l)
                    }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : A("", !0),
                    I.value.binary || I.value.path === "/tickets/reply" ? (c(), v("label", Lf, [
                      X(h(te(l)("پیوست خصوصی", "Private attachment")), 1),
                      f("input", {
                        type: "file",
                        required: I.value.binary,
                        onChange: p[5] || (p[5] = (P) => k.value = P.target.files[0])
                      }, null, 40, Ff)
                    ])) : A("", !0)
                  ], 8, qf)),
                  I.value.method !== "get" ? (c(), v("small", Bf, h(te(l)(
                    "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                    "Amounts in IRR. Review before submitting."
                  )), 1)) : A("", !0),
                  oe(at, {
                    class: "execute",
                    type: "submit",
                    tone: I.value.method === "delete" ? "danger" : "primary",
                    busy: d.value
                  }, {
                    default: Ce(() => [
                      X(h(d.value ? te(l)("در حال اجرا…", "Working…") : I.value.title), 1)
                    ]),
                    _: 1
                  }, 8, ["tone", "busy"])
                ], 40, jf), [
                  [ia, G.value || I.value !== K.value || !D.value && !d.value]
                ])
              ]),
              _: 1
            }, 16)),
            D.value ? (c(), v(_, { key: 0 }, [
              ye.value && D.value.length ? (c(), v("small", zf, h(te(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : A("", !0),
              T.value.length ? (c(), ke(Da, {
                key: i.value + Z.value,
                title: e.title,
                columns: T.value,
                rows: O.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !ye.value, size: !ye.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: te(l)("fa", "en")
              }, {
                actions: Ce(({ row: P }) => [
                  f("button", {
                    type: "button",
                    class: "link",
                    disabled: d.value,
                    "aria-label": te(l)("جزئیات", "Details"),
                    onClick: (E) => ft(P)
                  }, h(te(l)("جزئیات", "Details")), 9, Hf)
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : D.value.length ? (c(), ke(Pi, {
                key: 2,
                value: D.value,
                t: te(l)
              }, null, 8, ["value", "t"])) : (c(), ke(te(ja), {
                key: 3,
                title: te(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              ye.value ? (c(), v("div", Kf, [
                f("button", {
                  disabled: d.value || Z.value <= 1,
                  onClick: p[7] || (p[7] = (P) => qe(-1))
                }, h(te(l)("قبلی", "Previous")), 9, Wf),
                X(h(Z.value), 1),
                f("button", {
                  disabled: d.value || !dt.value,
                  onClick: p[8] || (p[8] = (P) => qe(1))
                }, h(te(l)("بعدی", "Next")), 9, Jf)
              ])) : A("", !0)
            ], 64)) : A("", !0),
            we.value.length ? (c(), v("div", Gf, [
              (c(!0), v(_, null, ae(we.value, (P) => (c(), v("button", {
                class: "link",
                onClick: (E) => q(P)
              }, h(P[4]), 9, Xf))), 256))
            ])) : A("", !0),
            (b = r.value) != null && b.token || (S = r.value) != null && S.activationKey ? (c(), v("p", Yf, h(te(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : A("", !0),
            u.value != null || !D.value && r.value != null ? (c(), ke(Pi, {
              key: 3,
              value: u.value ?? r.value,
              t: te(l)
            }, null, 8, ["value", "t"])) : A("", !0),
            (M = r.value) != null && M.ticket ? (c(!0), v(_, { key: 4 }, ae(r.value.messages, (P) => {
              var E;
              return c(), v(_, null, [
                (E = P.attachment) != null && E.startsWith("media:") ? (c(), v("a", {
                  key: 0,
                  href: x.value + "/tickets/download?id=" + encodeURIComponent(r.value.ticket.id) + "&file=" + encodeURIComponent(P.attachment.slice(6)),
                  download: ""
                }, h(te(l)("دریافت پیوست", "Download attachment")) + " · " + h(P.authorName), 9, Zf)) : A("", !0)
              ], 64);
            }), 256)) : A("", !0),
            De.value ? (c(), v("div", Qf, [
              (c(!0), v(_, null, ae(C.value, (P) => (c(), v("button", {
                key: P.key,
                disabled: d.value,
                onClick: (E) => he(P, De.value)
              }, h(P.title), 9, ev))), 128))
            ])) : A("", !0)
          ], 64)) : A("", !0)
        ], 64)) : A("", !0)
      ], 40, Ef);
    };
  }
};
function tt(e, t, l, n, a) {
  return (i) => () => ie(tv, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const lv = tt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), nv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lv
}, Symbol.toStringTag, { value: "Module" })), av = tt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), iv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: av
}, Symbol.toStringTag, { value: "Module" })), sv = { class: "ck-choice" }, ov = ["value"], rv = ["aria-checked", "indeterminate", "role"], tn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = St(e, "modelValue");
    return (l, n) => (c(), v("label", sv, [
      e.kind === "radio" ? ce((c(), v("input", Zt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, ov)), [
        [zs, t.value]
      ]) : ce((c(), v("input", Zt({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, rv)), [
        [vl, t.value]
      ]),
      nt(l.$slots, "default")
    ]));
  }
}), uv = { class: "library" }, cv = { class: "media-space" }, dv = ["max", "value", "aria-label"], fv = ["accept"], vv = ["disabled"], mv = { value: "" }, hv = ["disabled"], pv = {
  key: 0,
  role: "alert"
}, gv = { role: "status" }, yv = { class: "media-cards" }, bv = ["onClick"], kv = ["src", "alt"], wv = { key: 1 }, Cv = { key: 1 }, $v = {
  key: 2,
  class: "pair"
}, Sv = ["disabled"], xv = ["disabled"], Tv = ["src", "alt"], Pv = ["href"], Vv = {
  key: 1,
  role: "alert"
}, Ov = ["disabled"], Av = ["disabled"], Xs = /* @__PURE__ */ jt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = V([]), a = V([]), i = V(0), s = V(0), o = V(0), r = V(0), u = V(""), d = V(""), g = V(!1), m = V(!1), y = V(""), k = V(""), w = V(!1), U = V(), N = V(), le = V(""), J = V(!!e.picker), I = (R) => "/media/library/" + R;
    function G(R) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        R >= 1073741824 ? R / 1073741824 : R >= 1048576 ? R / 1048576 : R / 1024
      ) + (R >= 1073741824 ? " GiB" : R >= 1048576 ? " MiB" : " KiB");
    }
    async function B(R, q = "GET", L) {
      const W = await fetch("/api/v1/media" + R, {
        method: q,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": L instanceof File ? "application/octet-stream" : "application/json"
        },
        body: L,
        cache: "no-store"
      });
      if (!W.ok) throw W.status;
      if (W.status !== 204) return W.json();
    }
    async function K(R) {
      if (!m.value) {
        m.value = !0, y.value = "", k.value = "";
        try {
          await R();
        } catch (q) {
          const L = {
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
          y.value = L[Number(q)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          m.value = !1;
        }
      }
    }
    async function de(R = 0) {
      const q = await B(
        "?" + new URLSearchParams({
          q: u.value,
          folder: d.value,
          unused: g.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(R)
        })
      );
      n.value = q.files, a.value = q.folders, i.value = q.used, s.value = q.quota, o.value = q.total, r.value = R;
    }
    Dt(() => K(() => de()));
    function he() {
      var q, L;
      const R = (L = (q = N.value) == null ? void 0 : q.files) == null ? void 0 : L[0];
      R && K(async () => {
        const W = await B(
          "?" + new URLSearchParams({
            name: R.name,
            imageOnly: String(!!e.picker),
            public: String(J.value),
            folder: le.value
          }),
          "POST",
          R
        );
        u.value = "", d.value = "", g.value = !1, N.value.value = "", await de(), k.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + W.name, e.picker && W.thumbnail && l("pick", W.id);
      });
    }
    function $e(R) {
      y.value = "", U.value = { ...R }, w.value = !0;
    }
    function we(R = !1) {
      const q = U.value;
      R && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + q.name) || K(async () => {
        await B(
          "/" + q.id,
          R ? "DELETE" : "PUT",
          JSON.stringify({
            name: q.name,
            folder: q.folder,
            public: q.public,
            alt: q.alt,
            revision: q.revision
          })
        ), w.value = !1, await de(), k.value = e.t("انجام شد.", "Done.");
      });
    }
    return (R, q) => (c(), v("div", uv, [
      f("div", cv, [
        f("strong", null, h(e.t("فضای مصرف‌شده", "Storage used")), 1),
        f("bdi", null, h(G(i.value)) + " / " + h(G(s.value)), 1),
        f("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, dv)
      ]),
      f("form", {
        class: "media-tools",
        onSubmit: Ae(he, ["prevent"])
      }, [
        f("label", null, [
          X(h(e.t("فایل", "File")), 1),
          f("input", {
            ref_key: "input",
            ref: N,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, fv)
        ]),
        oe(st, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: le.value,
          "onUpdate:modelValue": q[0] || (q[0] = (L) => le.value = L),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? A("", !0) : (c(), ke(tn, {
          key: 0,
          kind: "switch",
          modelValue: J.value,
          "onUpdate:modelValue": q[1] || (q[1] = (L) => J.value = L)
        }, {
          default: Ce(() => [
            X(h(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        f("button", { disabled: m.value }, h(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, vv)
      ], 32),
      f("small", null, h(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      f("form", {
        class: "media-tools",
        onSubmit: q[5] || (q[5] = Ae((L) => K(() => de()), ["prevent"]))
      }, [
        oe(st, {
          modelValue: u.value,
          "onUpdate:modelValue": q[2] || (q[2] = (L) => u.value = L),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        f("label", null, [
          X(h(e.t("پوشه", "Folder")), 1),
          ce(f("select", {
            "onUpdate:modelValue": q[3] || (q[3] = (L) => d.value = L)
          }, [
            f("option", mv, h(e.t("همه", "All")), 1),
            (c(!0), v(_, null, ae(a.value, (L) => (c(), v("option", { key: L }, h(L), 1))), 128))
          ], 512), [
            [Be, d.value]
          ])
        ]),
        oe(tn, {
          modelValue: g.value,
          "onUpdate:modelValue": q[4] || (q[4] = (L) => g.value = L)
        }, {
          default: Ce(() => [
            X(h(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        f("button", { disabled: m.value }, h(e.t("جست‌وجو در رسانه", "Find media")), 9, hv)
      ], 32),
      y.value && !w.value ? (c(), v("p", pv, h(y.value), 1)) : A("", !0),
      f("p", gv, h(m.value ? e.t("در حال پردازش…", "Working…") : k.value), 1),
      f("div", yv, [
        (c(!0), v(_, null, ae(n.value, (L) => (c(), v("button", {
          key: L.id,
          type: "button",
          class: "asset",
          onClick: (W) => e.picker ? l("pick", L.id) : $e(L)
        }, [
          L.thumbnail ? (c(), v("img", {
            key: 0,
            src: I(L.id) + "?thumb=1",
            alt: L.alt,
            loading: "lazy"
          }, null, 8, kv)) : (c(), v("bdi", wv, h(L.mime), 1)),
          q[15] || (q[15] = X()),
          f("bdi", null, h(L.name), 1),
          f("small", null, h(L.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + h(G(L.size + L.thumbnail)) + " · " + h(L.references) + " " + h(e.t("ارجاع", "links")), 1)
        ], 8, bv))), 128))
      ]),
      !o.value && !m.value ? (c(), v("p", Cv, h(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : A("", !0),
      o.value > 30 ? (c(), v("div", $v, [
        f("button", {
          type: "button",
          disabled: !r.value,
          onClick: q[6] || (q[6] = (L) => K(() => de(r.value - 30)))
        }, h(e.t("قبلی", "Previous")), 9, Sv),
        f("button", {
          type: "button",
          disabled: r.value + 30 >= o.value,
          onClick: q[7] || (q[7] = (L) => K(() => de(r.value + 30)))
        }, h(e.t("بعدی", "Next")), 9, xv)
      ])) : A("", !0),
      oe(Ll, {
        modelValue: w.value,
        "onUpdate:modelValue": q[14] || (q[14] = (L) => w.value = L),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: Ce(() => [
          U.value ? (c(), v("form", {
            key: 0,
            onSubmit: q[13] || (q[13] = Ae((L) => we(), ["prevent"]))
          }, [
            f("bdi", null, h(U.value.id), 1),
            U.value.thumbnail ? (c(), v("img", {
              key: 0,
              src: I(U.value.id) + "?thumb=1",
              alt: U.value.alt
            }, null, 8, Tv)) : A("", !0),
            oe(st, {
              required: "",
              modelValue: U.value.name,
              "onUpdate:modelValue": q[8] || (q[8] = (L) => U.value.name = L),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            oe(st, {
              modelValue: U.value.folder,
              "onUpdate:modelValue": q[9] || (q[9] = (L) => U.value.folder = L),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            oe(st, {
              modelValue: U.value.alt,
              "onUpdate:modelValue": q[10] || (q[10] = (L) => U.value.alt = L),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            oe(tn, {
              modelValue: U.value.public,
              "onUpdate:modelValue": q[11] || (q[11] = (L) => U.value.public = L),
              disabled: !!U.value.references
            }, {
              default: Ce(() => [
                X(h(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            f("a", {
              href: I(U.value.id) + "?download=1"
            }, h(e.t("دریافت فایل", "Download")), 9, Pv),
            y.value ? (c(), v("p", Vv, h(y.value), 1)) : A("", !0),
            f("button", { disabled: m.value }, h(e.t("ذخیرهٔ فایل", "Save file")), 9, Ov),
            f("button", {
              class: "link",
              type: "button",
              disabled: m.value || !!U.value.references,
              onClick: q[12] || (q[12] = (L) => we(!0))
            }, h(e.t("حذف فایل", "Delete file")), 9, Av)
          ], 32)) : A("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), hn = /* @__PURE__ */ jt({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = V(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (c(), v(_, { key: 0 }, [
      f("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, h(e.label), 1),
      (c(), ke(Jo, { to: "body" }, [
        oe(Ll, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: Ce(() => [
            l.value ? (c(), ke(Xs, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : A("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : A("", !0);
  }
}), Iv = ["id"], Ev = ["aria-pressed", "onClick"], Uv = { class: "pub-grid" }, Mv = ["placeholder", "aria-label"], Rv = { class: "pub-line" }, jv = { key: 0 }, Nv = ["onClick", "aria-pressed"], Dv = ["title"], _v = {
  key: 0,
  "aria-hidden": "true"
}, qv = ["value"], Lv = { key: 0 }, Fv = { key: 0 }, Bv = { class: "pub-line" }, zv = ["aria-label"], Hv = {
  key: 0,
  class: "pub-check"
}, Kv = ["onUpdate:modelValue"], Wv = ["value"], Jv = { class: "pub-line" }, Gv = ["src"], Xv = ["onClick"], Yv = { key: 6 }, Zv = { class: "pub-line" }, Qv = ["onUpdate:modelValue", "aria-label"], em = { class: "pub-check" }, tm = ["disabled"], lm = ["href"], nm = ["disabled"], am = {
  role: "status",
  "aria-live": "polite"
}, Ys = /* @__PURE__ */ jt({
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
    }, i = V([]), s = V([]), o = V([]), r = V([]), u = V({}), d = V("page"), g = V("header"), m = V(!1), y = V(""), k = V(""), w = V(""), U = V(""), N = V({}), le = V({}), J = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function I(T) {
      const x = T ? { ...i.value.find((C) => C.id === T.id) || T } : t ? {
        location: g.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: d.value,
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
        ...x
      }, U.value = (x.tags || []).join("، ");
      for (const C of Object.keys(J)) {
        const Z = x[C] ? new Date(x[C]) : null, ye = Z ? new Date(Z.getTime() - Z.getTimezoneOffset() * 6e4).toISOString() : "";
        N.value[C] = ye.slice(0, 10), le.value[C] = ye.slice(11, 16) || "00:00";
      }
    }
    I();
    async function G(T, x = "GET", C) {
      const Z = await fetch(T, {
        method: x,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: C ? JSON.stringify(C) : void 0
      });
      if (!Z.ok)
        throw new Error(
          Z.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : Z.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return Z.status === 204 ? null : Z.json();
    }
    async function B(T) {
      if (!m.value) {
        m.value = !0, y.value = "";
        try {
          await T();
        } catch (x) {
          y.value = x.message;
        } finally {
          m.value = !1;
        }
      }
    }
    async function K() {
      const [T, x, C] = await Promise.all([
        G(l),
        G("/api/v1/catalog/taxonomy"),
        t ? G("/api/v1/content") : null
      ]);
      i.value = T, o.value = x.terms, s.value = C || T, await de();
    }
    async function de() {
      const T = await G(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(w.value)
      ), x = r.value.filter(
        (C) => {
          var Z;
          return u.value.target === C.id || ((Z = u.value.products) == null ? void 0 : Z.includes(C.id));
        }
      );
      r.value = [
        ...new Map([...x, ...T].map((C) => [C.id, C])).values()
      ];
    }
    function he(T) {
      t ? g.value = T : d.value = T, k.value = "", y.value = "", I();
    }
    const $e = se(
      () => i.value.filter(
        (T) => t ? T.location === g.value : T.kind === d.value
      )
    );
    function we(T, x) {
      const C = [T.title || T.name];
      let Z = T.parent;
      for (; Z && C.length < 10; ) {
        const ye = x.find((dt) => dt.id === Z);
        if (!ye) break;
        C.unshift(ye.title || ye.name), Z = ye.parent;
      }
      return C.join(" / ");
    }
    const R = se(() => {
      const T = t ? $e.value : i.value.filter((Ue) => Ue.kind === "category"), x = /* @__PURE__ */ new Map(), C = new Set(T.map((Ue) => Ue.id));
      for (const Ue of T) {
        const Se = C.has(Ue.parent) ? Ue.parent : "";
        x.has(Se) || x.set(Se, []), x.get(Se).push(Ue);
      }
      const Z = [], ye = /* @__PURE__ */ new Set();
      function dt(Ue, Se, Xe) {
        for (const Ne of (x.get(Ue) || []).sort((qe, ft) => qe.position - ft.position || qe.title.localeCompare(ft.title, "fa"))) {
          if (ye.has(Ne.id)) continue;
          ye.add(Ne.id);
          const qe = Xe || Ne.id === u.value.id;
          Z.push({ ...Ne, depth: Se, omit: qe, label: we(Ne, T), branch: x.has(Ne.id) }), dt(Ne.id, Se + 1, qe);
        }
      }
      return dt("", 0, !1), Z;
    }), q = se(() => R.value.filter((T) => !T.omit)), L = se(() => (t || d.value === "category" ? R.value : $e.value.map((x) => ({ ...x, label: we(x, i.value), depth: 0 }))).filter((x) => vt(x.label).includes(vt(k.value))));
    function W(T) {
      const x = T === "product" ? r.value : T === "brand" || T === "category" ? o.value.filter((Z) => Z.kind === T) : s.value.filter(
        (Z) => Z.kind === (T === "topic" ? "category" : T)
      ), C = x.map((Z) => ({ value: Z.id, label: we(Z, x) }));
      if (T === "product")
        for (const Z of t ? [u.value.target] : u.value.products || [])
          Z && !C.some((ye) => ye.value === Z) && C.push({
            value: Z,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + Z.slice(0, 8)
          });
      return C;
    }
    function D(T = !1) {
      if (!T && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const x = { ...u.value };
      delete x.label, !(T && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && B(async () => {
        if (!t) {
          x.tags = U.value.split(/[,،]/).map((C) => C.trim()).filter(Boolean);
          for (const C of Object.keys(J))
            x[C] = N.value[C] ? (/* @__PURE__ */ new Date(
              N.value[C] + "T" + (le.value[C] || "00:00")
            )).toISOString() : null;
        }
        await G(
          l + (x.id ? "/" + x.id : ""),
          T ? "DELETE" : x.id ? "PUT" : "POST",
          T ? { revision: x.revision } : x
        ), I(), await K(), y.value = T ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function O(T) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[T.kind] + "/" + encodeURIComponent(T.slug);
    }
    return (T, x) => (c(), v("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: x[25] || (x[25] = Ae((C) => C.target.open && B(K), ["self"]))
    }, [
      f("summary", null, h(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      f("nav", null, [
        (c(!0), v(_, null, ae(t ? a : n, (C, Z) => (c(), v("button", {
          "aria-pressed": Z === (t ? g.value : d.value),
          onClick: (ye) => he(String(Z))
        }, h(C), 9, Ev))), 256))
      ]),
      f("div", Uv, [
        f("div", null, [
          ce(f("input", {
            type: "search",
            "onUpdate:modelValue": x[0] || (x[0] = (C) => k.value = C),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Mv), [
            [Ie, k.value]
          ]),
          f("div", Rv, [
            f("button", {
              class: "link",
              onClick: x[1] || (x[1] = (C) => I())
            }, h(e.t("＋ مورد جدید", "New entry")), 1),
            f("button", {
              class: "link",
              onClick: x[2] || (x[2] = (C) => B(K))
            }, h(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !L.value.length && !m.value ? (c(), v("p", jv, h(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : A("", !0),
          f("ul", null, [
            (c(!0), v(_, null, ae(L.value, (C) => (c(), v("li", {
              key: C.id,
              class: Qe({ child: C.depth }),
              style: dl({ paddingInlineStart: Math.min(C.depth, 5) * 14 + "px" })
            }, [
              f("button", {
                type: "button",
                class: "link",
                onClick: (Z) => I(C),
                "aria-pressed": u.value.id === C.id
              }, [
                f("bdi", {
                  title: C.label
                }, [
                  C.depth ? (c(), v("span", _v, "↳ ")) : A("", !0),
                  X(h(C.depth && !k.value ? C.title : C.label), 1)
                ], 8, Dv),
                f("small", null, h(C.published ? C.start && Date.parse(C.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : C.end && Date.parse(C.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Nv)
            ], 6))), 128))
          ])
        ]),
        (c(), v("form", {
          onSubmit: x[24] || (x[24] = Ae((C) => D(), ["prevent"])),
          key: u.value.id || d.value + g.value
        }, [
          f("label", null, [
            X(h(e.t("عنوان", "Title")), 1),
            ce(f("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": x[3] || (x[3] = (C) => u.value.title = C),
              dir: "auto"
            }, null, 512), [
              [Ie, u.value.title]
            ])
          ]),
          t ? (c(), v(_, { key: 0 }, [
            f("label", null, [
              X(h(e.t("نوع مقصد", "Destination type")), 1),
              ce(f("select", {
                name: "destination",
                "onUpdate:modelValue": x[4] || (x[4] = (C) => u.value.kind = C),
                onChange: x[5] || (x[5] = (C) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (c(), v(_, null, ae(n, (C, Z) => f("option", { value: Z }, h(C), 9, qv)), 64))
              ], 544), [
                [Be, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (c(), v("label", Lv, [
              X(h(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ce(f("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": x[6] || (x[6] = (C) => u.value.target = C),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Ie, u.value.target]
              ])
            ])) : A("", !0)
          ], 64)) : (c(), v(_, { key: 1 }, [
            f("label", null, [
              X(h(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ce(f("input", {
                name: "slug",
                "onUpdate:modelValue": x[7] || (x[7] = (C) => u.value.slug = C),
                dir: "auto"
              }, null, 512), [
                [Ie, u.value.slug]
              ])
            ]),
            d.value === "banner" ? (c(), v("label", Fv, [
              X(h(e.t("پیوند بنر", "Banner URL")), 1),
              ce(f("input", {
                dir: "ltr",
                "onUpdate:modelValue": x[8] || (x[8] = (C) => u.value.link = C)
              }, null, 512), [
                [Ie, u.value.link]
              ])
            ])) : (c(), v(_, { key: 1 }, [
              f("label", null, [
                X(h(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ce(f("textarea", {
                  "onUpdate:modelValue": x[9] || (x[9] = (C) => u.value.summary = C),
                  rows: "2"
                }, null, 512), [
                  [Ie, u.value.summary]
                ])
              ]),
              f("label", null, [
                X(h(e.t("متن", "Body")), 1),
                ce(f("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": x[10] || (x[10] = (C) => u.value.body = C),
                  rows: "6"
                }, null, 512), [
                  [Ie, u.value.body]
                ])
              ])
            ], 64)),
            d.value === "article" ? (c(), v(_, { key: 2 }, [
              f("label", null, [
                X(h(e.t("نویسنده", "Author")), 1),
                ce(f("input", {
                  "onUpdate:modelValue": x[11] || (x[11] = (C) => u.value.author = C)
                }, null, 512), [
                  [Ie, u.value.author]
                ])
              ]),
              f("label", null, [
                X(h(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ce(f("input", {
                  "onUpdate:modelValue": x[12] || (x[12] = (C) => U.value = C)
                }, null, 512), [
                  [Ie, U.value]
                ])
              ])
            ], 64)) : A("", !0)
          ], 64)),
          t || d.value === "category" || d.value === "article" ? (c(), ke(en, {
            key: 2,
            searchable: "",
            modelValue: u.value.parent,
            "onUpdate:modelValue": x[13] || (x[13] = (C) => u.value.parent = C),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...q.value.map((C) => ({ label: C.label, value: C.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : A("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(d.value)) ? (c(), v(_, { key: 3 }, [
            f("div", Bv, [
              ce(f("input", {
                "onUpdate:modelValue": x[14] || (x[14] = (C) => w.value = C),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: x[15] || (x[15] = Ht(Ae((C) => B(de), ["prevent"]), ["enter"]))
              }, null, 40, zv), [
                [Ie, w.value]
              ]),
              f("button", {
                type: "button",
                class: "link",
                onClick: x[16] || (x[16] = (C) => B(de))
              }, h(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? A("", !0) : (c(), ke(en, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": x[17] || (x[17] = (C) => u.value.products = C),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: W("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : A("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (c(), v(_, { key: 4 }, [
            oe(en, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: u.value.target,
              "onUpdate:modelValue": x[18] || (x[18] = (C) => u.value.target = C),
              options: W(u.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(u.value.kind) ? (c(), v("label", Hv, [
              ce(f("input", {
                type: "checkbox",
                "onUpdate:modelValue": x[19] || (x[19] = (C) => u.value.auto = C)
              }, null, 512), [
                [vl, u.value.auto]
              ]),
              X(h(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : A("", !0)
          ], 64)) : A("", !0),
          !t && d.value === "collection" ? (c(), v(_, { key: 5 }, [
            (c(), v(_, null, ae(["category", "brand"], (C) => f("label", null, [
              X(h(C === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              ce(f("select", {
                "onUpdate:modelValue": (Z) => u.value[C] = Z
              }, [
                x[26] || (x[26] = f("option", { value: "" }, "—", -1)),
                (c(!0), v(_, null, ae(W(C), (Z) => (c(), v("option", {
                  value: Z.value
                }, h(Z.label), 9, Wv))), 256))
              ], 8, Kv), [
                [Be, u.value[C]]
              ])
            ])), 64)),
            f("label", null, [
              X(h(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ce(f("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": x[20] || (x[20] = (C) => u.value.maxPrice = C)
              }, null, 512), [
                [
                  Ie,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : A("", !0),
          (c(!0), v(_, null, ae(t ? ["image", "icon"] : d.value === "banner" ? ["image", "mobile"] : ["image"], (C) => (c(), v("div", Jv, [
            u.value[C] ? (c(), v("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[C] + "?thumb=1",
              alt: ""
            }, null, 8, Gv)) : A("", !0),
            oe(hn, {
              t: e.t,
              label: C === "icon" ? e.t("انتخاب آیکون", "Pick icon") : C === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (Z) => u.value[C] = Z
            }, null, 8, ["t", "label", "onPick"]),
            u.value[C] ? (c(), v("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (Z) => u.value[C] = ""
            }, h(e.t("برداشتن", "Remove")), 9, Xv)) : A("", !0)
          ]))), 256)),
          f("label", null, [
            X(h(e.t("ترتیب", "Position")), 1),
            ce(f("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": x[21] || (x[21] = (C) => u.value.position = C),
              required: ""
            }, null, 512), [
              [
                Ie,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? A("", !0) : (c(), v("details", Yv, [
            f("summary", null, h(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (c(), v(_, null, ae(J, (C, Z) => f("div", Zv, [
              oe(mn, {
                modelValue: N.value[Z],
                "onUpdate:modelValue": (ye) => N.value[Z] = ye,
                label: C,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ce(f("input", {
                type: "time",
                "onUpdate:modelValue": (ye) => le.value[Z] = ye,
                "aria-label": C
              }, null, 8, Qv), [
                [Ie, le.value[Z]]
              ])
            ])), 64))
          ])),
          f("label", em, [
            ce(f("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": x[22] || (x[22] = (C) => u.value.published = C)
            }, null, 512), [
              [vl, u.value.published]
            ]),
            X(h(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          f("button", { disabled: m.value }, h(e.t("ذخیره تغییرها", "Save entry")), 9, tm),
          !t && u.value.id && u.value.published && d.value !== "banner" ? (c(), v("a", {
            key: 7,
            href: O(u.value),
            target: "_blank",
            rel: "noopener"
          }, h(e.t("مشاهده در فروشگاه", "Open storefront")), 9, lm)) : A("", !0),
          u.value.id ? (c(), v("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: m.value,
            onClick: x[23] || (x[23] = (C) => D(!0))
          }, h(e.t("حذف مورد", "Delete entry")), 9, nm)) : A("", !0),
          f("p", am, h(m.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, Iv));
  }
}), im = (e) => () => ie(Ys, { t: e, module: "content" }), sm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: im
}, Symbol.toStringTag, { value: "Module" })), om = tt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), rm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: om
}, Symbol.toStringTag, { value: "Module" })), um = tt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), cm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: um
}, Symbol.toStringTag, { value: "Module" })), dm = tt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), fm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dm
}, Symbol.toStringTag, { value: "Module" })), vm = tt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), mm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vm
}, Symbol.toStringTag, { value: "Module" })), hm = (e) => {
  const t = V(!1);
  return () => ie("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ie("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ie(Xs, { t: e }) : null
  ]);
}, pm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hm
}, Symbol.toStringTag, { value: "Module" })), gm = tt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), ym = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gm
}, Symbol.toStringTag, { value: "Module" })), bm = ["disabled"], km = { value: "" }, wm = ["value"], Cm = { key: 0 }, $m = ["disabled"], Sm = { value: "" }, xm = ["value"], Tm = { key: 1 }, Pm = ["disabled"], Vm = ["disabled"], Om = { role: "status" }, Am = /* @__PURE__ */ jt({
  __name: "Locations",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = V(!1), l = V([]), n = V([]), a = V([]), i = V(""), s = V(""), o = V(""), r = V("");
    async function u(g, m) {
      const y = await fetch("/v1/api/" + g, {
        method: m ? "POST" : "GET",
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: m ? JSON.stringify(m) : void 0
      });
      if (!y.ok) throw Error();
      return y.json();
    }
    async function d(g = !1) {
      if (!t.value) {
        t.value = !0, r.value = "";
        try {
          if (g) {
            const m = o.value.trim();
            if (!m) throw Error();
            const y = { name: m, countryId: i.value };
            i.value ? s.value ? await u("City", { ...y, provinceId: s.value }) : s.value = (await u("Province", y)).id : i.value = (await u("Country", { name: m })).id, o.value = "";
          }
          l.value = await u("Country"), n.value = i.value ? await u("Province/ByCountry/" + i.value) : [], a.value = s.value ? await u("City/ByProvince/" + s.value) : [];
        } catch {
          r.value = e.t(
            "نام یا دسترسی را بررسی کنید.",
            "Check the name or permissions."
          );
        } finally {
          t.value = !1;
        }
      }
    }
    return (g, m) => (c(), v("details", {
      id: "locations",
      class: "tax",
      onToggle: m[6] || (m[6] = (y) => y.target.open && d())
    }, [
      f("summary", null, h(e.t("کشور، استان و شهر", "Address locations")), 1),
      f("form", {
        onSubmit: m[5] || (m[5] = Ae((y) => d(!0), ["prevent"]))
      }, [
        f("label", null, [
          X(h(e.t("کشور", "Country")), 1),
          ce(f("select", {
            disabled: t.value,
            "onUpdate:modelValue": m[0] || (m[0] = (y) => i.value = y),
            onChange: m[1] || (m[1] = (y) => {
              s.value = "", d();
            })
          }, [
            f("option", km, h(e.t("کشور جدید", "New country")), 1),
            (c(!0), v(_, null, ae(l.value, (y) => (c(), v("option", {
              key: y.id,
              value: y.id
            }, h(y.name), 9, wm))), 128))
          ], 40, bm), [
            [Be, i.value]
          ])
        ]),
        i.value ? (c(), v("label", Cm, [
          X(h(e.t("استان", "Province")), 1),
          ce(f("select", {
            disabled: t.value,
            "onUpdate:modelValue": m[2] || (m[2] = (y) => s.value = y),
            onChange: m[3] || (m[3] = (y) => d())
          }, [
            f("option", Sm, h(e.t("استان جدید", "New province")), 1),
            (c(!0), v(_, null, ae(n.value, (y) => (c(), v("option", {
              key: y.id,
              value: y.id
            }, h(y.name), 9, xm))), 128))
          ], 40, $m), [
            [Be, s.value]
          ])
        ])) : A("", !0),
        a.value.length ? (c(), v("p", Tm, h(a.value.map((y) => y.name).join("، ")), 1)) : A("", !0),
        f("label", null, [
          X(h(s.value ? e.t("نام شهر", "City name") : i.value ? e.t("نام استان", "Province name") : e.t("نام کشور", "Country name")), 1),
          ce(f("input", {
            required: "",
            maxlength: "100",
            "onUpdate:modelValue": m[4] || (m[4] = (y) => o.value = y),
            disabled: t.value
          }, null, 8, Pm), [
            [Ie, o.value]
          ])
        ]),
        f("button", { disabled: t.value }, h(e.t("ثبت موقعیت", "Save location")), 9, Vm),
        f("p", Om, h(r.value), 1)
      ], 32)
    ], 32));
  }
}), Im = (e) => () => ie(Am, { t: e }), Em = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Im
}, Symbol.toStringTag, { value: "Module" })), Um = tt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Mm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Um
}, Symbol.toStringTag, { value: "Module" })), Rm = (e) => () => ie(Ys, { t: e, module: "navigation" }), jm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rm
}, Symbol.toStringTag, { value: "Module" })), Nm = tt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Dm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nm
}, Symbol.toStringTag, { value: "Module" })), _m = tt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), qm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _m
}, Symbol.toStringTag, { value: "Module" })), Lm = tt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Fm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lm
}, Symbol.toStringTag, { value: "Module" })), Bm = ["aria-label", "onClick"], zm = {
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
    ], o = V({});
    async function r(d) {
      var m, y;
      const g = new URLSearchParams();
      for (const k of d) !k.photo && !(k.id in o.value) && (o.value[k.id] = null, g.append("preview", k.id));
      if (g.size)
        try {
          const k = await fetch("/api/v1/catalog/variants?" + g);
          if (!k.ok) throw Error();
          for (const w of (await k.json()).rows) o.value[w.item.id] = ((y = (m = w.images) == null ? void 0 : m[0]) == null ? void 0 : y.url) || null;
        } catch {
        }
    }
    const u = se(() => t.rows.map((d) => {
      var g, m;
      return {
        id: d.item.id,
        title: d.item.title,
        code: d.item.code,
        price: d.price / (i ? 10 : 1),
        stock: d.item.totalInventory,
        barcode: d.item.barcode,
        photo: ((m = (g = d.images) == null ? void 0 : g[0]) == null ? void 0 : m.url) || o.value[d.item.id],
        state: d.item.isActive ? d.item.isSellable ? d.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: d
      };
    }));
    return (d, g) => (c(), ke(Da, {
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
      toolbar: Ce(() => [
        oe(at, {
          onClick: g[0] || (g[0] = (m) => l())
        }, {
          default: Ce(() => [
            X(h(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-price": Ce(({ value: m }) => [
        X(h(te(a).format(m)), 1)
      ]),
      "cell-stock": Ce(({ value: m }) => [
        X(h(te(a).format(m)), 1)
      ]),
      actions: Ce(({ row: m }) => [
        f("button", {
          type: "button",
          class: "edit-product",
          "aria-label": e.t("ویرایش ", "Edit ") + m.title,
          onClick: (y) => d.$emit("edit", m.source)
        }, h(e.t("ویرایش", "Edit")), 9, Bm)
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Hm(e) {
  const t = V(""), l = V(), n = V([]), a = V([]), i = V(), s = V(""), o = V(!1);
  async function r() {
    const m = await fetch("/api/v1/catalog/variants");
    if (!m.ok) throw Error();
    const y = await m.json();
    n.value = y.rows, a.value = y.units;
  }
  function u() {
    var y;
    const m = location.hash.slice(1);
    if (m === "products" && (i.value = void 0), m.startsWith("products-edit-")) {
      i.value = n.value.find((w) => w.item.id === m.slice(14)), l.value = void 0, t.value = "";
      const k = i.value;
      k && !((y = k.images) != null && y.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(k.item.id)).then((w) => w.json()).then((w) => {
        var U, N, le;
        i.value === k && (t.value = ((le = (N = (U = w.rows[0]) == null ? void 0 : U.images) == null ? void 0 : N[0]) == null ? void 0 : le.url) || "");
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
  async function d(m) {
    m.preventDefault();
    const y = i.value;
    if (!y || o.value) return;
    const k = new FormData(m.target), w = (N) => k.get(N) === "" ? null : Number(k.get(N)), U = {
      Media: l.value,
      Revision: y.revision,
      Code: k.get("code"),
      Barcode: k.get("barcode") || null,
      IsActive: k.has("active"),
      IsSellable: k.has("sellable"),
      Price: w("price"),
      Stock: w("stock"),
      TaxRate: w("tax"),
      DutyRate: w("duty"),
      PrimaryUnitId: k.get("primary") || null,
      SecondaryUnitId: k.get("secondary") || null,
      UnitsRatio: w("ratio"),
      ConsumerFee: w("consumerFee"),
      Weight: w("weight"),
      Volume: w("volume")
    };
    o.value = !0;
    try {
      const N = await fetch("/api/v1/catalog/variants/" + y.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(U) });
      if (N.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!N.ok) throw Error();
      await r(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function g(m) {
    var N, le;
    const y = m.item, k = (J, I, G, B = "number", K = {}) => ie("label", [J, ie("input", { type: B, name: I, value: G, dir: "ltr", min: 0, step: "any", ...K })]), w = (J, I, G) => ie("label", [J, ie("select", { name: I, value: (G == null ? void 0 : G.id) || "" }, [ie("option", { value: "" }, "—"), ...a.value.map((B) => ie("option", { value: B.id }, B.title))])]), U = (J, I, G) => ie("label", { class: "check" }, [ie("input", { type: "checkbox", name: J, checked: G }), I]);
    return ie("form", { key: y.id, onSubmit: d }, [
      ie("h2", y.title),
      t.value && !((N = l.value) != null && N.length) ? ie("img", { src: t.value, alt: y.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ie("div", { class: "gallery" }, (l.value ?? ((le = m.images) == null ? void 0 : le.map((J) => J.url)) ?? []).map((J, I, G) => ie("div", { key: J }, [
        ie("img", { src: J, alt: y.title, width: 72, height: 72 }),
        ie("button", { type: "button", class: "link", disabled: I === 0, onClick: () => l.value = [J, ...G.filter((B) => B !== J)] }, e("تصویر اصلی", "Cover")),
        ie("button", { type: "button", class: "link", onClick: () => l.value = G.filter((B) => B !== J) }, e("برداشتن", "Remove"))
      ]))),
      ie(hn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (J) => {
        var G;
        const I = l.value ?? ((G = m.images) == null ? void 0 : G.map((B) => B.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...I, "/media/library/" + J]));
      } }),
      ie("div", { class: "pair" }, [k(e("کد کالا", "SKU"), "code", y.code, "text", { required: !0 }), k(e("بارکد", "Barcode"), "barcode", y.barcode, "text")]),
      ie("div", { class: "pair" }, [k(e("قیمت به ریال", "Price in IRR"), "price", m.price, "number", { required: !0, min: 1, step: 1 }), k(e("موجودی", "Stock"), "stock", y.totalInventory, "number", { required: !0, step: 1 })]),
      ie("div", { class: "pair" }, [w(e("واحد اصلی", "Primary unit"), "primary", y.primaryUnit), w(e("واحد دوم", "Secondary unit"), "secondary", y.secondaryUnit)]),
      ie("div", { class: "pair" }, [k(e("وزن", "Weight"), "weight", y.weight), k(e("حجم", "Volume"), "volume", y.volume)]),
      k(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", y.consumerFee),
      k(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", y.unitsRatio),
      ie("div", { class: "pair" }, [k(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", y.taxRate), k(e("نرخ عوارض", "Duty rate"), "duty", y.dutyRate)]),
      ie("div", { class: "pair" }, [U("active", e("فعال", "Active"), y.isActive), U("sellable", e("قابل فروش", "Sellable"), y.isSellable)]),
      ie("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ie("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ie("section", { id: "products" }, [
    s.value ? ie("p", { role: "status" }, s.value) : null,
    i.value ? g(i.value) : ie(zm, { rows: n.value, t: e, onEdit: (m) => {
      s.value = "", location.hash = "products-edit-" + m.item.id;
    } })
  ]);
}
const Km = "after", Wm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hm,
  placement: Km
}, Symbol.toStringTag, { value: "Module" })), Jm = { id: "ratings" }, Gm = ["disabled"], Xm = { role: "status" }, Ym = ["disabled", "onClick"], Zm = ["disabled", "onClick"], Qm = /* @__PURE__ */ jt({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = V([]), l = V(!1), n = V("");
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
    return (i, s) => (c(), v("section", Jm, [
      f("h2", null, h(e.t("بررسی امتیازها", "Rating moderation")), 1),
      f("button", {
        disabled: l.value,
        onClick: s[0] || (s[0] = (o) => a())
      }, h(e.t("دریافت امتیازها", "Load pending ratings")), 9, Gm),
      f("p", Xm, h(n.value), 1),
      (c(!0), v(_, null, ae(t.value, (o, r) => (c(), v("div", {
        key: o.id
      }, [
        f("b", null, [
          X(h(o.kind === "seller" ? e.t("فروشگاه", "Store") : o.kind === "product" ? e.t("کالا", "Product") : o.kind) + " · ", 1),
          f("bdi", null, h(o.key), 1),
          X(" · " + h("★".repeat(o.stars)), 1)
        ]),
        f("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !0)
        }, h(e.t("انتشار", "Publish")), 9, Ym),
        f("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !1)
        }, h(e.t("رد", "Decline")), 9, Zm)
      ]))), 128))
    ]));
  }
}), eh = (e) => () => ie(Qm, { t: e }), th = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eh
}, Symbol.toStringTag, { value: "Module" })), lh = tt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), nh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lh
}, Symbol.toStringTag, { value: "Module" })), ah = { id: "reviews" }, ih = ["disabled"], sh = { role: "status" }, oh = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, rh = ["disabled", "onClick"], uh = ["disabled", "onClick"], ch = /* @__PURE__ */ jt({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = V([]), l = V([]), n = V(!1), a = V("");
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
          const d = await u.json();
          t.value = d.reviews, l.value = d.items, t.value.length || (a.value = e.t("صف بررسی خالی است.", "Queue empty."));
        } catch {
          a.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (s, o) => (c(), v("section", ah, [
      f("h2", null, h(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      f("button", {
        disabled: n.value,
        onClick: o[0] || (o[0] = (r) => i())
      }, h(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, ih),
      f("p", sh, h(a.value), 1),
      (c(!0), v(_, null, ae(t.value, (r, u) => {
        var d, g;
        return c(), v("div", {
          key: r.id
        }, [
          f("b", null, h((d = l.value[u]) == null ? void 0 : d.name) + " · " + h((g = l.value[u]) == null ? void 0 : g.code), 1),
          f("p", oh, h(r.text), 1),
          f("button", {
            disabled: n.value,
            onClick: (m) => i(r.id, !0)
          }, h(e.t("انتشار", "Publish")), 9, rh),
          f("button", {
            disabled: n.value,
            onClick: (m) => i(r.id, !1)
          }, h(e.t("رد", "Decline")), 9, uh)
        ]);
      }), 128))
    ]));
  }
}), dh = (e) => () => ie(ch, { t: e }), fh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dh
}, Symbol.toStringTag, { value: "Module" })), vh = tt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), mh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vh
}, Symbol.toStringTag, { value: "Module" })), hh = ["disabled", "aria-pressed", "onClick"], ph = {
  key: 0,
  role: "alert"
}, gh = {
  key: 1,
  role: "status"
}, yh = ["inert"], bh = ["aria-pressed", "onClick"], kh = { key: 0 }, wh = { value: "" }, Ch = ["disabled", "value"], $h = {
  key: 1,
  class: "pair"
}, Sh = {
  key: 0,
  class: "tax-asset"
}, xh = {
  key: 1,
  class: "tax-asset"
}, Th = ["value"], Ph = { key: 0 }, Vh = { key: 1 }, Oh = ["aria-pressed", "onClick"], Ah = { key: 0 }, Ih = ["value"], Eh = { key: 0 }, Uh = { key: 1 }, Mh = ["value"], Rh = ["onUpdate:modelValue"], jh = ["value"], Nh = ["onUpdate:modelValue", "inputmode"], Dh = /* @__PURE__ */ jt({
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
    ], n = V("category"), a = V([]), i = V([]), s = V(), o = V(""), r = V(!1), u = V(""), d = V(""), g = V(!1), m = V([]), y = V(), k = V(), w = V(""), U = V(""), N = se(() => {
      const W = [];
      function D(O, T) {
        for (const x of O) {
          const C = T + x.name;
          W.push({ id: x.id, name: C }), D(x.children || [], C + " / ");
        }
      }
      return D(i.value, ""), W;
    }), le = se(() => a.value.filter((W) => W.kind === "brand")), J = se(() => a.value.filter((W) => W.kind === "attribute")), I = se(
      () => n.value === "category" ? N.value : n.value === "brand" ? le.value : J.value
    );
    async function G(W, D = "GET", O) {
      const T = await fetch("/api/v1/catalog/" + W, {
        method: D,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(O),
        cache: "no-store"
      });
      if (!T.ok) throw T.status;
      if (T.status !== 204) return T.json();
    }
    async function B(W) {
      if (!r.value) {
        r.value = !0, u.value = "", d.value = "";
        try {
          await W();
        } catch (D) {
          d.value = D === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : D === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : D === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          r.value = !1;
        }
      }
    }
    async function K() {
      const W = await G("taxonomy");
      a.value = W.terms, i.value = W.tree, g.value = !0;
    }
    function de(W = "") {
      var O;
      const D = a.value.find((T) => T.id === W);
      s.value = D ? { ...D, parent: D.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((O = D == null ? void 0 : D.options) == null ? void 0 : O.join(`
`)) || "";
    }
    function he(W) {
      B(async () => {
        n.value = W, s.value = void 0, y.value = void 0, k.value = void 0, await K(), W === "group" && await R("");
      });
    }
    function $e() {
      B(async () => {
        const W = { ...s.value };
        W.kind === "attribute" && (W.options = W.type === "choice" ? o.value.split(/\r?\n/).map((D) => D.trim()).filter(Boolean) : []), await G(W.id ? "terms/" + W.id : "terms", W.id ? "PUT" : "POST", W), s.value = void 0, await K(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function we() {
      const W = s.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + W.name) && B(async () => {
        await G("terms/" + W.id, "DELETE", { revision: W.revision }), s.value = void 0, await K(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function R(W) {
      const D = await G(
        "groups?" + (W ? "after=" + W + "&" : "") + "q=" + encodeURIComponent(w.value)
      );
      m.value = D, U.value = W, y.value = void 0, k.value = void 0;
    }
    function q(W) {
      B(async () => {
        const D = await G("groups/" + W.id);
        y.value = W, k.value = D;
      });
    }
    function L() {
      B(async () => {
        const W = k.value, D = Object.fromEntries(
          Object.entries(W.values).filter(([, O]) => O == null ? void 0 : O.trim())
        );
        await G("groups/" + y.value.id, "PUT", {
          ...W,
          values: D,
          primary: W.categories.length === 1 ? W.categories[0] : W.categories.length ? W.primary : ""
        }), W.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (W, D) => (c(), v("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: D[18] || (D[18] = (O) => {
        O.target.open && !g.value && he("category");
      })
    }, [
      f("summary", null, h(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      f("nav", null, [
        (c(), v(_, null, ae(t, ([O, T]) => f("button", {
          key: O,
          type: "button",
          disabled: r.value,
          "aria-pressed": n.value === O,
          onClick: (x) => he(O)
        }, h(T), 9, hh)), 64))
      ]),
      d.value ? (c(), v("p", ph, h(d.value), 1)) : A("", !0),
      u.value ? (c(), v("p", gh, h(u.value), 1)) : A("", !0),
      g.value ? (c(), v("div", {
        key: 2,
        class: "tax-grid",
        inert: r.value
      }, [
        n.value !== "group" ? (c(), v(_, { key: 0 }, [
          f("div", null, [
            f("button", {
              type: "button",
              onClick: D[0] || (D[0] = (O) => de())
            }, h(e.t("افزودن", "Add")), 1),
            f("ul", null, [
              (c(!0), v(_, null, ae(I.value, (O) => {
                var T;
                return c(), v("li", {
                  key: O.id
                }, [
                  f("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": O.id === ((T = s.value) == null ? void 0 : T.id),
                    onClick: (x) => de(O.id)
                  }, h(O.name), 9, bh)
                ]);
              }), 128))
            ])
          ]),
          s.value ? (c(), v("form", {
            key: s.value.id,
            onSubmit: Ae($e, ["prevent"])
          }, [
            oe(st, {
              modelValue: s.value.name,
              "onUpdate:modelValue": D[1] || (D[1] = (O) => s.value.name = O),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            oe(st, {
              modelValue: s.value.slug,
              "onUpdate:modelValue": D[2] || (D[2] = (O) => s.value.slug = O),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            oe(st, {
              modelValue: s.value.position,
              "onUpdate:modelValue": D[3] || (D[3] = (O) => s.value.position = O),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            n.value === "category" ? (c(), v("label", kh, [
              X(h(e.t("والد", "Parent")), 1),
              ce(f("select", {
                "onUpdate:modelValue": D[4] || (D[4] = (O) => s.value.parent = O)
              }, [
                f("option", wh, h(e.t("ریشه", "Root")), 1),
                (c(!0), v(_, null, ae(N.value, (O) => (c(), v("option", {
                  key: O.id,
                  disabled: O.id === s.value.id,
                  value: O.id
                }, h(O.name), 9, Ch))), 128))
              ], 512), [
                [Be, s.value.parent]
              ])
            ])) : A("", !0),
            n.value !== "attribute" ? (c(), v("div", $h, [
              oe(st, {
                modelValue: s.value.image,
                "onUpdate:modelValue": D[5] || (D[5] = (O) => s.value.image = O),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              oe(st, {
                modelValue: s.value.icon,
                "onUpdate:modelValue": D[6] || (D[6] = (O) => s.value.icon = O),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              oe(hn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: D[7] || (D[7] = (O) => {
                  s.value && (s.value.image = O);
                })
              }, null, 8, ["t", "label"]),
              oe(hn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: D[8] || (D[8] = (O) => {
                  s.value && (s.value.icon = O);
                })
              }, null, 8, ["t", "label"]),
              s.value.image ? (c(), v("small", Sh, "media/taxonomy/" + h(s.value.image) + ".webp", 1)) : A("", !0),
              s.value.icon ? (c(), v("small", xh, "media/icons/" + h(s.value.icon) + ".webp", 1)) : A("", !0)
            ])) : (c(), v(_, { key: 2 }, [
              f("label", null, [
                X(h(e.t("نوع مقدار", "Value type")), 1),
                ce(f("select", {
                  "onUpdate:modelValue": D[9] || (D[9] = (O) => s.value.type = O)
                }, [
                  (c(), v(_, null, ae(l, ([O, T]) => f("option", {
                    key: O,
                    value: O
                  }, h(T), 9, Th)), 64))
                ], 512), [
                  [Be, s.value.type]
                ])
              ]),
              s.value.type === "choice" ? (c(), v("label", Ph, [
                X(h(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                ce(f("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": D[10] || (D[10] = (O) => o.value = O)
                }, null, 512), [
                  [Ie, o.value]
                ])
              ])) : A("", !0)
            ], 64)),
            f("button", null, h(e.t("ذخیره", "Save")), 1),
            s.value.id ? (c(), v("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: we
            }, h(e.t("حذف", "Delete")), 1)) : A("", !0)
          ], 32)) : (c(), v("p", Vh, h(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (c(), v(_, { key: 1 }, [
          f("div", null, [
            f("form", {
              class: "tax-search",
              onSubmit: D[12] || (D[12] = Ae((O) => B(() => R("")), ["prevent"]))
            }, [
              oe(st, {
                modelValue: w.value,
                "onUpdate:modelValue": D[11] || (D[11] = (O) => w.value = O),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              f("button", null, h(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            f("ul", null, [
              (c(!0), v(_, null, ae(m.value, (O) => {
                var T;
                return c(), v("li", {
                  key: O.id
                }, [
                  f("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": O.id === ((T = y.value) == null ? void 0 : T.id),
                    onClick: (x) => q(O)
                  }, h(O.name) + " · " + h(O.id), 9, Oh)
                ]);
              }), 128))
            ]),
            m.value.length ? A("", !0) : (c(), v("p", Ah, h(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            U.value ? (c(), v("button", {
              key: 1,
              class: "link",
              onClick: D[13] || (D[13] = (O) => B(() => R("")))
            }, h(e.t("از ابتدا", "First page")), 1)) : A("", !0),
            m.value.length === 50 ? (c(), v("button", {
              key: 2,
              onClick: D[14] || (D[14] = (O) => B(() => R(m.value.at(-1).id)))
            }, h(e.t("ادامه", "More")), 1)) : A("", !0)
          ]),
          k.value && y.value ? (c(), v("form", {
            key: 0,
            onSubmit: Ae(L, ["prevent"])
          }, [
            f("h2", null, h(y.value.name), 1),
            f("label", null, [
              X(h(e.t("برند", "Brand")), 1),
              ce(f("select", {
                "onUpdate:modelValue": D[15] || (D[15] = (O) => k.value.brand = O)
              }, [
                D[19] || (D[19] = f("option", { value: "" }, "—", -1)),
                (c(!0), v(_, null, ae(le.value, (O) => (c(), v("option", {
                  key: O.id,
                  value: O.id
                }, h(O.name), 9, Ih))), 128))
              ], 512), [
                [Be, k.value.brand]
              ])
            ]),
            N.value.length ? (c(), v("fieldset", Eh, [
              f("legend", null, h(e.t("دسته‌ها", "Categories")), 1),
              (c(!0), v(_, null, ae(N.value, (O) => (c(), ke(tn, {
                key: O.id,
                value: O.id,
                modelValue: k.value.categories,
                "onUpdate:modelValue": D[16] || (D[16] = (T) => k.value.categories = T)
              }, {
                default: Ce(() => [
                  X(h(O.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : A("", !0),
            k.value.categories.length > 1 ? (c(), v("label", Uh, [
              X(h(e.t("دستهٔ اصلی", "Primary category")), 1),
              ce(f("select", {
                required: "",
                "onUpdate:modelValue": D[17] || (D[17] = (O) => k.value.primary = O)
              }, [
                (c(!0), v(_, null, ae(N.value.filter(
                  (O) => k.value.categories.includes(O.id)
                ), (O) => (c(), v("option", {
                  key: O.id,
                  value: O.id
                }, h(O.name), 9, Mh))), 128))
              ], 512), [
                [Be, k.value.primary]
              ])
            ])) : A("", !0),
            (c(!0), v(_, null, ae(J.value, (O) => (c(), v("label", {
              key: O.id
            }, [
              X(h(O.name) + " ", 1),
              O.type === "choice" || O.type === "boolean" ? ce((c(), v("select", {
                key: 0,
                "onUpdate:modelValue": (T) => k.value.values[O.id] = T
              }, [
                D[20] || (D[20] = f("option", { value: "" }, "—", -1)),
                (c(!0), v(_, null, ae(O.type === "choice" ? O.options : ["true", "false"], (T) => (c(), v("option", {
                  key: T,
                  value: T
                }, h(O.type === "boolean" ? T === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : T), 9, jh))), 128))
              ], 8, Rh)), [
                [Be, k.value.values[O.id]]
              ]) : ce((c(), v("input", {
                key: 1,
                "onUpdate:modelValue": (T) => k.value.values[O.id] = T,
                inputmode: O.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, Nh)), [
                [Ie, k.value.values[O.id]]
              ])
            ]))), 128)),
            f("button", null, h(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : A("", !0)
        ], 64))
      ], 8, yh)) : A("", !0)
    ], 32));
  }
}), _h = (e) => () => ie(Dh, { t: e }), qh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _h
}, Symbol.toStringTag, { value: "Module" })), Lh = tt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Fh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lh
}, Symbol.toStringTag, { value: "Module" })), Bh = { class: "home-editor" }, zh = ["disabled"], Hh = ["onUpdate:modelValue"], Kh = ["onUpdate:modelValue"], Wh = { key: 0 }, Jh = ["onUpdate:modelValue", "required"], Gh = { value: "" }, Xh = ["value"], Yh = ["value"], Zh = ["disabled", "onClick"], Qh = ["disabled", "onClick"], ep = ["onClick"], tp = ["disabled", "onClick"], lp = ["onClick"], np = ["value"], ap = ["disabled"], ip = { role: "status" }, sp = ["disabled"], Oi = "/api/v1/themes/home", op = /* @__PURE__ */ jt({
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
    }, l = V(), n = V([]), a = V("banner"), i = V(""), s = V(!1);
    async function o() {
      s.value = !0;
      try {
        const [d, g] = await Promise.all([
          fetch(Oi),
          fetch("/api/v1/content")
        ]);
        if (!d.ok || !g.ok) throw Error();
        l.value = await d.json(), n.value = await g.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function r() {
      s.value = !0;
      try {
        const d = await fetch(Oi, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (d.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!d.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function u(d, g) {
      const m = l.value.sections;
      m.splice(d + g, 0, m.splice(d, 1)[0]);
    }
    return Dt(o), (d, g) => (c(), v("details", Bh, [
      f("summary", null, h(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      f("p", null, h(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (c(), v("form", {
        key: 0,
        onSubmit: Ae(r, ["prevent"])
      }, [
        f("fieldset", { disabled: s.value }, [
          (c(!0), v(_, null, ae(l.value.sections, (m, y) => (c(), v("div", {
            key: y,
            class: "section-row"
          }, [
            f("strong", null, h(y + 1) + " · " + h(t[m.kind]), 1),
            f("label", null, [
              X(h(e.t("عنوان دلخواه", "Heading")), 1),
              ce(f("input", {
                "onUpdate:modelValue": (k) => m.heading = k,
                maxlength: "90"
              }, null, 8, Hh), [
                [Ie, m.heading]
              ])
            ]),
            f("label", null, [
              X(h(m.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ce(f("input", {
                type: "number",
                "onUpdate:modelValue": (k) => m.limit = k,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Kh), [
                [
                  Ie,
                  m.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(m.kind) ? (c(), v("label", Wh, [
              X(h(e.t("منبع", "Source")) + " ", 1),
              ce(f("select", {
                "onUpdate:modelValue": (k) => m.target = k,
                required: m.kind === "showcase"
              }, [
                f("option", Gh, h(m.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (c(!0), v(_, null, ae(n.value.filter(
                  (k) => k.kind === (m.kind === "showcase" ? "collection" : m.kind)
                ), (k) => (c(), v("option", {
                  key: k.id,
                  value: k.id
                }, h(k.title), 9, Xh))), 128)),
                m.target && !n.value.some((k) => k.id === m.target) ? (c(), v("option", {
                  key: 0,
                  value: m.target,
                  disabled: ""
                }, h(e.t("حذف شده", "Deleted")), 9, Yh)) : A("", !0)
              ], 8, Jh), [
                [Be, m.target]
              ])
            ])) : A("", !0),
            f("nav", null, [
              f("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (k) => u(y, -1)
              }, h(e.t("بالاتر", "Up")), 9, Zh),
              f("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (k) => u(y, 1)
              }, h(e.t("پایین‌تر", "Down")), 9, Qh),
              m.kind !== "products" ? (c(), v(_, { key: 0 }, [
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (k) => m.hidden = !m.hidden
                }, h(m.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, ep),
                f("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (k) => l.value.sections.splice(y + 1, 0, { ...m })
                }, h(e.t("تکثیر", "Duplicate")), 9, tp),
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (k) => l.value.sections.splice(y, 1)
                }, h(e.t("حذف", "Delete")), 9, lp)
              ], 64)) : A("", !0)
            ])
          ]))), 128)),
          f("label", null, [
            X(h(e.t("بخش جدید", "New section")), 1),
            ce(f("select", {
              "onUpdate:modelValue": g[0] || (g[0] = (m) => a.value = m)
            }, [
              (c(!0), v(_, null, ae(Object.keys(t).filter((m) => m !== "products"), (m) => (c(), v("option", {
                key: m,
                value: m
              }, h(t[m]), 9, np))), 128))
            ], 512), [
              [Be, a.value]
            ])
          ]),
          f("nav", null, [
            f("button", {
              type: "button",
              class: "link",
              disabled: l.value.sections.length >= 16,
              onClick: g[1] || (g[1] = (m) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, h(e.t("افزودن بخش", "Add section")), 9, ap),
            f("button", null, h(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, zh)
      ], 32)) : A("", !0),
      f("p", ip, h(i.value), 1),
      f("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, h(e.t("بازخوانی", "Reload")), 9, sp)
    ]));
  }
}), rp = { class: "theme-panel" }, up = ["disabled"], cp = { role: "status" }, dp = { key: 0 }, fp = ["href"], vp = ["disabled"], mp = ["disabled", "onClick"], Ai = "/api/v1/themes", hp = /* @__PURE__ */ jt({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = V(), l = V(!1), n = V(""), a = V(), i = se(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(Ai);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, d) {
      var g;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const m = await fetch(Ai + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": d ? "application/zip" : "application/json"
              },
              body: d ?? JSON.stringify({ revision: (g = t.value) == null ? void 0 : g.revision })
            });
            if (m.status === 409)
              n.value = d ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (m.status === 400 || m.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (m.ok) n.value = d ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), d && a.value && (a.value.value = "");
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
      var d, g;
      const u = (g = (d = a.value) == null ? void 0 : d.files) == null ? void 0 : g[0];
      u && o("", u);
    }
    return Dt(() => o()), (u, d) => (c(), v("div", rp, [
      oe(op, { t: e.t }, null, 8, ["t"]),
      f("form", {
        onSubmit: Ae(r, ["prevent"])
      }, [
        f("label", null, [
          X(h(e.t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB"
          )), 1),
          f("input", {
            ref_key: "upload",
            ref: a,
            type: "file",
            accept: ".zip",
            required: ""
          }, null, 512)
        ]),
        f("button", { disabled: l.value }, h(e.t("نصب قالب", "Install theme")), 9, up)
      ], 32),
      f("p", cp, h(n.value), 1),
      t.value ? (c(!0), v(_, { key: 0 }, ae(i.value, (g) => (c(), v("div", {
        class: "theme-version",
        key: g.id
      }, [
        f("strong", null, [
          f("bdi", null, h(g.name), 1),
          d[2] || (d[2] = X()),
          f("bdi", null, h(g.version), 1)
        ]),
        t.value.active === g.id ? (c(), v("small", dp, h(e.t("فعال", "Active")), 1)) : A("", !0),
        f("a", {
          href: "/?theme_preview=" + g.id,
          target: "_blank",
          rel: "noopener"
        }, h(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, fp),
        t.value.previous === g.id ? (c(), v("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: d[0] || (d[0] = (m) => o("/rollback"))
        }, h(e.t("بازگشت به این نسخه", "Restore this version")), 9, vp)) : t.value.active !== g.id ? (c(), v("button", {
          key: 2,
          disabled: l.value,
          onClick: (m) => o("/" + g.id + "/activate")
        }, h(e.t("فعال‌سازی", "Activate")), 9, mp)) : A("", !0)
      ]))), 128)) : l.value ? A("", !0) : (c(), v("button", {
        key: 1,
        onClick: d[1] || (d[1] = (g) => o())
      }, h(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), pp = (e) => {
  const t = V(!1);
  return () => ie("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ie("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ie(hp, { t: e }) : null
  ]);
}, gp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pp
}, Symbol.toStringTag, { value: "Module" })), yp = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": nv, "./pages/connections.ts": iv, "./pages/content.ts": sm, "./pages/coupons.ts": rm, "./pages/customers.ts": cm, "./pages/inventory.ts": fm, "./pages/invoices.ts": mm, "./pages/library.ts": pm, "./pages/licenses.ts": ym, "./pages/locations.ts": Em, "./pages/messages.ts": Mm, "./pages/navigation.ts": jm, "./pages/orders.ts": Dm, "./pages/payments.ts": qm, "./pages/popular.ts": Fm, "./pages/products.ts": Wm, "./pages/ratings.ts": th, "./pages/referrals.ts": nh, "./pages/reviews.ts": fh, "./pages/support.ts": mh, "./pages/taxonomy.ts": qh, "./pages/team.ts": Fh, "./pages/themes.ts": gp });
function bp(e, t) {
  var s, o;
  const l = ((o = (s = document.getElementById("app")) == null ? void 0 : s.dataset.grants) == null ? void 0 : o.split(" ")) || [], n = {
    taxonomy: ["catalog", "طبقه‌بندی", "Taxonomy", "/api/v1/catalog/taxonomy"],
    products: ["catalog", "محصولات", "Products", "/api/v1/catalog/variants"],
    locations: ["customer", "مناطق", "Locations", "/v1/api/Country/Paged"],
    library: ["media", "کتابخانه", "Library", "/api/v1/media"],
    content: ["content", "محتوا", "Content", "/api/v1/content"],
    navigation: ["navigation", "منوها", "Navigation", "/api/v1/navigation"],
    reviews: ["reviews", "دیدگاه‌ها", "Reviews", "/checkout/api/moderation"],
    ratings: ["ratings", "امتیازها", "Ratings", "/checkout/api/ratings/pending"]
  }, a = [], i = [];
  for (const r of e) {
    const u = yp["./pages/" + r + ".ts"];
    if (!u) continue;
    const d = u.placement === "after" ? i : a, g = n[r];
    g && !l.includes("owner") && !l.includes(g[0] + ".write") ? d.push(tt(g[0], r, g[1], g[2], g[3])(t)) : d.push(u.default(t));
  }
  return { before: a, after: i };
}
const kp = { class: "dash-title" }, wp = {
  key: 0,
  href: "#orders"
}, Cp = { key: 0 }, $p = { class: "metrics" }, Sp = ["href"], xp = { class: "plots" }, Tp = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Pp = ["points"], Vp = ["cx", "cy"], Op = { class: "ring" }, Ap = { viewBox: "0 0 100 100" }, Ip = ["stroke-dasharray"], Ep = { class: "key" }, Up = { class: "latest" }, Mp = { href: "#orders" }, Rp = { key: 1 }, jp = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = V(), n = V(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => a.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = se(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), u = se(() => r.value.filter((y) => y.closed).length), d = se(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(r.value.reduce((y, k) => y + (k.netPrice ?? k.price), 0))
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
    ]), g = se(() => {
      const y = r.value.slice().reverse().map((w) => w.netPrice ?? w.price), k = Math.max(1, ...y);
      return y.map((w, U) => [
        y.length === 1 ? 300 : 10 + 580 * U / (y.length - 1),
        140 - 125 * w / k
      ]);
    });
    async function m() {
      n.value = !1;
      try {
        l.value = await Lt("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Dt(() => {
      e.pages.has("orders") && m();
    }), (y, k) => (c(), v(_, null, [
      f("div", kp, [
        f("div", null, [
          f("h1", null, h(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          f("small", null, h(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + h(te(t)), 1)
        ]),
        e.pages.has("orders") ? (c(), v("a", wp, h(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : A("", !0)
      ]),
      n.value ? (c(), v("p", Cp, [
        X(h(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        f("button", { onClick: m }, h(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (c(), v(_, { key: 1 }, [
        f("div", $p, [
          (c(!0), v(_, null, ae(d.value, ([w, U, N]) => (c(), v("article", { key: w }, [
            (c(), v("svg", null, [
              f("use", {
                href: "/assets/navigation.svg#" + w
              }, null, 8, Sp)
            ])),
            X(h(U), 1),
            f("strong", null, h(N), 1)
          ]))), 128))
        ]),
        r.value.length ? (c(), v(_, { key: 0 }, [
          f("div", xp, [
            f("article", null, [
              f("h2", null, h(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              f("small", null, h(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (c(), v("svg", Tp, [
                k[0] || (k[0] = f("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                f("polyline", {
                  points: g.value.join(" "),
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "3"
                }, null, 8, Pp),
                (c(!0), v(_, null, ae(g.value, ([w, U]) => (c(), v("circle", {
                  key: w,
                  cx: w,
                  cy: U,
                  r: "5",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, Vp))), 128))
              ]))
            ]),
            f("article", null, [
              f("h2", null, h(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              f("div", Op, [
                (c(), v("svg", Ap, [
                  k[1] || (k[1] = f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--info)"
                  }, null, -1)),
                  f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": u.value * 100 / r.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, Ip)
                ])),
                f("b", null, h(te(a).format(r.value.length)), 1)
              ]),
              f("div", Ep, h(e.t("باز", "Open")) + " " + h(te(a).format(r.value.length - u.value)) + " · " + h(e.t("بسته", "Closed")) + " " + h(te(a).format(u.value)), 1)
            ])
          ]),
          f("article", Up, [
            f("h2", null, h(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            f("table", null, [
              f("thead", null, [
                f("tr", null, [
                  (c(!0), v(_, null, ae([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (w) => (c(), v("th", { key: w }, h(w), 1))), 128))
                ])
              ]),
              f("tbody", null, [
                (c(!0), v(_, null, ae(r.value.slice(0, 6), (w) => (c(), v("tr", {
                  key: w.id
                }, [
                  f("td", null, [
                    f("a", Mp, [
                      f("bdi", null, h(w.number || w.id.slice(0, 8)), 1)
                    ])
                  ]),
                  f("td", null, h(te(o).format(new Date(w.date))), 1),
                  f("td", null, h(s(w.netPrice ?? w.price)), 1),
                  f("td", null, [
                    f("span", {
                      class: Qe({ closed: w.closed })
                    }, h(w.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (c(), v("article", Rp, h(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : A("", !0)
    ], 64));
  }
}, { mode: _a, unit: Np, name: Dp } = document.body.dataset, Gt = _a === "setup", ot = _a === "admin", ca = V(document.documentElement.lang), pe = (e, t) => ca.value === "fa" ? e : t, Ol = V(""), pn = V(!1), qa = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Xt = V([qa()]), gn = V(Np || "IRT");
function Pt(e, t, l = "text", n = {}) {
  return ie("label", [e, ie("input", { name: t, type: l, required: !0, ...n })]);
}
async function da(e, t) {
  var l;
  pn.value = !0, Ol.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (Xt.value = [qa()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (ot && n.status === 401) {
      location.reload();
      return;
    }
    Ol.value = n.status === 429 ? pe("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : ot ? pe("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : pe("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Ol.value = pe("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    pn.value = !1;
  }
}
function _p(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (ot) {
    const l = Xt.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (gn.value === "IRT" ? 10 : 1) }));
    return da("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  da(Gt ? "/setup" : "/login", Object.fromEntries(t));
}
function Kn(e, t, l, n, a) {
  return ie("label", [e, ie("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ie("option", { value: i }, s)))]);
}
const qp = () => gn.value === "IRT" ? pe("تومان", "Toman") : pe("ریال", "Rial"), tl = document.querySelector("#workspace-search");
var Ii, Ei;
const yn = new Set((Ei = (Ii = document.getElementById("app")) == null ? void 0 : Ii.dataset.pages) == null ? void 0 : Ei.trim().split(/\s+/));
var Ui, Mi;
const fa = ((Mi = (Ui = document.getElementById("app")) == null ? void 0 : Ui.dataset.grants) == null ? void 0 : Mi.split(" ")) || [], Lp = fa.includes("owner") || fa.includes("catalog.write");
function Zs(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var u;
    const s = [...i.querySelectorAll("a")].map((d) => ({ href: d.getAttribute("href"), text: d.textContent })), o = s.filter((d) => d.href.startsWith("/admin#")), r = s.filter((d) => !o.includes(d));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((u = i.dataset.requires) == null ? void 0 : u.trim().split(/\s+/).filter(Boolean).map((d) => n.get(d) || d).join("، ")) || "—",
      pages: o.map((d) => d.text).join(" "),
      docs: r.map((d) => d.text).join(" "),
      controls: o,
      references: r
    };
  });
  Ra(Ld, { rows: a, t: pe }).mount(e);
}
_a === "guides" ? Zs(document.querySelector(".module-index")) : Ra({ setup() {
  const e = bp(yn, pe);
  return () => [...e.before.map((t) => t()), ot && (!yn.has("products") || !Lp) ? null : ie("form", { id: ot ? "products-new" : void 0, class: ot ? "create-product" : "access-form", onSubmit: _p }, [
    ie("small", Gt ? "CARVANAK   /   01" : Dp),
    ie("h1", ot ? pe("افزودن کالا", "New product") : Gt ? pe("فروشگاه‌تان را بسازید", "Create your store") : pe("ورود مدیر", "Admin sign in")),
    ...Gt ? [
      Kn(pe("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], ca.value, (t) => {
        ca.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Pt(pe("نام فروشگاه", "Store name"), "Name"),
      ie("div", { class: "pair" }, [Kn(pe("نوع فروشگاه", "Store type"), "Kind", [["physical", pe("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Kn(pe("واحد نمایش", "Display currency"), "Unit", [["IRT", pe("تومان", "Toman")], ["IRR", pe("ریال", "Rial")]], gn.value, (t) => gn.value = t)]),
      Pt(pe("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...ot ? [
      ie("a", { href: "#products" }, pe("بازگشت به کالاها", "Back to products")),
      Pt(pe("نام کالا", "Product name"), "Name"),
      ...Xt.value.map((t, l) => ie("fieldset", { key: l }, [
        ie("legend", pe("قلم ", "Item ") + (l + 1)),
        ie("div", { class: "pair" }, [Pt(pe("رنگ", "Color"), "color" + l, "text", { required: !1 }), Pt(pe("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ie("div", { class: "pair" }, [Pt(pe("قیمت", "Price") + " (" + qp() + ")", "price" + l, "number", { min: 1 }), Pt(pe("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ie("button", { type: "button", class: "link", disabled: Xt.value.length >= 100, onClick: () => Xt.value.push(qa()) }, pe("+ افزودن تنوع", "+ Add variant")),
      Xt.value.length > 1 ? ie("button", { type: "button", class: "link", onClick: () => Xt.value.pop() }, pe("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Pt(pe("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Pt(Gt ? pe("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : pe("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Gt ? "new-password" : "current-password" })],
    Ol.value ? ie("span", { role: "alert" }, Ol.value) : null,
    ie("button", { disabled: pn.value }, pn.value ? "…" : ot ? pe("انتشار کالا", "Publish product") : Gt ? pe("ساخت فروشگاه", "Create store") : pe("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function va() {
  const e = location.hash.slice(1);
  if (!ot || !yn.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
ot && (va(), window.addEventListener("hashchange", va));
if (ot) {
  let e = function() {
    r.close(), d.matches ? r.append(a) : m.after(a), u.setAttribute("aria-expanded", String(!d.matches && !document.body.classList.contains("nav-small")));
  }, t = function(B) {
    document.body.classList.toggle("dark", B), w.setAttribute("aria-pressed", String(B)), w.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (B ? "sun" : "moon") + '"/></svg>';
  }, l = function(B, K) {
    const de = document.createElement("a");
    de.href = K, de.textContent = B, J.append(de);
  }, n = function() {
    const B = location.hash.slice(1), K = I && /^reference-[a-z]+$/.test(B) ? B.slice(10) : "", de = K ? "reference" : B.startsWith("products-edit-") ? "products" : B, he = [...U.children].find((q) => q.id === de && de);
    for (const q of U.children) q.classList.toggle("current-page", q === he);
    document.body.classList.toggle("focused", !!he), J.replaceChildren(), le.replaceChildren();
    const $e = de === "products-new" ? "products" : de, we = [...a.querySelectorAll("a")].find((q) => q.hash === "#" + $e), R = we == null ? void 0 : we.dataset.module;
    if (he && (l(pe("پیشخوان", "Overview"), "#overview"), we && l(we.textContent || "", we.hash), I && R && (l("Scalar", "#reference-" + R), l("OpenAPI", "/admin/docs/" + R + "/openapi.json")), de === "registry" && G(), K)) {
      l(pe("ماژول‌ها", "Modules"), "#registry"), l("OpenAPI", "/admin/docs/" + K + "/openapi.json");
      const q = document.createElement("iframe");
      q.title = "Scalar · " + K, q.src = "/admin/docs/" + K + "?panel=1", le.append(q);
    }
    window.scrollTo(0, 0), o(he ? "#" + $e : "#overview");
  };
  const a = document.querySelector(".workbar"), i = document.querySelector("body>header"), s = document.createElement("a");
  s.href = "#overview", s.textContent = pe("پیشخوان", "Overview"), a.prepend(s);
  const o = eo(a, tl, pe, "carvanak.nav.v1"), r = document.createElement("dialog");
  r.className = "nav-drawer", r.setAttribute("aria-label", pe("منوی مدیریت", "Management menu"));
  const u = document.createElement("button");
  u.type = "button", u.className = "nav-toggle", u.setAttribute("aria-label", pe("منوی مدیریت", "Management menu")), u.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const d = matchMedia("(max-width:1050px)"), g = document.createElement("button");
  g.textContent = pe("بستن منو", "Close menu"), g.onclick = () => r.close(), r.append(g);
  const m = document.createComment("workspace");
  a.before(m), document.body.append(r), i.prepend(u), e(), d.addEventListener("change", e), u.onclick = () => {
    d.matches ? (r.showModal(), u.setAttribute("aria-expanded", "true")) : u.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, r.onclose = () => {
    d.matches && u.setAttribute("aria-expanded", "false");
  }, r.onclick = (B) => {
    B.target === r && r.close();
  }, tl.addEventListener("input", () => {
    d.matches && tl.value && !r.open && (r.showModal(), u.setAttribute("aria-expanded", "true"), r.prepend(tl.closest(".admin-search")), tl.focus());
  }), r.addEventListener("close", () => {
    r.querySelector(".admin-search") && u.after(tl.closest(".admin-search"));
  });
  for (const B of a.querySelectorAll("a"))
    B.title = B.textContent || "", B.addEventListener("click", () => {
      r.close(), location.hash === B.hash && va();
    });
  const y = document.createElement("button");
  y.className = "sign-out", y.textContent = pe("خروج", "Sign out"), y.onclick = async () => {
    y.disabled = !0, await da("/logout", {}), y.disabled = !1;
  }, i.append(y);
  const k = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", reviews: "messages-square", themes: "store" };
  for (const B of a.querySelectorAll("a")) {
    const K = B.hash.slice(1);
    B.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (k[K] || "layers") + '"/></svg>');
  }
  i.prepend(document.querySelector(".admin-search"));
  const w = document.createElement("button");
  w.type = "button", w.setAttribute("aria-label", pe("تغییر روشنایی", "Toggle theme")), w.onclick = () => {
    t(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, t(localStorage.getItem("admin-theme") === "dark"), i.append(w), Ra(jp, { pages: yn, t: pe }).mount("#overview");
  const U = document.getElementById("app"), N = document.createElement("section");
  N.className = "module-index", N.id = "registry";
  const le = document.createElement("section");
  le.id = "reference";
  const J = document.createElement("nav");
  J.className = "page-tools";
  const I = fa.includes("owner");
  I && U.append(N, le), U.before(J), N.addEventListener("click", (B) => {
    const K = B.target.closest("a");
    K && /^[/]admin[/]docs[/][a-z]+$/.test(K.pathname) && !B.ctrlKey && !B.metaKey && (B.preventDefault(), location.hash = "reference-" + K.pathname.split("/").pop());
  });
  async function G() {
    if (!N.hasChildNodes()) {
      N.textContent = pe("در حال دریافت…", "Loading…");
      try {
        const B = await fetch("/admin/modules");
        if (!B.ok) throw Error();
        const K = new DOMParser().parseFromString(await B.text(), "text/html").querySelector(".module-index");
        if (!K) throw Error();
        Zs(N, K);
      } catch {
        N.textContent = pe("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  n(), window.addEventListener("hashchange", n);
}
var Ri;
ot && ((Ri = document.getElementById("app")) == null || Ri.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
