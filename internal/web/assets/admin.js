var Df = Object.defineProperty;
var pr = (e) => {
  throw TypeError(e);
};
var Nf = (e, t, n) => t in e ? Df(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Qt = (e, t, n) => Nf(e, typeof t != "symbol" ? t + "" : t, n), Lf = (e, t, n) => t.has(e) || pr("Cannot " + n);
var ia = (e, t, n) => (Lf(e, t, "read from private field"), n ? n.call(e) : t.get(e)), hr = (e, t, n) => t.has(e) ? pr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function $s(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const at = {}, Nl = [], yn = () => {
}, _u = () => !1, ji = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Es = (e) => e.startsWith("onUpdate:"), St = Object.assign, Os = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Ff = Object.prototype.hasOwnProperty, ot = (e, t) => Ff.call(e, t), Ne = Array.isArray, Ll = (e) => Ra(e) === "[object Map]", Xl = (e) => Ra(e) === "[object Set]", gr = (e) => Ra(e) === "[object Date]", Ge = (e) => typeof e == "function", yt = (e) => typeof e == "string", un = (e) => typeof e == "symbol", ct = (e) => e !== null && typeof e == "object", Gu = (e) => (ct(e) || Ge(e)) && Ge(e.then) && Ge(e.catch), Ju = Object.prototype.toString, Ra = (e) => Ju.call(e), Bf = (e) => Ra(e).slice(8, -1), Yu = (e) => Ra(e) === "[object Object]", Is = (e) => yt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, va = /* @__PURE__ */ $s(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), zi = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Uf = /-\w/g, Wt = zi(
  (e) => e.replace(Uf, (t) => t.slice(1).toUpperCase())
), jf = /\B([A-Z])/g, Vn = zi(
  (e) => e.replace(jf, "-$1").toLowerCase()
), Hi = zi((e) => e.charAt(0).toUpperCase() + e.slice(1)), ma = zi(
  (e) => e ? `on${Hi(e)}` : ""
), Ut = (e, t) => !Object.is(e, t), ni = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Xu = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, mi = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, zf = (e) => {
  const t = yt(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let yr;
const Wi = () => yr || (yr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function sn(e) {
  if (Ne(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], a = yt(l) ? _f(l) : sn(l);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (yt(e) || ct(e))
    return e;
}
const Hf = /;(?![^(]*\))/g, Wf = /:([^]+)/, Kf = /\/\*[^]*?\*\//g;
function _f(e) {
  const t = {};
  return e.replace(Kf, "").split(Hf).forEach((n) => {
    if (n) {
      const l = n.split(Wf);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function it(e) {
  let t = "";
  if (yt(e))
    t = e;
  else if (Ne(e))
    for (let n = 0; n < e.length; n++) {
      const l = it(e[n]);
      l && (t += l + " ");
    }
  else if (ct(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function wl(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !yt(t) && (e.class = it(t)), n && (e.style = sn(n)), e;
}
const Gf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Jf = /* @__PURE__ */ $s(Gf);
function Zu(e) {
  return !!e || e === "";
}
function Yf(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = gl(e[l], t[l]);
  return n;
}
function gl(e, t) {
  if (e === t) return !0;
  let n = gr(e), l = gr(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = un(e), l = un(t), n || l)
    return e === t;
  if (n = Ne(e), l = Ne(t), n || l)
    return n && l ? Yf(e, t) : !1;
  if (n = ct(e), l = ct(t), n || l) {
    if (!n || !l)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const o in e) {
      const s = e.hasOwnProperty(o), u = t.hasOwnProperty(o);
      if (s && !u || !s && u || !gl(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function As(e, t) {
  return e.findIndex((n) => gl(n, t));
}
const Qu = (e) => !!(e && e.__v_isRef === !0), h = (e) => yt(e) ? e : e == null ? "" : Ne(e) || ct(e) && (e.toString === Ju || !Ge(e.toString)) ? Qu(e) ? h(e.value) : JSON.stringify(e, ed, 2) : String(e), ed = (e, t) => Qu(t) ? ed(e, t.value) : Ll(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, a], i) => (n[bo(l, i) + " =>"] = a, n),
    {}
  )
} : Xl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => bo(n))
} : un(t) ? bo(t) : ct(t) && !Ne(t) && !Yu(t) ? String(t) : t, bo = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    un(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let qt;
class td {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = qt, !t && qt && (this.index = (qt.scopes || (qt.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = qt;
      try {
        return qt = this, t();
      } finally {
        qt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = qt, qt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (qt = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, l;
      for (n = 0, l = this.effects.length; n < l; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, l = this.cleanups.length; n < l; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, l = this.scopes.length; n < l; n++)
          this.scopes[n].stop(!0);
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
function nd(e) {
  return new td(e);
}
function Zl() {
  return qt;
}
function qa(e, t = !1) {
  qt && qt.cleanups.push(e);
}
let pt;
const ko = /* @__PURE__ */ new WeakSet();
class ld {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, qt && qt.active && qt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ko.has(this) && (ko.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || id(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, br(this), od(this);
    const t = pt, n = rn;
    pt = this, rn = !0;
    try {
      return this.fn();
    } finally {
      sd(this), pt = t, rn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Vs(t);
      this.deps = this.depsTail = void 0, br(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ko.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ho(this) && this.run();
  }
  get dirty() {
    return Ho(this);
  }
}
let ad = 0, pa, ha;
function id(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ha, ha = e;
    return;
  }
  e.next = pa, pa = e;
}
function Ps() {
  ad++;
}
function Ts() {
  if (--ad > 0)
    return;
  if (ha) {
    let t = ha;
    for (ha = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; pa; ) {
    let t = pa;
    for (pa = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (l) {
          e || (e = l);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function od(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function sd(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const a = l.prevDep;
    l.version === -1 ? (l === n && (n = a), Vs(l), Xf(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = a;
  }
  e.deps = t, e.depsTail = n;
}
function Ho(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (rd(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function rd(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Sa) || (e.globalVersion = Sa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ho(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = pt, l = rn;
  pt = e, rn = !0;
  try {
    od(e);
    const a = e.fn(e._value);
    (t.version === 0 || Ut(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    pt = n, rn = l, sd(e), e.flags &= -3;
  }
}
function Vs(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: a } = e;
  if (l && (l.nextSub = a, e.prevSub = void 0), a && (a.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Vs(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Xf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let rn = !0;
const ud = [];
function On() {
  ud.push(rn), rn = !1;
}
function In() {
  const e = ud.pop();
  rn = e === void 0 ? !0 : e;
}
function br(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = pt;
    pt = void 0;
    try {
      t();
    } finally {
      pt = n;
    }
  }
}
let Sa = 0;
class Zf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ki {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!pt || !rn || pt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== pt)
      n = this.activeLink = new Zf(pt, this), pt.deps ? (n.prevDep = pt.depsTail, pt.depsTail.nextDep = n, pt.depsTail = n) : pt.deps = pt.depsTail = n, dd(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = pt.depsTail, n.nextDep = void 0, pt.depsTail.nextDep = n, pt.depsTail = n, pt.deps === n && (pt.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, Sa++, this.notify(t);
  }
  notify(t) {
    Ps();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ts();
    }
  }
}
function dd(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        dd(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const pi = /* @__PURE__ */ new WeakMap(), ml = Symbol(
  ""
), Wo = Symbol(
  ""
), xa = Symbol(
  ""
);
function Mt(e, t, n) {
  if (rn && pt) {
    let l = pi.get(e);
    l || pi.set(e, l = /* @__PURE__ */ new Map());
    let a = l.get(n);
    a || (l.set(n, a = new Ki()), a.map = l, a.key = n), a.track();
  }
}
function Sn(e, t, n, l, a, i) {
  const o = pi.get(e);
  if (!o) {
    Sa++;
    return;
  }
  const s = (u) => {
    u && u.trigger();
  };
  if (Ps(), t === "clear")
    o.forEach(s);
  else {
    const u = Ne(e), d = u && Is(n);
    if (u && n === "length") {
      const r = Number(l);
      o.forEach((c, v) => {
        (v === "length" || v === xa || !un(v) && v >= r) && s(c);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), d && s(o.get(xa)), t) {
        case "add":
          u ? d && s(o.get("length")) : (s(o.get(ml)), Ll(e) && s(o.get(Wo)));
          break;
        case "delete":
          u || (s(o.get(ml)), Ll(e) && s(o.get(Wo)));
          break;
        case "set":
          Ll(e) && s(o.get(ml));
          break;
      }
  }
  Ts();
}
function Qf(e, t) {
  const n = pi.get(e);
  return n && n.get(t);
}
function Il(e) {
  const t = Ze(e);
  return t === e ? t : (Mt(t, "iterate", xa), tn(e) ? t : t.map(At));
}
function _i(e) {
  return Mt(e = Ze(e), "iterate", xa), e;
}
const ev = {
  __proto__: null,
  [Symbol.iterator]() {
    return wo(this, Symbol.iterator, At);
  },
  concat(...e) {
    return Il(this).concat(
      ...e.map((t) => Ne(t) ? Il(t) : t)
    );
  },
  entries() {
    return wo(this, "entries", (e) => (e[1] = At(e[1]), e));
  },
  every(e, t) {
    return wn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return wn(this, "filter", e, t, (n) => n.map(At), arguments);
  },
  find(e, t) {
    return wn(this, "find", e, t, At, arguments);
  },
  findIndex(e, t) {
    return wn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return wn(this, "findLast", e, t, At, arguments);
  },
  findLastIndex(e, t) {
    return wn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return wn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Co(this, "includes", e);
  },
  indexOf(...e) {
    return Co(this, "indexOf", e);
  },
  join(e) {
    return Il(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Co(this, "lastIndexOf", e);
  },
  map(e, t) {
    return wn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return oa(this, "pop");
  },
  push(...e) {
    return oa(this, "push", e);
  },
  reduce(e, ...t) {
    return kr(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return kr(this, "reduceRight", e, t);
  },
  shift() {
    return oa(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return wn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return oa(this, "splice", e);
  },
  toReversed() {
    return Il(this).toReversed();
  },
  toSorted(e) {
    return Il(this).toSorted(e);
  },
  toSpliced(...e) {
    return Il(this).toSpliced(...e);
  },
  unshift(...e) {
    return oa(this, "unshift", e);
  },
  values() {
    return wo(this, "values", At);
  }
};
function wo(e, t, n) {
  const l = _i(e), a = l[t]();
  return l !== e && !tn(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = n(i.value)), i;
  }), a;
}
const tv = Array.prototype;
function wn(e, t, n, l, a, i) {
  const o = _i(e), s = o !== e && !tn(e), u = o[t];
  if (u !== tv[t]) {
    const c = u.apply(e, i);
    return s ? At(c) : c;
  }
  let d = n;
  o !== e && (s ? d = function(c, v) {
    return n.call(this, At(c), v, e);
  } : n.length > 2 && (d = function(c, v) {
    return n.call(this, c, v, e);
  }));
  const r = u.call(o, d, l);
  return s && a ? a(r) : r;
}
function kr(e, t, n, l) {
  const a = _i(e);
  let i = n;
  return a !== e && (tn(e) ? n.length > 3 && (i = function(o, s, u) {
    return n.call(this, o, s, u, e);
  }) : i = function(o, s, u) {
    return n.call(this, o, At(s), u, e);
  }), a[t](i, ...l);
}
function Co(e, t, n) {
  const l = Ze(e);
  Mt(l, "iterate", xa);
  const a = l[t](...n);
  return (a === -1 || a === !1) && Rs(n[0]) ? (n[0] = Ze(n[0]), l[t](...n)) : a;
}
function oa(e, t, n = []) {
  On(), Ps();
  const l = Ze(e)[t].apply(e, n);
  return Ts(), In(), l;
}
const nv = /* @__PURE__ */ $s("__proto__,__v_isRef,__isVue"), cd = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(un)
);
function lv(e) {
  un(e) || (e = String(e));
  const t = Ze(this);
  return Mt(t, "has", e), t.hasOwnProperty(e);
}
class fd {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, l) {
    if (n === "__v_skip") return t.__v_skip;
    const a = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !a;
    if (n === "__v_isReadonly")
      return a;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return l === (a ? i ? yd : gd : i ? hd : pd).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = Ne(t);
    if (!a) {
      let u;
      if (o && (u = ev[n]))
        return u;
      if (n === "hasOwnProperty")
        return lv;
    }
    const s = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      wt(t) ? t : l
    );
    if ((un(n) ? cd.has(n) : nv(n)) || (a || Mt(t, "get", n), i))
      return s;
    if (wt(s)) {
      const u = o && Is(n) ? s : s.value;
      return a && ct(u) ? _o(u) : u;
    }
    return ct(s) ? a ? _o(s) : Ql(s) : s;
  }
}
class vd extends fd {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, a) {
    let i = t[n];
    if (!this._isShallow) {
      const u = Jn(i);
      if (!tn(l) && !Jn(l) && (i = Ze(i), l = Ze(l)), !Ne(t) && wt(i) && !wt(l))
        return u || (i.value = l), !0;
    }
    const o = Ne(t) && Is(n) ? Number(n) < t.length : ot(t, n), s = Reflect.set(
      t,
      n,
      l,
      wt(t) ? t : a
    );
    return t === Ze(a) && (o ? Ut(l, i) && Sn(t, "set", n, l) : Sn(t, "add", n, l)), s;
  }
  deleteProperty(t, n) {
    const l = ot(t, n);
    t[n];
    const a = Reflect.deleteProperty(t, n);
    return a && l && Sn(t, "delete", n, void 0), a;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!un(n) || !cd.has(n)) && Mt(t, "has", n), l;
  }
  ownKeys(t) {
    return Mt(
      t,
      "iterate",
      Ne(t) ? "length" : ml
    ), Reflect.ownKeys(t);
  }
}
class md extends fd {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const av = /* @__PURE__ */ new vd(), iv = /* @__PURE__ */ new md(), ov = /* @__PURE__ */ new vd(!0), sv = /* @__PURE__ */ new md(!0), Ko = (e) => e, Ba = (e) => Reflect.getPrototypeOf(e);
function rv(e, t, n) {
  return function(...l) {
    const a = this.__v_raw, i = Ze(a), o = Ll(i), s = e === "entries" || e === Symbol.iterator && o, u = e === "keys" && o, d = a[e](...l), r = n ? Ko : t ? hi : At;
    return !t && Mt(
      i,
      "iterate",
      u ? Wo : ml
    ), {
      // iterator protocol
      next() {
        const { value: c, done: v } = d.next();
        return v ? { value: c, done: v } : {
          value: s ? [r(c[0]), r(c[1])] : r(c),
          done: v
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Ua(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function uv(e, t) {
  const n = {
    get(a) {
      const i = this.__v_raw, o = Ze(i), s = Ze(a);
      e || (Ut(a, s) && Mt(o, "get", a), Mt(o, "get", s));
      const { has: u } = Ba(o), d = t ? Ko : e ? hi : At;
      if (u.call(o, a))
        return d(i.get(a));
      if (u.call(o, s))
        return d(i.get(s));
      i !== o && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && Mt(Ze(a), "iterate", ml), a.size;
    },
    has(a) {
      const i = this.__v_raw, o = Ze(i), s = Ze(a);
      return e || (Ut(a, s) && Mt(o, "has", a), Mt(o, "has", s)), a === s ? i.has(a) : i.has(a) || i.has(s);
    },
    forEach(a, i) {
      const o = this, s = o.__v_raw, u = Ze(s), d = t ? Ko : e ? hi : At;
      return !e && Mt(u, "iterate", ml), s.forEach((r, c) => a.call(i, d(r), d(c), o));
    }
  };
  return St(
    n,
    e ? {
      add: Ua("add"),
      set: Ua("set"),
      delete: Ua("delete"),
      clear: Ua("clear")
    } : {
      add(a) {
        !t && !tn(a) && !Jn(a) && (a = Ze(a));
        const i = Ze(this);
        return Ba(i).has.call(i, a) || (i.add(a), Sn(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !tn(i) && !Jn(i) && (i = Ze(i));
        const o = Ze(this), { has: s, get: u } = Ba(o);
        let d = s.call(o, a);
        d || (a = Ze(a), d = s.call(o, a));
        const r = u.call(o, a);
        return o.set(a, i), d ? Ut(i, r) && Sn(o, "set", a, i) : Sn(o, "add", a, i), this;
      },
      delete(a) {
        const i = Ze(this), { has: o, get: s } = Ba(i);
        let u = o.call(i, a);
        u || (a = Ze(a), u = o.call(i, a)), s && s.call(i, a);
        const d = i.delete(a);
        return u && Sn(i, "delete", a, void 0), d;
      },
      clear() {
        const a = Ze(this), i = a.size !== 0, o = a.clear();
        return i && Sn(
          a,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((a) => {
    n[a] = rv(a, e, t);
  }), n;
}
function Gi(e, t) {
  const n = uv(e, t);
  return (l, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? l : Reflect.get(
    ot(n, a) && a in l ? n : l,
    a,
    i
  );
}
const dv = {
  get: /* @__PURE__ */ Gi(!1, !1)
}, cv = {
  get: /* @__PURE__ */ Gi(!1, !0)
}, fv = {
  get: /* @__PURE__ */ Gi(!0, !1)
}, vv = {
  get: /* @__PURE__ */ Gi(!0, !0)
}, pd = /* @__PURE__ */ new WeakMap(), hd = /* @__PURE__ */ new WeakMap(), gd = /* @__PURE__ */ new WeakMap(), yd = /* @__PURE__ */ new WeakMap();
function mv(e) {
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
function pv(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : mv(Bf(e));
}
function Ql(e) {
  return Jn(e) ? e : Ji(
    e,
    !1,
    av,
    dv,
    pd
  );
}
function hv(e) {
  return Ji(
    e,
    !1,
    ov,
    cv,
    hd
  );
}
function _o(e) {
  return Ji(
    e,
    !0,
    iv,
    fv,
    gd
  );
}
function Al(e) {
  return Ji(
    e,
    !0,
    sv,
    vv,
    yd
  );
}
function Ji(e, t, n, l, a) {
  if (!ct(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = pv(e);
  if (i === 0)
    return e;
  const o = a.get(e);
  if (o)
    return o;
  const s = new Proxy(
    e,
    i === 2 ? l : n
  );
  return a.set(e, s), s;
}
function Un(e) {
  return Jn(e) ? Un(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Jn(e) {
  return !!(e && e.__v_isReadonly);
}
function tn(e) {
  return !!(e && e.__v_isShallow);
}
function Rs(e) {
  return e ? !!e.__v_raw : !1;
}
function Ze(e) {
  const t = e && e.__v_raw;
  return t ? Ze(t) : e;
}
function Go(e) {
  return !ot(e, "__v_skip") && Object.isExtensible(e) && Xu(e, "__v_skip", !0), e;
}
const At = (e) => ct(e) ? Ql(e) : e, hi = (e) => ct(e) ? _o(e) : e;
function wt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function A(e) {
  return bd(e, !1);
}
function Pt(e) {
  return bd(e, !0);
}
function bd(e, t) {
  return wt(e) ? e : new gv(e, t);
}
class gv {
  constructor(t, n) {
    this.dep = new Ki(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ze(t), this._value = n ? t : At(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || tn(t) || Jn(t);
    t = l ? t : Ze(t), Ut(t, n) && (this._rawValue = t, this._value = l ? t : At(t), this.dep.trigger());
  }
}
function yv(e) {
  e.dep && e.dep.trigger();
}
function C(e) {
  return wt(e) ? e.value : e;
}
function kt(e) {
  return Ge(e) ? e() : C(e);
}
const bv = {
  get: (e, t, n) => t === "__v_raw" ? e : C(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const a = e[t];
    return wt(a) && !wt(n) ? (a.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function kd(e) {
  return Un(e) ? e : new Proxy(e, bv);
}
class kv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Ki(), { get: l, set: a } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function wd(e) {
  return new kv(e);
}
function nl(e) {
  const t = Ne(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Cd(e, n);
  return t;
}
class wv {
  constructor(t, n, l) {
    this._object = t, this._key = n, this._defaultValue = l, this.__v_isRef = !0, this._value = void 0;
  }
  get value() {
    const t = this._object[this._key];
    return this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    this._object[this._key] = t;
  }
  get dep() {
    return Qf(Ze(this._object), this._key);
  }
}
class Cv {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Sv(e, t, n) {
  return wt(e) ? e : Ge(e) ? new Cv(e) : ct(e) && arguments.length > 1 ? Cd(e, t, n) : A(e);
}
function Cd(e, t, n) {
  const l = e[t];
  return wt(l) ? l : new wv(e, t, n);
}
class xv {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ki(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Sa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    pt !== this)
      return id(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return rd(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function $v(e, t, n = !1) {
  let l, a;
  return Ge(e) ? l = e : (l = e.get, a = e.set), new xv(l, a, n);
}
const ja = {}, gi = /* @__PURE__ */ new WeakMap();
let dl;
function Ev(e, t = !1, n = dl) {
  if (n) {
    let l = gi.get(n);
    l || gi.set(n, l = []), l.push(e);
  }
}
function Ov(e, t, n = at) {
  const { immediate: l, deep: a, once: i, scheduler: o, augmentJob: s, call: u } = n, d = (S) => a ? S : tn(S) || a === !1 || a === 0 ? xn(S, 1) : xn(S);
  let r, c, v, m, p = !1, b = !1;
  if (wt(e) ? (c = () => e.value, p = tn(e)) : Un(e) ? (c = () => d(e), p = !0) : Ne(e) ? (b = !0, p = e.some((S) => Un(S) || tn(S)), c = () => e.map((S) => {
    if (wt(S))
      return S.value;
    if (Un(S))
      return d(S);
    if (Ge(S))
      return u ? u(S, 2) : S();
  })) : Ge(e) ? t ? c = u ? () => u(e, 2) : e : c = () => {
    if (v) {
      On();
      try {
        v();
      } finally {
        In();
      }
    }
    const S = dl;
    dl = r;
    try {
      return u ? u(e, 3, [m]) : e(m);
    } finally {
      dl = S;
    }
  } : c = yn, t && a) {
    const S = c, L = a === !0 ? 1 / 0 : a;
    c = () => xn(S(), L);
  }
  const w = Zl(), k = () => {
    r.stop(), w && w.active && Os(w.effects, r);
  };
  if (i && t) {
    const S = t;
    t = (...L) => {
      S(...L), k();
    };
  }
  let $ = b ? new Array(e.length).fill(ja) : ja;
  const x = (S) => {
    if (!(!(r.flags & 1) || !r.dirty && !S))
      if (t) {
        const L = r.run();
        if (a || p || (b ? L.some((T, D) => Ut(T, $[D])) : Ut(L, $))) {
          v && v();
          const T = dl;
          dl = r;
          try {
            const D = [
              L,
              // pass undefined as the old value when it's changed for the first time
              $ === ja ? void 0 : b && $[0] === ja ? [] : $,
              m
            ];
            $ = L, u ? u(t, 3, D) : (
              // @ts-expect-error
              t(...D)
            );
          } finally {
            dl = T;
          }
        }
      } else
        r.run();
  };
  return s && s(x), r = new ld(c), r.scheduler = o ? () => o(x, !1) : x, m = (S) => Ev(S, !1, r), v = r.onStop = () => {
    const S = gi.get(r);
    if (S) {
      if (u)
        u(S, 4);
      else
        for (const L of S) L();
      gi.delete(r);
    }
  }, t ? l ? x(!0) : $ = r.run() : o ? o(x.bind(null, !0), !0) : r.run(), k.pause = r.pause.bind(r), k.resume = r.resume.bind(r), k.stop = k, k;
}
function xn(e, t = 1 / 0, n) {
  if (t <= 0 || !ct(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, wt(e))
    xn(e.value, t, n);
  else if (Ne(e))
    for (let l = 0; l < e.length; l++)
      xn(e[l], t, n);
  else if (Xl(e) || Ll(e))
    e.forEach((l) => {
      xn(l, t, n);
    });
  else if (Yu(e)) {
    for (const l in e)
      xn(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && xn(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ma(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (a) {
    Yi(a, t, n);
  }
}
function dn(e, t, n, l) {
  if (Ge(e)) {
    const a = Ma(e, t, n, l);
    return a && Gu(a) && a.catch((i) => {
      Yi(i, t, n);
    }), a;
  }
  if (Ne(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(dn(e[i], t, n, l));
    return a;
  }
}
function Yi(e, t, n, l = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: o } = t && t.appContext.config || at;
  if (t) {
    let s = t.parent;
    const u = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; s; ) {
      const r = s.ec;
      if (r) {
        for (let c = 0; c < r.length; c++)
          if (r[c](e, u, d) === !1)
            return;
      }
      s = s.parent;
    }
    if (i) {
      On(), Ma(i, null, 10, [
        e,
        u,
        d
      ]), In();
      return;
    }
  }
  Iv(e, n, a, l, o);
}
function Iv(e, t, n, l = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const jt = [];
let hn = -1;
const Fl = [];
let Ln = null, Rl = 0;
const Sd = /* @__PURE__ */ Promise.resolve();
let yi = null;
function rt(e) {
  const t = yi || Sd;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Av(e) {
  let t = hn + 1, n = jt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, a = jt[l], i = $a(a);
    i < e || i === e && a.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function qs(e) {
  if (!(e.flags & 1)) {
    const t = $a(e), n = jt[jt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= $a(n) ? jt.push(e) : jt.splice(Av(t), 0, e), e.flags |= 1, xd();
  }
}
function xd() {
  yi || (yi = Sd.then(Ed));
}
function Pv(e) {
  Ne(e) ? Fl.push(...e) : Ln && e.id === -1 ? Ln.splice(Rl + 1, 0, e) : e.flags & 1 || (Fl.push(e), e.flags |= 1), xd();
}
function wr(e, t, n = hn + 1) {
  for (; n < jt.length; n++) {
    const l = jt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      jt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function $d(e) {
  if (Fl.length) {
    const t = [...new Set(Fl)].sort(
      (n, l) => $a(n) - $a(l)
    );
    if (Fl.length = 0, Ln) {
      Ln.push(...t);
      return;
    }
    for (Ln = t, Rl = 0; Rl < Ln.length; Rl++) {
      const n = Ln[Rl];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Ln = null, Rl = 0;
  }
}
const $a = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ed(e) {
  try {
    for (hn = 0; hn < jt.length; hn++) {
      const t = jt[hn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ma(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; hn < jt.length; hn++) {
      const t = jt[hn];
      t && (t.flags &= -2);
    }
    hn = -1, jt.length = 0, $d(), yi = null, (jt.length || Fl.length) && Ed();
  }
}
let Tt = null, Od = null;
function bi(e) {
  const t = Tt;
  return Tt = e, Od = e && e.type.__scopeId || null, t;
}
function j(e, t = Tt, n) {
  if (!t || e._n)
    return e;
  const l = (...a) => {
    l._d && Ci(-1);
    const i = bi(t);
    let o;
    try {
      o = e(...a);
    } finally {
      bi(i), l._d && Ci(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function Ee(e, t) {
  if (Tt === null)
    return e;
  const n = ao(Tt), l = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, o, s, u = at] = t[a];
    i && (Ge(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && xn(o), l.push({
      dir: i,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: s,
      modifiers: u
    }));
  }
  return e;
}
function ol(e, t, n, l) {
  const a = e.dirs, i = t && t.dirs;
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    i && (s.oldValue = i[o].value);
    let u = s.dir[l];
    u && (On(), dn(u, n, 8, [
      e.el,
      s,
      e,
      t
    ]), In());
  }
}
const Id = Symbol("_vte"), Tv = (e) => e.__isTeleport, ga = (e) => e && (e.disabled || e.disabled === ""), Cr = (e) => e && (e.defer || e.defer === ""), Sr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, xr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Jo = (e, t) => {
  const n = e && e.to;
  return yt(n) ? t ? t(n) : null : n;
}, Ad = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, a, i, o, s, u, d) {
    const {
      mc: r,
      pc: c,
      pbc: v,
      o: { insert: m, querySelector: p, createText: b, createComment: w }
    } = d, k = ga(t.props);
    let { shapeFlag: $, children: x, dynamicChildren: S } = t;
    if (e == null) {
      const L = t.el = b(""), T = t.anchor = b("");
      m(L, n, l), m(T, n, l);
      const D = (V, H) => {
        $ & 16 && r(
          x,
          V,
          H,
          a,
          i,
          o,
          s,
          u
        );
      }, q = () => {
        const V = t.target = Jo(t.props, p), H = Pd(V, t, b, m);
        V && (o !== "svg" && Sr(V) ? o = "svg" : o !== "mathml" && xr(V) && (o = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(V), k || (D(V, H), li(t, !1)));
      };
      k && (D(n, T), li(t, !0)), Cr(t.props) ? (t.el.__isMounted = !1, Ft(() => {
        q(), delete t.el.__isMounted;
      }, i)) : q();
    } else {
      if (Cr(t.props) && e.el.__isMounted === !1) {
        Ft(() => {
          Ad.process(
            e,
            t,
            n,
            l,
            a,
            i,
            o,
            s,
            u,
            d
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const L = t.anchor = e.anchor, T = t.target = e.target, D = t.targetAnchor = e.targetAnchor, q = ga(e.props), V = q ? n : T, H = q ? L : D;
      if (o === "svg" || Sr(T) ? o = "svg" : (o === "mathml" || xr(T)) && (o = "mathml"), S ? (v(
        e.dynamicChildren,
        S,
        V,
        a,
        i,
        o,
        s
      ), Fs(e, t, !0)) : u || c(
        e,
        t,
        V,
        H,
        a,
        i,
        o,
        s,
        !1
      ), k)
        q ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : za(
          t,
          n,
          L,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ne = t.target = Jo(
          t.props,
          p
        );
        ne && za(
          t,
          ne,
          null,
          d,
          0
        );
      } else q && za(
        t,
        T,
        D,
        d,
        1
      );
      li(t, k);
    }
  },
  remove(e, t, n, { um: l, o: { remove: a } }, i) {
    const {
      shapeFlag: o,
      children: s,
      anchor: u,
      targetStart: d,
      targetAnchor: r,
      target: c,
      props: v
    } = e;
    if (c && (a(d), a(r)), i && a(u), o & 16) {
      const m = i || !ga(v);
      for (let p = 0; p < s.length; p++) {
        const b = s[p];
        l(
          b,
          t,
          n,
          m,
          !!b.dynamicChildren
        );
      }
    }
  },
  move: za,
  hydrate: Vv
};
function za(e, t, n, { o: { insert: l }, m: a }, i = 2) {
  i === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: s, shapeFlag: u, children: d, props: r } = e, c = i === 2;
  if (c && l(o, t, n), (!c || ga(r)) && u & 16)
    for (let v = 0; v < d.length; v++)
      a(
        d[v],
        t,
        n,
        2
      );
  c && l(s, t, n);
}
function Vv(e, t, n, l, a, i, {
  o: { nextSibling: o, parentNode: s, querySelector: u, insert: d, createText: r }
}, c) {
  function v(b, w, k, $) {
    w.anchor = c(
      o(b),
      w,
      s(b),
      n,
      l,
      a,
      i
    ), w.targetStart = k, w.targetAnchor = $;
  }
  const m = t.target = Jo(
    t.props,
    u
  ), p = ga(t.props);
  if (m) {
    const b = m._lpa || m.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        v(
          e,
          t,
          b,
          b && o(b)
        );
      else {
        t.anchor = o(e);
        let w = b;
        for (; w; ) {
          if (w && w.nodeType === 8) {
            if (w.data === "teleport start anchor")
              t.targetStart = w;
            else if (w.data === "teleport anchor") {
              t.targetAnchor = w, m._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          w = o(w);
        }
        t.targetAnchor || Pd(m, t, r, d), c(
          b && o(b),
          t,
          m,
          n,
          l,
          a,
          i
        );
      }
    li(t, p);
  } else p && t.shapeFlag & 16 && v(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const Xi = Ad;
function li(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, a;
    for (t ? (l = e.el, a = e.anchor) : (l = e.targetStart, a = e.targetAnchor); l && l !== a; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function Pd(e, t, n, l) {
  const a = t.targetStart = n(""), i = t.targetAnchor = n("");
  return a[Id] = i, e && (l(a, e), l(i, e)), i;
}
const cl = Symbol("_leaveCb"), Ha = Symbol("_enterCb");
function Rv() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Qe(() => {
    e.isMounted = !0;
  }), Kt(() => {
    e.isUnmounting = !0;
  }), e;
}
const en = [Function, Array], qv = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: en,
  onEnter: en,
  onAfterEnter: en,
  onEnterCancelled: en,
  // leave
  onBeforeLeave: en,
  onLeave: en,
  onAfterLeave: en,
  onLeaveCancelled: en,
  // appear
  onBeforeAppear: en,
  onAppear: en,
  onAfterAppear: en,
  onAppearCancelled: en
};
function Mv(e, t) {
  const { leavingVNodes: n } = e;
  let l = n.get(t.type);
  return l || (l = /* @__PURE__ */ Object.create(null), n.set(t.type, l)), l;
}
function Yo(e, t, n, l, a) {
  const {
    appear: i,
    mode: o,
    persisted: s = !1,
    onBeforeEnter: u,
    onEnter: d,
    onAfterEnter: r,
    onEnterCancelled: c,
    onBeforeLeave: v,
    onLeave: m,
    onAfterLeave: p,
    onLeaveCancelled: b,
    onBeforeAppear: w,
    onAppear: k,
    onAfterAppear: $,
    onAppearCancelled: x
  } = t, S = String(e.key), L = Mv(n, e), T = (V, H) => {
    V && dn(
      V,
      l,
      9,
      H
    );
  }, D = (V, H) => {
    const ne = H[1];
    T(V, H), Ne(V) ? V.every((Q) => Q.length <= 1) && ne() : V.length <= 1 && ne();
  }, q = {
    mode: o,
    persisted: s,
    beforeEnter(V) {
      let H = u;
      if (!n.isMounted)
        if (i)
          H = w || u;
        else
          return;
      V[cl] && V[cl](
        !0
        /* cancelled */
      );
      const ne = L[S];
      ne && ql(e, ne) && ne.el[cl] && ne.el[cl](), T(H, [V]);
    },
    enter(V) {
      let H = d, ne = r, Q = c;
      if (!n.isMounted)
        if (i)
          H = k || d, ne = $ || r, Q = x || c;
        else
          return;
      let oe = !1;
      const Y = V[Ha] = (_) => {
        oe || (oe = !0, _ ? T(Q, [V]) : T(ne, [V]), q.delayedLeave && q.delayedLeave(), V[Ha] = void 0);
      };
      H ? D(H, [V, Y]) : Y();
    },
    leave(V, H) {
      const ne = String(e.key);
      if (V[Ha] && V[Ha](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return H();
      T(v, [V]);
      let Q = !1;
      const oe = V[cl] = (Y) => {
        Q || (Q = !0, H(), Y ? T(b, [V]) : T(p, [V]), V[cl] = void 0, L[ne] === e && delete L[ne]);
      };
      L[ne] = e, m ? D(m, [V, oe]) : oe();
    },
    clone(V) {
      return Yo(
        V,
        t,
        n,
        l
      );
    }
  };
  return q;
}
function Ea(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ea(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Td(e, t = !1, n) {
  let l = [], a = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const s = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === J ? (o.patchFlag & 128 && a++, l = l.concat(
      Td(o.children, t, s)
    )) : (t || o.type !== cn) && l.push(s != null ? Xn(o, { key: s }) : o);
  }
  if (a > 1)
    for (let i = 0; i < l.length; i++)
      l[i].patchFlag = -2;
  return l;
}
// @__NO_SIDE_EFFECTS__
function qe(e, t) {
  return Ge(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    St({ name: e.name }, t, { setup: e })
  ) : e;
}
function Cl() {
  const e = Ot();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Vd(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const ki = /* @__PURE__ */ new WeakMap();
function ya(e, t, n, l, a = !1) {
  if (Ne(e)) {
    e.forEach(
      (p, b) => ya(
        p,
        t && (Ne(t) ? t[b] : t),
        n,
        l,
        a
      )
    );
    return;
  }
  if (Bl(l) && !a) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && ya(e, t, n, l.component.subTree);
    return;
  }
  const i = l.shapeFlag & 4 ? ao(l.component) : l.el, o = a ? null : i, { i: s, r: u } = e, d = t && t.r, r = s.refs === at ? s.refs = {} : s.refs, c = s.setupState, v = Ze(c), m = c === at ? _u : (p) => ot(v, p);
  if (d != null && d !== u) {
    if ($r(t), yt(d))
      r[d] = null, m(d) && (c[d] = null);
    else if (wt(d)) {
      d.value = null;
      const p = t;
      p.k && (r[p.k] = null);
    }
  }
  if (Ge(u))
    Ma(u, s, 12, [o, r]);
  else {
    const p = yt(u), b = wt(u);
    if (p || b) {
      const w = () => {
        if (e.f) {
          const k = p ? m(u) ? c[u] : r[u] : u.value;
          if (a)
            Ne(k) && Os(k, i);
          else if (Ne(k))
            k.includes(i) || k.push(i);
          else if (p)
            r[u] = [i], m(u) && (c[u] = r[u]);
          else {
            const $ = [i];
            u.value = $, e.k && (r[e.k] = $);
          }
        } else p ? (r[u] = o, m(u) && (c[u] = o)) : b && (u.value = o, e.k && (r[e.k] = o));
      };
      if (o) {
        const k = () => {
          w(), ki.delete(e);
        };
        k.id = -1, ki.set(e, k), Ft(k, n);
      } else
        $r(e), w();
    }
  }
}
function $r(e) {
  const t = ki.get(e);
  t && (t.flags |= 8, ki.delete(e));
}
Wi().requestIdleCallback;
Wi().cancelIdleCallback;
const Bl = (e) => !!e.type.__asyncLoader, Rd = (e) => e.type.__isKeepAlive;
function Ms(e, t) {
  qd(e, "a", t);
}
function Ds(e, t) {
  qd(e, "da", t);
}
function qd(e, t, n = Nt) {
  const l = e.__wdc || (e.__wdc = () => {
    let a = n;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Zi(t, l, n), n) {
    let a = n.parent;
    for (; a && a.parent; )
      Rd(a.parent.vnode) && Dv(l, t, n, a), a = a.parent;
  }
}
function Dv(e, t, n, l) {
  const a = Zi(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  It(() => {
    Os(l[t], a);
  }, n);
}
function Zi(e, t, n = Nt, l = !1) {
  if (n) {
    const a = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      On();
      const s = La(n), u = dn(t, n, e, o);
      return s(), In(), u;
    });
    return l ? a.unshift(i) : a.push(i), i;
  }
}
const Rn = (e) => (t, n = Nt) => {
  (!Aa || e === "sp") && Zi(e, (...l) => t(...l), n);
}, Md = Rn("bm"), Qe = Rn("m"), Qi = Rn(
  "bu"
), Yn = Rn("u"), Kt = Rn(
  "bum"
), It = Rn("um"), Nv = Rn(
  "sp"
), Lv = Rn("rtg"), Fv = Rn("rtc");
function Bv(e, t = Nt) {
  Zi("ec", e, t);
}
const Dd = "components";
function Nd(e, t) {
  return Fd(Dd, e, !0, t) || e;
}
const Ld = Symbol.for("v-ndc");
function Da(e) {
  return yt(e) ? Fd(Dd, e, !1) || e : e || Ld;
}
function Fd(e, t, n = !0, l = !1) {
  const a = Tt || Nt;
  if (a) {
    const i = a.type;
    {
      const s = Em(
        i,
        !1
      );
      if (s && (s === t || s === Wt(t) || s === Hi(Wt(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Er(a[e] || i[e], t) || // global registration
      Er(a.appContext[e], t)
    );
    return !o && l ? i : o;
  }
}
function Er(e, t) {
  return e && (e[t] || e[Wt(t)] || e[Hi(Wt(t))]);
}
function me(e, t, n, l) {
  let a;
  const i = n, o = Ne(e);
  if (o || yt(e)) {
    const s = o && Un(e);
    let u = !1, d = !1;
    s && (u = !tn(e), d = Jn(e), e = _i(e)), a = new Array(e.length);
    for (let r = 0, c = e.length; r < c; r++)
      a[r] = t(
        u ? d ? hi(At(e[r])) : At(e[r]) : e[r],
        r,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let s = 0; s < e; s++)
      a[s] = t(s + 1, s, void 0, i);
  } else if (ct(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (s, u) => t(s, u, void 0, i)
      );
    else {
      const s = Object.keys(e);
      a = new Array(s.length);
      for (let u = 0, d = s.length; u < d; u++) {
        const r = s[u];
        a[u] = t(e[r], r, u, i);
      }
    }
  else
    a = [];
  return a;
}
function Ce(e, t, n = {}, l, a) {
  if (Tt.ce || Tt.parent && Bl(Tt.parent) && Tt.parent.ce) {
    const d = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), f(), G(
      J,
      null,
      [N("slot", n, l && l())],
      d ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), f();
  const o = i && Bd(i(n)), s = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, u = G(
    J,
    {
      key: (s && !un(s) ? s : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && l ? "_fb" : "")
    },
    o || (l ? l() : []),
    o && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), i && i._c && (i._d = !0), u;
}
function Bd(e) {
  return e.some((t) => Ia(t) ? !(t.type === cn || t.type === J && !Bd(t.children)) : !0) ? e : null;
}
function Uv(e, t) {
  const n = {};
  for (const l in e)
    n[ma(l)] = e[l];
  return n;
}
const Xo = (e) => e ? uc(e) ? ao(e) : Xo(e.parent) : null, ba = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ St(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Xo(e.parent),
    $root: (e) => Xo(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => zd(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      qs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = rt.bind(e.proxy)),
    $watch: (e) => dm.bind(e)
  })
), So = (e, t) => e !== at && !e.__isScriptSetup && ot(e, t), jv = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: a, props: i, accessCache: o, type: s, appContext: u } = e;
    let d;
    if (t[0] !== "$") {
      const m = o[t];
      if (m !== void 0)
        switch (m) {
          case 1:
            return l[t];
          case 2:
            return a[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (So(l, t))
          return o[t] = 1, l[t];
        if (a !== at && ot(a, t))
          return o[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && ot(d, t)
        )
          return o[t] = 3, i[t];
        if (n !== at && ot(n, t))
          return o[t] = 4, n[t];
        Zo && (o[t] = 0);
      }
    }
    const r = ba[t];
    let c, v;
    if (r)
      return t === "$attrs" && Mt(e.attrs, "get", ""), r(e);
    if (
      // css module (injected by vue-loader)
      (c = s.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== at && ot(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      v = u.config.globalProperties, ot(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: a, ctx: i } = e;
    return So(a, t) ? (a[t] = n, !0) : l !== at && ot(l, t) ? (l[t] = n, !0) : ot(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: a, propsOptions: i, type: o }
  }, s) {
    let u, d;
    return !!(n[s] || e !== at && s[0] !== "$" && ot(e, s) || So(t, s) || (u = i[0]) && ot(u, s) || ot(l, s) || ot(ba, s) || ot(a.config.globalProperties, s) || (d = o.__cssModules) && d[s]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ot(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function zv() {
  return Ud().slots;
}
function eo() {
  return Ud().attrs;
}
function Ud(e) {
  const t = Ot();
  return t.setupContext || (t.setupContext = cc(t));
}
function Oa(e) {
  return Ne(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Hv(e, t) {
  const n = Oa(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let a = n[l];
    a ? Ne(a) || Ge(a) ? a = n[l] = { type: a, default: t[l] } : a.default = t[l] : a === null && (a = n[l] = { default: t[l] }), a && t[`__skip_${l}`] && (a.skipFactory = !0);
  }
  return n;
}
function mt(e, t) {
  return !e || !t ? e || t : Ne(e) && Ne(t) ? e.concat(t) : St({}, Oa(e), Oa(t));
}
let Zo = !0;
function Wv(e) {
  const t = zd(e), n = e.proxy, l = e.ctx;
  Zo = !1, t.beforeCreate && Or(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: o,
    watch: s,
    provide: u,
    inject: d,
    // lifecycle
    created: r,
    beforeMount: c,
    mounted: v,
    beforeUpdate: m,
    updated: p,
    activated: b,
    deactivated: w,
    beforeDestroy: k,
    beforeUnmount: $,
    destroyed: x,
    unmounted: S,
    render: L,
    renderTracked: T,
    renderTriggered: D,
    errorCaptured: q,
    serverPrefetch: V,
    // public API
    expose: H,
    inheritAttrs: ne,
    // assets
    components: Q,
    directives: oe,
    filters: Y
  } = t;
  if (d && Kv(d, l, null), o)
    for (const U in o) {
      const I = o[U];
      Ge(I) && (l[U] = I.bind(n));
    }
  if (a) {
    const U = a.call(n, n);
    ct(U) && (e.data = Ql(U));
  }
  if (Zo = !0, i)
    for (const U in i) {
      const I = i[U], P = Ge(I) ? I.bind(n, n) : Ge(I.get) ? I.get.bind(n, n) : yn, E = !Ge(I) && Ge(I.set) ? I.set.bind(n) : yn, O = F({
        get: P,
        set: E
      });
      Object.defineProperty(l, U, {
        enumerable: !0,
        configurable: !0,
        get: () => O.value,
        set: (le) => O.value = le
      });
    }
  if (s)
    for (const U in s)
      jd(s[U], l, n, U);
  if (u) {
    const U = Ge(u) ? u.call(n) : u;
    Reflect.ownKeys(U).forEach((I) => {
      to(I, U[I]);
    });
  }
  r && Or(r, e, "c");
  function ie(U, I) {
    Ne(I) ? I.forEach((P) => U(P.bind(n))) : I && U(I.bind(n));
  }
  if (ie(Md, c), ie(Qe, v), ie(Qi, m), ie(Yn, p), ie(Ms, b), ie(Ds, w), ie(Bv, q), ie(Fv, T), ie(Lv, D), ie(Kt, $), ie(It, S), ie(Nv, V), Ne(H))
    if (H.length) {
      const U = e.exposed || (e.exposed = {});
      H.forEach((I) => {
        Object.defineProperty(U, I, {
          get: () => n[I],
          set: (P) => n[I] = P,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  L && e.render === yn && (e.render = L), ne != null && (e.inheritAttrs = ne), Q && (e.components = Q), oe && (e.directives = oe), V && Vd(e);
}
function Kv(e, t, n = yn) {
  Ne(e) && (e = Qo(e));
  for (const l in e) {
    const a = e[l];
    let i;
    ct(a) ? "default" in a ? i = jn(
      a.from || l,
      a.default,
      !0
    ) : i = jn(a.from || l) : i = jn(a), wt(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[l] = i;
  }
}
function Or(e, t, n) {
  dn(
    Ne(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function jd(e, t, n, l) {
  let a = l.includes(".") ? nc(n, l) : () => n[l];
  if (yt(e)) {
    const i = t[e];
    Ge(i) && $e(a, i);
  } else if (Ge(e))
    $e(a, e.bind(n));
  else if (ct(e))
    if (Ne(e))
      e.forEach((i) => jd(i, t, n, l));
    else {
      const i = Ge(e.handler) ? e.handler.bind(n) : t[e.handler];
      Ge(i) && $e(a, i, e);
    }
}
function zd(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, s = i.get(t);
  let u;
  return s ? u = s : !a.length && !n && !l ? u = t : (u = {}, a.length && a.forEach(
    (d) => wi(u, d, o, !0)
  ), wi(u, t, o)), ct(t) && i.set(t, u), u;
}
function wi(e, t, n, l = !1) {
  const { mixins: a, extends: i } = t;
  i && wi(e, i, n, !0), a && a.forEach(
    (o) => wi(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const s = _v[o] || n && n[o];
      e[o] = s ? s(e[o], t[o]) : t[o];
    }
  return e;
}
const _v = {
  data: Ir,
  props: Ar,
  emits: Ar,
  // objects
  methods: ca,
  computed: ca,
  // lifecycle
  beforeCreate: Lt,
  created: Lt,
  beforeMount: Lt,
  mounted: Lt,
  beforeUpdate: Lt,
  updated: Lt,
  beforeDestroy: Lt,
  beforeUnmount: Lt,
  destroyed: Lt,
  unmounted: Lt,
  activated: Lt,
  deactivated: Lt,
  errorCaptured: Lt,
  serverPrefetch: Lt,
  // assets
  components: ca,
  directives: ca,
  // watch
  watch: Jv,
  // provide / inject
  provide: Ir,
  inject: Gv
};
function Ir(e, t) {
  return t ? e ? function() {
    return St(
      Ge(e) ? e.call(this, this) : e,
      Ge(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Gv(e, t) {
  return ca(Qo(e), Qo(t));
}
function Qo(e) {
  if (Ne(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Lt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function ca(e, t) {
  return e ? St(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ar(e, t) {
  return e ? Ne(e) && Ne(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : St(
    /* @__PURE__ */ Object.create(null),
    Oa(e),
    Oa(t ?? {})
  ) : t;
}
function Jv(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = St(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = Lt(e[l], t[l]);
  return n;
}
function Hd() {
  return {
    app: null,
    config: {
      isNativeTag: _u,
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
let Yv = 0;
function Xv(e, t) {
  return function(l, a = null) {
    Ge(l) || (l = St({}, l)), a != null && !ct(a) && (a = null);
    const i = Hd(), o = /* @__PURE__ */ new WeakSet(), s = [];
    let u = !1;
    const d = i.app = {
      _uid: Yv++,
      _component: l,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Am,
      get config() {
        return i.config;
      },
      set config(r) {
      },
      use(r, ...c) {
        return o.has(r) || (r && Ge(r.install) ? (o.add(r), r.install(d, ...c)) : Ge(r) && (o.add(r), r(d, ...c))), d;
      },
      mixin(r) {
        return i.mixins.includes(r) || i.mixins.push(r), d;
      },
      component(r, c) {
        return c ? (i.components[r] = c, d) : i.components[r];
      },
      directive(r, c) {
        return c ? (i.directives[r] = c, d) : i.directives[r];
      },
      mount(r, c, v) {
        if (!u) {
          const m = d._ceVNode || N(l, a);
          return m.appContext = i, v === !0 ? v = "svg" : v === !1 && (v = void 0), e(m, r, v), u = !0, d._container = r, r.__vue_app__ = d, ao(m.component);
        }
      },
      onUnmount(r) {
        s.push(r);
      },
      unmount() {
        u && (dn(
          s,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(r, c) {
        return i.provides[r] = c, d;
      },
      runWithContext(r) {
        const c = Ul;
        Ul = d;
        try {
          return r();
        } finally {
          Ul = c;
        }
      }
    };
    return d;
  };
}
let Ul = null;
function to(e, t) {
  if (Nt) {
    let n = Nt.provides;
    const l = Nt.parent && Nt.parent.provides;
    l === n && (n = Nt.provides = Object.create(l)), n[e] = t;
  }
}
function jn(e, t, n = !1) {
  const l = Ot();
  if (l || Ul) {
    let a = Ul ? Ul._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return n && Ge(t) ? t.call(l && l.proxy) : t;
  }
}
const Wd = {}, Kd = () => Object.create(Wd), _d = (e) => Object.getPrototypeOf(e) === Wd;
function Zv(e, t, n, l = !1) {
  const a = {}, i = Kd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Gd(e, t, a, i);
  for (const o in e.propsOptions[0])
    o in a || (a[o] = void 0);
  n ? e.props = l ? a : hv(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Qv(e, t, n, l) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, s = Ze(a), [u] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const r = e.vnode.dynamicProps;
      for (let c = 0; c < r.length; c++) {
        let v = r[c];
        if (no(e.emitsOptions, v))
          continue;
        const m = t[v];
        if (u)
          if (ot(i, v))
            m !== i[v] && (i[v] = m, d = !0);
          else {
            const p = Wt(v);
            a[p] = es(
              u,
              s,
              p,
              m,
              e,
              !1
            );
          }
        else
          m !== i[v] && (i[v] = m, d = !0);
      }
    }
  } else {
    Gd(e, t, a, i) && (d = !0);
    let r;
    for (const c in s)
      (!t || // for camelCase
      !ot(t, c) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((r = Vn(c)) === c || !ot(t, r))) && (u ? n && // for camelCase
      (n[c] !== void 0 || // for kebab-case
      n[r] !== void 0) && (a[c] = es(
        u,
        s,
        c,
        void 0,
        e,
        !0
      )) : delete a[c]);
    if (i !== s)
      for (const c in i)
        (!t || !ot(t, c)) && (delete i[c], d = !0);
  }
  d && Sn(e.attrs, "set", "");
}
function Gd(e, t, n, l) {
  const [a, i] = e.propsOptions;
  let o = !1, s;
  if (t)
    for (let u in t) {
      if (va(u))
        continue;
      const d = t[u];
      let r;
      a && ot(a, r = Wt(u)) ? !i || !i.includes(r) ? n[r] = d : (s || (s = {}))[r] = d : no(e.emitsOptions, u) || (!(u in l) || d !== l[u]) && (l[u] = d, o = !0);
    }
  if (i) {
    const u = Ze(n), d = s || at;
    for (let r = 0; r < i.length; r++) {
      const c = i[r];
      n[c] = es(
        a,
        u,
        c,
        d[c],
        e,
        !ot(d, c)
      );
    }
  }
  return o;
}
function es(e, t, n, l, a, i) {
  const o = e[n];
  if (o != null) {
    const s = ot(o, "default");
    if (s && l === void 0) {
      const u = o.default;
      if (o.type !== Function && !o.skipFactory && Ge(u)) {
        const { propsDefaults: d } = a;
        if (n in d)
          l = d[n];
        else {
          const r = La(a);
          l = d[n] = u.call(
            null,
            t
          ), r();
        }
      } else
        l = u;
      a.ce && a.ce._setProp(n, l);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !s ? l = !1 : o[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === Vn(n)) && (l = !0));
  }
  return l;
}
const em = /* @__PURE__ */ new WeakMap();
function Jd(e, t, n = !1) {
  const l = n ? em : t.propsCache, a = l.get(e);
  if (a)
    return a;
  const i = e.props, o = {}, s = [];
  let u = !1;
  if (!Ge(e)) {
    const r = (c) => {
      u = !0;
      const [v, m] = Jd(c, t, !0);
      St(o, v), m && s.push(...m);
    };
    !n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  if (!i && !u)
    return ct(e) && l.set(e, Nl), Nl;
  if (Ne(i))
    for (let r = 0; r < i.length; r++) {
      const c = Wt(i[r]);
      Pr(c) && (o[c] = at);
    }
  else if (i)
    for (const r in i) {
      const c = Wt(r);
      if (Pr(c)) {
        const v = i[r], m = o[c] = Ne(v) || Ge(v) ? { type: v } : St({}, v), p = m.type;
        let b = !1, w = !0;
        if (Ne(p))
          for (let k = 0; k < p.length; ++k) {
            const $ = p[k], x = Ge($) && $.name;
            if (x === "Boolean") {
              b = !0;
              break;
            } else x === "String" && (w = !1);
          }
        else
          b = Ge(p) && p.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = b, m[
          1
          /* shouldCastTrue */
        ] = w, (b || ot(m, "default")) && s.push(c);
      }
    }
  const d = [o, s];
  return ct(e) && l.set(e, d), d;
}
function Pr(e) {
  return e[0] !== "$" && !va(e);
}
const Ns = (e) => e === "_" || e === "_ctx" || e === "$stable", Ls = (e) => Ne(e) ? e.map(gn) : [gn(e)], tm = (e, t, n) => {
  if (t._n)
    return t;
  const l = j((...a) => Ls(t(...a)), n);
  return l._c = !1, l;
}, Yd = (e, t, n) => {
  const l = e._ctx;
  for (const a in e) {
    if (Ns(a)) continue;
    const i = e[a];
    if (Ge(i))
      t[a] = tm(a, i, l);
    else if (i != null) {
      const o = Ls(i);
      t[a] = () => o;
    }
  }
}, Xd = (e, t) => {
  const n = Ls(t);
  e.slots.default = () => n;
}, Zd = (e, t, n) => {
  for (const l in t)
    (n || !Ns(l)) && (e[l] = t[l]);
}, nm = (e, t, n) => {
  const l = e.slots = Kd();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Zd(l, t, n), n && Xu(l, "_", a, !0)) : Yd(t, l);
  } else t && Xd(e, t);
}, lm = (e, t, n) => {
  const { vnode: l, slots: a } = e;
  let i = !0, o = at;
  if (l.shapeFlag & 32) {
    const s = t._;
    s ? n && s === 1 ? i = !1 : Zd(a, t, n) : (i = !t.$stable, Yd(t, a)), o = t;
  } else t && (Xd(e, t), o = { default: 1 });
  if (i)
    for (const s in a)
      !Ns(s) && o[s] == null && delete a[s];
}, Ft = gm;
function am(e) {
  return im(e);
}
function im(e, t) {
  const n = Wi();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: a,
    patchProp: i,
    createElement: o,
    createText: s,
    createComment: u,
    setText: d,
    setElementText: r,
    parentNode: c,
    nextSibling: v,
    setScopeId: m = yn,
    insertStaticContent: p
  } = e, b = (R, B, ee, ce = null, se = null, re = null, ke = void 0, be = null, ye = !!B.dynamicChildren) => {
    if (R === B)
      return;
    R && !ql(R, B) && (ce = Oe(R), le(R, se, re, !0), R = null), B.patchFlag === -2 && (ye = !1, B.dynamicChildren = null);
    const { type: de, ref: Te, shapeFlag: Se } = B;
    switch (de) {
      case lo:
        w(R, B, ee, ce);
        break;
      case cn:
        k(R, B, ee, ce);
        break;
      case ai:
        R == null && $(B, ee, ce, ke);
        break;
      case J:
        Q(
          R,
          B,
          ee,
          ce,
          se,
          re,
          ke,
          be,
          ye
        );
        break;
      default:
        Se & 1 ? L(
          R,
          B,
          ee,
          ce,
          se,
          re,
          ke,
          be,
          ye
        ) : Se & 6 ? oe(
          R,
          B,
          ee,
          ce,
          se,
          re,
          ke,
          be,
          ye
        ) : (Se & 64 || Se & 128) && de.process(
          R,
          B,
          ee,
          ce,
          se,
          re,
          ke,
          be,
          ye,
          ue
        );
    }
    Te != null && se ? ya(Te, R && R.ref, re, B || R, !B) : Te == null && R && R.ref != null && ya(R.ref, null, re, R, !0);
  }, w = (R, B, ee, ce) => {
    if (R == null)
      l(
        B.el = s(B.children),
        ee,
        ce
      );
    else {
      const se = B.el = R.el;
      B.children !== R.children && d(se, B.children);
    }
  }, k = (R, B, ee, ce) => {
    R == null ? l(
      B.el = u(B.children || ""),
      ee,
      ce
    ) : B.el = R.el;
  }, $ = (R, B, ee, ce) => {
    [R.el, R.anchor] = p(
      R.children,
      B,
      ee,
      ce,
      R.el,
      R.anchor
    );
  }, x = ({ el: R, anchor: B }, ee, ce) => {
    let se;
    for (; R && R !== B; )
      se = v(R), l(R, ee, ce), R = se;
    l(B, ee, ce);
  }, S = ({ el: R, anchor: B }) => {
    let ee;
    for (; R && R !== B; )
      ee = v(R), a(R), R = ee;
    a(B);
  }, L = (R, B, ee, ce, se, re, ke, be, ye) => {
    B.type === "svg" ? ke = "svg" : B.type === "math" && (ke = "mathml"), R == null ? T(
      B,
      ee,
      ce,
      se,
      re,
      ke,
      be,
      ye
    ) : V(
      R,
      B,
      se,
      re,
      ke,
      be,
      ye
    );
  }, T = (R, B, ee, ce, se, re, ke, be) => {
    let ye, de;
    const { props: Te, shapeFlag: Se, transition: Me, dirs: Ae } = R;
    if (ye = R.el = o(
      R.type,
      re,
      Te && Te.is,
      Te
    ), Se & 8 ? r(ye, R.children) : Se & 16 && q(
      R.children,
      ye,
      null,
      ce,
      se,
      xo(R, re),
      ke,
      be
    ), Ae && ol(R, null, ce, "created"), D(ye, R, R.scopeId, ke, ce), Te) {
      for (const pe in Te)
        pe !== "value" && !va(pe) && i(ye, pe, null, Te[pe], re, ce);
      "value" in Te && i(ye, "value", null, Te.value, re), (de = Te.onVnodeBeforeMount) && mn(de, ce, R);
    }
    Ae && ol(R, null, ce, "beforeMount");
    const ae = om(se, Me);
    ae && Me.beforeEnter(ye), l(ye, B, ee), ((de = Te && Te.onVnodeMounted) || ae || Ae) && Ft(() => {
      de && mn(de, ce, R), ae && Me.enter(ye), Ae && ol(R, null, ce, "mounted");
    }, se);
  }, D = (R, B, ee, ce, se) => {
    if (ee && m(R, ee), ce)
      for (let re = 0; re < ce.length; re++)
        m(R, ce[re]);
    if (se) {
      let re = se.subTree;
      if (B === re || ic(re.type) && (re.ssContent === B || re.ssFallback === B)) {
        const ke = se.vnode;
        D(
          R,
          ke,
          ke.scopeId,
          ke.slotScopeIds,
          se.parent
        );
      }
    }
  }, q = (R, B, ee, ce, se, re, ke, be, ye = 0) => {
    for (let de = ye; de < R.length; de++) {
      const Te = R[de] = be ? Fn(R[de]) : gn(R[de]);
      b(
        null,
        Te,
        B,
        ee,
        ce,
        se,
        re,
        ke,
        be
      );
    }
  }, V = (R, B, ee, ce, se, re, ke) => {
    const be = B.el = R.el;
    let { patchFlag: ye, dynamicChildren: de, dirs: Te } = B;
    ye |= R.patchFlag & 16;
    const Se = R.props || at, Me = B.props || at;
    let Ae;
    if (ee && sl(ee, !1), (Ae = Me.onVnodeBeforeUpdate) && mn(Ae, ee, B, R), Te && ol(B, R, ee, "beforeUpdate"), ee && sl(ee, !0), (Se.innerHTML && Me.innerHTML == null || Se.textContent && Me.textContent == null) && r(be, ""), de ? H(
      R.dynamicChildren,
      de,
      be,
      ee,
      ce,
      xo(B, se),
      re
    ) : ke || I(
      R,
      B,
      be,
      null,
      ee,
      ce,
      xo(B, se),
      re,
      !1
    ), ye > 0) {
      if (ye & 16)
        ne(be, Se, Me, ee, se);
      else if (ye & 2 && Se.class !== Me.class && i(be, "class", null, Me.class, se), ye & 4 && i(be, "style", Se.style, Me.style, se), ye & 8) {
        const ae = B.dynamicProps;
        for (let pe = 0; pe < ae.length; pe++) {
          const fe = ae[pe], Re = Se[fe], De = Me[fe];
          (De !== Re || fe === "value") && i(be, fe, Re, De, se, ee);
        }
      }
      ye & 1 && R.children !== B.children && r(be, B.children);
    } else !ke && de == null && ne(be, Se, Me, ee, se);
    ((Ae = Me.onVnodeUpdated) || Te) && Ft(() => {
      Ae && mn(Ae, ee, B, R), Te && ol(B, R, ee, "updated");
    }, ce);
  }, H = (R, B, ee, ce, se, re, ke) => {
    for (let be = 0; be < B.length; be++) {
      const ye = R[be], de = B[be], Te = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ye.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ye.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ql(ye, de) || // - In the case of a component, it could contain anything.
        ye.shapeFlag & 198) ? c(ye.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          ee
        )
      );
      b(
        ye,
        de,
        Te,
        null,
        ce,
        se,
        re,
        ke,
        !0
      );
    }
  }, ne = (R, B, ee, ce, se) => {
    if (B !== ee) {
      if (B !== at)
        for (const re in B)
          !va(re) && !(re in ee) && i(
            R,
            re,
            B[re],
            null,
            se,
            ce
          );
      for (const re in ee) {
        if (va(re)) continue;
        const ke = ee[re], be = B[re];
        ke !== be && re !== "value" && i(R, re, be, ke, se, ce);
      }
      "value" in ee && i(R, "value", B.value, ee.value, se);
    }
  }, Q = (R, B, ee, ce, se, re, ke, be, ye) => {
    const de = B.el = R ? R.el : s(""), Te = B.anchor = R ? R.anchor : s("");
    let { patchFlag: Se, dynamicChildren: Me, slotScopeIds: Ae } = B;
    Ae && (be = be ? be.concat(Ae) : Ae), R == null ? (l(de, ee, ce), l(Te, ee, ce), q(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      B.children || [],
      ee,
      Te,
      se,
      re,
      ke,
      be,
      ye
    )) : Se > 0 && Se & 64 && Me && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    R.dynamicChildren ? (H(
      R.dynamicChildren,
      Me,
      ee,
      se,
      re,
      ke,
      be
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (B.key != null || se && B === se.subTree) && Fs(
      R,
      B,
      !0
      /* shallow */
    )) : I(
      R,
      B,
      ee,
      Te,
      se,
      re,
      ke,
      be,
      ye
    );
  }, oe = (R, B, ee, ce, se, re, ke, be, ye) => {
    B.slotScopeIds = be, R == null ? B.shapeFlag & 512 ? se.ctx.activate(
      B,
      ee,
      ce,
      ke,
      ye
    ) : Y(
      B,
      ee,
      ce,
      se,
      re,
      ke,
      ye
    ) : _(R, B, ye);
  }, Y = (R, B, ee, ce, se, re, ke) => {
    const be = R.component = Cm(
      R,
      ce,
      se
    );
    if (Rd(R) && (be.ctx.renderer = ue), Sm(be, !1, ke), be.asyncDep) {
      if (se && se.registerDep(be, ie, ke), !R.el) {
        const ye = be.subTree = N(cn);
        k(null, ye, B, ee), R.placeholder = ye.el;
      }
    } else
      ie(
        be,
        R,
        B,
        ee,
        se,
        re,
        ke
      );
  }, _ = (R, B, ee) => {
    const ce = B.component = R.component;
    if (pm(R, B, ee))
      if (ce.asyncDep && !ce.asyncResolved) {
        U(ce, B, ee);
        return;
      } else
        ce.next = B, ce.update();
    else
      B.el = R.el, ce.vnode = B;
  }, ie = (R, B, ee, ce, se, re, ke) => {
    const be = () => {
      if (R.isMounted) {
        let { next: Se, bu: Me, u: Ae, parent: ae, vnode: pe } = R;
        {
          const Xe = Qd(R);
          if (Xe) {
            Se && (Se.el = pe.el, U(R, Se, ke)), Xe.asyncDep.then(() => {
              R.isUnmounted || be();
            });
            return;
          }
        }
        let fe = Se, Re;
        sl(R, !1), Se ? (Se.el = pe.el, U(R, Se, ke)) : Se = pe, Me && ni(Me), (Re = Se.props && Se.props.onVnodeBeforeUpdate) && mn(Re, ae, Se, pe), sl(R, !0);
        const De = Vr(R), _e = R.subTree;
        R.subTree = De, b(
          _e,
          De,
          // parent may have changed if it's in a teleport
          c(_e.el),
          // anchor may have changed if it's in a fragment
          Oe(_e),
          R,
          se,
          re
        ), Se.el = De.el, fe === null && hm(R, De.el), Ae && Ft(Ae, se), (Re = Se.props && Se.props.onVnodeUpdated) && Ft(
          () => mn(Re, ae, Se, pe),
          se
        );
      } else {
        let Se;
        const { el: Me, props: Ae } = B, { bm: ae, m: pe, parent: fe, root: Re, type: De } = R, _e = Bl(B);
        sl(R, !1), ae && ni(ae), !_e && (Se = Ae && Ae.onVnodeBeforeMount) && mn(Se, fe, B), sl(R, !0);
        {
          Re.ce && // @ts-expect-error _def is private
          Re.ce._def.shadowRoot !== !1 && Re.ce._injectChildStyle(De);
          const Xe = R.subTree = Vr(R);
          b(
            null,
            Xe,
            ee,
            ce,
            R,
            se,
            re
          ), B.el = Xe.el;
        }
        if (pe && Ft(pe, se), !_e && (Se = Ae && Ae.onVnodeMounted)) {
          const Xe = B;
          Ft(
            () => mn(Se, fe, Xe),
            se
          );
        }
        (B.shapeFlag & 256 || fe && Bl(fe.vnode) && fe.vnode.shapeFlag & 256) && R.a && Ft(R.a, se), R.isMounted = !0, B = ee = ce = null;
      }
    };
    R.scope.on();
    const ye = R.effect = new ld(be);
    R.scope.off();
    const de = R.update = ye.run.bind(ye), Te = R.job = ye.runIfDirty.bind(ye);
    Te.i = R, Te.id = R.uid, ye.scheduler = () => qs(Te), sl(R, !0), de();
  }, U = (R, B, ee) => {
    B.component = R;
    const ce = R.vnode.props;
    R.vnode = B, R.next = null, Qv(R, B.props, ce, ee), lm(R, B.children, ee), On(), wr(R), In();
  }, I = (R, B, ee, ce, se, re, ke, be, ye = !1) => {
    const de = R && R.children, Te = R ? R.shapeFlag : 0, Se = B.children, { patchFlag: Me, shapeFlag: Ae } = B;
    if (Me > 0) {
      if (Me & 128) {
        E(
          de,
          Se,
          ee,
          ce,
          se,
          re,
          ke,
          be,
          ye
        );
        return;
      } else if (Me & 256) {
        P(
          de,
          Se,
          ee,
          ce,
          se,
          re,
          ke,
          be,
          ye
        );
        return;
      }
    }
    Ae & 8 ? (Te & 16 && Ye(de, se, re), Se !== de && r(ee, Se)) : Te & 16 ? Ae & 16 ? E(
      de,
      Se,
      ee,
      ce,
      se,
      re,
      ke,
      be,
      ye
    ) : Ye(de, se, re, !0) : (Te & 8 && r(ee, ""), Ae & 16 && q(
      Se,
      ee,
      ce,
      se,
      re,
      ke,
      be,
      ye
    ));
  }, P = (R, B, ee, ce, se, re, ke, be, ye) => {
    R = R || Nl, B = B || Nl;
    const de = R.length, Te = B.length, Se = Math.min(de, Te);
    let Me;
    for (Me = 0; Me < Se; Me++) {
      const Ae = B[Me] = ye ? Fn(B[Me]) : gn(B[Me]);
      b(
        R[Me],
        Ae,
        ee,
        null,
        se,
        re,
        ke,
        be,
        ye
      );
    }
    de > Te ? Ye(
      R,
      se,
      re,
      !0,
      !1,
      Se
    ) : q(
      B,
      ee,
      ce,
      se,
      re,
      ke,
      be,
      ye,
      Se
    );
  }, E = (R, B, ee, ce, se, re, ke, be, ye) => {
    let de = 0;
    const Te = B.length;
    let Se = R.length - 1, Me = Te - 1;
    for (; de <= Se && de <= Me; ) {
      const Ae = R[de], ae = B[de] = ye ? Fn(B[de]) : gn(B[de]);
      if (ql(Ae, ae))
        b(
          Ae,
          ae,
          ee,
          null,
          se,
          re,
          ke,
          be,
          ye
        );
      else
        break;
      de++;
    }
    for (; de <= Se && de <= Me; ) {
      const Ae = R[Se], ae = B[Me] = ye ? Fn(B[Me]) : gn(B[Me]);
      if (ql(Ae, ae))
        b(
          Ae,
          ae,
          ee,
          null,
          se,
          re,
          ke,
          be,
          ye
        );
      else
        break;
      Se--, Me--;
    }
    if (de > Se) {
      if (de <= Me) {
        const Ae = Me + 1, ae = Ae < Te ? B[Ae].el : ce;
        for (; de <= Me; )
          b(
            null,
            B[de] = ye ? Fn(B[de]) : gn(B[de]),
            ee,
            ae,
            se,
            re,
            ke,
            be,
            ye
          ), de++;
      }
    } else if (de > Me)
      for (; de <= Se; )
        le(R[de], se, re, !0), de++;
    else {
      const Ae = de, ae = de, pe = /* @__PURE__ */ new Map();
      for (de = ae; de <= Me; de++) {
        const He = B[de] = ye ? Fn(B[de]) : gn(B[de]);
        He.key != null && pe.set(He.key, de);
      }
      let fe, Re = 0;
      const De = Me - ae + 1;
      let _e = !1, Xe = 0;
      const ft = new Array(De);
      for (de = 0; de < De; de++) ft[de] = 0;
      for (de = Ae; de <= Se; de++) {
        const He = R[de];
        if (Re >= De) {
          le(He, se, re, !0);
          continue;
        }
        let vt;
        if (He.key != null)
          vt = pe.get(He.key);
        else
          for (fe = ae; fe <= Me; fe++)
            if (ft[fe - ae] === 0 && ql(He, B[fe])) {
              vt = fe;
              break;
            }
        vt === void 0 ? le(He, se, re, !0) : (ft[vt - ae] = de + 1, vt >= Xe ? Xe = vt : _e = !0, b(
          He,
          B[vt],
          ee,
          null,
          se,
          re,
          ke,
          be,
          ye
        ), Re++);
      }
      const $t = _e ? sm(ft) : Nl;
      for (fe = $t.length - 1, de = De - 1; de >= 0; de--) {
        const He = ae + de, vt = B[He], W = B[He + 1], te = He + 1 < Te ? (
          // #13559, fallback to el placeholder for unresolved async component
          W.el || W.placeholder
        ) : ce;
        ft[de] === 0 ? b(
          null,
          vt,
          ee,
          te,
          se,
          re,
          ke,
          be,
          ye
        ) : _e && (fe < 0 || de !== $t[fe] ? O(vt, ee, te, 2) : fe--);
      }
    }
  }, O = (R, B, ee, ce, se = null) => {
    const { el: re, type: ke, transition: be, children: ye, shapeFlag: de } = R;
    if (de & 6) {
      O(R.component.subTree, B, ee, ce);
      return;
    }
    if (de & 128) {
      R.suspense.move(B, ee, ce);
      return;
    }
    if (de & 64) {
      ke.move(R, B, ee, ue);
      return;
    }
    if (ke === J) {
      l(re, B, ee);
      for (let Se = 0; Se < ye.length; Se++)
        O(ye[Se], B, ee, ce);
      l(R.anchor, B, ee);
      return;
    }
    if (ke === ai) {
      x(R, B, ee);
      return;
    }
    if (ce !== 2 && de & 1 && be)
      if (ce === 0)
        be.beforeEnter(re), l(re, B, ee), Ft(() => be.enter(re), se);
      else {
        const { leave: Se, delayLeave: Me, afterLeave: Ae } = be, ae = () => {
          R.ctx.isUnmounted ? a(re) : l(re, B, ee);
        }, pe = () => {
          re._isLeaving && re[cl](
            !0
            /* cancelled */
          ), Se(re, () => {
            ae(), Ae && Ae();
          });
        };
        Me ? Me(re, ae, pe) : pe();
      }
    else
      l(re, B, ee);
  }, le = (R, B, ee, ce = !1, se = !1) => {
    const {
      type: re,
      props: ke,
      ref: be,
      children: ye,
      dynamicChildren: de,
      shapeFlag: Te,
      patchFlag: Se,
      dirs: Me,
      cacheIndex: Ae
    } = R;
    if (Se === -2 && (se = !1), be != null && (On(), ya(be, null, ee, R, !0), In()), Ae != null && (B.renderCache[Ae] = void 0), Te & 256) {
      B.ctx.deactivate(R);
      return;
    }
    const ae = Te & 1 && Me, pe = !Bl(R);
    let fe;
    if (pe && (fe = ke && ke.onVnodeBeforeUnmount) && mn(fe, B, R), Te & 6)
      xe(R.component, ee, ce);
    else {
      if (Te & 128) {
        R.suspense.unmount(ee, ce);
        return;
      }
      ae && ol(R, null, B, "beforeUnmount"), Te & 64 ? R.type.remove(
        R,
        B,
        ee,
        ue,
        ce
      ) : de && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !de.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (re !== J || Se > 0 && Se & 64) ? Ye(
        de,
        B,
        ee,
        !1,
        !0
      ) : (re === J && Se & 384 || !se && Te & 16) && Ye(ye, B, ee), ce && je(R);
    }
    (pe && (fe = ke && ke.onVnodeUnmounted) || ae) && Ft(() => {
      fe && mn(fe, B, R), ae && ol(R, null, B, "unmounted");
    }, ee);
  }, je = (R) => {
    const { type: B, el: ee, anchor: ce, transition: se } = R;
    if (B === J) {
      Le(ee, ce);
      return;
    }
    if (B === ai) {
      S(R);
      return;
    }
    const re = () => {
      a(ee), se && !se.persisted && se.afterLeave && se.afterLeave();
    };
    if (R.shapeFlag & 1 && se && !se.persisted) {
      const { leave: ke, delayLeave: be } = se, ye = () => ke(ee, re);
      be ? be(R.el, re, ye) : ye();
    } else
      re();
  }, Le = (R, B) => {
    let ee;
    for (; R !== B; )
      ee = v(R), a(R), R = ee;
    a(B);
  }, xe = (R, B, ee) => {
    const { bum: ce, scope: se, job: re, subTree: ke, um: be, m: ye, a: de } = R;
    Tr(ye), Tr(de), ce && ni(ce), se.stop(), re && (re.flags |= 8, le(ke, R, B, ee)), be && Ft(be, B), Ft(() => {
      R.isUnmounted = !0;
    }, B);
  }, Ye = (R, B, ee, ce = !1, se = !1, re = 0) => {
    for (let ke = re; ke < R.length; ke++)
      le(R[ke], B, ee, ce, se);
  }, Oe = (R) => {
    if (R.shapeFlag & 6)
      return Oe(R.component.subTree);
    if (R.shapeFlag & 128)
      return R.suspense.next();
    const B = v(R.anchor || R.el), ee = B && B[Id];
    return ee ? v(ee) : B;
  };
  let Pe = !1;
  const ge = (R, B, ee) => {
    R == null ? B._vnode && le(B._vnode, null, null, !0) : b(
      B._vnode || null,
      R,
      B,
      null,
      null,
      null,
      ee
    ), B._vnode = R, Pe || (Pe = !0, wr(), $d(), Pe = !1);
  }, ue = {
    p: b,
    um: le,
    m: O,
    r: je,
    mt: Y,
    mc: q,
    pc: I,
    pbc: H,
    n: Oe,
    o: e
  };
  return {
    render: ge,
    hydrate: void 0,
    createApp: Xv(ge)
  };
}
function xo({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function sl({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function om(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fs(e, t, n = !1) {
  const l = e.children, a = t.children;
  if (Ne(l) && Ne(a))
    for (let i = 0; i < l.length; i++) {
      const o = l[i];
      let s = a[i];
      s.shapeFlag & 1 && !s.dynamicChildren && ((s.patchFlag <= 0 || s.patchFlag === 32) && (s = a[i] = Fn(a[i]), s.el = o.el), !n && s.patchFlag !== -2 && Fs(o, s)), s.type === lo && // avoid cached text nodes retaining detached dom nodes
      s.patchFlag !== -1 && (s.el = o.el), s.type === cn && !s.el && (s.el = o.el);
    }
}
function sm(e) {
  const t = e.slice(), n = [0];
  let l, a, i, o, s;
  const u = e.length;
  for (l = 0; l < u; l++) {
    const d = e[l];
    if (d !== 0) {
      if (a = n[n.length - 1], e[a] < d) {
        t[l] = a, n.push(l);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        s = i + o >> 1, e[n[s]] < d ? i = s + 1 : o = s;
      d < e[n[i]] && (i > 0 && (t[l] = n[i - 1]), n[i] = l);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function Qd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Qd(t);
}
function Tr(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const rm = Symbol.for("v-scx"), um = () => jn(rm);
function An(e, t) {
  return Na(e, null, t);
}
function ec(e, t) {
  return Na(
    e,
    null,
    { flush: "post" }
  );
}
function tc(e, t) {
  return Na(
    e,
    null,
    { flush: "sync" }
  );
}
function $e(e, t, n) {
  return Na(e, t, n);
}
function Na(e, t, n = at) {
  const { immediate: l, deep: a, flush: i, once: o } = n, s = St({}, n), u = t && l || !t && i !== "post";
  let d;
  if (Aa) {
    if (i === "sync") {
      const m = um();
      d = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!u) {
      const m = () => {
      };
      return m.stop = yn, m.resume = yn, m.pause = yn, m;
    }
  }
  const r = Nt;
  s.call = (m, p, b) => dn(m, r, p, b);
  let c = !1;
  i === "post" ? s.scheduler = (m) => {
    Ft(m, r && r.suspense);
  } : i !== "sync" && (c = !0, s.scheduler = (m, p) => {
    p ? m() : qs(m);
  }), s.augmentJob = (m) => {
    t && (m.flags |= 4), c && (m.flags |= 2, r && (m.id = r.uid, m.i = r));
  };
  const v = Ov(e, t, s);
  return Aa && (d ? d.push(v) : u && v()), v;
}
function dm(e, t, n) {
  const l = this.proxy, a = yt(e) ? e.includes(".") ? nc(l, e) : () => l[e] : e.bind(l, l);
  let i;
  Ge(t) ? i = t : (i = t.handler, n = t);
  const o = La(this), s = Na(a, i.bind(l), n);
  return o(), s;
}
function nc(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let a = 0; a < n.length && l; a++)
      l = l[n[a]];
    return l;
  };
}
function bt(e, t, n = at) {
  const l = Ot(), a = Wt(t), i = Vn(t), o = lc(e, a), s = wd((u, d) => {
    let r, c = at, v;
    return tc(() => {
      const m = e[a];
      Ut(r, m) && (r = m, d());
    }), {
      get() {
        return u(), n.get ? n.get(r) : r;
      },
      set(m) {
        const p = n.set ? n.set(m) : m;
        if (!Ut(p, r) && !(c !== at && Ut(m, c)))
          return;
        const b = l.vnode.props;
        b && // check if parent has passed v-model
        (t in b || a in b || i in b) && (`onUpdate:${t}` in b || `onUpdate:${a}` in b || `onUpdate:${i}` in b) || (r = m, d()), l.emit(`update:${t}`, p), Ut(m, p) && Ut(m, c) && !Ut(p, v) && d(), c = m, v = p;
      }
    };
  });
  return s[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? o || at : s, done: !1 } : { done: !0 };
      }
    };
  }, s;
}
const lc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Wt(t)}Modifiers`] || e[`${Vn(t)}Modifiers`];
function cm(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || at;
  let a = n;
  const i = t.startsWith("update:"), o = i && lc(l, t.slice(7));
  o && (o.trim && (a = n.map((r) => yt(r) ? r.trim() : r)), o.number && (a = n.map(mi)));
  let s, u = l[s = ma(t)] || // also try camelCase event handler (#2249)
  l[s = ma(Wt(t))];
  !u && i && (u = l[s = ma(Vn(t))]), u && dn(
    u,
    e,
    6,
    a
  );
  const d = l[s + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[s])
      return;
    e.emitted[s] = !0, dn(
      d,
      e,
      6,
      a
    );
  }
}
const fm = /* @__PURE__ */ new WeakMap();
function ac(e, t, n = !1) {
  const l = n ? fm : t.emitsCache, a = l.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let o = {}, s = !1;
  if (!Ge(e)) {
    const u = (d) => {
      const r = ac(d, t, !0);
      r && (s = !0, St(o, r));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !s ? (ct(e) && l.set(e, null), null) : (Ne(i) ? i.forEach((u) => o[u] = null) : St(o, i), ct(e) && l.set(e, o), o);
}
function no(e, t) {
  return !e || !ji(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ot(e, t[0].toLowerCase() + t.slice(1)) || ot(e, Vn(t)) || ot(e, t));
}
function Vr(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: a,
    propsOptions: [i],
    slots: o,
    attrs: s,
    emit: u,
    render: d,
    renderCache: r,
    props: c,
    data: v,
    setupState: m,
    ctx: p,
    inheritAttrs: b
  } = e, w = bi(e);
  let k, $;
  try {
    if (n.shapeFlag & 4) {
      const S = a || l, L = S;
      k = gn(
        d.call(
          L,
          S,
          r,
          c,
          m,
          v,
          p
        )
      ), $ = s;
    } else {
      const S = t;
      k = gn(
        S.length > 1 ? S(
          c,
          { attrs: s, slots: o, emit: u }
        ) : S(
          c,
          null
        )
      ), $ = t.props ? s : vm(s);
    }
  } catch (S) {
    ka.length = 0, Yi(S, e, 1), k = N(cn);
  }
  let x = k;
  if ($ && b !== !1) {
    const S = Object.keys($), { shapeFlag: L } = x;
    S.length && L & 7 && (i && S.some(Es) && ($ = mm(
      $,
      i
    )), x = Xn(x, $, !1, !0));
  }
  return n.dirs && (x = Xn(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition && Ea(x, n.transition), k = x, bi(w), k;
}
const vm = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ji(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, mm = (e, t) => {
  const n = {};
  for (const l in e)
    (!Es(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function pm(e, t, n) {
  const { props: l, children: a, component: i } = e, { props: o, children: s, patchFlag: u } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return l ? Rr(l, o, d) : !!o;
    if (u & 8) {
      const r = t.dynamicProps;
      for (let c = 0; c < r.length; c++) {
        const v = r[c];
        if (o[v] !== l[v] && !no(d, v))
          return !0;
      }
    }
  } else
    return (a || s) && (!s || !s.$stable) ? !0 : l === o ? !1 : l ? o ? Rr(l, o, d) : !0 : !!o;
  return !1;
}
function Rr(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < l.length; a++) {
    const i = l[a];
    if (t[i] !== e[i] && !no(n, i))
      return !0;
  }
  return !1;
}
function hm({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const ic = (e) => e.__isSuspense;
function gm(e, t) {
  t && t.pendingBranch ? Ne(e) ? t.effects.push(...e) : t.effects.push(e) : Pv(e);
}
const J = Symbol.for("v-fgt"), lo = Symbol.for("v-txt"), cn = Symbol.for("v-cmt"), ai = Symbol.for("v-stc"), ka = [];
let zt = null;
function f(e = !1) {
  ka.push(zt = e ? null : []);
}
function ym() {
  ka.pop(), zt = ka[ka.length - 1] || null;
}
let zl = 1;
function Ci(e, t = !1) {
  zl += e, e < 0 && zt && t && (zt.hasOnce = !0);
}
function oc(e) {
  return e.dynamicChildren = zl > 0 ? zt || Nl : null, ym(), zl > 0 && zt && zt.push(e), e;
}
function y(e, t, n, l, a, i) {
  return oc(
    g(
      e,
      t,
      n,
      l,
      a,
      i,
      !0
    )
  );
}
function G(e, t, n, l, a) {
  return oc(
    N(
      e,
      t,
      n,
      l,
      a,
      !0
    )
  );
}
function Ia(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ql(e, t) {
  return e.type === t.type && e.key === t.key;
}
const sc = ({ key: e }) => e ?? null, ii = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? yt(e) || wt(e) || Ge(e) ? { i: Tt, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, l = 0, a = null, i = e === J ? 0 : 1, o = !1, s = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && sc(t),
    ref: t && ii(t),
    scopeId: Od,
    slotScopeIds: null,
    children: n,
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
    patchFlag: l,
    dynamicProps: a,
    dynamicChildren: null,
    appContext: null,
    ctx: Tt
  };
  return s ? (Bs(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= yt(n) ? 8 : 16), zl > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  zt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && zt.push(u), u;
}
const N = bm;
function bm(e, t = null, n = null, l = 0, a = null, i = !1) {
  if ((!e || e === Ld) && (e = cn), Ia(e)) {
    const s = Xn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Bs(s, n), zl > 0 && !i && zt && (s.shapeFlag & 6 ? zt[zt.indexOf(e)] = s : zt.push(s)), s.patchFlag = -2, s;
  }
  if (Om(e) && (e = e.__vccOpts), t) {
    t = ll(t);
    let { class: s, style: u } = t;
    s && !yt(s) && (t.class = it(s)), ct(u) && (Rs(u) && !Ne(u) && (u = St({}, u)), t.style = sn(u));
  }
  const o = yt(e) ? 1 : ic(e) ? 128 : Tv(e) ? 64 : ct(e) ? 4 : Ge(e) ? 2 : 0;
  return g(
    e,
    t,
    n,
    l,
    a,
    o,
    i,
    !0
  );
}
function ll(e) {
  return e ? Rs(e) || _d(e) ? St({}, e) : e : null;
}
function Xn(e, t, n = !1, l = !1) {
  const { props: a, ref: i, patchFlag: o, children: s, transition: u } = e, d = t ? ze(a || {}, t) : a, r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && sc(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? Ne(i) ? i.concat(ii(t)) : [i, ii(t)] : ii(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: s,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== J ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Xn(e.ssContent),
    ssFallback: e.ssFallback && Xn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && l && Ea(
    r,
    u.clone(r)
  ), r;
}
function Z(e = " ", t = 0) {
  return N(lo, null, e, t);
}
function rc(e, t) {
  const n = N(ai, null, e);
  return n.staticCount = t, n;
}
function M(e = "", t = !1) {
  return t ? (f(), G(cn, null, e)) : N(cn, null, e);
}
function gn(e) {
  return e == null || typeof e == "boolean" ? N(cn) : Ne(e) ? N(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ia(e) ? Fn(e) : N(lo, null, String(e));
}
function Fn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xn(e);
}
function Bs(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (Ne(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Bs(e, a()), a._c && (a._d = !0));
      return;
    } else {
      n = 32;
      const a = t._;
      !a && !_d(t) ? t._ctx = Tt : a === 3 && Tt && (Tt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ge(t) ? (t = { default: t, _ctx: Tt }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [Z(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ze(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const a in l)
      if (a === "class")
        t.class !== l.class && (t.class = it([t.class, l.class]));
      else if (a === "style")
        t.style = sn([t.style, l.style]);
      else if (ji(a)) {
        const i = t[a], o = l[a];
        o && i !== o && !(Ne(i) && i.includes(o)) && (t[a] = i ? [].concat(i, o) : o);
      } else a !== "" && (t[a] = l[a]);
  }
  return t;
}
function mn(e, t, n, l = null) {
  dn(e, t, 7, [
    n,
    l
  ]);
}
const km = Hd();
let wm = 0;
function Cm(e, t, n) {
  const l = e.type, a = (t ? t.appContext : e.appContext) || km, i = {
    uid: wm++,
    vnode: e,
    type: l,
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
    scope: new td(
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
    propsOptions: Jd(l, a),
    emitsOptions: ac(l, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: at,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: at,
    data: at,
    props: at,
    attrs: at,
    slots: at,
    refs: at,
    setupState: at,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = cm.bind(null, i), e.ce && e.ce(i), i;
}
let Nt = null;
const Ot = () => Nt || Tt;
let Si, ts;
{
  const e = Wi(), t = (n, l) => {
    let a;
    return (a = e[n]) || (a = e[n] = []), a.push(l), (i) => {
      a.length > 1 ? a.forEach((o) => o(i)) : a[0](i);
    };
  };
  Si = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Nt = n
  ), ts = t(
    "__VUE_SSR_SETTERS__",
    (n) => Aa = n
  );
}
const La = (e) => {
  const t = Nt;
  return Si(e), e.scope.on(), () => {
    e.scope.off(), Si(t);
  };
}, qr = () => {
  Nt && Nt.scope.off(), Si(null);
};
function uc(e) {
  return e.vnode.shapeFlag & 4;
}
let Aa = !1;
function Sm(e, t = !1, n = !1) {
  t && ts(t);
  const { props: l, children: a } = e.vnode, i = uc(e);
  Zv(e, l, i, t), nm(e, a, n || t);
  const o = i ? xm(e, t) : void 0;
  return t && ts(!1), o;
}
function xm(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, jv);
  const { setup: l } = n;
  if (l) {
    On();
    const a = e.setupContext = l.length > 1 ? cc(e) : null, i = La(e), o = Ma(
      l,
      e,
      0,
      [
        e.props,
        a
      ]
    ), s = Gu(o);
    if (In(), i(), (s || e.sp) && !Bl(e) && Vd(e), s) {
      if (o.then(qr, qr), t)
        return o.then((u) => {
          Mr(e, u);
        }).catch((u) => {
          Yi(u, e, 0);
        });
      e.asyncDep = o;
    } else
      Mr(e, o);
  } else
    dc(e);
}
function Mr(e, t, n) {
  Ge(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ct(t) && (e.setupState = kd(t)), dc(e);
}
function dc(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || yn);
  {
    const a = La(e);
    On();
    try {
      Wv(e);
    } finally {
      In(), a();
    }
  }
}
const $m = {
  get(e, t) {
    return Mt(e, "get", ""), e[t];
  }
};
function cc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, $m),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ao(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(kd(Go(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ba)
        return ba[n](e);
    },
    has(t, n) {
      return n in t || n in ba;
    }
  })) : e.proxy;
}
function Em(e, t = !0) {
  return Ge(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Om(e) {
  return Ge(e) && "__vccOpts" in e;
}
const F = (e, t) => $v(e, t, Aa);
function we(e, t, n) {
  try {
    Ci(-1);
    const l = arguments.length;
    return l === 2 ? ct(t) && !Ne(t) ? Ia(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && Ia(n) && (n = [n]), N(e, t, n));
  } finally {
    Ci(1);
  }
}
function Us(e, t, n, l) {
  const a = n[l];
  if (a && Im(a, e))
    return a;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = l, n[l] = i;
}
function Im(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (Ut(n[l], t[l]))
      return !1;
  return zl > 0 && zt && zt.push(e), !0;
}
const Am = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ns;
const Dr = typeof window < "u" && window.trustedTypes;
if (Dr)
  try {
    ns = /* @__PURE__ */ Dr.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const fc = ns ? (e) => ns.createHTML(e) : (e) => e, Pm = "http://www.w3.org/2000/svg", Tm = "http://www.w3.org/1998/Math/MathML", Cn = typeof document < "u" ? document : null, Nr = Cn && /* @__PURE__ */ Cn.createElement("template"), Vm = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const a = t === "svg" ? Cn.createElementNS(Pm, e) : t === "mathml" ? Cn.createElementNS(Tm, e) : n ? Cn.createElement(e, { is: n }) : Cn.createElement(e);
    return e === "select" && l && l.multiple != null && a.setAttribute("multiple", l.multiple), a;
  },
  createText: (e) => Cn.createTextNode(e),
  createComment: (e) => Cn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Cn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, l, a, i) {
    const o = n ? n.previousSibling : t.lastChild;
    if (a && (a === i || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), n), !(a === i || !(a = a.nextSibling)); )
        ;
    else {
      Nr.innerHTML = fc(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const s = Nr.content;
      if (l === "svg" || l === "mathml") {
        const u = s.firstChild;
        for (; u.firstChild; )
          s.appendChild(u.firstChild);
        s.removeChild(u);
      }
      t.insertBefore(s, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Mn = "transition", sa = "animation", Hl = Symbol("_vtc"), vc = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Rm = /* @__PURE__ */ St(
  {},
  qv,
  vc
), rl = (e, t = []) => {
  Ne(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Lr = (e) => e ? Ne(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function qm(e) {
  const t = {};
  for (const Q in e)
    Q in vc || (t[Q] = e[Q]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: l,
    duration: a,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: s = `${n}-enter-to`,
    appearFromClass: u = i,
    appearActiveClass: d = o,
    appearToClass: r = s,
    leaveFromClass: c = `${n}-leave-from`,
    leaveActiveClass: v = `${n}-leave-active`,
    leaveToClass: m = `${n}-leave-to`
  } = e, p = Mm(a), b = p && p[0], w = p && p[1], {
    onBeforeEnter: k,
    onEnter: $,
    onEnterCancelled: x,
    onLeave: S,
    onLeaveCancelled: L,
    onBeforeAppear: T = k,
    onAppear: D = $,
    onAppearCancelled: q = x
  } = t, V = (Q, oe, Y, _) => {
    Q._enterCancelled = _, Nn(Q, oe ? r : s), Nn(Q, oe ? d : o), Y && Y();
  }, H = (Q, oe) => {
    Q._isLeaving = !1, Nn(Q, c), Nn(Q, m), Nn(Q, v), oe && oe();
  }, ne = (Q) => (oe, Y) => {
    const _ = Q ? D : $, ie = () => V(oe, Q, Y);
    rl(_, [oe, ie]), Fr(() => {
      Nn(oe, Q ? u : i), pn(oe, Q ? r : s), Lr(_) || Br(oe, l, b, ie);
    });
  };
  return St(t, {
    onBeforeEnter(Q) {
      rl(k, [Q]), pn(Q, i), pn(Q, o);
    },
    onBeforeAppear(Q) {
      rl(T, [Q]), pn(Q, u), pn(Q, d);
    },
    onEnter: ne(!1),
    onAppear: ne(!0),
    onLeave(Q, oe) {
      Q._isLeaving = !0;
      const Y = () => H(Q, oe);
      pn(Q, c), Q._enterCancelled ? (pn(Q, v), ls(Q)) : (ls(Q), pn(Q, v)), Fr(() => {
        Q._isLeaving && (Nn(Q, c), pn(Q, m), Lr(S) || Br(Q, l, w, Y));
      }), rl(S, [Q, Y]);
    },
    onEnterCancelled(Q) {
      V(Q, !1, void 0, !0), rl(x, [Q]);
    },
    onAppearCancelled(Q) {
      V(Q, !0, void 0, !0), rl(q, [Q]);
    },
    onLeaveCancelled(Q) {
      H(Q), rl(L, [Q]);
    }
  });
}
function Mm(e) {
  if (e == null)
    return null;
  if (ct(e))
    return [$o(e.enter), $o(e.leave)];
  {
    const t = $o(e);
    return [t, t];
  }
}
function $o(e) {
  return zf(e);
}
function pn(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Hl] || (e[Hl] = /* @__PURE__ */ new Set())).add(t);
}
function Nn(e, t) {
  t.split(/\s+/).forEach((l) => l && e.classList.remove(l));
  const n = e[Hl];
  n && (n.delete(t), n.size || (e[Hl] = void 0));
}
function Fr(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Dm = 0;
function Br(e, t, n, l) {
  const a = e._endId = ++Dm, i = () => {
    a === e._endId && l();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: s, propCount: u } = mc(e, t);
  if (!o)
    return l();
  const d = o + "end";
  let r = 0;
  const c = () => {
    e.removeEventListener(d, v), i();
  }, v = (m) => {
    m.target === e && ++r >= u && c();
  };
  setTimeout(() => {
    r < u && c();
  }, s + 1), e.addEventListener(d, v);
}
function mc(e, t) {
  const n = window.getComputedStyle(e), l = (p) => (n[p] || "").split(", "), a = l(`${Mn}Delay`), i = l(`${Mn}Duration`), o = Ur(a, i), s = l(`${sa}Delay`), u = l(`${sa}Duration`), d = Ur(s, u);
  let r = null, c = 0, v = 0;
  t === Mn ? o > 0 && (r = Mn, c = o, v = i.length) : t === sa ? d > 0 && (r = sa, c = d, v = u.length) : (c = Math.max(o, d), r = c > 0 ? o > d ? Mn : sa : null, v = r ? r === Mn ? i.length : u.length : 0);
  const m = r === Mn && /\b(?:transform|all)(?:,|$)/.test(
    l(`${Mn}Property`).toString()
  );
  return {
    type: r,
    timeout: c,
    propCount: v,
    hasTransform: m
  };
}
function Ur(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, l) => jr(n) + jr(e[l])));
}
function jr(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ls(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Nm(e, t, n) {
  const l = e[Hl];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const xi = Symbol("_vod"), pc = Symbol("_vsh"), Dt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[xi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ra(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), ra(e, !0), l.enter(e)) : l.leave(e, () => {
      ra(e, !1);
    }) : ra(e, t));
  },
  beforeUnmount(e, { value: t }) {
    ra(e, t);
  }
};
function ra(e, t) {
  e.style.display = t ? e[xi] : "none", e[pc] = !t;
}
const Lm = Symbol(""), Fm = /(?:^|;)\s*display\s*:/;
function Bm(e, t, n) {
  const l = e.style, a = yt(n);
  let i = !1;
  if (n && !a) {
    if (t)
      if (yt(t))
        for (const o of t.split(";")) {
          const s = o.slice(0, o.indexOf(":")).trim();
          n[s] == null && oi(l, s, "");
        }
      else
        for (const o in t)
          n[o] == null && oi(l, o, "");
    for (const o in n)
      o === "display" && (i = !0), oi(l, o, n[o]);
  } else if (a) {
    if (t !== n) {
      const o = l[Lm];
      o && (n += ";" + o), l.cssText = n, i = Fm.test(n);
    }
  } else t && e.removeAttribute("style");
  xi in e && (e[xi] = i ? l.display : "", e[pc] && (l.display = "none"));
}
const zr = /\s*!important$/;
function oi(e, t, n) {
  if (Ne(n))
    n.forEach((l) => oi(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = Um(e, t);
    zr.test(n) ? e.setProperty(
      Vn(l),
      n.replace(zr, ""),
      "important"
    ) : e[l] = n;
  }
}
const Hr = ["Webkit", "Moz", "ms"], Eo = {};
function Um(e, t) {
  const n = Eo[t];
  if (n)
    return n;
  let l = Wt(t);
  if (l !== "filter" && l in e)
    return Eo[t] = l;
  l = Hi(l);
  for (let a = 0; a < Hr.length; a++) {
    const i = Hr[a] + l;
    if (i in e)
      return Eo[t] = i;
  }
  return t;
}
const Wr = "http://www.w3.org/1999/xlink";
function Kr(e, t, n, l, a, i = Jf(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Wr, t.slice(6, t.length)) : e.setAttributeNS(Wr, t, n) : n == null || i && !Zu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : un(n) ? String(n) : n
  );
}
function _r(e, t, n, l, a) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? fc(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const s = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (s !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const s = typeof e[t];
    s === "boolean" ? n = Zu(n) : n == null && s === "string" ? (n = "", o = !0) : s === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(a || t);
}
function $n(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function jm(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Gr = Symbol("_vei");
function zm(e, t, n, l, a = null) {
  const i = e[Gr] || (e[Gr] = {}), o = i[t];
  if (l && o)
    o.value = l;
  else {
    const [s, u] = Hm(t);
    if (l) {
      const d = i[t] = _m(
        l,
        a
      );
      $n(e, s, d, u);
    } else o && (jm(e, s, o, u), i[t] = void 0);
  }
}
const Jr = /(?:Once|Passive|Capture)$/;
function Hm(e) {
  let t;
  if (Jr.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Jr); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Vn(e.slice(2)), t];
}
let Oo = 0;
const Wm = /* @__PURE__ */ Promise.resolve(), Km = () => Oo || (Wm.then(() => Oo = 0), Oo = Date.now());
function _m(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    dn(
      Gm(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Km(), n;
}
function Gm(e, t) {
  if (Ne(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (a) => !a._stopped && l && l(a)
    );
  } else
    return t;
}
const Yr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Jm = (e, t, n, l, a, i) => {
  const o = a === "svg";
  t === "class" ? Nm(e, l, o) : t === "style" ? Bm(e, n, l) : ji(t) ? Es(t) || zm(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ym(e, t, l, o)) ? (_r(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Kr(e, t, l, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !yt(l)) ? _r(e, Wt(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Kr(e, t, l, o));
};
function Ym(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Yr(t) && Ge(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Yr(t) && yt(n) ? !1 : t in e;
}
const hc = /* @__PURE__ */ new WeakMap(), gc = /* @__PURE__ */ new WeakMap(), $i = Symbol("_moveCb"), Xr = Symbol("_enterCb"), Xm = (e) => (delete e.props.mode, e), Zm = /* @__PURE__ */ Xm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ St({}, Rm, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Ot(), l = Rv();
    let a, i;
    return Yn(() => {
      if (!a.length)
        return;
      const o = e.moveClass || `${e.name || "v"}-move`;
      if (!lp(
        a[0].el,
        n.vnode.el,
        o
      )) {
        a = [];
        return;
      }
      a.forEach(ep), a.forEach(tp);
      const s = a.filter(np);
      ls(n.vnode.el), s.forEach((u) => {
        const d = u.el, r = d.style;
        pn(d, o), r.transform = r.webkitTransform = r.transitionDuration = "";
        const c = d[$i] = (v) => {
          v && v.target !== d || (!v || v.propertyName.endsWith("transform")) && (d.removeEventListener("transitionend", c), d[$i] = null, Nn(d, o));
        };
        d.addEventListener("transitionend", c);
      }), a = [];
    }), () => {
      const o = Ze(e), s = qm(o);
      let u = o.tag || J;
      if (a = [], i)
        for (let d = 0; d < i.length; d++) {
          const r = i[d];
          r.el && r.el instanceof Element && (a.push(r), Ea(
            r,
            Yo(
              r,
              s,
              l,
              n
            )
          ), hc.set(
            r,
            r.el.getBoundingClientRect()
          ));
        }
      i = t.default ? Td(t.default()) : [];
      for (let d = 0; d < i.length; d++) {
        const r = i[d];
        r.key != null && Ea(
          r,
          Yo(r, s, l, n)
        );
      }
      return N(u, null, i);
    };
  }
}), Qm = Zm;
function ep(e) {
  const t = e.el;
  t[$i] && t[$i](), t[Xr] && t[Xr]();
}
function tp(e) {
  gc.set(e, e.el.getBoundingClientRect());
}
function np(e) {
  const t = hc.get(e), n = gc.get(e), l = t.left - n.left, a = t.top - n.top;
  if (l || a) {
    const i = e.el.style;
    return i.transform = i.webkitTransform = `translate(${l}px,${a}px)`, i.transitionDuration = "0s", e;
  }
}
function lp(e, t, n) {
  const l = e.cloneNode(), a = e[Hl];
  a && a.forEach((s) => {
    s.split(/\s+/).forEach((u) => u && l.classList.remove(u));
  }), n.split(/\s+/).forEach((s) => s && l.classList.add(s)), l.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(l);
  const { hasTransform: o } = mc(l);
  return i.removeChild(l), o;
}
const Zn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ne(t) ? (n) => ni(t, n) : t;
};
function ap(e) {
  e.target.composing = !0;
}
function Zr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const nn = Symbol("_assign"), tt = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, a) {
    e[nn] = Zn(a);
    const i = l || a.props && a.props.type === "number";
    $n(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let s = e.value;
      n && (s = s.trim()), i && (s = mi(s)), e[nn](s);
    }), n && $n(e, "change", () => {
      e.value = e.value.trim();
    }), t || ($n(e, "compositionstart", ap), $n(e, "compositionend", Zr), $n(e, "change", Zr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: a, number: i } }, o) {
    if (e[nn] = Zn(o), e.composing) return;
    const s = (i || e.type === "number") && !/^0\d/.test(e.value) ? mi(e.value) : e.value, u = t ?? "";
    s !== u && (document.activeElement === e && e.type !== "range" && (l && t === n || a && e.value.trim() === u) || (e.value = u));
  }
}, Ei = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[nn] = Zn(n), $n(e, "change", () => {
      const l = e._modelValue, a = Wl(e), i = e.checked, o = e[nn];
      if (Ne(l)) {
        const s = As(l, a), u = s !== -1;
        if (i && !u)
          o(l.concat(a));
        else if (!i && u) {
          const d = [...l];
          d.splice(s, 1), o(d);
        }
      } else if (Xl(l)) {
        const s = new Set(l);
        i ? s.add(a) : s.delete(a), o(s);
      } else
        o(bc(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Qr,
  beforeUpdate(e, t, n) {
    e[nn] = Zn(n), Qr(e, t, n);
  }
};
function Qr(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let a;
  if (Ne(t))
    a = As(t, l.props.value) > -1;
  else if (Xl(t))
    a = t.has(l.props.value);
  else {
    if (t === n) return;
    a = gl(t, bc(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const yc = {
  created(e, { value: t }, n) {
    e.checked = gl(t, n.props.value), e[nn] = Zn(n), $n(e, "change", () => {
      e[nn](Wl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[nn] = Zn(l), t !== n && (e.checked = gl(t, l.props.value));
  }
}, ht = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const a = Xl(t);
    $n(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? mi(Wl(o)) : Wl(o)
      );
      e[nn](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, rt(() => {
        e._assigning = !1;
      });
    }), e[nn] = Zn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    eu(e, t);
  },
  beforeUpdate(e, t, n) {
    e[nn] = Zn(n);
  },
  updated(e, { value: t }) {
    e._assigning || eu(e, t);
  }
};
function eu(e, t) {
  const n = e.multiple, l = Ne(t);
  if (!(n && !l && !Xl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const o = e.options[a], s = Wl(o);
      if (n)
        if (l) {
          const u = typeof s;
          u === "string" || u === "number" ? o.selected = t.some((d) => String(d) === String(s)) : o.selected = As(t, s) > -1;
        } else
          o.selected = t.has(s);
      else if (gl(Wl(o), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Wl(e) {
  return "_value" in e ? e._value : e.value;
}
function bc(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const js = {
  created(e, t, n) {
    Wa(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Wa(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    Wa(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    Wa(e, t, n, l, "updated");
  }
};
function ip(e, t) {
  switch (e) {
    case "SELECT":
      return ht;
    case "TEXTAREA":
      return tt;
    default:
      switch (t) {
        case "checkbox":
          return Ei;
        case "radio":
          return yc;
        default:
          return tt;
      }
  }
}
function Wa(e, t, n, l, a) {
  const o = ip(
    e.tagName,
    n.props && n.props.type
  )[a];
  o && o(e, t, n, l);
}
const op = ["ctrl", "shift", "alt", "meta"], sp = {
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
  exact: (e, t) => op.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ue = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((a, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const s = sp[t[o]];
      if (s && s(a, t)) return;
    }
    return e(a, ...i);
  }));
}, rp = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, xt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((a) => {
    if (!("key" in a))
      return;
    const i = Vn(a.key);
    if (t.some(
      (o) => o === i || rp[o] === i
    ))
      return e(a);
  }));
}, up = /* @__PURE__ */ St({ patchProp: Jm }, Vm);
let tu;
function dp() {
  return tu || (tu = am(up));
}
const pl = ((...e) => {
  const t = dp().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const a = fp(l);
    if (!a) return;
    const i = t._component;
    !Ge(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const o = n(a, !1, cp(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), o;
  }, t;
});
function cp(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function fp(e) {
  return yt(e) ? document.querySelector(e) : e;
}
function as(e) {
  return typeof e == "string" ? `'${e}'` : new mp().serialize(e);
}
const vp = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Ka = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[vp.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Io(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let a = 0; a < n; a++) {
    const i = e.charCodeAt(a), o = t.charCodeAt(a);
    if (i === o) continue;
    const s = i < 128 && Ka[i] ? Ka[i] : i + 128, u = o < 128 && Ka[o] ? Ka[o] : o + 128;
    if (s !== u) return s < u ? -1 : 1;
    l === 0 && (l = i > o ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const mp = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      hr(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, a) {
      const i = typeof l, o = typeof a;
      return i === "string" && o === "string" ? Io(l, a) : i === "number" && o === "number" ? l - a : Io(this.serialize(l, !0), this.serialize(a, !0));
    }
    serialize(l, a) {
      if (l === null) return "null";
      switch (typeof l) {
        case "string":
          return a ? l : `'${l}'`;
        case "bigint":
          return `${l}n`;
        case "object":
          return this.$object(l);
        case "function":
          return this.$function(l);
      }
      return String(l);
    }
    serializeObject(l) {
      const a = Object.prototype.toString.call(l);
      if (a !== "[object Object]") return this.serializeBuiltInType(a.length < 10 ? `unknown:${a}` : a.slice(8, -1), l);
      const i = l.constructor, o = i === Object || i === void 0 ? "" : i.name;
      if (o !== "" && globalThis[o] === i) return this.serializeBuiltInType(o, l);
      if ("toJSON" in l && typeof l.toJSON == "function") {
        const d = l.toJSON();
        return o + (d !== null && typeof d == "object" ? this.$object(d) : `(${this.serialize(d)})`);
      }
      const s = Object.keys(l).sort(Io);
      let u = `${o}{`;
      for (let d = 0; d < s.length; d++) {
        const r = s[d];
        u += `${r}:${this.serialize(l[r])}`, d < s.length - 1 && (u += ",");
      }
      return u + "}";
    }
    serializeBuiltInType(l, a) {
      const i = this["$" + l];
      if (i) return i.call(this, a);
      if (typeof a.entries == "function") return this.serializeObjectEntries(l, a.entries());
      throw new Error(`Cannot serialize ${l}`);
    }
    serializeObjectEntries(l, a) {
      const i = Array.from(a).sort((s, u) => this.compare(s[0], u[0]));
      let o = `${l}{`;
      for (let s = 0; s < i.length; s++) {
        const [u, d] = i[s];
        o += `${this.serialize(u, !0)}:${this.serialize(d)}`, s < i.length - 1 && (o += ",");
      }
      return o + "}";
    }
    $object(l) {
      let a = ia(this, t).get(l);
      return a === void 0 && (ia(this, t).set(l, `#${ia(this, t).size}`), a = this.serializeObject(l), ia(this, t).set(l, a)), a;
    }
    $function(l) {
      const a = Function.prototype.toString.call(l);
      return a.slice(-15) === "[native code] }" ? `${l.name || ""}()[native]` : `${l.name}(${l.length})${a.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(l) {
      let a = "[";
      for (let i = 0; i < l.length; i++)
        a += this.serialize(l[i]), i < l.length - 1 && (a += ",");
      return a + "]";
    }
    $Date(l) {
      try {
        return `Date(${l.toISOString()})`;
      } catch {
        return "Date(null)";
      }
    }
    $ArrayBuffer(l) {
      return `ArrayBuffer[${new Uint8Array(l).join(",")}]`;
    }
    $Set(l) {
      return `Set${this.$Array(Array.from(l).sort((a, i) => this.compare(a, i)))}`;
    }
    $Map(l) {
      return this.serializeObjectEntries("Map", l.entries());
    }
  }
  t = new WeakMap();
  for (const n of [
    "Error",
    "RegExp",
    "URL"
  ]) e.prototype["$" + n] = function(l) {
    return `${n}(${l})`;
  };
  for (const n of [
    "Int8Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Int16Array",
    "Uint16Array",
    "Int32Array",
    "Uint32Array",
    "Float32Array",
    "Float64Array"
  ]) e.prototype["$" + n] = function(l) {
    return `${n}[${l.join(",")}]`;
  };
  for (const n of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + n] = function(l) {
    return `${n}[${l.join("n,")}${l.length > 0 ? "n" : ""}]`;
  };
  return e;
})();
function zn(e, t) {
  return e === t || as(e) === as(t);
}
function pp(e, t, n) {
  const l = e.findIndex((s) => zn(s, t)), a = e.findIndex((s) => zn(s, n));
  if (l === -1 || a === -1) return [];
  const [i, o] = [l, a].sort((s, u) => s - u);
  return e.slice(i, o + 1);
}
function Ao(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const hp = "2.13.1";
function gp(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function yp(e, t) {
  return [(a) => {
    const i = jn(t, a);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (a) => (to(t, a), a)];
}
function bp(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${gp(t, n)}`);
  return yp(t, l);
}
function Vt(e, t) {
  return bp(hp, e, t);
}
function zs(e) {
  return typeof e == "string" && !e.includes("-");
}
function al(e, t, n) {
  return !n && t !== "template" && zs(t) ? e || void 0 : e;
}
const kp = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function kc(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && zs(e) && e !== "template" && !kp.includes(e) ? "true" : void 0;
}
function Ct() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Hs(e, t, n) {
  const l = n.originalEvent.target, a = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && l.addEventListener(e, t, { once: !0 }), l.dispatchEvent(a);
}
function wa(e) {
  return e == null;
}
function Bn(e, t) {
  return wa(e) ? !1 : Array.isArray(e) ? e.some((n) => zn(n, t)) : zn(e, t);
}
function io(e, t) {
  return Zl() ? (qa(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function si() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const o = () => t(i);
      return io(o), { off: o };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((o) => o(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function wp(e) {
  let t = !1, n;
  const l = nd(!0);
  return ((...a) => (t || (n = l.run(() => e(...a)), t = !0), n));
}
const _t = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Cp = (e) => typeof e < "u", Sp = (e) => e != null, xp = Object.prototype.toString, $p = (e) => xp.call(e) === "[object Object]", nu = /* @__PURE__ */ Ep();
function Ep() {
  var e, t, n;
  return _t && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function ri(e) {
  return Array.isArray(e) ? e : [e];
}
function Op(e) {
  return Ot();
}
// @__NO_SIDE_EFFECTS__
function Ip(e) {
  if (!_t) return e;
  let t = 0, n, l;
  const a = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...i) => (t += 1, l || (l = nd(!0), n = l.run(() => e(...i))), io(a), n));
}
function wc(e, t = 1e4) {
  return wd((n, l) => {
    let a = kt(e), i;
    const o = () => setTimeout(() => {
      a = kt(e), l();
    }, kt(t));
    return io(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), a;
      },
      set(s) {
        a = s, l(), clearTimeout(i), i = o();
      }
    };
  });
}
function Ap(e, t) {
  Op() && Kt(e, t);
}
function Pp(e, t, n) {
  return $e(e, t, {
    ...n,
    immediate: !0
  });
}
const oo = _t ? window : void 0;
function Sl(e) {
  var t;
  const n = kt(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function Pa(...e) {
  const t = (l, a, i, o) => (l.addEventListener(a, i, o), () => l.removeEventListener(a, i, o)), n = F(() => {
    const l = ri(kt(e[0])).filter((a) => a != null);
    return l.every((a) => typeof a != "string") ? l : void 0;
  });
  return Pp(() => {
    var l, a;
    return [
      (l = (a = n.value) === null || a === void 0 ? void 0 : a.map((i) => Sl(i))) !== null && l !== void 0 ? l : [oo].filter((i) => i != null),
      ri(kt(n.value ? e[1] : e[0])),
      ri(C(n.value ? e[2] : e[1])),
      kt(n.value ? e[3] : e[2])
    ];
  }, ([l, a, i, o], s, u) => {
    if (!(l != null && l.length) || !(a != null && a.length) || !(i != null && i.length)) return;
    const d = $p(o) ? { ...o } : o, r = l.flatMap((c) => a.flatMap((v) => i.map((m) => t(c, v, m, d))));
    u(() => {
      r.forEach((c) => c());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Cc() {
  const e = Pt(!1), t = Ot();
  return t && Qe(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Tp(e) {
  const t = /* @__PURE__ */ Cc();
  return F(() => (t.value, !!e()));
}
function Vp(e, t, n = {}) {
  const { window: l = oo, ...a } = n;
  let i;
  const o = /* @__PURE__ */ Tp(() => l && "MutationObserver" in l), s = () => {
    i && (i.disconnect(), i = void 0);
  }, u = $e(F(() => {
    const c = ri(kt(e)).map(Sl).filter(Sp);
    return new Set(c);
  }), (c) => {
    s(), o.value && c.size && (i = new MutationObserver(t), c.forEach((v) => i.observe(v, a)));
  }, {
    immediate: !0,
    flush: "post"
  }), d = () => i == null ? void 0 : i.takeRecords(), r = () => {
    u(), s();
  };
  return io(r), {
    isSupported: o,
    stop: r,
    takeRecords: d
  };
}
function Rp(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function qp(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: a = oo, eventName: i = "keydown", passive: o = !1, dedupe: s = !1 } = l, u = Rp(t);
  return Pa(a, i, (r) => {
    r.repeat && kt(s) || u(r) && n(r);
  }, o);
}
function Mp(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function Qn(e, t, n, l = {}) {
  var a, i;
  const { clone: o = !1, passive: s = !1, eventName: u, deep: d = !1, defaultValue: r, shouldEmit: c } = l, v = Ot(), m = n || (v == null ? void 0 : v.emit) || (v == null || (a = v.$emit) === null || a === void 0 ? void 0 : a.bind(v)) || (v == null || (i = v.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(v == null ? void 0 : v.proxy));
  let p = u;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const b = ($) => o ? typeof o == "function" ? o($) : Mp($) : $, w = () => Cp(e[t]) ? b(e[t]) : r, k = ($) => {
    c ? c($) && m(p, $) : m(p, $);
  };
  if (s) {
    const $ = A(w());
    let x = !1;
    return $e(() => e[t], (S) => {
      x || (x = !0, $.value = b(S), rt(() => x = !1));
    }), $e($, (S) => {
      !x && (S !== e[t] || d) && k(S);
    }, { deep: d }), $;
  } else return F({
    get() {
      return w();
    },
    set($) {
      k($);
    }
  });
}
function Ws(e) {
  return e ? e.flatMap((t) => t.type === J ? Ws(t.children) : [t]) : [];
}
const Dp = /* @__PURE__ */ Object.freeze({
  calendarLabel: "Event Date",
  calendarPrev: "Previous page",
  calendarNext: "Next page",
  carouselRoleDescription: "carousel",
  carouselSlideRoleDescription: "slide",
  carouselSlideLabel: "{index} of {total}",
  carouselPrev: "Previous slide",
  carouselNext: "Next slide",
  carouselIndicatorGroup: "Choose slide to display",
  carouselIndicator: "Go to slide {index}",
  carouselIndicatorTab: "Slide {index}",
  carouselStopRotation: "Stop slide rotation",
  carouselStartRotation: "Start slide rotation",
  colorAreaRoleDescription: "Color picker",
  colorAreaThumbRoleDescription: "Color thumb",
  colorChannelRed: "Red",
  colorChannelGreen: "Green",
  colorChannelBlue: "Blue",
  colorChannelHue: "Hue",
  colorChannelSaturation: "Saturation",
  colorChannelLightness: "Lightness",
  colorChannelBrightness: "Brightness",
  colorChannelAlpha: "Alpha",
  colorSwatchRoleDescription: "color swatch",
  colorSwatchTransparent: "transparent",
  comboboxTrigger: "Show popup",
  dateFieldDay: "day,",
  dateFieldMonth: "month, ",
  dateFieldYear: "year, ",
  dateFieldHour: "hour, ",
  dateFieldMinute: "minute, ",
  dateFieldSecond: "second, ",
  dateFieldDayPeriod: "AM/PM",
  dateFieldTimeZoneName: "timezone, ",
  dateFieldEra: "era",
  dateFieldEmpty: "Empty",
  editableInput: "editable input",
  editableEdit: "edit",
  editableSubmit: "submit",
  editableCancel: "cancel",
  monthPickerLabel: "Month Picker",
  monthPickerPrev: "Previous year",
  monthPickerNext: "Next year",
  numberFieldRoleDescription: "Number field",
  numberFieldIncrement: "Increase",
  numberFieldDecrement: "Decrease",
  paginationLabel: "pagination",
  paginationFirst: "First Page",
  paginationPrev: "Previous Page",
  paginationNext: "Next Page",
  paginationLast: "Last Page",
  paginationPage: "Page {page}",
  pinInputLabel: "pin input",
  pinInputLabelIndexed: "pin input {index} of {total}",
  sliderMinimum: "Minimum",
  sliderMaximum: "Maximum",
  sliderValue: "Value {index} of {total}",
  sliderAreaRoleDescription: "2D slider",
  stepperLabel: "progress",
  stepperAnnouncement: "Step {step} of {total}",
  tagGroupRemove: "Remove",
  toastLabel: "Notification",
  toastViewportLabel: "Notifications ({hotkey})",
  yearPickerLabel: "Year Picker",
  yearPickerPrev: "Previous page",
  yearPickerNext: "Next page"
}), Np = /\{(\w+)\}/g;
function Lp(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Np, (l, a) => a in n ? String(n[a]) : l);
}
const Fp = (e, ...t) => Lp(e, Dp[e], t[0]), [ea, MA] = /* @__PURE__ */ Vt("ConfigProvider"), Oi = /* @__PURE__ */ new WeakMap();
function Sc(e, t) {
  let n = Oi.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Oi.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function xc(e, t) {
  const n = Oi.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Oi.delete(e), e.body.style.pointerEvents = n.original);
}
const lu = Symbol("useBodyScrollLock"), Bp = /* @__PURE__ */ Ip(() => {
  const e = A(/* @__PURE__ */ new Map()), t = A();
  let n, l, a = 0;
  const i = F(() => {
    for (const r of e.value.values()) if (r) return !0;
    return !1;
  }), o = ea({ scrollBody: A(!0) });
  let s = null;
  const u = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), xc(document, lu), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: r } = document.documentElement;
      r.removeProperty("overflow");
      for (const { property: c, value: v, priority: m } of l) r.setProperty(c, v, m);
      l = void 0;
    }
    nu && (s == null || s()), t.value = void 0;
  }, d = (r) => {
    if (document.body.style.overflow = "hidden", r && l === void 0) {
      const { style: c } = document.documentElement;
      l = Up(c), c.overflow = "hidden";
    }
  };
  return $e(i, (r, c) => {
    var b;
    if (!_t) return;
    if (a++, !r) {
      c && u();
      return;
    }
    const v = a;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const m = window.innerWidth - document.documentElement.clientWidth, p = au(document.documentElement) || au(document.body);
    if (m > 0) {
      const { style: w } = document.body;
      n ?? (n = {
        paddingRight: w.paddingRight,
        marginRight: w.marginRight
      });
      const k = (b = o.scrollBody) == null ? void 0 : b.value;
      if (k) {
        const $ = typeof k == "object" ? k : {}, { padding: x = $.margin !== !0, margin: S = !1 } = $, L = getComputedStyle(document.body), T = (V, H) => V === !0 ? `${(Number.parseFloat(H) || 0) + m}px` : typeof V == "number" ? `${V}px` : String(V), D = x === !1 ? void 0 : T(x, L.paddingRight), q = S === !1 ? void 0 : T(S, L.marginRight);
        D !== void 0 && (w.paddingRight = D), q !== void 0 && (w.marginRight = q);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${m}px`), d(p);
    }
    if (nu) {
      let w;
      const k = Pa(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (x) => {
        const S = x.touches[0];
        w = x.type === "touchstart" && x.touches.length === 1 ? {
          identifier: S.identifier,
          x: S.clientX,
          y: S.clientY
        } : void 0;
      }, { passive: !0 }), $ = Pa(document, "touchmove", (x) => {
        const S = x.touches[0];
        w && x.touches.length === 1 && S.identifier === w.identifier && Math.hypot(S.clientX - w.x, S.clientY - w.y) <= 0.01 || (w = void 0, zp(x));
      }, { passive: !1 });
      s = () => {
        k(), $();
      };
    }
    rt(() => {
      !i.value || v !== a || (Sc(document, lu), d(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Ks(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Bp();
  n.value.set(t, e ?? !1);
  const l = F({
    get: () => n.value.get(t) ?? !1,
    set: (a) => n.value.set(t, a)
  });
  return Ap(() => {
    n.value.delete(t);
  }), l;
}
function Up(e) {
  const t = (l) => ({
    property: l,
    value: e.getPropertyValue(l),
    priority: e.getPropertyPriority(l)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: l }) => l);
  return n.length ? n : [t("overflow")].filter(({ value: l }) => l);
}
const jp = /\bsize\b/;
function au(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || jp.test(n ?? "") || !!l && l !== "visible";
}
function $c(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : $c(n);
  }
}
function zp(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && $c(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Hp = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Wp = /android/i;
function Kp() {
  return typeof navigator < "u" && Wp.test(navigator.userAgent);
}
function Ec(e) {
  const t = A(!1), n = A(!0), l = A(!1), a = F(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function o(u) {
    u.data && (Hp.test(u.data) ? (n.value = !0, l.value = !0) : Kp() && !l.value && (n.value = !1));
  }
  function s(u) {
    rt(() => {
      t.value = !1, e == null || e(u);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: a,
    handleCompositionStart: i,
    handleCompositionUpdate: o,
    handleCompositionEnd: s
  };
}
function _s(e) {
  const t = ea({ dir: A("ltr") });
  return F(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function so(e) {
  const t = Ot(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((a) => {
    l[ma(Wt(a))] = (...i) => e(a, ...i);
  }), l;
}
const iu = /^[\x20-\x7E]*$/, is = new RegExp("\\p{M}", "gu"), _p = /[\p{P}\s]/u, Gp = new RegExp("\\p{Decimal_Number}{2}", "u");
function ou(e, t) {
  if (t != null && t.ignorePunctuation && _p.test(e) || t != null && t.numeric && Gp.test(e)) return !0;
  if (iu.test(e)) return !1;
  const n = e.normalize("NFD").replace(is, "");
  return n.length !== e.length || !iu.test(n);
}
function Jp(e) {
  const t = F(() => C(e)), n = F(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), l = F(() => {
    var s;
    const i = n.value.compare;
    if (((s = t.value) == null ? void 0 : s.usage) !== "sort") return i;
    const o = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (u, d) => {
      const r = i(u, d);
      return r === 0 ? 0 : o(u, d) || r;
    };
  });
  function a(i, o, s) {
    if (o.length === 0) return !0;
    i = i.normalize("NFC"), o = o.normalize("NFC");
    const u = n.value.compare;
    if (i[s](o)) return !0;
    if (!i.length) return !1;
    const d = Math.min(i.length, o.length), r = i.length - d, c = s === "endsWith" ? r : 0, v = s === "startsWith" ? 0 : r;
    for (let $ = c; $ <= v; $++) if (u(i.slice($, $ + d), o) === 0) return !0;
    const m = t.value;
    if (!ou(i, m) && !ou(o, m)) return !1;
    const p = [0];
    for (const $ of i) p.push(p.at(-1) + $.length);
    const b = l.value, w = s === "startsWith" ? 1 : p.length - 1, k = s !== "startsWith" && i.search(is) < 0 && o.search(is) < 0;
    for (let $ = 0; $ < w; $++) {
      const x = p[$], S = i.slice(x, p[$ + 1]);
      if (k && $ + 1 < w && u(S, "") === 0) {
        if (s === "includes" && u(S, o) === 0) return !0;
        continue;
      }
      const L = b(i.slice(x), o);
      if (L === 0) return !0;
      if (s === "endsWith" || $ + 2 === p.length) continue;
      const T = b(S, o);
      if (T === 0) return !0;
      if (T > 0 || L < 0) continue;
      let D = $ + 2, q = p.length - 2;
      for (; D <= q; ) {
        const V = Math.floor((D + q) / 2), H = b(i.slice(x, p[V]), o);
        if (H === 0) return !0;
        H < 0 ? D = V + 1 : q = V - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (i, o) => a(i, o, "startsWith"),
    endsWith: (i, o) => a(i, o, "endsWith"),
    contains: (i, o) => a(i, o, "includes")
  };
}
let Po = 0;
function Yp(e = !0) {
  An((t) => {
    if (!_t || !kt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Ii()), document.body.insertAdjacentElement("beforeend", n[1] ?? Ii()), Po++, t(() => {
      Po === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Po--;
    });
  });
}
function Ii(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Gs(e) {
  return F(() => {
    var t;
    return kt(e) ? !!((t = Sl(e)) != null && t.closest("form")) : !0;
  });
}
function Oc(e, t) {
  if (!t.default) return null;
  const n = Ws(t.default()), l = n.findIndex((u) => u.type !== cn);
  if (l === -1) return n;
  const a = n[l], i = a.props ? ze(e, a.props) : e;
  i !== e && delete i.ref;
  const o = Xn({
    ...a,
    props: {}
  }, i);
  o.props.disabled === !1 && zs(o.type) && (o.props.disabled = void 0);
  const s = kc(o.type, o.props);
  return s && (o.props["aria-disabled"] = s), n.length === 1 ? o : (n[l] = o, n);
}
const su = /* @__PURE__ */ qe({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Ot();
    return () => Oc(e, t);
  }
}), Xp = [
  "area",
  "img",
  "input"
];
function os(e) {
  return !!e && typeof e == "object" && (!!e.template || os(e.extends) || Array.isArray(e.mixins) && e.mixins.some(os));
}
function Zp(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : os(t);
}
const Qp = /^[a-z][\w.-]*$/i, eh = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, th = /[_.]/;
function nh(e) {
  return !Qp.test(e) || eh.test(e) ? !1 : e.includes("-") || !th.test(e);
}
function lh(e) {
  return typeof e == "string" ? !nh(e) : Zp(e);
}
const et = /* @__PURE__ */ qe({
  name: "Primitive",
  inheritAttrs: !1,
  props: {
    asChild: {
      type: Boolean,
      default: !1
    },
    as: {
      type: [String, Object],
      default: "div"
    }
  },
  setup(e) {
    const { attrs: t, slots: n } = Ot(), l = Ze(e);
    return () => {
      const a = l.as;
      if (l.asChild || a === "template") return Oc(t, n);
      if (typeof a == "string" && Xp.includes(a)) return we(a, t);
      const o = lh(a) ? "div" : a, s = kc(o, t);
      return we(o, s ? {
        ...t,
        "aria-disabled": s
      } : t, { default: n.default });
    };
  }
});
function Ic(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return Sl(e);
}
function el() {
  const e = A(), t = F(() => Ic(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function nt() {
  const e = Ot(), t = A(), n = F(() => o());
  function l() {
    var p;
    i((p = t.value) == null ? void 0 : p.$), n.value !== o() && yv(t);
  }
  Yn(l);
  let a;
  function i(p) {
    var b;
    for (; p; p = (b = p.subTree) == null ? void 0 : b.component)
      p.type === et && !p.props.asChild && p.props.as !== "template" || (a ?? (a = /* @__PURE__ */ new WeakSet()), a.has(p) || (a.add(p), Yn(l, p)));
  }
  function o() {
    return Ic(t.value);
  }
  if (!_t) return {
    forwardRef: (p) => {
      t.value = p;
    },
    currentRef: t,
    currentElement: n
  };
  const s = Object.assign({}, e.exposed), u = {};
  for (const p in e.props) Object.defineProperty(u, p, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[p]
  });
  if (Object.keys(s).length > 0) for (const p in s) Object.defineProperty(u, p, {
    enumerable: !0,
    configurable: !0,
    get: () => s[p]
  });
  Object.defineProperty(u, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const p = t.value;
      return p ? p instanceof Element ? p : p.$el : e.vnode.el;
    }
  }), e.exposed = u;
  let d, r, c = [];
  function v(p) {
    let b = 0;
    for (const w in p) if (c[b++] !== w) return !1;
    return b === c.length;
  }
  function m(p) {
    if (p && p === d && p.$.exposed === r && p.$.vnode.el && v(r)) {
      t.value = p;
      return;
    }
    const b = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = b ? null : p, d = void 0, r = void 0, c = [], b) {
      e.exposed = u, n.value;
      return;
    }
    if (i(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const w = p.$.exposed;
      let k = u;
      for (const $ in w) {
        c.push($), k === u && (k = Object.defineProperties({}, Object.getOwnPropertyDescriptors(u)));
        const x = Object.getOwnPropertyDescriptor(u, $);
        Object.defineProperty(k, $, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var T, D;
            const S = t.value, L = S instanceof Element || (T = S == null ? void 0 : S.$) == null ? void 0 : T.exposed;
            return L && $ in L ? L[$] : (D = x == null ? void 0 : x.get) == null ? void 0 : D.call(x);
          }
        });
      }
      e.exposed = k, d = p, r = w;
    }
  }
  return {
    forwardRef: m,
    currentRef: t,
    currentElement: n
  };
}
function Ac(e) {
  const t = Ot(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((o, s) => {
    const u = (t == null ? void 0 : t.type.props[s]).default;
    return u !== void 0 && (o[s] = u), o;
  }, {}), l = [];
  let a;
  if (t) {
    const o = a = Pt(0);
    Qi(() => {
      let s = 0;
      for (const u in t.vnode.props) if (l[s++] !== u) {
        o.value++;
        return;
      }
      s !== l.length && o.value++;
    });
  }
  const i = Sv(e);
  return F(() => {
    a == null || a.value;
    const o = {}, s = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(s).forEach((u) => {
      l.push(u), o[Wt(u)] = s[u];
    }), Object.keys({
      ...n,
      ...o
    }).reduce((u, d) => (i.value[d] !== void 0 && (u[d] = i.value[d]), u), {});
  });
}
function ah(e, t) {
  const n = Ac(e), l = t ? so(t) : {};
  return F(() => ({
    ...n.value,
    ...l
  }));
}
function Pc() {
  var t, n;
  const e = (n = (t = Ot()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const To = Symbol.for("reka-ui:agent"), En = globalThis[To] || (globalThis[To] = {});
function ta(e, t, n, l, a) {
  var i;
  (i = En.root) == null || i.call(En, e, t, n, l, a);
}
function Tc(e, t, n, l) {
  var a;
  (a = En.item) == null || a.call(En, e, t, n, l);
}
var ih = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Pl = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ new WeakMap(), Ga = {}, Vo = 0, Vc = function(e) {
  return e && (e.host || Vc(e.parentNode));
}, oh = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = Vc(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, sh = function(e, t, n, l) {
  var a = oh(t, Array.isArray(e) ? e : [e]);
  Ga[n] || (Ga[n] = /* @__PURE__ */ new WeakMap());
  var i = Ga[n], o = [], s = /* @__PURE__ */ new Set(), u = new Set(a), d = function(c) {
    !c || s.has(c) || (s.add(c), d(c.parentNode));
  };
  a.forEach(d);
  var r = function(c) {
    !c || u.has(c) || Array.prototype.forEach.call(c.children, function(v) {
      if (s.has(v))
        r(v);
      else
        try {
          var m = v.getAttribute(l), p = m !== null && m !== "false", b = (Pl.get(v) || 0) + 1, w = (i.get(v) || 0) + 1;
          Pl.set(v, b), i.set(v, w), o.push(v), b === 1 && p && _a.set(v, !0), w === 1 && v.setAttribute(n, "true"), p || v.setAttribute(l, "true");
        } catch (k) {
          console.error("aria-hidden: cannot operate on ", v, k);
        }
    });
  };
  return r(t), s.clear(), Vo++, function() {
    o.forEach(function(c) {
      var v = Pl.get(c) - 1, m = i.get(c) - 1;
      Pl.set(c, v), i.set(c, m), v || (_a.has(c) || c.removeAttribute(l), _a.delete(c)), m || c.removeAttribute(n);
    }), Vo--, Vo || (Pl = /* @__PURE__ */ new WeakMap(), Pl = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ new WeakMap(), Ga = {});
  };
}, rh = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var l = Array.from(Array.isArray(e) ? e : [e]), a = ih(e);
  return a ? (l.push.apply(l, Array.from(a.querySelectorAll("[aria-live], script"))), sh(l, a, n, "aria-hidden")) : function() {
    return null;
  };
};
function uh(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  $e(() => Sl(e), async (l, a, i) => {
    var u;
    if (n(), !l) return;
    let o = !1;
    if (i(() => {
      o = !0;
    }), await rt(), await rt(), o) return;
    let s = !1;
    try {
      s = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    s || ((u = En.hiding) == null || u.call(En), t = rh(l));
  }, { flush: "sync" }), Kt(n);
}
function Pn(e, t = "reka") {
  const n = ea({ useId: void 0 }), l = n.useId ? n.useId() : Cl();
  return t ? `${t}-${l}` : l;
}
function dh() {
  return {
    ALT: "Alt",
    ARROW_DOWN: "ArrowDown",
    ARROW_LEFT: "ArrowLeft",
    ARROW_RIGHT: "ArrowRight",
    ARROW_UP: "ArrowUp",
    BACKSPACE: "Backspace",
    CAPS_LOCK: "CapsLock",
    CONTROL: "Control",
    DELETE: "Delete",
    END: "End",
    ENTER: "Enter",
    ESCAPE: "Escape",
    F1: "F1",
    F10: "F10",
    F11: "F11",
    F12: "F12",
    F2: "F2",
    F3: "F3",
    F4: "F4",
    F5: "F5",
    F6: "F6",
    F7: "F7",
    F8: "F8",
    F9: "F9",
    HOME: "Home",
    META: "Meta",
    PAGE_DOWN: "PageDown",
    PAGE_UP: "PageUp",
    SHIFT: "Shift",
    SPACE: " ",
    TAB: "Tab",
    CTRL: "Control",
    ASTERISK: "*",
    SPACE_CODE: "Space"
  };
}
const ss = /* @__PURE__ */ new WeakMap();
function ch(e, t, n) {
  let l = ss.get(e);
  l || ss.set(e, l = {});
  let a = l[t];
  if (a) return a;
  if (a = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: Pt()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let o = i == null ? void 0 : i.value;
    const s = i != null && i.get ? () => i.get.call(e) : () => o, { types: u, id: d } = a;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const r = Ot(), c = s();
        return r && u.has(r.type) ? c : d.value || c;
      },
      set: i != null && i.set ? (r) => {
        i.set.call(e, r);
      } : (r) => {
        o = r;
      }
    });
  }
  return a;
}
function ru(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Rc(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function uu(e) {
  return e.provides;
}
function fh(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = uu(n);
    if (!(n.parent && l === uu(n.parent)) && Object.getOwnPropertySymbols(l).some((a) => l[a] === t))
      return n;
  }
}
function fa(e, t) {
  if (e) {
    if (e.component)
      t(e.component), fa(e.component.subTree, t);
    else if (e.suspense)
      fa(e.suspense.activeBranch, t), fa(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) fa(n, t);
  }
}
function vh(e, t) {
  var l;
  const n = fh(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), fa(n.subTree, (a) => {
    var i;
    a !== e && !a.isUnmounted && a.update && ((i = a.proxy) == null || i.$forceUpdate());
  }));
}
function qc(e) {
  var l, a;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((a = e.subTree.props) == null ? void 0 : a.id) ? n : void 0;
}
function du(e, t, n, l, a, i) {
  var c;
  const o = !((c = ss.get(t)) != null && c[n]), s = ch(t, n, l);
  s.types.add(e.type);
  const u = () => {
    const v = a && qc(e) || Rc(e);
    v ? s.claims.set(e, v) : s.claims.delete(e), ru(s);
  };
  u(), o && l && vh(e, t);
  let d, r;
  if (a) {
    const v = () => {
      var p;
      u();
      const m = (p = e.subTree) == null ? void 0 : p.el;
      m === r || typeof MutationObserver > "u" || (r = m ?? void 0, d ?? (d = new MutationObserver(u)), d.disconnect(), m instanceof Element && d.observe(m, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    i ? Qe(v, e) : v(), Yn(v, e);
  } else Qi(u, e);
  Kt(() => {
    d == null || d.disconnect(), s.claims.delete(e), ru(s);
  }, e);
}
function Mc(e, t, n = !0) {
  const l = Ot();
  if (!l) return;
  const a = !!l.props.asChild;
  Rc(l) ? du(l, e, t, n, a, !0) : a && Qe(() => {
    qc(l) && du(l, e, t, n, !0, !1);
  });
}
function mh(e) {
  const t = A(), n = F(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), l = F(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let a;
  return Qe(() => {
    const i = Sl(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, a = new ResizeObserver((o) => {
      if (!Array.isArray(o) || !o.length) return;
      const s = o[0];
      let u, d;
      if ("borderBoxSize" in s) {
        const r = s.borderBoxSize, c = Array.isArray(r) ? r[0] : r;
        u = c.inlineSize, d = c.blockSize;
      } else
        u = i.offsetWidth, d = i.offsetHeight;
      t.value = {
        width: u,
        height: d
      };
    }), a.observe(i, { box: "border-box" })) : t.value = void 0;
  }), It(() => {
    a == null || a.disconnect(), a = void 0;
  }), {
    width: n,
    height: l
  };
}
function ph(e, t) {
  const n = A(e);
  function l(i) {
    return t[n.value][i] ?? n.value;
  }
  return {
    state: n,
    dispatch: (i) => {
      n.value = l(i);
    }
  };
}
function xl() {
  var e;
  return ((e = ea(null)) == null ? void 0 : e.translate) ?? Fp;
}
const cu = /* @__PURE__ */ new WeakMap();
function Dc(e) {
  let t = cu.get(e);
  return t || (t = A(0), cu.set(e, t)), t;
}
function Nc(e, t) {
  for (const n of t) {
    const l = A(e[n]);
    Object.defineProperty(e, n, {
      enumerable: !0,
      get: () => l.value,
      set: (a) => {
        l.value = a;
      }
    });
  }
  return e;
}
function hh(e, t, n) {
  const l = eo();
  let a = l.id;
  typeof a == "string" && a ? e.triggerId = a : e.triggerId, Qi(() => {
    l.id !== a && (a = l.id, typeof a == "string" && a && (e.triggerId = a));
  });
  const i = () => {
    var s;
    const o = (s = t.value) == null ? void 0 : s.id;
    o && o !== e.triggerId && (e.triggerId = o);
  };
  Qe(i), Yn(i);
}
function Lc(e, t) {
  hh({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), gh(e, t);
}
function gh(e, t) {
  $e(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Fc(e, t) {
  const n = Dc(e), l = Ot();
  let a = !1;
  const i = (v) => {
    v !== a && (a = v, n.value += v ? 1 : -1);
  };
  let o = !1;
  const s = () => {
    const v = t.value;
    return !!v && (o ? v.isConnected : !!v.parentNode);
  };
  let u, d;
  const r = () => {
    var m;
    if (u ?? (u = new MutationObserver(() => {
      var p;
      s() ? !o && t.value.parentNode !== d && r() : (i(!1), o ? u.disconnect() : (p = l.proxy) == null || p.$forceUpdate());
    })), u.disconnect(), o) {
      a && u.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    d = (m = t.value) == null ? void 0 : m.parentNode;
    const v = l.vnode.el;
    for (const p of d ? [d] : [v, v == null ? void 0 : v.parentNode]) p && u.observe(p, { childList: !0 });
  }, c = () => {
    i(s()), r();
  };
  Md(() => {
    for (let v = l.parent; v && !o; v = v.parent) o = !!v.isDeactivated;
    i(!o);
  }), Qe(c), $e(t, c, { flush: "post" }), Ms(() => {
    o = !1, c();
  }), Ds(() => {
    o = !0, c();
  }), Kt(() => {
    u == null || u.disconnect(), i(!1);
  });
}
function Bc(e, t = e) {
  const n = Dc(t);
  return F(() => n.value > 0 && e.contentId || void 0);
}
function yh(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function bh(e) {
  const t = wc("", 1e3), n = (i, o, s) => (t.value = t.value + i, wh(o, t.value, s, yh));
  return {
    search: t,
    handleTypeaheadSearch: (i, o) => {
      const s = n(i, o, o.find((u) => u.ref === Ct()));
      return s && s.ref.focus(), s == null ? void 0 : s.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function kh(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function wh(e, t, n, l = String) {
  const i = t.length > 1 && Array.from(t).every((r) => r === t[0]) ? t[0] : t, o = n ? e.indexOf(n) : -1;
  let s = kh(e, Math.max(o, 0));
  i.length === 1 && (s = s.filter((r) => r !== n));
  const d = s.find((r) => l(r).toLowerCase().startsWith(i.toLowerCase()));
  return d !== n ? d : void 0;
}
function Ch(e, t) {
  var $;
  const n = A(), l = A("none"), a = A(e), i = e.value ? "mounted" : "unmounted";
  let o;
  const s = (($ = t.value) == null ? void 0 : $.ownerDocument.defaultView) ?? oo, { state: u, dispatch: d } = ph(i, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), r = (x) => {
    var S;
    if (_t) {
      const L = new CustomEvent(x, {
        bubbles: !1,
        cancelable: !1
      });
      (S = t.value) == null || S.dispatchEvent(L);
    }
  };
  let c = !1;
  const v = () => {
    r("enter"), ua(t.value) === "none" && r("after-enter");
  };
  $e(e, async (x, S) => {
    var T;
    const L = S !== x;
    if (await rt(), L) {
      c = !1;
      const D = l.value, q = ua(t.value);
      x ? (d("MOUNT"), t.value ? v() : c = !0) : q === "none" || q === "undefined" || ((T = n.value) == null ? void 0 : T.display) === "none" ? (d("UNMOUNT"), r("leave"), r("after-leave")) : S && D !== q ? (d("ANIMATION_OUT"), r("leave")) : (d("UNMOUNT"), r("after-leave"));
    }
  }, { immediate: !0 });
  const m = (x) => {
    if (x.target !== t.value) return;
    const S = ua(t.value), L = S.includes(CSS.escape(x.animationName)), T = u.value === "mounted" ? "enter" : "leave";
    if (L && (r(`after-${T}`), d("ANIMATION_END"), !a.value)) {
      const D = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", o = s == null ? void 0 : s.setTimeout(() => {
        var q;
        ((q = t.value) == null ? void 0 : q.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = D);
      });
    }
    S === "none" && d("ANIMATION_END");
  }, p = (x) => {
    x.target === t.value && (l.value = ua(t.value));
  }, b = $e(t, (x, S, L) => {
    x ? (n.value = getComputedStyle(x), x.addEventListener("animationstart", p), x.addEventListener("animationcancel", m), x.addEventListener("animationend", m), L(() => {
      n.value = void 0, o !== void 0 && (s == null || s.clearTimeout(o)), x.removeEventListener("animationstart", p), x.removeEventListener("animationcancel", m), x.removeEventListener("animationend", m);
    }), c && (c = !1, v())) : d("ANIMATION_END");
  }, { immediate: !0 }), w = $e(u, (x) => {
    l.value = x === "mounted" ? ua(t.value) : "none";
  });
  return It(() => {
    b(), w(), o !== void 0 && (s == null || s.clearTimeout(o));
  }), { isPresent: F(() => ["mounted", "unmountSuspended"].includes(u.value)) };
}
function ua(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Fa = /* @__PURE__ */ qe({
  name: "Presence",
  props: {
    present: {
      type: Boolean,
      required: !0
    },
    forceMount: { type: Boolean }
  },
  slots: {},
  setup(e, { slots: t, expose: n }) {
    var d;
    const { present: l, forceMount: a } = nl(e), i = A(), { isPresent: o } = Ch(l, i);
    n({ present: o });
    let s = t.default({ present: o.value });
    s = Ws(s || []);
    const u = Ot();
    if (s && (s == null ? void 0 : s.length) > 1) {
      const r = (d = u == null ? void 0 : u.parent) != null && d.type.name ? `<${u.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${r}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((c) => `  - ${c}`).join(`
`)
      ].join(`
`));
    }
    return () => a.value || l.value || o.value ? we(t.default({ present: o.value })[0], { ref: (r) => {
      const c = Sl(r);
      return c ? (typeof (c == null ? void 0 : c.hasAttribute) > "u" || (c != null && c.hasAttribute("data-reka-popper-content-wrapper") ? i.value = c.firstElementChild : i.value = c), c) : (i.value = void 0, c);
    } }) : null;
  }
});
function Uc(e) {
  const t = Object.keys(e), n = Zl(), l = Pt(0);
  let a = !1;
  function i() {
    if (a = !0, !_t || n && !n.active) return;
    const o = () => $e(t.map((s) => e[s]), () => {
      l.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(o) : o();
  }
  return () => {
    const o = {};
    if (a) {
      for (const s of t) o[s] = e[s]();
      return o;
    }
    l.value;
    for (const s of t) {
      let u = !1, d;
      Object.defineProperty(o, s, {
        enumerable: !0,
        configurable: !0,
        get() {
          return u || (u = !0, d = e[s](), a || i()), d;
        }
      });
    }
    return o;
  };
}
const [qn, Sh] = /* @__PURE__ */ Vt("DialogRoot");
var xh = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "DialogRoot",
  props: {
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    defaultOpen: {
      type: Boolean,
      required: !1,
      default: !1
    },
    modal: {
      type: Boolean,
      required: !1,
      default: !0
    },
    unmountOnHide: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, a = /* @__PURE__ */ Qn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = A(), o = A(), s = A(!1), { modal: u, unmountOnHide: d } = nl(n), r = qn(null), c = A(0);
    let v;
    if (r) {
      const p = Symbol("nestedDialog");
      $e([a, c], ([b, w]) => r.onNestedOpenChange(p, w + (b ? 1 : 0)), { immediate: !0 }), Kt(() => r.onNestedOpenChange(p, 0));
    }
    const m = Sh(Nc({
      open: a,
      modal: u,
      unmountOnHide: d,
      openModal: () => {
        a.value = !0;
      },
      onOpenChange: (p) => {
        a.value = p;
      },
      onOpenToggle: () => {
        a.value = !a.value;
      },
      contentId: "",
      titleId: "",
      descriptionId: "",
      triggerElement: i,
      contentElement: o,
      overlayPresent: s,
      nestedOpenDialogCount: c,
      onNestedOpenChange: (p, b) => {
        v ?? (v = /* @__PURE__ */ new Map()), b > 0 ? v.set(p, b) : v.delete(p);
        let w = 0;
        for (const k of v.values()) w += k;
        c.value = w;
      }
    }, ["contentId"]));
    return ta("dialog", m, n), (p, b) => Ce(p.$slots, "default", {
      open: C(a),
      close: () => a.value = !1
    });
  }
}), $h = xh, Eh = /* @__PURE__ */ qe({
  __name: "DialogClose",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e;
    nt();
    const n = qn();
    return (l, a) => (f(), G(C(et), ze(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (i) => C(n).onOpenChange(!1))
    }), {
      default: j(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Oh = Eh;
const Ih = "kept", Tl = (e) => e.arg === Ih, jc = (e) => ({
  ...e,
  transition: null
}), fu = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : jc(e);
}, zc = {
  name: "show",
  beforeMount(e, t, n, l) {
    Tl(t) && Dt.beforeMount(e, t, fu(n), l);
  },
  mounted(e, t, n, l) {
    Tl(t) && Dt.mounted(e, t, fu(n), l);
  },
  updated(e, t, n, l) {
    var i;
    const a = ((i = l.dirs) == null ? void 0 : i.some((o) => o.dir === zc && Tl(o))) ?? !1;
    Tl(t) ? a ? Dt.updated(e, t, n, l) : Dt.beforeMount(e, t, jc(n), null) : a && Dt.updated(e, {
      ...t,
      value: !0
    }, n, l);
  },
  beforeUnmount(e, t, n, l) {
    Tl(t) && Dt.beforeUnmount(e, t, n, l);
  },
  getSSRProps(e) {
    return Tl(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, Ro = "focusScope.autoFocusOnMount", qo = "focusScope.autoFocusOnUnmount", vu = {
  bubbles: !1,
  cancelable: !0
}, rs = /* @__PURE__ */ new WeakMap();
function Kl(e) {
  var a;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = rs.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (a = l == null ? void 0 : l.shadowRoot) != null && a.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let i = l; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let o = rs.get(i); o; o = o.parent) if (o === n) return !1;
  }
  return !0;
}
function ui(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Ah(e, { select: t = !1 } = {}) {
  const n = Ct();
  for (const l of e)
    if (Bt(l, { select: t }), Ct() !== n) return !0;
}
function mu(e, t = us(e)) {
  const n = cs(t, e), l = cs([...t].reverse(), e);
  return [n, l];
}
function us(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const a = l.tagName === "INPUT" && l.type === "hidden";
    return Ph(l) || l.hidden || a ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return Th(t, e).sort((l, a) => l.tabIndex === a.tabIndex ? 0 : l.tabIndex === 0 ? 1 : a.tabIndex === 0 ? -1 : l.tabIndex - a.tabIndex);
}
function Ph(e) {
  return !!e.disabled || e.matches(":disabled");
}
function _l(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function ds(e, t) {
  return _l(e) && _l(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Th(e, t) {
  const n = e.filter((a) => _l(a) && a.checked && a.name !== "" && !Js(a, { upTo: t }));
  if (!n.length) return e;
  const l = Ct();
  return e.filter((a) => !_l(a) || a === l || n.includes(a) || !n.some((i) => ds(i, a)));
}
function Vh(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((a) => ds(a, t)));
  const l = _l(t) ? [t] : [];
  return e.filter((a, i) => !_l(a) || a.name === "" ? i > n : Js(a, {}) || !a.checked && l.some((o) => ds(o, a)) ? !1 : (l.push(a), i > n));
}
function cs(e, t) {
  for (const n of e) if (!Js(n, { upTo: t })) return n;
}
function Js(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Rh(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Bt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Ct();
    e.focus({ preventScroll: !0 }), e !== n && Rh(e) && t && e.select();
  }
}
const an = /* @__PURE__ */ Ql({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), qh = "dismissableLayer.pointerDownOutside", Mh = "dismissableLayer.focusOutside";
function Dh(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Hc(e, t) {
  if (!Dh(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...an.layersRoot].some((o) => o.contains(t) && !o.contains(e)))
    return !1;
  const a = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || a.indexOf(l) < a.indexOf(n)));
}
function Nh(e, t, n = !0, l = () => !0) {
  const a = A(!1), i = A(() => {
  }), o = /* @__PURE__ */ new WeakMap();
  let s = !1, u = [], d = () => {
  };
  function r() {
    s = !1, d();
    const v = u;
    u = [], v.forEach((m) => m());
  }
  function c(v) {
    s ? u.push(v) : v();
  }
  return An((v) => {
    var $;
    if (!_t || !kt(n)) return;
    const m = (($ = t == null ? void 0 : t.value) == null ? void 0 : $.ownerDocument) ?? globalThis.document, p = () => r(), b = (x) => {
      s && r(), o.set(x, l());
    }, w = async (x) => {
      const S = x.target;
      if (!(!(t != null && t.value) || !S)) {
        if (!(o.get(x) ?? l())) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (Hc(t.value, S)) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (x.target && !a.value) {
          let D = function() {
            Hs(qh, e, T);
          };
          var L = D;
          const T = { originalEvent: x };
          if (x.pointerType === "touch") {
            m.removeEventListener("click", i.value), i.value = () => {
              D(), r();
            }, m.addEventListener("click", i.value, { once: !0 }), s = !0, d();
            let q;
            const V = () => {
              window.clearTimeout(q), q = window.setTimeout(r);
            };
            m.addEventListener("click", V, !0), d = () => {
              window.clearTimeout(q), m.removeEventListener("click", V, !0), d = () => {
              };
            };
          } else D();
        } else m.removeEventListener("click", i.value);
        a.value = !1;
      }
    }, k = window.setTimeout(() => {
      m.addEventListener("pointerdown", b, !0), m.addEventListener("pointerdown", w), m.addEventListener("pointercancel", p, !0);
    }, 0);
    v(() => {
      window.clearTimeout(k), m.removeEventListener("pointerdown", b, !0), m.removeEventListener("pointerdown", w), m.removeEventListener("pointercancel", p, !0), m.removeEventListener("click", i.value), s = !1, u = [], d();
    });
  }), {
    onPointerDownCapture: () => {
      kt(n) && (a.value = !0);
    },
    runAfterTouchPress: c
  };
}
function Lh(e, t, n = !0) {
  const l = A(!1);
  return An((a) => {
    var s;
    if (!_t || !kt(n)) return;
    const i = ((s = t == null ? void 0 : t.value) == null ? void 0 : s.ownerDocument) ?? globalThis.document, o = async (u) => {
      if (!(t != null && t.value)) return;
      await rt(), await rt();
      const d = u.target;
      !t.value || !d || Hc(t.value, d) || u.target && !l.value && Hs(Mh, e, { originalEvent: u });
    };
    i.addEventListener("focusin", o), a(() => i.removeEventListener("focusin", o));
  }), {
    onFocusCapture: () => {
      kt(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      kt(n) && (l.value = !1);
    }
  };
}
var Fh = /* @__PURE__ */ qe({
  __name: "DismissableLayer",
  props: {
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    },
    exiting: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "dismiss"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = F(() => n.present && !n.exiting), { forwardRef: i, currentElement: o } = nt(), s = F(() => {
      var m;
      return ((m = o.value) == null ? void 0 : m.ownerDocument) ?? globalThis.document;
    }), u = F(() => [...an.layersRoot].filter((m) => m.ownerDocument === s.value)), d = F(() => [...an.layersWithOutsidePointerEventsDisabled].filter((m) => m.ownerDocument === s.value)), r = F(() => {
      let m = -1;
      return u.value.forEach((p, b) => {
        d.value.includes(p) && (m = b);
      }), !!o.value && u.value.indexOf(o.value) >= m;
    }), c = Nh(async (m) => {
      const p = [...an.branches].some((b) => b == null ? void 0 : b.contains(m.target));
      !a.value || p || (l("pointerDownOutside", m), l("interactOutside", m), await rt(), m.defaultPrevented || l("dismiss"));
    }, o, () => a.value, () => r.value), v = Lh((m) => c.runAfterTouchPress(() => {
      const p = [...an.branches].some((b) => b == null ? void 0 : b.contains(m.target));
      !a.value || p || (l("focusOutside", m), l("interactOutside", m), m.defaultPrevented || l("dismiss"));
    }), o);
    return Pa(o, "focus", v.onFocusCapture, { capture: !0 }), Pa(o, "blur", v.onBlurCapture, { capture: !0 }), qp("Escape", (m) => {
      !a.value || !o.value || u.value.at(-1) !== o.value || (l("escapeKeyDown", m), m.defaultPrevented || (m.preventDefault(), l("dismiss")));
    }, { target: () => {
      var m;
      return ((m = s.value) == null ? void 0 : m.defaultView) ?? globalThis.window;
    } }), $e([
      o,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([m, p, b], w, k) => {
      if (!(!m || !b) && p) {
        const $ = m.ownerDocument;
        Sc($, m), an.layersWithOutsidePointerEventsDisabled.add(m), k(() => {
          an.layersWithOutsidePointerEventsDisabled.delete(m), xc($, m);
        });
      }
    }, { immediate: !0 }), $e([o, a], ([m, p], b, w) => {
      !m || !p || (an.layersRoot.add(m), w(() => {
        an.layersRoot.delete(m);
      }));
    }, { immediate: !0 }), An((m) => {
      m(() => {
        o.value && (an.layersRoot.delete(o.value), an.layersWithOutsidePointerEventsDisabled.delete(o.value));
      });
    }), (m, p) => (f(), G(C(et), {
      ref: C(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: sn({ pointerEvents: d.value.length ? r.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: C(c).onPointerDownCapture
    }, {
      default: j(() => [Ce(m.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Wc = Fh;
const Bh = /* @__PURE__ */ wp(() => A([]));
function Uh() {
  const e = Bh();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = pu(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = pu(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function pu(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const hu = Symbol("FocusScopeNode");
var jh = /* @__PURE__ */ qe({
  __name: "FocusScope",
  props: {
    loop: {
      type: Boolean,
      required: !1,
      default: !1
    },
    trapped: {
      type: Boolean,
      required: !1,
      default: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  emits: ["mountAutoFocus", "unmountAutoFocus"],
  setup(e, { emit: t }) {
    const n = e, l = t, { currentRef: a, currentElement: i } = nt(), o = A(null), s = Uh(), u = { parent: jn(hu, void 0) };
    to(hu, u), $e(i, (p) => {
      p && rs.set(p, u);
    }, { immediate: !0 });
    let d;
    const r = /* @__PURE__ */ Ql({
      paused: !1,
      pause() {
        this.paused = !0, d == null || d();
      },
      resume() {
        this.paused = !1, d == null || d(), c();
      }
    });
    function c() {
      const p = i.value, b = o.value;
      if (!n.trapped || r.paused || !p || b === null) return;
      const w = Ct();
      if (w && ui(p, w)) {
        o.value = w;
        return;
      }
      p.contains(b) || Bt(p);
    }
    An((p) => {
      var Q, oe;
      if (!_t) return;
      const b = i.value;
      if (!n.trapped) return;
      const w = (b == null ? void 0 : b.ownerDocument) ?? document, k = b ? b.getRootNode() : w;
      let $ = [], x;
      function S() {
        $.forEach((Y) => Y.remove()), $ = [];
      }
      function L() {
        const Y = Ct();
        r.paused || !b || $.length || (Y == null ? void 0 : Y.tagName) !== "IFRAME" || !ui(b, Y) || (o.value ?? (o.value = Y), $ = [Ii("data-reka-focus-scope-guard"), Ii("data-reka-focus-scope-guard")], b.before($[0]), b.after($[1]));
      }
      d = () => r.paused ? S() : L();
      function T() {
        clearTimeout(x), x = setTimeout(L, 0);
      }
      function D(Y) {
        const _ = Y.target, ie = $.indexOf(_);
        if (S(), !(r.paused || !b))
          if (ie !== -1 && n.loop) {
            const [U, I] = mu(b);
            o.value = (ie === 0 ? I : U) ?? o.value, Bt(o.value, { select: !0 });
          } else b.contains(_) ? o.value = _ : Bt(o.value, { select: !0 });
      }
      function q(Y) {
        if (r.paused || !b) return;
        const _ = Y.relatedTarget;
        _ !== null && (b.contains(_) || Bt(o.value, { select: !0 }));
      }
      function V(Y) {
        Y.some((_) => _.removedNodes.length > 0) && c();
      }
      function H(Y) {
        if (r.paused || !b) return;
        const _ = Y.composedPath()[0];
        ui(b, _) || Bt(o.value, { select: !0 });
      }
      k.addEventListener("focusin", D), k.addEventListener("focusout", q), k !== w && w.addEventListener("focusin", H), (Q = w.defaultView) == null || Q.addEventListener("blur", T), ((oe = Ct()) == null ? void 0 : oe.tagName) === "IFRAME" && T();
      const ne = new MutationObserver(V);
      b && ne.observe(b, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var Y;
        k.removeEventListener("focusin", D), k.removeEventListener("focusout", q), k !== w && w.removeEventListener("focusin", H), (Y = w.defaultView) == null || Y.removeEventListener("blur", T), clearTimeout(x), d = void 0, S(), ne.disconnect();
      });
    });
    function v(p, b) {
      const w = new CustomEvent(Ro, vu), k = ($) => l("mountAutoFocus", $);
      p.addEventListener(Ro, k), p.dispatchEvent(w), p.removeEventListener(Ro, k), w.defaultPrevented || (Ah(us(p), { select: !0 }), Ct() === b && Bt(p));
    }
    An(async (p) => {
      const b = i.value;
      let w = !1;
      if (p(() => {
        w = !0;
      }), await rt(), !b || w) return;
      n.present !== !1 && s.add(r);
      const k = Ct();
      !b.contains(k) && n.present !== !1 && v(b, k), p(() => {
        const x = new CustomEvent(qo, vu), S = (L) => {
          l("unmountAutoFocus", L);
        };
        b.addEventListener(qo, S), u.focusLeftAtUnmount = Kl(b), b.dispatchEvent(x), b.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !x.defaultPrevented && !Kl(b) && Bt(k ?? document.body, { select: !0 }), b.removeEventListener(qo, S), s.remove(r), b.removeAttribute("data-focus-scope-unmounting"), u.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), $e(() => n.present, async (p, b) => {
      if (!_t) return;
      if (p === !1 && b === !0) {
        s.remove(r);
        return;
      }
      if (p !== !0 || b !== !1) return;
      s.add(r), await rt();
      const w = i.value;
      if (!w) return;
      const k = Ct();
      w.contains(k) || v(w, k);
    });
    function m(p) {
      if (!n.loop && !n.trapped || r.paused || p.defaultPrevented) return;
      const b = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, w = Ct();
      if (b && w) {
        const k = p.currentTarget, $ = us(k), [x, S] = mu(k, $);
        if (!(x && S))
          w === k && p.preventDefault();
        else {
          const T = p.shiftKey ? [...$].reverse() : $;
          cs(Vh(T, w), k) || (p.preventDefault(), n.loop && Bt(p.shiftKey ? S : x, { select: !0 }));
        }
      }
    }
    return (p, b) => (f(), G(C(et), {
      ref_key: "currentRef",
      ref: a,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: m
    }, {
      default: j(() => [Ce(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Kc = jh;
function zh(e) {
  return e ? "open" : "closed";
}
const _c = /* @__PURE__ */ new WeakMap(), Hh = /* @__PURE__ */ new WeakSet();
function Wh(e, t) {
  if (Hh.delete(e)) return;
  const n = Ct();
  n && t && ui(t, n) || _c.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function Gc(e) {
  return _c.get(e) ?? void 0;
}
function Ai(e) {
  return [Gc(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var Kh = /* @__PURE__ */ qe({
  __name: "DialogContentImpl",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    trapFocus: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = qn(), { forwardRef: i, currentElement: o } = nt();
    return Lc(a, o), Fc(a, o), a.titleId || (a.titleId = Pn(void 0, "reka-dialog-title")), a.descriptionId || (a.descriptionId = Pn(void 0, "reka-dialog-description")), Qe(() => {
      a.contentElement = o;
    }), $e(a.open, (s) => {
      s && _t && Wh(a, o.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), It(() => {
      a.contentElement === o && (a.contentElement = Pt());
    }), (s, u) => (f(), G(C(Kc), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: u[5] || (u[5] = (d) => l("openAutoFocus", d)),
      onUnmountAutoFocus: u[6] || (u[6] = (d) => l("closeAutoFocus", d))
    }, {
      default: j(() => [N(C(Wc), ze({
        id: C(a).contentId,
        ref: C(i),
        as: e.as,
        "as-child": e.asChild,
        present: C(a).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": C(a).descriptionId,
        "aria-labelledby": C(a).titleId,
        "data-state": C(zh)(C(a).open.value),
        "data-nested-dialog-open": C(a).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": C(a).nestedOpenDialogCount.value }
      }, s.$attrs, {
        onDismiss: u[0] || (u[0] = (d) => C(a).onOpenChange(!1)),
        onEscapeKeyDown: u[1] || (u[1] = (d) => l("escapeKeyDown", d)),
        onFocusOutside: u[2] || (u[2] = (d) => l("focusOutside", d)),
        onInteractOutside: u[3] || (u[3] = (d) => l("interactOutside", d)),
        onPointerDownOutside: u[4] || (u[4] = (d) => l("pointerDownOutside", d))
      }), {
        default: j(() => [Ce(s.$slots, "default")]),
        _: 3
      }, 16, [
        "id",
        "as",
        "as-child",
        "present",
        "disable-outside-pointer-events",
        "aria-describedby",
        "aria-labelledby",
        "data-state",
        "data-nested-dialog-open",
        "style"
      ])]),
      _: 3
    }, 8, ["trapped", "present"]));
  }
}), Jc = Kh, _h = /* @__PURE__ */ qe({
  __name: "DialogContentModal",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    trapFocus: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: !0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !0
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = qn(), i = Ks(!1);
    $e([
      () => n.present,
      a.overlayPresent,
      a.open
    ], ([c, v, m]) => {
      c ? v ? i.value = !0 : m && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const o = so(l), { forwardRef: s, currentElement: u } = nt(), d = F(() => a.open.value && n.present ? u.value : void 0);
    uh(d);
    const r = F(() => {
      const { present: c, ...v } = n;
      return v;
    });
    return $e(() => n.present, (c, v) => {
      !c && v && !Kl(a.contentElement.value ?? null) && Bt(Ai(a));
    }), (c, v) => (f(), G(Jc, ze({
      ...r.value,
      ...C(o)
    }, {
      ref: C(s),
      present: e.present,
      "trap-focus": C(a).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: v[0] || (v[0] = (m) => {
        m.defaultPrevented || (m.preventDefault(), C(Kl)(m.target) || C(Bt)(C(Ai)(C(a))));
      }),
      onPointerDownOutside: v[1] || (v[1] = (m) => {
        const p = m.detail.originalEvent, b = p.button === 0 && p.ctrlKey === !0;
        (p.button === 2 || b) && m.preventDefault();
      }),
      onFocusOutside: v[2] || (v[2] = (m) => {
        m.preventDefault();
      })
    }), {
      default: j(() => [Ce(c.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), Gh = _h, Jh = /* @__PURE__ */ qe({
  __name: "DialogContentNonModal",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    trapFocus: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !0
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, a = so(t);
    nt();
    const i = qn(), o = A(!1), s = A(!1), u = F(() => {
      const { present: d, ...r } = n;
      return r;
    });
    return $e(() => n.present, (d, r) => {
      !d && r && (!o.value && !Kl(i.contentElement.value ?? null) && Bt(Ai(i)), o.value = !1, s.value = !1);
    }), (d, r) => (f(), G(Jc, ze({
      ...u.value,
      ...C(a)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: r[0] || (r[0] = (c) => {
        c.defaultPrevented || (!o.value && !C(Kl)(c.target) && C(Bt)(C(Ai)(C(i))), c.preventDefault()), o.value = !1, s.value = !1;
      }),
      onInteractOutside: r[1] || (r[1] = (c) => {
        c.defaultPrevented || (o.value = !0, c.detail.originalEvent.type === "pointerdown" && (s.value = !0));
        const v = c.target;
        [C(i).triggerElement.value, C(Gc)(C(i))].some((p) => p == null ? void 0 : p.contains(v)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && s.value && c.preventDefault();
      })
    }), {
      default: j(() => [Ce(d.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Yh = Jh, Xh = /* @__PURE__ */ qe({
  __name: "DialogContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = qn(), i = so(l), { forwardRef: o } = nt(), s = F(() => n.forceMount || !a.unmountOnHide.value), u = F(() => !n.forceMount && !a.unmountOnHide.value), d = F(() => u.value ? "kept" : null), r = F(() => a.modal.value ? Gh : Yh);
    return (c, v) => (f(), G(C(Fa), {
      present: C(a).open.value,
      "force-mount": s.value
    }, {
      default: j(({ present: m }) => [Ee((f(), G(Da(r.value), ze({
        ref: C(o),
        present: s.value ? m : !0
      }, {
        ...n,
        ...C(i),
        ...c.$attrs
      }), {
        default: j(() => [Ce(c.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        C(zc),
        u.value ? m : !0,
        d.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Zh = Xh, Qh = /* @__PURE__ */ qe({
  __name: "DialogOverlayImpl",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  setup(e) {
    const t = e, n = qn(), l = Ks(t.present);
    return $e(() => t.present, (a) => l.value = a), $e(() => t.present || n.open.value, (a) => n.overlayPresent.value = a, { immediate: !0 }), Kt(() => n.overlayPresent.value = !1), nt(), (a, i) => (f(), G(C(et), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": C(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = Ue(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: j(() => [Ce(a.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), eg = Qh, tg = /* @__PURE__ */ qe({
  __name: "DialogOverlay",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, n = qn(), { forwardRef: l } = nt(), a = F(() => t.forceMount || !n.unmountOnHide.value);
    return (i, o) => {
      var s;
      return (s = C(n)) != null && s.modal.value ? (f(), G(C(Fa), {
        key: 0,
        present: C(n).open.value,
        "force-mount": a.value
      }, {
        default: j(({ present: u }) => [Ee(N(eg, ze(i.$attrs, {
          ref: C(l),
          as: e.as,
          "as-child": e.asChild,
          present: a.value ? u : !0
        }), {
          default: j(() => [Ce(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Dt, e.forceMount || C(n).unmountOnHide.value || u]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : M("v-if", !0);
    };
  }
}), ng = tg, lg = /* @__PURE__ */ qe({
  __name: "Teleport",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e, n = ea({}), l = F(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), a = /* @__PURE__ */ Cc();
    return ta("portal", t, t), (i, o) => C(a) || e.forceMount ? (f(), G(Xi, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [Ce(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : M("v-if", !0);
  }
}), Yc = lg, ag = /* @__PURE__ */ qe({
  __name: "DialogPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, l) => (f(), G(C(Yc), wl(ll(t)), {
      default: j(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ig = ag, og = /* @__PURE__ */ qe({
  __name: "DialogTitle",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "h2"
    }
  },
  setup(e) {
    const t = e, n = qn();
    return Mc(n, "titleId"), nt(), (l, a) => (f(), G(C(et), ze(t, { id: C(n).titleId }), {
      default: j(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), gu = og;
const ro = "data-reka-collection-item", Xc = `[${ro}]`, fs = "data-disabled";
function sg(e) {
  return e.getAttribute(fs) !== "";
}
function rg(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(ro) || n.querySelector(Xc))) return !0;
  }
  return !1;
}
function ug(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let yu, Ja = !1;
function dg(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== yu && (yu = t, Ja = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), a = new t(() => {
      });
      a.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const i = a.takeRecords();
      a.disconnect(), Ja = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      Ja = !1;
    }
  return Ja ? t : void 0;
}
function cg(e, t) {
  let n = null, l = [], a = null, i = !1, o = null, s, u = null;
  function d() {
    n = null, a = null, l = [];
  }
  function r() {
    if (d(), u) {
      try {
        o.disconnect();
      } catch {
      }
      u = null;
    }
  }
  function c(b) {
    for (let w = 0; w < b.length; w++) {
      const k = b[w];
      if (k.type === "attributes") {
        if (k.attributeName === fs) {
          a = null;
          continue;
        }
      } else if (!rg(k.addedNodes) && !ug(k.removedNodes)) continue;
      d();
      return;
    }
  }
  function v(b) {
    const w = Ze(e.value), k = b.querySelectorAll(Xc), $ = [];
    for (let x = 0; x < k.length; x++) w.has(k[x]) && $.push(k[x]);
    if (i = $.length === w.size, i) l = $;
    else {
      const x = new Set($);
      l = [];
      for (const S of w.keys()) x.has(S) || l.push(S);
      for (let S = 0; S < $.length; S++) l.push($[S]);
    }
    n = l.map((x) => /* @__PURE__ */ Ql(w.get(x))), a = null;
  }
  function m() {
    const b = [];
    for (let w = 0; w < l.length; w++) sg(l[w]) && b.push(n[w]);
    return b;
  }
  function p(b = !1) {
    const w = t.value;
    if (!w)
      return u && r(), [];
    const k = e.value.size, $ = dg(w);
    if (!$) {
      u && r(), v(w);
      const x = b ? n : m();
      return d(), x;
    }
    if (u !== w || s !== $)
      r(), s !== $ && (o = new $(c), s = $), o.observe(w, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [ro, fs]
      }), u = w;
    else {
      const x = o.takeRecords();
      x.length && c(x);
    }
    return (!n || n.length !== k) && v(w), b ? n.slice() : i ? (a ?? (a = m())).slice() : m();
  }
  return {
    getItems: p,
    invalidate: d,
    reset: r
  };
}
function Zc() {
  const e = A(/* @__PURE__ */ new Map()), t = A(), n = cg(e, t), l = (d, r = !1) => {
    if (!t.value) return;
    const c = e.value.get(d);
    return c && (r || c.ref.dataset.disabled !== "") ? c : void 0;
  }, a = /* @__PURE__ */ qe({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = el();
      return $e(m, () => {
        t.value = m.value, n.reset();
      }), Kt(() => {
        t.value === m.value && (t.value = void 0, n.reset());
      }), () => we(su, {
        ref: v,
        ...c
      }, r);
    }
  });
  function i(d, r) {
    let c;
    function v() {
      c && (e.value.delete(c), n.invalidate(), c = void 0);
    }
    function m() {
      const p = d.value ?? void 0;
      p !== c && (v(), p && (c = Go(p), e.value.set(c, {
        ref: p,
        get value() {
          return r();
        }
      }), n.invalidate()));
    }
    Qe(m), Yn(m), Kt(v);
  }
  const o = /* @__PURE__ */ qe({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = el();
      return An((p) => {
        if (m.value) {
          const b = Go(m.value);
          e.value.set(b, {
            ref: m.value,
            value: d.value
          }), n.invalidate(), p(() => {
            e.value.delete(b), n.invalidate();
          });
        }
      }), () => we(su, {
        ...c,
        [ro]: "",
        ref: v
      }, r);
    }
  }), s = F(() => Array.from(e.value.values())), u = F(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: l,
      reactiveItems: s,
      itemMapSize: u,
      CollectionSlot: a,
      CollectionItem: o
    }
  };
}
function fg(e) {
  return jn(`${e}CollectionProvider`) ?? Zc();
}
function Ys(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let a;
  if (n) {
    a = Zc(), to(l, a);
    const { order: c } = a;
    qa(c.reset);
  } else a = fg(t);
  const { getItems: i, getItem: o, reactiveItems: s, itemMapSize: u, CollectionSlot: d, CollectionItem: r } = a.api;
  return {
    getItems: i,
    getItem: o,
    reactiveItems: s,
    itemMapSize: u,
    CollectionSlot: d,
    CollectionItem: r
  };
}
const bu = /* @__PURE__ */ new Set();
var Qc = class {
  constructor(e, t) {
    Qt(this, "strong");
    Qt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    Qt(this, "current");
    /** Tracked by readers that hold no cell. */
    Qt(this, "currentRef");
    Qt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    Qt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    Qt(this, "updating", !1);
    Qt(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = Pt(e), this.activeRef = Pt(this.isActive(e));
  }
  /** Starts a lazy selector: its first reader pays for the watcher and refs. */
  init() {
    const e = this.pending;
    e && (this.pending = void 0, e());
  }
  isActive(e) {
    return this.multiple ? !!e && e.size > 0 : e != null;
  }
  matches(e, t) {
    return e == null ? !1 : this.multiple ? e.has(t) : e === t;
  }
  cell(e) {
    var t, n;
    return typeof e == "object" || typeof e == "function" ? (t = this.weak) == null ? void 0 : t.get(e) : (n = this.strong) == null ? void 0 : n.get(e);
  }
  get active() {
    return this.init(), this.activeRef.value;
  }
  is(e) {
    if (e == null) return !1;
    this.init();
    const t = this.cell(e);
    return t ? t.ref.value : this.matches(this.currentRef.value, e);
  }
  hold(e) {
    this.init();
    const t = this.cell(e);
    if (t) {
      t.holders++;
      return;
    }
    const n = {
      ref: Pt(this.matches(this.current, e)),
      holders: 1
    };
    typeof e == "object" || typeof e == "function" ? (this.weak ?? (this.weak = /* @__PURE__ */ new WeakMap())).set(e, n) : (this.strong ?? (this.strong = /* @__PURE__ */ new Map())).set(e, n);
  }
  release(e) {
    const t = this.cell(e);
    !t || --t.holders > 0 || (typeof e == "object" || typeof e == "function" ? this.weak.delete(e) : this.strong.delete(e));
  }
  flip(e, t) {
    if (e == null) return;
    const n = this.cell(e);
    n && (n.ref.value = t);
  }
  /**
  * Moves the cells and refs from the current source to `next`.
  *
  * A reader that runs synchronously on a flip may change the source again, which calls this
  * again before the first call is done. That call only records its source: the running one
  * applies it once its own flips are out, so cells and refs always end on the latest source,
  * never on the one an interrupted call started with.
  */
  update(e) {
    if (this.queued = { next: e }, !this.updating) {
      this.updating = !0;
      try {
        let t;
        for (; t = this.queued; )
          this.queued = void 0, this.apply(t.next);
      } finally {
        this.updating = !1, this.queued = void 0;
      }
    }
  }
  apply(e) {
    const t = this.current;
    if (this.current = e, this.multiple) {
      const n = t ?? bu, l = e ?? bu;
      for (const a of n) l.has(a) || this.flip(a, !1);
      for (const a of l) n.has(a) || this.flip(a, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function vg(e) {
  return ef(new Qc(!1), e);
}
function ef(e, t, n) {
  const l = Zl();
  return e.pending = () => {
    let a = !1;
    const i = () => $e(t, (o) => {
      if (!a) {
        a = !0, e.start(o);
        return;
      }
      e.update(o), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    l ? l.run(i) : i();
  }, e;
}
var tf = class {
  constructor(e) {
    Qt(this, "key");
    this.selector = e;
  }
  read(e) {
    return this.set(e), this.selector.is(e);
  }
  set(e) {
    const t = this.key;
    e !== t && (e != null && this.selector.hold(e), t != null && this.selector.release(t), this.key = e);
  }
  release() {
    this.set(void 0);
  }
};
function mg(e, t) {
  const n = new tf(e);
  return Zl() && qa(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var pg = /* @__PURE__ */ qe({
  __name: "VisuallyHidden",
  props: {
    feature: {
      type: String,
      required: !1,
      default: "focusable"
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const t = e;
    function n(l) {
      const { name: a } = l;
      return (t.feature === "fully-hidden" || String(l["aria-hidden"]) === "true") && typeof a == "string" && a ? a : void 0;
    }
    return (l, a) => (f(), G(C(et), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": n(l.$attrs),
      "aria-hidden": e.feature === "fully-hidden" ? "true" : void 0,
      "data-hidden": e.feature === "fully-hidden" ? "" : void 0,
      tabindex: e.feature === "fully-hidden" ? "-1" : void 0,
      style: {
        position: "absolute",
        border: 0,
        width: "1px",
        height: "1px",
        padding: 0,
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        clipPath: "inset(50%)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        top: "-1px",
        left: "-1px"
      }
    }, {
      default: j(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label",
      "aria-hidden",
      "data-hidden",
      "tabindex"
    ]));
  }
}), hg = pg, gg = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "VisuallyHiddenInputBubble",
  props: {
    name: {
      type: String,
      required: !0
    },
    value: {
      type: null,
      required: !0
    },
    checked: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    required: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    feature: {
      type: String,
      required: !1,
      default: "fully-hidden"
    }
  },
  setup(e) {
    const t = e, { primitiveElement: n, currentElement: l } = el(), a = F(() => t.checked ?? t.value);
    return $e(a, (i, o) => {
      if (!l.value) return;
      const s = l.value, u = window.HTMLInputElement.prototype, d = t.checked === void 0 ? "value" : "checked", c = Object.getOwnPropertyDescriptor(u, d).set;
      if (c && i !== o) {
        const v = new Event("input", { bubbles: !0 }), m = new Event("change", { bubbles: !0 });
        c.call(s, i ?? ""), s.dispatchEvent(v), s.dispatchEvent(m);
      }
    }, { flush: "post" }), (i, o) => (f(), G(hg, ze({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), ku = gg, yg = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "VisuallyHiddenInput",
  props: {
    name: {
      type: String,
      required: !0
    },
    value: {
      type: null,
      required: !0
    },
    checked: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    required: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    feature: {
      type: String,
      required: !1,
      default: "fully-hidden"
    }
  },
  setup(e) {
    const t = e, n = F(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), l = F(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((a, i) => a !== null && typeof a == "object" ? Object.entries(a).map(([o, s]) => ({
      name: `${t.name}[${i}][${o}]`,
      value: s
    })) : {
      name: `${t.name}[${i}]`,
      value: a
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([a, i]) => ({
      name: `${t.name}[${a}]`,
      value: i
    })) : []);
    return (a, i) => n.value ? (f(), G(ku, ze({ key: e.name }, {
      ...t,
      ...a.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (f(!0), y(J, { key: 1 }, me(l.value, (o) => (f(), G(ku, ze({ key: o.name }, { ref_for: !0 }, {
      ...t,
      ...a.$attrs
    }, {
      name: o.name,
      value: o.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Xs = yg;
function di(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => Ml(l, t, n)) : Ml(e, t, n);
}
function Ml(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : zn(e, t);
}
const bg = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function ci(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!bg.has(l) || n && !Un(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [i, o] of e) if (!ci(i, t, n) || !ci(o, t, n)) return !1;
    return !0;
  }
  const a = l === "[object Object]" ? Object.values(e) : e;
  for (const i of a) if (!ci(i, t, n)) return !1;
  return !0;
}
function wu(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !Un(e)) return;
      const l = e == null ? void 0 : e[t];
      switch (typeof l) {
        case "undefined":
          return "k:u";
        case "string":
          return `k:s:${l}`;
        case "boolean":
          return `k:b:${l}`;
        case "bigint":
          return `k:i:${l}`;
        case "number":
          return Number.isNaN(l) ? void 0 : `k:d:${l}`;
        default:
          return l === null ? "k:n" : void 0;
      }
    }
    if (typeof e == "string") return `s:${e}`;
    try {
      return ci(e, /* @__PURE__ */ new Set(), n) ? `h:${as(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var kg = class {
  constructor(e, t) {
    Qt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Qt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !_t) return;
    const n = this.selector = new Qc(!0);
    ef(n, () => this.modelKeys(), (a) => {
      this.keyed.value = a !== null;
    });
    const l = n.pending;
    n.pending = () => {
      l(), this.keyed = Pt(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const l = wu(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new tf(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return di(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), di(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = wu(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), di(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const wg = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Cg(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Sg(e, t, n) {
  const l = Cg(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return wg[l];
}
const [uo, xg] = /* @__PURE__ */ Vt("ListboxRoot"), [$g, nf] = /* @__PURE__ */ Vt("ListboxHighlightScroll");
var Eg = /* @__PURE__ */ qe({
  __name: "ListboxRoot",
  props: {
    modelValue: {
      type: null,
      required: !1
    },
    defaultValue: {
      type: null,
      required: !1
    },
    multiple: {
      type: Boolean,
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: 0
    },
    orientation: {
      type: String,
      required: !1,
      default: "vertical"
    },
    dir: {
      type: String,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    selectionBehavior: {
      type: String,
      required: !1,
      default: "toggle"
    },
    highlightOnHover: {
      type: Boolean,
      required: !1
    },
    loop: {
      type: Boolean,
      required: !1
    },
    by: {
      type: [String, Function],
      required: !1
    },
    keepFocusOnValueChange: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "update:modelValue",
    "highlight",
    "entryFocus",
    "leave",
    "invalid"
  ],
  setup(e, { expose: t, emit: n }) {
    const l = e, a = n, { multiple: i, max: o, highlightOnHover: s, loop: u, orientation: d, disabled: r, selectionBehavior: c, dir: v } = nl(l), { getItems: m, getItem: p } = Ys({ isProvider: !0 }), { handleTypeaheadSearch: b } = bh(), { primitiveElement: w, currentElement: k } = el(), $ = dh(), x = _s(v), S = $g(null);
    nf({
      suppressHighlightScroll: A(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const L = Gs(k), T = A(), D = A(!1), q = A(!0), V = /* @__PURE__ */ Qn(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (i.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), H = new kg(() => V.value, l.by), ne = Uc({ modelValue: () => V.value });
    function Q(ae) {
      return !i.value || !o.value || ae.length <= o.value ? !1 : (a("invalid", ae[o.value]), !0);
    }
    function oe(ae) {
      if (l.multiple) {
        const pe = Array.isArray(V.value) ? [...V.value] : [], fe = pe.findIndex((Re) => Ml(Re, ae, l.by));
        if (l.selectionBehavior === "toggle" && fe === -1 && Q([...pe, ae])) return !1;
        D.value = !0, l.selectionBehavior === "toggle" ? (fe === -1 ? pe.push(ae) : pe.splice(fe, 1), V.value = pe) : (V.value = [ae], T.value = ae);
      } else
        D.value = !0, l.selectionBehavior === "toggle" && Ml(V.value, ae, l.by) ? V.value = void 0 : V.value = ae;
      return setTimeout(() => {
        D.value = !1;
      }, 1), !0;
    }
    const Y = A(null), _ = vg(() => Y.value), ie = A(null), U = A(!1), I = A(!1);
    let P = 0, E;
    const O = /* @__PURE__ */ si(), le = /* @__PURE__ */ si(), je = /* @__PURE__ */ si();
    function Le() {
      return m().map((ae) => ae.ref);
    }
    function xe(ae, pe = !0, fe) {
      if (!ae) return;
      Y.value = ae;
      const Re = (S == null ? void 0 : S.suppressHighlightScroll.value) ?? !1;
      (fe ?? q.value) && (Re ? Y.value.focus({ preventScroll: !0 }) : Y.value.focus()), Re ? S == null || S.onHighlightScrollRequest(pe ? () => {
        const _e = Y.value;
        _e != null && _e.isConnected && _e.scrollIntoView({ block: "nearest" });
      } : void 0) : pe && Y.value.scrollIntoView({ block: "nearest" });
      const De = p(ae);
      a("highlight", De);
    }
    function Ye() {
      P++, E = void 0;
    }
    function Oe(ae) {
      var W;
      if (P !== ae) return;
      const pe = E;
      if (!pe || pe.token !== ae) return;
      E = void 0;
      const fe = k.value, Re = Ct(), De = !Re || Re === document.body || Re === document.documentElement, _e = !!pe.activeElement && pe.selectedElement.contains(pe.activeElement);
      if (U.value || r.value || !q.value || !(fe != null && fe.isConnected) || !De || !_e || pe.selectedElement.isConnected || Y.value && Y.value !== pe.selectedElement) return;
      const Xe = m(), ft = pe.candidates.findIndex((te) => te.ref === pe.selectedElement);
      if (ft === -1) return;
      (ie.value === pe.selectedElement || !((W = ie.value) != null && W.isConnected)) && (ie.value = null);
      const $t = (te) => {
        const he = Xe.find((X) => Ml(X.value, te.value, l.by));
        return he != null && he.ref.isConnected ? he : void 0;
      }, He = [...pe.candidates.slice(ft + 1), ...pe.candidates.slice(0, ft).reverse()];
      let vt;
      for (const te of He) {
        const he = $t(te);
        if (he) {
          vt = he;
          break;
        }
      }
      vt && xe(vt.ref);
    }
    function Pe(ae, pe) {
      const fe = ++P;
      E = void 0;
      const Re = Ct(), De = !!Re && ae.contains(Re), _e = De && !U.value && !r.value && q.value && (ae != null && ae.isConnected) ? m(!0) : [], Xe = De && _e.some(($t) => $t.ref === ae) ? {
        token: fe,
        selectedElement: ae,
        candidates: _e.map(($t) => ({
          ref: $t.ref,
          value: $t.value
        })),
        activeElement: Re
      } : void 0;
      if (!pe()) {
        P === fe && (E = void 0, xe(ae));
        return;
      }
      if (P !== fe) return;
      const ft = Ct() !== Re;
      ft || xe(ae), Xe && !ft && P === fe && (E = Xe, rt(() => Oe(fe)));
    }
    function ge(ae, pe = {}) {
      const fe = pe.focus === !1 ? !1 : void 0;
      if (U.value) je.trigger({
        value: ae,
        focus: fe
      });
      else {
        const Re = m().find((De) => Ml(De.value, ae, l.by));
        Re && xe(Re.ref, !0, fe);
      }
    }
    function ue(ae) {
      if (Y.value && Y.value.isConnected) {
        if (ae.ctrlKey || ae.metaKey || ae.altKey) return;
        ae.preventDefault(), ae.stopPropagation(), I.value || Y.value.click();
      }
    }
    function ve(ae) {
      if (q.value) {
        if (D.value = !0, U.value) le.trigger(ae);
        else {
          const pe = ae.altKey || ae.ctrlKey || ae.metaKey;
          if (pe && ae.key === "a" && i.value) {
            const fe = m(), Re = fe.map((_e) => _e.value);
            ae.preventDefault(), Q(Re) || (V.value = [...Re]);
            const De = fe.at(-1);
            De && xe(De.ref);
          } else if (!pe && ae.key.length === 1) {
            const fe = b(ae.key, m());
            fe && xe(fe);
          }
        }
        setTimeout(() => {
          D.value = !1;
        }, 1);
      }
    }
    function R() {
      I.value = !0;
    }
    function B() {
      rt(() => {
        I.value = !1;
      });
    }
    function ee() {
      rt(() => {
        const ae = new KeyboardEvent("keydown", { key: "PageUp" });
        be(ae);
      });
    }
    function ce(ae) {
      Ye();
      const pe = Y.value;
      pe != null && pe.isConnected && (ie.value = pe), Y.value = null, a("leave", ae);
    }
    async function se(ae) {
      const pe = ae.relatedTarget || ae.target;
      await rt();
      const fe = k.value;
      Y.value && fe && !fe.contains(pe) && !fe.contains(Ct()) && ce(ae);
    }
    function re(ae) {
      var fe, Re;
      Ye();
      const pe = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((fe = ae.currentTarget) == null || fe.dispatchEvent(pe), a("entryFocus", pe), !pe.defaultPrevented)
        if (ie.value) xe(ie.value);
        else {
          const De = (Re = Le()) == null ? void 0 : Re[0];
          xe(De);
        }
    }
    function ke(ae) {
      const pe = m(!0).map((_e) => _e.ref), fe = ae === "next" ? pe.at(-1) : pe[0];
      if (!fe) return !1;
      const Re = Number(fe.getAttribute("aria-posinset")), De = Number(fe.getAttribute("aria-setsize"));
      return ae === "next" ? Re === De : Re === 1;
    }
    function be(ae) {
      const pe = Sg(ae, d.value, x.value);
      if (!pe) return;
      let fe = Le();
      if (Y.value) {
        if (pe === "last") fe.reverse();
        else if (pe === "prev" || pe === "next") {
          pe === "prev" && fe.reverse();
          const Re = fe.indexOf(Y.value), De = u.value && Re === fe.length - 1;
          if (De && U.value) {
            if (ke(pe)) {
              const _e = pe === "next" ? $.HOME : $.END;
              return le.trigger(new KeyboardEvent("keydown", {
                key: _e,
                shiftKey: ae.shiftKey
              }));
            }
            fe = [];
          } else fe = De ? fe.slice(0, 1) : fe.slice(Re + 1);
        }
        ye(ae, fe[0]);
      }
      if (fe.length) {
        const Re = !Y.value && pe === "prev" ? fe.length - 1 : 0;
        xe(fe[Re]);
      }
      if (U.value) return le.trigger(ae);
    }
    function ye(ae, pe) {
      var Re, De, _e;
      if (!(U.value || l.selectionBehavior !== "replace" || !i.value || !Array.isArray(V.value) || (ae.altKey || ae.ctrlKey || ae.metaKey) && !ae.shiftKey) && ae.shiftKey) {
        const Xe = m().filter((He) => He.ref.dataset.disabled !== "");
        let ft = (Re = Xe.find((He) => He.ref === pe)) == null ? void 0 : Re.value;
        if (ae.key === $.END ? ft = (De = Xe.at(-1)) == null ? void 0 : De.value : ae.key === $.HOME && (ft = (_e = Xe[0]) == null ? void 0 : _e.value), ft === void 0 || T.value === void 0) return;
        const $t = pp(Xe.map((He) => He.value), T.value, ft);
        Q($t) || (V.value = $t);
      }
    }
    function de(ae, pe = !0) {
      return Te(ae, pe, !1);
    }
    async function Te(ae, pe, fe, Re) {
      if (_t && (await rt(), !(Re != null && Re())))
        if (U.value) O.trigger({
          event: ae,
          scroll: pe,
          keepFocus: fe,
          isStale: Re
        });
        else {
          const De = Le(), _e = De.find((ft) => ft.dataset.state === "checked"), Xe = pe ? void 0 : !1;
          _e ? xe(_e, pe, Xe) : De.length && xe(De[0], pe, Xe);
        }
    }
    let Se = !1, Me = 0;
    $e(V, () => {
      var ae;
      if (!D.value) {
        const pe = Se;
        Se = !0;
        const fe = pe && !!l.keepFocusOnValueChange && !((ae = k.value) != null && ae.contains(Ct())), Re = l.keepFocusOnValueChange ? ++Me : void 0, De = Re === void 0 ? void 0 : () => Re !== Me;
        rt(() => {
          De != null && De() || Te(void 0, pe && !fe, fe, De);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: Y,
      highlightItem: ge,
      highlightFirstItem: ee,
      highlightSelected: de,
      getItems: m
    });
    const Ae = xg({
      modelValue: V,
      onValueChange: oe,
      onSelection: Pe,
      multiple: i,
      max: o,
      exceedsMax: Q,
      orientation: d,
      dir: x,
      disabled: r,
      highlightOnHover: s,
      loop: u,
      highlightedElement: Y,
      highlight: _,
      selection: H,
      isVirtual: U,
      virtualFocusHook: O,
      virtualKeydownHook: le,
      virtualHighlightHook: je,
      by: l.by,
      firstValue: T,
      selectionBehavior: c,
      focusable: q,
      onLeave: ce,
      onEnter: re,
      changeHighlight: xe,
      onKeydownEnter: ue,
      onKeydownNavigation: be,
      onKeydownTypeAhead: ve,
      onCompositionStart: R,
      onCompositionEnd: B,
      highlightFirstItem: ee
    });
    return ta("listbox", Ae, l, k), (ae, pe) => (f(), G(C(et), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: C(x),
      "data-disabled": C(r) ? "" : void 0,
      onPointerleave: ce,
      onFocusout: se
    }, {
      default: j(() => [Ce(ae.$slots, "default", wl(ll(C(ne)()))), C(L) && e.name ? (f(), G(C(Xs), {
        key: 0,
        name: e.name,
        value: C(V),
        disabled: C(r),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : M("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Og = Eg, Ig = /* @__PURE__ */ qe({
  __name: "ListboxContent",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const { CollectionSlot: t } = Ys(), n = uo(), l = wc(!1, 10), a = F(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, o) => (f(), G(C(t), null, {
      default: j(() => [N(C(et), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: a.value,
        "aria-orientation": C(n).orientation.value,
        "aria-multiselectable": !!C(n).multiple.value,
        "data-orientation": C(n).orientation.value,
        onMousedown: o[0] || (o[0] = Ue((s) => l.value = !0, ["left"])),
        onFocus: o[1] || (o[1] = (s) => {
          C(l) || C(n).onEnter(s);
        }),
        onKeydown: [
          o[2] || (o[2] = xt((s) => {
            C(n).orientation.value === "vertical" && (s.key === "ArrowLeft" || s.key === "ArrowRight") || C(n).orientation.value === "horizontal" && (s.key === "ArrowUp" || s.key === "ArrowDown") || (s.preventDefault(), C(n).focusable.value && C(n).onKeydownNavigation(s));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          xt(C(n).onKeydownEnter, ["enter"]),
          C(n).onKeydownTypeAhead
        ]
      }, {
        default: j(() => [Ce(i.$slots, "default")]),
        _: 3
      }, 8, [
        "as",
        "as-child",
        "tabindex",
        "aria-orientation",
        "aria-multiselectable",
        "data-orientation",
        "onKeydown"
      ])]),
      _: 3
    }));
  }
}), Ag = Ig, Pg = /* @__PURE__ */ qe({
  __name: "ListboxFilter",
  props: {
    modelValue: {
      type: String,
      required: !1
    },
    autoFocus: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "input"
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, a = /* @__PURE__ */ Qn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = uo(), { primitiveElement: o, currentElement: s } = el(), u = F(() => n.disabled || i.disabled.value || !1), d = A();
    tc(() => {
      var x;
      return d.value = (x = i.highlightedElement.value) == null ? void 0 : x.id;
    }), Qe(() => {
      i.focusable.value = !1, setTimeout(() => {
        var x;
        n.autoFocus && ((x = s.value) == null || x.focus());
      }, 1);
    }), It(() => {
      i.focusable.value = !0;
    });
    const { isComposing: r, shouldDeferInput: c, handleCompositionStart: v, handleCompositionUpdate: m, handleCompositionEnd: p } = Ec((x) => {
      a.value = x.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function b() {
      i.onCompositionStart(), v();
    }
    function w(x) {
      c.value || (a.value = x.target.value, i.highlightFirstItem());
    }
    function k(x) {
      r.value || (x.preventDefault(), i.onKeydownNavigation(x));
    }
    function $(x) {
      r.value || i.onKeydownEnter(x);
    }
    return (x, S) => (f(), G(C(et), {
      ref_key: "primitiveElement",
      ref: o,
      as: e.as,
      "as-child": e.asChild,
      value: C(a),
      disabled: u.value ? "" : void 0,
      "data-disabled": u.value ? "" : void 0,
      "aria-disabled": u.value ?? void 0,
      "aria-activedescendant": d.value,
      type: "text",
      onKeydown: [xt(k, [
        "down",
        "up",
        "home",
        "end"
      ]), xt($, ["enter"])],
      onInput: w,
      onCompositionstart: b,
      onCompositionupdate: C(m),
      onCompositionend: C(p)
    }, {
      default: j(() => [Ce(x.$slots, "default", { modelValue: C(a) })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "value",
      "disabled",
      "data-disabled",
      "aria-disabled",
      "aria-activedescendant",
      "onCompositionupdate",
      "onCompositionend"
    ]));
  }
}), Tg = Pg;
const [DA, Vg] = /* @__PURE__ */ Vt("ListboxGroup");
var Rg = /* @__PURE__ */ qe({
  __name: "ListboxGroup",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, n = Vg({ id: Pn(void 0, "reka-listbox-group") });
    return (l, a) => (f(), G(C(et), ze({ role: "group" }, t, { "aria-labelledby": C(n).id }), {
      default: j(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), qg = Rg;
const Mg = "listbox.select", [Dg, Ng] = /* @__PURE__ */ Vt("ListboxItem");
var Lg = /* @__PURE__ */ qe({
  __name: "ListboxItem",
  props: {
    value: {
      type: null,
      required: !0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "div"
    }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = Pn(void 0, "reka-listbox-item"), { CollectionItem: i } = Ys(), { forwardRef: o, currentElement: s } = nt(), u = uo();
    Tc(u, n, s);
    const d = F(u.highlight ? mg(u.highlight, () => s.value) : () => s.value != null && s.value === u.highlightedElement.value), r = u.selection, c = r == null ? void 0 : r.createHold();
    c && qa(() => c.release());
    const v = F(() => r ? r.isSelected(n.value, c) : di(u.modelValue.value, n.value, u.by)), m = F(() => u.disabled.value || n.disabled);
    Kt(() => {
      !u.isVirtual.value && u.highlightedElement.value === s.value && (u.highlightedElement.value = null);
    });
    async function p(w) {
      if (l("select", w), w != null && w.defaultPrevented) return;
      const k = s.value;
      k && !m.value && w && u.onSelection(k, () => u.onValueChange(n.value));
    }
    function b(w) {
      const k = {
        originalEvent: w,
        value: n.value
      };
      Hs(Mg, p, k);
    }
    return Ng({ isSelected: v }), (w, k) => (f(), G(C(i), { value: e.value }, {
      default: j(() => [Us([
        d.value,
        v.value,
        m.value,
        C(u).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => N(C(et), ze({ id: C(a) }, w.$attrs, {
        ref: C(o),
        role: "option",
        tabindex: C(u).focusable.value ? d.value ? "0" : "-1" : -1,
        "aria-selected": v.value,
        "aria-disabled": m.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: m.value ? "" : void 0,
        "data-disabled": m.value ? "" : void 0,
        "data-highlighted": d.value ? "" : void 0,
        "data-state": v.value ? "checked" : "unchecked",
        onClick: b,
        onKeydown: xt(Ue(b, ["prevent"]), ["space"]),
        onPointermove: k[0] || (k[0] = () => {
          C(u).highlightedElement.value !== C(s) && C(u).highlightOnHover.value && C(u).changeHighlight(C(s), !1, !1);
        })
      }), {
        default: j(() => [Ce(w.$slots, "default", { selected: v.value })]),
        _: 3
      }, 16, [
        "id",
        "tabindex",
        "aria-selected",
        "aria-disabled",
        "as",
        "as-child",
        "disabled",
        "data-disabled",
        "data-highlighted",
        "data-state",
        "onKeydown"
      ]), k, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), Fg = Lg, Bg = /* @__PURE__ */ qe({
  __name: "ListboxItemIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const { forwardRef: t } = nt(), n = Dg();
    return (l, a) => (f(), G(C(Fa), { present: e.forceMount || C(n).isSelected.value }, {
      default: j(() => [N(C(et), {
        ref: C(t),
        "aria-hidden": "true",
        "data-state": C(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: j(() => [Ce(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Ug = Bg;
const lf = /* @__PURE__ */ Vt("PopperRoot"), Cu = /* @__PURE__ */ new Map();
function af(e) {
  let t = Cu.get(e);
  return t || (t = /* @__PURE__ */ Vt(`PopperRoot (${e})`), Cu.set(e, t)), t;
}
function of(e) {
  return (e ? af(e) : lf)[0]();
}
function jg(e, t) {
  lf[1](e), t && af(t)[1](e);
}
var zg = /* @__PURE__ */ qe({
  __name: "PopperAnchor",
  props: {
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    scope: {
      type: String,
      required: !1
    }
  },
  setup(e) {
    const t = e, { forwardRef: n, currentElement: l } = nt(), a = of(t.scope);
    return ec(() => {
      a.onAnchorChange(t.reference ?? l.value);
    }), (i, o) => (f(), G(C(et), {
      ref: C(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: j(() => [Ce(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Hg = zg;
const [NA, Wg] = /* @__PURE__ */ Vt("PopperContent");
function Kg(e) {
  return e !== null;
}
function _g(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var k, $, x;
      const { placement: n, rects: l, middlewareData: a } = t, o = ((k = a.arrow) == null ? void 0 : k.centerOffset) !== 0, s = o ? 0 : e.arrowWidth, u = o ? 0 : e.arrowHeight, [d, r] = vs(n), c = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[r], v = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[r], m = ((($ = a.arrow) == null ? void 0 : $.x) ?? 0) + s / 2, p = (((x = a.arrow) == null ? void 0 : x.y) ?? 0) + u / 2;
      let b = "", w = "";
      return d === "bottom" ? (b = o ? c : `${m}px`, w = `${-u}px`) : d === "top" ? (b = o ? c : `${m}px`, w = `${l.floating.height + u}px`) : d === "right" ? (b = `${-u}px`, w = o ? v : `${p}px`) : d === "left" && (b = `${l.floating.width + u}px`, w = o ? v : `${p}px`), { data: {
        x: b,
        y: w
      } };
    }
  };
}
function vs(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Gg = ["top", "right", "bottom", "left"], yl = Math.min, Hn = Math.max, Pi = Math.round, Ya = Math.floor, Wn = (e) => ({
  x: e,
  y: e
}), Jg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Zs(e, t, n) {
  return Hn(e, yl(t, n));
}
function Tn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function bl(e) {
  return e.split("-")[0];
}
function na(e) {
  return e.split("-")[1];
}
function Qs(e) {
  return e === "x" ? "y" : "x";
}
function Ti(e) {
  return e === "y" ? "height" : "width";
}
function on(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function er(e) {
  return Qs(on(e));
}
function Yg(e, t, n) {
  n === void 0 && (n = !1);
  const l = na(e), a = er(e), i = Ti(a);
  let o = a === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (o = Vi(o)), [o, Vi(o)];
}
function Xg(e) {
  const t = Vi(e);
  return [ms(e), t, ms(t)];
}
function ms(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Zg(e, t, n) {
  return on(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Qg(e, t, n, l) {
  const a = na(e);
  let i = Zg(e, n === "start", l);
  return a && (i = i.map((o) => o + "-" + a), t && (i = i.concat(i.map(ms)))), i;
}
function Vi(e) {
  const t = bl(e);
  return Jg[t] + e.slice(t.length);
}
function ey(e) {
  var t, n, l, a;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (a = e.left) != null ? a : 0
  };
}
function sf(e) {
  return typeof e != "number" ? ey(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Ri(e) {
  const {
    x: t,
    y: n,
    width: l,
    height: a
  } = e;
  return {
    width: l,
    height: a,
    top: n,
    left: t,
    right: t + l,
    bottom: n + a,
    x: t,
    y: n
  };
}
function Su(e, t, n) {
  let {
    reference: l,
    floating: a
  } = e;
  const i = on(t), o = er(t), s = Ti(i), u = Ti(o), d = bl(t), r = na(t), c = l[u] / 2 - a[u] / 2;
  return {
    [i]: d === "top" || d === "left" ? l[i] - a[s] : l[i] + l[s],
    [o]: l[o] + l[u] / 2 - a[u] / 2 + (r ? c * (r === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function ty(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: l,
    y: a,
    platform: i,
    rects: o,
    elements: s,
    strategy: u
  } = e, {
    boundary: d = "clippingAncestors",
    rootBoundary: r = "viewport",
    elementContext: c = "floating",
    altBoundary: v = !1,
    padding: m = 0
  } = Tn(t, e), p = sf(m), w = s[v ? c === "floating" ? "reference" : "floating" : c], k = Ri(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: d,
    rootBoundary: r,
    strategy: u
  })), $ = c === "floating" ? {
    x: l,
    y: a,
    width: o.floating.width,
    height: o.floating.height
  } : o.reference, x = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), S = Ri(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: $,
    offsetParent: x,
    strategy: u
  }) : $), L = $.width ? S.width / $.width : 0, T = $.height ? S.height / $.height : 0, D = await (i.isElement == null ? void 0 : i.isElement(x)) && await (i.getScale == null ? void 0 : i.getScale(x)) || {
    x: L || T || 1,
    y: T || L || 1
  };
  return {
    top: (k.top - S.top + p.top) / D.y,
    bottom: (S.bottom - k.bottom + p.bottom) / D.y,
    left: (k.left - S.left + p.left) / D.x,
    right: (S.right - k.right + p.right) / D.x
  };
}
const ny = 50, ly = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: a = "absolute",
    middleware: i = [],
    platform: o
  } = n, s = o.detectOverflow ? o : {
    ...o,
    detectOverflow: ty
  }, u = await (o.isRTL == null ? void 0 : o.isRTL(t));
  let d = await o.getElementRects({
    reference: e,
    floating: t,
    strategy: a
  }), {
    x: r,
    y: c
  } = Su(d, l, u), v = l, m = 0;
  const p = {};
  for (let b = 0; b < i.length; b++) {
    const w = i[b];
    if (!w)
      continue;
    const {
      name: k,
      fn: $
    } = w, {
      x,
      y: S,
      data: L,
      reset: T
    } = await $({
      x: r,
      y: c,
      initialPlacement: l,
      placement: v,
      strategy: a,
      middlewareData: p,
      rects: d,
      platform: s,
      elements: {
        reference: e,
        floating: t
      }
    });
    r = x ?? r, c = S ?? c, p[k] = {
      ...p[k],
      ...L
    }, T && m < ny && (m++, typeof T == "object" && (T.placement && (v = T.placement), T.rects && (d = T.rects === !0 ? await o.getElementRects({
      reference: e,
      floating: t,
      strategy: a
    }) : T.rects), {
      x: r,
      y: c
    } = Su(d, v, u)), b = -1);
  }
  return {
    x: r,
    y: c,
    placement: v,
    strategy: a,
    middlewareData: p
  };
}, ay = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: l,
      platform: a,
      elements: i,
      middlewareData: o
    } = t, {
      element: s,
      padding: u = 0
    } = Tn(e, t) || {};
    if (s == null)
      return {};
    const d = sf(u), r = er(n), c = Ti(r), v = await a.getDimensions(s), m = r === "y", p = m ? "top" : "left", b = m ? "bottom" : "right", w = m ? "clientHeight" : "clientWidth", k = l.reference[c] + l.reference[r] - t[r] - l.floating[c], $ = t[r] - l.reference[r], x = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(s));
    let S = x ? x[w] : 0;
    (!S || !await (a.isElement == null ? void 0 : a.isElement(x))) && (S = i.floating[w] || l.floating[c]);
    const L = k / 2 - $ / 2, T = S / 2 - v[c] / 2 - 1, D = yl(d[p], T), q = yl(d[b], T), V = S - v[c] - q, H = S / 2 - v[c] / 2 + L, ne = Zs(D, H, V), Q = !o.arrow && na(n) != null && H !== ne && l.reference[c] / 2 - (H < D ? D : q) - v[c] / 2 < 0, oe = Q ? H < D ? H - D : H - V : 0;
    return {
      [r]: t[r] + oe,
      data: {
        [r]: ne,
        centerOffset: H - ne - oe,
        ...Q && {
          alignmentOffset: oe
        }
      },
      reset: Q
    };
  }
}), iy = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, l;
      const {
        placement: a,
        middlewareData: i,
        rects: o,
        initialPlacement: s,
        platform: u,
        elements: d
      } = t, {
        mainAxis: r = !0,
        crossAxis: c = !0,
        fallbackPlacements: v,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: p = "none",
        flipAlignment: b = !0,
        ...w
      } = Tn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const k = bl(a), $ = on(s), x = bl(s) === s, S = await (u.isRTL == null ? void 0 : u.isRTL(d.floating)), L = v || (x || !b ? [Vi(s)] : Xg(s)), T = p !== "none";
      !v && T && L.push(...Qg(s, b, p, S));
      const D = [s, ...L], q = await u.detectOverflow(t, w), V = [];
      let H = ((l = i.flip) == null ? void 0 : l.overflows) || [];
      if (r && V.push(q[k]), c) {
        const Y = Yg(a, o, S);
        V.push(q[Y[0]], q[Y[1]]);
      }
      if (H = [...H, {
        placement: a,
        overflows: V
      }], !V.every((Y) => Y <= 0)) {
        var ne, Q;
        const Y = (((ne = i.flip) == null ? void 0 : ne.index) || 0) + 1, _ = D[Y];
        if (_ && (!(c === "alignment" ? $ !== on(_) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        H.every((I) => on(I.placement) === $ ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: Y,
              overflows: H
            },
            reset: {
              placement: _
            }
          };
        let ie = (Q = H.filter((U) => U.overflows[0] <= 0).sort((U, I) => U.overflows[1] - I.overflows[1])[0]) == null ? void 0 : Q.placement;
        if (!ie)
          if (m === "bestFit") {
            var oe;
            ie = (oe = H.filter((U) => {
              const I = on(U.placement);
              return !T || I === $ || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              I === "y";
            }).map((U) => [U.placement, U.overflows.reduce((I, P) => I + (P > 0 ? P : 0), 0)]).sort((U, I) => U[1] - I[1])[0]) == null ? void 0 : oe[0];
          } else m === "initialPlacement" && (ie = s);
        if (a !== ie)
          return {
            reset: {
              placement: ie
            }
          };
      }
      return {};
    }
  };
};
function oy(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function sy(e) {
  return Gg.some((t) => e[t] >= 0);
}
const ry = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: l
      } = t, {
        strategy: a = "referenceHidden",
        ...i
      } = Tn(e, t), o = a === "escaped", s = await l.detectOverflow(t, {
        ...i,
        ...o ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), u = oy(s, o ? n.floating : n.reference);
      return {
        data: {
          [a + "Offsets"]: u,
          [a]: sy(u)
        }
      };
    }
  };
}, rf = /* @__PURE__ */ new Set(["left", "top"]);
async function uy(e, t) {
  const {
    placement: n,
    platform: l,
    elements: a
  } = e, i = await (l.isRTL == null ? void 0 : l.isRTL(a.floating)), o = bl(n), s = na(n), u = on(n) === "y", d = rf.has(o) ? -1 : 1, r = i && u ? -1 : 1, c = Tn(t, e);
  let v, m = 0, p;
  return typeof c == "number" ? v = c : (v = c.mainAxis || 0, m = c.crossAxis || 0, p = c.alignmentAxis), s && typeof p == "number" && (m = s === "end" ? p * -1 : p), u ? {
    x: m * r,
    y: v * d
  } : {
    x: v * d,
    y: m * r
  };
}
const dy = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, l;
      const {
        x: a,
        y: i,
        placement: o,
        middlewareData: s
      } = t, u = await uy(t, e);
      return o === ((n = s.offset) == null ? void 0 : n.placement) && (l = s.arrow) != null && l.alignmentOffset ? {} : {
        x: a + u.x,
        y: i + u.y,
        data: {
          ...u,
          placement: o
        }
      };
    }
  };
}, cy = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: l,
        placement: a,
        platform: i
      } = t, {
        mainAxis: o = !0,
        crossAxis: s = !1,
        limiter: u = {
          fn: (k) => {
            let {
              x: $,
              y: x
            } = k;
            return {
              x: $,
              y: x
            };
          }
        },
        ...d
      } = Tn(e, t), r = await i.detectOverflow(t, d), c = on(a), v = Qs(c);
      let m = t[v], p = t[c];
      const b = (k, $) => Zs($ + r[k === "y" ? "top" : "left"], $, $ - r[k === "y" ? "bottom" : "right"]);
      o && (m = b(v, m)), s && (p = b(c, p));
      const w = u.fn({
        ...t,
        [v]: m,
        [c]: p
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - l,
          enabled: {
            [v]: o,
            [c]: s
          }
        }
      };
    }
  };
}, fy = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: l,
        middlewareData: a
      } = t, {
        offset: i = 0,
        mainAxis: o = !0,
        crossAxis: s = !0
      } = Tn(e, t), u = on(n), d = Qs(u);
      let r = t[d], c = t[u];
      const v = Tn(i, t), {
        mainAxis: m = 0,
        crossAxis: p = 0
      } = typeof v == "number" ? {
        mainAxis: v
      } : v;
      if (o) {
        const w = d === "y" ? "height" : "width", k = l.reference[d] - l.floating[w] + m, $ = l.reference[d] + l.reference[w] - m;
        r < k ? r = k : r > $ && (r = $);
      }
      if (s) {
        var b;
        const w = d === "y" ? "width" : "height", k = rf.has(bl(n)), $ = ((b = a.offset) == null ? void 0 : b[u]) || 0, x = l.reference[u] - l.floating[w] + (k ? $ : p), S = l.reference[u] + l.reference[w] + (k ? -p : $);
        c < x ? c = x : c > S && (c = S);
      }
      return {
        [d]: r,
        [u]: c
      };
    }
  };
}, vy = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: l,
        platform: a,
        elements: i
      } = t, {
        apply: o = () => {
        },
        ...s
      } = Tn(e, t), u = await a.detectOverflow(t, s), d = bl(n), r = na(n), c = on(n) === "y", {
        width: v,
        height: m
      } = l.floating;
      let p, b;
      c ? (p = d, b = r === (await (a.isRTL == null ? void 0 : a.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (b = d, p = r === "end" ? "top" : "bottom");
      const w = m - u.top - u.bottom, k = v - u.left - u.right, $ = yl(m - u[p], w), x = yl(v - u[b], k), S = t.middlewareData.shift, L = !S;
      let T = $, D = x;
      S != null && S.enabled.x && (D = k), S != null && S.enabled.y && (T = w), L && !r && (c ? D = v - 2 * Hn(u.left, u.right) : T = m - 2 * Hn(u.top, u.bottom)), await o({
        ...t,
        availableWidth: D,
        availableHeight: T
      });
      const q = await a.getDimensions(i.floating);
      return v !== q.width || m !== q.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function co() {
  return typeof window < "u";
}
function la(e) {
  return tr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Yt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function kn(e) {
  var t;
  return (t = (tr(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function tr(e) {
  return co() ? e instanceof Node || e instanceof Yt(e).Node : !1;
}
function ln(e) {
  return co() ? e instanceof Element || e instanceof Yt(e).Element : !1;
}
function il(e) {
  return co() ? e instanceof HTMLElement || e instanceof Yt(e).HTMLElement : !1;
}
function xu(e) {
  return !co() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Yt(e).ShadowRoot;
}
function fo(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: a
  } = fn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && a !== "inline" && a !== "contents";
}
function my(e) {
  return /^(table|td|th)$/.test(la(e));
}
const Mo = [":popover-open", ":modal"];
function vo(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < Mo.length; )
    try {
      if (e.matches(Mo[t]))
        return !0;
      t++;
    } catch {
      Mo.splice(t, 1);
    }
  return !1;
}
const py = /transform|translate|scale|rotate|perspective|filter/, hy = /paint|layout|strict|content/, ul = (e) => !!e && e !== "none";
let Do;
function nr(e) {
  const t = ln(e) ? fn(e) : e;
  return ul(t.transform) || ul(t.translate) || ul(t.scale) || ul(t.rotate) || ul(t.perspective) || !lr() && (ul(t.backdropFilter) || ul(t.filter)) || py.test(t.willChange || "") || hy.test(t.contain || "");
}
function gy(e) {
  let t = kl(e);
  for (; il(t) && !Gl(t); ) {
    if (nr(t))
      return t;
    if (vo(t))
      return null;
    t = kl(t);
  }
  return null;
}
function lr() {
  return Do == null && (Do = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Do;
}
function Gl(e) {
  return /^(html|body|#document)$/.test(la(e));
}
function fn(e) {
  return Yt(e).getComputedStyle(e);
}
function ar(e) {
  return ln(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function kl(e) {
  if (la(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    xu(e) && e.host || // Fallback.
    kn(e)
  );
  return xu(t) ? t.host : t;
}
function uf(e) {
  const t = kl(e);
  return Gl(t) ? (e.ownerDocument || e).body || kn(e) : il(t) && fo(t) ? t : uf(t);
}
function Jl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const a = uf(e), i = a === ((l = e.ownerDocument) == null ? void 0 : l.body) || a === kn(e), o = Yt(a);
  if (i) {
    const s = ps(o);
    return t.concat(
      o,
      o.visualViewport || [],
      // A template content document has neither a body nor a document element.
      a && fo(a) ? a : [],
      s && n ? Jl(s) : []
    );
  } else
    return t.concat(a, Jl(a, [], n));
}
function ps(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function df(e) {
  const t = fn(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const a = il(e), i = a ? e.offsetWidth : n, o = a ? e.offsetHeight : l, s = Pi(n) !== i || Pi(l) !== o;
  return s && (n = i, l = o), {
    width: n,
    height: l,
    $: s
  };
}
function ir(e) {
  return ln(e) ? e : e.contextElement;
}
function Ta(e) {
  const t = ir(e);
  if (!il(t))
    return Wn(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: a,
    $: i
  } = df(t), o = (i ? Pi(n.width) : n.width) / l, s = (i ? Pi(n.height) : n.height) / a;
  return {
    x: o && Number.isFinite(o) ? o : 1,
    y: s && Number.isFinite(s) ? s : 1
  };
}
const yy = /* @__PURE__ */ Wn(0);
function cf(e) {
  const t = Yt(e);
  return !lr() || !t.visualViewport ? yy : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function by(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Yt(e);
}
function Va(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const a = e.getBoundingClientRect(), i = ir(e), o = t && (!l || ln(l)) ? Ta(l || e) : Wn(1), s = by(i, n, l) ? cf(i) : Wn(0);
  let u = (a.left + s.x) / o.x, d = (a.top + s.y) / o.y, r = a.width / o.x, c = a.height / o.y;
  if (i && l) {
    const v = Yt(i), m = ln(l) ? Yt(l) : l;
    let p = v, b = ps(p);
    for (; b && m !== p; ) {
      const w = Ta(b), k = b.getBoundingClientRect(), $ = fn(b), x = k.left + (b.clientLeft + parseFloat($.paddingLeft)) * w.x, S = k.top + (b.clientTop + parseFloat($.paddingTop)) * w.y;
      u *= w.x, d *= w.y, r *= w.x, c *= w.y, u += x, d += S, p = Yt(b), b = ps(p);
    }
  }
  return Ri({
    width: r,
    height: c,
    x: u,
    y: d
  });
}
function qi(e) {
  return e.currentCSSZoom || 1;
}
function mo(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ff(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - mo(e, n), a = n.top + t.scrollTop;
  return {
    x: l,
    y: a
  };
}
function ky(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: a
  } = e;
  const i = a === "fixed", o = kn(l);
  if (l === o)
    return n;
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Wn(1), d = 0, r = 0;
  const c = il(l);
  if ((c || !i) && ((la(l) !== "body" || fo(o)) && (s = ar(l)), c)) {
    const m = Va(l);
    u = Ta(l), d = m.x + l.clientLeft * u.x, r = m.y + l.clientTop * u.y;
  }
  const v = !c && !i ? ff(o, s) : Wn(0);
  return !ln(l) && t && (u = Wn(qi(t.floating))), {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - s.scrollLeft * (c ? u.x : 1) + d + v.x,
    y: n.y * u.y - s.scrollTop * (c ? u.y : 1) + r + v.y
  };
}
function wy(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Cy(e) {
  const t = ar(e), n = e.ownerDocument.body || e, l = Hn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), a = Hn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + mo(e);
  const o = -t.scrollTop;
  return fn(n).direction === "rtl" && (i += Hn(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: a,
    x: i,
    y: o
  };
}
const Sy = 25;
function xy(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", a = Yt(e), i = kn(e), o = a.visualViewport;
  let s = i.clientWidth, u = i.clientHeight, d = 0, r = 0;
  if (o) {
    const p = !lr() || t === "fixed";
    l ? p || (d = -o.offsetLeft, r = -o.offsetTop) : (s = o.width, u = o.height, p && (d = o.offsetLeft, r = o.offsetTop));
  }
  const c = i.getBoundingClientRect(), v = mo(i, c), m = a.document.compatMode === "BackCompat" ? s - i.clientWidth : i.clientWidth - i.offsetWidth * qi(i);
  if (v <= 0 && m > 0 && m / qi(i.ownerDocument.body || i) <= Sy) {
    const p = fn(i).scrollbarGutter;
    p && p !== "auto" && (s -= m);
  }
  return {
    width: s,
    height: u,
    x: d,
    y: r
  };
}
function $y(e, t) {
  const n = Va(e, !0, t === "fixed"), l = n.top + e.clientTop, a = n.left + e.clientLeft, i = Ta(e), o = e.clientWidth * i.x, s = e.clientHeight * i.y, u = a * i.x, d = l * i.y;
  return {
    width: o,
    height: s,
    x: u,
    y: d
  };
}
function $u(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = xy(e, n, t);
  else if (t === "document")
    l = Cy(kn(e));
  else if (ln(t))
    l = $y(t, n);
  else {
    const a = cf(e);
    l = {
      x: t.x - a.x,
      y: t.y - a.y,
      width: t.width,
      height: t.height
    };
  }
  return Ri(l);
}
function Ey(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = Jl(e, [], !1).filter((s) => ln(s) && !Gl(s)), a = null;
  const i = fn(e).position === "fixed";
  let o = i ? kl(e) : e;
  for (; ln(o) && !Gl(o); ) {
    const s = fn(o), u = nr(o), d = a ? a.position : i ? "fixed" : "";
    if (!u && (d === "fixed" || d === "absolute" && s.position === "static") ? l = l.filter((c) => c !== o) : a = s, vo(o)) {
      const c = Jl(o, [], !1);
      l = l.filter((v) => !c.includes(v));
      break;
    }
    o = kl(o);
  }
  return t.set(e, l), l;
}
function Oy(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: a
  } = e;
  const o = [...n === "clippingAncestors" ? vo(t) ? [] : Ey(t, this._c) : [].concat(n), l], s = $u(t, o[0], a);
  let u = s.top, d = s.right, r = s.bottom, c = s.left;
  for (let v = 1; v < o.length; v++) {
    const m = $u(t, o[v], a);
    u = Hn(m.top, u), d = yl(m.right, d), r = yl(m.bottom, r), c = Hn(m.left, c);
  }
  return {
    width: d - c,
    height: r - u,
    x: c,
    y: u
  };
}
function Iy(e) {
  const {
    width: t,
    height: n
  } = df(e);
  return {
    width: t,
    height: n
  };
}
function Ay(e, t, n, l) {
  const a = il(t), i = kn(t), o = n === "fixed", s = Va(e, !0, o, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = 0, r = 0;
  if ((a || !o) && ((la(t) !== "body" || fo(i)) && (u = ar(t)), a)) {
    const m = Va(t, !0, o, t);
    d = m.x + t.clientLeft, r = m.y + t.clientTop;
  }
  a || (d = mo(i));
  const c = !a && !o ? ff(i, u) : Wn(0), v = ln(t) ? 1 : qi(l);
  return {
    x: (s.left + u.scrollLeft - d - c.x) / v,
    y: (s.top + u.scrollTop - r - c.y) / v,
    width: s.width / v,
    height: s.height / v
  };
}
function No(e) {
  return fn(e).position === "static";
}
function Eu(e, t) {
  if (!il(e) || fn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return kn(e) === n && (n = n.ownerDocument.body), n;
}
function vf(e, t) {
  const n = Yt(e);
  if (vo(e))
    return n;
  if (!il(e)) {
    let a = kl(e);
    for (; a && !Gl(a); ) {
      if (ln(a) && !No(a))
        return a;
      a = kl(a);
    }
    return n;
  }
  let l = Eu(e, t);
  for (; l && my(l) && No(l); )
    l = Eu(l, t);
  return l && Gl(l) && No(l) && !nr(l) ? n : l || gy(e) || n;
}
const Py = async function(e) {
  const t = this.getOffsetParent || vf, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: Ay(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function Ty(e) {
  return fn(e).direction === "rtl";
}
const Vy = {
  convertOffsetParentRelativeRectToViewportRelativeRect: ky,
  getDocumentElement: kn,
  getClippingRect: Oy,
  getOffsetParent: vf,
  getElementRects: Py,
  getClientRects: wy,
  getDimensions: Iy,
  getScale: Ta,
  isElement: ln,
  isRTL: Ty
};
function mf(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ry(e, t, n) {
  let l = null, a;
  const i = kn(e);
  function o() {
    var r;
    clearTimeout(a), (r = l) == null || r.disconnect(), l = null;
  }
  function s(r, c) {
    r === void 0 && (r = !1), c === void 0 && (c = 1), o();
    const v = e.getBoundingClientRect(), {
      left: m,
      top: p,
      width: b,
      height: w
    } = v;
    if (r || t(), !b || !w)
      return;
    const k = Ya(p), $ = Ya(i.clientWidth - (m + b)), x = Ya(i.clientHeight - (p + w)), S = Ya(m), T = {
      rootMargin: -k + "px " + -$ + "px " + -x + "px " + -S + "px",
      threshold: Zs(0, c, 1) || 1
    };
    let D = !0;
    function q(V) {
      const H = V[0].intersectionRatio;
      if (!mf(v, e.getBoundingClientRect()))
        return s();
      if (H !== c) {
        if (!D)
          return s();
        H ? s(!1, H) : a = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      D = !1;
    }
    try {
      l = new IntersectionObserver(q, {
        ...T,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(q, T);
    }
    l.observe(e);
  }
  const u = Yt(e), d = () => s(n);
  return u.addEventListener("resize", d), s(!0), () => {
    u.removeEventListener("resize", d), o();
  };
}
function qy(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: a = !0,
    ancestorResize: i = !0,
    elementResize: o = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: u = !1
  } = l, d = ir(e), r = a || i ? [...d ? Jl(d) : [], ...t ? Jl(t) : []] : [];
  r.forEach((L) => {
    a && L.addEventListener("scroll", n), i && L.addEventListener("resize", n);
  });
  const c = d && s ? Ry(d, n, i) : null;
  let v = -1, m = null, p = -1, b = -1, w = !1;
  o && (m = new ResizeObserver((L) => {
    let T = !1, D = !1;
    L.forEach((q) => {
      let {
        target: V,
        contentRect: H
      } = q;
      if (V !== t) {
        T = !0, D = !0;
        return;
      }
      w && (w = !1, T = !0);
      const {
        width: ne,
        height: Q
      } = H;
      (ne !== p || Q !== b) && (T = !0), p = ne, b = Q;
    }), T && (m && t && (m.unobserve(t), cancelAnimationFrame(v), v = requestAnimationFrame(() => {
      var q;
      (q = m) == null || q.observe(t);
    }), w = D), n());
  }), d && !u && m.observe(d), t && m.observe(t));
  let k, $ = null, x = !1;
  u && S();
  function S() {
    const L = Va(e);
    $ && !mf($, L) && n(), $ = L, x || (k = requestAnimationFrame(S));
  }
  return n(), () => {
    var L;
    r.forEach((T) => {
      a && T.removeEventListener("scroll", n), i && T.removeEventListener("resize", n);
    }), c == null || c(), (L = m) == null || L.disconnect(), m = null, u && (x = !0, cancelAnimationFrame(k));
  };
}
const My = dy, Dy = cy, Ou = iy, Ny = vy, Ly = ry, Fy = ay, By = fy, Uy = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), a = n ?? {}, i = {
    ...Vy,
    ...a.platform,
    _c: l
  };
  return ly(e, t, {
    ...a,
    platform: i
  });
};
function jy(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function hs(e) {
  if (jy(e)) {
    const t = e.$el;
    return tr(t) && la(t) === "#comment" ? null : t;
  }
  return e;
}
function zy(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = hs(kt(e.element));
      return n == null ? {} : Fy({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function pf(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Iu(e, t) {
  const n = pf(e);
  return Math.round(t * n) / n;
}
function Hy(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, a = F(() => {
    var D;
    return (D = kt(n.open)) != null ? D : !0;
  }), i = F(() => kt(n.middleware)), o = F(() => {
    var D;
    return (D = kt(n.placement)) != null ? D : "bottom";
  }), s = F(() => {
    var D;
    return (D = kt(n.strategy)) != null ? D : "absolute";
  }), u = F(() => {
    var D;
    return (D = kt(n.transform)) != null ? D : !0;
  }), d = F(() => hs(e.value)), r = F(() => hs(t.value)), c = A(0), v = A(0), m = A(s.value), p = A(o.value), b = Pt({}), w = A(!1), k = F(() => {
    const D = {
      position: m.value,
      left: "0",
      top: "0"
    };
    if (!r.value)
      return D;
    const q = Iu(r.value, c.value), V = Iu(r.value, v.value);
    return u.value ? {
      ...D,
      transform: "translate(" + q + "px, " + V + "px)",
      ...pf(r.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: m.value,
      left: q + "px",
      top: V + "px"
    };
  });
  let $;
  function x() {
    if (d.value == null || r.value == null)
      return;
    const D = a.value;
    Uy(d.value, r.value, {
      middleware: i.value,
      placement: o.value,
      strategy: s.value
    }).then((q) => {
      c.value = q.x, v.value = q.y, m.value = q.strategy, p.value = q.placement, b.value = q.middlewareData, w.value = D !== !1;
    });
  }
  function S() {
    typeof $ == "function" && ($(), $ = void 0);
  }
  function L() {
    if (S(), l === void 0) {
      x();
      return;
    }
    if (d.value != null && r.value != null) {
      $ = l(d.value, r.value, x);
      return;
    }
  }
  function T() {
    a.value || (w.value = !1);
  }
  return $e([i, o, s, a], x, {
    flush: "sync"
  }), $e([d, r], L, {
    flush: "sync"
  }), $e(a, T, {
    flush: "sync"
  }), Zl() && qa(S), {
    x: Al(c),
    y: Al(v),
    strategy: Al(m),
    placement: Al(p),
    middlewareData: Al(b),
    isPositioned: Al(w),
    floatingStyles: k,
    update: x
  };
}
const Wy = ["dir"], Ky = {
  side: "bottom",
  sideOffset: 0,
  sideFlip: !0,
  fallbackAxisSideDirection: "none",
  align: "center",
  alignOffset: 0,
  alignFlip: !0,
  arrowPadding: 0,
  hideShiftedArrow: !0,
  avoidCollisions: !0,
  collisionBoundary: () => [],
  collisionPadding: 0,
  sticky: "partial",
  hideWhenDetached: !1,
  positionStrategy: "fixed",
  updatePositionStrategy: "optimized",
  prioritizePosition: !1
};
var _y = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Hv({
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    fallbackAxisSideDirection: {
      type: String,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    scope: {
      type: String,
      required: !1
    },
    present: {
      type: Boolean,
      required: !1
    }
  }, {
    present: !0,
    ...Ky
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = of(n.scope), { forwardRef: i, currentElement: o } = nt(), s = _s(F(() => n.dir)), u = A(), d = A(), { width: r, height: c } = mh(d), v = F(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), m = F(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = F(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), b = F(() => ({
      padding: m.value,
      boundary: p.value.filter(Kg),
      altBoundary: p.value.length > 0
    })), w = F(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), k = F(() => [
      My({
        mainAxis: n.sideOffset + c.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Ou({
        ...b.value,
        ...w.value
      }),
      n.avoidCollisions && Dy({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? By() : void 0,
        ...b.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Ou({
        ...b.value,
        ...w.value
      }),
      Ny({
        ...b.value,
        apply: ({ elements: E, rects: O, availableWidth: le, availableHeight: je }) => {
          const { width: Le, height: xe } = O.reference, Ye = E.floating.style;
          Ye.setProperty("--reka-popper-available-width", `${le}px`), Ye.setProperty("--reka-popper-available-height", `${je}px`), Ye.setProperty("--reka-popper-anchor-width", `${Le}px`), Ye.setProperty("--reka-popper-anchor-height", `${xe}px`);
        }
      }),
      d.value && zy({
        element: d.value,
        padding: n.arrowPadding
      }),
      _g({
        arrowWidth: r.value,
        arrowHeight: c.value,
        dir: s.value
      }),
      n.hideWhenDetached && Ly({
        strategy: "referenceHidden",
        ...b.value
      })
    ]), $ = A(!1);
    Ds(() => $.value = !0), Ms(() => $.value = !1);
    const x = F(() => n.present && !$.value ? n.reference ?? a.anchor.value : void 0), { floatingStyles: S, placement: L, isPositioned: T, middlewareData: D } = Hy(x, u, {
      strategy: n.positionStrategy,
      placement: v,
      whileElementsMounted: (...E) => qy(...E, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: k
    }), q = F(() => vs(L.value)[0]), V = F(() => vs(L.value)[1]);
    ec(() => {
      T.value && l("placed");
    });
    const H = F(() => {
      var O;
      const E = ((O = D.value.arrow) == null ? void 0 : O.centerOffset) !== 0;
      return n.hideShiftedArrow && E;
    });
    An(() => {
      o.value && u.value && (u.value.style.zIndex = window.getComputedStyle(o.value).zIndex);
    });
    const ne = F(() => S.value.position), Q = F(() => S.value.left), oe = F(() => S.value.top), Y = F(() => T.value ? S.value.transform : "translate(0, -200%)"), _ = F(() => S.value.willChange), ie = F(() => {
      var E, O;
      return [(E = D.value.transformOrigin) == null ? void 0 : E.x, (O = D.value.transformOrigin) == null ? void 0 : O.y].join(" ");
    }), U = F(() => {
      var E;
      return !!((E = D.value.hide) != null && E.referenceHidden);
    }), I = F(() => {
      var E;
      return ((E = D.value.arrow) == null ? void 0 : E.x) ?? 0;
    }), P = F(() => {
      var E;
      return ((E = D.value.arrow) == null ? void 0 : E.y) ?? 0;
    });
    return Wg({
      placedSide: q,
      onArrowChange: (E) => d.value = E,
      arrowX: I,
      arrowY: P,
      shouldHideArrow: H
    }), (E, O) => (f(), y("div", {
      ref_key: "floatingRef",
      ref: u,
      "data-reka-popper-content-wrapper": "",
      dir: C(s),
      style: sn({
        position: ne.value,
        left: Q.value,
        top: oe.value,
        transform: Y.value,
        ..._.value && { willChange: _.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": ie.value,
        ...U.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Us([
      n.asChild,
      n.as,
      q.value,
      V.value,
      C(s),
      C(T),
      ...Object.values(E.$attrs),
      ...n.memoDependencies
    ], () => (f(), G(C(et), ze({
      key: 0,
      ref: C(i)
    }, E.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": q.value,
      "data-align": V.value,
      dir: C(s),
      style: { animation: C(T) ? void 0 : "none" }
    }), {
      default: j(() => [Ce(E.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), O, 0) : (f(), G(C(et), ze({
      key: 1,
      ref: C(i)
    }, E.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": q.value,
      "data-align": V.value,
      dir: C(s),
      style: { animation: C(T) ? void 0 : "none" }
    }), {
      default: j(() => [Ce(E.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, Wy));
  }
}), Gy = _y, Jy = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = A();
    return jg({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, a) => Ce(l.$slots, "default");
  }
}), Yy = Jy;
function Xy(e) {
  const t = A("inline"), n = A(!1), l = A(), a = F(() => t.value === "popper" && !n.value);
  let i;
  nf({
    suppressHighlightScroll: a,
    onHighlightScrollRequest(d) {
      i = d;
    }
  });
  function o(d, r) {
    (l.value !== d || t.value !== r) && (n.value = !1, i = void 0), l.value = d, t.value = r;
  }
  function s(d) {
    if (l.value !== d || t.value !== "popper" || n.value) return;
    n.value = !0;
    const r = i;
    i = void 0, e.value && (r == null || r());
  }
  function u(d) {
    l.value === d && (l.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: o,
    onContentPlaced: s,
    onContentUnmount: u
  };
}
const [$l, Zy] = /* @__PURE__ */ Vt("ComboboxRoot");
var Qy = /* @__PURE__ */ qe({
  __name: "ComboboxRoot",
  props: {
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    defaultOpen: {
      type: Boolean,
      required: !1
    },
    resetSearchTermOnBlur: {
      type: Boolean,
      required: !1,
      default: !0
    },
    resetSearchTermOnSelect: {
      type: Boolean,
      required: !1,
      default: !0
    },
    openOnFocus: {
      type: Boolean,
      required: !1,
      default: !1
    },
    openOnClick: {
      type: Boolean,
      required: !1,
      default: !1
    },
    ignoreFilter: {
      type: Boolean,
      required: !1
    },
    resetModelValueOnClear: {
      type: Boolean,
      required: !1,
      default: !1
    },
    clearValue: {
      type: Function,
      required: !1
    },
    unmountOnHide: {
      type: Boolean,
      required: !1,
      default: !0
    },
    modelValue: {
      type: null,
      required: !1
    },
    defaultValue: {
      type: null,
      required: !1
    },
    multiple: {
      type: Boolean,
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: 0
    },
    dir: {
      type: String,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    highlightOnHover: {
      type: Boolean,
      required: !1,
      default: !0
    },
    loop: {
      type: Boolean,
      required: !1
    },
    by: {
      type: [String, Function],
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "update:modelValue",
    "highlight",
    "update:open",
    "invalid"
  ],
  setup(e, { expose: t, emit: n }) {
    var Le, xe, Ye;
    const l = e, a = n, { primitiveElement: i, currentElement: o } = el(), { multiple: s, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: r, openOnFocus: c, openOnClick: v, dir: m, resetModelValueOnClear: p, highlightOnHover: b, loop: w, unmountOnHide: k } = nl(l), $ = _s(m), x = /* @__PURE__ */ Qn(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (s.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), S = /* @__PURE__ */ Qn(l, "open", a, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), L = Uc({
      open: () => S.value,
      modelValue: () => x.value
    });
    let T = !1;
    async function D(Oe) {
      var Pe, ge;
      T = Oe, S.value = Oe, P.value = "", Oe ? (await rt(), T = !1, (Pe = i.value) == null || Pe.highlightSelected(), V.value = !0, Q.value && ((ge = ne.value) == null || ge.focus())) : (V.value = !1, setTimeout(() => {
        !Oe && l.resetSearchTermOnBlur && q.trigger();
      }, 1));
    }
    const q = /* @__PURE__ */ si(), V = A(!1), H = A(!1), ne = A(), Q = A(!0), oe = A(), Y = F(() => {
      var Oe;
      return ((Oe = i.value) == null ? void 0 : Oe.highlightedElement) ?? void 0;
    }), _ = Xy(S);
    $e([S, Y], ([Oe], [Pe]) => {
      const ge = i.value;
      ge && (Oe ? !Pe && !T && !Y.value && ge.getItems().length && ge.highlightSelected() : Y.value && (ge.highlightedElement = null));
    });
    const ie = A(/* @__PURE__ */ new Map()), U = A(/* @__PURE__ */ new Map()), { contains: I } = Jp({ sensitivity: "base" }), P = A(""), E = F((Oe) => {
      if (!P.value || l.ignoreFilter || H.value) return {
        count: ie.value.size,
        items: (Oe == null ? void 0 : Oe.items) ?? /* @__PURE__ */ new Map(),
        groups: (Oe == null ? void 0 : Oe.groups) ?? new Set(U.value.keys())
      };
      let Pe = 0;
      const ge = /* @__PURE__ */ new Map(), ue = /* @__PURE__ */ new Set();
      for (const [ve, R] of ie.value) {
        const B = I(R, P.value);
        ge.set(ve, B ? 1 : 0), B && Pe++;
      }
      for (const [ve, R] of U.value) for (const B of R) if (ge.get(B) > 0) {
        ue.add(ve);
        break;
      }
      return {
        count: Pe,
        items: ge,
        groups: ue
      };
    });
    function O() {
      const Oe = l.clearValue ? l.clearValue() : null;
      return s.value ? Array.isArray(Oe) ? Oe : [] : Oe;
    }
    const le = Ot();
    Qe(() => {
      var Oe, Pe, ge;
      le != null && le.exposed && (le.exposed.highlightItem = (Oe = i.value) == null ? void 0 : Oe.highlightItem, le.exposed.highlightFirstItem = (Pe = i.value) == null ? void 0 : Pe.highlightFirstItem, le.exposed.highlightSelected = (ge = i.value) == null ? void 0 : ge.highlightSelected);
    }), t({
      filtered: E,
      highlightedElement: Y,
      highlightItem: (Le = i.value) == null ? void 0 : Le.highlightItem,
      highlightFirstItem: (xe = i.value) == null ? void 0 : xe.highlightFirstItem,
      highlightSelected: (Ye = i.value) == null ? void 0 : Ye.highlightSelected
    });
    const je = Zy(Nc({
      modelValue: x,
      multiple: s,
      disabled: u,
      open: S,
      onOpenChange: D,
      ..._,
      contentId: "",
      isUserInputted: V,
      isVirtual: H,
      inputElement: ne,
      highlightedElement: Y,
      onInputElementChange: (Oe) => ne.value = Oe,
      focusInputOnOpen: Q,
      triggerElement: oe,
      onTriggerElementChange: (Oe) => oe.value = Oe,
      parentElement: o,
      resetSearchTermOnSelect: r,
      onResetSearchTerm: q.on,
      allItems: ie,
      allGroups: U,
      filterSearch: P,
      filterState: E,
      ignoreFilter: d,
      openOnFocus: c,
      openOnClick: v,
      resetModelValueOnClear: p,
      getClearValue: O,
      unmountOnHide: k
    }, ["contentId"]));
    return ta("combobox", je, l, o), (Oe, Pe) => (f(), G(C(Yy), { scope: "combobox" }, {
      default: j(() => [N(C(Og), ze({
        ref_key: "primitiveElement",
        ref: i
      }, Oe.$attrs, {
        modelValue: C(x),
        "onUpdate:modelValue": Pe[0] || (Pe[0] = (ge) => wt(x) ? x.value = ge : null),
        style: { pointerEvents: C(S) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: C($),
        multiple: C(s),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: C(u),
        "highlight-on-hover": C(b),
        loop: C(w),
        by: l.by,
        onInvalid: Pe[1] || (Pe[1] = (ge) => a("invalid", ge)),
        onHighlight: Pe[2] || (Pe[2] = (ge) => a("highlight", ge))
      }), {
        default: j(() => [Ce(Oe.$slots, "default", wl(ll(C(L)())))]),
        _: 3
      }, 16, [
        "modelValue",
        "style",
        "as",
        "as-child",
        "dir",
        "multiple",
        "max",
        "name",
        "required",
        "disabled",
        "highlight-on-hover",
        "loop",
        "by"
      ])]),
      _: 3
    }));
  }
}), eb = Qy, tb = /* @__PURE__ */ qe({
  __name: "ComboboxAnchor",
  props: {
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const { forwardRef: t } = nt();
    return (n, l) => (f(), G(C(Hg), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: j(() => [N(C(et), ze({
        ref: C(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: j(() => [Ce(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), nb = tb;
const [LA, lb] = /* @__PURE__ */ Vt("ComboboxContent");
var ab = /* @__PURE__ */ qe({
  __name: "ComboboxContentImpl",
  props: {
    position: {
      type: String,
      required: !1,
      default: "inline"
    },
    bodyLock: {
      type: Boolean,
      required: !1
    },
    hideWhenEmpty: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    fallbackAxisSideDirection: {
      type: String,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    },
    layerPresent: {
      type: Boolean,
      required: !1,
      default: void 0
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, { position: a } = nl(n), i = $l(), o = Symbol("ComboboxContent");
    $e(a, ($) => i.onContentPositionChange(o, $), { immediate: !0 });
    const s = F(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: u, currentElement: d } = nt();
    Lc(i, d), Fc(i, d);
    const r = Ks(n.present && n.bodyLock);
    $e([() => n.present, () => n.bodyLock], ([$, x]) => r.value = $ && x), Yp();
    const c = F(() => {
      if (n.position === "popper") {
        const { present: $, layerPresent: x, ...S } = n;
        return S;
      } else return {};
    }), v = Ac(c), m = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    lb({ position: a });
    const p = A(!1);
    Qe(() => {
      var $;
      i.inputElement.value && (p.value = (($ = d.value) == null ? void 0 : $.contains(i.inputElement.value)) ?? !1, n.present && p.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), $e(() => n.present, async ($, x) => {
      var L, T;
      if ($) {
        !x && p.value && (await rt(), n.present && i.focusInputOnOpen.value && ((L = i.inputElement.value) == null || L.focus()));
        return;
      }
      if (!x) return;
      const S = Ct();
      !S || !((T = d.value) != null && T.contains(S)) || (await rt(), Bt(i.triggerElement.value));
    }), It(() => {
      i.onContentUnmount(o);
      const $ = Ct();
      p.value && (!$ || $ === document.body) && Bt(i.triggerElement.value);
    });
    function b($) {
      var L, T;
      if ((L = i.parentElement.value) != null && L.contains($)) return !0;
      const x = $ instanceof Element ? $.closest("label") : null, S = x == null ? void 0 : x.control;
      return !!S && !!((T = i.parentElement.value) != null && T.contains(S));
    }
    const w = [], k = { placed: () => i.onContentPlaced(o) };
    return ($, x) => (f(), G(C(Ag), { "as-child": "" }, {
      default: j(() => [N(C(Kc), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: x[5] || (x[5] = Ue(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: x[6] || (x[6] = Ue(() => {
        }, ["prevent"]))
      }, {
        default: j(() => [N(C(Wc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: x[0] || (x[0] = (S) => C(i).onOpenChange(!1)),
          onFocusOutside: x[1] || (x[1] = (S) => {
            b(S.target) && S.preventDefault(), l("focusOutside", S);
          }),
          onInteractOutside: x[2] || (x[2] = (S) => l("interactOutside", S)),
          onEscapeKeyDown: x[3] || (x[3] = (S) => l("escapeKeyDown", S)),
          onPointerDownOutside: x[4] || (x[4] = (S) => {
            b(S.target) && S.preventDefault(), l("pointerDownOutside", S);
          })
        }, {
          default: j(() => [(f(), G(Da(C(a) === "popper" ? C(Gy) : C(et)), ze({
            ...$.$attrs,
            ...C(v)
          }, {
            id: C(i).contentId,
            ref: C(u),
            scope: C(a) === "popper" ? "combobox" : void 0,
            "memo-dependencies": C(a) === "popper" ? w : void 0,
            "data-state": C(i).open.value ? "open" : "closed",
            "data-empty": s.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && s.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...C(a) === "popper" ? m : {}
            }
          }, Uv(C(a) === "popper" ? k : {})), {
            default: j(() => [Ce($.$slots, "default")]),
            _: 3
          }, 16, [
            "id",
            "scope",
            "memo-dependencies",
            "data-state",
            "data-empty",
            "style"
          ]))]),
          _: 3
        }, 8, ["present", "disable-outside-pointer-events"])]),
        _: 3
      }, 8, ["present"])]),
      _: 3
    }));
  }
}), ib = ab, ob = /* @__PURE__ */ qe({
  __name: "ComboboxContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    position: {
      type: String,
      required: !1
    },
    bodyLock: {
      type: Boolean,
      required: !1
    },
    hideWhenEmpty: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    fallbackAxisSideDirection: {
      type: String,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside"
  ],
  setup(e, { emit: t }) {
    const n = e, a = ah(n, t), { forwardRef: i } = nt(), o = $l();
    Tc(o, eo(), void 0, "content"), o.contentId || (o.contentId = Pn(void 0, "reka-combobox-content"));
    const s = F(() => o.open.value || !!n.forceMount);
    return (u, d) => (f(), G(C(Fa), {
      present: e.forceMount || C(o).open.value,
      "force-mount": e.forceMount || !C(o).unmountOnHide.value
    }, {
      default: j(({ present: r }) => [Ee(N(ib, ze({
        ...C(a),
        ...u.$attrs
      }, {
        ref: C(i),
        present: C(o).unmountOnHide.value || r,
        "layer-present": (C(o).unmountOnHide.value || r) && s.value
      }), {
        default: j(() => [Ce(u.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Dt, C(o).unmountOnHide.value || r]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), sb = ob;
const [hf, rb] = /* @__PURE__ */ Vt("ComboboxGroup");
var ub = /* @__PURE__ */ qe({
  __name: "ComboboxGroup",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, n = Pn(void 0, "reka-combobox-group"), l = $l(), a = F(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), i = rb({
      id: n,
      labelId: ""
    });
    return Qe(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), It(() => {
      l.allGroups.value.delete(n);
    }), (o, s) => (f(), G(C(qg), ze({
      id: C(n),
      "aria-labelledby": C(i).labelId
    }, t, { hidden: a.value ? void 0 : !0 }), {
      default: j(() => [Ce(o.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), db = ub, cb = /* @__PURE__ */ qe({
  __name: "ComboboxInput",
  props: {
    displayValue: {
      type: Function,
      required: !1
    },
    focusOnOpen: {
      type: Boolean,
      required: !1,
      default: !0
    },
    modelValue: {
      type: String,
      required: !1
    },
    autoFocus: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "input"
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = $l(), i = Bc(a), o = uo(), { primitiveElement: s, currentElement: u } = el(), d = /* @__PURE__ */ Qn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    $e(() => n.focusOnOpen, (V) => a.focusInputOnOpen.value = V, { immediate: !0 }), Qe(() => {
      u.value && a.onInputElementChange(u.value);
    });
    let r;
    const { isComposing: c, shouldDeferInput: v, handleCompositionStart: m, handleCompositionUpdate: p, handleCompositionEnd: b } = Ec((V) => {
      const H = V.target;
      H && (V.data !== "" || H.value !== r) && k(H.value);
    });
    function w(V) {
      c.value || (V.preventDefault(), a.open.value || a.onOpenChange(!0));
    }
    function k(V) {
      r = void 0, a.open.value ? a.filterSearch.value = V : (a.onOpenChange(!0), rt(() => {
        V && (a.filterSearch.value = V, o.highlightFirstItem());
      }));
    }
    function $(V) {
      v.value || k(V.target.value);
    }
    function x() {
      a.openOnFocus.value && !a.open.value && a.onOpenChange(!0);
    }
    function S(V) {
      var oe, Y;
      if (!a.open.value) return;
      const H = V.relatedTarget;
      if (!H) return;
      const ne = (oe = a.parentElement.value) == null ? void 0 : oe.contains(H), Q = (Y = document.getElementById(a.contentId)) == null ? void 0 : Y.contains(H);
      !ne && !Q && requestAnimationFrame(() => {
        var U, I;
        if (!a.open.value) return;
        const _ = document.activeElement;
        !((U = a.parentElement.value) != null && U.contains(_)) && !((I = document.getElementById(a.contentId)) != null && I.contains(_)) && a.onOpenChange(!1);
      });
    }
    function L() {
      a.openOnClick.value && !a.open.value && a.onOpenChange(!0);
    }
    function T() {
      const V = a.modelValue.value;
      return n.displayValue ? n.displayValue(V) : !a.multiple.value && V != null && typeof V != "object" ? V.toString() : "";
    }
    const D = F(() => {
      if (a.resetSearchTermOnSelect.value && !a.isUserInputted.value) return T();
    });
    function q(V = T()) {
      r = V, d.value = V, rt(() => {
        d.value = d.value;
      });
    }
    return a.onResetSearchTerm(() => {
      q();
    }), $e(a.modelValue, () => {
      !c.value && D.value !== void 0 && q(D.value);
    }, {
      immediate: !0,
      deep: !0
    }), $e([D, c], ([V, H]) => {
      H || V === void 0 || r === void 0 || V !== r && d.value === r && q(V);
    }), $e(a.filterState, (V, H) => {
      !a.isVirtual.value && H.count === 0 && o.highlightFirstItem();
    }), (V, H) => {
      var ne;
      return f(), G(C(Tg), {
        ref_key: "primitiveElement",
        ref: s,
        modelValue: C(d),
        "onUpdate:modelValue": H[0] || (H[0] = (Q) => wt(d) ? d.value = Q : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": C(a).open.value,
        "aria-controls": C(a).open.value ? C(i) : void 0,
        "aria-activedescendant": C(a).open.value ? (ne = C(o).highlightedElement.value) == null ? void 0 : ne.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: L,
        onInput: $,
        onKeydown: xt(w, ["down", "up"]),
        onFocus: x,
        onBlur: S,
        onCompositionstart: C(m),
        onCompositionupdate: C(p),
        onCompositionend: C(b)
      }, {
        default: j(() => [Ce(V.$slots, "default")]),
        _: 3
      }, 8, [
        "modelValue",
        "as",
        "as-child",
        "auto-focus",
        "disabled",
        "aria-expanded",
        "aria-controls",
        "aria-activedescendant",
        "onCompositionstart",
        "onCompositionupdate",
        "onCompositionend"
      ]);
    };
  }
}), fb = cb, vb = /* @__PURE__ */ qe({
  __name: "ComboboxItem",
  props: {
    textValue: {
      type: String,
      required: !1
    },
    value: {
      type: null,
      required: !0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = Pn(void 0, "reka-combobox-item"), i = $l(), o = hf(null), { primitiveElement: s, currentElement: u } = el();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const d = F(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const r = i.filterState.value.items.get(a);
        return r === void 0 ? !0 : r > 0;
      }
    });
    return Qe(() => {
      var c, v, m;
      i.allItems.value.set(a, n.textValue || ((c = u.value) == null ? void 0 : c.textContent) || ((v = u.value) == null ? void 0 : v.innerText));
      const r = o == null ? void 0 : o.id;
      r && (i.allGroups.value.has(r) ? (m = i.allGroups.value.get(r)) == null || m.add(a) : i.allGroups.value.set(r, /* @__PURE__ */ new Set([a])));
    }), It(() => {
      var r;
      i.allItems.value.delete(a), o != null && o.id && ((r = i.allGroups.value.get(o.id)) == null || r.delete(a));
    }), (r, c) => d.value ? Us([
      d.value,
      C(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(r.$attrs)
    ], () => (f(), G(C(Fg), ze({ key: 0 }, n, {
      id: C(a),
      ref_key: "primitiveElement",
      ref: s,
      disabled: C(i).disabled.value || e.disabled,
      onSelect: c[0] || (c[0] = (v) => {
        var m;
        l("select", v), !v.defaultPrevented && (!C(i).multiple.value && !e.disabled && !C(i).disabled.value ? (v.preventDefault(), C(i).onOpenChange(!1), C(i).modelValue.value = n.value) : C(i).multiple.value && ((m = C(i).inputElement.value) == null || m.focus()));
      })
    }), {
      default: j((v) => [Ce(r.$slots, "default", wl(ll(v)), () => [Z(h(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), c, 1) : M("v-if", !0);
  }
}), mb = vb, pb = /* @__PURE__ */ qe({
  __name: "ComboboxItemIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const t = e;
    return (n, l) => (f(), G(C(Ug), wl(ll(t)), {
      default: j(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), hb = pb, gb = /* @__PURE__ */ qe({
  __name: "ComboboxLabel",
  props: {
    for: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "div"
    }
  },
  setup(e) {
    const t = e;
    nt();
    const n = hf({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = Pn(void 0, "reka-combobox-group-label")), Mc(n, "labelId"), (l, a) => (f(), G(C(et), ze(t, { id: C(n).labelId }), {
      default: j(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), yb = gb, bb = /* @__PURE__ */ qe({
  __name: "ComboboxPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, l) => (f(), G(C(Yc), wl(ll(t)), {
      default: j(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), kb = bb, wb = /* @__PURE__ */ qe({
  __name: "ComboboxTrigger",
  props: {
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = xl(), { forwardRef: l, currentElement: a } = nt(), i = $l(), o = Bc(i), s = F(() => t.disabled || i.disabled.value || !1);
    Qe(() => {
      a.value && i.onTriggerElementChange(a.value);
    });
    function u(d) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (d.preventDefault(), i.inputElement.value.focus());
    }
    return (d, r) => (f(), G(C(et), ze(t, {
      ref: C(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": C(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": C(i).open.value,
      "aria-controls": C(i).open.value ? C(o) : void 0,
      "data-state": C(i).open.value ? "open" : "closed",
      disabled: C(al)(s.value, t.as, t.asChild),
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      onClick: r[0] || (r[0] = (c) => C(i).onOpenChange(!C(i).open.value)),
      onKeydown: xt(u, ["down", "up"])
    }), {
      default: j(() => [Ce(d.$slots, "default")]),
      _: 3
    }, 16, [
      "type",
      "aria-label",
      "aria-expanded",
      "aria-controls",
      "data-state",
      "disabled",
      "data-disabled",
      "aria-disabled"
    ]));
  }
}), Cb = wb;
function Sb(e) {
  const t = ea({ nonce: A() });
  return F(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var xb = /* @__PURE__ */ qe({
  __name: "ComboboxViewport",
  props: {
    nonce: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, { forwardRef: n } = nt(), { nonce: l } = nl(t), a = Sb(l), i = $l();
    return (o, s) => (f(), y(J, null, [N(C(et), ze({
      ...o.$attrs,
      ...t
    }, {
      ref: C(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: C(i).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: j(() => [Ce(o.$slots, "default")]),
      _: 3
    }, 16, ["style"]), N(C(et), {
      as: "style",
      nonce: C(a)
    }, {
      default: j(() => [...s[0] || (s[0] = [Z(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), $b = xb;
const [Eb, FA] = /* @__PURE__ */ Vt("CheckboxGroupRoot"), [Ob, BA] = /* @__PURE__ */ Vt("FieldRoot");
var Ib = /* @__PURE__ */ qe({
  __name: "Label",
  props: {
    for: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "label"
    }
  },
  setup(e) {
    const t = e;
    return nt(), (n, l) => (f(), G(C(et), ze(t, { onMousedown: l[0] || (l[0] = (a) => {
      !a.defaultPrevented && a.detail > 1 && a.preventDefault();
    }) }), {
      default: j(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ab = Ib;
function or(e) {
  return e === "indeterminate";
}
function gf(e) {
  return or(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function yf(e, t) {
  let n = 0;
  for (const l of e) Bn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Pb(e, t, n, l) {
  const a = e.filter((o) => !n(o)), i = t.filter((o) => !Bn(a, o));
  if (yf(e, t) !== !0) {
    const o = [...t];
    for (const s of a) {
      if (!wa(l) && o.length >= l) break;
      Bn(o, s) || o.push(s);
    }
    if (o.length !== t.length) return o;
  }
  return i;
}
function bf(e, t, n) {
  const l = e.modelValue !== void 0;
  let a = !1;
  const i = /* @__PURE__ */ Qn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !a
  });
  return l ? i : ($e(i, (o) => {
    a = !1, e.modelValue !== void 0 && Ze(o) !== Ze(e.modelValue) && (a = !0, i.value = e.modelValue);
  }, { flush: "post" }), F({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (o) => i.value = o
  }));
}
const [Tb, Vb] = /* @__PURE__ */ Vt("CheckboxRoot");
let Rb = 0;
var qb = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "CheckboxRoot",
  props: {
    defaultValue: {
      type: null,
      required: !1
    },
    modelValue: {
      type: null,
      required: !1,
      default: void 0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    parent: {
      type: Boolean,
      required: !1
    },
    value: {
      type: null,
      required: !1,
      default: "on"
    },
    id: {
      type: String,
      required: !1
    },
    trueValue: {
      type: null,
      required: !1,
      default: () => !0
    },
    falseValue: {
      type: null,
      required: !1,
      default: () => !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, l = t, { forwardRef: a, currentElement: i } = nt(), o = Eb(null), s = F(() => !!(o && n.parent)), u = () => !!(o != null && o.allValues.value && !n.parent), d = Pt(u() ? Pn(void 0, "reka-checkbox") : void 0), r = Ob(null), c = bf(n, l, n.defaultValue ?? n.falseValue), v = F(() => {
      const U = o == null ? void 0 : o.max.value;
      if (wa(U) || s.value) return !1;
      const I = o.modelValue.value ?? [];
      return !Bn(I, n.value) && I.length >= U;
    }), m = F(() => !!(o != null && o.disabled.value || n.disabled || r != null && r.disabled.value)), p = F(() => m.value || v.value), b = { value: !!r && !o }, w = F(() => n.id ?? (b.value ? r == null ? void 0 : r.fieldId.value : d.value)), k = F(() => n.name ?? (r == null ? void 0 : r.name.value)), $ = F(() => r ? n.required || r.required.value : n.required), x = F(() => zn(c.value, n.trueValue)), S = F(() => wa(o == null ? void 0 : o.modelValue.value) ? c.value === "indeterminate" ? "indeterminate" : x.value : s.value ? yf(o.allValues.value ?? [], o.modelValue.value) : Bn(o.modelValue.value, n.value));
    function L(U) {
      if (p.value) return;
      const I = typeof U == "boolean" ? U : void 0;
      if (I !== void 0 && S.value === I) return;
      const P = I ?? S.value !== !0;
      if (wa(o == null ? void 0 : o.modelValue.value))
        c.value === "indeterminate" ? c.value = I === !1 ? n.falseValue : n.trueValue : c.value = x.value ? n.falseValue : n.trueValue;
      else {
        let E = [...o.modelValue.value || []];
        if (s.value) {
          const O = Y().filter((xe) => xe.disabled()), le = (xe) => O.some((Ye) => zn(Ye.value(), xe)), je = o.allValues.value ?? [], Le = Pb(je, E, le, o.max.value);
          if (I === !0 && Le.length <= E.length) return;
          E = I === !1 && S.value !== !0 ? E.filter((xe) => le(xe) || !Bn(je, xe)) : Le;
        } else if (Bn(E, n.value)) {
          const O = E.findIndex((le) => zn(le, n.value));
          E.splice(O, 1);
        } else E.push(n.value);
        o.modelValue.value = E;
      }
      b.value && (r == null || r.handleControlInput({ value: P }));
    }
    b.value && $e(S, (U) => {
      r == null || r.reportControlState({ filled: U === !0 });
    });
    const T = Gs(i), D = Pc(), q = eo(), V = F(() => {
      var U;
      if (!q["aria-label"])
        return w.value && i.value ? (U = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : U.innerText : void 0;
    });
    function H() {
      const U = (I, P) => [I, P].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": U(q["aria-labelledby"], b.value ? r == null ? void 0 : r.labelId.value : void 0),
        "aria-describedby": U(q["aria-describedby"], r == null ? void 0 : r.describedBy.value),
        "aria-invalid": q["aria-invalid"] ?? ((r == null ? void 0 : r.invalid.value) || void 0)
      };
    }
    function ne() {
      r == null || r.handleControlFocus();
    }
    function Q() {
      b.value ? r == null || r.handleControlBlur() : r == null || r.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let oe;
    Qe(() => {
      b.value && (oe = r == null ? void 0 : r.registerControl({
        id: () => w.value,
        element: () => i.value,
        getValue: () => S.value,
        required: () => n.required,
        isFilled: (U) => U === !0
      }));
    }), Kt(() => oe == null ? void 0 : oe());
    function Y() {
      const U = o.allValues.value ?? [];
      return [...o.items].filter((I) => Bn(U, I.value()));
    }
    const _ = F(() => s.value && Y().map((U) => U.id()).filter(Boolean).join(" ") || void 0);
    if (o) {
      const U = o.items, I = {
        value: () => n.value,
        disabled: () => m.value,
        id: () => w.value
      };
      let P = d.value;
      Qe(() => {
        u() && U.add(I);
      }), $e(u, (E) => {
        E ? (P ?? (P = `reka-checkbox-late-${++Rb}`), d.value = P, U.add(I)) : (d.value = void 0, U.delete(I));
      }), Kt(() => U.delete(I));
    }
    const ie = Vb({
      disabled: m,
      state: S
    });
    return ta("checkbox", ie, n, i, L), (U, I) => {
      var P, E, O;
      return f(), y(J, null, [(f(), G(Da((P = C(o)) != null && P.rovingFocus.value ? C(o).RovingFocusItem : C(et)), ze({
        ...(E = C(r)) == null ? void 0 : E.dataAttributes.value,
        "aria-controls": _.value,
        ...U.$attrs,
        ...C(D),
        ...H()
      }, {
        id: w.value,
        ref: C(a),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": C(or)(S.value) ? "mixed" : S.value,
        "aria-required": $.value,
        "aria-label": U.$attrs["aria-label"] || V.value,
        "data-state": C(gf)(S.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": m.value ? "" : void 0,
        disabled: C(al)(m.value, n.as, n.asChild),
        focusable: (O = C(o)) != null && O.rovingFocus.value ? !m.value : void 0,
        onKeydown: xt(Ue(() => {
        }, ["prevent"]), ["enter"]),
        onClick: L,
        onFocus: ne,
        onBlur: Q
      }), {
        default: j(() => [Ce(U.$slots, "default", {
          modelValue: C(c),
          state: S.value
        })]),
        _: 3
      }, 16, [
        "id",
        "as-child",
        "as",
        "type",
        "aria-checked",
        "aria-required",
        "aria-label",
        "data-state",
        "aria-disabled",
        "data-disabled",
        "disabled",
        "focusable",
        "onKeydown"
      ])), !C(o) && k.value && C(T) ? (f(), G(C(Xs), ze({
        key: 0,
        type: "checkbox",
        checked: !!S.value,
        name: k.value,
        value: e.value,
        disabled: m.value,
        required: $.value
      }, C(D)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : M("v-if", !0)], 64);
    };
  }
}), kf = qb, Mb = /* @__PURE__ */ qe({
  __name: "CheckboxIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const { forwardRef: t } = nt(), n = Tb();
    return (l, a) => (f(), G(C(Fa), { present: e.forceMount || C(or)(C(n).state.value) || C(n).state.value === !0 }, {
      default: j(() => [N(C(et), ze({
        ref: C(t),
        "data-state": C(gf)(C(n).state.value),
        "data-disabled": C(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: j(() => [Ce(l.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-disabled",
        "as-child",
        "as"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), wf = Mb, Db = /* @__PURE__ */ qe({
  __name: "PaginationEllipsis",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, { forwardRef: n, currentElement: l } = nt(), a = A(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', o = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function s() {
      var v;
      const u = l.value;
      if (!u || typeof u.matches != "function") {
        a.value = !1;
        return;
      }
      const d = ((v = u.textContent) == null ? void 0 : v.trim()) ?? "", r = u.matches(o) || !!u.querySelector(o), c = u.matches(i) || !!u.querySelector(i);
      a.value = !r && !c && (d === "" || d === "…" || d === "...");
    }
    return Qe(s), Vp(l, s, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributeFilter: [
        "href",
        "tabindex",
        "contenteditable",
        "alt",
        "aria-label",
        "aria-labelledby",
        "title"
      ]
    }), (u, d) => (f(), G(C(et), ze(t, {
      ref: C(n),
      "data-type": "ellipsis",
      "aria-hidden": a.value ? !0 : void 0
    }), {
      default: j(() => [Ce(u.$slots, "default", {}, () => [d[0] || (d[0] = Z("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Nb = Db;
const [aa, Lb] = /* @__PURE__ */ Vt("PaginationRoot");
var Fb = /* @__PURE__ */ qe({
  __name: "PaginationRoot",
  props: {
    page: {
      type: Number,
      required: !1
    },
    defaultPage: {
      type: Number,
      required: !1,
      default: 1
    },
    itemsPerPage: {
      type: Number,
      required: !0
    },
    total: {
      type: Number,
      required: !1,
      default: 0
    },
    siblingCount: {
      type: Number,
      required: !1,
      default: 2
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    showEdges: {
      type: Boolean,
      required: !1,
      default: !1
    },
    clampPage: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "nav"
    }
  },
  emits: ["update:page"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = xl(), i = eo(), o = F(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? a("paginationLabel") : void 0), { siblingCount: s, disabled: u, showEdges: d } = nl(n);
    nt();
    let r;
    const c = /* @__PURE__ */ Qn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (p) => p !== r
    }), v = F(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), m = F({
      get: () => n.clampPage ? Ao(c.value, 1, v.value) : c.value,
      set(p) {
        c.value = Ao(p, 1, v.value);
      }
    });
    return $e([
      () => n.clampPage,
      c,
      v
    ], ([p, b, w]) => {
      const k = Ao(b, 1, w);
      !p || b === k || (r = k, l("update:page", k), c.value = k, rt(() => r = void 0));
    }, { immediate: !0 }), Lb({
      page: m,
      onPageChange(p) {
        m.value = p;
      },
      pageCount: v,
      siblingCount: s,
      disabled: u,
      showEdges: d
    }), (p, b) => (f(), G(C(et), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": o.value
    }, {
      default: j(() => [Ce(p.$slots, "default", {
        page: m.value,
        pageCount: v.value
      })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label"
    ]));
  }
}), Bb = Fb, Ub = /* @__PURE__ */ qe({
  __name: "PaginationFirst",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = xl(), l = aa();
    nt();
    const a = F(() => l.page.value === 1 || l.disabled.value);
    return (i, o) => (f(), G(C(et), ze(t, {
      "aria-label": C(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(1))
    }), {
      default: j(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), jb = Ub, zb = /* @__PURE__ */ qe({
  __name: "PaginationLast",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = xl(), l = aa();
    nt();
    const a = F(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (i, o) => (f(), G(C(et), ze(t, {
      "aria-label": C(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(C(l).pageCount.value))
    }), {
      default: j(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Hb = zb;
function Dn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (l, a) => a + e);
}
function Wb(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const Xa = "ellipsis";
function Kb(e, t, n, l) {
  const i = t, o = Math.max(e - n, 1), s = Math.min(e + n, i);
  if (l) {
    const d = Math.min(2 * n + 5, t) - 2, r = o > 3 && Math.abs(i - d - 1 + 1) > 2 && Math.abs(o - 1) > 2, c = s < i - 2 && Math.abs(i - d) > 2 && Math.abs(i - s) > 2;
    if (!r && c)
      return [
        ...Dn(1, d),
        Xa,
        i
      ];
    if (r && !c) {
      const m = Dn(i - d + 1, i);
      return [
        1,
        Xa,
        ...m
      ];
    }
    if (r && c) {
      const m = Dn(o, s);
      return [
        1,
        Xa,
        ...m,
        Xa,
        i
      ];
    }
    return Dn(1, i);
  } else {
    const u = n * 2 + 1;
    return t < u ? Dn(1, i) : e <= n + 1 ? Dn(1, u) : t - e <= n ? Dn(t - u + 1, i) : Dn(o, s);
  }
}
var _b = /* @__PURE__ */ qe({
  __name: "PaginationList",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e;
    nt();
    const n = aa(), l = F(() => Wb(Kb(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (a, i) => (f(), G(C(et), wl(ll(t)), {
      default: j(() => [Ce(a.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), Gb = _b, Jb = /* @__PURE__ */ qe({
  __name: "PaginationListItem",
  props: {
    value: {
      type: Number,
      required: !0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = xl();
    nt();
    const l = aa(), a = F(() => l.page.value === t.value), i = F(() => l.disabled.value);
    return (o, s) => (f(), G(C(et), ze(t, {
      "data-type": "page",
      "aria-label": C(n)("paginationPage", { page: e.value }),
      "aria-current": a.value ? "page" : void 0,
      "data-selected": a.value ? "true" : void 0,
      disabled: C(al)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: s[0] || (s[0] = (u) => !i.value && C(l).onPageChange(e.value))
    }), {
      default: j(() => [Ce(o.$slots, "default", {}, () => [Z(h(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Yb = Jb, Xb = /* @__PURE__ */ qe({
  __name: "PaginationNext",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = xl();
    nt();
    const l = aa(), a = F(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (i, o) => (f(), G(C(et), ze(t, {
      "aria-label": C(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(C(l).page.value + 1))
    }), {
      default: j(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Zb = Xb, Qb = /* @__PURE__ */ qe({
  __name: "PaginationPrev",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = xl();
    nt();
    const l = aa(), a = F(() => l.page.value <= 1 || l.disabled.value);
    return (i, o) => (f(), G(C(et), ze(t, {
      "aria-label": C(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(C(l).page.value - 1))
    }), {
      default: j(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), e1 = Qb;
const [t1, n1] = /* @__PURE__ */ Vt("SwitchRoot");
var l1 = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "SwitchRoot",
  props: {
    defaultValue: {
      type: null,
      required: !1
    },
    modelValue: {
      type: null,
      required: !1,
      default: void 0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    id: {
      type: String,
      required: !1
    },
    value: {
      type: String,
      required: !1,
      default: "on"
    },
    trueValue: {
      type: null,
      required: !1,
      default: () => !0
    },
    falseValue: {
      type: null,
      required: !1,
      default: () => !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, l = t, { disabled: a } = nl(n), i = bf(n, l, n.defaultValue ?? n.falseValue), o = F(() => i.value === n.trueValue);
    function s() {
      a.value || (i.value = o.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: u, currentElement: d } = nt(), r = Gs(d), c = Pc(), v = F(() => {
      var p;
      return n.id && d.value ? (p = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : p.innerText : void 0;
    }), m = n1({
      checked: o,
      toggleCheck: s,
      disabled: a
    });
    return ta("switch", m, n, d), (p, b) => (f(), y(J, null, [N(C(et), ze({
      id: e.id,
      ref: C(u),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": p.$attrs["aria-label"] || v.value,
      "aria-checked": o.value,
      "aria-required": e.required,
      "data-state": o.value ? "checked" : "unchecked",
      "data-disabled": C(a) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: C(al)(C(a), n.as, n.asChild)
    }, {
      ...C(c),
      ...p.$attrs
    }, {
      onClick: s,
      onKeydown: xt(Ue(s, ["prevent"]), ["enter"])
    }), {
      default: j(() => [Ce(p.$slots, "default", {
        modelValue: C(i),
        checked: o.value
      })]),
      _: 3
    }, 16, [
      "id",
      "type",
      "value",
      "aria-label",
      "aria-checked",
      "aria-required",
      "data-state",
      "data-disabled",
      "as-child",
      "as",
      "disabled",
      "onKeydown"
    ]), C(r) && e.name ? (f(), G(C(Xs), ze({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: C(a),
      required: e.required,
      value: e.value,
      checked: o.value
    }, C(c)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : M("v-if", !0)], 64));
  }
}), a1 = l1, i1 = /* @__PURE__ */ qe({
  __name: "SwitchThumb",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const t = t1();
    return nt(), (n, l) => (f(), G(C(et), {
      "data-state": C(t).checked.value ? "checked" : "unchecked",
      "data-disabled": C(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: j(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), o1 = i1;
const da = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
}), s1 = ["width", "height"], r1 = ["innerHTML"], u1 = ["href"], Fe = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = jn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, l) => (f(), y("svg", {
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
      C(t) ? (f(), y("g", {
        key: 0,
        innerHTML: Object.hasOwn(C(t), e.name) ? C(t)[e.name] : null
      }, null, 8, r1)) : (f(), y("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, u1))
    ], 8, s1));
  }
};
function Zt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const d1 = {
  key: 0,
  class: "lab-caption"
}, c1 = ["disabled", "onClick"], f1 = ["disabled"], v1 = { key: 0 }, m1 = { key: 1 }, p1 = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Mi = {
  __name: "ComboBox",
  props: /* @__PURE__ */ mt({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: da.searchable },
    multiple: { type: Boolean, default: da.multiple },
    grouped: { type: Boolean, default: da.grouped },
    clearable: { type: Boolean, default: da.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: da.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = A(), a = A(document.documentElement.dir || "rtl"), i = A(!1), o = A(!1);
    Qe(() => {
      var k, $, x, S;
      a.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!(($ = (k = l.value) == null ? void 0 : k.$el) != null && $.closest(".page-size")), o.value = !!((S = (x = l.value) == null ? void 0 : x.$el) != null && S.closest("dialog"));
    });
    const s = bt(e, "modelValue"), u = t, d = A(""), r = F(
      () => n.options.map(
        (k) => typeof k == "string" ? { label: k, value: k } : k
      )
    ), c = F(
      () => n.multiple ? s.value ?? [] : [s.value]
    ), v = F(() => {
      const k = /* @__PURE__ */ new Map();
      for (const $ of r.value) {
        if (!Zt($.label).includes(Zt(d.value))) continue;
        const x = n.grouped ? $.group || "سایر" : "";
        k.has(x) || k.set(x, []), k.get(x).push($);
      }
      return Array.from(k);
    });
    function m(k) {
      var $;
      return (($ = r.value.find((x) => x.value === k)) == null ? void 0 : $.label) ?? "";
    }
    function p(k) {
      n.navigation ? u("navigate", k) : s.value = k, d.value = "";
    }
    function b(k) {
      d.value = k, u("search", k);
    }
    function w() {
      n.multiple && !d.value && p(c.value.slice(0, -1));
    }
    return (k, $) => (f(), y(J, null, [
      e.showLabel ? (f(), y("span", d1, h(e.label), 1)) : M("", !0),
      N(C(eb), {
        class: "lab-combo",
        dir: a.value,
        multiple: e.multiple,
        "model-value": s.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": p,
        "onUpdate:open": $[2] || ($[2] = (x) => !x && b(""))
      }, {
        default: j(() => [
          N(C(nb), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: j(() => [
              e.multiple ? (f(!0), y(J, { key: 0 }, me(c.value, (x) => (f(), y("button", {
                key: x,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ue((S) => p(c.value.filter((L) => L !== x)), ["stop"])
              }, h(m(x)) + " × ", 9, c1))), 128)) : M("", !0),
              N(C(fb), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : m,
                placeholder: e.multiple && c.value.length ? "" : e.placeholder,
                onInput: $[0] || ($[0] = (x) => b(x.target.value)),
                onKeydown: xt(w, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && c.value.some((x) => x != null) ? (f(), y("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: $[1] || ($[1] = Ue((x) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, f1)) : M("", !0),
              N(C(Cb), { "aria-label": "گزینه‌ها" }, {
                default: j(() => [
                  N(Fe, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          N(C(kb), { disabled: o.value }, {
            default: j(() => [
              N(C(sb), {
                class: it(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: a.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: j(() => [
                  N(C($b), null, {
                    default: j(() => [
                      e.loading ? (f(), y("p", v1, "در حال بارگذاری…")) : v.value.length ? (f(!0), y(J, { key: 2 }, me(v.value, ([x, S]) => (f(), G(C(db), { key: x }, {
                        default: j(() => [
                          x ? (f(), G(C(yb), { key: 0 }, {
                            default: j(() => [
                              Z(h(x), 1)
                            ]),
                            _: 2
                          }, 1024)) : M("", !0),
                          (f(!0), y(J, null, me(S, (L) => (f(), G(C(mb), {
                            key: L.value,
                            value: L.value,
                            disabled: L.disabled || !!(e.multiple && e.max && c.value.length >= e.max && !c.value.includes(L.value))
                          }, {
                            default: j(() => [
                              e.multiple ? (f(), y("span", p1, [
                                N(C(kf), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": c.value.includes(L.value)
                                }, {
                                  default: j(() => [
                                    N(C(wf), null, {
                                      default: j(() => [
                                        N(Fe, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : M("", !0),
                              Z(" " + h(L.label), 1),
                              !i.value && !e.multiple ? (f(), G(C(hb), { key: 1 }, {
                                default: j(() => [
                                  N(Fe, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : M("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (f(), y("p", m1, "نتیجه‌ای پیدا نشد"))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["dir", "class"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      }, 8, ["dir", "multiple", "model-value", "disabled"])
    ], 64));
  }
}, ut = {
  __name: "SelectBox",
  setup(e) {
    const t = A(), n = Pt([]), l = A(), a = A(""), i = A(!1), o = A(!1);
    let s = "";
    function u() {
      var p, b, w;
      const r = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!r) return;
      const c = Array.from(r.options, (k, $) => ({ label: k.label, value: $, disabled: k.disabled })), v = JSON.stringify(c);
      v !== s && (n.value = c, s = v), l.value = r.selectedIndex < 0 ? null : r.selectedIndex, i.value = r.disabled, o.value = r.required && !r.value;
      const m = r.closest("label");
      a.value = r.getAttribute("aria-label") || ((w = (b = m == null ? void 0 : m.firstChild) == null ? void 0 : b.textContent) == null ? void 0 : w.trim()) || r.name || "انتخاب";
    }
    function d(r) {
      const c = t.value.querySelector("select");
      c.selectedIndex = r, c.dispatchEvent(new Event("change", { bubbles: !0 })), rt(u);
    }
    return Qe(u), Yn(u), (r, c) => (f(), y("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      g("span", {
        hidden: "",
        onChange: u,
        onInvalidCapture: c[0] || (c[0] = Ue((v) => {
          var m;
          return (m = t.value.querySelector("input")) == null ? void 0 : m.focus();
        }, ["prevent"]))
      }, [
        Ce(r.$slots, "default")
      ], 32),
      N(Mi, {
        label: a.value,
        options: n.value,
        disabled: i.value,
        required: o.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": l.value,
        "onUpdate:modelValue": d
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, h1 = { class: "ck-field" }, g1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], y1 = ["value"], b1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], k1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], w1 = ["id", "role"], C1 = { key: 1 }, hl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ mt({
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
    const t = bt(e, "modelValue"), n = Cl();
    return (l, a) => (f(), y("div", h1, [
      N(C(Ab), { for: C(n) }, {
        default: j(() => [
          Z(h(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (f(), G(ut, { key: 0 }, {
        default: j(() => [
          Ee(g("select", ze(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: C(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": C(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(J, null, me(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, h(i), 9, y1))), 128))
          ], 16, g1), [
            [ht, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Ee((f(), y("textarea", ze({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, b1)), [
        [tt, t.value]
      ]) : Ee((f(), y("input", ze({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, k1)), [
        [js, t.value]
      ]),
      Ce(l.$slots, "action", { id: C(n) }),
      Ee(g("small", {
        id: C(n) + "-hint",
        class: it({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? Ce(l.$slots, "hintIcon", { key: 0 }) : M("", !0),
        Z(h(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", C1, h(String(t.value ?? "").length) + " از " + h(l.$attrs.maxlength) + " نویسه", 1)) : M("", !0)
      ], 10, w1), [
        [Dt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Lo = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), S1 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], x1 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, st = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: Lo.tone },
    variant: { default: Lo.variant },
    size: { default: Lo.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: e.type,
      class: it(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (f(), y("span", x1)) : Ce(t.$slots, "icon", { key: 1 }),
      Ce(t.$slots, "default")
    ], 10, S1));
  }
}, po = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ mt({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue"), n = A(!1);
    return $e(t, (l) => {
      l || (n.value = !1);
    }), (l, a) => (f(), G(hl, ze({
      modelValue: t.value,
      "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: j(({ id: i }) => [
        N(st, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: a[0] || (a[0] = (o) => n.value = !n.value)
        }, {
          default: j(() => [
            N(Fe, {
              name: n.value ? "eye" : "eye-off",
              size: 17
            }, null, 8, ["name"])
          ]),
          _: 1
        }, 8, ["icon-label", "aria-controls", "aria-pressed"])
      ]),
      _: 1
    }, 16, ["modelValue", "type"]));
  }
}), $1 = { class: "setup-bar" }, E1 = { class: "setup-heading" }, O1 = { class: "setup-grid" }, I1 = { class: "lab-caption" }, A1 = { class: "setup-product" }, P1 = { class: "setup-grid" }, T1 = { class: "setup-grid" }, V1 = {
  key: 0,
  role: "alert"
}, R1 = {
  __name: "Setup",
  props: ["busy", "error"],
  emits: ["install"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = A("fa"), i = A("IRT"), o = A(""), s = A(""), u = A(""), d = A(""), r = A(localStorage.getItem("admin-theme") === "dark"), c = ($, x) => a.value === "fa" ? $ : x, v = A(!1), m = ($) => new TextEncoder().encode($).length, p = F(
      () => !o.value.trim() || m(o.value.trim()) > 250
    ), b = F(
      () => d.value.length < 12 || m(d.value) > 256
    );
    An(() => {
      document.documentElement.lang = a.value, document.documentElement.dir = c("rtl", "ltr"), document.body.classList.toggle("dark", r.value), document.title = c("نصب کاروانک", "Install Carvanak");
    });
    function w() {
      r.value = !r.value, localStorage.setItem("admin-theme", r.value ? "dark" : "light");
    }
    function k($) {
      if (n.busy) return;
      v.value = !0;
      const x = $.currentTarget;
      if (p.value) return x.elements.Name.focus();
      if (b.value) return x.elements.Password.focus();
      if (!s.value.trim()) return x.elements.Code.focus();
      l("install", {
        Name: o.value.trim(),
        Lang: a.value,
        Kind: "physical",
        Unit: i.value,
        Email: u.value.trim(),
        Password: d.value,
        Code: s.value.trim()
      });
    }
    return ($, x) => (f(), y(J, null, [
      (f(), G(Xi, { to: "body > header" }, [
        g("div", $1, [
          g("strong", null, h(c("کاروانک", "Carvanak")), 1),
          g("b", null, h(c("نصب فروشگاه", "Store setup")), 1),
          N(st, {
            variant: "outline",
            size: "sm",
            "icon-label": c("تغییر روشنایی", "Toggle theme"),
            "aria-pressed": r.value,
            onClick: w
          }, {
            default: j(() => [
              N(Fe, {
                name: r.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ]),
            _: 1
          }, 8, ["icon-label", "aria-pressed"])
        ])
      ])),
      g("form", {
        class: "setup-form",
        onSubmit: Ue(k, ["prevent"])
      }, [
        g("div", E1, [
          g("h1", null, h(c("فروشگاه‌تان را بسازید", "Create your store")), 1),
          g("p", null, h(c(
            "برای شروع، مشخصات فروشگاه و مدیر اصلی را وارد کنید.",
            "Enter your store details and the owner’s credentials."
          )), 1)
        ]),
        g("section", null, [
          g("h2", null, [
            N(Fe, { name: "store" }),
            Z(h(c("مشخصات فروشگاه", "Store details")), 1)
          ]),
          g("div", O1, [
            N(hl, {
              modelValue: o.value,
              "onUpdate:modelValue": x[0] || (x[0] = (S) => o.value = S),
              name: "Name",
              required: "",
              autocomplete: "organization",
              label: c("نام فروشگاه", "Store name"),
              error: v.value && p.value ? c(
                "نام معتبر و کوتاه‌تری وارد کنید.",
                "Enter a valid, shorter name."
              ) : ""
            }, null, 8, ["modelValue", "label", "error"]),
            g("div", null, [
              N(Mi, {
                "show-label": "",
                modelValue: a.value,
                "onUpdate:modelValue": x[1] || (x[1] = (S) => a.value = S),
                label: c("زبان", "Language"),
                options: [
                  { value: "fa", label: "فارسی" },
                  { value: "en", label: "English" }
                ]
              }, null, 8, ["modelValue", "label"])
            ]),
            g("div", null, [
              N(Mi, {
                "show-label": "",
                modelValue: i.value,
                "onUpdate:modelValue": x[2] || (x[2] = (S) => i.value = S),
                label: c("واحد نمایش", "Display currency"),
                options: [
                  { value: "IRT", label: c("تومان", "Toman") },
                  { value: "IRR", label: c("ریال", "Rial") }
                ]
              }, null, 8, ["modelValue", "label", "options"])
            ]),
            g("div", null, [
              g("span", I1, h(c("نوع فروشگاه", "Store type")), 1),
              g("div", A1, [
                N(Fe, {
                  name: "package",
                  size: 16
                }),
                Z(h(c("کالای فیزیکی", "Physical goods")), 1)
              ])
            ])
          ])
        ]),
        g("section", null, [
          g("h2", null, [
            N(Fe, { name: "user-round" }),
            Z(h(c("مدیر فروشگاه", "Store owner")), 1)
          ]),
          g("div", P1, [
            N(hl, {
              modelValue: u.value,
              "onUpdate:modelValue": x[3] || (x[3] = (S) => u.value = S),
              name: "Email",
              dir: "ltr",
              type: "email",
              maxlength: "254",
              required: "",
              autocomplete: "username",
              label: c("ایمیل مدیر", "Admin email")
            }, null, 8, ["modelValue", "label"]),
            N(po, {
              modelValue: d.value,
              "onUpdate:modelValue": x[4] || (x[4] = (S) => d.value = S),
              name: "Password",
              "show-label": c("نمایش رمز عبور", "Show password"),
              required: "",
              autocomplete: "new-password",
              label: c("رمز عبور", "Password"),
              help: c("حداقل ۱۲ نویسه", "At least 12 characters"),
              error: v.value && b.value ? c(
                "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
                "Use 12 characters or more, up to 256 bytes."
              ) : ""
            }, null, 8, ["modelValue", "show-label", "label", "help", "error"])
          ])
        ]),
        g("section", null, [
          g("h2", null, [
            N(Fe, { name: "shield-check" }),
            Z(h(c("تأیید نصب", "Verify installation")), 1)
          ]),
          g("div", T1, [
            N(hl, {
              modelValue: s.value,
              "onUpdate:modelValue": x[5] || (x[5] = (S) => s.value = S),
              name: "Code",
              help: c("کد یک‌بارمصرف را از فایل ⁦setup.key⁩ در پوشهٔ داده‌های سرور بردارید.", "Copy the single-use code from setup.key in the server data directory."),
              required: "",
              dir: "ltr",
              autocomplete: "off",
              type: "password",
              label: c("کد نصب", "Setup code"),
              error: v.value && !s.value.trim() ? c("کد نصب را وارد کنید.", "Enter the setup code.") : ""
            }, {
              hintIcon: j(() => [
                N(Fe, {
                  name: "info",
                  size: 14
                })
              ]),
              _: 1
            }, 8, ["modelValue", "help", "label", "error"])
          ])
        ]),
        g("footer", null, [
          e.error ? (f(), y("span", V1, h(e.error), 1)) : M("", !0),
          N(st, {
            type: "submit",
            size: "sm",
            busy: e.busy
          }, {
            default: j(() => [
              Z(h(c("ساخت فروشگاه", "Create store")), 1),
              N(Fe, {
                name: "chevron-left",
                size: 16
              })
            ]),
            _: 1
          }, 8, ["busy"])
        ])
      ], 32)
    ], 64));
  }
}, q1 = ["aria-labelledby"], M1 = { class: "between" }, D1 = ["id"], vn = {
  __name: "Overlay",
  props: /* @__PURE__ */ mt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue"), n = A(), l = Cl();
    let a;
    return Kt(() => {
      var i;
      (i = n.value) != null && i.open && n.value.close();
    }), $e(
      [t, n],
      ([i, o]) => {
        o && (i && !o.open ? (a = document.activeElement, o.showModal()) : !i && o.open && o.close());
      },
      { flush: "post" }
    ), (i, o) => (f(), y("dialog", {
      ref_key: "el",
      ref: n,
      class: it(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": C(l),
      onClose: o[2] || (o[2] = (s) => {
        var u;
        t.value = !1, (u = C(a)) == null || u.focus();
      }),
      onClick: o[3] || (o[3] = Ue((s) => n.value.close(), ["self"]))
    }, [
      g("div", null, [
        g("div", M1, [
          g("h2", { id: C(l) }, h(e.title), 9, D1),
          g("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: o[0] || (o[0] = Ue((s) => n.value.close(), ["stop"])),
            onMousedown: o[1] || (o[1] = Ue(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        Ce(i.$slots, "default")
      ])
    ], 42, q1));
  }
}, N1 = ["aria-label"], L1 = { key: 0 }, F1 = {
  key: 0,
  role: "alert"
}, B1 = { key: 1 }, U1 = { key: 2 }, j1 = {
  key: 3,
  class: "notice-list"
}, z1 = ["disabled", "onClick"], H1 = { dir: "auto" }, W1 = { key: 0 }, K1 = { dir: "auto" }, _1 = ["href"], G1 = {
  key: 1,
  role: "status"
}, J1 = {
  key: 2,
  role: "alert"
}, Y1 = ["disabled"], Au = "/admin/api/me/notices", X1 = {
  __name: "NoticeMenu",
  props: ["pages", "t", "locale"],
  setup(e) {
    const t = [
      { key: "reviews", title: e.t("دیدگاه", "Review"), path: "/checkout/api/moderation" },
      { key: "ratings", title: e.t("امتیاز", "Rating"), path: "/checkout/api/ratings/pending" }
    ].filter((D) => e.pages.has(D.key)), n = A(), l = A(), a = A(!1), i = A(), o = A(), s = A([]), u = A(/* @__PURE__ */ new Set()), d = A(!1), r = A(!1), c = A(""), v = A(!1), m = F(() => s.value.filter((D) => !u.value.has(D.key)).length), p = (D) => D.toLocaleString(e.locale);
    let b = 0, w = 0;
    async function k(D) {
      const q = await fetch(D, { cache: "no-store" });
      if (!q.ok) throw Error();
      return q.json();
    }
    async function $(D, q = !1) {
      const V = await k(D.path + (q ? "?authors=1&item=" : ""));
      return (V.reviews || V).map((H, ne) => {
        var Q, oe;
        return {
          source: D,
          key: D.key + "/" + H.id,
          id: H.id,
          author: H.author,
          item: H.item || (H.kind === "product" ? H.key : ""),
          name: (oe = (Q = V.items) == null ? void 0 : Q[ne]) == null ? void 0 : oe.name,
          text: D.key === "reviews" ? H.text : H.stars ? p(H.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function x() {
      const D = ++b;
      try {
        const [q, V] = await Promise.all([k(Au), Promise.all(t.map((H) => $(H)))]);
        if (D !== b) return;
        s.value = V.flat(), u.value = /* @__PURE__ */ new Set([...u.value, ...q]), r.value = !0, d.value = !1;
      } catch {
        D === b && (d.value = !0);
      }
    }
    async function S(D) {
      if (!(v.value || u.value.has(D.key))) {
        v.value = !0;
        try {
          if ((await fetch(Au, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [D.key] }) })).status !== 204) throw Error();
          u.value.add(D.key), i.value === D && (c.value = "");
        } catch {
          i.value === D && (c.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          v.value = !1;
        }
      }
    }
    async function L(D) {
      var V, H, ne, Q;
      const q = ++w;
      n.value.open = !1, l.value.focus(), i.value = null, c.value = "", a.value = !0;
      try {
        const oe = (await $(D.source, !0)).find((Y) => Y.key === D.key);
        if (!(oe != null && oe.text)) throw Error();
        if (q !== w || !a.value) return;
        if (oe.item && !oe.name) {
          const Y = await k("/api/v1/catalog/variants?preview=" + encodeURIComponent(oe.item)).catch(() => null);
          oe.name = (H = (V = Y == null ? void 0 : Y.rows) == null ? void 0 : V.find((_) => _.item.id === oe.item)) == null ? void 0 : H.item.title;
        }
        if (q !== w || !a.value) return;
        i.value = oe, await rt(), await new Promise((Y) => requestAnimationFrame(() => requestAnimationFrame(Y))), q === w && a.value && ((ne = o.value) != null && ne.getClientRects().length) && ((Q = o.value.closest("dialog")) != null && Q.open) && await S(i.value);
      } catch {
        q === w && (c.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function T(D) {
      n.value.contains(D.target) || (n.value.open = !1);
    }
    return Qe(() => {
      x(), document.addEventListener("pointerdown", T);
      for (const D of t) window.addEventListener(D.key + "-count", x);
    }), It(() => {
      b++, w++, document.removeEventListener("pointerdown", T);
      for (const D of t) window.removeEventListener(D.key + "-count", x);
    }), (D, q) => {
      var V;
      return f(), y(J, null, [
        g("details", {
          ref_key: "menu",
          ref: n,
          class: "head-queue",
          onToggle: q[1] || (q[1] = (H) => n.value.open && x()),
          onKeydown: q[2] || (q[2] = xt((H) => {
            n.value.open = !1, l.value.focus();
          }, ["esc"]))
        }, [
          g("summary", {
            ref_key: "bell",
            ref: l,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (r.value && !d.value ? " · " + p(m.value) + e.t(" جدید", " new") : "")
          }, [
            q[6] || (q[6] = g("svg", { "aria-hidden": "true" }, [
              g("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            r.value && !d.value && m.value ? (f(), y("small", L1, h(p(m.value)), 1)) : M("", !0)
          ], 8, N1),
          g("div", null, [
            g("strong", null, h(e.t("اعلان‌ها", "Notifications")), 1),
            d.value ? (f(), y("p", F1, [
              Z(h(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              g("button", { onClick: x }, h(e.t("تلاش دوباره", "Retry")), 1)
            ])) : r.value ? s.value.length ? (f(), y("div", j1, [
              (f(!0), y(J, null, me(s.value, (H) => (f(), y("button", {
                key: H.key,
                class: it(["notice-row", { pending: !u.value.has(H.key) }]),
                disabled: v.value,
                onClick: (ne) => L(H)
              }, [
                g("span", null, h(H.source.title) + " " + h(H.name || H.author || ""), 1),
                g("small", null, h(u.value.has(H.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                g("bdi", H1, h(H.text), 1)
              ], 10, z1))), 128))
            ])) : (f(), y("p", U1, h(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (f(), y("p", B1, h(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (f(), y("a", {
              key: 4,
              href: "#messages",
              onClick: q[0] || (q[0] = (H) => n.value.open = !1)
            }, h(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : M("", !0)
          ])
        ], 544),
        (f(), G(Xi, { to: "body" }, [
          N(vn, {
            modelValue: a.value,
            "onUpdate:modelValue": q[5] || (q[5] = (H) => a.value = H),
            class: "notice-detail",
            title: ((V = i.value) == null ? void 0 : V.source.title) || e.t("اعلان", "Notification")
          }, {
            default: j(() => [
              i.value ? (f(), y("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: o
              }, [
                i.value.author || i.value.name ? (f(), y("strong", W1, h([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : M("", !0),
                g("p", K1, h(i.value.text), 1),
                g("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: q[3] || (q[3] = (H) => a.value = !1)
                }, h(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, _1)
              ], 512)) : c.value ? M("", !0) : (f(), y("p", G1, h(e.t("در حال دریافت…", "Loading…")), 1)),
              c.value ? (f(), y("p", J1, [
                Z(h(c.value) + " ", 1),
                i.value ? (f(), y("button", {
                  key: 0,
                  disabled: v.value,
                  onClick: q[4] || (q[4] = (H) => S(i.value))
                }, h(e.t("ثبت دوباره", "Retry")), 9, Y1)) : M("", !0)
              ])) : M("", !0)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]))
      ], 64);
    };
  }
};
function Z1() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, n;
  function l() {
    clearTimeout(n), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function a(i) {
    var d;
    const o = (d = i.target) == null ? void 0 : d.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
    if (!o || t === o || !o.querySelector("svg") || o.closest("dialog") || i.type === "focusin" && !o.matches(":focus-visible")) return;
    const s = o.getAttribute("aria-label") || o.title, u = o.closest(".nav-small .workbar");
    !s || !u && (o.closest(".workbar") || o.innerText.trim()) || (l(), t = o, o.title && (o.dataset.hintTitle = o.title, o.removeAttribute("title")), n = window.setTimeout(() => {
      var b;
      if (!o.isConnected) return l();
      e.textContent = s, e.hidden = !1;
      const r = o.getBoundingClientRect(), c = e.offsetWidth, v = e.offsetHeight;
      let m = r.left + (r.width - c) / 2, p = r.top - v - 8;
      if (u) {
        const w = u.getBoundingClientRect();
        m = u.matches(":dir(rtl)") ? w.left - c - 8 : w.right + 8;
        const k = (b = document.querySelector("body > header")) == null ? void 0 : b.getBoundingClientRect();
        p = Math.max(r.top + (r.height - v) / 2, ((k == null ? void 0 : k.bottom) ?? 0) + 4);
      } else o.closest(".workbar") ? (m = r.left > c + 8 ? r.left - c - 8 : r.right + 8, p = r.top + (r.height - v) / 2) : p < 6 && (p = r.bottom + 8);
      e.style.left = Math.max(6, Math.min(m, innerWidth - c - 6)) + "px", e.style.top = Math.max(6, Math.min(p, innerHeight - v - 6)) + "px";
    }, 280));
  }
  document.addEventListener("pointerover", (i) => {
    i.pointerType === "mouse" && a(i);
  }), document.addEventListener("focusin", a);
  for (const i of ["pointerout", "focusout"]) document.addEventListener(i, (o) => {
    t && !t.contains(o.relatedTarget) && l();
  });
  document.addEventListener("keydown", (i) => {
    i.key === "Escape" && l();
  }), document.addEventListener("input", l, !0), document.addEventListener("scroll", l, !0), document.addEventListener("click", l, !0), window.addEventListener("resize", l);
}
const Q1 = {
  callbackUrl: "نشانی بازخوانی",
  receiptId: "رسید",
  returnUrl: "نشانی بازگشت",
  providerPaymentId: "مرجع درگاه",
  country: "کشور",
  totalInventory: "کل موجودی",
  detail: "شرح",
  occurredAtUtc: "زمان رخداد",
  productSlug: "نشانی کالا",
  resolvedAtUtc: "زمان حل",
  closedAtUtc: "زمان بسته شدن",
  outcome: "نتیجه",
  unread: "خوانده‌نشده",
  settledAtUtc: "تاریخ تسویه",
  commission: "کمیسیون",
  limits: "محدودیت‌ها",
  formatVersion: "نسخهٔ قالب",
  signingKeyId: "کلید امضا",
  allowedMachineHash: "اثر انگشت مجاز",
  boundAtUtc: "زمان اتصال",
  serialNumber: "شماره سریال",
  keyPrefix: "پیشوند کلید",
  expireDate: "انقضا",
  revokedAtUtc: "زمان ابطال",
  statusReason: "علت وضعیت",
  retiredAtUtc: "تاریخ بازنشستگی",
  issuedAt: "زمان صدور",
  publicKeyPem: "کلید عمومی",
  signature: "امضا",
  issuedAtUtc: "تاریخ صدور",
  purpose: "نوع پرداخت",
  providerTrackingCode: "کد پیگیری",
  successNotificationStatus: "وضعیت اطلاع‌رسانی",
  lastOrchestrationAttemptedAt: "آخرین پیگیری",
  successNotificationAttemptedAt: "زمان اطلاع‌رسانی",
  lastOrchestrationError: "خطای پیگیری",
  successNotificationError: "خطای اطلاع‌رسانی",
  secondaryQuantity: "تعداد دوم",
  item: "کالا",
  currency: "ارز",
  saleType: "نوع فروش",
  unit: "واحد",
  primaryUnit: "واحد اصلی",
  secondaryUnit: "واحد دوم",
  accountingRemainder: "مانده حساب",
  remainderWithoutCheque: "مانده بدون چک",
  quantityCreditRemainder: "مانده اعتبار تعدادی",
  creditRemainder: "مانده اعتبار",
  discountRate: "نرخ تخفیف",
  version: "نسخه",
  customerType: "نوع مشتری",
  createdAt: "تاریخ ایجاد",
  updatedAt: "تاریخ ویرایش",
  typeId: "نوع معرف",
  referralType: "نوع معرف",
  phones: "تلفن‌ها",
  addresses: "نشانی‌ها",
  normalized: "شماره استاندارد",
  lastText: "آخرین پیام",
  ownerName: "نام مشتری",
  lastMessageAtUtc: "آخرین پیام",
  referralCode: "کد معرفی",
  validFrom: "شروع اعتبار",
  validTo: "پایان اعتبار",
  usageLimit: "سقف استفاده",
  usedCount: "دفعات استفاده",
  revision: "نسخه",
  isDeleted: "حذف شده",
  activationKey: "کلید فعال‌سازی",
  isEnabled: "فعال",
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
  drafts: "واریزها",
  bankAccountId: "شناسهٔ حساب بانکی",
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
  purchaseId: "فاکتور پرداخت‌شده",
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
}, Cf = {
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
}, Pu = {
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
}, Jt = (e, t) => t(Q1[e] || Cf[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), e0 = {
  "/v1/api/Receipt": "ثبت رسید مستقل",
  "/v1/api/Receipt/BasedOnInvoice": "ثبت رسید فاکتور",
  "/v1/api/Order/WalletTopUps": "ثبت سفارش شارژ کیف پول",
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function t0(e, t, n, l, a, i) {
  var s, u;
  const o = [];
  for (const [d, r] of Object.entries(e.paths))
    if (!(d === "/admin/api/ticket-assignees" || d.includes("/Me/") || d.startsWith("/my-") || d.includes("WalletTopUps") && t !== "order" || d.includes("/Debug/") || d.includes("/Callback/") || d.startsWith("/callback/")) && !(t === "wishlist" && d !== "/admin/api/popular-wishes") && !(t === "identity" && !d.startsWith("/admin/api/sessions")) && !(t === "catalog" && !d.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && d !== "/checkout/api/moderation" || t === "ratings" && d !== "/checkout/api/ratings/pending") && !(t === "notification" && d !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(d)) && !(t === "integration" && !d.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(d)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(d) || !a && d.startsWith("/signing-keys/"))))
      for (const [c, v] of Object.entries(r)) {
        if (!l && c !== "get") continue;
        const m = d.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((L) => !L.startsWith("{")), p = m[0], b = m.at(-1), w = {
          get: d.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[c], k = n(
          e0[d] || (Pu[b] ? (["keys", "Preferences"].includes(b) ? w + " " : "") + Pu[b] : m.length > 1 ? w + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[b] || b) : w) + " " + (Cf[p] || { api: "فروشگاه", media: "رسانه" }[p] || p),
          c.toUpperCase() + " · " + m.join(" / ")
        ), $ = ((s = v.requestBody) == null ? void 0 : s.content) || {};
        let x = gs(e, ((u = $["application/json"]) == null ? void 0 : u.schema) || {});
        if (d === "/attributions/record" && t === "referral") {
          const { purchaseId: L, code: T } = x.properties;
          x = { type: "object", properties: { purchaseId: L, code: T }, required: ["purchaseId", "code"] };
        }
        const S = (v.parameters || []).filter(
          (L) => ["path", "query"].includes(L.in) && !(d === "/tickets/search" && L.name === "preview")
        );
        o.push({
          title: k,
          method: c,
          path: d,
          resource: p,
          params: S,
          schema: x,
          binary: !!v.requestBody && !$["application/json"],
          key: c + " " + d
        });
      }
  return o;
}
function gs(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Di(e) {
  return Array.isArray(e) ? e.map(Di) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, n]) => [t, Di(n)])
  ) : e;
}
async function lt(e, t = "get", n) {
  var o;
  const l = n instanceof File, a = await fetch(e, {
    method: t.toUpperCase(),
    cache: "no-store",
    redirect: "error",
    headers: {
      "X-Carvanak": "1",
      "Content-Type": l ? "application/octet-stream" : "application/json"
    },
    body: l ? n : n === void 0 ? void 0 : JSON.stringify(n)
  });
  if (!a.ok) {
    const s = await a.json().catch(() => ({}));
    throw Object.assign(
      new Error(s.detail || s.message || s.code || ""),
      { status: a.status }
    );
  }
  if (a.status === 204) return null;
  if (a.headers.get("content-disposition") || (o = a.headers.get("content-type")) != null && o.includes("spreadsheet")) {
    const s = document.createElement("a");
    return s.href = URL.createObjectURL(await a.blob()), s.download = "download", s.click(), setTimeout(() => URL.revokeObjectURL(s.href), 3e4), null;
  }
  const i = await a.text();
  if (!i) return null;
  try {
    return JSON.parse(i);
  } catch {
    return i;
  }
}
const n0 = ["aria-label", "disabled"], l0 = ["src"], a0 = { class: "portrait-editor" }, i0 = ["src"], o0 = ["disabled"], s0 = ["disabled"], r0 = ["value"], u0 = ["value"], d0 = {
  key: 0,
  role: "alert"
}, c0 = ["disabled"], Fo = "/admin/api/me", f0 = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = A(), n = A({}), l = A(!1), a = A(!1), i = A("");
    async function o() {
      i.value = "";
      try {
        t.value = await lt(Fo);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    Qe(o);
    async function s(d) {
      const r = d.target.files[0];
      if (d.target.value = "", !r) return;
      a.value = !0, i.value = "";
      let c;
      try {
        if (r.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(r.type)) throw Error();
        c = await createImageBitmap(r);
        const v = document.createElement("canvas"), m = Math.min(c.width, c.height);
        v.width = v.height = 256;
        const p = v.getContext("2d");
        p.fillStyle = "#fff", p.fillRect(0, 0, 256, 256), p.drawImage(c, (c.width - m) / 2, (c.height - m) / 2, m, m, 0, 0, 256, 256), n.value.portrait = v.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        c == null || c.close(), a.value = !1;
      }
    }
    async function u() {
      if (!a.value) {
        a.value = !0;
        try {
          const d = { name: (n.value.name || "").trim(), phone: (n.value.phone || "").replace(/[۰-۹٠-٩]/g, (r) => r.charCodeAt(0) & 15).trim() };
          n.value.portrait !== t.value.portrait && (d.portrait = n.value.portrait), await lt(Fo, "put", d), t.value = await lt(Fo), l.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, r) => {
      var c, v;
      return f(), y(J, null, [
        g("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((c = t.value) == null ? void 0 : c.name) || ""),
          disabled: !t.value && !i.value,
          onClick: r[0] || (r[0] = (m) => t.value ? (n.value = { ...t.value }, i.value = "", l.value = !0) : o())
        }, [
          (v = t.value) != null && v.portrait ? (f(), y("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, l0)) : (f(), G(Fe, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          g("span", null, h(!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile")), 1)
        ], 8, n0),
        N(vn, {
          modelValue: l.value,
          "onUpdate:modelValue": r[5] || (r[5] = (m) => l.value = m),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: j(() => [
            g("form", {
              class: "staff-card-form",
              onSubmit: Ue(u, ["prevent"])
            }, [
              g("div", a0, [
                n.value.portrait ? (f(), y("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + n.value.portrait,
                  alt: ""
                }, null, 8, i0)) : (f(), G(Fe, {
                  key: 1,
                  class: "staff-placeholder",
                  name: "user-round",
                  size: 32
                })),
                g("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: s
                }, null, 544),
                g("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: r[1] || (r[1] = (m) => d.$refs.photoInput.click())
                }, h(e.t("انتخاب عکس", "Choose photo")), 9, o0),
                n.value.portrait ? (f(), y("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: r[2] || (r[2] = (m) => n.value.portrait = "")
                }, h(e.t("حذف عکس", "Remove photo")), 9, s0)) : M("", !0)
              ]),
              g("label", null, [
                Z(h(e.t("ایمیل ورود", "Sign-in email")), 1),
                g("input", {
                  type: "email",
                  dir: "ltr",
                  readonly: "",
                  value: n.value.email
                }, null, 8, r0)
              ]),
              g("label", null, [
                Z(h(e.t("نقش", "Role")), 1),
                g("input", {
                  readonly: "",
                  value: e.owner ? e.t("مالک", "Owner") : n.value.role
                }, null, 8, u0)
              ]),
              g("label", null, [
                Z(h(e.t("نام و نام خانوادگی", "Full name")), 1),
                Ee(g("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (m) => n.value.name = m),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [tt, n.value.name]
                ])
              ]),
              g("label", null, [
                Z(h(e.t("شماره تماس", "Phone")), 1),
                Ee(g("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (m) => n.value.phone = m),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [tt, n.value.phone]
                ])
              ]),
              i.value ? (f(), y("p", d0, h(i.value), 1)) : M("", !0),
              g("button", { disabled: a.value }, h(e.t("ذخیره", "Save")), 9, c0)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function v0(e, t, n) {
  const l = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), o = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", n("بخش‌های مدیریت", "Workspaces")), o.className = "search-empty", o.setAttribute("role", "status"), a.append(i, o), l.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const s = t.map((b) => {
    var x, S, L;
    const w = b.textContent.trim(), k = ((L = (S = (x = b.closest("details")) == null ? void 0 : x.querySelector("summary")) == null ? void 0 : S.firstChild) == null ? void 0 : L.textContent) || "", $ = b.hash === "#support" ? "تیکت ticket" : b.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: b, title: w, group: k, terms: [w, k, b.hash.slice(1), $].map(Zt) };
  });
  let u = -1, d = [];
  function r() {
    u = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function c() {
    e.value = "", r();
  }
  function v(b) {
    var k;
    if (!d.length) return;
    (k = i.children[u]) == null || k.setAttribute("aria-selected", "false"), u = (b + d.length) % d.length;
    const w = i.children[u];
    w.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", w.id), w.scrollIntoView({ block: "nearest" });
  }
  function m(b) {
    var k;
    const w = (k = d[b]) == null ? void 0 : k.link;
    w && (c(), w.click(), e.blur());
  }
  function p() {
    const b = Zt(e.value);
    if (!b) return r();
    d = s.filter((w) => w.terms.some((k) => k.includes(b))).sort((w, k) => Number(k.terms[0].includes(b)) - Number(w.terms[0].includes(b))), i.replaceChildren(), u = -1, e.removeAttribute("aria-activedescendant"), d.forEach(({ title: w, group: k }, $) => {
      const x = document.createElement("div");
      if (x.id = "workspace-option-" + $, x.setAttribute("role", "option"), x.setAttribute("aria-selected", "false"), x.textContent = w, k) {
        const S = document.createElement("small");
        S.textContent = k, x.append(S);
      }
      x.onclick = () => m($), i.append(x);
    }), o.hidden = d.length > 0, o.textContent = d.length ? "" : n("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), v(0);
  }
  a.onmousedown = (b) => b.preventDefault(), e.addEventListener("input", p), e.addEventListener("focus", p), e.addEventListener("blur", r), e.addEventListener("keydown", (b) => {
    if (!b.isComposing) {
      if (b.key === "Escape") {
        b.preventDefault(), c();
        return;
      }
      a.hidden || (b.key === "Enter" && (b.preventDefault(), m(u)), (b.key === "ArrowDown" || b.key === "ArrowUp") && (b.preventDefault(), v(u + (b.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const b of t) b.addEventListener("click", c);
}
const m0 = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function p0(e, t, n, l) {
  const a = [...e.querySelectorAll("a")], i = [], o = new Set(a.filter((d) => d.hash !== "#overview"));
  let s = {};
  try {
    s = JSON.parse(localStorage.getItem(l) || "{}") || {};
  } catch {
  }
  function u() {
    try {
      localStorage.setItem(l, JSON.stringify(s));
    } catch {
    }
  }
  for (const [d, r, c] of [...m0, ["سایر", "Other", ""]]) {
    const v = [...o].filter(($) => !c || c.split(" ").includes($.hash.slice(1)));
    if (!v.length) continue;
    const m = document.createElement("details"), p = document.createElement("summary");
    m.dataset.group = r, p.textContent = n(d, r);
    const b = document.createElement("small");
    b.className = "nav-count", b.textContent = v.length.toLocaleString(document.documentElement.lang), p.append(b), m.append(p);
    const w = /* @__PURE__ */ new Map(), k = { catalog: n("کاتالوگ", "Catalog"), customer: n("مشتریان", "Customers"), identity: n("هویت", "Identity"), content: n("محتوا", "Content") };
    for (const $ of v) {
      const x = $.dataset.module || "";
      if (r === "Locations" || !k[x] || v.filter((S) => S.dataset.module === x).length < 2) {
        m.append($);
        continue;
      }
      if (!w.has(x)) {
        const S = document.createElement("details"), L = document.createElement("summary");
        S.dataset.group = r + "-" + x;
        const T = document.createElement("span");
        T.textContent = k[x], T.className = "branch-title", L.append(T), S.append(L), m.append(S), w.set(x, S), i.push(S), S.open = s[S.dataset.group] ?? !0, s[S.dataset.group] = S.open, L.addEventListener("click", () => {
          s[S.dataset.group] = !S.open, u();
        });
      }
      w.get(x).append($);
    }
    for (const $ of v) o.delete($);
    m.open = s[r] ?? i.length === 0, s[r] = m.open, p.addEventListener("click", () => {
      s[r] = !m.open, u();
    }), i.push(m), e.append(m);
  }
  return v0(t, a, n), function(r) {
    var c;
    for (const v of a)
      if (v.hash === r) {
        v.setAttribute("aria-current", "page");
        const m = v.closest("details");
        if (m) {
          m.open = !0;
          const p = (c = m.parentElement) == null ? void 0 : c.closest("details");
          p && (p.open = !0);
        }
        e.clientHeight && (e.scrollTop += v.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else v.removeAttribute("aria-current");
  };
}
const h0 = ["for"], g0 = { class: "ck-entry" }, y0 = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], b0 = ["disabled"], k0 = ["aria-label", "disabled"], w0 = ["aria-label", "aria-multiselectable", "aria-busy", "id"], C0 = ["role", "aria-label"], S0 = { key: 0 }, x0 = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], $0 = { "aria-hidden": "true" }, E0 = {
  key: 0,
  role: "status"
}, O0 = {
  key: 0,
  class: "ck-chips"
}, I0 = ["disabled", "aria-label", "onClick"], A0 = {
  key: 1,
  "aria-live": "polite"
}, Kn = {
  __name: "ComboBox",
  props: /* @__PURE__ */ mt({
    label: { type: String, required: !0 },
    options: { type: Array, required: !0 },
    required: Boolean,
    multiple: Boolean,
    searchable: Boolean,
    grouped: Boolean,
    navigation: Boolean,
    clearable: Boolean,
    disabled: Boolean,
    loading: Boolean,
    max: Number,
    placeholder: { default: "انتخاب کنید" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = bt(e, "modelValue"), a = t, i = Cl(), o = A(), s = A(), u = A(!1), d = A(""), r = A(-1), c = F(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), v = F(
      () => n.options.map(
        (_) => typeof _ == "string" ? { value: _, label: _ } : _
      )
    ), m = F(
      () => new Map(v.value.map((_) => [_.value, _.label]))
    ), p = F(
      () => v.value.map((_) => {
        const ie = n.grouped ? _.group || "سایر" : "";
        return {
          item: _,
          key: ie,
          term: Zt(_.label + " " + ie + " " + (_.keywords || ""))
        };
      })
    ), b = F(() => {
      const _ = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const ie = Zt(d.value);
      for (const { item: I, key: P, term: E } of p.value)
        E.includes(ie) && (_.has(P) || _.set(P, []), _.get(P).push(I));
      let U = 0;
      return Array.from(_, ([I, P]) => ({
        name: I,
        rows: P.map((E) => ({ ...E, index: U++ }))
      }));
    }), w = F(() => b.value.flatMap((_) => _.rows)), k = (_) => c.value.includes(_.value), $ = (_) => _.disabled || !k(_) && n.multiple && n.max != null && c.value.length >= n.max, x = F(() => w.value.filter((_) => !$(_)));
    function S(_) {
      r.value = _, rt(
        () => {
          var ie, U;
          return (U = (ie = o.value) == null ? void 0 : ie.querySelector('[data-active="true"]')) == null ? void 0 : U.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function L() {
      var _;
      S(((_ = x.value.find(k) || x.value[0]) == null ? void 0 : _.index) ?? -1);
    }
    $e(x, () => {
      u.value && L();
    }), $e(d, (_) => a("search", _)), $e(
      () => n.disabled,
      (_) => {
        _ && H();
      }
    );
    function T() {
      s.value.focus(), u.value ? H() : V();
    }
    const D = A();
    function q() {
      if (!u.value || !D.value) return;
      const _ = o.value.getBoundingClientRect(), ie = D.value, U = Math.max(_.width, 184), I = getComputedStyle(o.value).direction === "rtl" ? _.right - U : _.left, P = innerHeight - _.bottom < 190 && _.top > innerHeight - _.bottom;
      Object.assign(ie.style, {
        width: U + "px",
        left: Math.max(8, Math.min(I, innerWidth - U - 8)) + "px",
        top: P ? "auto" : _.bottom + 5 + "px",
        bottom: P ? innerHeight - _.top + 5 + "px" : "auto"
      });
    }
    $e(u, (_, ie, U) => {
      !n.navigation || !_ || (q(), window.addEventListener("scroll", q, !0), window.addEventListener("resize", q), U(() => {
        window.removeEventListener("scroll", q, !0), window.removeEventListener("resize", q);
      }));
    }, { flush: "post" });
    function V() {
      n.disabled || u.value || (u.value = !0, L());
    }
    function H() {
      u.value = !1, d.value = "", r.value = -1;
    }
    function ne(_) {
      l.value = c.value.filter((ie) => ie !== _), s.value.focus();
    }
    function Q(_) {
      !_ || $(_) || (n.multiple ? (k(_) ? ne(_.value) : l.value = [...c.value, _.value], d.value = "") : (n.navigation ? a("navigate", _.value) : l.value = _.value, H()), s.value.focus());
    }
    function oe(_) {
      if (_.isComposing) return;
      if (_.key === "Backspace" && n.multiple && !d.value && c.value.length) {
        _.preventDefault(), ne(c.value.at(-1));
        return;
      }
      if (_.key === "Escape" && u.value) {
        _.preventDefault(), _.stopPropagation(), H();
        return;
      }
      if (_.key === "Tab") {
        H();
        return;
      }
      if (_.key === "Enter" || !n.searchable && _.key === " ") {
        _.preventDefault(), u.value ? Q(w.value[r.value]) : V();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(_.key) || n.searchable && ["Home", "End"].includes(_.key) && d.value)
        return;
      _.preventDefault();
      const ie = x.value, U = u.value;
      if (V(), !ie.length) return;
      const I = ie.findIndex((E) => E.index === r.value), P = _.key === "Home" ? 0 : _.key === "End" ? ie.length - 1 : U ? (I + (_.key === "ArrowDown" ? 1 : -1) + ie.length) % ie.length : _.key === "ArrowUp" ? ie.length - 1 : Math.max(I, 0);
      S(ie[P].index);
    }
    function Y(_) {
      var ie;
      !o.value.contains(_.target) && !((ie = o.value.closest("dialog")) != null && ie.contains(_.target)) && H();
    }
    return Qe(() => document.addEventListener("pointerdown", Y)), It(() => document.removeEventListener("pointerdown", Y)), (_, ie) => (f(), y("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: ie[4] || (ie[4] = (U) => {
        o.value.contains(U.relatedTarget) || H();
      })
    }, [
      g("label", { for: C(i) }, h(e.label), 9, h0),
      g("div", g0, [
        g("input", {
          ref_key: "input",
          ref: s,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !c.value.some((U) => U != null && U !== ""),
          id: C(i),
          "aria-expanded": u.value,
          "aria-controls": C(i) + "-list",
          "aria-activedescendant": u.value && r.value >= 0 ? C(i) + "-opt" + r.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: u.value && e.searchable ? d.value : e.multiple ? "" : m.value.get(l.value) ?? l.value ?? "",
          placeholder: u.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: oe,
          onClick: V,
          onInput: ie[0] || (ie[0] = (U) => {
            V(), d.value = U.target.value;
          })
        }, null, 40, y0),
        e.clearable && c.value.length ? (f(), y("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: ie[1] || (ie[1] = (U) => {
            l.value = e.multiple ? [] : null, H(), s.value.focus();
          })
        }, " × ", 8, b0)) : M("", !0),
        g("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": u.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: ie[2] || (ie[2] = Ue(() => {
          }, ["prevent"])),
          onClick: T
        }, [...ie[5] || (ie[5] = [
          g("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            g("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, k0)
      ]),
      Ee(g("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: D,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: C(i) + "-list",
        onMousedown: ie[3] || (ie[3] = Ue(() => {
        }, ["prevent"]))
      }, [
        (f(!0), y(J, null, me(b.value, (U) => (f(), y("div", {
          key: U.name,
          role: U.name ? "group" : void 0,
          "aria-label": U.name || void 0
        }, [
          U.name ? (f(), y("strong", S0, h(U.name), 1)) : M("", !0),
          (f(!0), y(J, null, me(U.rows, (I) => (f(), y("div", {
            key: I.value,
            "data-value": I.value,
            role: "option",
            id: C(i) + "-opt" + I.index,
            "aria-selected": k(I),
            "aria-disabled": !!$(I),
            "data-active": r.value === I.index,
            onClick: (P) => Q(I)
          }, [
            Z(h(I.label), 1),
            g("span", $0, h(k(I) ? "✓" : ""), 1)
          ], 8, x0))), 128))
        ], 8, C0))), 128)),
        w.value.length ? M("", !0) : (f(), y("p", E0, h(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, w0), [
        [Dt, u.value]
      ]),
      e.multiple && c.value.length ? (f(), y("div", O0, [
        (f(!0), y(J, null, me(c.value, (U) => (f(), y("span", {
          class: "pill",
          key: U
        }, [
          Z(h(m.value.get(U) ?? U), 1),
          g("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (m.value.get(U) ?? U),
            onClick: (I) => ne(U)
          }, " × ", 8, I0)
        ]))), 128))
      ])) : M("", !0),
      e.multiple && e.max != null ? (f(), y("small", A0, h(c.value.length) + " از " + h(e.max) + " انتخاب شده", 1)) : M("", !0)
    ], 544));
  }
}, P0 = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, T0 = { class: "dt-photo" }, V0 = ["src", "alt"], Tu = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = A(!1);
    return $e(
      () => t.src,
      () => n.value = !1
    ), (l, a) => (f(), y("span", T0, [
      e.src && !n.value ? (f(), y("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => n.value = !0)
      }, null, 40, V0)) : (f(), G(Fe, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function R0(e, t, { search: n = "", filters: l = {}, sort: a = [], locale: i = "fa" }) {
  const o = Zt(n), s = t.filter((c) => c.searchable !== !1), u = [];
  for (const { key: c, type: v } of t) {
    const m = l[c];
    if (m != null) {
      if (v === "number" || v === "date") {
        const p = v === "number" ? (b) => Number(
          String(b).replace(/[۰-۹٠-٩]/g, (w) => w.charCodeAt(0) & 15)
        ) : String;
        for (const b of ["min", "max"]) {
          if (m[b] == null || m[b] === "") continue;
          const w = p(m[b]);
          u.push(
            (k) => k[c] != null && k[c] !== "" && (b === "min" ? p(k[c]) >= w : p(k[c]) <= w)
          );
        }
      } else if (Array.isArray(m)) {
        if (m.length) {
          const p = new Set(m);
          u.push((b) => p.has(b[c]));
        }
      } else if (Zt(m)) {
        const p = Zt(m);
        u.push((b) => Zt(b[c]).includes(p));
      }
    }
  }
  const d = o || u.length ? e.filter(
    (c) => u.every((v) => v(c)) && (!o || s.some((v) => Zt(c[v.key]).includes(o)))
  ) : e;
  if (!a.length) return d;
  const r = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return d.slice().sort((c, v) => {
    for (const { key: m, desc: p } of a) {
      const b = c[m], w = v[m];
      if (b == null && w == null) continue;
      if (b == null || w == null) return b == null ? 1 : -1;
      const k = typeof b == "number" && typeof w == "number" ? b - w : r(b, w);
      if (k) return p ? -k : k;
    }
    return 0;
  });
}
function q0(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function M0(e, t, n) {
  const l = e.find((i) => i.key === t), a = n ? e.slice() : [];
  return l ? l.desc ? a.filter((i) => i.key !== t) : n ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function D0(e, t) {
  const n = (a) => {
    let i = String(a ?? "");
    return typeof a != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, l = (a) => a.map(n).join(",");
  return "\uFEFF" + [
    l(t.map((a) => a.label)),
    ...e.map((a) => l(t.map((i) => a[i.key])))
  ].join(`\r
`);
}
function Za(e, t = {}) {
  const n = e.map((i) => i.key), l = (i) => Array.isArray(i) ? [...new Set(i.filter((o) => n.includes(o)))] : [], a = l(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...l(t == null ? void 0 : t.order), ...n])],
    hidden: a.length === n.length ? [] : a,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((i) => {
        var o;
        return [
          i.key,
          Math.min(
            600,
            Math.max(100, Number((o = t == null ? void 0 : t.widths) == null ? void 0 : o[i.key]) || i.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const sr = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var a;
  return we("span", { class: "pill", "data-tone": e }, [
    (a = n.default) == null ? void 0 : a.call(n),
    t && we(
      "button",
      {
        type: "button",
        "aria-label": t,
        onClick: () => l("remove")
      },
      "×"
    )
  ]);
};
sr.props = ["tone", "removeLabel"];
sr.emits = ["remove"];
const El = ({ tone: e = "info", toast: t, dismissible: n }, { slots: l, emit: a }) => {
  var i;
  return we(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (i = l.default) == null ? void 0 : i.call(l),
      (t || n) && we(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => a("dismiss")
        },
        "×"
      )
    ]
  );
};
El.props = { tone: String, toast: Boolean, dismissible: Boolean };
El.emits = ["dismiss"];
const ys = ({ skeleton: e, label: t = "در حال بارگذاری" }) => we("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  we("span", { class: e ? "ck-hidden" : "ck-spin" }),
  we("span", { class: e ? "ck-hidden" : "" }, t)
]);
ys.props = { skeleton: Boolean, label: String };
const Sf = ({ title: e }, { slots: t }) => {
  var n, l;
  return we("div", { class: "ck-empty" }, [
    (n = t.icon) == null ? void 0 : n.call(t),
    we("h3", e),
    (l = t.default) == null ? void 0 : l.call(t)
  ]);
};
Sf.props = ["title"];
const ho = ({ modelValue: e, total: t, edges: n, label: l = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const o = (u, d) => we(
    "button",
    {
      type: "button",
      "aria-label": d || (a === "fa" ? "صفحهٔ " : "Page ") + u.toLocaleString(a),
      disabled: u < 1 || u > t || n && !!d && u === e,
      "aria-current": !d && e === u ? "page" : void 0,
      onClick: () => i("update:modelValue", u)
    },
    d ? we("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(d) === (a === "fa") ? "rotate(180deg)" : "none" } }, [we("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(d) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : u.toLocaleString(a)
  ), s = Math.max(1, Math.min(e - 1, t - 2));
  return we("nav", { class: "ck-pages", "aria-label": l }, [
    n && o(1, a === "fa" ? "اول" : "First"),
    o(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (u, d) => o(s + d)),
    o(e + 1, a === "fa" ? "بعدی" : "Next"),
    n && o(t, a === "fa" ? "آخر" : "Last")
  ]);
};
ho.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ho.emits = ["update:modelValue"];
const Bo = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), N0 = {
  __name: "Pagination",
  props: /* @__PURE__ */ mt({
    total: Number,
    edges: { type: Boolean, default: Bo.edges },
    siblings: { type: Number, default: Bo.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: Bo.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue");
    return (n, l) => (f(), G(C(Bb), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (a) => t.value = a),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: j(() => [
        N(C(Gb), { class: "ck-pages lab-pages" }, {
          default: j(({ items: a }) => [
            e.edges ? (f(), G(C(jb), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: j(() => [...l[1] || (l[1] = [
                g("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  g("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : M("", !0),
            N(C(e1), { "aria-label": "قبلی" }, {
              default: j(() => [
                N(Fe, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (f(!0), y(J, null, me(a, (i, o) => (f(), y(J, { key: o }, [
              i.type === "page" ? (f(), G(C(Yb), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: j(() => [
                  Z(h(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (f(), G(C(Nb), {
                key: 1,
                index: o
              }, {
                default: j(() => [...l[2] || (l[2] = [
                  Z("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            N(C(Zb), { "aria-label": "بعدی" }, {
              default: j(() => [
                N(Fe, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (f(), G(C(Hb), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: j(() => [...l[3] || (l[3] = [
                g("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  g("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : M("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, L0 = ["role"], F0 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, B0 = ["stroke"], U0 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, j0 = {
  key: 1,
  d: "m79 56 10 10"
}, fi = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (f(), y("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      Ce(t.$slots, "icon", {}, () => [
        (f(), y("svg", F0, [
          n[1] || (n[1] = rc('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          g("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = g("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (f(), y("path", U0)) : (f(), y("path", j0))
          ], 8, B0)
        ]))
      ]),
      g("strong", null, h(e.title), 1),
      Ce(t.$slots, "default")
    ], 8, L0));
  }
}, z0 = ["aria-label", "placeholder", "onKeydown"], H0 = ["aria-label"], W0 = {
  __name: "SearchBox",
  props: /* @__PURE__ */ mt({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = A(n.value), a = A();
    let i;
    $e(n, (d) => {
      clearTimeout(i), l.value = d;
    });
    function o() {
      clearTimeout(i), n.value = l.value;
    }
    function s() {
      l.value = "", o();
    }
    function u() {
      clearTimeout(i), i = setTimeout(o, t.delay);
    }
    return It(() => clearTimeout(i)), (d, r) => (f(), y("div", {
      class: "ck-search",
      onClick: r[2] || (r[2] = (c) => a.value.focus())
    }, [
      Ce(d.$slots, "default"),
      Ee(g("input", {
        ref_key: "field",
        ref: a,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => l.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: u,
        onKeydown: [
          xt(Ue(o, ["prevent"]), ["enter"]),
          xt(Ue(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, z0), [
        [tt, l.value]
      ]),
      e.clearLabel && l.value ? (f(), y("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: r[1] || (r[1] = (c) => {
          s(), a.value.focus();
        })
      }, [...r[3] || (r[3] = [
        g("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          g("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, H0)) : M("", !0)
    ]));
  }
}, Qa = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), K0 = {
  key: 0,
  class: "dialog-head"
}, _0 = { class: "dialog-body" }, G0 = {
  key: 2,
  class: "dialog-actions"
}, xf = {
  __name: "Overlay",
  props: /* @__PURE__ */ mt({
    title: String,
    drawer: { type: Boolean, default: Qa.drawer },
    header: { type: Boolean, default: Qa.header },
    close: { type: Boolean, default: Qa.close },
    footer: { type: Boolean, default: Qa.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue");
    let n;
    function l() {
      n = document.activeElement;
    }
    function a(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, o) => (f(), G(C($h), {
      open: t.value,
      "onUpdate:open": o[0] || (o[0] = (s) => t.value = s)
    }, {
      default: j(() => [
        N(C(ig), null, {
          default: j(() => [
            N(C(ng), { class: "lab-mask" }),
            N(C(Zh), {
              class: it(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: a
            }, {
              default: j(() => [
                e.header && (e.title || e.close) ? (f(), y("div", K0, [
                  e.title ? (f(), G(C(gu), { key: 0 }, {
                    default: j(() => [
                      Z(h(e.title), 1)
                    ]),
                    _: 1
                  })) : M("", !0),
                  e.close ? (f(), G(C(Oh), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: j(() => [...o[1] || (o[1] = [
                      Z("×", -1)
                    ])]),
                    _: 1
                  })) : M("", !0)
                ])) : M("", !0),
                !e.header || !e.title ? (f(), G(C(gu), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: j(() => [
                    Z(h(e.label), 1)
                  ]),
                  _: 1
                })) : M("", !0),
                g("div", _0, [
                  Ce(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (f(), y("div", G0, [
                  Ce(i.$slots, "footer")
                ])) : M("", !0)
              ]),
              _: 3
            }, 8, ["class"])
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["open"]));
  }
}, J0 = { class: "lab-choice" }, Y0 = { key: 0 }, X0 = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ mt({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue");
    return (n, l) => (f(), y("label", J0, [
      e.kind === "switch" ? (f(), G(C(a1), ze({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (a) => t.value = a)
      }, n.$attrs), {
        default: j(() => [
          N(C(o1))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (f(), G(C(kf), ze({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a)
      }), {
        default: j(() => [
          N(C(wf), null, {
            default: j(() => [
              e.mixed ? (f(), y("span", Y0, "−")) : (f(), G(Fe, {
                key: 1,
                name: "check",
                size: 14
              }))
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 16, ["model-value"])),
      Ce(n.$slots, "default")
    ]));
  }
}), Z0 = Object.freeze({ calendar: "persian" }), _n = 864e5, Q0 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), ek = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Dl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function go(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    Q0.formatToParts(e * _n).map((a) => [a.type, Number(a.value)])
  );
  return { year: l, month: t, date: n };
}
const bs = (e) => new Date(e * _n).toISOString().slice(0, 10), ei = (e) => Date.parse(e + "T00:00:00Z") / _n;
function Uo() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / _n;
}
function tk(e) {
  const { year: t, month: n, date: l } = go(e);
  return Dl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function yo(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / _n;
  return n - go(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Vu = yo(1200), Ru = yo(1600) - 1, jo = (e) => (e % 7 + 12) % 7;
function $f(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function nk(e) {
  const t = $f(e);
  if (!t) return null;
  const [n, l, a] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || a < 1 || a > 31) return null;
  const i = yo(n, l) + a - 1;
  return go(i).month === l ? i : null;
}
const lk = { months: ek, parts: go, start: yo, display: tk, parse: nk }, Ef = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * _n);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / _n;
  },
  display(e) {
    return Dl(bs(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = $f(e);
    if (!t) return null;
    const [n, l, a] = t;
    if (n < 1e3 || l < 1 || l > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(n, l - 1, a) / _n;
    return Ef.parts(i).month === l ? i : null;
  }
}, ak = { class: "ck-field" }, ik = ["for"], ok = { class: "ck-date" }, sk = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], rk = ["aria-label", "disabled"], uk = ["id"], dk = ["aria-label"], ck = { class: "between" }, fk = { class: "ck-month" }, vk = ["disabled"], mk = ["value"], pk = ["value", "disabled"], hk = ["value"], gk = ["value"], yk = ["disabled"], bk = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], kk = { class: "ck-actions" }, wk = ["disabled"], Ni = {
  __name: "DatePicker",
  props: /* @__PURE__ */ mt({
    label: { default: "تاریخ" },
    calendar: { default: Z0.calendar },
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
    const t = e, n = F(
      () => t.calendar === "gregory" ? Ef : lk
    ), l = (I) => n.value.parts(I), a = (I, P) => n.value.start(I, P), i = (I) => n.value.display(I), o = (I) => n.value.parse(I), s = F(() => n.value.months), u = bt(e, "modelValue"), d = Cl(), r = A(), c = A(), v = A(""), m = A(""), p = A(Uo()), b = A(Uo()), w = F(
      () => t.min ? Math.max(Vu, ei(t.min)) : Vu
    ), k = F(
      () => t.max ? Math.min(Ru, ei(t.max)) : Ru
    ), $ = F(() => u.value ? ei(u.value) : null), x = F(() => l(p.value)), S = F(() => a(x.value.year, x.value.month)), L = F(
      () => x.value.month === 12 ? a(x.value.year + 1) : a(x.value.year, x.value.month + 1)
    ), T = F(
      () => Array.from(
        { length: Math.max(0, l(k.value).year - l(w.value).year + 1) },
        (I, P) => l(w.value).year + P
      )
    );
    function D(I) {
      return I >= w.value && I <= k.value;
    }
    function q(I = "") {
      var P;
      m.value = I, (P = c.value) == null || P.setCustomValidity(I);
    }
    function V(I) {
      q(
        I == null ? v.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : D(I) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    $e(
      [u, c, n],
      ([I]) => {
        const P = I ? ei(I) : null;
        v.value = P === null ? "" : Number.isFinite(P) ? i(P) : I, I ? V(P) : q();
      },
      { immediate: !0 }
    ), $e([w, k], () => V(o(v.value)));
    function H() {
      const I = o(v.value);
      V(I), m.value || (u.value = I === null ? "" : bs(I), I !== null && (v.value = i(I)));
    }
    function ne(I) {
      D(I) && (u.value = bs(I), v.value = i(I), q(), r.value.close());
    }
    function Q() {
      v.value = "", u.value = "", q(), r.value.close(), c.value.focus();
    }
    function oe(I, P = !0) {
      p.value = Math.max(w.value, Math.min(k.value, I)), P && rt(() => {
        var E;
        return (E = r.value.querySelector('[tabindex="0"]')) == null ? void 0 : E.focus();
      });
    }
    function Y() {
      b.value = Uo(), r.value.showModal(), oe(Number.isFinite($.value) ? $.value : b.value);
    }
    function _(I, P, E = !1) {
      const O = P === 12 ? a(I + 1) : a(I, P + 1);
      oe(Math.min(a(I, P) + x.value.date - 1, O - 1), E);
    }
    function ie(I, P = !1) {
      const { year: E, month: O } = l(I > 0 ? L.value : S.value - 1);
      _(E, O, P);
    }
    function U(I) {
      const P = p.value, E = getComputedStyle(r.value).direction === "rtl", O = {
        ArrowLeft: E ? 1 : -1,
        ArrowRight: E ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -jo(P),
        End: 6 - jo(P)
      }[I.key];
      if (O !== void 0) oe(P + O);
      else if (["PageUp", "PageDown"].includes(I.key)) {
        const le = I.key === "PageUp" ? -1 : 1;
        I.shiftKey ? _(x.value.year + le, x.value.month, !0) : ie(le, !0);
      } else return;
      I.preventDefault();
    }
    return (I, P) => (f(), y("div", ak, [
      g("label", { for: C(d) }, h(e.label), 9, ik),
      g("div", ok, [
        Ee(g("input", {
          ref_key: "input",
          ref: c,
          id: C(d),
          "onUpdate:modelValue": P[0] || (P[0] = (E) => v.value = E),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!m.value,
          "aria-describedby": C(d) + "hint",
          onInput: P[1] || (P[1] = (E) => q()),
          onInvalid: P[2] || (P[2] = (E) => V(o(v.value))),
          onBlur: H,
          onKeydown: [
            xt(Ue(H, ["prevent"]), ["enter"]),
            xt(Ue(Y, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, sk), [
          [tt, v.value]
        ]),
        g("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > k.value,
          onClick: Y
        }, [...P[10] || (P[10] = [
          g("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            g("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            g("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, rk)
      ]),
      g("small", {
        id: C(d) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": m.value })
      }, h(m.value || "سال / ماه / روز"), 11, uk),
      g("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: r,
        "aria-label": "انتخاب " + e.label,
        onClick: P[9] || (P[9] = Ue((E) => r.value.close(), ["self"]))
      }, [
        g("div", null, [
          g("div", ck, [
            g("strong", null, h(e.label), 1),
            g("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: P[3] || (P[3] = (E) => r.value.close())
            }, " × ")
          ]),
          g("div", fk, [
            g("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: S.value <= w.value,
              onClick: P[4] || (P[4] = (E) => ie(-1))
            }, " ‹ ", 8, vk),
            N(ut, null, {
              default: j(() => [
                g("select", {
                  "aria-label": "ماه",
                  value: x.value.month,
                  onChange: P[5] || (P[5] = (E) => _(x.value.year, +E.target.value))
                }, [
                  (f(!0), y(J, null, me(s.value, (E, O) => (f(), y("option", {
                    key: E,
                    value: O + 1,
                    disabled: O + 1 < (x.value.year === l(w.value).year ? l(w.value).month : 1) || O + 1 > (x.value.year === l(k.value).year ? l(k.value).month : 12)
                  }, h(E), 9, pk))), 128))
                ], 40, mk)
              ]),
              _: 1
            }),
            N(ut, null, {
              default: j(() => [
                g("select", {
                  "aria-label": "سال",
                  value: x.value.year,
                  onChange: P[6] || (P[6] = (E) => _(+E.target.value, x.value.month))
                }, [
                  (f(!0), y(J, null, me(T.value, (E) => (f(), y("option", {
                    key: E,
                    value: E
                  }, h(C(Dl)(E)), 9, gk))), 128))
                ], 40, hk)
              ]),
              _: 1
            }),
            g("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: L.value > k.value,
              onClick: P[7] || (P[7] = (E) => ie(1))
            }, " › ", 8, yk)
          ]),
          g("div", {
            class: "ck-grid",
            onKeydown: U
          }, [
            (f(), y(J, null, me(["ش", "ی", "د", "س", "چ", "پ", "ج"], (E) => g("small", { key: E }, h(E), 1)), 64)),
            (f(!0), y(J, null, me(C(jo)(S.value), (E) => (f(), y("span", {
              key: "pad" + E
            }))), 128)),
            (f(!0), y(J, null, me(L.value - S.value, (E) => (f(), y("button", {
              type: "button",
              key: E,
              "aria-label": C(Dl)(E) + " " + s.value[x.value.month - 1] + " " + C(Dl)(x.value.year),
              tabindex: S.value + E - 1 === p.value ? 0 : -1,
              disabled: !D(S.value + E - 1),
              "aria-current": S.value + E - 1 === b.value ? "date" : void 0,
              "aria-pressed": S.value + E - 1 === $.value,
              onClick: (O) => ne(S.value + E - 1)
            }, h(C(Dl)(E)), 9, bk))), 128))
          ], 32),
          g("div", kk, [
            g("button", {
              type: "button",
              disabled: !D(b.value),
              onClick: P[8] || (P[8] = (E) => ne(b.value))
            }, " امروز", 8, wk),
            e.required ? M("", !0) : (f(), y("button", {
              key: 0,
              type: "button",
              onClick: Q
            }, " پاک کردن "))
          ])
        ])
      ], 8, dk)
    ]));
  }
}, Ck = { key: 0 }, Sk = { key: 1 }, xk = { class: "row" }, $k = {
  __name: "TableFilters",
  props: /* @__PURE__ */ mt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = bt(e, "modelValue"), a = t, i = A({});
    $e(l, (s) => {
      s && (i.value = Object.fromEntries(
        n.columns.map((u) => [
          u.key,
          JSON.parse(
            JSON.stringify(
              n.filters[u.key] ?? (u.options ? [] : ["number", "date"].includes(u.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function o() {
      const s = {};
      for (const [u, d] of Object.entries(i.value))
        d != null && (typeof d == "object" ? Object.values(d).some((r) => r != null && r !== "") : String(d).trim()) && (s[u] = d);
      a("apply", s), l.value = !1;
    }
    return (s, u) => (f(), G(xf, {
      modelValue: l.value,
      "onUpdate:modelValue": u[1] || (u[1] = (d) => l.value = d),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: j(() => [
        l.value ? (f(), y("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Ue(o, ["prevent"])
        }, [
          (f(!0), y(J, null, me(e.columns, (d) => (f(), y(J, {
            key: d.key
          }, [
            d.options ? (f(), y("div", Ck, [
              N(Mi, {
                "show-label": "",
                modelValue: i.value[d.key],
                "onUpdate:modelValue": (r) => i.value[d.key] = r,
                label: d.label,
                options: d.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : d.type === "date" || d.type === "number" ? (f(), y("fieldset", Sk, [
              g("legend", null, h(d.label), 1),
              d.type === "date" ? (f(), y(J, { key: 0 }, [
                N(Ni, {
                  label: "از تاریخ",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (r) => i.value[d.key].min = r
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Ni, {
                  label: "تا تاریخ",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (r) => i.value[d.key].max = r
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (f(), y(J, { key: 1 }, [
                N(hl, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (r) => i.value[d.key].min = r
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(hl, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (r) => i.value[d.key].max = r
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (f(), G(hl, {
              key: 2,
              label: d.label,
              modelValue: i.value[d.key],
              "onUpdate:modelValue": (r) => i.value[d.key] = r
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          g("div", xk, [
            N(st, { type: "submit" }, {
              default: j(() => [...u[2] || (u[2] = [
                Z("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            N(st, {
              variant: "ghost",
              onClick: u[0] || (u[0] = (d) => {
                a("apply", {}), l.value = !1;
              })
            }, {
              default: j(() => [...u[3] || (u[3] = [
                Z("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : M("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Ek = ["data-view", "data-density"], Ok = { class: "dt-head" }, Ik = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Ak = ["title", "aria-label", "aria-pressed", "onClick"], Pk = {
  key: 0,
  class: "dt-tools dt-primary"
}, Tk = ["value"], Vk = { key: 0 }, Rk = ["aria-expanded"], qk = { class: "lab-layout" }, Mk = { key: 0 }, Dk = { key: 1 }, Nk = { key: 1 }, Lk = ["disabled", "aria-pressed", "onClick"], Fk = ["disabled", "aria-label", "onClick"], Bk = ["disabled", "aria-label", "onClick"], Uk = { key: 3 }, jk = { class: "layout-actions" }, zk = {
  key: 3,
  class: "dt-tools"
}, Hk = ["onClick"], Wk = {
  key: 4,
  class: "dt-tools dt-selection"
}, Kk = {
  key: 5,
  class: "dt-cardtools"
}, _k = { key: 0 }, Gk = ["disabled", "checked", "indeterminate"], Jk = ["onClick"], Yk = {
  key: 6,
  class: "dt-records"
}, Xk = ["onClick"], Zk = { class: "dt-record-top" }, Qk = ["type", "name", "aria-label", "checked", "onChange"], ew = { class: "dt-record-title" }, tw = {
  key: 2,
  class: "record-actions"
}, nw = ["aria-expanded", "onClick"], lw = {
  key: 1,
  class: "dt-description"
}, aw = ["aria-label", "aria-busy"], iw = ["aria-label"], ow = {
  key: 0,
  style: { width: "48px" }
}, sw = {
  key: 1,
  style: { width: "48px" }
}, rw = {
  key: 0,
  scope: "col"
}, uw = ["disabled", "checked", "indeterminate"], dw = {
  key: 1,
  class: "ck-hidden"
}, cw = {
  key: 1,
  scope: "col"
}, fw = ["aria-sort"], vw = ["onClick", "title"], mw = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], pw = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, hw = { key: 0 }, gw = ["onClick"], yw = { key: 0 }, bw = ["type", "name", "aria-label", "checked", "onChange"], kw = { key: 1 }, ww = ["aria-label", "aria-expanded", "onClick"], Cw = {
  key: 2,
  class: "dt-actions"
}, Sw = { class: "record-actions" }, xw = { key: 0 }, $w = ["colspan"], Ew = { class: "dt-message" }, Ow = {
  key: 9,
  class: "dt-message"
}, Iw = {
  key: 10,
  class: "dt-message"
}, Aw = {
  key: 11,
  class: "dt-foot"
}, Pw = {
  key: 0,
  class: "page-size"
}, Tw = ["value"], Vw = { "aria-live": "polite" }, Ol = {
  __name: "DataTable",
  props: /* @__PURE__ */ mt({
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
  emits: /* @__PURE__ */ mt(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = zv(), l = e, a = t;
    function i(X, K) {
      var z;
      !X.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((z = window.getSelection()) != null && z.toString()) && a("open", K);
    }
    const o = bt(e, "selected"), s = F(() => ({
      ...P0,
      ...l.features
    })), u = A(!1), d = Cl(), r = A(1), c = A(l.sizes[0]), v = A(""), m = A({}), p = A([]), b = A(/* @__PURE__ */ new Set()), w = A(!1), k = A(!1), $ = Pt({ rows: [], total: 0 }), x = A(!1), S = A(!1), L = A(0), T = F(() => l.loading || x.value), D = F(
      () => l.error || (S.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), q = (X) => X.toLocaleString(l.locale), V = (X) => X[l.rowKey], H = F(
      () => l.columns.filter((X) => X.filterable !== !1)
    ), ne = F((X) => {
      const K = {
        locale: l.locale,
        search: s.value.search ? v.value : "",
        sort: s.value.sort ? p.value : [],
        filters: s.value.filters ? { ...m.value } : {}
      };
      return X && X.search === K.search && X.locale === K.locale && JSON.stringify(X.sort) === JSON.stringify(K.sort) && JSON.stringify(X.filters) === JSON.stringify(K.filters) ? X : K;
    }), Q = F(() => [...l.sizes].sort((X, K) => X - K)), oe = F(() => s.value.pagination ? c.value : 0);
    $e(
      [ne, oe],
      () => {
        r.value = 1, b.value.clear();
      },
      { flush: "sync" }
    ), $e(
      () => l.sizes,
      (X) => {
        X.includes(c.value) || (c.value = X[0]);
      }
    ), $e(
      () => s.value.selection,
      () => o.value = []
    ), $e(
      () => s.value.multiSort,
      (X) => {
        X || (p.value = p.value.slice(0, 1));
      }
    );
    const Y = F(
      () => l.loadPage ? $.value.rows : R0(l.rows, l.columns, ne.value)
    ), _ = F(
      () => l.loadPage ? $.value.total : Y.value.length
    ), ie = F(
      () => oe.value ? Math.max(1, Math.ceil(_.value / oe.value)) : 1
    );
    $e([r], () => b.value.clear()), $e(ie, (X) => {
      r.value > X && (r.value = X);
    });
    const U = F(
      () => l.loadPage ? Y.value : q0(Y.value, r.value, oe.value)
    );
    $e(U, (X) => a("visible", X), { immediate: !0 }), $e(
      [() => l.loadPage, ne, r, oe, L],
      async ([X, K, z, Ie], Be, Ke) => {
        if (x.value = !1, S.value = !1, !X) return;
        const dt = new AbortController();
        Ke(() => dt.abort()), x.value = !0;
        try {
          const Et = await X(
            {
              ...K,
              sort: JSON.parse(JSON.stringify(K.sort)),
              filters: JSON.parse(JSON.stringify(K.filters)),
              page: z,
              size: Ie
            },
            dt.signal
          );
          if (dt.signal.aborted) return;
          if (!Array.isArray(Et.rows) || !Number.isSafeInteger(Et.total) || Et.total < 0)
            throw Error("Invalid page");
          $.value = Et, a("loaded", Et.total);
        } catch (Et) {
          dt.signal.aborted || (S.value = !0, a("load-error", Et));
        } finally {
          dt.signal.aborted || (x.value = !1);
        }
      },
      { immediate: !0 }
    );
    function I() {
      L.value++, a("retry");
    }
    const P = F(() => new Set(o.value)), E = F(
      () => U.value.filter((X) => P.value.has(V(X))).length
    );
    function O(X) {
      const K = new Set(o.value);
      for (const z of U.value)
        X ? K.add(V(z)) : K.delete(V(z));
      o.value = [...K];
    }
    function le(X, K) {
      const z = V(X);
      o.value = s.value.selection === "single" ? [z] : K ? [...o.value, z] : o.value.filter((Ie) => Ie !== z);
    }
    function je(X) {
      b.value.has(X) ? b.value.delete(X) : b.value.add(X);
    }
    const Le = F(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), xe = A(!0);
    function Ye() {
      try {
        return Le.value ? JSON.parse(localStorage.getItem(Le.value)) : null;
      } catch {
        return xe.value = !1, null;
      }
    }
    const Oe = Ye();
    l.sizes.includes(Oe == null ? void 0 : Oe.size) && (c.value = Oe.size);
    const Pe = A(Za(l.columns, Oe));
    $e(Le, () => {
      xe.value = !0;
      const X = Ye();
      Pe.value = Za(l.columns, X), c.value = l.sizes.includes(X == null ? void 0 : X.size) ? X.size : l.sizes[0];
    }), $e(
      () => l.columns,
      (X) => Pe.value = Za(X, Pe.value)
    );
    const ge = A(!1);
    $e(
      [Pe, c, ge],
      ([X, K, z]) => {
        if (Le.value && !z)
          try {
            localStorage.setItem(Le.value, JSON.stringify({ ...X, size: K })), xe.value = !0;
          } catch {
            xe.value = !1;
          }
      },
      { deep: !0 }
    );
    const ue = F(
      () => ["density", "hide", "reorder", "pin"].some((X) => s.value[X])
    ), ve = F(() => new Map(l.columns.map((X) => [X.key, X]))), R = F(() => s.value.pin ? Pe.value.pin : null), B = F(() => (s.value.reorder ? Pe.value.order : [...ve.value.keys()]).filter((K) => !s.value.hide || !Pe.value.hidden.includes(K)).map((K) => ve.value.get(K)).sort((K, z) => +(z.key === R.value) - +(K.key === R.value))), ee = F(() => B.value.map((X) => X.key)), ce = F(() => s.value.csv || s.value.sort && s.value.multiSort && !n.sortTools), se = F(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    ), re = F(() => {
      const X = s.value.reorder ? Pe.value.order : [...ve.value.keys()];
      return R.value ? [R.value, ...X.filter((K) => K !== R.value)] : X;
    });
    function ke(X, K) {
      const z = [...re.value];
      !z[X + K] || z[X] === R.value || z[X + K] === R.value || (z.splice(X + K, 0, ...z.splice(X, 1)), Pe.value.order = z);
    }
    function be(X) {
      X.some((K) => ve.value.has(K)) && (Pe.value.hidden = Pe.value.order.filter((K) => !X.includes(K)), Pe.value.hidden.includes(R.value) && (Pe.value.pin = null));
    }
    function ye() {
      Pe.value = Za(l.columns), c.value = l.sizes[0];
    }
    function de(X) {
      return s.value.resize ? Pe.value.widths[X.key] : X.width || 150;
    }
    function Te(X, K) {
      Pe.value.widths[X.key] = Math.max(100, Math.min(600, K));
    }
    function Se(X) {
      return getComputedStyle(X).direction === "rtl";
    }
    function Me(X, K) {
      const z = X.currentTarget, Ie = Se(z) ? -1 : 1, Be = de(K), Ke = X.clientX;
      z.setPointerCapture(X.pointerId), ge.value = !0, z.onpointermove = (dt) => Te(K, Be + Ie * (dt.clientX - Ke)), z.onlostpointercapture = () => {
        z.onpointermove = null, ge.value = !1;
      };
    }
    function Ae(X) {
      return ne.value.sort.find((K) => K.key === X.key);
    }
    function ae() {
      p.value = [];
    }
    function pe(X, K) {
      p.value = M0(
        p.value,
        X.key,
        s.value.multiSort && (K.shiftKey || u.value)
      );
    }
    function fe() {
      const X = D0(
        l.loadPage ? U.value : Y.value,
        B.value.filter((z) => z.exportable !== !1)
      ), K = document.createElement("a");
      K.href = URL.createObjectURL(
        new Blob([X], { type: "text/csv;charset=utf-8" })
      ), K.download = l.title + ".csv", K.click(), setTimeout(() => URL.revokeObjectURL(K.href), 1e3);
    }
    const Re = A(), De = A(1 / 0), _e = A(""), Xe = A(!1), ft = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, $t = F(() => B.value.reduce(
      (X, K) => X + de(K),
      se.value * 48 + (s.value.actions ? l.actionWidth - 48 : 0)
    )), He = F(
      () => l.views.length === 1 && l.views[0] === "table" ? De.value < Math.min($t.value, 768) && !s.value.details : De.value < 580 && l.views.includes("cards")
    ), vt = F(
      () => l.views.includes(_e.value) ? _e.value : He.value ? "cards" : l.views[0] || "table"
    );
    let W;
    Qe(() => {
      l.views.includes("table") && (W = new ResizeObserver(
        ([X]) => De.value = X.contentRect.width
      ), W.observe(Re.value));
    }), It(() => W == null ? void 0 : W.disconnect());
    const te = F(() => l.imageKey && s.value.images !== !1), he = A("");
    return (X, K) => (f(), y("section", {
      ref_key: "host",
      ref: Re,
      class: it(["dt", { "dt-more": Xe.value }]),
      "data-view": vt.value,
      "data-density": s.value.density ? Pe.value.density : "normal"
    }, [
      g("div", Ok, [
        g("h2", null, h(e.title), 1),
        e.views.length > 1 ? (f(), y("div", Ik, [
          (f(!0), y(J, null, me(e.views, (z) => (f(), y("button", {
            type: "button",
            key: z,
            title: ft[z][0],
            "aria-label": ft[z][0],
            "aria-pressed": vt.value === z,
            onClick: (Ie) => _e.value = z
          }, [
            N(Fe, {
              name: ft[z][1],
              size: 17
            }, null, 8, ["name"]),
            g("span", null, h(ft[z][0]), 1)
          ], 8, Ak))), 128))
        ])) : M("", !0),
        s.value.sort && s.value.multiSort && vt.value === "table" ? Ce(X.$slots, "sortTools", {
          key: 1,
          clear: ae,
          orders: ne.value.sort
        }) : M("", !0),
        Ce(X.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || ue.value || s.value.csv || s.value.sort && (s.value.multiSort || vt.value !== "table") ? (f(), y("div", Pk, [
        s.value.search ? (f(), G(W0, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: v.value,
          "onUpdate:modelValue": K[0] || (K[0] = (z) => v.value = z),
          label: "جست‌وجو در " + e.title
        }, {
          default: j(() => [
            N(Fe, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : M("", !0),
        vt.value !== "table" && s.value.sort ? (f(), G(ut, {
          key: 1,
          class: "dt-sort"
        }, {
          default: j(() => [
            Ee(g("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": K[1] || (K[1] = (z) => he.value = z),
              onChange: K[2] || (K[2] = (z) => {
                he.value ? pe(ve.value.get(he.value), z) : p.value = [], he.value = "";
              })
            }, [
              K[19] || (K[19] = g("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (f(!0), y(J, null, me(B.value.filter((z) => z.sortable !== !1), (z) => (f(), y("option", {
                key: z.key,
                value: z.key
              }, h(z.label) + " " + h(Ae(z) ? Ae(z).desc ? "↓" : "↑" : ""), 9, Tk))), 128))
            ], 544), [
              [ht, he.value]
            ])
          ]),
          _: 1
        })) : M("", !0),
        s.value.filters ? (f(), G(st, {
          key: 2,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": k.value,
          onClick: K[3] || (K[3] = (z) => {
            k.value = !k.value, w.value = !1, Xe.value = !1;
          })
        }, {
          default: j(() => [
            N(Fe, {
              name: "funnel",
              size: 16
            }),
            K[20] || (K[20] = Z("فیلتر ", -1)),
            Object.keys(m.value).length ? (f(), y("span", Vk, h(q(Object.keys(m.value).length)), 1)) : M("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : M("", !0),
        ce.value ? (f(), y("button", {
          key: 3,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Xe.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: K[4] || (K[4] = (z) => {
            Xe.value = !Xe.value, w.value = !1, k.value = !1;
          })
        }, [
          N(Fe, { name: "ellipsis" })
        ], 8, Rk)) : M("", !0),
        s.value.sort && s.value.multiSort && !X.$slots.sortTools ? Ee((f(), G(st, {
          key: 4,
          class: "dt-extra",
          "aria-pressed": u.value,
          size: "sm",
          variant: u.value ? "soft" : "outline",
          onClick: K[5] || (K[5] = (z) => u.value = !u.value)
        }, {
          default: j(() => [
            N(Fe, {
              name: "list-filter",
              size: 16
            }),
            K[21] || (K[21] = Z("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Dt, Xe.value]
        ]) : M("", !0),
        ue.value ? Ee((f(), G(st, {
          key: 5,
          class: it({ "dt-extra": ce.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: K[6] || (K[6] = (z) => {
            w.value = !w.value, k.value = !1;
          })
        }, {
          default: j(() => [
            N(Fe, {
              name: "sliders-horizontal",
              size: 16
            }),
            K[22] || (K[22] = Z("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [Dt, Xe.value || !ce.value]
        ]) : M("", !0),
        s.value.csv ? Ee((f(), G(st, {
          key: 6,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: T.value || !!D.value || !U.value.length,
          onClick: fe
        }, {
          default: j(() => [
            N(Fe, {
              name: "download",
              size: 16
            }),
            Z(h(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Dt, Xe.value]
        ]) : M("", !0)
      ])) : M("", !0),
      s.value.filters ? (f(), G($k, {
        key: 1,
        modelValue: k.value,
        "onUpdate:modelValue": K[7] || (K[7] = (z) => k.value = z),
        columns: H.value,
        filters: m.value,
        onApply: K[8] || (K[8] = (z) => m.value = z)
      }, null, 8, ["modelValue", "columns", "filters"])) : M("", !0),
      w.value ? Ce(X.$slots, "displaySettings", {
        key: 2,
        pinned: R.value,
        ordered: re.value,
        shown: ee.value,
        choose: be,
        prefs: Pe.value,
        features: s.value,
        move: ke,
        reset: ye,
        saved: xe.value,
        close: () => w.value = !1
      }, () => [
        N(xf, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": K[11] || (K[11] = (z) => w.value = !1)
        }, {
          default: j(() => [
            g("div", qk, [
              s.value.density ? (f(), y("label", Mk, [
                K[24] || (K[24] = Z("تراکم ردیف‌ها ", -1)),
                N(ut, null, {
                  default: j(() => [
                    Ee(g("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": K[9] || (K[9] = (z) => Pe.value.density = z)
                    }, [...K[23] || (K[23] = [
                      g("option", { value: "compact" }, "فشرده", -1),
                      g("option", { value: "normal" }, "معمولی", -1),
                      g("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [ht, Pe.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : M("", !0),
              s.value.hide || s.value.reorder || s.value.pin ? (f(), y("strong", Dk, "چیدمان ستون‌ها")) : M("", !0),
              s.value.hide || s.value.reorder || s.value.pin ? (f(), G(Qm, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: j(() => [
                  (f(!0), y(J, null, me(re.value, (z, Ie) => (f(), y("div", {
                    key: z,
                    class: "lab-position"
                  }, [
                    s.value.hide ? (f(), G(X0, {
                      key: 0,
                      "model-value": ee.value.includes(z),
                      disabled: ee.value.length === 1 && ee.value.includes(z),
                      "onUpdate:modelValue": (Be) => be(Be ? [...ee.value, z] : ee.value.filter((Ke) => Ke !== z))
                    }, {
                      default: j(() => [
                        Z(h(ve.value.get(z).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (f(), y("span", Nk, h(ve.value.get(z).label), 1)),
                    s.value.pin ? (f(), y("button", {
                      key: 2,
                      disabled: s.value.hide && Pe.value.hidden.includes(z),
                      "aria-pressed": Pe.value.pin === z,
                      onClick: (Be) => Pe.value.pin = Pe.value.pin === z ? null : z
                    }, h(Pe.value.pin === z ? "آزاد کردن" : "ثابت"), 9, Lk)) : M("", !0),
                    s.value.reorder ? (f(), y(J, { key: 3 }, [
                      g("button", {
                        disabled: !Ie || re.value[Ie - 1] === R.value,
                        "aria-label": "بالا بردن " + ve.value.get(z).label,
                        onClick: (Be) => ke(Ie, -1)
                      }, "↑", 8, Fk),
                      g("button", {
                        disabled: z === R.value || Ie === re.value.length - 1,
                        "aria-label": "پایین بردن " + ve.value.get(z).label,
                        onClick: (Be) => ke(Ie, 1)
                      }, "↓", 8, Bk)
                    ], 64)) : M("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : M("", !0),
              xe.value ? M("", !0) : (f(), y("p", Uk, "ذخیرهٔ محلی در دسترس نیست.")),
              g("div", jk, [
                N(st, {
                  variant: "ghost",
                  onClick: ye
                }, {
                  default: j(() => [...K[25] || (K[25] = [
                    Z("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                N(st, {
                  onClick: K[10] || (K[10] = (z) => w.value = !1)
                }, {
                  default: j(() => [...K[26] || (K[26] = [
                    Z("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : M("", !0),
      Object.keys(ne.value.filters).length ? (f(), y("div", zk, [
        (f(!0), y(J, null, me(Object.keys(ne.value.filters), (z) => {
          var Ie;
          return f(), y("button", {
            type: "button",
            class: "pill",
            key: z,
            onClick: (Be) => delete m.value[z]
          }, h((Ie = ve.value.get(z)) == null ? void 0 : Ie.label) + " × ", 9, Hk);
        }), 128))
      ])) : M("", !0),
      o.value.length && s.value.selection ? (f(), y("div", Wk, [
        g("strong", null, h(q(o.value.length)) + " انتخاب", 1),
        s.value.bulk && !T.value && !D.value ? Ce(X.$slots, "bulk", {
          key: 0,
          ids: o.value
        }) : M("", !0),
        g("button", {
          type: "button",
          onClick: K[12] || (K[12] = (z) => o.value = [])
        }, "لغو انتخاب")
      ])) : M("", !0),
      vt.value !== "table" && (s.value.selection === "multiple" || ne.value.sort.length) ? (f(), y("div", Kk, [
        s.value.selection === "multiple" ? (f(), y("label", _k, [
          g("input", {
            type: "checkbox",
            disabled: T.value || !!D.value || !U.value.length,
            checked: !!U.value.length && E.value === U.value.length,
            indeterminate: E.value > 0 && E.value < U.value.length,
            onChange: K[13] || (K[13] = (z) => O(z.target.checked))
          }, null, 40, Gk),
          K[27] || (K[27] = Z(" انتخاب صفحه", -1))
        ])) : M("", !0),
        (f(!0), y(J, null, me(ne.value.sort, (z) => (f(), y("button", {
          key: z.key,
          type: "button",
          class: "pill",
          onClick: (Ie) => pe(ve.value.get(z.key), Ie)
        }, h(ve.value.get(z.key).label) + " " + h(z.desc ? "↓" : "↑"), 9, Jk))), 128)),
        ne.value.sort.length ? (f(), y("button", {
          key: 1,
          type: "button",
          onClick: K[14] || (K[14] = (z) => p.value = [])
        }, " پاک کردن ترتیب ")) : M("", !0)
      ])) : M("", !0),
      vt.value !== "table" && !T.value && !D.value && U.value.length ? (f(), y("div", Yk, [
        (f(!0), y(J, null, me(U.value, (z) => (f(), y("article", {
          onClick: (Ie) => i(Ie, z),
          key: V(z),
          class: it({ "dt-chosen": P.value.has(V(z)) })
        }, [
          g("div", Zk, [
            s.value.selection ? (f(), y("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: C(d),
              "aria-label": "انتخاب " + V(z),
              checked: P.value.has(V(z)),
              onChange: (Ie) => le(z, Ie.target.checked)
            }, null, 40, Qk)) : M("", !0),
            te.value ? (f(), G(Tu, {
              key: 1,
              src: z[e.imageKey],
              alt: z[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : M("", !0),
            g("div", ew, [
              Ce(X.$slots, "heading", { row: z }, () => [
                Ce(X.$slots, "cell-" + B.value[0].key, {
                  row: z,
                  value: z[B.value[0].key]
                }, () => [
                  g("bdi", null, h(B.value[0].format ? B.value[0].format(z[B.value[0].key]) : z[B.value[0].key] ?? "—"), 1)
                ])
              ])
            ]),
            s.value.actions ? (f(), y("div", tw, [
              Ce(X.$slots, "actions", { row: z })
            ])) : M("", !0)
          ]),
          g("dl", null, [
            (f(!0), y(J, null, me(B.value.slice(1), (Ie) => (f(), y("div", {
              key: Ie.key
            }, [
              g("dt", null, h(Ie.label), 1),
              g("dd", null, [
                Ce(X.$slots, "cell-" + Ie.key, {
                  row: z,
                  value: z[Ie.key]
                }, () => [
                  g("bdi", null, h(Ie.format ? Ie.format(z[Ie.key]) : z[Ie.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": b.value.has(V(z)),
            onClick: (Ie) => je(V(z))
          }, [
            Z(h(b.value.has(V(z)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Fe, {
              name: "chevron-down",
              size: 15
            })
          ], 8, nw)) : M("", !0),
          s.value.details && b.value.has(V(z)) ? (f(), y("div", lw, [
            Ce(X.$slots, "details", { row: z })
          ])) : M("", !0)
        ], 10, Xk))), 128))
      ])) : M("", !0),
      vt.value === "table" ? (f(), y("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": T.value
      }, [
        g("table", {
          "aria-label": e.title,
          class: it({ "dt-sticky": s.value.sticky }),
          style: sn({
            width: $t.value + "px"
          })
        }, [
          g("colgroup", null, [
            s.value.selection ? (f(), y("col", ow)) : M("", !0),
            s.value.details ? (f(), y("col", sw)) : M("", !0),
            (f(!0), y(J, null, me(B.value, (z) => (f(), y("col", {
              key: z.key,
              style: sn({ width: de(z) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (f(), y("col", {
              key: 2,
              style: sn({ width: e.actionWidth + "px" })
            }, null, 4)) : M("", !0)
          ]),
          g("thead", null, [
            g("tr", null, [
              s.value.selection ? (f(), y("th", rw, [
                s.value.selection === "multiple" ? (f(), y("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: T.value || !!D.value || !U.value.length,
                  checked: !!U.value.length && E.value === U.value.length,
                  indeterminate: E.value > 0 && E.value < U.value.length,
                  onChange: K[15] || (K[15] = (z) => O(z.target.checked))
                }, null, 40, uw)) : (f(), y("span", dw, "انتخاب"))
              ])) : M("", !0),
              s.value.details ? (f(), y("th", cw, [...K[28] || (K[28] = [
                g("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : M("", !0),
              (f(!0), y(J, null, me(B.value, (z) => {
                var Ie;
                return f(), y("th", {
                  key: z.key,
                  scope: "col",
                  class: it({ "dt-pin": R.value === z.key }),
                  "aria-sort": Ae(z) && ((Ie = ne.value.sort[0]) == null ? void 0 : Ie.key) === z.key ? Ae(z).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && z.sortable !== !1 ? (f(), y("button", {
                    key: 0,
                    type: "button",
                    onClick: (Be) => pe(z, Be),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : z.label
                  }, [
                    Ce(X.$slots, "sortLabel", {
                      column: z,
                      order: Ae(z),
                      rank: ne.value.sort.indexOf(Ae(z)) + 1,
                      multi: u.value && s.value.multiSort
                    }, () => [
                      Z(h(z.label) + " ", 1),
                      g("span", null, h(Ae(z) ? Ae(z).desc ? "↓" : "↑" : "") + h(Ae(z) && p.value.length > 1 ? q(p.value.indexOf(Ae(z)) + 1) : ""), 1)
                    ])
                  ], 8, vw)) : (f(), y(J, { key: 1 }, [
                    Z(h(z.label), 1)
                  ], 64)),
                  s.value.resize && z.resizable !== !1 ? (f(), y("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + z.label,
                    "aria-valuenow": de(z),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ue((Be) => Me(Be, z), ["prevent"]),
                    onKeydown: [
                      xt(Ue((Be) => Te(z, de(z) + (Se(Be.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      xt(Ue((Be) => Te(z, de(z) + (Se(Be.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, mw)) : M("", !0)
                ], 10, fw);
              }), 128)),
              s.value.actions ? (f(), y("th", pw, [
                g("span", null, h(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : M("", !0)
            ])
          ]),
          !T.value && !D.value ? (f(), y("tbody", hw, [
            (f(!0), y(J, null, me(U.value, (z) => (f(), y(J, {
              key: V(z)
            }, [
              g("tr", {
                onClick: (Ie) => i(Ie, z),
                class: it({ "dt-chosen": P.value.has(V(z)) })
              }, [
                s.value.selection ? (f(), y("td", yw, [
                  g("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: C(d),
                    "aria-label": "انتخاب " + V(z),
                    checked: P.value.has(V(z)),
                    onChange: (Ie) => le(z, Ie.target.checked)
                  }, null, 40, bw)
                ])) : M("", !0),
                s.value.details ? (f(), y("td", kw, [
                  g("button", {
                    type: "button",
                    "aria-label": "جزئیات " + V(z),
                    "aria-expanded": b.value.has(V(z)),
                    onClick: (Ie) => je(V(z))
                  }, [
                    N(Fe, {
                      name: b.value.has(V(z)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, ww)
                ])) : M("", !0),
                (f(!0), y(J, null, me(B.value, (Ie) => (f(), y("td", {
                  key: Ie.key,
                  class: it({ "dt-pin": R.value === Ie.key })
                }, [
                  te.value && Ie.key === B.value[0].key ? (f(), G(Tu, {
                    key: 0,
                    src: z[e.imageKey],
                    alt: z[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : M("", !0),
                  Ce(X.$slots, "cell-" + Ie.key, {
                    row: z,
                    value: z[Ie.key]
                  }, () => [
                    g("bdi", null, h(Ie.format ? Ie.format(z[Ie.key]) : z[Ie.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (f(), y("td", Cw, [
                  g("div", Sw, [
                    Ce(X.$slots, "actions", { row: z })
                  ])
                ])) : M("", !0)
              ], 10, gw),
              s.value.details && b.value.has(V(z)) ? (f(), y("tr", xw, [
                g("td", {
                  colspan: B.value.length + se.value
                }, [
                  Ce(X.$slots, "details", { row: z })
                ], 8, $w)
              ])) : M("", !0)
            ], 64))), 128))
          ])) : M("", !0),
          T.value ? Ce(X.$slots, "loadingRows", {
            key: 1,
            columns: B.value,
            features: s.value,
            size: c.value
          }) : M("", !0)
        ], 14, iw)
      ], 8, aw)) : M("", !0),
      T.value ? Ce(X.$slots, "loading", {
        key: 8,
        view: vt.value,
        columns: B.value,
        features: s.value,
        photo: te.value,
        size: c.value
      }, () => [
        g("div", Ew, [
          N(C(ys), { skeleton: "" }),
          N(C(ys))
        ])
      ]) : D.value ? (f(), y("div", Ow, [
        Ce(X.$slots, "failure", {
          error: D.value,
          retry: I
        }, () => [
          N(C(El), { tone: "danger" }, {
            default: j(() => [
              Z(h(D.value), 1)
            ]),
            _: 1
          }),
          N(st, {
            size: "sm",
            onClick: I
          }, {
            default: j(() => [...K[29] || (K[29] = [
              Z("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : U.value.length ? M("", !0) : (f(), y("div", Iw, [
        N(C(fi), { title: "نتیجه‌ای پیدا نشد" }, {
          default: j(() => [
            v.value || Object.keys(ne.value.filters).length ? (f(), G(st, {
              key: 0,
              variant: "soft",
              onClick: K[16] || (K[16] = (z) => {
                m.value = {}, v.value = "";
              })
            }, {
              default: j(() => [
                Z(h(v.value && !Object.keys(ne.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : M("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (f(), y("div", Aw, [
        s.value.size ? (f(), y("label", Pw, [
          K[30] || (K[30] = Z("ردیف ", -1)),
          N(ut, null, {
            default: j(() => [
              Ee(g("select", {
                "onUpdate:modelValue": K[17] || (K[17] = (z) => c.value = z),
                "aria-label": "تعداد ردیف"
              }, [
                (f(!0), y(J, null, me(Q.value, (z) => (f(), y("option", {
                  key: z,
                  value: z
                }, h(q(z)), 9, Tw))), 128))
              ], 512), [
                [ht, c.value]
              ])
            ]),
            _: 1
          })
        ])) : M("", !0),
        g("span", Vw, h(q(_.value ? (r.value - 1) * c.value + 1 : 0)) + " تا " + h(q(Math.min(r.value * c.value, _.value))) + " از " + h(q(_.value)), 1),
        N(C(N0), {
          class: "dt-pager",
          total: ie.value,
          modelValue: r.value,
          "onUpdate:modelValue": K[18] || (K[18] = (z) => r.value = z),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : M("", !0)
    ], 10, Ek));
  }
}, Rw = ["id", "data-module-id"], qw = ["data-module-id", "id"], Mw = ["href"], Dw = { key: 2 }, Nw = ["href"], Lw = {
  __name: "ModuleGrid",
  props: ["rows", "t"],
  setup(e) {
    function t(a) {
      a != null && a.startsWith("/admin#") && location.assign(a);
    }
    const n = document.body.dataset.mode === "admin", l = [
      { key: "name", label: e.t("ماژول", "Module"), width: 170 },
      { key: "guide", label: e.t("کاربرد", "Purpose"), width: 320 },
      { key: "requires", label: e.t("وابسته به", "Requires"), width: 180 },
      { key: "pages", label: e.t("مدیریت", "Manage"), width: 200 },
      { key: "docs", label: e.t("مستندات", "Documentation"), width: 165 }
    ];
    return (a, i) => (f(), G(Ol, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: l,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: j(({ row: o }) => [
        g("strong", {
          id: n ? void 0 : o.id,
          "data-module-id": o.id
        }, h(o.name), 9, Rw)
      ]),
      "cell-name": j(({ row: o }) => [
        g("strong", {
          "data-module-id": o.id,
          id: n ? void 0 : o.id
        }, h(o.name), 9, qw)
      ]),
      "cell-pages": j(({ row: o }) => [
        o.controls.length > 1 ? (f(), G(Kn, {
          key: 0,
          class: "module-picker",
          searchable: "",
          navigation: "",
          label: o.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: o.controls.map((s) => ({ value: s.href, label: s.text })),
          onNavigate: t
        }, null, 8, ["label", "placeholder", "options"])) : (f(!0), y(J, { key: 1 }, me(o.controls, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, Mw))), 128)),
        o.controls.length ? M("", !0) : (f(), y("span", Dw, "—"))
      ]),
      "cell-docs": j(({ row: o }) => [
        (f(!0), y(J, null, me(o.references, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, Nw))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function Li(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (n) {
      const l = (n == null ? void 0 : n.status) ?? n;
      if (t >= 2 || !(n instanceof TypeError) && ![408, 502, 503, 504].includes(l)) throw n;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
async function tl(e, t) {
  const n = await new Promise((l, a) => {
    const i = indexedDB.open("carvanak-admin-transfers", 1);
    i.onupgradeneeded = () => i.result.createObjectStore("pending"), i.onsuccess = () => l(i.result), i.onerror = () => a(i.error);
  });
  try {
    return await new Promise((l, a) => {
      const i = n.transaction("pending", t === void 0 ? "readonly" : "readwrite"), o = i.objectStore("pending"), s = t === void 0 ? o.get(e) : t === null ? o.delete(e) : o.put(t, e);
      i.oncomplete = () => l(s.result), i.onabort = () => a(i.error);
    });
  } finally {
    n.close();
  }
}
async function rr(e, t) {
  const n = await fetch("/admin/api/me", { cache: "no-store" }), l = n.headers.get("X-Admin-Scope");
  if (!n.ok || !l) throw Error();
  const a = l + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await tl(a);
  return i && Date.now() - i.at > 864e5 ? (await tl(a, null), { key: a }) : { key: a, pending: i };
}
async function Fw(e, t, n) {
  const l = { file: t, params: n, at: Date.now(), id: crypto.randomUUID() };
  return await tl(e, l), l;
}
async function Fi(e, t, n, l, a = !1) {
  const { file: i, params: o, id: s } = t, u = (c, v = 0, m) => n("?" + new URLSearchParams({ ...o, upload: s, total: String(i.size), part: c, offset: String(v) }), "POST", m);
  if (a) {
    await u("cancel"), e && await tl(e, null);
    return;
  }
  let { offset: d } = await Li(() => u("status"));
  for (l(d); d < i.size; ) {
    const c = i.slice(d, d + 1048576), v = await Li(() => u("append", d, c));
    if (v.offset !== d + c.size) throw Error();
    d = v.offset, l(d);
  }
  const r = await u("finish");
  return e && await tl(e, null), r;
}
const qu = /* @__PURE__ */ new WeakMap();
async function Bw(e, t, n) {
  const l = [];
  for (const a of n) {
    const i = qu.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      l.push(i.key);
      continue;
    }
    const o = new URLSearchParams({ id: t, name: a.name }), u = "media:" + (await Li(() => lt(e + "/tickets/upload?" + o, "post", a))).id;
    qu.set(a, { ticket: t, key: u }), l.push(u);
  }
  return l;
}
function Of(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const ks = /* @__PURE__ */ new WeakMap(), If = (e) => (t, n, l) => lt(e + "/tickets/upload" + t, n, l ? new File([l], "chunk") : void 0);
async function Uw(e) {
  const { key: t, pending: n } = await rr(!1, e);
  if (n) {
    for (const l of n.jobs) ks.set(l.file, l);
    return { key: t, ...n };
  }
}
async function Mu(e, t) {
  await tl(t.key, null), await Promise.allSettled(t.jobs.filter((n) => !n.asset).map((n) => Fi(null, n, If(e), () => {
  }, !0)));
}
async function jw(e, t, n, l, a) {
  const { key: i } = await rr(!1, t), o = n.map((r) => {
    const c = ks.get(r);
    if ((c == null ? void 0 : c.params.id) === t) return c;
    const v = { file: r, params: { id: t, name: r.name }, id: crypto.randomUUID() };
    return ks.set(r, v), v;
  }), s = () => tl(i, { at: Date.now(), jobs: o, text: l });
  await s();
  const u = o.reduce((r, c) => r + c.file.size, 0);
  let d = 0;
  for (const r of o) {
    if (!r.asset) {
      const c = await Fi(null, r, If(e), (v) => a(d + v, u));
      r.asset = "media:" + c.id, await s();
    }
    d += r.file.size;
  }
  return { attachments: o.map((r) => r.asset), clear: () => tl(i, null) };
}
const zw = { class: "ck-field" }, Hw = ["for"], Ww = ["aria-required", "id", "aria-describedby", "aria-invalid"], Kw = ["value"], _w = ["aria-required", "id", "aria-describedby", "aria-invalid"], Gw = ["aria-required", "id", "aria-describedby", "aria-invalid"], Jw = ["id"], Yw = { key: 0 }, gt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ mt({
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
    const t = bt(e, "modelValue"), n = Cl();
    return (l, a) => (f(), y("div", zw, [
      g("label", { for: C(n) }, h(e.label), 9, Hw),
      e.options ? (f(), G(ut, { key: 0 }, {
        default: j(() => [
          Ee(g("select", ze(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: C(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": C(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(J, null, me(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, h(i), 9, Kw))), 128))
          ], 16, Ww), [
            [ht, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Ee((f(), y("textarea", ze({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, _w)), [
        [tt, t.value]
      ]) : Ee((f(), y("input", ze({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Gw)), [
        [js, t.value]
      ]),
      g("small", {
        id: C(n) + "-hint",
        class: it({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        Z(h(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", Yw, h(String(t.value ?? "").length) + " از " + h(l.$attrs.maxlength) + " نویسه", 1)) : M("", !0)
      ], 10, Jw)
    ]));
  }
}), Xw = { class: "wide wallet-order" }, Zw = { class: "op-fields" }, Qw = { key: 0 }, eC = {
  key: 1,
  role: "alert"
}, tC = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ mt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue"), n = A(""), l = A(""), a = A("");
    return $e([n, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const o = i.trim().replace(/[۰-۹٠-٩]/g, (s) => s.charCodeAt(0) & 15);
      t.value.phoneNumber !== o && (t.value.phoneNumber = o, t.value.userId = "", l.value = a.value = "");
    }), $e(n, (i, o, s) => {
      const u = t.value.phoneNumber;
      let d = !1;
      const r = setTimeout(async () => {
        if (/^09\d{9}$/.test(u))
          try {
            const c = await lt("/v1/api/Customer/ByPhone/" + u);
            if (d) return;
            if (!(c != null && c.id)) throw Error();
            t.value.userId = c.id, l.value = [c.companyName, c.firstName, c.lastName].filter(Boolean).join(" ") || u;
          } catch {
            d || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      s(() => {
        d = !0, clearTimeout(r);
      });
    }), (i, o) => (f(), y("div", Xw, [
      g("p", null, h(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      g("div", Zw, [
        N(gt, {
          modelValue: n.value,
          "onUpdate:modelValue": o[0] || (o[0] = (s) => n.value = s),
          name: "phoneNumber",
          type: "tel",
          inputmode: "tel",
          required: "",
          maxlength: "11",
          dir: "ltr",
          label: e.t("شماره همراه مشتری", "Customer mobile"),
          placeholder: "09xxxxxxxxx"
        }, null, 8, ["modelValue", "label"]),
        N(gt, {
          modelValue: t.value.amount,
          "onUpdate:modelValue": o[1] || (o[1] = (s) => t.value.amount = s),
          name: "amount",
          type: "number",
          min: "1000",
          max: "500000000000",
          step: "1",
          required: "",
          label: e.t("مبلغ شارژ (ریال)", "Amount (IRR)")
        }, null, 8, ["modelValue", "label"])
      ]),
      l.value ? (f(), y("strong", Qw, h(l.value) + " · " + h(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + h(e.t("ریال", "IRR")), 1)) : M("", !0),
      a.value ? (f(), y("small", eC, h(a.value), 1)) : M("", !0)
    ]));
  }
}, nC = ["data-relation"], lC = { key: 1 }, aC = ["required"], vi = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ mt(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), o = A([]), s = A(!1), u = A(!1), d = A(1), r = A(1), c = A("");
    let v, m = 0;
    function p(k) {
      var x, S, L, T, D;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const q = t.kind === "Address" ? [k.title, (x = k.city) == null ? void 0 : x.name, k.address] : t.kind === "Phone" ? [k.title, k.number] : [(S = k.item) == null ? void 0 : S.title, (L = k.item) == null ? void 0 : L.code, (T = k.saleType) == null ? void 0 : T.title, k.fee, (D = k.currency) == null ? void 0 : D.title];
        return { value: k.id, label: q.filter((V) => V != null && V !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const q = new Date(k.date || k.createdAt), V = Number.isNaN(q.valueOf()) ? "" : q.toLocaleDateString(t.t("fa-IR", "en")), H = Number(k.amount ?? k.netPrice ?? k.totalAmount), ne = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [ne, k.provider, V, Number.isFinite(H) ? H.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const $ = i ? k.displayName || k.name : l ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [$, k.code, l && (k.phoneNumber || k.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: k.barcode || "" };
    }
    function b(k = "", $ = 1) {
      c.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (L) => L.charCodeAt(0) & 15), clearTimeout(v);
      const x = ++m, S = n.value;
      v = setTimeout(async () => {
        u.value = !0;
        try {
          const L = !k || !l && t.kind !== "Item" ? [""] : l ? /^\d/.test(k) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], T = await Promise.all(L.map((V) => lt(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + $ + (V ? "&" + V + "=" + encodeURIComponent(k) : "")))), D = new Map(T.flatMap((V) => V.items || []).map((V) => [V.id, p(V)])), q = Math.max(1, ...T.map((V) => Math.ceil(V.totalCount / (V.pageSize || 100)) || 1));
          if (S && !D.has(S)) {
            const V = o.value.find((H) => H.value === S);
            D.set(S, V || (i ? { value: S, label: t.t("انتخاب قبلی", "Previous selection") } : p(await lt(a + "/" + encodeURIComponent(S)))));
          }
          x === m && (d.value = $, r.value = q, o.value = [...D.values()], s.value = !1);
        } catch {
          x === m && (s.value = !0);
        } finally {
          x === m && (u.value = !1);
        }
      }, k ? 260 : 0);
    }
    function w(k) {
      (l || t.kind === "Item") && b(k);
    }
    return $e(n, () => {
      (!o.value.length || n.value && !o.value.some((k) => k.value === n.value)) && b();
    }, { immediate: !0 }), It(() => {
      clearTimeout(v), m++;
    }), (k, $) => s.value ? (f(), y("label", lC, [
      Z(h(e.label), 1),
      Ee(g("input", {
        "onUpdate:modelValue": $[2] || ($[2] = (x) => n.value = x),
        required: e.required,
        dir: "ltr"
      }, null, 8, aC), [
        [tt, n.value]
      ]),
      g("small", null, h(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (f(), y("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      N(Kn, {
        modelValue: n.value,
        "onUpdate:modelValue": $[0] || ($[0] = (x) => n.value = x),
        label: e.label,
        options: o.value,
        loading: u.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: C(l) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: w
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      r.value > 1 ? (f(), G(C(ho), {
        key: 0,
        "model-value": d.value,
        total: r.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": $[1] || ($[1] = (x) => b(c.value, x))
      }, null, 8, ["model-value", "total", "label", "locale"])) : M("", !0)
    ], 8, nC));
  }
}, iC = {
  key: 0,
  role: "alert"
}, Af = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ mt(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = A([]), a = A(!1), i = A(!1);
    return $e(() => t.customer, async (o, s, u) => {
      let d = !1;
      if (u(() => {
        d = !0;
      }), s && s !== o && (n.value = ""), l.value = [], i.value = a.value = !1, !!o) {
        a.value = !0;
        try {
          const r = await lt("/v1/api/Customer/" + encodeURIComponent(o));
          if (d) return;
          l.value = (r.addresses || []).map((c) => {
            var v;
            return { value: c.id, label: [c.title, (v = c.city) == null ? void 0 : v.name, c.address].filter(Boolean).join(" · ") };
          }), n.value && !l.value.some((c) => c.value === n.value) && l.value.push({ value: n.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          d || (i.value = !0);
        } finally {
          d || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (o, s) => (f(), y("div", null, [
      N(Kn, {
        modelValue: n.value,
        "onUpdate:modelValue": s[0] || (s[0] = (u) => n.value = u),
        label: e.t("نشانی مشتری", "Customer address"),
        options: l.value,
        required: e.required,
        loading: a.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || a.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (f(), y("small", iC, h(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : M("", !0)
    ]));
  }
}, oC = { class: "invoice-editor wide" }, sC = { class: "op-fields" }, rC = ["min", "required", "name", "onUpdate:modelValue"], uC = { class: "wide" }, dC = { class: "op-fields" }, cC = ["onUpdate:modelValue"], fC = ["onUpdate:modelValue"], vC = ["onClick"], mC = { class: "invoice-totals" }, pC = {
  key: 0,
  role: "alert"
}, hC = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ mt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u;
    const t = bt(e, "modelValue"), n = () => ({ quantity: 1, fee: 0, discount: 0 });
    (u = t.value.items) != null && u.length || (t.value.items = [n()]);
    const l = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (d) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(d), o = (d) => Number(d.toFixed(6)), s = F(() => t.value.items.some((d) => d.netPrice < 0 || !Number.isSafeInteger(Math.trunc(d.price)) || !Number.isSafeInteger(Math.trunc(d.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return $e(() => t.value.items, (d) => {
      for (const r of d)
        r.price = o((r.quantity || 0) * (r.fee || 0)), r.netPrice = o(r.price - (r.discount || 0) + (r.tax || 0) + (r.duty || 0) + (r.addition || 0));
      for (const r of a) t.value[r] = o(d.reduce((c, v) => c + (v[r] || 0), 0));
    }, { deep: !0, immediate: !0 }), (d, r) => (f(), y("div", oC, [
      g("div", sC, [
        (f(), y(J, null, me([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([c, v]) => N(vi, {
          key: c,
          kind: v,
          field: c,
          t: e.t,
          label: c === "customerId" ? e.t("خریدار", "Buyer") : C(Jt)(c, e.t),
          required: "",
          modelValue: t.value[c],
          "onUpdate:modelValue": (m) => t.value[c] = m
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        N(Af, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": r[0] || (r[0] = (c) => t.value.addressId = c),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (f(!0), y(J, null, me(t.value.items, (c, v) => (f(), y("fieldset", {
        key: v,
        class: "op-fields nested-row"
      }, [
        g("legend", null, h(e.t("قلم", "Line")) + " " + h(i(v + 1)), 1),
        N(vi, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: c.itemId,
          "onUpdate:modelValue": (m) => c.itemId = m
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (f(), y(J, null, me(l, (m) => g("label", { key: m }, [
          Z(h(C(Jt)(m, e.t)), 1),
          Ee(g("input", {
            type: "number",
            step: "0.000001",
            min: m === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(m),
            name: m,
            "onUpdate:modelValue": (p) => c[m] = p
          }, null, 8, rC), [
            [
              tt,
              c[m],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        g("details", uC, [
          g("summary", null, h(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          g("div", dC, [
            N(vi, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: c.stockId,
              "onUpdate:modelValue": (m) => c.stockId = m
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            g("label", null, [
              Z(h(C(Jt)("tracingId", e.t)), 1),
              Ee(g("input", {
                "onUpdate:modelValue": (m) => c.tracingId = m
              }, null, 8, cC), [
                [tt, c.tracingId]
              ])
            ]),
            g("label", null, [
              Z(h(C(Jt)("secondaryQuantity", e.t)), 1),
              Ee(g("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (m) => c.secondaryQuantity = m
              }, null, 8, fC), [
                [
                  tt,
                  c.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        g("output", null, h(e.t("خالص", "Net")) + " · " + h(i(c.netPrice)), 1),
        t.value.items.length > 1 ? (f(), y("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (m) => t.value.items.splice(v, 1)
        }, h(e.t("حذف ردیف", "Remove line")), 9, vC)) : M("", !0)
      ]))), 128)),
      g("button", {
        type: "button",
        class: "link",
        onClick: r[1] || (r[1] = (c) => t.value.items.push(n()))
      }, h(e.t("افزودن ردیف", "Add line")), 1),
      g("div", mC, [
        (f(), y(J, null, me(a, (c) => g("span", { key: c }, h(C(Jt)(c, e.t)) + " · " + h(i(t.value[c])), 1)), 64))
      ]),
      s.value ? (f(), y("p", pC, h(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : M("", !0)
    ]));
  }
}, gC = { class: "commerce-doc" }, yC = { class: "paper-title" }, bC = { key: 0 }, kC = ["disabled"], wC = {
  key: 0,
  role: "alert"
}, CC = { class: "paper-meta" }, SC = { key: 0 }, xC = { key: 0 }, $C = { scope: "row" }, EC = { key: 0 }, OC = { key: 1 }, IC = ["data-label"], AC = { key: 0 }, PC = { class: "paper-foot" }, TC = { class: "paper-note" }, VC = { key: 0 }, RC = { key: 1 }, qC = { class: "paper-sign" }, MC = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, n = t.t("fa-IR", "en"), l = new Intl.NumberFormat(n, { maximumFractionDigits: 12 }), a = (T) => T == null ? "—" : l.format(T), i = (T) => T && !isNaN(Date.parse(T)) ? new Date(T).toLocaleDateString(n) : "—", o = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), s = A(), u = A(), d = A(!1), r = A({}), c = F(() => t.module === "payment"), v = F(() => t.module === "invoice"), m = F(() => c.value ? t.t("گزارش پرداخت", "Payment report") : v.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), p = F(() => {
      var T, D;
      return (D = (T = s.value) == null ? void 0 : T.addresses) == null ? void 0 : D.find((q) => q.id === t.record.addressId);
    }), b = F(() => {
      var T, D, q;
      return [(T = s.value) == null ? void 0 : T.companyName, (D = s.value) == null ? void 0 : D.firstName, (q = s.value) == null ? void 0 : q.lastName].filter(Boolean).join(" ");
    }), w = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], k = F(() => w.filter(([T]) => {
      var D;
      return !["tax", "addition", "duty", "discount"].includes(T) || ((D = t.record.items) == null ? void 0 : D.some((q) => Number(q[T])));
    })), $ = F(() => w.slice(2).filter(([T]) => t.record[T] != null && (T === "price" || T === "netPrice" || Number(t.record[T])))), x = F(() => c.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : v.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    $e(() => t.record, async (T, D, q) => {
      let V = !1;
      q(() => V = !0), d.value = !0, s.value = u.value = null, r.value = {};
      const H = (Y, _, ie) => ie && o.has(Y) ? lt("/v1/api/" + _ + "/" + encodeURIComponent(ie)).catch(() => null) : null, [ne, Q] = await Promise.all([H("customers", "Customer", T.customerId), H("inventory", "Currency", T.currencyId)]);
      if (V) return;
      s.value = ne, u.value = Q;
      const oe = [...new Set((T.items || []).filter((Y) => !Y.itemTitle && Y.itemId).map((Y) => Y.itemId))];
      for (; oe.length && !V; )
        await Promise.all(oe.splice(0, 4).map(async (Y) => {
          const _ = await H("inventory", "Item", Y);
          V || (r.value[Y] = _);
        }));
      V || (d.value = !1);
    }, { immediate: !0 });
    function S(T) {
      var q;
      const D = T.productCode || ((q = r.value[T.itemId]) == null ? void 0 : q.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(D) ? "" : D;
    }
    function L() {
      window.print();
    }
    return (T, D) => {
      var q, V, H, ne, Q;
      return f(), y("div", gC, [
        g("div", yC, [
          g("strong", null, [
            Z(h(m.value) + " ", 1),
            e.record.number != null ? (f(), y("bdi", bC, "#" + h(a(e.record.number)), 1)) : M("", !0)
          ]),
          g("span", null, h(i(e.record.date || e.record.createdAt)), 1),
          g("b", null, h(x.value), 1),
          g("button", {
            type: "button",
            disabled: d.value,
            onClick: L
          }, h(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, kC)
        ]),
        c.value ? (f(), y(J, { key: 0 }, [
          g("p", null, h(e.t("درگاه", "Provider")) + " · " + h(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          g("p", null, [
            Z(h(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            g("bdi", null, h(e.record.providerTrackingCode || "—"), 1)
          ]),
          g("strong", null, h(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + h(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (f(), y("p", wC, h(e.record.lastOrchestrationError), 1)) : M("", !0)
        ], 64)) : (f(), y(J, { key: 1 }, [
          g("div", CC, [
            g("p", null, [
              Z(h(e.t("خریدار", "Buyer")) + " · " + h(b.value || "—") + " ", 1),
              g("bdi", null, h((q = s.value) == null ? void 0 : q.phone), 1)
            ]),
            p.value ? (f(), y("p", SC, [
              Z(h((V = p.value.city) == null ? void 0 : V.name) + " " + h(p.value.address) + " ", 1),
              g("bdi", null, h(p.value.postalCode), 1)
            ])) : M("", !0),
            g("p", null, [
              Z(h(e.t("واحد پول", "Currency")) + " · " + h(((H = u.value) == null ? void 0 : H.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (f(), y("span", xC, " · " + h(e.t("نرخ", "Rate")) + " " + h(a(e.record.rate)), 1)) : M("", !0)
            ])
          ]),
          g("table", null, [
            g("thead", null, [
              g("tr", null, [
                g("th", null, h(e.t("شرح کالا", "Item")), 1),
                (f(!0), y(J, null, me(k.value, ([oe, Y, _]) => (f(), y("th", { key: oe }, h(e.t(Y, _)), 1))), 128))
              ])
            ]),
            g("tbody", null, [
              (f(!0), y(J, null, me(e.record.items, (oe, Y) => {
                var _;
                return f(), y("tr", { key: Y }, [
                  g("th", $C, [
                    Z(h(a(Y + 1)) + " · " + h(oe.itemTitle || ((_ = r.value[oe.itemId]) == null ? void 0 : _.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    S(oe) ? (f(), y("small", EC, h(S(oe)), 1)) : M("", !0),
                    oe.secondaryQuantity != null ? (f(), y("small", OC, h(e.t("تعداد دوم", "Secondary quantity")) + " " + h(a(oe.secondaryQuantity)), 1)) : M("", !0)
                  ]),
                  (f(!0), y(J, null, me(k.value, ([ie, U, I]) => (f(), y("td", {
                    key: ie,
                    "data-label": e.t(U, I)
                  }, h(a(oe[ie])), 9, IC))), 128))
                ]);
              }), 128))
            ])
          ]),
          (ne = e.record.items) != null && ne.length ? M("", !0) : (f(), y("p", AC, h(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          g("div", PC, [
            g("div", TC, [
              g("strong", null, h(e.t("تعداد اقلام", "Lines")) + " · " + h(a(((Q = e.record.items) == null ? void 0 : Q.length) || 0)), 1),
              e.record.description ? (f(), y("p", VC, h(e.record.description), 1)) : M("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (f(), y("p", RC, h(e.record.notes), 1)) : M("", !0)
            ]),
            g("dl", null, [
              (f(!0), y(J, null, me($.value, ([oe, Y, _]) => (f(), y("div", { key: oe }, [
                g("dt", null, h(e.t(Y, _)), 1),
                g("dd", null, h(a(e.record[oe])), 1)
              ]))), 128))
            ])
          ]),
          g("div", qC, [
            Z(h(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            g("span", null, h(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, DC = { key: 0 }, NC = { key: 1 }, LC = {
  key: 0,
  class: "record-group"
}, FC = { key: 2 }, BC = { key: 3 }, ws = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, n) => {
      const l = Nd("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (f(), y("span", DC, h("—"))) : Array.isArray(e.value) ? (f(), y("ol", NC, [
        (f(!0), y(J, null, me(e.value, (a, i) => (f(), y("li", { key: i }, [
          a && typeof a == "object" ? (f(), y("details", LC, [
            g("summary", null, h(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            N(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (f(), G(l, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (f(), y("dl", FC, [
        (f(!0), y(J, null, me(e.value, (a, i) => (f(), y(J, { key: i }, [
          g("dt", null, h(C(Jt)(i, e.t)), 1),
          g("dd", null, [
            N(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (f(), y("bdi", BC, h(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, UC = { class: "record-details" }, jC = ["open"], zC = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, n = F(() => {
      const l = [{ name: t.t("مشخصات", "Details"), fields: {} }, { name: t.t("اطلاعات تماس", "Contact information"), fields: {} }, { name: t.t("مبالغ و شرایط", "Amounts and terms"), fields: {} }, { name: t.t("سوابق و شناسه‌ها", "History and identifiers"), fields: {} }];
      for (const [a, i] of Object.entries(t.record)) {
        if (t.module === "customer" && ["phones", "addresses"].includes(a)) continue;
        if (a === "customerType" && [1, 2].includes(Number(i))) {
          l[0].fields[a] = Number(i) === 1 ? t.t("حقیقی", "Individual") : t.t("حقوقی", "Company");
          continue;
        }
        if (a === "typeId" && t.types[i]) {
          l[0].fields.referralType = t.types[i];
          continue;
        }
        const o = /^(id|tenantId)$|Id$|At(Utc)?$|revision/.test(a) ? 3 : /email|phone|address|postal/i.test(a) ? 1 : /amount|limit|price|minimum|maximum|discount|percent|reward|fee|commission|remainder|credit/i.test(a) ? 2 : 0;
        l[o].fields[a] = i;
      }
      return l.filter((a) => Object.keys(a.fields).length);
    });
    return (l, a) => (f(), y("div", UC, [
      (f(!0), y(J, null, me(n.value, (i) => (f(), y("details", {
        class: "record-group",
        key: i.name,
        open: i === n.value[0]
      }, [
        g("summary", null, h(i.name), 1),
        N(ws, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, jC))), 128))
    ]));
  }
};
function bn(e, t = !0) {
  const n = document.documentElement.lang === "fa", l = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let o = !1;
    function s(r) {
      o || (o = !0, window.removeEventListener("hashchange", u), d.unmount(), a.remove(), l instanceof HTMLElement && l.focus(), i(r));
    }
    const u = () => s(!1), d = pl({ render: () => we(vn, {
      title: t ? n ? "تأیید حذف" : "Confirm deletion" : n ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": u,
      class: "confirm-action"
    }, () => [we("p", { dir: "auto" }, e), we("div", { class: "confirm-buttons" }, [
      we(st, { variant: "outline", onClick: u }, () => n ? "انصراف" : "Cancel"),
      we(st, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => s(!0) }, () => n ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", u), d.mount(a);
  });
}
const HC = {
  key: 0,
  role: "alert"
}, WC = {
  key: 1,
  class: "queued-files"
}, KC = ["disabled", "aria-label", "onClick"], _C = { class: "write-bar" }, GC = ["disabled", "aria-label"], JC = ["maxlength", "disabled", "aria-label", "placeholder"], YC = ["disabled"], XC = ["disabled", "aria-label"], ZC = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ mt({ busy: Boolean, t: { type: Function, default: (e) => e }, maxFiles: { type: Number, default: 5 }, maxMB: { type: Number, default: 8 }, maxLength: { type: Number, default: 2e3 }, tall: Boolean }, {
    modelValue: { default: "" },
    modelModifiers: {},
    files: { default: () => [] },
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const n = e, l = bt(e, "modelValue"), a = bt(e, "files"), i = t, o = A(), s = A("");
    function u() {
      const d = [...a.value || [], ...o.value.files];
      if (o.value.value = "", s.value = "", d.length > n.maxFiles || d.some((r) => !r.size || r.size > n.maxMB * 1048576)) {
        s.value = n.t(`تا ${n.maxFiles.toLocaleString("fa")} فایل غیرخالی، هرکدام تا ${n.maxMB.toLocaleString("fa")} مگابایت.`, `Up to ${n.maxFiles} files, ${n.maxMB} MiB each.`);
        return;
      }
      a.value = d;
    }
    return (d, r) => {
      var c;
      return f(), y("form", {
        class: it(["composer", { tall: e.tall }]),
        onSubmit: r[3] || (r[3] = Ue((v) => i("send"), ["prevent"]))
      }, [
        s.value ? (f(), y("p", HC, h(s.value), 1)) : M("", !0),
        (c = a.value) != null && c.length ? (f(), y("div", WC, [
          (f(!0), y(J, null, me(a.value, (v, m) => (f(), y("button", {
            type: "button",
            disabled: e.busy,
            key: m,
            "aria-label": e.t("حذف ", "Remove ") + v.name,
            onClick: (p) => {
              a.value = a.value.filter((b, w) => m !== w), s.value = "";
            }
          }, [
            g("bdi", null, h(v.name), 1),
            N(Fe, {
              name: "x",
              size: 15
            })
          ], 8, KC))), 128))
        ])) : M("", !0),
        g("div", _C, [
          g("button", {
            class: "send-message",
            disabled: e.busy || !l.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            N(Fe, { name: "send" })
          ], 8, GC),
          Ee(g("textarea", {
            "onUpdate:modelValue": r[0] || (r[0] = (v) => l.value = v),
            dir: "auto",
            rows: "1",
            maxlength: e.maxLength,
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: r[1] || (r[1] = xt(Ue((v) => !e.busy && l.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, JC), [
            [tt, l.value]
          ]),
          g("input", {
            hidden: "",
            ref_key: "input",
            ref: o,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: u
          }, null, 40, YC),
          g("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: r[2] || (r[2] = (v) => o.value.click())
          }, [
            N(Fe, { name: "paperclip" })
          ], 8, XC)
        ])
      ], 34);
    };
  }
}, QC = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, a] of t)
    n[l] = a;
  return n;
}, eS = {
  key: 0,
  role: "alert"
}, tS = ["disabled", "onClick", "aria-pressed"], nS = { class: "avatar" }, lS = ["title"], aS = ["disabled"], iS = { key: 0 }, oS = { key: 0 }, sS = { class: "chat-head" }, rS = ["aria-label", "disabled"], uS = { class: "avatar" }, dS = ["disabled", "aria-expanded"], cS = ["disabled"], fS = {
  key: 2,
  class: "ticket-routing"
}, vS = {
  key: 0,
  class: "delegate"
}, mS = { value: "" }, pS = ["value"], hS = ["disabled"], gS = ["disabled"], yS = ["disabled"], bS = ["value"], kS = ["value"], wS = ["disabled"], CS = { dir: "auto" }, SS = ["href"], xS = ["datetime"], $S = { key: 0 }, ES = ["value", "max", "aria-label"], OS = {
  key: 1,
  class: "resume-media"
}, IS = ["disabled"], AS = ["disabled"], PS = { key: 1 }, TS = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, n = A([]), l = A(), a = A(""), i = A(), o = A(""), s = A(!1), u = A(!1), d = A(!1), r = A(), c = A();
    let v;
    const m = A(), p = A();
    function b() {
      v = m.value, a.value = m.value.text, i.value = m.value.jobs.map((P) => P.file), m.value = void 0;
    }
    async function w() {
      s.value = !0;
      try {
        await Mu(t.base, m.value), m.value = void 0;
      } catch (P) {
        L(P);
      } finally {
        s.value = !1;
      }
    }
    const k = document.documentElement.lang === "fa", $ = (P) => k && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[P] || P, x = (P) => new Date(P).toLocaleString(k ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), S = (P, E) => t.base + "/tickets/" + P + (E ? "?id=" + encodeURIComponent(E) : ""), L = (P) => o.value = P.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let T = 1, D, q = 0, V;
    $e(() => t.initial, (P) => {
      n.value = [...(P == null ? void 0 : P.items) || []], T = 1, d.value = n.value.length < ((P == null ? void 0 : P.totalCount) || 0);
    }, { immediate: !0 });
    async function H() {
      if (!(!d.value || u.value)) {
        u.value = !0;
        try {
          const P = await lt(S("search") + "?preview=1&pageNumber=" + (T + 1) + "&pageSize=20"), E = new Set(n.value.map((O) => O.id));
          n.value.push(...P.items.filter((O) => !E.has(O.id))), d.value = ++T * 20 < P.totalCount;
        } catch (P) {
          L(P);
        } finally {
          u.value = !1;
        }
      }
    }
    async function ne(P, E = !1) {
      var le, je, Le, xe, Ye, Oe, Pe, ge;
      if (!E && ((le = l.value) == null ? void 0 : le.ticket.id) === P.id || !E && (a.value || (je = i.value) != null && je.length) && !await bn(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const O = ++q;
      try {
        const ue = await lt(S("find", P.id) + "&view=chat");
        if (O !== q) return;
        const ve = !E || ((xe = (Le = l.value) == null ? void 0 : Le.messages) == null ? void 0 : xe.length) !== ((Ye = ue.messages) == null ? void 0 : Ye.length);
        if (l.value = ue, Object.assign(P, ue.ticket, { lastText: (Pe = (Oe = ue.messages) == null ? void 0 : Oe.at(-1)) == null ? void 0 : Pe.text }), P.unread = 0, !E && (Q.value = null, a.value = "", i.value = null, o.value = "", m.value = void 0, t.write)) {
          const R = await Uw(P.id).catch(() => null);
          if (O !== q) return;
          R && !a.value && !((ge = i.value) != null && ge.length) && (m.value = R);
        }
        await rt(), ve && c.value && (c.value.scrollTop = c.value.scrollHeight);
      } catch (ue) {
        O === q && L(ue);
      }
    }
    const Q = A(null), oe = A([]), Y = A("");
    async function _() {
      var E;
      if (Q.value) {
        Q.value = null;
        return;
      }
      const P = l.value.ticket;
      Q.value = { category: P.category, priority: P.priority }, oe.value = [], Y.value = "";
      try {
        const O = await lt("/admin/api/ticket-assignees");
        Q.value && ((E = l.value) == null ? void 0 : E.ticket.id) === P.id && (oe.value = O.filter((le) => le.id !== P.assigneeId));
      } catch (O) {
        Q.value && L(O);
      }
    }
    const ie = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, U = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function I(P, E = "") {
      var le, je, Le;
      if (s.value) return;
      const O = l.value.ticket.id;
      if (!(P !== "reply" && !await bn(E ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((le = oe.value.find((xe) => xe.id === E)) == null ? void 0 : le.label) + "؟" : t.t(...U[P])))) {
        s.value = !0, o.value = "";
        try {
          const xe = P === "triage" ? { id: O, ...Q.value } : { id: O };
          E && (xe.assigneeId = E);
          let Ye;
          P === "reply" && (xe.text = a.value.trim(), (je = i.value) != null && je.length && (Ye = await jw(t.base, O, i.value, xe.text, (Oe, Pe) => p.value = { n: Oe, total: Pe }), xe.attachments = Ye.attachments)), await lt(S(P), "post", xe), Q.value = null, P === "reply" && (a.value = "", i.value = null, Ye ? await Ye.clear().catch(() => {
          }) : ((Le = v == null ? void 0 : v.jobs[0]) == null ? void 0 : Le.params.id) === O && await Mu(t.base, v).catch(() => {
          }), v = void 0), await ne(n.value.find((Oe) => Oe.id === O), !0);
        } catch (xe) {
          L(xe);
        } finally {
          s.value = !1, p.value = void 0;
        }
      }
    }
    return Qe(() => {
      D = new IntersectionObserver((P) => {
        P[0].isIntersecting && H();
      }), D.observe(r.value), V = setInterval(() => {
        var E;
        const P = n.value.find((O) => {
          var le;
          return O.id === ((le = l.value) == null ? void 0 : le.ticket.id);
        });
        (E = c.value) != null && E.getClientRects().length && P && !s.value && !document.hidden && ne(P, !0);
      }, 3e4);
    }), It(() => {
      q++, D.disconnect(), clearInterval(V);
    }), (P, E) => (f(), y(J, null, [
      o.value ? (f(), y("p", eS, h(o.value), 1)) : M("", !0),
      g("div", {
        class: it(["inbox", { reading: l.value }])
      }, [
        g("aside", null, [
          (f(!0), y(J, null, me(n.value, (O) => {
            var le;
            return f(), y("button", {
              type: "button",
              key: O.id,
              disabled: s.value,
              onClick: (je) => ne(O),
              "aria-pressed": ((le = l.value) == null ? void 0 : le.ticket.id) === O.id
            }, [
              g("span", nS, h((O.ownerName || "؟").slice(0, 1)), 1),
              g("span", null, [
                g("b", null, h(O.ownerName || O.subject), 1),
                g("small", null, h(O.lastText || O.subject), 1)
              ]),
              g("span", {
                class: it(["priority", O.priority])
              }, [
                Z(h($(O.priority)), 1),
                O.unread ? (f(), y("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + h(O.unread.toLocaleString(e.t("fa", "en"))), 9, lS)) : M("", !0)
              ], 2)
            ], 8, tS);
          }), 128)),
          g("div", {
            ref_key: "sentinel",
            ref: r
          }, [
            d.value ? (f(), y("button", {
              key: 0,
              disabled: u.value,
              onClick: H
            }, h(e.t("بیشتر", "More")), 9, aS)) : M("", !0)
          ], 512),
          n.value.length ? M("", !0) : (f(), y("p", iS, h(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        l.value ? (f(), y("section", oS, [
          g("div", sS, [
            g("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: s.value,
              onClick: E[0] || (E[0] = (O) => {
                l.value = null, wt(q) ? q.value++ : q++;
              })
            }, [
              N(Fe, { name: "chevron-left" })
            ], 8, rS),
            g("span", uS, h((l.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            g("strong", null, [
              Z(h(l.value.ticket.ownerName), 1),
              g("small", null, h(l.value.ticket.subject), 1)
            ]),
            g("span", {
              class: it(["priority", l.value.ticket.priority])
            }, h($(l.value.ticket.priority)), 3),
            e.write && l.value.ticket.status !== "Closed" ? (f(), y("button", {
              key: 0,
              disabled: s.value,
              "data-routing": "",
              "aria-expanded": !!Q.value,
              onClick: _
            }, h(l.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, dS)) : M("", !0),
            e.write ? (f(), y("button", {
              key: 1,
              disabled: s.value,
              onClick: E[1] || (E[1] = (O) => I(["Closed", "Resolved"].includes(l.value.ticket.status) ? "reopen" : "close"))
            }, h(["Closed", "Resolved"].includes(l.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, cS)) : M("", !0),
            Q.value && e.write ? (f(), y("div", fS, [
              oe.value.length ? (f(), y("div", vS, [
                g("label", null, [
                  Z(h(e.t("مسئول جدید", "New assignee")), 1),
                  N(ut, null, {
                    default: j(() => [
                      Ee(g("select", {
                        "onUpdate:modelValue": E[2] || (E[2] = (O) => Y.value = O),
                        name: "assigneeId"
                      }, [
                        g("option", mS, h(e.t("انتخاب همکار", "Select staff")), 1),
                        (f(!0), y(J, null, me(oe.value, (O) => (f(), y("option", {
                          key: O.id,
                          value: O.id
                        }, h(O.label), 9, pS))), 128))
                      ], 512), [
                        [ht, Y.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                g("button", {
                  "data-delegate": "",
                  disabled: s.value || !Y.value || Y.value === l.value.ticket.assigneeId,
                  onClick: E[3] || (E[3] = (O) => I("assign", Y.value))
                }, h(e.t("واگذاری", "Assign")), 9, hS)
              ])) : M("", !0),
              l.value.ticket.status !== "Resolved" ? (f(), y("button", {
                key: 1,
                disabled: s.value,
                "data-resolve": "",
                onClick: E[4] || (E[4] = (O) => I("resolve"))
              }, h(e.t("حل شد", "Resolve")), 9, gS)) : M("", !0),
              g("button", {
                disabled: s.value,
                "data-assign": "",
                onClick: E[5] || (E[5] = (O) => I(l.value.ticket.assigneeId ? "release" : "assign"))
              }, h(l.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, yS),
              g("label", null, [
                Z(h(e.t("دسته", "Category")), 1),
                N(ut, null, {
                  default: j(() => [
                    Ee(g("select", {
                      name: "category",
                      "onUpdate:modelValue": E[6] || (E[6] = (O) => Q.value.category = O)
                    }, [
                      (f(), y(J, null, me(ie, (O, le) => g("option", { value: le }, h(e.t(O, le)), 9, bS)), 64))
                    ], 512), [
                      [ht, Q.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("label", null, [
                Z(h(e.t("اولویت", "Priority")), 1),
                N(ut, null, {
                  default: j(() => [
                    Ee(g("select", {
                      name: "priority",
                      "onUpdate:modelValue": E[7] || (E[7] = (O) => Q.value.priority = O)
                    }, [
                      (f(), y(J, null, me(["Low", "Normal", "High", "Urgent"], (O) => g("option", { value: O }, h($(O)), 9, kS)), 64))
                    ], 512), [
                      [ht, Q.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("button", {
                disabled: s.value,
                "data-triage": "",
                onClick: E[8] || (E[8] = (O) => I("triage"))
              }, h(e.t("ذخیره", "Save")), 9, wS)
            ])) : M("", !0)
          ]),
          g("div", {
            ref_key: "history",
            ref: c,
            class: "history",
            role: "log"
          }, [
            (f(!0), y(J, null, me(l.value.messages, (O) => (f(), y("article", {
              key: O.id,
              class: it({ out: O.author === "Support", note: O.isInternal })
            }, [
              g("b", null, h(O.authorName) + " " + h(O.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              g("p", CS, h(O.text), 1),
              (f(!0), y(J, null, me(C(Of)(O), (le, je) => (f(), y("a", {
                key: le,
                href: S("download", l.value.ticket.id) + "&file=" + encodeURIComponent(le.slice(6)),
                download: ""
              }, h(e.t("دریافت پیوست", "Download")) + " " + h((je + 1).toLocaleString(e.t("fa", "en"))), 9, SS))), 128)),
              g("time", {
                datetime: O.postedAtUtc
              }, [
                Z(h(x(O.postedAtUtc)), 1),
                O.author === "Support" && !O.isInternal ? (f(), y("span", $S, " · " + h(O.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : M("", !0)
              ], 8, xS)
            ], 2))), 128))
          ], 512),
          p.value ? (f(), y("progress", {
            key: 0,
            value: p.value.n,
            max: p.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, ES)) : M("", !0),
          m.value ? (f(), y("div", OS, [
            g("span", null, h(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + h(m.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + h(e.t("پیوست", "files")), 1),
            g("button", {
              disabled: s.value,
              onClick: b
            }, h(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, IS),
            g("button", {
              disabled: s.value,
              onClick: w
            }, h(e.t("حذف پیش‌نویس", "Discard draft")), 9, AS)
          ])) : e.write && l.value.ticket.status !== "Closed" ? (f(), G(ZC, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": E[9] || (E[9] = (O) => a.value = O),
            files: i.value,
            "onUpdate:files": E[10] || (E[10] = (O) => i.value = O),
            busy: s.value,
            t: e.t,
            onSend: E[11] || (E[11] = (O) => I("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : M("", !0)
        ])) : (f(), y("p", PS, h(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, VS = /* @__PURE__ */ QC(TS, [["__scopeId", "data-v-4c279c77"]]), RS = ["title", "aria-label"], Ht = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      class: it(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      N(Fe, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, RS));
  }
}, qS = { class: "ck-choice" }, MS = ["value"], DS = ["aria-checked", "indeterminate", "role"], Gn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ mt({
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
    return (n, l) => (f(), y("label", qS, [
      e.kind === "radio" ? Ee((f(), y("input", ze({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (a) => t.value = a),
        value: e.option
      }, n.$attrs), null, 16, MS)), [
        [yc, t.value]
      ]) : Ee((f(), y("input", ze({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, DS)), [
        [Ei, t.value]
      ]),
      Ce(n.$slots, "default")
    ]));
  }
}), Yl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = A(!1), i = A(!1);
    let o;
    function s() {
      clearTimeout(o), a.value = i.value = !1, l("dismiss");
    }
    return $e(() => [n.message, n.duration, n.tone, a.value, i.value], () => {
      clearTimeout(o), n.message && n.duration > 0 && !a.value && !i.value && (o = setTimeout(s, n.duration));
    }, { immediate: !0 }), Kt(() => clearTimeout(o)), (u, d) => e.message ? (f(), G(C(El), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: s,
      onMouseenter: d[0] || (d[0] = (r) => a.value = !0),
      onMouseleave: d[1] || (d[1] = (r) => a.value = !1),
      onFocusin: d[2] || (d[2] = (r) => i.value = !0),
      onFocusout: d[3] || (d[3] = (r) => i.value = !1),
      onKeydown: xt(s, ["esc"])
    }, {
      default: j(() => [
        Z(h(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : M("", !0);
  }
};
async function Cs(e, t) {
  const n = [];
  for (let l = 1; ; l++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + l, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (n.push(...i.items), n.length >= i.totalCount || !i.items.length) return n;
  }
}
function Du(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const NS = { class: "contacts" }, LS = { class: "op-actions" }, FS = { class: "place-actions" }, BS = { class: "op-fields" }, US = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const n = t, l = A(""), a = A(null), i = A([]), o = A(!1), s = A(""), u = A(""), d = F(() => l.value === "Phone"), r = F(() => d.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), c = F(() => d.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), v = F(() => c.value.map((w) => ({ key: w, label: Jt(w, e.t), width: w === "address" ? 280 : 155, format: (k) => typeof k == "boolean" ? k ? e.t("بله", "Yes") : e.t("خیر", "No") : k })));
    function m(w) {
      l.value = w, a.value = null, s.value = u.value = "";
    }
    async function p(w = {}) {
      var k, $;
      if (s.value = u.value = "", a.value = { ...w, cityId: (k = w.city) == null ? void 0 : k.id }, !d.value) {
        o.value = !0;
        try {
          i.value = (await Cs("City")).map((x) => {
            var S, L, T;
            return { value: x.id, label: [x.name, (S = x.province) == null ? void 0 : S.name, (T = (L = x.province) == null ? void 0 : L.country) == null ? void 0 : T.name].filter(Boolean).join(" · ") };
          }), ($ = w.city) != null && $.id && !i.value.some((x) => x.value === w.city.id) && i.value.push({ value: w.city.id, label: w.city.name });
        } catch {
          s.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          o.value = !1;
        }
      }
    }
    async function b(w, k = !1) {
      if (!e.write || o.value || !w || k && !await bn(e.t("حذف شود؟ ", "Delete? ") + (w.number || w.title || w.address))) return;
      const $ = { customerId: e.customer.id };
      for (const x of c.value) $[x] = w[x];
      d.value || ($.cityId = w.cityId), o.value = !0;
      try {
        await lt("/v1/api/" + l.value + (w.id ? "/" + w.id : ""), k ? "delete" : w.id ? "put" : "post", k ? void 0 : Di($)), a.value = null, s.value = "", u.value = e.t("تغییر ثبت شد.", "Saved."), n("reload");
      } catch (x) {
        s.value = x.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        o.value = !1;
      }
    }
    return (w, k) => (f(), y("div", NS, [
      g("div", LS, [
        N(st, {
          disabled: o.value,
          variant: "outline",
          onClick: k[0] || (k[0] = ($) => m("Phone"))
        }, {
          default: j(() => {
            var $;
            return [
              Z(h(e.t("تلفن‌ها", "Phones")) + " (" + h((($ = e.customer.phones) == null ? void 0 : $.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        N(st, {
          disabled: o.value,
          variant: "outline",
          onClick: k[1] || (k[1] = ($) => m("Address"))
        }, {
          default: j(() => {
            var $;
            return [
              Z(h(e.t("نشانی‌ها", "Addresses")) + " (" + h((($ = e.customer.addresses) == null ? void 0 : $.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? M("", !0) : (f(), G(Yl, {
        key: 0,
        message: s.value,
        tone: "danger",
        onDismiss: k[2] || (k[2] = ($) => s.value = "")
      }, null, 8, ["message"])),
      N(Yl, {
        message: u.value,
        tone: "success",
        duration: 5e3,
        onDismiss: k[3] || (k[3] = ($) => u.value = "")
      }, null, 8, ["message"]),
      l.value && (!a.value || d.value) ? (f(), G(Ol, {
        key: l.value,
        title: r.value,
        columns: v.value,
        rows: (d.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: j(() => [
          e.write ? (f(), G(st, {
            key: 0,
            class: "add-action",
            disabled: o.value,
            onClick: k[4] || (k[4] = ($) => p())
          }, {
            default: j(() => [
              Z(h(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : M("", !0)
        ]),
        actions: j(({ row: $ }) => [
          g("div", FS, [
            N(Ht, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: o.value,
              onClick: (x) => p($)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(Ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: o.value,
              onClick: (x) => b($, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : M("", !0),
      a.value ? (f(), G(Da(d.value ? vn : "div"), ze({ key: 2 }, d.value ? { modelValue: !0, title: r.value } : {}, {
        "onUpdate:modelValue": k[18] || (k[18] = ($) => {
          a.value = null, s.value = "";
        })
      }), {
        default: j(() => [
          g("form", {
            onSubmit: k[17] || (k[17] = Ue(($) => b(a.value), ["prevent"]))
          }, [
            s.value ? (f(), G(C(El), {
              key: 0,
              tone: "danger"
            }, {
              default: j(() => [
                Z(h(s.value), 1)
              ]),
              _: 1
            })) : M("", !0),
            g("div", BS, [
              d.value ? (f(), y(J, { key: 0 }, [
                N(gt, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": k[5] || (k[5] = ($) => a.value.number = $),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                N(gt, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": k[6] || (k[6] = ($) => a.value.type = $),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                N(Gn, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": k[7] || (k[7] = ($) => a.value.isPrimary = $)
                }, {
                  default: j(() => [
                    Z(h(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (f(), y(J, { key: 1 }, [
                N(gt, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": k[8] || (k[8] = ($) => a.value.title = $),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                N(Kn, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": k[9] || (k[9] = ($) => a.value.cityId = $),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: o.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                N(gt, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": k[10] || (k[10] = ($) => a.value.address = $),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                N(gt, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": k[11] || (k[11] = ($) => a.value.postalCode = $),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                N(gt, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": k[12] || (k[12] = ($) => a.value.latitude = $),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                N(gt, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": k[13] || (k[13] = ($) => a.value.longitude = $),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                N(Gn, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": k[14] || (k[14] = ($) => a.value.isMain = $)
                }, {
                  default: j(() => [
                    Z(h(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              N(gt, {
                modelValue: a.value.description,
                "onUpdate:modelValue": k[15] || (k[15] = ($) => a.value.description = $),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            N(st, {
              type: "submit",
              busy: o.value
            }, {
              default: j(() => [
                Z(h(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            N(st, {
              variant: "outline",
              disabled: o.value,
              onClick: k[16] || (k[16] = ($) => {
                a.value = null, s.value = "";
              })
            }, {
              default: j(() => [
                Z(h(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : M("", !0)
    ]));
  }
}, jS = ["multiple", "accept", "disabled"], zS = ["disabled"], HS = {
  key: 0,
  class: "queued-files"
}, WS = ["disabled", "onClick", "aria-label"], KS = ["aria-label", "disabled"], _S = {
  key: 2,
  role: "alert"
}, ur = {
  __name: "DropFile",
  props: /* @__PURE__ */ mt({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = A(), a = A(!1), i = A(""), o = document.documentElement.lang === "fa";
    function s(u) {
      if (i.value = "", t.max === 1 && (n.value = null), !(u != null && u.length)) return;
      if (t.max > 1) {
        const r = [...n.value || [], ...u];
        r.length > t.max ? i.value = o ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : r.some((c) => !c.size || c.size > (t.limit || (c.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = o ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : n.value = r, l.value.value = "";
        return;
      }
      const d = u[0];
      u.length !== 1 ? i.value = o ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((r) => r.startsWith(".") ? d.name.toLowerCase().endsWith(r) : r === d.type) ? i.value = o ? "نوع فایل مجاز نیست." : "Unsupported type." : d.size > (t.limit || (d.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = o ? "حجم فایل بیش از حد مجاز است." : "File too large." : n.value = d, l.value.value = "";
    }
    return (u, d) => {
      var r;
      return f(), y("div", {
        class: it(["drop-file", { over: a.value }]),
        onDragover: d[3] || (d[3] = Ue((c) => a.value = !e.disabled, ["prevent"])),
        onDragleave: d[4] || (d[4] = (c) => a.value = !1),
        onDrop: d[5] || (d[5] = Ue((c) => {
          a.value = !1, e.disabled || s(c.dataTransfer.files);
        }, ["prevent"]))
      }, [
        g("input", {
          hidden: "",
          ref_key: "input",
          ref: l,
          type: "file",
          multiple: e.max > 1,
          accept: e.accept,
          disabled: e.disabled,
          onChange: d[0] || (d[0] = (c) => s(c.target.files))
        }, null, 40, jS),
        g("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: d[1] || (d[1] = (c) => l.value.click())
        }, [
          d[6] || (d[6] = rc('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          g("span", null, [
            g("strong", null, h(e.max === 1 && n.value ? n.value.name : e.label), 1),
            g("small", null, h(e.max === 1 && n.value ? Math.ceil(n.value.size / 1024).toLocaleString(o ? "fa" : "en") + " KiB" : o ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, zS),
        e.max > 1 && ((r = n.value) != null && r.length) ? (f(), y("div", HS, [
          (f(!0), y(J, null, me(n.value, (c, v) => (f(), y("button", {
            key: v,
            type: "button",
            disabled: e.disabled,
            onClick: (m) => n.value = n.value.filter((p, b) => b !== v),
            "aria-label": (o ? "حذف " : "Remove ") + c.name
          }, [
            g("bdi", null, h(c.name), 1),
            N(Fe, { name: "trash" })
          ], 8, WS))), 128))
        ])) : M("", !0),
        e.max === 1 && n.value ? (f(), y("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": o ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: d[2] || (d[2] = (c) => n.value = null)
        }, [
          N(Fe, { name: "trash" })
        ], 8, KS)) : M("", !0),
        i.value ? (f(), y("small", _S, h(i.value), 1)) : M("", !0)
      ], 34);
    };
  }
}, GS = { class: "operation-date" }, JS = ["aria-label", "value", "disabled", "required"], YS = ["name", "value"], XS = {
  __name: "OperationDate",
  props: /* @__PURE__ */ mt([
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
    const t = e, n = bt(e, "modelValue"), l = A(""), a = A("");
    $e(
      n,
      (o) => {
        if (!o || !t.withTime) {
          l.value = o || "", a.value = "";
          return;
        }
        const s = new Date(o);
        if (!Number.isFinite(s.getTime())) return;
        const u = new Date(
          s.getTime() - s.getTimezoneOffset() * 6e4
        ).toISOString();
        l.value = u.slice(0, 10), a.value = u.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(o, s) {
      l.value = o, a.value = o ? s : "", n.value = t.withTime && o ? (/* @__PURE__ */ new Date(o + "T" + (s || "00:00"))).toISOString() : o;
    }
    return (o, s) => (f(), y("div", GS, [
      N(Ni, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": l.value,
        "onUpdate:modelValue": s[0] || (s[0] = (u) => i(u, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (f(), y("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !l.value,
        required: !!l.value,
        onChange: s[1] || (s[1] = (u) => i(l.value, u.target.value))
      }, null, 40, JS)) : M("", !0),
      g("input", {
        type: "hidden",
        name: e.field,
        value: n.value
      }, null, 8, YS)
    ]));
  }
}, ZS = ["data-array"], QS = ["checked", "onChange"], ex = ["disabled", "onClick"], tx = ["disabled"], nx = {
  key: 1,
  class: "wide"
}, lx = {
  key: 1,
  class: "op-fields"
}, ax = { key: 6 }, ix = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, ox = ["name", "required"], sx = ["value"], rx = ["name", "required"], ux = { value: !0 }, dx = { value: !1 }, cx = ["name", "minlength", "maxlength", "required"], fx = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "dir"], ti = {
  __name: "OpField",
  props: /* @__PURE__ */ mt(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d, r;
    const t = e, n = new Set((r = (d = document.querySelector("#app")) == null ? void 0 : d.dataset.pages) == null ? void 0 : r.split(/\s+/)), l = F(() => {
      var b;
      if (i.value.type !== "string") return;
      const c = (b = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : b[1], v = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), m = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : v && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : v && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? c : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], p = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[m] || "inventory";
      return n.has(p) ? m : void 0;
    }), a = bt(e, "modelValue"), i = F(() => gs(t.doc, t.schema) || {}), o = F(
      () => i.value.enum || {
        market: t.path.startsWith("/v1/api/SaleType") ? [1, 2] : null,
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), s = {
      wallet: "شارژ کیف پول",
      checkout: "خرید",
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
    function u() {
      var c;
      a.value = [
        ...a.value || [],
        ((c = gs(t.doc, i.value.items)) == null ? void 0 : c.type) === "object" ? {} : ""
      ];
    }
    return (c, v) => {
      var p, b;
      const m = Nd("OpField", !0);
      return i.value.type === "array" ? (f(), y("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        g("legend", null, h(C(Jt)(e.field, e.t)), 1),
        (p = i.value.items) != null && p.enum ? (f(!0), y(J, { key: 0 }, me(i.value.items.enum, (w) => {
          var k;
          return f(), y("label", {
            key: w,
            class: "check"
          }, [
            g("input", {
              type: "checkbox",
              checked: (k = a.value) == null ? void 0 : k.includes(w),
              onChange: ($) => a.value = $.target.checked ? [...a.value || [], w] : a.value.filter((x) => x !== w)
            }, null, 40, QS),
            Z(h(w), 1)
          ]);
        }), 128)) : (f(), y(J, { key: 1 }, [
          (f(!0), y(J, null, me(a.value, (w, k) => (f(), y("fieldset", {
            class: "nested-row",
            key: k
          }, [
            g("legend", null, h(e.t("ردیف", "Row")) + " " + h((k + 1).toLocaleString(e.t("fa", "en"))), 1),
            N(m, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[k],
              "onUpdate:modelValue": ($) => a.value[k] = $,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            g("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: ($) => a.value.splice(k, 1)
            }, h(e.t("حذف ردیف", "Remove row")), 9, ex)
          ]))), 128)),
          g("button", {
            type: "button",
            class: "link",
            disabled: ((b = a.value) == null ? void 0 : b.length) >= i.value.maxItems,
            onClick: u
          }, h(e.t("افزودن ردیف", "Add row")), 9, tx)
        ], 64))
      ], 8, ZS)) : i.value.properties ? (f(), y("fieldset", nx, [
        g("legend", null, h(C(Jt)(e.field, e.t)), 1),
        a.value ? (f(), y("div", lx, [
          (f(!0), y(J, null, me(i.value.properties, (w, k) => {
            var $;
            return f(), G(m, {
              key: k,
              field: k,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: w,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: ($ = i.value.required) == null ? void 0 : $.includes(k),
              modelValue: a.value[k],
              "onUpdate:modelValue": (x) => a.value[k] = x
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (f(), y("button", {
          key: 0,
          type: "button",
          onClick: v[0] || (v[0] = (w) => a.value = {})
        }, h(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && C(n).has("customers") && e.customer !== void 0 ? (f(), G(Af, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": v[1] || (v[1] = (w) => a.value = w),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : l.value ? (f(), G(vi, {
        field: e.field,
        key: l.value,
        kind: l.value,
        label: C(Jt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": v[2] || (v[2] = (w) => a.value = w)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !o.value ? (f(), G(XS, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": v[3] || (v[3] = (w) => a.value = w),
        field: e.field,
        label: C(Jt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : i.value.format === "password" && !o.value ? (f(), G(po, {
        key: 5,
        modelValue: a.value,
        "onUpdate:modelValue": v[4] || (v[4] = (w) => a.value = w),
        name: e.field,
        label: C(Jt)(e.field, e.t) + (e.required ? " *" : ""),
        "show-label": e.t("نمایش رمز عبور", "Show password"),
        autocomplete: "new-password",
        required: e.required,
        maxlength: i.value.maxLength,
        minlength: i.value.minLength
      }, null, 8, ["modelValue", "name", "label", "show-label", "required", "maxlength", "minlength"])) : (f(), y("label", ax, [
        g("span", null, [
          Z(h(C(Jt)(e.field, e.t)), 1),
          e.required ? (f(), y("b", ix, " *")) : M("", !0)
        ]),
        o.value ? (f(), G(ut, { key: 0 }, {
          default: j(() => [
            Ee(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[5] || (v[5] = (w) => a.value = w),
              required: e.required
            }, [
              v[9] || (v[9] = g("option", { value: "" }, "—", -1)),
              (f(!0), y(J, null, me(o.value, (w) => (f(), y("option", { value: w }, h(e.t(s[w] || w, w)), 9, sx))), 256))
            ], 8, ox), [
              [ht, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (f(), G(ut, { key: 1 }, {
          default: j(() => [
            Ee(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[6] || (v[6] = (w) => a.value = w),
              required: e.required
            }, [
              v[10] || (v[10] = g("option", { value: "" }, "—", -1)),
              g("option", ux, h(e.t("بله", "Yes")), 1),
              g("option", dx, h(e.t("خیر", "No")), 1)
            ], 8, rx), [
              [ht, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? Ee((f(), y("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": v[7] || (v[7] = (w) => a.value = w),
          required: e.required
        }, null, 8, cx)), [
          [tt, a.value]
        ]) : Ee((f(), y("input", {
          key: 3,
          name: e.field,
          type: ["integer", "number"].includes(i.value.type) ? "number" : ["date", "email", "url"].includes(i.value.format) ? i.value.format : "text",
          step: i.value.type === "integer" ? 1 : "any",
          min: i.value.minimum,
          max: i.value.maximum,
          required: e.required,
          maxlength: i.value.maxLength,
          minlength: i.value.minLength,
          inputmode: i.value.type === "integer" ? "numeric" : i.value.type === "number" ? "decimal" : void 0,
          dir: /(email|phone|mobile|barcode|url|sku|Id$)/i.test(e.field) ? "ltr" : "auto",
          "onUpdate:modelValue": v[8] || (v[8] = (w) => a.value = w)
        }, null, 8, fx)), [
          [js, a.value]
        ])
      ]));
    };
  }
}, vx = {
  key: 0,
  role: "alert"
}, mx = {
  key: 1,
  class: "team"
}, px = { class: "op-actions" }, hx = ["disabled"], gx = { class: "op-fields" }, yx = ["disabled"], bx = ["value"], kx = ["disabled"], wx = { key: 2 }, Cx = { key: 3 }, Sx = ["onClick"], xx = ["disabled", "onClick"], $x = { key: 4 }, Ex = { class: "op-actions" }, Ox = ["onClick"], Ix = { key: 5 }, Ax = { class: "op-actions" }, Nu = "/admin/api/team", Px = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = A(), n = A(), l = A(), a = A(""), i = A(""), o = A(!1);
    async function s(c) {
      if (!o.value) {
        o.value = !0, i.value = "";
        try {
          c && await lt(Nu, "post", c), n.value = l.value = null, a.value = "", t.value = await lt(Nu);
        } catch (v) {
          i.value = v.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          o.value = !1;
        }
      }
    }
    function u(c) {
      l.value = { ...c }, a.value = "", n.value = null;
    }
    async function d(c) {
      await bn(e.t("این نقش حذف شود؟", "Delete role?")) && s({ role: c, remove: !0 });
    }
    const r = {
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
    return Qe(() => s()), (c, v) => {
      var m;
      return f(), y(J, null, [
        i.value ? (f(), y("p", vx, h(i.value), 1)) : M("", !0),
        t.value ? (f(), y("div", mx, [
          g("p", null, h(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          g("div", px, [
            g("button", {
              onClick: v[0] || (v[0] = (p) => {
                n.value = { name: "", scopes: [] }, l.value = null, a.value = "";
              })
            }, [
              N(Fe, {
                name: "plus",
                size: 16
              }),
              Z(h(e.t("نقش جدید", "New role")), 1)
            ]),
            g("button", {
              disabled: !t.value.roles.length,
              onClick: v[1] || (v[1] = (p) => u({ email: "", roleId: "", active: !0 }))
            }, [
              N(Fe, {
                name: "plus",
                size: 16
              }),
              Z(h(e.t("همکار جدید", "Add staff")), 1)
            ], 8, hx)
          ]),
          n.value ? (f(), y("form", {
            key: 0,
            onSubmit: v[5] || (v[5] = Ue((p) => s({ role: n.value }), ["prevent"]))
          }, [
            g("label", null, [
              Z(h(e.t("نام نقش", "Role name")), 1),
              Ee(g("input", {
                required: "",
                "onUpdate:modelValue": v[2] || (v[2] = (p) => n.value.name = p),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  tt,
                  n.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            g("div", gx, [
              (f(!0), y(J, null, me(t.value.available, (p) => (f(), G(Gn, {
                class: "check",
                key: p,
                modelValue: n.value.scopes,
                "onUpdate:modelValue": v[3] || (v[3] = (b) => n.value.scopes = b),
                value: p
              }, {
                default: j(() => [
                  Z(h(e.t(
                    (p.endsWith(".read") ? "خواندن " : "نوشتن ") + (r[p.split(".")[0]] || p),
                    p
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (f(!0), y(J, null, me(n.value.scopes.filter((p) => !t.value.available.includes(p)), (p) => (f(), y("small", null, h(p) + " · " + h(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            g("button", {
              disabled: o.value || !n.value.scopes.length
            }, [
              N(Fe, {
                name: "badge-check",
                size: 16
              }),
              Z(h(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, yx),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[4] || (v[4] = (p) => n.value = null)
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : M("", !0),
          l.value ? (f(), y("form", {
            key: 1,
            onSubmit: v[11] || (v[11] = Ue((p) => s({ member: l.value, password: a.value }), ["prevent"]))
          }, [
            g("label", null, [
              Z(h(e.t("ایمیل همکار", "Staff email")), 1),
              Ee(g("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": v[6] || (v[6] = (p) => l.value.email = p)
              }, null, 512), [
                [
                  tt,
                  l.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            N(po, {
              label: e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)"),
              "show-label": e.t("نمایش رمز عبور", "Show password"),
              name: "staffPassword",
              minlength: "12",
              maxlength: "256",
              autocomplete: "new-password",
              required: !l.value.id,
              modelValue: a.value,
              "onUpdate:modelValue": v[7] || (v[7] = (p) => a.value = p)
            }, null, 8, ["label", "show-label", "required", "modelValue"]),
            g("label", null, [
              Z(h(e.t("نقش", "Role")), 1),
              N(ut, null, {
                default: j(() => [
                  Ee(g("select", {
                    name: "roleId",
                    "onUpdate:modelValue": v[8] || (v[8] = (p) => l.value.roleId = p),
                    required: ""
                  }, [
                    v[12] || (v[12] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(J, null, me(t.value.roles, (p) => (f(), y("option", {
                      value: p.id
                    }, h(p.name), 9, bx))), 256))
                  ], 512), [
                    [ht, l.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            N(Gn, {
              kind: "switch",
              modelValue: l.value.active,
              "onUpdate:modelValue": v[9] || (v[9] = (p) => l.value.active = p)
            }, {
              default: j(() => [
                Z(h(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            g("button", { disabled: o.value }, [
              N(Fe, {
                name: "badge-check",
                size: 16
              }),
              Z(h(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, kx),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[10] || (v[10] = (p) => {
                l.value = null, a.value = "";
              })
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : M("", !0),
          !t.value.roles.length && !n.value ? (f(), y("p", wx, h(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : M("", !0),
          t.value.roles.length ? (f(), y("h3", Cx, h(e.t("نقش‌ها", "Roles")), 1)) : M("", !0),
          (f(!0), y(J, null, me(t.value.roles, (p) => (f(), y("div", {
            key: p.id,
            class: "op-actions"
          }, [
            g("strong", null, h(p.name), 1),
            g("button", {
              class: "link",
              onClick: (b) => {
                n.value = { ...p, scopes: [...p.scopes] }, l.value = null, a.value = "";
              }
            }, [
              N(Fe, {
                name: "pencil",
                size: 16
              }),
              Z(h(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, Sx),
            g("button", {
              class: "link",
              disabled: o.value || t.value.members.some((b) => b.roleId === p.id),
              onClick: (b) => d(p)
            }, [
              N(Fe, {
                name: "trash",
                size: 16
              }),
              Z(h(e.t("حذف نقش", "Remove role")), 1)
            ], 8, xx)
          ]))), 128)),
          t.value.members.length ? (f(), y("h3", $x, h(e.t("همکاران", "Staff")), 1)) : M("", !0),
          (f(!0), y(J, null, me(t.value.members, (p) => {
            var b;
            return f(), y("div", Ex, [
              g("bdi", null, h(p.email), 1),
              Z(h((b = t.value.roles.find((w) => w.id === p.roleId)) == null ? void 0 : b.name) + " · " + h(p.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              g("button", {
                class: "link",
                onClick: (w) => u(p)
              }, [
                N(Fe, {
                  name: "pencil",
                  size: 16
                }),
                Z(h(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Ox)
            ]);
          }), 256)),
          (m = t.value.events) != null && m.length ? (f(), y("details", Ix, [
            g("summary", null, h(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (f(!0), y(J, null, me(t.value.events, (p) => {
              var b;
              return f(), y("div", Ax, [
                g("time", null, h(new Date(p.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                g("bdi", null, h(p.actor === "owner" ? e.t("مالک", "Owner") : ((b = t.value.members.find((w) => w.id === p.actor)) == null ? void 0 : b.email) || p.actor), 1),
                g("bdi", null, h(p.operation), 1),
                g("strong", null, h(p.status), 1)
              ]);
            }), 256))
          ])) : M("", !0)
        ])) : M("", !0)
      ], 64);
    };
  }
}, Tx = ["id"], Vx = { key: 0 }, Rx = {
  key: 1,
  class: "session-bar"
}, qx = { class: "list-tools" }, Mx = {
  key: 0,
  class: "resource-bar"
}, Dx = ["disabled", "aria-label"], Nx = { value: "" }, Lx = { value: "wallet" }, Fx = { value: "checkout" }, Bx = {
  key: 1,
  class: "resource-bar"
}, Ux = ["value", "disabled", "aria-label"], jx = ["value"], zx = { class: "op-actions" }, Hx = ["aria-expanded"], Wx = ["disabled"], Kx = { class: "op-actions" }, _x = ["data-method"], Gx = { class: "action-heading" }, Jx = { key: 0 }, Yx = ["value", "disabled"], Xx = ["value"], Zx = ["disabled"], Qx = {
  key: 0,
  class: "wide"
}, e$ = {
  key: 1,
  class: "wide",
  role: "status"
}, t$ = { key: 0 }, n$ = { key: 0 }, l$ = { key: 0 }, a$ = {
  key: 4,
  class: "dt server-footer"
}, i$ = { class: "dt-foot" }, o$ = {
  key: 0,
  class: "page-size"
}, s$ = ["disabled"], r$ = ["value"], u$ = { "aria-live": "polite" }, d$ = {
  key: 3,
  class: "op-actions"
}, c$ = ["onClick"], f$ = {
  key: 4,
  role: "status"
}, v$ = ["href"], m$ = {
  key: 10,
  role: "note"
}, p$ = {
  key: 11,
  class: "op-actions"
}, h$ = ["data-action", "disabled", "onClick"], zo = "/v1/api/Receipt/BasedOnInvoice", g$ = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var vt;
    const t = e, n = t.t, l = Pt(), a = Pt([]), i = A(""), o = A({}), s = A({}), u = Pt(), d = Pt(), r = A(!1), c = A(""), v = A(""), m = A(!1), p = A(), b = A(), w = A(), k = document.querySelector("#app").dataset.grants.split(" "), $ = k.includes("owner"), x = $ || k.includes(t.module + ".write"), S = F(() => a.value.find((W) => W.key === i.value)), L = new Set((vt = document.querySelector("#app").dataset.pages) == null ? void 0 : vt.split(/\s+/)), T = F(() => {
      var W;
      return ((W = S.value) == null ? void 0 : W.path) === "/v1/api/Order/WalletTopUps";
    }), D = F(() => {
      var W;
      return ((W = S.value) == null ? void 0 : W.key) === "post /v1/api/Invoice" && L.has("customers") && L.has("inventory");
    }), q = A(!1), V = A(!1), H = F(() => a.value.find((W) => W.path === t.home && W.method === "get") || a.value.find((W) => W.method === "get")), ne = F(() => a.value.filter((W) => W.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(W.path))), Q = F(() => a.value.filter((W) => W.method === "get" && (t.module === "referral" ? W.path.endsWith("/search") : W.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(W.resource)))), oe = F(() => Q.value.includes(S.value)), Y = A(), _ = F(() => {
      var W;
      return ((W = S.value) == null ? void 0 : W.path) === "/v1/api/Receipt" && S.value.method === "post";
    }), ie = F(() => {
      var W, te;
      return ((W = S.value) == null ? void 0 : W.path) === zo && ((te = Y.value) == null ? void 0 : te.id);
    }), U = F(() => {
      var W, te;
      return Number(((W = s.value) == null ? void 0 : W.discount) || 0) + (((te = s.value) == null ? void 0 : te.drafts) || []).reduce((he, X) => he + Number(X.amount || 0), 0);
    }), I = F(() => {
      var W;
      return (ie.value || _.value) && (!((W = s.value.drafts) != null && W.length) || s.value.drafts.some((te) => {
        var he, X;
        return !((he = te.number) != null && he.trim()) || !((X = te.bankAccountId) != null && X.trim()) || !te.date || !(te.amount > 0);
      }) || !s.value.date || ie.value && U.value !== Number(Y.value.netPrice) || _.value && !s.value.customerId && !s.value.phoneNumber);
    }), P = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function E(W) {
      var X, K;
      const te = (X = S.value) == null ? void 0 : X.path;
      if (!te || S.value.method !== "get") return;
      const he = ((K = P[te]) == null ? void 0 : K[W]) || (oe.value && te.endsWith("/Paged") ? te.replace("/Paged", W === "put" ? "/{id}" : "") : null);
      return a.value.find((z) => z.method === W && z.path === he);
    }
    const O = F(() => E("put")), le = F(() => E("post"));
    function je(W) {
      const te = Q.value.find((he) => he.key === W);
      !te || r.value || (q.value = !1, xe.value = void 0, fe(te), _e());
    }
    function Le(W, te) {
      Ye();
      const he = Object.values(W.schema.properties || {});
      V.value = W.method !== "get" && !W.binary && W.schema.type !== "array" && he.length + W.params.length <= 5 && !he.some((X) => X.$ref || ["object", "array"].includes(X.type)), fe(W, te);
    }
    const xe = A();
    function Ye() {
      var W;
      ee.value && ((W = S.value) == null ? void 0 : W.method) === "get" && (xe.value = { key: i.value, params: { ...o.value } });
    }
    async function Oe() {
      const W = He.value;
      try {
        const te = await lt("/v1/api/Customer/" + encodeURIComponent(W.id));
        if (He.value !== W) return;
        d.value ? d.value = te : u.value = te;
      } catch {
        c.value = n("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function Pe() {
      if (r.value) return;
      V.value = q.value = !1;
      const W = xe.value;
      xe.value = void 0, W ? (fe(a.value.find((te) => te.key === W.key)), o.value = W.params, _e()) : H.value && (fe(H.value), _e());
    }
    const ge = F(() => {
      var K, z;
      const W = He.value;
      if (!W) return [];
      const te = W.orderId || (t.module === "order" ? W.id : null), he = W.invoiceId || (t.module === "invoice" ? W.id : null), X = W.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          te,
          n("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          X,
          n("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          he,
          n("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          te,
          n("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((z = (K = S.value) == null ? void 0 : K.resource) != null && z.endsWith("Customer")) ? W.id : null,
          n("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Ie, , , Be]) => Be && Ie !== t.anchor && document.getElementById(Ie));
    });
    let ue;
    function ve([W, te, he, X]) {
      const K = document.getElementById(W);
      K && (location.hash && (location.hash = W), K.dispatchEvent(
        new CustomEvent("record", { detail: { path: te, key: he, value: X } })
      ), K.scrollIntoView({ block: "start" }));
    }
    function R() {
      if (!ue || r.value) return;
      const { path: W, key: te, value: he } = ue;
      ue = null;
      const X = a.value.find((K) => K.method === "get" && K.path === W);
      X && (fe(X), o.value[te] = he, _e());
    }
    function B(W) {
      r.value || (ue = W.detail, w.value.open ? R() : w.value.open = !0);
    }
    Qe(() => w.value.addEventListener("record", B)), It(() => {
      ue = null;
    });
    const ee = F(() => {
      const W = u.value;
      return Array.isArray(W) ? W : Array.isArray(W == null ? void 0 : W.items) && !W.id && !W.ticket ? W.items : Array.isArray(W == null ? void 0 : W.keys) ? W.keys : null;
    }), ce = A({}), se = F(
      () => {
        var W;
        return ((W = ee.value) == null ? void 0 : W.map((te, he) => ({
          ...te,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((X) => {
            var K, z;
            return ((K = te[X]) == null ? void 0 : K.title) || ((z = te[X]) == null ? void 0 : z.name);
          }).map((X) => [X, te[X].title || te[X].name])),
          ...t.module === "referral" && te.typeId ? { referralType: ce.value[te.typeId] || "—" } : {},
          _idx: he
        }))) || [];
      }
    ), re = F(() => {
      const W = Array.from(new Set(se.value.flatMap((he) => Object.keys(he)))).filter(
        (he) => he !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(he) || he === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(he)) && se.value.some((X) => X[he] != null && typeof X[he] != "object")
      ), te = [
        "serialNumber",
        "customerName",
        "displayName",
        "referralType",
        "item",
        "unit",
        "saleType",
        "currency",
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
      return [...new Set(te.concat(W))].filter((he) => W.includes(he)).map((he) => {
        var X;
        return {
          key: he,
          label: Jt(he, n),
          width: 150,
          type: typeof ((X = se.value.find((K) => K[he] != null)) == null ? void 0 : X[he]) == "number" ? "number" : "text",
          format: (K) => K == null || K === "" ? "—" : t.module === "licensing" && he === "status" ? n({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[K] || K, K) : t.module === "payment" && he === "provider" ? { 1: n("سپ", "SEP"), 2: n("ایران تراکنش", "Iran Tarakonesh") }[K] || K : t.module === "payment" && he === "status" ? [null, n("ایجادشده", "Created"), n("در انتظار", "Pending"), n("موفق", "Succeeded"), n("ناموفق", "Failed"), n("لغوشده", "Cancelled"), n("منقضی", "Expired")][K] || K : he === "customerType" && [1, 2].includes(Number(K)) ? Number(K) === 1 ? n("حقیقی", "Individual") : n("حقوقی", "Company") : typeof K == "boolean" ? K ? n("بله", "Yes") : n("خیر", "No") : /At(Utc)?$/.test(he) && typeof K == "string" && Number.isFinite(Date.parse(K)) ? new Date(K).toLocaleString(n("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && he === "status" && ["settled", "accrued", "cancelled"].includes(K) ? n({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[K], K) : t.module === "referral" && he === "status" && [1, 2].includes(K) ? K === 1 ? n("فعال", "Active") : n("معلق", "Suspended") : K
        };
      });
    }), ke = F(() => {
      var W, te, he;
      return ((he = (te = (W = l.value) == null ? void 0 : W.servers) == null ? void 0 : te[0]) == null ? void 0 : he.url) || "";
    }), be = F(
      () => a.value.filter(
        (W) => {
          var te, he, X, K, z, Ie, Be, Ke, dt, Et;
          return W.path === zo && ((te = S.value) == null ? void 0 : te.resource) === "Invoice" && S.value.method === "get" && ((he = He.value) == null ? void 0 : he.id) && !He.value.isPaid && He.value.netPrice > 0 || W.resource === ((X = S.value) == null ? void 0 : X.resource) && W !== S.value && (W.path.includes("{") || W.params.some((Ve) => Ve.name === "id") || ((K = W.schema.properties) == null ? void 0 : K.id) || ((z = W.schema.properties) == null ? void 0 : z.paymentId)) && !(t.module === "order" && W.path.endsWith((Ie = He.value) != null && Ie.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Be = He.value) == null ? void 0 : Be.status) === "Revoked" && W.method !== "get") && !(t.module === "licensing" && (W.path.endsWith("/resume") && ((Ke = He.value) == null ? void 0 : Ke.status) !== "Suspended" || W.path.endsWith("/suspend") && ((dt = He.value) == null ? void 0 : dt.status) !== "Active")) && !(W.path.startsWith("/attributions/") && ((Et = He.value) == null ? void 0 : Et.status) !== "accrued") && !W.path.endsWith("/upload") && !W.path.endsWith("/download");
        }
      )
    ), ye = A(!1), de = A({}), Te = F(() => {
      var W;
      return ((W = S.value) == null ? void 0 : W.method) === "get" ? S.value.params.filter((te) => te.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(te.name)) : [];
    }), Se = F(() => Te.value.filter((W) => o.value[W.name] != null && o.value[W.name] !== ""));
    function Me(W = !1) {
      const te = { ...o.value };
      for (const { name: he } of Te.value) te[he] = W ? void 0 : de.value[he];
      ae.value && (te.pageNumber = 1), o.value = te, ye.value = !1, _e();
    }
    const Ae = F(() => Number(o.value.pageNumber) || 1), ae = F(
      () => {
        var W;
        return (W = S.value) == null ? void 0 : W.params.some((te) => te.name === "pageNumber");
      }
    ), pe = F(
      () => {
        var W, te, he;
        return ((W = u.value) == null ? void 0 : W.hasNext) ?? (((te = u.value) == null ? void 0 : te.totalCount) != null ? Ae.value * (u.value.pageSize || o.value.pageSize || 20) < u.value.totalCount : ((he = ee.value) == null ? void 0 : he.length) >= (o.value.pageSize || 20));
      }
    );
    function fe(W, te) {
      var he, X, K, z, Ie;
      if (W) {
        Y.value = te, i.value = W.key, o.value = t.module === "payment" && W === H.value ? { purpose: "" } : {}, s.value = W.schema.type === "array" ? [] : {}, u.value = d.value = b.value = p.value = void 0, c.value = v.value = "";
        for (const Be of W.params) {
          const Ke = (te == null ? void 0 : te[Be.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Be.name];
          Ke != null && (o.value[Be.name] = Ke);
        }
        if (_.value) {
          const Be = /* @__PURE__ */ new Date(), Ke = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          s.value = { date: Ke, idempotencyKey: crypto.randomUUID(), drafts: [{ date: Ke }] };
        }
        if ((he = W.schema.properties) != null && he.tenantId && (s.value.tenantId = "local"), te) {
          if (W.method === "put" && !W.path.endsWith("/Status") || W.path === "/licenses/amend")
            for (const Be in W.schema.properties)
              te[Be] != null && (s.value[Be] = JSON.parse(JSON.stringify(te[Be])));
          if (W.method === "put") for (const Be of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (X = W.schema.properties) != null && X[Be + "Id"] && ((K = te[Be]) != null && K.id) && (s.value[Be + "Id"] = te[Be].id);
          if ((z = W.schema.properties) != null && z.id && (s.value.id = te.id), W.path === zo) {
            const Be = /* @__PURE__ */ new Date(), Ke = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            s.value = { invoiceId: te.id, date: Ke, discount: 0, drafts: [{ date: Ke, amount: te.netPrice }] };
          }
          (Ie = W.schema.properties) != null && Ie.paymentId && (s.value.paymentId = te.id), W.path === "/tickets/reply" && (b.value = te.id), W.method === "get" && W.params.every((Be) => !Be.required || o.value[Be.name]) && _e(), w.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Re(W) {
      if (m.value = W.target.open, !m.value) {
        xe.value = void 0, V.value = q.value = !1, d.value = u.value = void 0, p.value = null, o.value = {}, s.value = {};
        return;
      }
      if (r.value) return;
      if (!l.value)
        try {
          l.value = await lt("/admin/docs/" + t.module + "/openapi.json"), a.value = t0(l.value, t.module, n, x, $, t.anchor);
        } catch {
          c.value = n(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (ue) {
        R();
        return;
      }
      const te = a.value.find((he) => he.path === t.home && he.method === "get") || a.value.find((he) => he.method === "get");
      fe(te), te && await _e();
    }
    function De(W) {
      let te = W.path;
      const he = new URLSearchParams();
      for (const X of W.params) {
        const K = o.value[X.name];
        if (X.in === "path") {
          if (!K || [".", ".."].includes(K) || /[/?#\\]/.test(K))
            throw Error(n("شناسه را بررسی کنید.", "Check the identifier."));
          te = te.replace("{" + X.name + "}", encodeURIComponent(K));
        } else K != null && K !== "" && he.set(X.name, K);
      }
      return W.path === "/tickets/search" && he.set("preview", "1"), ke.value + te + (he.size ? "?" + he : "");
    }
    async function _e() {
      var te, he, X, K, z;
      if (r.value) return;
      const W = S.value;
      if (!I.value) {
        if (W.binary && !p.value) {
          c.value = n("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(W.method !== "get" && !await bn(
          [
            W.title,
            T.value ? s.value.phoneNumber : ((te = Y.value) == null ? void 0 : te.serialNumber) || ((he = Y.value) == null ? void 0 : he.number) || ((X = Y.value) == null ? void 0 : X.code) || o.value.id || s.value.id || s.value.paymentId || s.value.code,
            W.path === "/licenses/renew" && !s.value.expiresAtUtc ? n("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            W.path.startsWith("/attributions/") && Y.value ? n("کمیسیون", "Commission") + " " + Number(Y.value.commission).toLocaleString(n("fa", "en")) + " " + (s.value.settlementRef || "") : "",
            _.value ? U.value.toLocaleString(n("fa", "en")) : "",
            ie.value ? n("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            s.value.broadcast ? n("ارسال به همه", "Broadcast to everyone") : "",
            n("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          W.method === "delete"
        ))) {
          r.value = !0, c.value = v.value = "", u.value = d.value = void 0;
          try {
            let Ie = Di(s.value);
            W.binary && (Ie = p.value), W.path === "/tickets/reply" && ((K = p.value) != null && K.length) && (Ie.attachments = await Bw(ke.value, Ie.id, p.value));
            const Be = await lt(
              De(W),
              W.method,
              W.method === "get" ? void 0 : Ie
            );
            if (!m.value) return;
            if (u.value = Be, t.module === "referral" && W.path === "/referrers/search" && lt(ke.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((Ke) => {
              ce.value = Object.fromEntries(((Ke == null ? void 0 : Ke.items) || []).map((dt) => [dt.id, dt.name]));
            }).catch(() => {
            }), W.method !== "get")
              if (V.value = !1, v.value = n("عملیات انجام شد.", "Saved."), xe.value && a.value.some((Ke) => Ke.key === xe.value.key && (Q.value.includes(Ke) || P[Ke.path]) && Ke.resource === W.resource) && ["put", "post"].includes(W.method)) {
                const Ke = xe.value;
                xe.value = void 0, q.value = !1, fe(a.value.find((dt) => dt.key === Ke.key)), o.value = Ke.params, u.value = await lt(De(S.value)), v.value = n("تغییر ثبت شد.", "Saved.");
              } else if (_.value) {
                fe(H.value);
                try {
                  u.value = await lt(De(H.value)), v.value = n("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  c.value = n("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ie.value) {
                const Ke = Y.value.id, dt = a.value.find((Et) => Et.method === "get" && Et.path === "/v1/api/Invoice/{id}");
                if (dt) {
                  fe(dt), o.value.id = Ke;
                  try {
                    u.value = await lt(De(dt)), v.value = n("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    c.value = n("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((z = Y.value) != null && z.id && (t.module === "order" && W.path.startsWith("/v1/api/Order/{id}") && W.method !== "delete" || t.module === "licensing" && W.path.startsWith("/licenses/"))) {
                const Ke = Y.value.id, dt = a.value.find((Et) => Et.method === "get" && Et.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (dt) {
                  fe(dt), o.value.id = Ke;
                  try {
                    u.value = await lt(De(dt)), v.value = n("تغییر ثبت شد.", "Saved.");
                  } catch {
                    c.value = n("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(W.path) || T.value) && (Be != null && Be.id)) {
                const Ke = a.value.find((dt) => dt.method === "get" && dt.path === (T.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (Ke) {
                  fe(Ke), o.value.id = Be.id;
                  try {
                    u.value = await lt(De(Ke));
                  } catch {
                    c.value = n("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else W.path === "/tickets/reply" ? (fe(a.value.find((Ke) => Ke.path === "/tickets/find")), o.value.id = Ie.id, u.value = await lt(De(S.value))) : Be || (fe(
                a.value.find((Ke) => Ke.path === t.home && Ke.method === "get") || a.value.find((Ke) => Ke.method === "get")
              ), u.value = await lt(De(S.value)), v.value = n("تغییر ثبت شد.", "Saved."));
          } catch (Ie) {
            c.value = {
              401: n("دوباره وارد شوید.", "Please sign in again."),
              403: n("اجازه این عملیات را ندارید.", "Access denied."),
              404: n("موردی پیدا نشد.", "Not found."),
              409: n("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[Ie.status] || Ie.message || n("درخواست انجام نشد.", "Request failed.");
          } finally {
            r.value = !1;
          }
        }
      }
    }
    function Xe(W) {
      o.value.pageNumber = Ae.value + W, _e();
    }
    function ft(W) {
      Ye(), d.value = ee.value[W._idx];
      const te = be.value.find(
        (he) => he.method === "get" && (he.path.endsWith("/{id}") || he.path.endsWith("/find"))
      );
      te && d.value.id && fe(te, d.value);
    }
    const $t = F(() => S.value && (S.value !== H.value && !oe.value || !!d.value)), He = F(
      () => {
        var W, te, he;
        return d.value || ((W = u.value) == null ? void 0 : W.ticket) || ((te = u.value) != null && te.id || (he = u.value) != null && he.code ? u.value : null);
      }
    );
    return (W, te) => {
      var he, X, K, z, Ie, Be, Ke, dt, Et;
      return f(), y("details", {
        ref_key: "root",
        ref: w,
        class: "op",
        id: e.anchor,
        onToggle: Ue(Re, ["self"])
      }, [
        g("summary", null, [
          Z(h(e.title) + " ", 1),
          C(x) ? M("", !0) : (f(), y("small", Vx, h(C(n)("فقط خواندن", "Read only")), 1)),
          $t.value ? (f(), G(st, {
            key: 1,
            class: "return-list",
            "icon-label": C(n)("بازگشت به فهرست", "Back to list"),
            disabled: r.value,
            onClick: Ue(Pe, ["stop", "prevent"])
          }, {
            default: j(() => [
              N(Fe, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : M("", !0)
        ]),
        m.value ? (f(), y(J, { key: 0 }, [
          e.module === "identity" ? (f(), G(Px, {
            key: 0,
            t: C(n)
          }, null, 8, ["t"])) : M("", !0),
          N(Yl, {
            message: c.value,
            tone: "danger",
            onDismiss: te[0] || (te[0] = (Ve) => c.value = "")
          }, null, 8, ["message"]),
          N(Yl, {
            message: v.value,
            tone: "success",
            duration: 5e3,
            onDismiss: te[1] || (te[1] = (Ve) => v.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && S.value === H.value && !q.value ? (f(), y("div", Rx, [
            g("span", null, h(C(n)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + h(((he = u.value) == null ? void 0 : he.activeSessions) ?? "–"), 1),
            C(x) && ((X = u.value) == null ? void 0 : X.activeSessions) > 1 ? (f(), y("button", {
              key: 0,
              onClick: te[2] || (te[2] = (Ve) => Le(a.value.find((Je) => Je.path === "/admin/api/sessions/others")))
            }, [
              N(Fe, { name: "log-out" }),
              Z(h(C(n)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : M("", !0)
          ])) : M("", !0),
          S.value ? (f(), y(J, { key: 2 }, [
            g("div", qx, [
              e.module === "payment" && S.value === H.value && !d.value ? (f(), y("div", Mx, [
                N(ut, null, {
                  default: j(() => [
                    Ee(g("select", {
                      "onUpdate:modelValue": te[3] || (te[3] = (Ve) => o.value.purpose = Ve),
                      disabled: r.value,
                      "aria-label": C(n)("نوع پرداخت", "Payment purpose"),
                      onChange: te[4] || (te[4] = (Ve) => Xe(1 - Ae.value))
                    }, [
                      g("option", Nx, h(C(n)("همهٔ پرداخت‌ها", "All payments")), 1),
                      g("option", Lx, h(C(n)("شارژ کیف پول", "Wallet top-ups")), 1),
                      g("option", Fx, h(C(n)("خرید", "Checkout")), 1)
                    ], 40, Dx), [
                      [ht, o.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : M("", !0),
              oe.value && !d.value ? (f(), y("div", Bx, [
                N(ut, null, {
                  default: j(() => [
                    g("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: r.value,
                      "aria-label": C(n)("نوع فهرست", "List type"),
                      onChange: te[5] || (te[5] = (Ve) => je(Ve.target.value))
                    }, [
                      (f(!0), y(J, null, me(Q.value, (Ve) => (f(), y("option", {
                        key: Ve.key,
                        value: Ve.key
                      }, h(Ve.title), 9, jx))), 128))
                    ], 40, Ux)
                  ]),
                  _: 1
                }),
                le.value && !ne.value.includes(le.value) ? (f(), G(st, {
                  key: 0,
                  class: "add-action",
                  disabled: r.value,
                  onClick: te[6] || (te[6] = (Ve) => Le(le.value))
                }, {
                  default: j(() => [
                    N(Fe, { name: "plus" }),
                    Z(h(le.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : M("", !0)
              ])) : M("", !0),
              g("div", zx, [
                $t.value ? M("", !0) : (f(), y(J, { key: 0 }, [
                  (f(!0), y(J, null, me(oe.value && S.value !== H.value ? ne.value.filter((Ve) => Ve === le.value) : ne.value, (Ve) => (f(), G(st, {
                    class: "add-action",
                    key: Ve.key,
                    disabled: r.value,
                    onClick: (Je) => Le(Ve)
                  }, {
                    default: j(() => [
                      N(Fe, {
                        name: "plus",
                        size: 16
                      }),
                      Z(h(Ve.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  g("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": q.value,
                    onClick: te[7] || (te[7] = (Ve) => q.value = !q.value)
                  }, h(C(n)("عملیات پیشرفته", "Advanced actions")), 9, Hx)
                ], 64))
              ]),
              !$t.value && !q.value && Te.value.length ? (f(), y("button", {
                key: 2,
                class: "server-filter",
                disabled: r.value,
                onClick: te[8] || (te[8] = (Ve) => {
                  de.value = { ...o.value }, ye.value = !0;
                })
              }, [
                N(Fe, { name: "funnel" }),
                Z(h(C(n)("فیلتر", "Filter")) + " " + h(Se.value.length || ""), 1)
              ], 8, Wx)) : M("", !0)
            ]),
            ye.value ? (f(), G(vn, {
              key: 0,
              modelValue: ye.value,
              "onUpdate:modelValue": te[11] || (te[11] = (Ve) => ye.value = Ve),
              drawer: "",
              title: C(n)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: j(() => [
                g("form", {
                  class: "server-query",
                  onSubmit: te[10] || (te[10] = Ue((Ve) => Me(), ["prevent"]))
                }, [
                  (f(!0), y(J, null, me(Te.value, (Ve) => (f(), G(ti, {
                    key: Ve.name,
                    schema: Ve.schema,
                    doc: l.value,
                    field: Ve.name,
                    modelValue: de.value[Ve.name],
                    "onUpdate:modelValue": (Je) => de.value[Ve.name] = Je,
                    path: S.value.path,
                    t: C(n)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  g("div", Kx, [
                    N(st, { type: "submit" }, {
                      default: j(() => [
                        Z(h(C(n)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    g("button", {
                      type: "button",
                      class: "link",
                      onClick: te[9] || (te[9] = (Ve) => Me(!0))
                    }, h(C(n)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : M("", !0),
            (f(), G(Da(V.value ? vn : "div"), ze(V.value ? { modelValue: !0, title: S.value.title } : {}, {
              "onUpdate:modelValue": te[17] || (te[17] = (Ve) => {
                Ve || Pe();
              })
            }), {
              default: j(() => {
                var Ve;
                return [
                  V.value && c.value ? (f(), G(C(El), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: j(() => [
                      Z(h(c.value), 1)
                    ]),
                    _: 1
                  })) : M("", !0),
                  Ee(g("form", {
                    class: "action-form",
                    "data-method": S.value.method,
                    onSubmit: Ue(_e, ["prevent"])
                  }, [
                    g("div", Gx, [
                      g("strong", null, [
                        Z(h(S.value.title) + " ", 1),
                        Y.value ? (f(), y("bdi", Jx, h(Y.value.serialNumber || Y.value.number || Y.value.code || Y.value.title || Y.value.name), 1)) : M("", !0)
                      ]),
                      g("span", null, h(S.value.method === "get" ? C(n)("مشاهده", "Read") : S.value.method === "delete" ? C(n)("حذف", "Delete") : S.value.method === "post" ? C(n)("ثبت یا اجرا", "Submit") : C(n)("ویرایش", "Edit")), 1)
                    ]),
                    Ee(g("label", null, [
                      Z(h(C(n)("عملیات", "Action")), 1),
                      N(ut, null, {
                        default: j(() => [
                          g("select", {
                            value: i.value,
                            disabled: r.value,
                            onChange: te[12] || (te[12] = (Je) => fe(a.value.find((Rt) => Rt.key === Je.target.value)))
                          }, [
                            (f(!0), y(J, null, me(a.value, (Je) => (f(), y("option", {
                              key: Je.key,
                              value: Je.key
                            }, h(Je.title), 9, Xx))), 128))
                          ], 40, Yx)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [Dt, q.value || !V.value && !ee.value && S.value === H.value]
                    ]),
                    (f(), y("fieldset", {
                      key: i.value,
                      disabled: r.value,
                      class: "op-fields"
                    }, [
                      (f(!0), y(J, null, me(S.value.params.filter((Je) => !(Y.value && Je.in === "path") && (!ae.value || !["pageNumber", "pageSize"].includes(Je.name))), (Je) => (f(), G(ti, {
                        key: Je.name,
                        schema: Je.schema,
                        doc: l.value,
                        field: Je.name,
                        modelValue: o.value[Je.name],
                        "onUpdate:modelValue": (Rt) => o.value[Je.name] = Rt,
                        required: Je.required,
                        path: S.value.path,
                        t: C(n)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      _.value ? (f(), y("p", Qx, h(C(n)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + h(U.value.toLocaleString(C(n)("fa", "en"))), 1)) : M("", !0),
                      ie.value ? (f(), y("p", e$, [
                        Z(h(C(n)("مبلغ فاکتور", "Invoice total")) + " " + h(Number(Y.value.netPrice).toLocaleString(C(n)("fa", "en"))) + " · " + h(C(n)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + h(U.value.toLocaleString(C(n)("fa", "en"))) + " ", 1),
                        I.value ? (f(), y("span", t$, h(C(n)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : M("", !0)
                      ])) : M("", !0),
                      T.value ? (f(), G(tC, {
                        key: 2,
                        modelValue: s.value,
                        "onUpdate:modelValue": te[13] || (te[13] = (Je) => s.value = Je),
                        t: C(n)
                      }, null, 8, ["modelValue", "t"])) : M("", !0),
                      D.value ? (f(), G(hC, {
                        key: 3,
                        modelValue: s.value,
                        "onUpdate:modelValue": te[14] || (te[14] = (Je) => s.value = Je),
                        t: C(n)
                      }, null, 8, ["modelValue", "t"])) : M("", !0),
                      (f(!0), y(J, null, me(D.value || T.value ? {} : ie.value ? Object.fromEntries(Object.entries(S.value.schema.properties).filter(([Je]) => ["drafts", "date", "description", "discount"].includes(Je))) : S.value.schema.properties, (Je, Rt) => {
                        var mr;
                        return Ee((f(), G(ti, {
                          key: "b" + Rt,
                          schema: Je,
                          doc: l.value,
                          field: Rt,
                          customer: S.value.schema.properties.customerId ? s.value.customerId || "" : void 0,
                          modelValue: s.value[Rt],
                          "onUpdate:modelValue": (Mf) => s.value[Rt] = Mf,
                          required: (mr = S.value.schema.required) == null ? void 0 : mr.includes(Rt),
                          path: S.value.path,
                          t: C(n)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [Dt, !(_.value && ["idempotencyKey", "invoiceId"].includes(Rt)) && !(Y.value && Rt === "id" && ["licensing", "referral"].includes(e.module)) && !(xe.value && S.value.method === "put" && (e.module === "referral" && Rt === "id" || e.module === "discount" && Rt === "code")) && (S.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(Rt))]
                        ]);
                      }), 128)),
                      S.value.schema.type === "array" ? (f(), G(ti, {
                        key: 4,
                        schema: S.value.schema,
                        doc: l.value,
                        field: "items",
                        modelValue: s.value,
                        "onUpdate:modelValue": te[15] || (te[15] = (Je) => s.value = Je),
                        path: S.value.path,
                        t: C(n)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : M("", !0),
                      S.value.binary || S.value.path === "/tickets/reply" ? (f(), G(ur, {
                        key: 5,
                        modelValue: p.value,
                        "onUpdate:modelValue": te[16] || (te[16] = (Je) => p.value = Je),
                        max: S.value.path === "/tickets/reply" ? 5 : 1,
                        limit: S.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: C(n)("پیوست خصوصی", "Private attachment"),
                        disabled: r.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : M("", !0)
                    ], 8, Zx)),
                    S.value.method !== "get" ? (f(), y("small", n$, h(C(n)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : M("", !0),
                    N(st, {
                      disabled: I.value || (T.value ? !s.value.userId : D.value && (!((Ve = s.value.items) != null && Ve.length) || s.value.items.some((Je) => Je.netPrice < 0 || !Je.itemId) || !Number.isSafeInteger(Math.trunc(s.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: S.value.method === "delete" ? "danger" : "primary",
                      busy: r.value
                    }, {
                      default: j(() => [
                        Z(h(r.value ? C(n)("در حال اجرا…", "Working…") : S.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, _x), [
                    [Dt, q.value || e.module !== "identity" && (S.value.method !== "get" || !He.value) && (S.value !== H.value && !oe.value || !ee.value && !r.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && S.value === H.value && ee.value && !q.value ? (f(), G(VS, {
              key: 1,
              initial: u.value,
              base: ke.value,
              t: C(n),
              write: C(x)
            }, null, 8, ["initial", "base", "t", "write"])) : ee.value && !d.value ? (f(), y(J, { key: 2 }, [
              ae.value && ee.value.length ? (f(), y("small", l$, h(C(n)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : M("", !0),
              re.value.length ? (f(), G(Ol, {
                key: i.value + Ae.value,
                title: e.title,
                columns: re.value,
                rows: se.value,
                "row-key": "_idx",
                onOpen: ft,
                views: ["table", "cards"],
                features: { actions: !0, filters: !ae.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !ae.value, size: !ae.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: C(n)("fa", "en")
              }, {
                actions: j(({ row: Ve }) => [
                  O.value ? (f(), G(Ht, {
                    key: 0,
                    icon: "pencil",
                    label: C(n)("ویرایش", "Edit"),
                    disabled: r.value,
                    onClick: (Je) => Le(O.value, ee.value[Ve._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : M("", !0),
                  N(Ht, {
                    icon: "eye",
                    label: C(n)("جزئیات", "Details"),
                    disabled: r.value,
                    onClick: (Je) => ft(Ve)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : ee.value.length ? (f(), G(ws, {
                key: 2,
                value: ee.value,
                t: C(n)
              }, null, 8, ["value", "t"])) : (f(), G(C(Sf), {
                key: 3,
                title: C(n)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              ae.value ? (f(), y("div", a$, [
                g("div", i$, [
                  S.value.params.some((Ve) => Ve.name === "pageSize") ? (f(), y("label", o$, [
                    Z(h(C(n)("ردیف", "Rows")) + " ", 1),
                    N(ut, null, {
                      default: j(() => [
                        Ee(g("select", {
                          "onUpdate:modelValue": te[18] || (te[18] = (Ve) => o.value.pageSize = Ve),
                          disabled: r.value,
                          onChange: te[19] || (te[19] = (Ve) => Xe(1 - Ae.value))
                        }, [
                          (f(), y(J, null, me([10, 20, 50, 100], (Ve) => g("option", {
                            key: Ve,
                            value: Ve
                          }, h(Ve.toLocaleString(C(n)("fa", "en"))), 9, r$)), 64))
                        ], 40, s$), [
                          [
                            ht,
                            o.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : M("", !0),
                  g("span", u$, h(C(n)("صفحهٔ ", "Page ")) + h(Ae.value.toLocaleString(C(n)("fa", "en"))), 1),
                  Ae.value > 1 || pe.value ? (f(), G(C(ho), {
                    key: 1,
                    "model-value": Ae.value,
                    locale: C(n)("fa", "en"),
                    total: Math.max(Ae.value + +!!pe.value, Math.ceil((((K = u.value) == null ? void 0 : K.totalCount) || 0) / (o.value.pageSize || 20))),
                    "onUpdate:modelValue": te[20] || (te[20] = (Ve) => !r.value && Xe(Ve - Ae.value))
                  }, null, 8, ["model-value", "locale", "total"])) : M("", !0)
                ])
              ])) : M("", !0)
            ], 64)) : M("", !0),
            ge.value.length ? (f(), y("div", d$, [
              (f(!0), y(J, null, me(ge.value, (Ve) => (f(), y("button", {
                class: "link",
                onClick: (Je) => ve(Ve)
              }, h(Ve[4]), 9, c$))), 256))
            ])) : M("", !0),
            (z = u.value) != null && z.token || (Ie = u.value) != null && Ie.activationKey ? (f(), y("p", f$, h(C(n)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : M("", !0),
            e.module === "customer" && ((Be = He.value) != null && Be.id) && ((Ke = S.value.resource) != null && Ke.endsWith("Customer")) && S.value.method === "get" ? (f(), G(US, {
              key: He.value.id,
              customer: He.value,
              write: C(x),
              t: C(n),
              onReload: Oe
            }, null, 8, ["customer", "write", "t"])) : M("", !0),
            He.value && S.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(He.value.items) || e.module === "payment" && He.value.amount != null) ? (f(), G(MC, {
              key: 6,
              record: He.value,
              module: e.module,
              t: C(n)
            }, null, 8, ["record", "module", "t"])) : He.value && ["customer", "referral", "discount"].includes(e.module) ? (f(), G(zC, {
              key: 7,
              record: He.value,
              types: ce.value,
              module: e.module,
              t: C(n)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || q.value) && (d.value != null || !ee.value && u.value != null) ? (f(), G(ws, {
              key: 8,
              value: d.value ?? u.value,
              t: C(n)
            }, null, 8, ["value", "t"])) : M("", !0),
            (dt = u.value) != null && dt.ticket ? (f(!0), y(J, { key: 9 }, me(u.value.messages, (Ve) => (f(), y(J, null, [
              (f(!0), y(J, null, me(C(Of)(Ve), (Je, Rt) => (f(), y("a", {
                key: Je,
                href: ke.value + "/tickets/download?id=" + encodeURIComponent(u.value.ticket.id) + "&file=" + encodeURIComponent(Je.slice(6)),
                download: ""
              }, h(C(n)("دریافت پیوست", "Download attachment")) + " · " + h(Ve.authorName) + " · " + h(Rt + 1), 9, v$))), 128))
            ], 64))), 256)) : M("", !0),
            e.module === "payment" && ((Et = He.value) == null ? void 0 : Et.status) === 3 && C(x) ? (f(), y("p", m$, h(C(n)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : M("", !0),
            He.value ? (f(), y("div", p$, [
              (f(!0), y(J, null, me(be.value, (Ve) => (f(), y("button", {
                "data-action": Ve.key,
                key: Ve.key,
                disabled: r.value,
                onClick: (Je) => Le(Ve, He.value)
              }, h(Ve.title), 9, h$))), 128))
            ])) : M("", !0)
          ], 64)) : M("", !0)
        ], 64)) : M("", !0)
      ], 40, Tx);
    };
  }
};
function Gt(e, t, n, l, a) {
  return (i) => () => we(g$, { module: e, anchor: t, title: i(n, l), home: a, t: i });
}
const y$ = Gt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), b$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: y$
}, Symbol.toStringTag, { value: "Module" })), k$ = ["id"], w$ = { class: "place-actions" }, C$ = { key: 1 }, S$ = { key: 1 }, dr = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], n = A([]), l = A([]), a = A(!1), i = A(""), o = A(""), s = A({}), u = A(!1), d = A(!1), r = F(() => n.value.map(Du)), c = F(() => t[e.depth]), v = F(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...c.value.code ? [{ key: c.value.code, label: c.value.caption, width: 140 }] : []]);
    async function m($, x = "GET", S) {
      const L = await fetch("/v1/api/" + $, { method: x, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: S && JSON.stringify(S) });
      if (!L.ok) throw Error(L.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return x === "GET" ? L.json() : null;
    }
    let p;
    async function b() {
      p == null || p.abort();
      const $ = p = new AbortController(), x = e.depth;
      a.value = !0, i.value = "";
      try {
        const [S, L] = await Promise.all([Cs(t[x].api, $.signal), x ? Cs(t[x - 1].api, $.signal) : []]);
        if ($.signal.aborted) return;
        l.value = S.map((T) => ({ ...T, parent: Du(T.province || T.country || {}).label })), n.value = L;
      } catch {
        $.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        $ === p && (a.value = !1);
      }
    }
    function w($ = {}, x = !1) {
      var S, L;
      i.value = o.value = "", s.value = { ...$, parentId: ((S = $.province) == null ? void 0 : S.id) || ((L = $.country) == null ? void 0 : L.id) }, d.value = x, u.value = !0;
    }
    async function k() {
      var q, V;
      if (a.value) return;
      const { id: $, name: x } = s.value;
      if (!(x != null && x.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: S, code: L } = c.value, T = n.value.find((H) => H.id === s.value.parentId);
      if (e.depth && !T && !d.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const D = { name: x.trim(), countryId: e.depth === 1 ? T == null ? void 0 : T.id : (q = T == null ? void 0 : T.country) == null ? void 0 : q.id, provinceId: e.depth === 2 ? T == null ? void 0 : T.id : void 0 };
      L && (D[L] = ((V = s.value[L]) == null ? void 0 : V.trim()) || null), a.value = !0;
      try {
        await m(S + ($ ? "/" + $ : ""), d.value ? "DELETE" : $ ? "PUT" : "POST", d.value ? void 0 : D), u.value = !1, o.value = d.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (H) {
        i.value = H.message;
        return;
      } finally {
        a.value = !1;
      }
      await b();
    }
    return ($, x) => (f(), y("details", {
      id: e.anchor,
      class: "places",
      onToggle: x[8] || (x[8] = Ue((S) => S.target.open && b(), ["self"]))
    }, [
      g("summary", null, h(c.value.title), 1),
      u.value ? M("", !0) : (f(), G(Yl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: x[0] || (x[0] = (S) => i.value = "")
      }, null, 8, ["message"])),
      N(Yl, {
        tone: "success",
        message: o.value,
        duration: 5e3,
        onDismiss: x[1] || (x[1] = (S) => o.value = "")
      }, null, 8, ["message"]),
      (f(), G(Ol, {
        "action-width": 170,
        key: e.depth,
        title: c.value.title,
        rows: l.value,
        columns: v.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": a.value
      }, {
        toolbar: j(() => [
          N(st, {
            class: "add-action",
            disabled: a.value,
            onClick: x[2] || (x[2] = (S) => w())
          }, {
            default: j(() => [
              Z(h(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: j(({ row: S }) => [
          g("div", w$, [
            N(Ht, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (L) => w(S)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(Ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (L) => w(S, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      N(vn, {
        modelValue: u.value,
        "onUpdate:modelValue": [
          x[6] || (x[6] = (S) => u.value = S),
          x[7] || (x[7] = (S) => i.value = "")
        ],
        title: c.value.title
      }, {
        default: j(() => [
          g("form", {
            onSubmit: Ue(k, ["prevent"])
          }, [
            i.value ? (f(), G(C(El), {
              key: 0,
              tone: "danger"
            }, {
              default: j(() => [
                Z(h(i.value), 1)
              ]),
              _: 1
            })) : M("", !0),
            d.value ? (f(), y("p", C$, h(s.value.name) + " · " + h(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (f(), y(J, { key: 2 }, [
              N(gt, {
                modelValue: s.value.name,
                "onUpdate:modelValue": x[3] || (x[3] = (S) => s.value.name = S),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (f(), G(Kn, {
                key: 0,
                modelValue: s.value.parentId,
                "onUpdate:modelValue": x[4] || (x[4] = (S) => s.value.parentId = S),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: r.value,
                disabled: !!s.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : M("", !0),
              e.depth && s.value.id ? (f(), y("small", S$, h(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : M("", !0),
              c.value.code ? (f(), G(gt, {
                key: 2,
                modelValue: s.value[c.value.code],
                "onUpdate:modelValue": x[5] || (x[5] = (S) => s.value[c.value.code] = S),
                name: c.value.code,
                label: c.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : M("", !0)
            ], 64)),
            N(st, {
              type: "submit",
              tone: d.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: j(() => [
                Z(h(d.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, k$));
  }
}, x$ = (e) => () => we(dr, { t: e, depth: 2, anchor: "cities" }), $$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: x$
}, Symbol.toStringTag, { value: "Module" })), E$ = Gt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), O$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: E$
}, Symbol.toStringTag, { value: "Module" })), I$ = { class: "library" }, A$ = ["data-bytes"], P$ = { dir: "ltr" }, T$ = ["max", "value", "aria-label"], V$ = {
  key: 0,
  class: "resume-media"
}, R$ = ["max", "value", "aria-label"], q$ = ["disabled"], M$ = ["disabled"], D$ = ["disabled"], N$ = {
  key: 2,
  class: "file-actions"
}, L$ = ["disabled"], F$ = ["disabled"], B$ = ["disabled"], U$ = ["disabled", "aria-pressed"], j$ = ["disabled"], z$ = { key: 0 }, H$ = { key: 1 }, W$ = { value: "" }, K$ = {
  key: 3,
  role: "alert"
}, _$ = ["disabled"], G$ = ["aria-label"], J$ = ["aria-pressed", "disabled", "onClick"], Y$ = { value: "" }, X$ = ["disabled"], Z$ = {
  key: 4,
  role: "alert"
}, Q$ = { role: "status" }, eE = { class: "media-cards" }, tE = ["aria-pressed", "onClick"], nE = { key: 0 }, lE = ["src", "alt"], aE = { key: 2 }, iE = { key: 5 }, oE = {
  key: 6,
  class: "pair"
}, sE = ["disabled"], rE = ["disabled"], uE = ["src", "alt"], dE = ["href"], cE = {
  key: 1,
  role: "alert"
}, fE = ["disabled"], vE = ["disabled"], Pf = /* @__PURE__ */ qe({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = A([]), a = A([]), i = A(0), o = A(0), s = A(0), u = A(0), d = A(""), r = A(""), c = A(!1), v = A(!1), m = A(""), p = A(""), b = A(!1), w = A(), k = A(), $ = A(""), x = A(!!e.picker), S = (ge) => "/media/library/" + ge;
    function L(ge) {
      return ge < 1024 ? ge.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        ge >= 1073741824 ? ge / 1073741824 : ge >= 1048576 ? ge / 1048576 : ge / 1024
      ) + (ge >= 1073741824 ? " GiB" : ge >= 1048576 ? " MiB" : " KiB");
    }
    async function T(ge, ue = "GET", ve) {
      const R = await fetch("/api/v1/media" + ge, {
        method: ue,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ve instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: ve,
        cache: "no-store"
      });
      if (!R.ok) throw R.status;
      if (R.status !== 204) return R.json();
    }
    async function D(ge) {
      if (!v.value) {
        v.value = !0, m.value = "", p.value = "";
        try {
          await ge();
        } catch (ue) {
          const ve = {
            409: e.t(
              "پوشه تکراری یا پر است، فایل در استفاده است یا نسخه تغییر کرده است.",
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
          m.value = ve[Number(ue)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          v.value = !1;
        }
      }
    }
    const q = A([]), V = A(!1), H = A(""), ne = A(""), Q = A(!1), oe = F(() => Array.from(new Set(a.value.flatMap((ge) => ge.split("/").map((ue, ve, R) => R.slice(0, ve + 1).join("/")))))), Y = F(() => oe.value.filter((ge) => ge.split("/").slice(0, -1).join("/") === r.value)), _ = F(() => r.value ? r.value.split("/").map((ge, ue, ve) => ve.slice(0, ue + 1).join("/")) : []);
    function ie(ge) {
      r.value = $.value = ge, d.value = "", c.value = !1, D(() => E());
    }
    function U(ge) {
      if (e.picker) return n("pick", ge.id);
      if (!V.value) return Oe(ge);
      q.value = q.value.includes(ge) ? q.value.filter((ue) => ue !== ge) : [...q.value, ge];
    }
    function I(ge) {
      m.value = "", H.value = ge, ne.value = ge === "rename" ? r.value : ge === "create" && r.value ? r.value + "/" : "", Q.value = !0;
    }
    function P() {
      D(async () => {
        const ge = H.value === "move";
        await T("?organize=1", "POST", JSON.stringify({
          action: H.value,
          source: ge || H.value === "create" ? "" : r.value,
          destination: ne.value.trim(),
          files: ge ? q.value.map(({ id: ue, revision: ve }) => ({ id: ue, revision: ve })) : []
        })), r.value = $.value = H.value === "remove" ? _.value.at(-2) || "" : ne.value.trim(), Q.value = V.value = !1, d.value = "", c.value = !1, await E(), p.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function E(ge = 0) {
      const ue = await T(
        "?" + new URLSearchParams({
          q: d.value,
          folder: r.value,
          unused: c.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(ge)
        })
      );
      q.value = [], l.value = ue.files, a.value = ue.folders, i.value = ue.used, o.value = ue.quota, s.value = ue.total, u.value = ge;
    }
    const O = A(), le = A(0);
    let je = "";
    function Le() {
      location.hash === "#library" && !e.picker && D(() => E());
    }
    Qe(() => window.addEventListener("hashchange", Le)), It(() => window.removeEventListener("hashchange", Le)), Qe(() => D(async () => {
      await E();
      try {
        const ge = await rr(e.picker);
        je = ge.key, O.value = ge.pending;
      } catch {
        je = "";
      }
    }));
    function xe() {
      D(async () => {
        await Fi(je, O.value, T, () => {
        }, !0), O.value = void 0, k.value = void 0;
      });
    }
    function Ye() {
      var ue;
      const ge = ((ue = O.value) == null ? void 0 : ue.file) || k.value;
      ge && D(async () => {
        var B;
        const ve = ((B = O.value) == null ? void 0 : B.params) || { name: ge.name, imageOnly: String(!!e.picker), public: String(x.value), folder: $.value };
        if (!O.value && je && ge.size > 0 && ge.size <= 67108864 && crypto.randomUUID)
          try {
            O.value = await Fw(je, ge, ve);
          } catch {
            je = "";
          }
        const R = O.value ? await Fi(je, O.value, T, (ee) => le.value = ee) : await Li(() => T("?" + new URLSearchParams(ve), "POST", ge));
        O.value = void 0, $.value = ve.folder, d.value = "", r.value = $.value, c.value = !1, k.value = void 0, await E(), p.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + R.name, e.picker && R.thumbnail && n("pick", R.id);
      });
    }
    function Oe(ge) {
      m.value = "", w.value = { ...ge }, b.value = !0;
    }
    async function Pe(ge = !1) {
      const ue = w.value;
      ge && !await bn(e.t("فایل حذف شود؟ ", "Delete file? ") + ue.name) || D(async () => {
        await T(
          "/" + ue.id,
          ge ? "DELETE" : "PUT",
          JSON.stringify({
            name: ue.name,
            folder: ue.folder,
            public: ue.public,
            alt: ue.alt,
            revision: ue.revision
          })
        ), b.value = !1, await E(), p.value = e.t("انجام شد.", "Done.");
      });
    }
    return (ge, ue) => (f(), y("div", I$, [
      g("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        g("strong", null, h(e.t("فضای مصرف‌شده", "Storage used")), 1),
        g("span", null, h((o.value ? i.value / o.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        g("bdi", P$, h(L(i.value)) + " / " + h(L(o.value)), 1),
        g("small", null, h(i.value.toLocaleString(e.t("fa", "en"))) + " " + h(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        g("progress", {
          class: it({ occupied: i.value > 0 }),
          max: o.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, T$)
      ], 8, A$),
      O.value ? (f(), y("div", V$, [
        g("bdi", null, h(O.value.file.name), 1),
        g("span", null, h(O.value.params.folder || e.t("ریشه", "Root")) + " · " + h(O.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        g("progress", {
          max: O.value.file.size,
          value: le.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, R$),
        g("button", {
          disabled: v.value,
          onClick: Ye
        }, h(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, q$),
        g("button", {
          disabled: v.value,
          onClick: xe
        }, h(e.t("لغو", "Cancel")), 9, M$)
      ])) : (f(), y("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ue(Ye, ["prevent"])
      }, [
        N(ur, {
          modelValue: k.value,
          "onUpdate:modelValue": ue[0] || (ue[0] = (ve) => k.value = ve),
          disabled: v.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        N(gt, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: $.value,
          "onUpdate:modelValue": ue[1] || (ue[1] = (ve) => $.value = ve),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? M("", !0) : (f(), G(Gn, {
          key: 0,
          kind: "switch",
          modelValue: x.value,
          "onUpdate:modelValue": ue[2] || (ue[2] = (ve) => x.value = ve)
        }, {
          default: j(() => [
            Z(h(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        g("button", {
          class: "add-action",
          disabled: v.value || !k.value
        }, h(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, D$)
      ], 32)),
      g("small", null, h(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? M("", !0) : (f(), y("div", N$, [
        g("button", {
          class: "add-action",
          disabled: v.value,
          onClick: ue[3] || (ue[3] = (ve) => I("create"))
        }, h(e.t("پوشهٔ جدید", "New folder")), 9, L$),
        r.value ? (f(), y("button", {
          key: 0,
          disabled: v.value,
          onClick: ue[4] || (ue[4] = (ve) => I("rename"))
        }, h(e.t("تغییر مسیر پوشه", "Rename folder")), 9, F$)) : M("", !0),
        r.value && !Y.value.length && !s.value ? (f(), y("button", {
          key: 1,
          disabled: v.value,
          onClick: ue[5] || (ue[5] = (ve) => I("remove"))
        }, h(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, B$)) : M("", !0),
        g("button", {
          disabled: v.value,
          "aria-pressed": V.value,
          onClick: ue[6] || (ue[6] = (ve) => {
            V.value = !V.value, q.value = [];
          })
        }, h(V.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, U$),
        q.value.length ? (f(), y("button", {
          key: 2,
          disabled: v.value,
          onClick: ue[7] || (ue[7] = (ve) => I("move"))
        }, h(e.t("انتقال", "Move")) + " · " + h(q.value.length.toLocaleString(e.t("fa", "en"))), 9, j$)) : M("", !0)
      ])),
      N(vn, {
        modelValue: Q.value,
        "onUpdate:modelValue": ue[10] || (ue[10] = (ve) => Q.value = ve),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: j(() => [
          g("form", {
            class: "staff-card-form",
            onSubmit: Ue(P, ["prevent"])
          }, [
            H.value === "remove" ? (f(), y("p", z$, [
              Z(h(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              g("bdi", null, h(r.value), 1)
            ])) : H.value === "move" ? (f(), y("label", H$, [
              Z(h(e.t("مقصد", "Destination")), 1),
              N(ut, null, {
                default: j(() => [
                  Ee(g("select", {
                    "onUpdate:modelValue": ue[8] || (ue[8] = (ve) => ne.value = ve),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    g("option", W$, h(e.t("ریشه", "Root")), 1),
                    (f(!0), y(J, null, me(oe.value, (ve) => (f(), y("option", { key: ve }, h(ve), 1))), 128))
                  ], 512), [
                    [ht, ne.value]
                  ])
                ]),
                _: 1
              })
            ])) : (f(), G(gt, {
              key: 2,
              modelValue: ne.value,
              "onUpdate:modelValue": ue[9] || (ue[9] = (ve) => ne.value = ve),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            m.value ? (f(), y("p", K$, h(m.value), 1)) : M("", !0),
            g("button", { disabled: v.value }, h(H.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, _$)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (f(), y("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (f(!0), y(J, null, me(["", ..._.value, ...Y.value], (ve) => (f(), y("button", {
          type: "button",
          "aria-pressed": r.value === ve,
          disabled: v.value,
          onClick: (R) => ie(ve)
        }, [
          N(Fe, {
            name: "folder-open",
            size: 17
          }),
          Z(h(ve.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, J$))), 256))
      ], 8, G$)) : M("", !0),
      g("form", {
        class: "media-tools media-search",
        onSubmit: ue[15] || (ue[15] = Ue((ve) => D(() => E()), ["prevent"]))
      }, [
        N(gt, {
          modelValue: d.value,
          "onUpdate:modelValue": ue[11] || (ue[11] = (ve) => d.value = ve),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        g("label", null, [
          Z(h(e.t("پوشه", "Folder")), 1),
          N(ut, null, {
            default: j(() => [
              Ee(g("select", {
                "onUpdate:modelValue": ue[12] || (ue[12] = (ve) => r.value = ve),
                onChange: ue[13] || (ue[13] = (ve) => ie(r.value))
              }, [
                g("option", Y$, h(e.t("همه", "All")), 1),
                (f(!0), y(J, null, me(oe.value, (ve) => (f(), y("option", { key: ve }, h(ve), 1))), 128))
              ], 544), [
                [ht, r.value]
              ])
            ]),
            _: 1
          })
        ]),
        N(Gn, {
          modelValue: c.value,
          "onUpdate:modelValue": ue[14] || (ue[14] = (ve) => c.value = ve)
        }, {
          default: j(() => [
            Z(h(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        g("button", { disabled: v.value }, h(e.t("جست‌وجو در رسانه", "Find media")), 9, X$)
      ], 32),
      m.value && !b.value && !Q.value ? (f(), y("p", Z$, h(m.value), 1)) : M("", !0),
      g("p", Q$, h(v.value ? e.t("در حال پردازش…", "Working…") : p.value), 1),
      g("div", eE, [
        (f(!0), y(J, null, me(l.value, (ve) => (f(), y("button", {
          key: ve.id,
          type: "button",
          class: "asset",
          "aria-pressed": V.value ? q.value.includes(ve) : void 0,
          onClick: (R) => U(ve)
        }, [
          V.value ? (f(), y("span", nE, h(q.value.includes(ve) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : M("", !0),
          ve.thumbnail ? (f(), y("img", {
            key: 1,
            src: S(ve.id) + "?thumb=1",
            alt: ve.alt,
            loading: "lazy"
          }, null, 8, lE)) : (f(), y("bdi", aE, h(ve.mime), 1)),
          ue[25] || (ue[25] = Z()),
          g("bdi", null, h(ve.name), 1),
          g("small", null, h(ve.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + h(L(ve.size + ve.thumbnail)) + " · " + h(ve.references) + " " + h(e.t("ارجاع", "links")), 1)
        ], 8, tE))), 128))
      ]),
      !s.value && !v.value ? (f(), y("p", iE, h(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : M("", !0),
      s.value > 30 ? (f(), y("div", oE, [
        g("button", {
          type: "button",
          disabled: !u.value,
          onClick: ue[16] || (ue[16] = (ve) => D(() => E(u.value - 30)))
        }, h(e.t("قبلی", "Previous")), 9, sE),
        g("button", {
          type: "button",
          disabled: u.value + 30 >= s.value,
          onClick: ue[17] || (ue[17] = (ve) => D(() => E(u.value + 30)))
        }, h(e.t("بعدی", "Next")), 9, rE)
      ])) : M("", !0),
      N(vn, {
        modelValue: b.value,
        "onUpdate:modelValue": ue[24] || (ue[24] = (ve) => b.value = ve),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: j(() => [
          w.value ? (f(), y("form", {
            key: 0,
            onSubmit: ue[23] || (ue[23] = Ue((ve) => Pe(), ["prevent"]))
          }, [
            g("bdi", null, h(w.value.id), 1),
            w.value.thumbnail ? (f(), y("img", {
              key: 0,
              src: S(w.value.id) + "?thumb=1",
              alt: w.value.alt
            }, null, 8, uE)) : M("", !0),
            N(gt, {
              required: "",
              modelValue: w.value.name,
              "onUpdate:modelValue": ue[18] || (ue[18] = (ve) => w.value.name = ve),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            N(gt, {
              modelValue: w.value.folder,
              "onUpdate:modelValue": ue[19] || (ue[19] = (ve) => w.value.folder = ve),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            N(gt, {
              modelValue: w.value.alt,
              "onUpdate:modelValue": ue[20] || (ue[20] = (ve) => w.value.alt = ve),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            N(Gn, {
              modelValue: w.value.public,
              "onUpdate:modelValue": ue[21] || (ue[21] = (ve) => w.value.public = ve),
              disabled: !!w.value.references
            }, {
              default: j(() => [
                Z(h(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            g("a", {
              href: S(w.value.id) + "?download=1"
            }, h(e.t("دریافت فایل", "Download")), 9, dE),
            m.value ? (f(), y("p", cE, h(m.value), 1)) : M("", !0),
            g("button", { disabled: v.value }, h(e.t("ذخیرهٔ فایل", "Save file")), 9, fE),
            g("button", {
              class: "link",
              type: "button",
              disabled: v.value || !!w.value.references,
              onClick: ue[22] || (ue[22] = (ve) => Pe(!0))
            }, h(e.t("حذف فایل", "Delete file")), 9, vE)
          ], 32)) : M("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Bi = /* @__PURE__ */ qe({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = A(!1), l = t, a = document.body.dataset.media !== "false";
    return (i, o) => a ? (f(), y(J, { key: 0 }, [
      g("button", {
        type: "button",
        class: "link",
        onClick: o[0] || (o[0] = (s) => n.value = !0)
      }, h(e.label), 1),
      (f(), G(Xi, { to: "body" }, [
        N(vn, {
          modelValue: n.value,
          "onUpdate:modelValue": o[2] || (o[2] = (s) => n.value = s),
          title: e.label
        }, {
          default: j(() => [
            n.value ? (f(), G(Pf, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: o[1] || (o[1] = (s) => {
                l("pick", s), n.value = !1;
              })
            }, null, 8, ["t"])) : M("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : M("", !0);
  }
}), mE = ["id"], pE = ["aria-pressed", "onClick"], hE = { class: "pub-grid" }, gE = ["placeholder", "aria-label"], yE = { class: "pub-line" }, bE = { key: 0 }, kE = ["onClick", "aria-pressed"], wE = ["title"], CE = {
  key: 0,
  "aria-hidden": "true"
}, SE = ["value"], xE = { key: 0 }, $E = { key: 0 }, EE = { class: "pub-line" }, OE = ["aria-label"], IE = {
  key: 0,
  class: "pub-check"
}, AE = ["onUpdate:modelValue"], PE = ["value"], TE = { class: "pub-line" }, VE = ["src"], RE = ["onClick"], qE = { key: 6 }, ME = { class: "pub-line" }, DE = ["onUpdate:modelValue", "aria-label"], NE = { class: "pub-check" }, LE = ["disabled"], FE = ["href"], BE = ["disabled"], UE = {
  role: "status",
  "aria-live": "polite"
}, Tf = /* @__PURE__ */ qe({
  __name: "Publishing",
  props: {
    t: { type: Function },
    module: {}
  },
  setup(e) {
    const t = e.module === "navigation", n = "/api/v1/" + e.module, l = {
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
    }, i = A([]), o = A([]), s = A([]), u = A([]), d = A({}), r = A("page"), c = A("header"), v = A(!1), m = A(""), p = A(""), b = A(""), w = A(""), k = A({}), $ = A({}), x = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function S(I) {
      const P = I ? { ...i.value.find((E) => E.id === I.id) || I } : t ? {
        location: c.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: r.value,
        products: [],
        tags: [],
        brand: "",
        category: "",
        maxPrice: 0
      };
      d.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...P
      }, w.value = (P.tags || []).join("، ");
      for (const E of Object.keys(x)) {
        const O = P[E] ? new Date(P[E]) : null, le = O ? new Date(O.getTime() - O.getTimezoneOffset() * 6e4).toISOString() : "";
        k.value[E] = le.slice(0, 10), $.value[E] = le.slice(11, 16) || "00:00";
      }
    }
    S();
    async function L(I, P = "GET", E) {
      const O = await fetch(I, {
        method: P,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: E ? JSON.stringify(E) : void 0
      });
      if (!O.ok)
        throw new Error(
          O.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : O.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return O.status === 204 ? null : O.json();
    }
    async function T(I) {
      if (!v.value) {
        v.value = !0, m.value = "";
        try {
          await I();
        } catch (P) {
          m.value = P.message;
        } finally {
          v.value = !1;
        }
      }
    }
    async function D() {
      const [I, P, E] = await Promise.all([
        L(n),
        L("/api/v1/catalog/taxonomy"),
        t ? L("/api/v1/content") : null
      ]);
      i.value = I, s.value = P.terms, o.value = E || I, await q();
    }
    async function q() {
      const I = await L(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(b.value)
      ), P = u.value.filter(
        (E) => {
          var O;
          return d.value.target === E.id || ((O = d.value.products) == null ? void 0 : O.includes(E.id));
        }
      );
      u.value = [
        ...new Map([...P, ...I].map((E) => [E.id, E])).values()
      ];
    }
    function V(I) {
      t ? c.value = I : r.value = I, p.value = "", m.value = "", S();
    }
    const H = F(
      () => i.value.filter(
        (I) => t ? I.location === c.value : I.kind === r.value
      )
    );
    function ne(I, P) {
      const E = [I.title || I.name];
      let O = I.parent;
      for (; O && E.length < 10; ) {
        const le = P.find((je) => je.id === O);
        if (!le) break;
        E.unshift(le.title || le.name), O = le.parent;
      }
      return E.join(" / ");
    }
    const Q = F(() => {
      const I = t ? H.value : i.value.filter((Le) => Le.kind === "category"), P = /* @__PURE__ */ new Map(), E = new Set(I.map((Le) => Le.id));
      for (const Le of I) {
        const xe = E.has(Le.parent) ? Le.parent : "";
        P.has(xe) || P.set(xe, []), P.get(xe).push(Le);
      }
      const O = [], le = /* @__PURE__ */ new Set();
      function je(Le, xe, Ye) {
        for (const Oe of (P.get(Le) || []).sort((Pe, ge) => Pe.position - ge.position || Pe.title.localeCompare(ge.title, "fa"))) {
          if (le.has(Oe.id)) continue;
          le.add(Oe.id);
          const Pe = Ye || Oe.id === d.value.id;
          O.push({ ...Oe, depth: xe, omit: Pe, label: ne(Oe, I), branch: P.has(Oe.id) }), je(Oe.id, xe + 1, Pe);
        }
      }
      return je("", 0, !1), O;
    }), oe = F(() => Q.value.filter((I) => !I.omit)), Y = F(() => (t || r.value === "category" ? Q.value : H.value.map((P) => ({ ...P, label: ne(P, i.value), depth: 0 }))).filter((P) => Zt(P.label).includes(Zt(p.value))));
    function _(I) {
      const P = I === "product" ? u.value : I === "brand" || I === "category" ? s.value.filter((O) => O.kind === I) : o.value.filter(
        (O) => O.kind === (I === "topic" ? "category" : I)
      ), E = P.map((O) => ({ value: O.id, label: ne(O, P) }));
      if (I === "product")
        for (const O of t ? [d.value.target] : d.value.products || [])
          O && !E.some((le) => le.value === O) && E.push({
            value: O,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + O.slice(0, 8)
          });
      return E;
    }
    async function ie(I = !1) {
      if (!I && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        m.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const P = { ...d.value };
      delete P.label, !(I && !await bn(e.t("این مورد حذف شود؟", "Delete this entry?"))) && T(async () => {
        if (!t) {
          P.tags = w.value.split(/[,،]/).map((E) => E.trim()).filter(Boolean);
          for (const E of Object.keys(x))
            P[E] = k.value[E] ? (/* @__PURE__ */ new Date(
              k.value[E] + "T" + ($.value[E] || "00:00")
            )).toISOString() : null;
        }
        await L(
          n + (P.id ? "/" + P.id : ""),
          I ? "DELETE" : P.id ? "PUT" : "POST",
          I ? { revision: P.revision } : P
        ), S(), await D(), m.value = I ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function U(I) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[I.kind] + "/" + encodeURIComponent(I.slug);
    }
    return (I, P) => (f(), y("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: P[25] || (P[25] = Ue((E) => E.target.open && T(D), ["self"]))
    }, [
      g("summary", null, h(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      g("nav", null, [
        (f(!0), y(J, null, me(t ? a : l, (E, O) => (f(), y("button", {
          "aria-pressed": O === (t ? c.value : r.value),
          onClick: (le) => V(String(O))
        }, h(E), 9, pE))), 256))
      ]),
      g("div", hE, [
        g("div", null, [
          Ee(g("input", {
            type: "search",
            "onUpdate:modelValue": P[0] || (P[0] = (E) => p.value = E),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, gE), [
            [tt, p.value]
          ]),
          g("div", yE, [
            g("button", {
              class: "link",
              onClick: P[1] || (P[1] = (E) => S())
            }, h(e.t("＋ مورد جدید", "New entry")), 1),
            g("button", {
              class: "link",
              onClick: P[2] || (P[2] = (E) => T(D))
            }, h(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !Y.value.length && !v.value ? (f(), y("p", bE, h(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : M("", !0),
          g("ul", null, [
            (f(!0), y(J, null, me(Y.value, (E) => (f(), y("li", {
              key: E.id,
              class: it({ child: E.depth }),
              style: sn({ paddingInlineStart: Math.min(E.depth, 5) * 14 + "px" })
            }, [
              g("button", {
                type: "button",
                class: "link",
                onClick: (O) => S(E),
                "aria-pressed": d.value.id === E.id
              }, [
                g("bdi", {
                  title: E.label
                }, [
                  E.depth ? (f(), y("span", CE, "↳ ")) : M("", !0),
                  Z(h(E.depth && !p.value ? E.title : E.label), 1)
                ], 8, wE),
                g("small", null, h(E.published ? E.start && Date.parse(E.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : E.end && Date.parse(E.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, kE)
            ], 6))), 128))
          ])
        ]),
        (f(), y("form", {
          onSubmit: P[24] || (P[24] = Ue((E) => ie(), ["prevent"])),
          key: d.value.id || r.value + c.value
        }, [
          g("label", null, [
            Z(h(e.t("عنوان", "Title")), 1),
            Ee(g("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": P[3] || (P[3] = (E) => d.value.title = E),
              dir: "auto"
            }, null, 512), [
              [tt, d.value.title]
            ])
          ]),
          t ? (f(), y(J, { key: 0 }, [
            g("label", null, [
              Z(h(e.t("نوع مقصد", "Destination type")), 1),
              N(ut, null, {
                default: j(() => [
                  Ee(g("select", {
                    name: "destination",
                    "onUpdate:modelValue": P[4] || (P[4] = (E) => d.value.kind = E),
                    onChange: P[5] || (P[5] = (E) => {
                      d.value.target = "", d.value.auto = !1;
                    })
                  }, [
                    (f(), y(J, null, me(l, (E, O) => g("option", { value: O }, h(E), 9, SE)), 64))
                  ], 544), [
                    [ht, d.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            d.value.kind === "link" ? (f(), y("label", xE, [
              Z(h(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              Ee(g("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": P[6] || (P[6] = (E) => d.value.target = E),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [tt, d.value.target]
              ])
            ])) : M("", !0)
          ], 64)) : (f(), y(J, { key: 1 }, [
            g("label", null, [
              Z(h(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              Ee(g("input", {
                name: "slug",
                "onUpdate:modelValue": P[7] || (P[7] = (E) => d.value.slug = E),
                dir: "auto"
              }, null, 512), [
                [tt, d.value.slug]
              ])
            ]),
            r.value === "banner" ? (f(), y("label", $E, [
              Z(h(e.t("پیوند بنر", "Banner URL")), 1),
              Ee(g("input", {
                dir: "ltr",
                "onUpdate:modelValue": P[8] || (P[8] = (E) => d.value.link = E)
              }, null, 512), [
                [tt, d.value.link]
              ])
            ])) : (f(), y(J, { key: 1 }, [
              g("label", null, [
                Z(h(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                Ee(g("textarea", {
                  "onUpdate:modelValue": P[9] || (P[9] = (E) => d.value.summary = E),
                  rows: "2"
                }, null, 512), [
                  [tt, d.value.summary]
                ])
              ]),
              g("label", null, [
                Z(h(e.t("متن", "Body")), 1),
                Ee(g("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": P[10] || (P[10] = (E) => d.value.body = E),
                  rows: "6"
                }, null, 512), [
                  [tt, d.value.body]
                ])
              ])
            ], 64)),
            r.value === "article" ? (f(), y(J, { key: 2 }, [
              g("label", null, [
                Z(h(e.t("نویسنده", "Author")), 1),
                Ee(g("input", {
                  "onUpdate:modelValue": P[11] || (P[11] = (E) => d.value.author = E)
                }, null, 512), [
                  [tt, d.value.author]
                ])
              ]),
              g("label", null, [
                Z(h(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                Ee(g("input", {
                  "onUpdate:modelValue": P[12] || (P[12] = (E) => w.value = E)
                }, null, 512), [
                  [tt, w.value]
                ])
              ])
            ], 64)) : M("", !0)
          ], 64)),
          t || r.value === "category" || r.value === "article" ? (f(), G(Kn, {
            key: 2,
            searchable: "",
            modelValue: d.value.parent,
            "onUpdate:modelValue": P[13] || (P[13] = (E) => d.value.parent = E),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...oe.value.map((E) => ({ label: E.label, value: E.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : M("", !0),
          (t ? d.value.kind === "product" : ["collection", "article", "page"].includes(r.value)) ? (f(), y(J, { key: 3 }, [
            g("div", EE, [
              Ee(g("input", {
                "onUpdate:modelValue": P[14] || (P[14] = (E) => b.value = E),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: P[15] || (P[15] = xt(Ue((E) => T(q), ["prevent"]), ["enter"]))
              }, null, 40, OE), [
                [tt, b.value]
              ]),
              g("button", {
                type: "button",
                class: "link",
                onClick: P[16] || (P[16] = (E) => T(q))
              }, h(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? M("", !0) : (f(), G(Kn, {
              key: 0,
              modelValue: d.value.products,
              "onUpdate:modelValue": P[17] || (P[17] = (E) => d.value.products = E),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: _("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : M("", !0),
          t && !["group", "link"].includes(d.value.kind) ? (f(), y(J, { key: 4 }, [
            N(Kn, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: d.value.target,
              "onUpdate:modelValue": P[18] || (P[18] = (E) => d.value.target = E),
              options: _(d.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(d.value.kind) ? (f(), y("label", IE, [
              Ee(g("input", {
                type: "checkbox",
                "onUpdate:modelValue": P[19] || (P[19] = (E) => d.value.auto = E)
              }, null, 512), [
                [Ei, d.value.auto]
              ]),
              Z(h(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : M("", !0)
          ], 64)) : M("", !0),
          !t && r.value === "collection" ? (f(), y(J, { key: 5 }, [
            (f(), y(J, null, me(["category", "brand"], (E) => g("label", null, [
              Z(h(E === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              N(ut, null, {
                default: j(() => [
                  Ee(g("select", {
                    "onUpdate:modelValue": (O) => d.value[E] = O
                  }, [
                    P[26] || (P[26] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(J, null, me(_(E), (O) => (f(), y("option", {
                      value: O.value
                    }, h(O.label), 9, PE))), 256))
                  ], 8, AE), [
                    [ht, d.value[E]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            g("label", null, [
              Z(h(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              Ee(g("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": P[20] || (P[20] = (E) => d.value.maxPrice = E)
              }, null, 512), [
                [
                  tt,
                  d.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : M("", !0),
          (f(!0), y(J, null, me(t ? ["image", "icon"] : r.value === "banner" ? ["image", "mobile"] : ["image"], (E) => (f(), y("div", TE, [
            d.value[E] ? (f(), y("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + d.value[E] + "?thumb=1",
              alt: ""
            }, null, 8, VE)) : M("", !0),
            N(Bi, {
              t: e.t,
              label: E === "icon" ? e.t("انتخاب آیکون", "Pick icon") : E === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (O) => d.value[E] = O
            }, null, 8, ["t", "label", "onPick"]),
            d.value[E] ? (f(), y("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (O) => d.value[E] = ""
            }, h(e.t("برداشتن", "Remove")), 9, RE)) : M("", !0)
          ]))), 256)),
          g("label", null, [
            Z(h(e.t("ترتیب", "Position")), 1),
            Ee(g("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": P[21] || (P[21] = (E) => d.value.position = E),
              required: ""
            }, null, 512), [
              [
                tt,
                d.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? M("", !0) : (f(), y("details", qE, [
            g("summary", null, h(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (f(), y(J, null, me(x, (E, O) => g("div", ME, [
              N(Ni, {
                modelValue: k.value[O],
                "onUpdate:modelValue": (le) => k.value[O] = le,
                label: E,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              Ee(g("input", {
                type: "time",
                "onUpdate:modelValue": (le) => $.value[O] = le,
                "aria-label": E
              }, null, 8, DE), [
                [tt, $.value[O]]
              ])
            ])), 64))
          ])),
          g("label", NE, [
            Ee(g("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": P[22] || (P[22] = (E) => d.value.published = E)
            }, null, 512), [
              [Ei, d.value.published]
            ]),
            Z(h(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          g("button", { disabled: v.value }, h(e.t("ذخیره تغییرها", "Save entry")), 9, LE),
          !t && d.value.id && d.value.published && r.value !== "banner" ? (f(), y("a", {
            key: 7,
            href: U(d.value),
            target: "_blank",
            rel: "noopener"
          }, h(e.t("مشاهده در فروشگاه", "Open storefront")), 9, FE)) : M("", !0),
          d.value.id ? (f(), y("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: v.value,
            onClick: P[23] || (P[23] = (E) => ie(!0))
          }, h(e.t("حذف مورد", "Delete entry")), 9, BE)) : M("", !0),
          g("p", UE, h(v.value ? e.t("در حال دریافت…", "Loading…") : m.value), 1)
        ], 32))
      ])
    ], 40, mE));
  }
}), jE = (e) => () => we(Tf, { t: e, module: "content" }), zE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jE
}, Symbol.toStringTag, { value: "Module" })), HE = Gt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), WE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: HE
}, Symbol.toStringTag, { value: "Module" })), KE = Gt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), _E = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: KE
}, Symbol.toStringTag, { value: "Module" })), GE = Gt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), JE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: GE
}, Symbol.toStringTag, { value: "Module" })), YE = Gt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), XE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: YE
}, Symbol.toStringTag, { value: "Module" })), ZE = (e) => {
  const t = A(!1);
  return () => we("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    we("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? we(Pf, { t: e }) : null
  ]);
}, QE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ZE
}, Symbol.toStringTag, { value: "Module" })), eO = Gt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), tO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eO
}, Symbol.toStringTag, { value: "Module" })), nO = (e) => () => we(dr, { t: e, depth: 0, anchor: "locations" }), lO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: nO
}, Symbol.toStringTag, { value: "Module" })), aO = Gt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), iO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: aO
}, Symbol.toStringTag, { value: "Module" })), oO = (e) => () => we(Tf, { t: e, module: "navigation" }), sO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oO
}, Symbol.toStringTag, { value: "Module" })), rO = Gt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), uO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rO
}, Symbol.toStringTag, { value: "Module" })), dO = Gt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), cO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dO
}, Symbol.toStringTag, { value: "Module" })), fO = Gt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), vO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fO
}, Symbol.toStringTag, { value: "Module" })), mO = { class: "place-actions" }, pO = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var m, p;
    const t = e;
    function n() {
      window.location.hash = "products-new";
    }
    const l = document.documentElement.lang, a = new Intl.NumberFormat(l), i = document.body.dataset.unit === "IRT", o = [
      { key: "title", label: t.t("نام کالا", "Product"), width: 240 },
      { key: "code", label: t.t("کد کالا", "SKU"), width: 126 },
      { key: "price", label: i ? t.t("قیمت (تومان)", "Price (IRT)") : t.t("قیمت (ریال)", "Price (IRR)"), width: 145 },
      { key: "stock", label: t.t("موجودی", "Stock"), width: 105 },
      { key: "state", label: t.t("وضعیت", "Status"), width: 115 },
      { key: "barcode", label: t.t("بارکد", "Barcode"), width: 130 }
    ], s = new Set((p = (m = document.querySelector("#app")) == null ? void 0 : m.dataset.pages) == null ? void 0 : p.split(/\s+/)), u = A({}), d = A({});
    s.has("popular") && o.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function r(b, w) {
      location.hash = w + "?item=" + encodeURIComponent(b.id);
    }
    async function c(b) {
      var $, x;
      const w = b.filter((S) => !(S.id in u.value)).map((S) => S.id);
      if (s.has("popular") && w.length) {
        for (const S of w) u.value[S] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(w.map((S) => ["item", S]))).then((S) => S.ok ? S.json() : null).then((S) => {
          if (S != null && S.counts) for (const L of w) u.value[L] = S.counts[L] ?? 0;
        }).catch(() => {
        });
      }
      const k = new URLSearchParams();
      for (const S of b) !S.photo && !(S.id in d.value) && (d.value[S.id] = null, k.append("preview", S.id));
      if (k.size)
        try {
          const S = await fetch("/api/v1/catalog/variants?" + k);
          if (!S.ok) throw Error();
          for (const L of (await S.json()).rows) d.value[L.item.id] = ((x = ($ = L.images) == null ? void 0 : $[0]) == null ? void 0 : x.url) || null;
        } catch {
        }
    }
    const v = F(() => t.rows.map((b) => {
      var w, k;
      return {
        likes: u.value[b.item.id] ?? "—",
        id: b.item.id,
        title: b.item.title,
        code: b.item.code,
        price: b.price / (i ? 10 : 1),
        stock: b.item.totalInventory,
        barcode: b.item.barcode,
        photo: ((k = (w = b.images) == null ? void 0 : w[0]) == null ? void 0 : k.url) || d.value[b.item.id],
        state: b.item.isActive ? b.item.isSellable ? b.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: b
      };
    }));
    return (b, w) => (f(), G(Ol, {
      "action-width": 198,
      onVisible: c,
      rows: v.value,
      columns: o,
      locale: C(l),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: j(() => [
        N(st, {
          class: "add-action",
          onClick: w[0] || (w[0] = (k) => n())
        }, {
          default: j(() => [
            Z(h(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": j(({ row: k }) => [
        g("span", {
          class: it(["state-chip", k.source.item.isActive && k.source.item.isSellable && k.stock > 0 ? "success" : "warning"])
        }, h(k.state), 3)
      ]),
      "cell-price": j(({ value: k }) => [
        Z(h(C(a).format(k)), 1)
      ]),
      "cell-stock": j(({ value: k }) => [
        Z(h(C(a).format(k)), 1)
      ]),
      actions: j(({ row: k }) => [
        g("div", mO, [
          C(s).has("ratings") ? (f(), G(Ht, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: ($) => r(k, "ratings")
          }, null, 8, ["label", "onClick"])) : M("", !0),
          C(s).has("reviews") ? (f(), G(Ht, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: ($) => r(k, "reviews")
          }, null, 8, ["label", "onClick"])) : M("", !0),
          N(Ht, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + k.title,
            onClick: ($) => b.$emit("edit", k.source)
          }, null, 8, ["label", "onClick"]),
          N(Ht, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + k.title,
            onClick: ($) => b.$emit("remove", k.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function hO(e) {
  const t = A(""), n = A(), l = A([]), a = A([]), i = A(), o = A(""), s = A(!1);
  async function u(m) {
    if (!(s.value || !await bn(e("این قلم حذف شود؟ ", "Delete this item? ") + m.item.title + " · " + m.item.code))) {
      s.value = !0;
      try {
        const p = await fetch("/v1/api/Item/" + encodeURIComponent(m.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!p.ok) {
          o.value = p.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await d(), o.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        o.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        s.value = !1;
      }
    }
  }
  async function d() {
    const m = await fetch("/api/v1/catalog/variants");
    if (!m.ok) throw Error();
    const p = await m.json();
    l.value = p.rows, a.value = p.units;
  }
  function r() {
    var p;
    const m = location.hash.slice(1);
    if (m === "products" && (i.value = void 0), m.startsWith("products-edit-")) {
      i.value = l.value.find((w) => w.item.id === m.slice(14)), n.value = void 0, t.value = "";
      const b = i.value;
      b && !((p = b.images) != null && p.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(b.item.id)).then((w) => w.json()).then((w) => {
        var k, $, x;
        i.value === b && (t.value = ((x = ($ = (k = w.rows[0]) == null ? void 0 : k.images) == null ? void 0 : $[0]) == null ? void 0 : x.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", r), window.addEventListener("product-created", async () => {
    try {
      await d(), o.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      o.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), d().then(r).catch(() => o.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function c(m) {
    m.preventDefault();
    const p = i.value;
    if (!p || s.value) return;
    const b = new FormData(m.target), w = ($) => b.get($) === "" ? null : Number(b.get($)), k = {
      Media: n.value,
      Revision: p.revision,
      Code: b.get("code"),
      Barcode: b.get("barcode") || null,
      IsActive: b.has("active"),
      IsSellable: b.has("sellable"),
      Price: w("price"),
      Stock: w("stock"),
      TaxRate: w("tax"),
      DutyRate: w("duty"),
      PrimaryUnitId: b.get("primary") || null,
      SecondaryUnitId: b.get("secondary") || null,
      UnitsRatio: w("ratio"),
      ConsumerFee: w("consumerFee"),
      Weight: w("weight"),
      Volume: w("volume")
    };
    s.value = !0;
    try {
      const $ = await fetch("/api/v1/catalog/variants/" + p.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(k) });
      if ($.status === 409) {
        o.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!$.ok) throw Error();
      await d(), location.hash = "products", i.value = void 0, o.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      o.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      s.value = !1;
    }
  }
  function v(m) {
    var $, x;
    const p = m.item, b = (S, L, T, D = "number", q = {}) => we("label", [S, we("input", { type: D, name: L, value: T, dir: "ltr", min: 0, step: "any", ...q })]), w = (S, L, T) => we("label", [S, we(ut, {}, () => we("select", { name: L, value: (T == null ? void 0 : T.id) || "" }, [we("option", { value: "" }, "—"), ...a.value.map((D) => we("option", { value: D.id }, D.title))]))]), k = (S, L, T) => we("label", { class: "check" }, [we("input", { type: "checkbox", name: S, checked: T }), L]);
    return we("form", { key: p.id, onSubmit: c }, [
      we("h2", p.title),
      t.value && !(($ = n.value) != null && $.length) ? we("img", { src: t.value, alt: p.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : we("div", { class: "gallery" }, (n.value ?? ((x = m.images) == null ? void 0 : x.map((S) => S.url)) ?? []).map((S, L, T) => we("div", { key: S }, [
        we("img", { src: S, alt: p.title, width: 72, height: 72 }),
        we("button", { type: "button", class: "link", disabled: L === 0, onClick: () => n.value = [S, ...T.filter((D) => D !== S)] }, e("تصویر اصلی", "Cover")),
        we("button", { type: "button", class: "link", onClick: () => n.value = T.filter((D) => D !== S) }, e("برداشتن", "Remove"))
      ]))),
      we(Bi, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (S) => {
        var T;
        const L = n.value ?? ((T = m.images) == null ? void 0 : T.map((D) => D.url)) ?? [];
        n.value = Array.from(/* @__PURE__ */ new Set([...L, "/media/library/" + S]));
      } }),
      we("div", { class: "pair" }, [b(e("کد کالا", "SKU"), "code", p.code, "text", { required: !0 }), b(e("بارکد", "Barcode"), "barcode", p.barcode, "text")]),
      we("div", { class: "pair" }, [b(e("قیمت به ریال", "Price in IRR"), "price", m.price, "number", { required: !0, min: 1, step: 1 }), b(e("موجودی", "Stock"), "stock", p.totalInventory, "number", { required: !0, step: 1 })]),
      we("div", { class: "pair" }, [w(e("واحد اصلی", "Primary unit"), "primary", p.primaryUnit), w(e("واحد دوم", "Secondary unit"), "secondary", p.secondaryUnit)]),
      we("div", { class: "pair" }, [b(e("وزن", "Weight"), "weight", p.weight), b(e("حجم", "Volume"), "volume", p.volume)]),
      b(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", p.consumerFee),
      b(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", p.unitsRatio),
      we("div", { class: "pair" }, [b(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", p.taxRate), b(e("نرخ عوارض", "Duty rate"), "duty", p.dutyRate)]),
      we("div", { class: "pair" }, [k("active", e("فعال", "Active"), p.isActive), k("sellable", e("قابل فروش", "Sellable"), p.isSellable)]),
      we("button", { disabled: s.value }, e("ذخیره تغییرات", "Save changes")),
      we("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => we("section", { id: "products" }, [
    o.value ? we("p", { role: "status" }, o.value) : null,
    i.value ? v(i.value) : we(pO, { rows: l.value, t: e, onRemove: u, onEdit: (m) => {
      o.value = "", location.hash = "products-edit-" + m.item.id;
    } })
  ]);
}
const gO = "after", yO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hO,
  placement: gO
}, Symbol.toStringTag, { value: "Module" })), bO = (e) => () => we(dr, { t: e, depth: 1, anchor: "provinces" }), kO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bO
}, Symbol.toStringTag, { value: "Module" })), wO = ["id"], CO = {
  key: 0,
  class: "subject-heading"
}, SO = ["src"], xO = ["href"], $O = { href: "#products" }, EO = {
  key: 1,
  role: "alert"
}, OO = {
  key: 2,
  role: "status"
}, IO = { class: "place-actions" }, AO = { key: 4 }, PO = {
  key: 0,
  role: "alert"
}, TO = ["disabled"], Vf = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", n = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), l = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = A([]), i = A(!1), o = A(""), s = A(""), u = A(), d = A(""), r = A(!1), c = A(), v = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let m = 0;
    async function p() {
      var S, L;
      const [w, k] = location.hash.slice(1).split("?"), $ = ++m;
      if (w !== e.kind) return;
      const x = s.value = new URLSearchParams(k).get("item") || "";
      i.value = !0, o.value = "", a.value = [], u.value = null;
      try {
        const T = await lt(n + "?authors=1&item=" + encodeURIComponent(x)), D = t ? T.reviews : T, q = new Set(D.map((ne) => t ? ne.item : ne.kind === "product" ? ne.key : null).filter(Boolean));
        x && q.add(x);
        const V = new URLSearchParams();
        for (const ne of q) V.append("preview", ne);
        const H = /* @__PURE__ */ new Map();
        if (V.size) {
          const ne = await lt("/api/v1/catalog/variants?" + V).catch(() => null);
          for (const Q of (ne == null ? void 0 : ne.rows) || []) H.set(Q.item.id, { title: Q.item.title, code: Q.item.code, photo: (L = (S = Q.images) == null ? void 0 : S[0]) == null ? void 0 : L.url });
        }
        if ($ !== m) return;
        u.value = H.get(x), a.value = D.map((ne, Q) => {
          var oe, Y, _, ie;
          return { ...ne, ...H.get(ne.item || ne.key) || { title: ((Y = (oe = T.items) == null ? void 0 : oe[Q]) == null ? void 0 : Y.name) || (ne.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ie = (_ = T.items) == null ? void 0 : _[Q]) == null ? void 0 : ie.code) || "–" }, author: ne.author || e.t("مشتری", "Customer"), score: "★".repeat(ne.stars || 0) };
        }), x || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: D.length }));
      } catch {
        $ === m && (o.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        $ === m && (i.value = !1);
      }
    }
    async function b(w, k) {
      if (!(i.value || k === !1 && !await bn(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, o.value = "";
        try {
          await lt(n + "/" + w.id, "put", k === void 0 ? { reply: d.value.trim() } : { approve: k }), r.value = !1, await p();
        } catch {
          o.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Qe(() => {
      window.addEventListener("hashchange", p), p();
    }), It(() => {
      m++, window.removeEventListener("hashchange", p);
    }), (w, k) => {
      var $, x, S;
      return f(), y("section", { id: e.kind }, [
        g("h2", null, h(C(l)), 1),
        s.value ? (f(), y("div", CO, [
          ($ = u.value) != null && $.photo ? (f(), y("img", {
            key: 0,
            src: u.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, SO)) : M("", !0),
          g("strong", null, h((x = u.value) == null ? void 0 : x.title) + " · " + h((S = u.value) == null ? void 0 : S.code), 1),
          g("a", {
            href: "#" + e.kind
          }, h(e.t("همه", "All")), 9, xO),
          g("a", $O, h(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : M("", !0),
        o.value && !r.value ? (f(), y("p", EO, h(o.value), 1)) : i.value ? (f(), y("p", OO, h(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (f(), G(Ol, {
          key: 3,
          columns: v,
          rows: a.value,
          title: C(l),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: j(({ row: L }) => [
            g("div", IO, [
              t ? (f(), G(Ht, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (T) => {
                  c.value = L, d.value = L.reply || "", r.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : M("", !0),
              N(Ht, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (T) => b(L, !0)
              }, null, 8, ["label", "onClick"]),
              N(Ht, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (T) => b(L, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (f(), y("p", AO, h(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (f(), G(vn, {
          key: 5,
          modelValue: r.value,
          "onUpdate:modelValue": k[2] || (k[2] = (L) => r.value = L),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: j(() => {
            var L;
            return [
              g("form", {
                class: "reply-editor",
                onSubmit: k[1] || (k[1] = Ue((T) => b(c.value), ["prevent"]))
              }, [
                g("blockquote", null, h((L = c.value) == null ? void 0 : L.text), 1),
                g("label", null, [
                  Z(h(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  Ee(g("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": k[0] || (k[0] = (T) => d.value = T)
                  }, null, 512), [
                    [tt, d.value]
                  ])
                ]),
                o.value ? (f(), y("p", PO, h(o.value), 1)) : M("", !0),
                g("button", {
                  class: "add-action",
                  disabled: i.value || !d.value.trim()
                }, h(e.t("ثبت پاسخ", "Save reply")), 9, TO)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : M("", !0)
      ], 8, wO);
    };
  }
}, VO = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), G(Vf, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, RO = (e) => () => we(VO, { t: e }), qO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: RO
}, Symbol.toStringTag, { value: "Module" })), MO = Gt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), DO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: MO
}, Symbol.toStringTag, { value: "Module" })), NO = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), G(Vf, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, LO = (e) => () => we(NO, { t: e }), FO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: LO
}, Symbol.toStringTag, { value: "Module" })), BO = Gt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), UO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: BO
}, Symbol.toStringTag, { value: "Module" })), jO = {
  key: 0,
  class: "resource-bar"
}, zO = ["value", "disabled", "aria-label"], HO = ["value"], WO = ["disabled"], KO = {
  key: 1,
  class: "term-heading"
}, _O = ["aria-label"], GO = {
  key: 2,
  role: "alert"
}, JO = {
  key: 3,
  role: "status"
}, YO = ["inert"], XO = { key: 0 }, ZO = { value: "" }, QO = ["disabled", "value"], eI = {
  key: 1,
  class: "pair"
}, tI = {
  key: 0,
  class: "tax-asset"
}, nI = {
  key: 1,
  class: "tax-asset"
}, lI = ["value"], aI = { key: 0 }, iI = { class: "term-actions" }, oI = {
  type: "submit",
  class: "add-action"
}, sI = ["aria-pressed", "onClick"], rI = { key: 0 }, uI = ["value"], dI = { key: 0 }, cI = { key: 1 }, fI = ["value"], vI = ["onUpdate:modelValue"], mI = ["value"], pI = ["onUpdate:modelValue", "inputmode"], hI = /* @__PURE__ */ qe({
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
    ], n = [
      ["text", e.t("متن", "Text")],
      ["number", e.t("عدد", "Number")],
      ["choice", e.t("گزینه‌ای", "Choice")],
      ["boolean", e.t("بله یا خیر", "Boolean")]
    ], l = A("category"), a = A([]), i = A([]), o = A(), s = A(""), u = A(!1), d = A(""), r = A(""), c = A(!1), v = A([]), m = A(), p = A(), b = A(""), w = A(""), k = F(() => {
      const U = [];
      function I(P, E) {
        for (const O of P) {
          const le = E + O.name;
          U.push({ id: O.id, name: le }), I(O.children || [], le + " / ");
        }
      }
      return I(i.value, ""), U;
    }), $ = F(() => a.value.filter((U) => U.kind === "brand")), x = F(() => a.value.filter((U) => U.kind === "attribute")), S = F(() => {
      const U = new Map(k.value.map((I) => [I.id, I.name]));
      return a.value.filter((I) => I.kind === l.value).map((I) => {
        var P;
        return {
          id: I.id,
          name: I.name,
          slug: I.slug,
          position: I.position,
          parent: U.get(I.parent || "") || e.t("ریشه", "Root"),
          type: ((P = n.find(([E]) => E === I.type)) == null ? void 0 : P[1]) || "—"
        };
      });
    }), L = F(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...l.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...l.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function T(U) {
      var E;
      const I = new Map(a.value.map((O) => [O.id, O.parent])), P = /* @__PURE__ */ new Set();
      for (; U && !P.has(U); ) {
        if (U === ((E = o.value) == null ? void 0 : E.id)) return !0;
        P.add(U), U = I.get(U) || "";
      }
      return !1;
    }
    async function D(U, I = "GET", P) {
      const E = await fetch("/api/v1/catalog/" + U, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(P),
        cache: "no-store"
      });
      if (!E.ok) throw E.status;
      if (E.status !== 204) return E.json();
    }
    async function q(U) {
      if (!u.value) {
        u.value = !0, d.value = "", r.value = "";
        try {
          await U();
        } catch (I) {
          r.value = I === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : I === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : I === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          u.value = !1;
        }
      }
    }
    async function V() {
      const U = await D("taxonomy");
      a.value = U.terms, i.value = U.tree, c.value = !0;
    }
    function H(U = "") {
      var P;
      const I = a.value.find((E) => E.id === U);
      o.value = I ? { ...I, parent: I.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, s.value = ((P = I == null ? void 0 : I.options) == null ? void 0 : P.join(`
`)) || "";
    }
    function ne(U) {
      q(async () => {
        l.value = U, o.value = void 0, m.value = void 0, p.value = void 0, await V(), U === "group" && await Y("");
      });
    }
    function Q() {
      q(async () => {
        const U = { ...o.value };
        U.kind === "attribute" && (U.options = U.type === "choice" ? s.value.split(/\r?\n/).map((I) => I.trim()).filter(Boolean) : []), await D(U.id ? "terms/" + U.id : "terms", U.id ? "PUT" : "POST", U), o.value = void 0, await V(), d.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function oe(U) {
      const I = a.value.find((P) => P.id === U);
      await bn(e.t("حذف شود؟ ", "Delete? ") + I.name) && q(async () => {
        await D("terms/" + I.id, "DELETE", { revision: I.revision }), o.value = void 0, await V(), d.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function Y(U) {
      const I = await D(
        "groups?" + (U ? "after=" + U + "&" : "") + "q=" + encodeURIComponent(b.value)
      );
      v.value = I, w.value = U, m.value = void 0, p.value = void 0;
    }
    function _(U) {
      q(async () => {
        const I = await D("groups/" + U.id);
        m.value = U, p.value = I;
      });
    }
    function ie() {
      q(async () => {
        const U = p.value, I = Object.fromEntries(
          Object.entries(U.values).filter(([, P]) => P == null ? void 0 : P.trim())
        );
        await D("groups/" + m.value.id, "PUT", {
          ...U,
          values: I,
          primary: U.categories.length === 1 ? U.categories[0] : U.categories.length ? U.primary : ""
        }), U.revision++, d.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (U, I) => {
      var P, E;
      return f(), y("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: I[21] || (I[21] = (O) => {
          O.target.open && !c.value && ne("category");
        })
      }, [
        g("summary", null, h(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        o.value ? (f(), y("div", KO, [
          g("strong", null, h(o.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + h((P = t.find((O) => O[0] === l.value)) == null ? void 0 : P[1]), 1),
          g("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: I[2] || (I[2] = (O) => o.value = void 0)
          }, [
            N(Fe, { name: "chevron-left" })
          ], 8, _O)
        ])) : (f(), y("div", jO, [
          N(ut, null, {
            default: j(() => [
              g("select", {
                class: "resource-list",
                value: l.value,
                disabled: u.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: I[0] || (I[0] = (O) => ne(O.target.value))
              }, [
                (f(), y(J, null, me(t, ([O, le]) => g("option", {
                  key: O,
                  value: O
                }, h(le), 9, HO)), 64))
              ], 40, zO)
            ]),
            _: 1
          }),
          l.value !== "group" ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: u.value,
            onClick: I[1] || (I[1] = (O) => H())
          }, [
            N(Fe, { name: "plus" }),
            Z(h(e.t("افزودن", "Add")), 1)
          ], 8, WO)) : M("", !0)
        ])),
        r.value ? (f(), y("p", GO, h(r.value), 1)) : M("", !0),
        d.value ? (f(), y("p", JO, h(d.value), 1)) : M("", !0),
        c.value ? (f(), y("div", {
          key: 4,
          class: "tax-grid",
          inert: u.value
        }, [
          l.value !== "group" ? (f(), y(J, { key: 0 }, [
            o.value ? (f(), y("form", {
              key: o.value.id,
              class: "term-editor",
              onSubmit: Ue(Q, ["prevent"])
            }, [
              N(gt, {
                modelValue: o.value.name,
                "onUpdate:modelValue": I[4] || (I[4] = (O) => o.value.name = O),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              N(gt, {
                modelValue: o.value.slug,
                "onUpdate:modelValue": I[5] || (I[5] = (O) => o.value.slug = O),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              N(gt, {
                modelValue: o.value.position,
                "onUpdate:modelValue": I[6] || (I[6] = (O) => o.value.position = O),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              l.value === "category" ? (f(), y("label", XO, [
                Z(h(e.t("والد", "Parent")), 1),
                N(ut, null, {
                  default: j(() => [
                    Ee(g("select", {
                      "onUpdate:modelValue": I[7] || (I[7] = (O) => o.value.parent = O)
                    }, [
                      g("option", ZO, h(e.t("ریشه", "Root")), 1),
                      (f(!0), y(J, null, me(k.value, (O) => (f(), y("option", {
                        key: O.id,
                        disabled: T(O.id),
                        value: O.id
                      }, h(O.name), 9, QO))), 128))
                    ], 512), [
                      [ht, o.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : M("", !0),
              l.value !== "attribute" ? (f(), y("div", eI, [
                N(gt, {
                  modelValue: o.value.image,
                  "onUpdate:modelValue": I[8] || (I[8] = (O) => o.value.image = O),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                N(gt, {
                  modelValue: o.value.icon,
                  "onUpdate:modelValue": I[9] || (I[9] = (O) => o.value.icon = O),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                N(Bi, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: I[10] || (I[10] = (O) => {
                    o.value && (o.value.image = O);
                  })
                }, null, 8, ["t", "label"]),
                N(Bi, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: I[11] || (I[11] = (O) => {
                    o.value && (o.value.icon = O);
                  })
                }, null, 8, ["t", "label"]),
                o.value.image ? (f(), y("small", tI, "media/taxonomy/" + h(o.value.image) + ".webp", 1)) : M("", !0),
                o.value.icon ? (f(), y("small", nI, "media/icons/" + h(o.value.icon) + ".webp", 1)) : M("", !0)
              ])) : (f(), y(J, { key: 2 }, [
                g("label", null, [
                  Z(h(e.t("نوع مقدار", "Value type")), 1),
                  N(ut, null, {
                    default: j(() => [
                      Ee(g("select", {
                        "onUpdate:modelValue": I[12] || (I[12] = (O) => o.value.type = O)
                      }, [
                        (f(), y(J, null, me(n, ([O, le]) => g("option", {
                          key: O,
                          value: O
                        }, h(le), 9, lI)), 64))
                      ], 512), [
                        [ht, o.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                o.value.type === "choice" ? (f(), y("label", aI, [
                  Z(h(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  Ee(g("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": I[13] || (I[13] = (O) => s.value = O)
                  }, null, 512), [
                    [tt, s.value]
                  ])
                ])) : M("", !0)
              ], 64)),
              g("div", iI, [
                g("button", oI, [
                  N(Fe, { name: "check" }),
                  Z(h(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (f(), G(Ol, {
              key: l.value,
              columns: L.value,
              rows: S.value,
              title: (E = t.find((O) => O[0] === l.value)) == null ? void 0 : E[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: I[3] || (I[3] = (O) => H(O.id))
            }, {
              actions: j(({ row: O }) => [
                N(Ht, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (le) => H(O.id)
                }, null, 8, ["label", "onClick"]),
                N(Ht, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (le) => oe(O.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (f(), y(J, { key: 1 }, [
            g("div", null, [
              g("form", {
                class: "tax-search",
                onSubmit: I[15] || (I[15] = Ue((O) => q(() => Y("")), ["prevent"]))
              }, [
                N(gt, {
                  modelValue: b.value,
                  "onUpdate:modelValue": I[14] || (I[14] = (O) => b.value = O),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                g("button", null, h(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              g("ul", null, [
                (f(!0), y(J, null, me(v.value, (O) => {
                  var le;
                  return f(), y("li", {
                    key: O.id
                  }, [
                    g("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": O.id === ((le = m.value) == null ? void 0 : le.id),
                      onClick: (je) => _(O)
                    }, h(O.name) + " · " + h(O.id), 9, sI)
                  ]);
                }), 128))
              ]),
              v.value.length ? M("", !0) : (f(), y("p", rI, h(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              w.value ? (f(), y("button", {
                key: 1,
                class: "link",
                onClick: I[16] || (I[16] = (O) => q(() => Y("")))
              }, h(e.t("از ابتدا", "First page")), 1)) : M("", !0),
              v.value.length === 50 ? (f(), y("button", {
                key: 2,
                onClick: I[17] || (I[17] = (O) => q(() => Y(v.value.at(-1).id)))
              }, h(e.t("ادامه", "More")), 1)) : M("", !0)
            ]),
            p.value && m.value ? (f(), y("form", {
              key: 0,
              onSubmit: Ue(ie, ["prevent"])
            }, [
              g("h2", null, h(m.value.name), 1),
              g("label", null, [
                Z(h(e.t("برند", "Brand")), 1),
                N(ut, null, {
                  default: j(() => [
                    Ee(g("select", {
                      "onUpdate:modelValue": I[18] || (I[18] = (O) => p.value.brand = O)
                    }, [
                      I[22] || (I[22] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(J, null, me($.value, (O) => (f(), y("option", {
                        key: O.id,
                        value: O.id
                      }, h(O.name), 9, uI))), 128))
                    ], 512), [
                      [ht, p.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              k.value.length ? (f(), y("fieldset", dI, [
                g("legend", null, h(e.t("دسته‌ها", "Categories")), 1),
                (f(!0), y(J, null, me(k.value, (O) => (f(), G(Gn, {
                  key: O.id,
                  value: O.id,
                  modelValue: p.value.categories,
                  "onUpdate:modelValue": I[19] || (I[19] = (le) => p.value.categories = le)
                }, {
                  default: j(() => [
                    Z(h(O.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : M("", !0),
              p.value.categories.length > 1 ? (f(), y("label", cI, [
                Z(h(e.t("دستهٔ اصلی", "Primary category")), 1),
                N(ut, null, {
                  default: j(() => [
                    Ee(g("select", {
                      required: "",
                      "onUpdate:modelValue": I[20] || (I[20] = (O) => p.value.primary = O)
                    }, [
                      (f(!0), y(J, null, me(k.value.filter(
                        (O) => p.value.categories.includes(O.id)
                      ), (O) => (f(), y("option", {
                        key: O.id,
                        value: O.id
                      }, h(O.name), 9, fI))), 128))
                    ], 512), [
                      [ht, p.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : M("", !0),
              (f(!0), y(J, null, me(x.value, (O) => (f(), y("label", {
                key: O.id
              }, [
                Z(h(O.name) + " ", 1),
                O.type === "choice" || O.type === "boolean" ? (f(), G(ut, { key: 0 }, {
                  default: j(() => [
                    Ee(g("select", {
                      "onUpdate:modelValue": (le) => p.value.values[O.id] = le
                    }, [
                      I[23] || (I[23] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(J, null, me(O.type === "choice" ? O.options : ["true", "false"], (le) => (f(), y("option", {
                        key: le,
                        value: le
                      }, h(O.type === "boolean" ? le === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : le), 9, mI))), 128))
                    ], 8, vI), [
                      [ht, p.value.values[O.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : Ee((f(), y("input", {
                  key: 1,
                  "onUpdate:modelValue": (le) => p.value.values[O.id] = le,
                  inputmode: O.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, pI)), [
                  [tt, p.value.values[O.id]]
                ])
              ]))), 128)),
              g("button", null, h(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : M("", !0)
          ], 64))
        ], 8, YO)) : M("", !0)
      ], 32);
    };
  }
}), gI = (e) => () => we(hI, { t: e }), yI = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gI
}, Symbol.toStringTag, { value: "Module" })), bI = Gt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), kI = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bI
}, Symbol.toStringTag, { value: "Module" })), wI = { class: "home-editor" }, CI = ["disabled"], SI = ["onUpdate:modelValue"], xI = ["onUpdate:modelValue"], $I = { key: 0 }, EI = ["onUpdate:modelValue", "required"], OI = { value: "" }, II = ["value"], AI = ["value"], PI = ["disabled", "onClick"], TI = ["disabled", "onClick"], VI = ["onClick"], RI = ["disabled", "onClick"], qI = ["onClick"], MI = ["value"], DI = ["disabled"], NI = { role: "status" }, LI = ["disabled"], Lu = "/api/v1/themes/home", FI = /* @__PURE__ */ qe({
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
    }, n = A(), l = A([]), a = A("banner"), i = A(""), o = A(!1);
    async function s() {
      o.value = !0;
      try {
        const [r, c] = await Promise.all([
          fetch(Lu),
          fetch("/api/v1/content")
        ]);
        if (!r.ok || !c.ok) throw Error();
        n.value = await r.json(), l.value = await c.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        o.value = !1;
      }
    }
    async function u() {
      o.value = !0;
      try {
        const r = await fetch(Lu, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(n.value)
        });
        if (r.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!r.ok || !n.value) throw Error();
        n.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        o.value = !1;
      }
    }
    function d(r, c) {
      const v = n.value.sections;
      v.splice(r + c, 0, v.splice(r, 1)[0]);
    }
    return Qe(s), (r, c) => (f(), y("details", wI, [
      g("summary", null, h(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      g("p", null, h(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (f(), y("form", {
        key: 0,
        onSubmit: Ue(u, ["prevent"])
      }, [
        g("fieldset", { disabled: o.value }, [
          (f(!0), y(J, null, me(n.value.sections, (v, m) => (f(), y("div", {
            key: m,
            class: "section-row"
          }, [
            g("strong", null, h(m + 1) + " · " + h(t[v.kind]), 1),
            g("label", null, [
              Z(h(e.t("عنوان دلخواه", "Heading")), 1),
              Ee(g("input", {
                "onUpdate:modelValue": (p) => v.heading = p,
                maxlength: "90"
              }, null, 8, SI), [
                [tt, v.heading]
              ])
            ]),
            g("label", null, [
              Z(h(v.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              Ee(g("input", {
                type: "number",
                "onUpdate:modelValue": (p) => v.limit = p,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, xI), [
                [
                  tt,
                  v.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(v.kind) ? (f(), y("label", $I, [
              Z(h(e.t("منبع", "Source")) + " ", 1),
              N(ut, null, {
                default: j(() => [
                  Ee(g("select", {
                    "onUpdate:modelValue": (p) => v.target = p,
                    required: v.kind === "showcase"
                  }, [
                    g("option", OI, h(v.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (f(!0), y(J, null, me(l.value.filter(
                      (p) => p.kind === (v.kind === "showcase" ? "collection" : v.kind)
                    ), (p) => (f(), y("option", {
                      key: p.id,
                      value: p.id
                    }, h(p.title), 9, II))), 128)),
                    v.target && !l.value.some((p) => p.id === v.target) ? (f(), y("option", {
                      key: 0,
                      value: v.target,
                      disabled: ""
                    }, h(e.t("حذف شده", "Deleted")), 9, AI)) : M("", !0)
                  ], 8, EI), [
                    [ht, v.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : M("", !0),
            g("nav", null, [
              g("button", {
                class: "link",
                type: "button",
                disabled: !m,
                onClick: (p) => d(m, -1)
              }, h(e.t("بالاتر", "Up")), 9, PI),
              g("button", {
                class: "link",
                type: "button",
                disabled: m === n.value.sections.length - 1,
                onClick: (p) => d(m, 1)
              }, h(e.t("پایین‌تر", "Down")), 9, TI),
              v.kind !== "products" ? (f(), y(J, { key: 0 }, [
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => v.hidden = !v.hidden
                }, h(v.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, VI),
                g("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (p) => n.value.sections.splice(m + 1, 0, { ...v })
                }, h(e.t("تکثیر", "Duplicate")), 9, RI),
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => n.value.sections.splice(m, 1)
                }, h(e.t("حذف", "Delete")), 9, qI)
              ], 64)) : M("", !0)
            ])
          ]))), 128)),
          g("label", null, [
            Z(h(e.t("بخش جدید", "New section")), 1),
            N(ut, null, {
              default: j(() => [
                Ee(g("select", {
                  "onUpdate:modelValue": c[0] || (c[0] = (v) => a.value = v)
                }, [
                  (f(!0), y(J, null, me(Object.keys(t).filter((v) => v !== "products"), (v) => (f(), y("option", {
                    key: v,
                    value: v
                  }, h(t[v]), 9, MI))), 128))
                ], 512), [
                  [ht, a.value]
                ])
              ]),
              _: 1
            })
          ]),
          g("nav", null, [
            g("button", {
              type: "button",
              class: "link",
              disabled: n.value.sections.length >= 16,
              onClick: c[1] || (c[1] = (v) => n.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, h(e.t("افزودن بخش", "Add section")), 9, DI),
            g("button", null, h(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, CI)
      ], 32)) : M("", !0),
      g("p", NI, h(i.value), 1),
      g("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: s
      }, h(e.t("بازخوانی", "Reload")), 9, LI)
    ]));
  }
}), BI = { class: "theme-panel" }, UI = ["disabled"], jI = { role: "status" }, zI = { key: 0 }, HI = ["href"], WI = ["disabled"], KI = ["disabled", "onClick"], Fu = "/api/v1/themes", _I = /* @__PURE__ */ qe({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = A(), n = A(!1), l = A(""), a = A(), i = F(() => {
      var d;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((d = t.value) == null ? void 0 : d.themes) ?? []
      ];
    });
    async function o() {
      const d = await fetch(Fu);
      if (!d.ok) throw Error();
      t.value = await d.json();
    }
    async function s(d, r) {
      var c;
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          if (d !== void 0) {
            const v = await fetch(Fu + d, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": r ? "application/zip" : "application/json"
              },
              body: r ?? JSON.stringify({ revision: (c = t.value) == null ? void 0 : c.revision })
            });
            if (v.status === 409)
              l.value = r ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (v.status === 400 || v.status === 413)
              l.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (v.ok) l.value = r ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), r && a.value && (a.value = void 0);
            else
              throw Error();
          }
          await o();
        } catch {
          l.value = e.t(
            "دریافت وضعیت یا انجام عملیات ممکن نشد.",
            "Could not load or update themes."
          );
        } finally {
          n.value = !1;
        }
      }
    }
    function u() {
      const d = a.value;
      d && s("", d);
    }
    return Qe(() => s()), (d, r) => (f(), y("div", BI, [
      N(FI, { t: e.t }, null, 8, ["t"]),
      g("form", {
        onSubmit: Ue(u, ["prevent"])
      }, [
        N(ur, {
          modelValue: a.value,
          "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
          disabled: n.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        g("button", {
          class: "add-action",
          disabled: n.value || !a.value
        }, h(e.t("نصب قالب", "Install theme")), 9, UI)
      ], 32),
      g("p", jI, h(l.value), 1),
      t.value ? (f(!0), y(J, { key: 0 }, me(i.value, (c) => (f(), y("div", {
        class: "theme-version",
        key: c.id
      }, [
        g("strong", null, [
          g("bdi", null, h(c.name), 1),
          r[3] || (r[3] = Z()),
          g("bdi", null, h(c.version), 1)
        ]),
        t.value.active === c.id ? (f(), y("small", zI, h(e.t("فعال", "Active")), 1)) : M("", !0),
        g("a", {
          href: "/?theme_preview=" + c.id,
          target: "_blank",
          rel: "noopener"
        }, h(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, HI),
        t.value.previous === c.id ? (f(), y("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: r[1] || (r[1] = (v) => s("/rollback"))
        }, h(e.t("بازگشت به این نسخه", "Restore this version")), 9, WI)) : t.value.active !== c.id ? (f(), y("button", {
          key: 2,
          disabled: n.value,
          onClick: (v) => s("/" + c.id + "/activate")
        }, h(e.t("فعال‌سازی", "Activate")), 9, KI)) : M("", !0)
      ]))), 128)) : n.value ? M("", !0) : (f(), y("button", {
        key: 1,
        onClick: r[2] || (r[2] = (c) => s())
      }, h(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), GI = (e) => {
  const t = A(!1);
  return () => we("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    we("summary", e("قالب فروشگاه", "Themes")),
    t.value ? we(_I, { t: e }) : null
  ]);
}, JI = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: GI
}, Symbol.toStringTag, { value: "Module" })), YI = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": b$, "./pages/cities.ts": $$, "./pages/connections.ts": O$, "./pages/content.ts": zE, "./pages/coupons.ts": WE, "./pages/customers.ts": _E, "./pages/inventory.ts": JE, "./pages/invoices.ts": XE, "./pages/library.ts": QE, "./pages/licenses.ts": tO, "./pages/locations.ts": lO, "./pages/messages.ts": iO, "./pages/navigation.ts": sO, "./pages/orders.ts": uO, "./pages/payments.ts": cO, "./pages/popular.ts": vO, "./pages/products.ts": yO, "./pages/provinces.ts": kO, "./pages/ratings.ts": qO, "./pages/referrals.ts": DO, "./pages/reviews.ts": FO, "./pages/support.ts": UO, "./pages/taxonomy.ts": yI, "./pages/team.ts": kI, "./pages/themes.ts": JI });
function XI(e, t) {
  var o, s;
  const n = ((s = (o = document.getElementById("app")) == null ? void 0 : o.dataset.grants) == null ? void 0 : s.split(" ")) || [], l = {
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
    const d = YI["./pages/" + u + ".ts"];
    if (!d) continue;
    const r = d.placement === "after" ? i : a, c = l[u];
    c && !n.includes("owner") && !n.includes(c[0] + ".write") ? r.push(Gt(c[0], u, c[1], c[2], c[3])(t)) : r.push(d.default(t));
  }
  return { before: a, after: i };
}
const ZI = ["aria-label", "aria-pressed"], QI = {
  __name: "ChartPoint",
  props: { label: String, selected: Boolean, percent: Number, bar: Boolean },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      "aria-label": e.label,
      "aria-pressed": e.selected
    }, [
      g("i", {
        class: it({ bar: e.bar }),
        style: sn({ "--v": e.percent + "%" }),
        "aria-hidden": "true"
      }, null, 6),
      g("span", null, [
        Ce(t.$slots, "default")
      ])
    ], 8, ZI));
  }
}, eA = ["data-tone"], tA = { key: 0 }, nA = { key: 1 }, lA = {
  __name: "MetricCard",
  props: {
    title: String,
    icon: String,
    value: String,
    tone: String,
    unit: String,
    description: String,
    stacked: Boolean
  },
  setup(e) {
    return (t, n) => (f(), y("article", {
      class: it(["metric-card", { stacked: e.stacked }]),
      "data-tone": e.tone
    }, [
      e.icon ? (f(), G(Fe, {
        key: 0,
        name: e.icon
      }, null, 8, ["name"])) : M("", !0),
      g("span", null, h(e.title), 1),
      g("strong", null, [
        g("bdi", null, h(e.value), 1),
        e.unit ? (f(), y("small", tA, h(e.unit), 1)) : M("", !0)
      ]),
      e.description ? (f(), y("small", nA, h(e.description), 1)) : M("", !0)
    ], 10, eA));
  }
}, aA = { class: "dash-title" }, iA = { class: "dash-identity" }, oA = {
  key: 0,
  class: "dash-store"
}, sA = {
  key: 0,
  role: "status"
}, rA = {
  key: 0,
  href: "#orders"
}, uA = { class: "metrics" }, dA = { class: "plots" }, cA = { class: "order-amounts" }, fA = { class: "amount-heading" }, vA = { id: "amount-title" }, mA = {
  class: "amount-caption",
  "aria-live": "polite"
}, pA = { class: "amount-plot" }, hA = {
  class: "amount-scale",
  "aria-hidden": "true"
}, gA = { key: 0 }, yA = { key: 1 }, bA = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, kA = { class: "ring" }, wA = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, CA = ["stroke-dasharray"], SA = { class: "order-key" }, xA = { class: "latest" }, $A = ["aria-label"], EA = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, n = A(), l = A(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", o = i ? e.t("تومان", "Toman") : e.t("ریال", "Rial"), s = (T) => a.format(T / (i ? 10 : 1)), u = (T) => s(T) + " " + o, d = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = F(() => {
      var T;
      return ((T = n.value) == null ? void 0 : T.items) || [];
    }), c = F(() => r.value.filter((T) => T.closed).length), v = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), m = F(() => n.value.totalCount > r.value.length), p = F(() => [
      [
        "shopping-bag",
        "info",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(n.value.totalCount)
      ],
      [
        "wallet",
        "primary",
        m.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(r.value.reduce((T, D) => T + w(D), 0)),
        o
      ],
      [
        "package",
        "warning",
        m.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        a.format(r.value.length - c.value)
      ],
      [
        "badge-check",
        "success",
        m.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        a.format(c.value)
      ]
    ]), b = A(0), w = (T) => T.netPrice ?? T.price, k = F(() => Math.max(0, ...r.value.map(w)));
    function $(T, D) {
      return [
        T.number || e.t("سفارش", "Order") + " " + a.format(D + 1),
        d.format(new Date(T.date)),
        u(w(T))
      ].join(" · ");
    }
    function x(T, D) {
      const q = { Home: 0, End: r.value.length - 1 }, V = T.currentTarget.matches(":dir(rtl)");
      q.ArrowRight = D + (V ? -1 : 1), q.ArrowLeft = D + (V ? 1 : -1), Object.hasOwn(q, T.key) && (T.preventDefault(), b.value = Math.max(0, Math.min(r.value.length - 1, q[T.key])), T.currentTarget.parentElement.children[b.value].focus());
    }
    function S(T) {
      var D;
      location.hash = "orders", (D = document.getElementById("orders")) == null || D.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: T }
      }));
    }
    async function L() {
      l.value = !1;
      try {
        n.value = await lt("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        l.value = !0;
      }
    }
    return Qe(() => {
      e.pages.has("orders") && L();
    }), (T, D) => (f(), y(J, null, [
      g("div", aA, [
        g("div", null, [
          g("div", iA, [
            g("h1", null, h(e.t("پیشخوان", "Overview")), 1),
            C(t) ? (f(), y("span", oA, [
              N(Fe, {
                name: "store",
                size: 16
              }),
              g("bdi", null, h(C(t)), 1)
            ])) : M("", !0)
          ]),
          e.pages.has("orders") && !l.value ? (f(), y("small", sA, [
            n.value ? r.value.length && m.value ? (f(), y(J, { key: 1 }, [
              Z(h(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + h(C(a).format(r.value.length)) + " " + h(e.t("سفارش اخیر از", "latest orders of")) + " " + h(C(a).format(n.value.totalCount)), 1)
            ], 64)) : r.value.length ? (f(), y(J, { key: 2 }, [
              Z(h(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : M("", !0) : (f(), y(J, { key: 0 }, [
              Z(h(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : M("", !0)
        ]),
        e.pages.has("orders") ? (f(), y("a", rA, [
          Z(h(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          N(Fe, {
            name: "chevron-left",
            size: 16
          })
        ])) : M("", !0)
      ]),
      e.pages.has("orders") ? l.value ? (f(), G(fi, {
        key: 1,
        error: "",
        title: e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")
      }, {
        default: j(() => [
          N(st, {
            class: "dash-retry",
            onClick: L
          }, {
            default: j(() => [
              Z(h(e.t("تلاش دوباره", "Retry")), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["title"])) : n.value ? (f(), y(J, { key: 2 }, [
        g("div", uA, [
          (f(!0), y(J, null, me(p.value, ([q, V, H, ne, Q]) => (f(), G(lA, {
            key: q,
            stacked: "",
            icon: q,
            title: H,
            tone: V,
            value: ne,
            unit: Q
          }, null, 8, ["icon", "title", "tone", "value", "unit"]))), 128))
        ]),
        r.value.length ? (f(), y(J, { key: 0 }, [
          g("div", dA, [
            g("article", cA, [
              g("div", fA, [
                g("h2", vA, h(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                g("strong", null, h(u(w(r.value[b.value]))), 1)
              ]),
              g("div", mA, [
                g("bdi", null, h(r.value[b.value].number || e.t("سفارش", "Order") + " " + C(a).format(b.value + 1)), 1),
                Z(" · " + h(C(d).format(new Date(r.value[b.value].date))) + " · " + h(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              g("div", pA, [
                g("div", hA, [
                  g("span", null, h(C(a).format(k.value / (i ? 10 : 1))), 1),
                  k.value ? (f(), y("span", gA, h(C(a).format(k.value / (i ? 20 : 2))), 1)) : M("", !0),
                  k.value ? (f(), y("span", yA, h(C(a).format(0)), 1)) : M("", !0)
                ]),
                g("div", bA, [
                  (f(!0), y(J, null, me(r.value, (q, V) => (f(), G(QI, {
                    key: q.id,
                    bar: "",
                    label: $(q, V),
                    selected: V === b.value,
                    percent: k.value ? w(q) * 100 / k.value : 0,
                    tabindex: V === b.value ? 0 : -1,
                    onClick: (H) => b.value = V,
                    onKeydown: (H) => x(H, V)
                  }, {
                    default: j(() => [
                      Z(h(C(a).format(V + 1)), 1)
                    ]),
                    _: 2
                  }, 1032, ["label", "selected", "percent", "tabindex", "onClick", "onKeydown"]))), 128))
                ])
              ])
            ]),
            g("article", null, [
              g("h2", null, h(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              g("div", kA, [
                (f(), y("svg", wA, [
                  D[0] || (D[0] = g("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--warning)"
                  }, null, -1)),
                  g("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": c.value * 100 / r.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, CA)
                ])),
                g("b", null, [
                  Z(h(C(a).format(r.value.length)) + " ", 1),
                  g("small", null, h(e.t("سفارش", "orders")), 1)
                ])
              ]),
              g("dl", SA, [
                (f(!0), y(J, null, me([r.value.length - c.value, c.value], (q, V) => (f(), y("div", { key: V }, [
                  g("dt", null, h(V ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  g("dd", null, [
                    Z(h(C(a).format(q)) + " ", 1),
                    g("bdi", null, "(" + h(C(v).format(q / r.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          g("article", xA, [
            g("h2", null, h(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            g("table", {
              "aria-label": e.t("آخرین سفارش‌ها", "Recent orders")
            }, [
              g("thead", null, [
                g("tr", null, [
                  (f(!0), y(J, null, me([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (q) => (f(), y("th", { key: q }, h(q), 1))), 128))
                ])
              ]),
              g("tbody", null, [
                (f(!0), y(J, null, me(r.value.slice(0, 6), (q, V) => (f(), y("tr", {
                  key: q.id
                }, [
                  g("td", null, [
                    N(st, {
                      variant: "ghost",
                      class: "order-link",
                      onClick: (H) => S(q.id),
                      "aria-label": $(q, V)
                    }, {
                      default: j(() => [
                        g("bdi", null, h(q.number || e.t("سفارش", "Order") + " " + C(a).format(V + 1)), 1),
                        N(Fe, {
                          name: "chevron-left",
                          size: 14
                        })
                      ]),
                      _: 2
                    }, 1032, ["onClick", "aria-label"])
                  ]),
                  g("td", null, h(C(d).format(new Date(q.date))), 1),
                  g("td", null, h(u(q.netPrice ?? q.price)), 1),
                  g("td", null, [
                    N(C(sr), {
                      tone: q.closed ? "success" : "warning"
                    }, {
                      default: j(() => [
                        Z(h(q.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1)
                      ]),
                      _: 2
                    }, 1032, ["tone"])
                  ])
                ]))), 128))
              ])
            ], 8, $A)
          ])
        ], 64)) : (f(), G(fi, {
          key: 1,
          title: e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")
        }, null, 8, ["title"]))
      ], 64)) : M("", !0) : (f(), G(fi, {
        key: 0,
        class: "dashboard-empty",
        title: e.t("هنوز گزارشی برای نمایش وجود ندارد.", "No reports to display yet.")
      }, {
        icon: j(() => [
          N(Fe, {
            name: "layout-dashboard",
            size: 42
          })
        ]),
        default: j(() => [
          g("p", null, h(e.t("گزارش‌های بخش‌های فعال و در دسترس شما اینجا نمایش داده می‌شوند.", "Reports from available modules will appear here.")), 1)
        ]),
        _: 1
      }, 8, ["title"]))
    ], 64));
  }
}, { mode: cr, unit: OA, name: IA } = document.body.dataset, AA = cr === "setup", Xt = cr === "admin", fr = A(document.documentElement.lang), We = (e, t) => fr.value === "fa" ? e : t, jl = A(""), Ca = A(!1), vr = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), fl = A([vr()]), Rf = A(OA || "IRT");
function Vl(e, t, n = "text", l = {}) {
  return we("label", [e, we("input", { name: t, type: n, required: !0, ...l })]);
}
async function Ss(e, t) {
  var n;
  Ca.value = !0, jl.value = "";
  try {
    const l = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (l.ok) {
      e.includes("products") ? (fl.value = [vr()], (n = document.querySelector(".create-product")) == null || n.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
      return;
    }
    if (Xt && l.status === 401) {
      location.reload();
      return;
    }
    jl.value = l.status === 429 ? We("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Xt ? We("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : We("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    jl.value = We("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ca.value = !1;
  }
}
function PA(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Xt) {
    const n = fl.value.map((l, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Rf.value === "IRT" ? 10 : 1) }));
    return Ss("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Ss("/login", Object.fromEntries(t));
}
const TA = () => Rf.value === "IRT" ? We("تومان", "Toman") : We("ریال", "Rial"), VA = document.querySelector("#workspace-search");
var Bu, Uu;
const vl = new Set((Uu = (Bu = document.getElementById("app")) == null ? void 0 : Bu.dataset.pages) == null ? void 0 : Uu.trim().split(/\s+/));
var ju, zu;
const Ui = ((zu = (ju = document.getElementById("app")) == null ? void 0 : ju.dataset.grants) == null ? void 0 : zu.split(" ")) || [], RA = Ui.includes("owner") || Ui.includes("catalog.write");
function qf(e, t = e) {
  const n = [...t.querySelectorAll("article")], l = new Map(n.map((o) => [o.id, o.querySelector("h2").textContent])), a = n.map((o) => {
    var r;
    const s = [...o.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), u = s.filter((c) => c.href.startsWith("/admin#")), d = s.filter((c) => !u.includes(c));
    return {
      id: o.id,
      name: l.get(o.id),
      guide: o.querySelector("p").textContent,
      requires: ((r = o.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((c) => l.get(c) || c).join("، ")) || "—",
      pages: u.map((c) => c.text).join(" "),
      docs: d.map((c) => c.text).join(" "),
      controls: u,
      references: d
    };
  }), i = pl(Lw, { rows: a, t: We });
  i.config.idPrefix = "registry", i.mount(e);
}
cr === "guides" ? qf(document.querySelector(".module-index")) : AA ? (document.getElementById("app").id = "setup-root", document.body.classList.add("ds-v1"), document.querySelector("body > header").replaceChildren(), pl({ render: () => we(R1, { busy: Ca.value, error: jl.value, onInstall: (e) => {
  fr.value = e.Lang, Ss("/setup", e);
} }) }).mount("#setup-root")) : pl({ setup() {
  const e = XI(vl, We);
  return () => [...e.before.map((t) => t()), Xt && (!vl.has("products") || !RA) ? null : we("form", { id: Xt ? "products-new" : void 0, class: Xt ? "create-product" : "access-form", onSubmit: PA }, [
    we("small", IA),
    we("h1", Xt ? We("افزودن کالا", "New product") : We("ورود مدیر", "Admin sign in")),
    ...Xt ? [
      we("a", { href: "#products" }, We("بازگشت به کالاها", "Back to products")),
      Vl(We("نام کالا", "Product name"), "Name"),
      ...fl.value.map((t, n) => we("fieldset", { key: n }, [
        we("legend", We("قلم ", "Item ") + (n + 1)),
        we("div", { class: "pair" }, [Vl(We("رنگ", "Color"), "color" + n, "text", { required: !1 }), Vl(We("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        we("div", { class: "pair" }, [Vl(We("قیمت", "Price") + " (" + TA() + ")", "price" + n, "number", { min: 1 }), Vl(We("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      we("button", { type: "button", class: "link", disabled: fl.value.length >= 100, onClick: () => fl.value.push(vr()) }, We("+ افزودن تنوع", "+ Add variant")),
      fl.value.length > 1 ? we("button", { type: "button", class: "link", onClick: () => fl.value.pop() }, We("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Vl(We("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), we(po, { name: "Password", label: We("رمز عبور", "Password"), showLabel: We("نمایش رمز عبور", "Show password"), required: !0, minlength: 12, autocomplete: "current-password" })],
    jl.value ? we("span", { role: "alert" }, jl.value) : null,
    we("button", { disabled: Ca.value }, Ca.value ? "…" : Xt ? We("انتشار کالا", "Publish product") : We("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function xs() {
  const e = location.hash.slice(1);
  if (!Xt || !vl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Xt && (xs(), window.addEventListener("hashchange", xs));
var Hu, Wu;
if (Xt) {
  let e = function() {
    document.body.classList.toggle("nav-small", !k.matches && S), w.setAttribute("aria-controls", k.matches ? b.id : o.id), w.setAttribute("aria-expanded", String(k.matches ? b.open : !S)), w.setAttribute("aria-label", k.matches ? We("باز کردن منو", "Open menu") : S ? We("گسترش منو", "Expand menu") : We("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    b.close(), k.matches ? (s.prepend(w), b.append(o), m.prepend($)) : ($.remove(), x.after(o), m.prepend(w)), e();
  }, n = function(E, O, le) {
    E.title = le, E.setAttribute("aria-label", le), E.classList.add("head-icon"), E.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + O + '"/></svg>';
  }, l = function(E) {
    document.body.classList.toggle("dark", E), ne.setAttribute("aria-pressed", String(E)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((O) => {
      const le = new URL(O.src);
      le.searchParams.set("mode", E ? "dark" : "light"), O.src = le.href;
    }), ne.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (E ? "sun" : "moon") + '"/></svg>';
  }, a = function(E, O) {
    const le = document.createElement("a");
    le.href = O, le.textContent = E, U.append(le);
  }, i = function() {
    const E = location.hash.slice(1), O = I && /^reference-[a-z]+$/.test(E) ? E.slice(10) : "", le = O ? "reference" : ["ratings", "reviews"].includes(E.split("?")[0]) ? E.split("?")[0] : E.startsWith("products-edit-") ? "products" : E, je = [...Y.children].find((Oe) => Oe.id === le && le);
    for (const Oe of Y.children) Oe.classList.toggle("current-page", Oe === je);
    document.body.classList.toggle("focused", !!je), document.body.classList.toggle("ds-v1", !je), U.replaceChildren(), ie.replaceChildren();
    const Le = le === "products-new" ? "products" : le, xe = [...o.querySelectorAll("a")].find((Oe) => Oe.hash === "#" + Le), Ye = xe == null ? void 0 : xe.dataset.module;
    if (je && (a(We("پیشخوان", "Overview"), "#overview"), xe && a(xe.textContent || "", xe.hash), I && Ye && (a("Scalar", "#reference-" + Ye), a("OpenAPI", "/admin/docs/" + Ye + "/openapi.json")), le === "registry" && P(), O)) {
      a(We("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + O + "/openapi.json");
      const Oe = document.createElement("iframe");
      Oe.title = "Scalar · " + O, Oe.src = "/admin/docs/" + O + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ie.append(Oe);
    }
    window.scrollTo(0, 0), v(je ? "#" + Le : "#overview");
  };
  const o = document.querySelector(".workbar"), s = document.querySelector("body>header"), u = document.createElement("a");
  u.href = "#overview", u.textContent = We("پیشخوان", "Overview"), o.prepend(u);
  const d = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  d && o.append(d), r && o.append(r), (Hu = s.querySelector(".brand svg")) == null || Hu.remove();
  const c = o.querySelector('a[href="#popular"]');
  c && vl.has("products") && c.remove(), Z1();
  const v = p0(o, VA, We, "carvanak.nav.v1"), m = document.createElement("div");
  m.className = "staff-card menu-brand", o.prepend(m);
  const p = document.createElement("div");
  p.className = "staff-card account-nav", pl(f0, { t: We, owner: Ui.includes("owner") }).mount(p);
  const b = document.createElement("dialog");
  b.className = "nav-drawer", b.id = "management-drawer", o.id || (o.id = "management-links"), b.setAttribute("aria-label", We("منوی مدیریت", "Management menu"));
  const w = document.createElement("button");
  w.type = "button", w.className = "nav-toggle", w.setAttribute("aria-label", We("منوی مدیریت", "Management menu")), w.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const k = matchMedia("(max-width:1050px)"), $ = document.createElement("button");
  $.type = "button", $.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', $.setAttribute("aria-label", We("بستن منو", "Close menu")), $.onclick = () => b.close(), b.append($);
  const x = document.createComment("workspace");
  o.before(x), document.body.append(b), s.querySelector(".brand").replaceWith(w);
  let S = !1;
  t(), k.addEventListener("change", t), w.onclick = () => {
    k.matches ? (b.showModal(), $.focus()) : S = !S, e();
  }, b.onclose = () => {
    e(), k.matches && !b.open && w.focus({ preventScroll: !0 });
  }, b.onclick = (E) => {
    E.target === b && b.close();
  };
  for (const E of o.querySelectorAll("a"))
    E.setAttribute("aria-label", ((Wu = E.textContent) == null ? void 0 : Wu.trim()) || ""), E.addEventListener("click", () => {
      b.close(), location.hash === E.hash && xs();
    });
  const L = document.createElement("button");
  L.className = "sign-out", L.textContent = We("خروج", "Sign out");
  const T = document.createElement("span");
  T.className = "logout-error", T.setAttribute("role", "alert"), T.hidden = !0, L.onclick = async () => {
    L.disabled = !0, T.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    L.disabled = !1, T.textContent = We("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), T.hidden = !1;
  }, n(L, "log-out", L.textContent);
  const D = s.querySelector('a[href="/"]:not(.brand)');
  if (D && n(D, "globe", D.textContent), ["messages", "reviews", "ratings"].some((E) => vl.has(E))) {
    const E = document.createElement("div");
    E.className = "notice-host", s.append(E), pl(X1, { pages: vl, t: We, locale: fr.value }).mount(E);
  }
  L.append(document.createTextNode(We("خروج", "Sign out"))), o.append(p, L, T);
  const q = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const E of o.querySelectorAll("a")) {
    const O = E.hash.slice(1);
    E.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (q[O] || "layers") + '"/></svg>');
  }
  const V = document.querySelector(".admin-search");
  V.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), k.matches ? w.after(V) : s.prepend(V);
  const H = document.createElement("strong");
  H.className = "admin-wordmark", H.textContent = We("کاروانک", "Carvanak"), m.append(H);
  const ne = document.createElement("button");
  ne.type = "button", ne.setAttribute("aria-label", We("تغییر روشنایی", "Toggle theme")), ne.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(ne), pl(EA, { pages: vl, t: We }).mount("#overview");
  const Q = document.createElement("span");
  Q.className = "copy-status", Q.setAttribute("role", "status"), document.body.append(Q);
  const oe = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (E) => {
    const O = E.target.closest('a[href$="/openapi.json"]');
    if (!(!O || !O.href.startsWith(location.origin + "/admin/docs/")) && (E.preventDefault(), !O.dataset.copying)) {
      O.dataset.copying = "true", clearTimeout(oe.get(O)), delete O.dataset.copied, Q.textContent = "";
      try {
        await navigator.clipboard.writeText(O.href);
        const le = We("نشانی کپی شد", "Address copied");
        Q.textContent = le, O.dataset.copied = le, oe.set(O, window.setTimeout(() => delete O.dataset.copied, 2200));
      } catch {
        const le = document.createElement("dialog");
        le.className = "copy-fallback";
        const je = document.createElement("label");
        je.textContent = We("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), le.setAttribute("aria-label", We("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Le = document.createElement("input");
        Le.readOnly = !0, Le.dir = "ltr", Le.value = O.href, Le.onclick = () => Le.select(), je.append(Le);
        const xe = document.createElement("button");
        xe.textContent = We("بستن", "Close"), xe.onclick = () => le.close(), le.onclose = () => {
          le.remove(), O.focus();
        }, le.append(je, xe), document.body.append(le), le.showModal(), Le.select();
      } finally {
        delete O.dataset.copying;
      }
    }
  });
  const Y = document.getElementById("app"), _ = document.createElement("section");
  _.className = "module-index", _.id = "registry";
  const ie = document.createElement("section");
  ie.id = "reference";
  const U = document.createElement("nav");
  U.className = "page-tools";
  const I = Ui.includes("owner");
  I && Y.append(_, ie), Y.before(U), _.addEventListener("click", (E) => {
    const O = E.target.closest("a");
    O && /^[/]admin[/]docs[/][a-z]+$/.test(O.pathname) && !E.ctrlKey && !E.metaKey && (E.preventDefault(), location.hash = "reference-" + O.pathname.split("/").pop());
  });
  async function P() {
    if (!_.hasChildNodes()) {
      _.textContent = We("در حال دریافت…", "Loading…");
      try {
        const E = await fetch("/admin/modules");
        if (!E.ok) throw Error();
        const O = new DOMParser().parseFromString(await E.text(), "text/html").querySelector(".module-index");
        if (!O) throw Error();
        qf(_, O);
      } catch {
        _.textContent = We("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var Ku;
Xt && ((Ku = document.getElementById("app")) == null || Ku.addEventListener("toggle", (e) => {
  var n, l, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((n = t.parentElement) == null ? void 0 : n.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (l = document.querySelector(".workbar [aria-current]")) == null || l.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
