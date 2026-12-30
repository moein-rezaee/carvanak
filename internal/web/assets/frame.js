var yd = Object.defineProperty;
var ka = (e) => {
  throw TypeError(e);
};
var bd = (e, t, n) => t in e ? yd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Tt = (e, t, n) => bd(e, typeof t != "symbol" ? t + "" : t, n), wd = (e, t, n) => t.has(e) || ka("Cannot " + n);
var Fl = (e, t, n) => (wd(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ea = (e, t, n) => t.has(e) ? ka("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ni(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const De = {}, fl = [], Zt = () => {
}, Ks = () => !1, dr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ji = (e) => e.startsWith("onUpdate:"), ot = Object.assign, Ui = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Cd = Object.prototype.hasOwnProperty, Ve = (e, t) => Cd.call(e, t), ye = Array.isArray, pl = (e) => co(e) === "[object Map]", kl = (e) => co(e) === "[object Set]", Oa = (e) => co(e) === "[object Date]", Oe = (e) => typeof e == "function", Ye = (e) => typeof e == "string", Ht = (e) => typeof e == "symbol", Ne = (e) => e !== null && typeof e == "object", zs = (e) => (Ne(e) || Oe(e)) && Oe(e.then) && Oe(e.catch), Ws = Object.prototype.toString, co = (e) => Ws.call(e), _d = (e) => co(e).slice(8, -1), Gs = (e) => co(e) === "[object Object]", Hi = (e) => Ye(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, jl = /* @__PURE__ */ Ni(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), fr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, xd = /-\w/g, St = fr(
  (e) => e.replace(xd, (t) => t.slice(1).toUpperCase())
), Sd = /\B([A-Z])/g, vn = fr(
  (e) => e.replace(Sd, "-$1").toLowerCase()
), pr = fr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ul = fr(
  (e) => e ? `on${pr(e)}` : ""
), bt = (e, t) => !Object.is(e, t), Ro = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Js = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, Uo = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, kd = (e) => {
  const t = Ye(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Aa;
const vr = () => Aa || (Aa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Qt(e) {
  if (ye(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], o = Ye(l) ? Pd(l) : Qt(l);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (Ye(e) || Ne(e))
    return e;
}
const Ed = /;(?![^(]*\))/g, Od = /:([^]+)/, Ad = /\/\*[^]*?\*\//g;
function Pd(e) {
  const t = {};
  return e.replace(Ad, "").split(Ed).forEach((n) => {
    if (n) {
      const l = n.split(Od);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function tt(e) {
  let t = "";
  if (Ye(e))
    t = e;
  else if (ye(e))
    for (let n = 0; n < e.length; n++) {
      const l = tt(e[n]);
      l && (t += l + " ");
    }
  else if (Ne(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function el(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Ye(t) && (e.class = tt(t)), n && (e.style = Qt(n)), e;
}
const $d = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Td = /* @__PURE__ */ Ni($d);
function Ys(e) {
  return !!e || e === "";
}
function Id(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Yn(e[l], t[l]);
  return n;
}
function Yn(e, t) {
  if (e === t) return !0;
  let n = Oa(e), l = Oa(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = Ht(e), l = Ht(t), n || l)
    return e === t;
  if (n = ye(e), l = ye(t), n || l)
    return n && l ? Id(e, t) : !1;
  if (n = Ne(e), l = Ne(t), n || l) {
    if (!n || !l)
      return !1;
    const o = Object.keys(e).length, r = Object.keys(t).length;
    if (o !== r)
      return !1;
    for (const i in e) {
      const a = e.hasOwnProperty(i), s = t.hasOwnProperty(i);
      if (a && !s || !a && s || !Yn(e[i], t[i]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Ki(e, t) {
  return e.findIndex((n) => Yn(n, t));
}
const Xs = (e) => !!(e && e.__v_isRef === !0), ee = (e) => Ye(e) ? e : e == null ? "" : ye(e) || Ne(e) && (e.toString === Ws || !Oe(e.toString)) ? Xs(e) ? ee(e.value) : JSON.stringify(e, Zs, 2) : String(e), Zs = (e, t) => Xs(t) ? Zs(e, t.value) : pl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, o], r) => (n[Nr(l, r) + " =>"] = o, n),
    {}
  )
} : kl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Nr(n))
} : Ht(t) ? Nr(t) : Ne(t) && !ye(t) && !Gs(t) ? String(t) : t, Nr = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ht(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let dt;
class Qs {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = dt, !t && dt && (this.index = (dt.scopes || (dt.scopes = [])).push(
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
      const n = dt;
      try {
        return dt = this, t();
      } finally {
        dt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = dt, dt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (dt = this.prevScope, this.prevScope = void 0);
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
        const o = this.parent.scopes.pop();
        o && o !== this && (this.parent.scopes[this.index] = o, o.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function eu(e) {
  return new Qs(e);
}
function El() {
  return dt;
}
function fo(e, t = !1) {
  dt && dt.cleanups.push(e);
}
let Ke;
const jr = /* @__PURE__ */ new WeakSet();
class tu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, dt && dt.active && dt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, jr.has(this) && (jr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || lu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Pa(this), ou(this);
    const t = Ke, n = Ut;
    Ke = this, Ut = !0;
    try {
      return this.fn();
    } finally {
      ru(this), Ke = t, Ut = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Gi(t);
      this.deps = this.depsTail = void 0, Pa(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? jr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    fi(this) && this.run();
  }
  get dirty() {
    return fi(this);
  }
}
let nu = 0, Hl, Kl;
function lu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Kl, Kl = e;
    return;
  }
  e.next = Hl, Hl = e;
}
function zi() {
  nu++;
}
function Wi() {
  if (--nu > 0)
    return;
  if (Kl) {
    let t = Kl;
    for (Kl = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Hl; ) {
    let t = Hl;
    for (Hl = void 0; t; ) {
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
function ou(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ru(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const o = l.prevDep;
    l.version === -1 ? (l === n && (n = o), Gi(l), Rd(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = o;
  }
  e.deps = t, e.depsTail = n;
}
function fi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (iu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function iu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Zl) || (e.globalVersion = Zl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !fi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ke, l = Ut;
  Ke = e, Ut = !0;
  try {
    ou(e);
    const o = e.fn(e._value);
    (t.version === 0 || bt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    Ke = n, Ut = l, ru(e), e.flags &= -3;
  }
}
function Gi(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: o } = e;
  if (l && (l.nextSub = o, e.prevSub = void 0), o && (o.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Gi(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Rd(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ut = !0;
const au = [];
function un() {
  au.push(Ut), Ut = !1;
}
function cn() {
  const e = au.pop();
  Ut = e === void 0 ? !0 : e;
}
function Pa(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ke;
    Ke = void 0;
    try {
      t();
    } finally {
      Ke = n;
    }
  }
}
let Zl = 0;
class Fd {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class hr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ke || !Ut || Ke === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ke)
      n = this.activeLink = new Fd(Ke, this), Ke.deps ? (n.prevDep = Ke.depsTail, Ke.depsTail.nextDep = n, Ke.depsTail = n) : Ke.deps = Ke.depsTail = n, su(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = Ke.depsTail, n.nextDep = void 0, Ke.depsTail.nextDep = n, Ke.depsTail = n, Ke.deps === n && (Ke.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, Zl++, this.notify(t);
  }
  notify(t) {
    zi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Wi();
    }
  }
}
function su(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        su(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ho = /* @__PURE__ */ new WeakMap(), Gn = Symbol(
  ""
), pi = Symbol(
  ""
), Ql = Symbol(
  ""
);
function ft(e, t, n) {
  if (Ut && Ke) {
    let l = Ho.get(e);
    l || Ho.set(e, l = /* @__PURE__ */ new Map());
    let o = l.get(n);
    o || (l.set(n, o = new hr()), o.map = l, o.key = n), o.track();
  }
}
function on(e, t, n, l, o, r) {
  const i = Ho.get(e);
  if (!i) {
    Zl++;
    return;
  }
  const a = (s) => {
    s && s.trigger();
  };
  if (zi(), t === "clear")
    i.forEach(a);
  else {
    const s = ye(e), c = s && Hi(n);
    if (s && n === "length") {
      const u = Number(l);
      i.forEach((d, p) => {
        (p === "length" || p === Ql || !Ht(p) && p >= u) && a(d);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)), c && a(i.get(Ql)), t) {
        case "add":
          s ? c && a(i.get("length")) : (a(i.get(Gn)), pl(e) && a(i.get(pi)));
          break;
        case "delete":
          s || (a(i.get(Gn)), pl(e) && a(i.get(pi)));
          break;
        case "set":
          pl(e) && a(i.get(Gn));
          break;
      }
  }
  Wi();
}
function qd(e, t) {
  const n = Ho.get(e);
  return n && n.get(t);
}
function ol(e) {
  const t = Ie(e);
  return t === e ? t : (ft(t, "iterate", Ql), qt(e) ? t : t.map(st));
}
function mr(e) {
  return ft(e = Ie(e), "iterate", Ql), e;
}
const Md = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ur(this, Symbol.iterator, st);
  },
  concat(...e) {
    return ol(this).concat(
      ...e.map((t) => ye(t) ? ol(t) : t)
    );
  },
  entries() {
    return Ur(this, "entries", (e) => (e[1] = st(e[1]), e));
  },
  every(e, t) {
    return nn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return nn(this, "filter", e, t, (n) => n.map(st), arguments);
  },
  find(e, t) {
    return nn(this, "find", e, t, st, arguments);
  },
  findIndex(e, t) {
    return nn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return nn(this, "findLast", e, t, st, arguments);
  },
  findLastIndex(e, t) {
    return nn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return nn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Hr(this, "includes", e);
  },
  indexOf(...e) {
    return Hr(this, "indexOf", e);
  },
  join(e) {
    return ol(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Hr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return nn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ql(this, "pop");
  },
  push(...e) {
    return ql(this, "push", e);
  },
  reduce(e, ...t) {
    return $a(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return $a(this, "reduceRight", e, t);
  },
  shift() {
    return ql(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return nn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ql(this, "splice", e);
  },
  toReversed() {
    return ol(this).toReversed();
  },
  toSorted(e) {
    return ol(this).toSorted(e);
  },
  toSpliced(...e) {
    return ol(this).toSpliced(...e);
  },
  unshift(...e) {
    return ql(this, "unshift", e);
  },
  values() {
    return Ur(this, "values", st);
  }
};
function Ur(e, t, n) {
  const l = mr(e), o = l[t]();
  return l !== e && !qt(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const Dd = Array.prototype;
function nn(e, t, n, l, o, r) {
  const i = mr(e), a = i !== e && !qt(e), s = i[t];
  if (s !== Dd[t]) {
    const d = s.apply(e, r);
    return a ? st(d) : d;
  }
  let c = n;
  i !== e && (a ? c = function(d, p) {
    return n.call(this, st(d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const u = s.call(i, c, l);
  return a && o ? o(u) : u;
}
function $a(e, t, n, l) {
  const o = mr(e);
  let r = n;
  return o !== e && (qt(e) ? n.length > 3 && (r = function(i, a, s) {
    return n.call(this, i, a, s, e);
  }) : r = function(i, a, s) {
    return n.call(this, i, st(a), s, e);
  }), o[t](r, ...l);
}
function Hr(e, t, n) {
  const l = Ie(e);
  ft(l, "iterate", Ql);
  const o = l[t](...n);
  return (o === -1 || o === !1) && Ji(n[0]) ? (n[0] = Ie(n[0]), l[t](...n)) : o;
}
function ql(e, t, n = []) {
  un(), zi();
  const l = Ie(e)[t].apply(e, n);
  return Wi(), cn(), l;
}
const Vd = /* @__PURE__ */ Ni("__proto__,__v_isRef,__isVue"), uu = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ht)
);
function Ld(e) {
  Ht(e) || (e = String(e));
  const t = Ie(this);
  return ft(t, "has", e), t.hasOwnProperty(e);
}
class cu {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, l) {
    if (n === "__v_skip") return t.__v_skip;
    const o = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !o;
    if (n === "__v_isReadonly")
      return o;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return l === (o ? r ? mu : hu : r ? vu : pu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const i = ye(t);
    if (!o) {
      let s;
      if (i && (s = Md[n]))
        return s;
      if (n === "hasOwnProperty")
        return Ld;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      lt(t) ? t : l
    );
    if ((Ht(n) ? uu.has(n) : Vd(n)) || (o || ft(t, "get", n), r))
      return a;
    if (lt(a)) {
      const s = i && Hi(n) ? a : a.value;
      return o && Ne(s) ? hi(s) : s;
    }
    return Ne(a) ? o ? hi(a) : Ol(a) : a;
  }
}
class du extends cu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, o) {
    let r = t[n];
    if (!this._isShallow) {
      const s = Pn(r);
      if (!qt(l) && !Pn(l) && (r = Ie(r), l = Ie(l)), !ye(t) && lt(r) && !lt(l))
        return s || (r.value = l), !0;
    }
    const i = ye(t) && Hi(n) ? Number(n) < t.length : Ve(t, n), a = Reflect.set(
      t,
      n,
      l,
      lt(t) ? t : o
    );
    return t === Ie(o) && (i ? bt(l, r) && on(t, "set", n, l) : on(t, "add", n, l)), a;
  }
  deleteProperty(t, n) {
    const l = Ve(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && l && on(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!Ht(n) || !uu.has(n)) && ft(t, "has", n), l;
  }
  ownKeys(t) {
    return ft(
      t,
      "iterate",
      ye(t) ? "length" : Gn
    ), Reflect.ownKeys(t);
  }
}
class fu extends cu {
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
const Bd = /* @__PURE__ */ new du(), Nd = /* @__PURE__ */ new fu(), jd = /* @__PURE__ */ new du(!0), Ud = /* @__PURE__ */ new fu(!0), vi = (e) => e, go = (e) => Reflect.getPrototypeOf(e);
function Hd(e, t, n) {
  return function(...l) {
    const o = this.__v_raw, r = Ie(o), i = pl(r), a = e === "entries" || e === Symbol.iterator && i, s = e === "keys" && i, c = o[e](...l), u = n ? vi : t ? Ko : st;
    return !t && ft(
      r,
      "iterate",
      s ? pi : Gn
    ), {
      // iterator protocol
      next() {
        const { value: d, done: p } = c.next();
        return p ? { value: d, done: p } : {
          value: a ? [u(d[0]), u(d[1])] : u(d),
          done: p
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function yo(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Kd(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, i = Ie(r), a = Ie(o);
      e || (bt(o, a) && ft(i, "get", o), ft(i, "get", a));
      const { has: s } = go(i), c = t ? vi : e ? Ko : st;
      if (s.call(i, o))
        return c(r.get(o));
      if (s.call(i, a))
        return c(r.get(a));
      r !== i && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && ft(Ie(o), "iterate", Gn), o.size;
    },
    has(o) {
      const r = this.__v_raw, i = Ie(r), a = Ie(o);
      return e || (bt(o, a) && ft(i, "has", o), ft(i, "has", a)), o === a ? r.has(o) : r.has(o) || r.has(a);
    },
    forEach(o, r) {
      const i = this, a = i.__v_raw, s = Ie(a), c = t ? vi : e ? Ko : st;
      return !e && ft(s, "iterate", Gn), a.forEach((u, d) => o.call(r, c(u), c(d), i));
    }
  };
  return ot(
    n,
    e ? {
      add: yo("add"),
      set: yo("set"),
      delete: yo("delete"),
      clear: yo("clear")
    } : {
      add(o) {
        !t && !qt(o) && !Pn(o) && (o = Ie(o));
        const r = Ie(this);
        return go(r).has.call(r, o) || (r.add(o), on(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !qt(r) && !Pn(r) && (r = Ie(r));
        const i = Ie(this), { has: a, get: s } = go(i);
        let c = a.call(i, o);
        c || (o = Ie(o), c = a.call(i, o));
        const u = s.call(i, o);
        return i.set(o, r), c ? bt(r, u) && on(i, "set", o, r) : on(i, "add", o, r), this;
      },
      delete(o) {
        const r = Ie(this), { has: i, get: a } = go(r);
        let s = i.call(r, o);
        s || (o = Ie(o), s = i.call(r, o)), a && a.call(r, o);
        const c = r.delete(o);
        return s && on(r, "delete", o, void 0), c;
      },
      clear() {
        const o = Ie(this), r = o.size !== 0, i = o.clear();
        return r && on(
          o,
          "clear",
          void 0,
          void 0
        ), i;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((o) => {
    n[o] = Hd(o, e, t);
  }), n;
}
function gr(e, t) {
  const n = Kd(e, t);
  return (l, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? l : Reflect.get(
    Ve(n, o) && o in l ? n : l,
    o,
    r
  );
}
const zd = {
  get: /* @__PURE__ */ gr(!1, !1)
}, Wd = {
  get: /* @__PURE__ */ gr(!1, !0)
}, Gd = {
  get: /* @__PURE__ */ gr(!0, !1)
}, Jd = {
  get: /* @__PURE__ */ gr(!0, !0)
}, pu = /* @__PURE__ */ new WeakMap(), vu = /* @__PURE__ */ new WeakMap(), hu = /* @__PURE__ */ new WeakMap(), mu = /* @__PURE__ */ new WeakMap();
function Yd(e) {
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
function Xd(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Yd(_d(e));
}
function Ol(e) {
  return Pn(e) ? e : yr(
    e,
    !1,
    Bd,
    zd,
    pu
  );
}
function Zd(e) {
  return yr(
    e,
    !1,
    jd,
    Wd,
    vu
  );
}
function hi(e) {
  return yr(
    e,
    !0,
    Nd,
    Gd,
    hu
  );
}
function rl(e) {
  return yr(
    e,
    !0,
    Ud,
    Jd,
    mu
  );
}
function yr(e, t, n, l, o) {
  if (!Ne(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Xd(e);
  if (r === 0)
    return e;
  const i = o.get(e);
  if (i)
    return i;
  const a = new Proxy(
    e,
    r === 2 ? l : n
  );
  return o.set(e, a), a;
}
function xn(e) {
  return Pn(e) ? xn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Pn(e) {
  return !!(e && e.__v_isReadonly);
}
function qt(e) {
  return !!(e && e.__v_isShallow);
}
function Ji(e) {
  return e ? !!e.__v_raw : !1;
}
function Ie(e) {
  const t = e && e.__v_raw;
  return t ? Ie(t) : e;
}
function mi(e) {
  return !Ve(e, "__v_skip") && Object.isExtensible(e) && Js(e, "__v_skip", !0), e;
}
const st = (e) => Ne(e) ? Ol(e) : e, Ko = (e) => Ne(e) ? hi(e) : e;
function lt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function M(e) {
  return gu(e, !1);
}
function At(e) {
  return gu(e, !0);
}
function gu(e, t) {
  return lt(e) ? e : new Qd(e, t);
}
class Qd {
  constructor(t, n) {
    this.dep = new hr(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ie(t), this._value = n ? t : st(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || qt(t) || Pn(t);
    t = l ? t : Ie(t), bt(t, n) && (this._rawValue = t, this._value = l ? t : st(t), this.dep.trigger());
  }
}
function ef(e) {
  e.dep && e.dep.trigger();
}
function h(e) {
  return lt(e) ? e.value : e;
}
function Qe(e) {
  return Oe(e) ? e() : h(e);
}
const tf = {
  get: (e, t, n) => t === "__v_raw" ? e : h(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const o = e[t];
    return lt(o) && !lt(n) ? (o.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function yu(e) {
  return xn(e) ? e : new Proxy(e, tf);
}
class nf {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new hr(), { get: l, set: o } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = o;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function bu(e) {
  return new nf(e);
}
function Fn(e) {
  const t = ye(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = wu(e, n);
  return t;
}
class lf {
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
    return qd(Ie(this._object), this._key);
  }
}
class of {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function rf(e, t, n) {
  return lt(e) ? e : Oe(e) ? new of(e) : Ne(e) && arguments.length > 1 ? wu(e, t, n) : M(e);
}
function wu(e, t, n) {
  const l = e[t];
  return lt(l) ? l : new lf(e, t, n);
}
class af {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new hr(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Zl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ke !== this)
      return lu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return iu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function sf(e, t, n = !1) {
  let l, o;
  return Oe(e) ? l = e : (l = e.get, o = e.set), new af(l, o, n);
}
const bo = {}, zo = /* @__PURE__ */ new WeakMap();
let Kn;
function uf(e, t = !1, n = Kn) {
  if (n) {
    let l = zo.get(n);
    l || zo.set(n, l = []), l.push(e);
  }
}
function cf(e, t, n = De) {
  const { immediate: l, deep: o, once: r, scheduler: i, augmentJob: a, call: s } = n, c = (C) => o ? C : qt(C) || o === !1 || o === 0 ? rn(C, 1) : rn(C);
  let u, d, p, f, v = !1, y = !1;
  if (lt(e) ? (d = () => e.value, v = qt(e)) : xn(e) ? (d = () => c(e), v = !0) : ye(e) ? (y = !0, v = e.some((C) => xn(C) || qt(C)), d = () => e.map((C) => {
    if (lt(C))
      return C.value;
    if (xn(C))
      return c(C);
    if (Oe(C))
      return s ? s(C, 2) : C();
  })) : Oe(e) ? t ? d = s ? () => s(e, 2) : e : d = () => {
    if (p) {
      un();
      try {
        p();
      } finally {
        cn();
      }
    }
    const C = Kn;
    Kn = u;
    try {
      return s ? s(e, 3, [f]) : e(f);
    } finally {
      Kn = C;
    }
  } : d = Zt, t && o) {
    const C = d, R = o === !0 ? 1 / 0 : o;
    d = () => rn(C(), R);
  }
  const _ = El(), g = () => {
    u.stop(), _ && _.active && Ui(_.effects, u);
  };
  if (r && t) {
    const C = t;
    t = (...R) => {
      C(...R), g();
    };
  }
  let b = y ? new Array(e.length).fill(bo) : bo;
  const m = (C) => {
    if (!(!(u.flags & 1) || !u.dirty && !C))
      if (t) {
        const R = u.run();
        if (o || v || (y ? R.some((I, q) => bt(I, b[q])) : bt(R, b))) {
          p && p();
          const I = Kn;
          Kn = u;
          try {
            const q = [
              R,
              // pass undefined as the old value when it's changed for the first time
              b === bo ? void 0 : y && b[0] === bo ? [] : b,
              f
            ];
            b = R, s ? s(t, 3, q) : (
              // @ts-expect-error
              t(...q)
            );
          } finally {
            Kn = I;
          }
        }
      } else
        u.run();
  };
  return a && a(m), u = new tu(d), u.scheduler = i ? () => i(m, !1) : m, f = (C) => uf(C, !1, u), p = u.onStop = () => {
    const C = zo.get(u);
    if (C) {
      if (s)
        s(C, 4);
      else
        for (const R of C) R();
      zo.delete(u);
    }
  }, t ? l ? m(!0) : b = u.run() : i ? i(m.bind(null, !0), !0) : u.run(), g.pause = u.pause.bind(u), g.resume = u.resume.bind(u), g.stop = g, g;
}
function rn(e, t = 1 / 0, n) {
  if (t <= 0 || !Ne(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, lt(e))
    rn(e.value, t, n);
  else if (ye(e))
    for (let l = 0; l < e.length; l++)
      rn(e[l], t, n);
  else if (kl(e) || pl(e))
    e.forEach((l) => {
      rn(l, t, n);
    });
  else if (Gs(e)) {
    for (const l in e)
      rn(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && rn(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function po(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (o) {
    br(o, t, n);
  }
}
function Kt(e, t, n, l) {
  if (Oe(e)) {
    const o = po(e, t, n, l);
    return o && zs(o) && o.catch((r) => {
      br(r, t, n);
    }), o;
  }
  if (ye(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(Kt(e[r], t, n, l));
    return o;
  }
}
function br(e, t, n, l = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: i } = t && t.appContext.config || De;
  if (t) {
    let a = t.parent;
    const s = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const u = a.ec;
      if (u) {
        for (let d = 0; d < u.length; d++)
          if (u[d](e, s, c) === !1)
            return;
      }
      a = a.parent;
    }
    if (r) {
      un(), po(r, null, 10, [
        e,
        s,
        c
      ]), cn();
      return;
    }
  }
  df(e, n, o, l, i);
}
function df(e, t, n, l = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const wt = [];
let Yt = -1;
const vl = [];
let wn = null, sl = 0;
const Cu = /* @__PURE__ */ Promise.resolve();
let Wo = null;
function He(e) {
  const t = Wo || Cu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ff(e) {
  let t = Yt + 1, n = wt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, o = wt[l], r = eo(o);
    r < e || r === e && o.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Yi(e) {
  if (!(e.flags & 1)) {
    const t = eo(e), n = wt[wt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= eo(n) ? wt.push(e) : wt.splice(ff(t), 0, e), e.flags |= 1, _u();
  }
}
function _u() {
  Wo || (Wo = Cu.then(Su));
}
function pf(e) {
  ye(e) ? vl.push(...e) : wn && e.id === -1 ? wn.splice(sl + 1, 0, e) : e.flags & 1 || (vl.push(e), e.flags |= 1), _u();
}
function Ta(e, t, n = Yt + 1) {
  for (; n < wt.length; n++) {
    const l = wt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      wt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function xu(e) {
  if (vl.length) {
    const t = [...new Set(vl)].sort(
      (n, l) => eo(n) - eo(l)
    );
    if (vl.length = 0, wn) {
      wn.push(...t);
      return;
    }
    for (wn = t, sl = 0; sl < wn.length; sl++) {
      const n = wn[sl];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    wn = null, sl = 0;
  }
}
const eo = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Su(e) {
  try {
    for (Yt = 0; Yt < wt.length; Yt++) {
      const t = wt[Yt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), po(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Yt < wt.length; Yt++) {
      const t = wt[Yt];
      t && (t.flags &= -2);
    }
    Yt = -1, wt.length = 0, xu(), Wo = null, (wt.length || vl.length) && Su();
  }
}
let ut = null, ku = null;
function Go(e) {
  const t = ut;
  return ut = e, ku = e && e.type.__scopeId || null, t;
}
function $(e, t = ut, n) {
  if (!t || e._n)
    return e;
  const l = (...o) => {
    l._d && Xo(-1);
    const r = Go(t);
    let i;
    try {
      i = e(...o);
    } finally {
      Go(r), l._d && Xo(1);
    }
    return i;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function Ct(e, t) {
  if (ut === null)
    return e;
  const n = Ar(ut), l = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, i, a, s = De] = t[o];
    r && (Oe(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && rn(i), l.push({
      dir: r,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: a,
      modifiers: s
    }));
  }
  return e;
}
function Bn(e, t, n, l) {
  const o = e.dirs, r = t && t.dirs;
  for (let i = 0; i < o.length; i++) {
    const a = o[i];
    r && (a.oldValue = r[i].value);
    let s = a.dir[l];
    s && (un(), Kt(s, n, 8, [
      e.el,
      a,
      e,
      t
    ]), cn());
  }
}
const Eu = Symbol("_vte"), vf = (e) => e.__isTeleport, zl = (e) => e && (e.disabled || e.disabled === ""), Ia = (e) => e && (e.defer || e.defer === ""), Ra = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Fa = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, gi = (e, t) => {
  const n = e && e.to;
  return Ye(n) ? t ? t(n) : null : n;
}, Ou = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, o, r, i, a, s, c) {
    const {
      mc: u,
      pc: d,
      pbc: p,
      o: { insert: f, querySelector: v, createText: y, createComment: _ }
    } = c, g = zl(t.props);
    let { shapeFlag: b, children: m, dynamicChildren: C } = t;
    if (e == null) {
      const R = t.el = y(""), I = t.anchor = y("");
      f(R, n, l), f(I, n, l);
      const q = (O, te) => {
        b & 16 && u(
          m,
          O,
          te,
          o,
          r,
          i,
          a,
          s
        );
      }, U = () => {
        const O = t.target = gi(t.props, v), te = Au(O, t, y, f);
        O && (i !== "svg" && Ra(O) ? i = "svg" : i !== "mathml" && Fa(O) && (i = "mathml"), o && o.isCE && (o.ce._teleportTargets || (o.ce._teleportTargets = /* @__PURE__ */ new Set())).add(O), g || (q(O, te), Fo(t, !1)));
      };
      g && (q(n, I), Fo(t, !0)), Ia(t.props) ? (t.el.__isMounted = !1, gt(() => {
        U(), delete t.el.__isMounted;
      }, r)) : U();
    } else {
      if (Ia(t.props) && e.el.__isMounted === !1) {
        gt(() => {
          Ou.process(
            e,
            t,
            n,
            l,
            o,
            r,
            i,
            a,
            s,
            c
          );
        }, r);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const R = t.anchor = e.anchor, I = t.target = e.target, q = t.targetAnchor = e.targetAnchor, U = zl(e.props), O = U ? n : I, te = U ? R : q;
      if (i === "svg" || Ra(I) ? i = "svg" : (i === "mathml" || Fa(I)) && (i = "mathml"), C ? (p(
        e.dynamicChildren,
        C,
        O,
        o,
        r,
        i,
        a
      ), ta(e, t, !0)) : s || d(
        e,
        t,
        O,
        te,
        o,
        r,
        i,
        a,
        !1
      ), g)
        U ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : wo(
          t,
          n,
          R,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ce = t.target = gi(
          t.props,
          v
        );
        ce && wo(
          t,
          ce,
          null,
          c,
          0
        );
      } else U && wo(
        t,
        I,
        q,
        c,
        1
      );
      Fo(t, g);
    }
  },
  remove(e, t, n, { um: l, o: { remove: o } }, r) {
    const {
      shapeFlag: i,
      children: a,
      anchor: s,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: p
    } = e;
    if (d && (o(c), o(u)), r && o(s), i & 16) {
      const f = r || !zl(p);
      for (let v = 0; v < a.length; v++) {
        const y = a[v];
        l(
          y,
          t,
          n,
          f,
          !!y.dynamicChildren
        );
      }
    }
  },
  move: wo,
  hydrate: hf
};
function wo(e, t, n, { o: { insert: l }, m: o }, r = 2) {
  r === 0 && l(e.targetAnchor, t, n);
  const { el: i, anchor: a, shapeFlag: s, children: c, props: u } = e, d = r === 2;
  if (d && l(i, t, n), (!d || zl(u)) && s & 16)
    for (let p = 0; p < c.length; p++)
      o(
        c[p],
        t,
        n,
        2
      );
  d && l(a, t, n);
}
function hf(e, t, n, l, o, r, {
  o: { nextSibling: i, parentNode: a, querySelector: s, insert: c, createText: u }
}, d) {
  function p(y, _, g, b) {
    _.anchor = d(
      i(y),
      _,
      a(y),
      n,
      l,
      o,
      r
    ), _.targetStart = g, _.targetAnchor = b;
  }
  const f = t.target = gi(
    t.props,
    s
  ), v = zl(t.props);
  if (f) {
    const y = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (v)
        p(
          e,
          t,
          y,
          y && i(y)
        );
      else {
        t.anchor = i(e);
        let _ = y;
        for (; _; ) {
          if (_ && _.nodeType === 8) {
            if (_.data === "teleport start anchor")
              t.targetStart = _;
            else if (_.data === "teleport anchor") {
              t.targetAnchor = _, f._lpa = t.targetAnchor && i(t.targetAnchor);
              break;
            }
          }
          _ = i(_);
        }
        t.targetAnchor || Au(f, t, u, c), d(
          y && i(y),
          t,
          f,
          n,
          l,
          o,
          r
        );
      }
    Fo(t, v);
  } else v && t.shapeFlag & 16 && p(e, t, e, i(e));
  return t.anchor && i(t.anchor);
}
const mf = Ou;
function Fo(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, o;
    for (t ? (l = e.el, o = e.anchor) : (l = e.targetStart, o = e.targetAnchor); l && l !== o; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function Au(e, t, n, l) {
  const o = t.targetStart = n(""), r = t.targetAnchor = n("");
  return o[Eu] = r, e && (l(o, e), l(r, e)), r;
}
const zn = Symbol("_leaveCb"), Co = Symbol("_enterCb");
function gf() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Xe(() => {
    e.isMounted = !0;
  }), Pt(() => {
    e.isUnmounting = !0;
  }), e;
}
const It = [Function, Array], yf = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: It,
  onEnter: It,
  onAfterEnter: It,
  onEnterCancelled: It,
  // leave
  onBeforeLeave: It,
  onLeave: It,
  onAfterLeave: It,
  onLeaveCancelled: It,
  // appear
  onBeforeAppear: It,
  onAppear: It,
  onAfterAppear: It,
  onAppearCancelled: It
};
function bf(e, t) {
  const { leavingVNodes: n } = e;
  let l = n.get(t.type);
  return l || (l = /* @__PURE__ */ Object.create(null), n.set(t.type, l)), l;
}
function yi(e, t, n, l, o) {
  const {
    appear: r,
    mode: i,
    persisted: a = !1,
    onBeforeEnter: s,
    onEnter: c,
    onAfterEnter: u,
    onEnterCancelled: d,
    onBeforeLeave: p,
    onLeave: f,
    onAfterLeave: v,
    onLeaveCancelled: y,
    onBeforeAppear: _,
    onAppear: g,
    onAfterAppear: b,
    onAppearCancelled: m
  } = t, C = String(e.key), R = bf(n, e), I = (O, te) => {
    O && Kt(
      O,
      l,
      9,
      te
    );
  }, q = (O, te) => {
    const ce = te[1];
    I(O, te), ye(O) ? O.every((X) => X.length <= 1) && ce() : O.length <= 1 && ce();
  }, U = {
    mode: i,
    persisted: a,
    beforeEnter(O) {
      let te = s;
      if (!n.isMounted)
        if (r)
          te = _ || s;
        else
          return;
      O[zn] && O[zn](
        !0
        /* cancelled */
      );
      const ce = R[C];
      ce && ul(e, ce) && ce.el[zn] && ce.el[zn](), I(te, [O]);
    },
    enter(O) {
      let te = c, ce = u, X = d;
      if (!n.isMounted)
        if (r)
          te = g || c, ce = b || u, X = m || d;
        else
          return;
      let pe = !1;
      const le = O[Co] = (ne) => {
        pe || (pe = !0, ne ? I(X, [O]) : I(ce, [O]), U.delayedLeave && U.delayedLeave(), O[Co] = void 0);
      };
      te ? q(te, [O, le]) : le();
    },
    leave(O, te) {
      const ce = String(e.key);
      if (O[Co] && O[Co](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return te();
      I(p, [O]);
      let X = !1;
      const pe = O[zn] = (le) => {
        X || (X = !0, te(), le ? I(y, [O]) : I(v, [O]), O[zn] = void 0, R[ce] === e && delete R[ce]);
      };
      R[ce] = e, f ? q(f, [O, pe]) : pe();
    },
    clone(O) {
      return yi(
        O,
        t,
        n,
        l
      );
    }
  };
  return U;
}
function to(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, to(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Pu(e, t = !1, n) {
  let l = [], o = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    const a = n == null ? i.key : String(n) + String(i.key != null ? i.key : r);
    i.type === de ? (i.patchFlag & 128 && o++, l = l.concat(
      Pu(i.children, t, a)
    )) : (t || i.type !== zt) && l.push(a != null ? Tn(i, { key: a }) : i);
  }
  if (o > 1)
    for (let r = 0; r < l.length; r++)
      l[r].patchFlag = -2;
  return l;
}
// @__NO_SIDE_EFFECTS__
function be(e, t) {
  return Oe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ot({ name: e.name }, t, { setup: e })
  ) : e;
}
function wr() {
  const e = rt();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function $u(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Jo = /* @__PURE__ */ new WeakMap();
function Wl(e, t, n, l, o = !1) {
  if (ye(e)) {
    e.forEach(
      (v, y) => Wl(
        v,
        t && (ye(t) ? t[y] : t),
        n,
        l,
        o
      )
    );
    return;
  }
  if (hl(l) && !o) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && Wl(e, t, n, l.component.subTree);
    return;
  }
  const r = l.shapeFlag & 4 ? Ar(l.component) : l.el, i = o ? null : r, { i: a, r: s } = e, c = t && t.r, u = a.refs === De ? a.refs = {} : a.refs, d = a.setupState, p = Ie(d), f = d === De ? Ks : (v) => Ve(p, v);
  if (c != null && c !== s) {
    if (qa(t), Ye(c))
      u[c] = null, f(c) && (d[c] = null);
    else if (lt(c)) {
      c.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (Oe(s))
    po(s, a, 12, [i, u]);
  else {
    const v = Ye(s), y = lt(s);
    if (v || y) {
      const _ = () => {
        if (e.f) {
          const g = v ? f(s) ? d[s] : u[s] : s.value;
          if (o)
            ye(g) && Ui(g, r);
          else if (ye(g))
            g.includes(r) || g.push(r);
          else if (v)
            u[s] = [r], f(s) && (d[s] = u[s]);
          else {
            const b = [r];
            s.value = b, e.k && (u[e.k] = b);
          }
        } else v ? (u[s] = i, f(s) && (d[s] = i)) : y && (s.value = i, e.k && (u[e.k] = i));
      };
      if (i) {
        const g = () => {
          _(), Jo.delete(e);
        };
        g.id = -1, Jo.set(e, g), gt(g, n);
      } else
        qa(e), _();
    }
  }
}
function qa(e) {
  const t = Jo.get(e);
  t && (t.flags |= 8, Jo.delete(e));
}
vr().requestIdleCallback;
vr().cancelIdleCallback;
const hl = (e) => !!e.type.__asyncLoader, Tu = (e) => e.type.__isKeepAlive;
function Xi(e, t) {
  Iu(e, "a", t);
}
function Zi(e, t) {
  Iu(e, "da", t);
}
function Iu(e, t, n = pt) {
  const l = e.__wdc || (e.__wdc = () => {
    let o = n;
    for (; o; ) {
      if (o.isDeactivated)
        return;
      o = o.parent;
    }
    return e();
  });
  if (Cr(t, l, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      Tu(o.parent.vnode) && wf(l, t, n, o), o = o.parent;
  }
}
function wf(e, t, n, l) {
  const o = Cr(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  $t(() => {
    Ui(l[t], o);
  }, n);
}
function Cr(e, t, n = pt, l = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...i) => {
      un();
      const a = ho(n), s = Kt(t, n, e, i);
      return a(), cn(), s;
    });
    return l ? o.unshift(r) : o.push(r), r;
  }
}
const hn = (e) => (t, n = pt) => {
  (!oo || e === "sp") && Cr(e, (...l) => t(...l), n);
}, Ru = hn("bm"), Xe = hn("m"), _r = hn(
  "bu"
), $n = hn("u"), Pt = hn(
  "bum"
), $t = hn("um"), Cf = hn(
  "sp"
), _f = hn("rtg"), xf = hn("rtc");
function Sf(e, t = pt) {
  Cr("ec", e, t);
}
const kf = "components", Fu = Symbol.for("v-ndc");
function xr(e) {
  return Ye(e) ? Ef(kf, e, !1) || e : e || Fu;
}
function Ef(e, t, n = !0, l = !1) {
  const o = ut || pt;
  if (o) {
    const r = o.type;
    {
      const a = pp(
        r,
        !1
      );
      if (a && (a === t || a === St(t) || a === pr(St(t))))
        return r;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ma(o[e] || r[e], t) || // global registration
      Ma(o.appContext[e], t)
    );
    return !i && l ? r : i;
  }
}
function Ma(e, t) {
  return e && (e[t] || e[St(t)] || e[pr(St(t))]);
}
function Le(e, t, n, l) {
  let o;
  const r = n, i = ye(e);
  if (i || Ye(e)) {
    const a = i && xn(e);
    let s = !1, c = !1;
    a && (s = !qt(e), c = Pn(e), e = mr(e)), o = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      o[u] = t(
        s ? c ? Ko(st(e[u])) : st(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let a = 0; a < e; a++)
      o[a] = t(a + 1, a, void 0, r);
  } else if (Ne(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (a, s) => t(a, s, void 0, r)
      );
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let s = 0, c = a.length; s < c; s++) {
        const u = a[s];
        o[s] = t(e[u], u, s, r);
      }
    }
  else
    o = [];
  return o;
}
function ae(e, t, n = {}, l, o) {
  if (ut.ce || ut.parent && hl(ut.parent) && ut.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), w(), K(
      de,
      null,
      [N("slot", n, l && l())],
      c ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), w();
  const i = r && qu(r(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  i && i.key, s = K(
    de,
    {
      key: (a && !Ht(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!i && l ? "_fb" : "")
    },
    i || (l ? l() : []),
    i && e._ === 1 ? 64 : -2
  );
  return s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), r && r._c && (r._d = !0), s;
}
function qu(e) {
  return e.some((t) => lo(t) ? !(t.type === zt || t.type === de && !qu(t.children)) : !0) ? e : null;
}
function Of(e, t) {
  const n = {};
  for (const l in e)
    n[Ul(l)] = e[l];
  return n;
}
const bi = (e) => e ? nc(e) ? Ar(e) : bi(e.parent) : null, Gl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ot(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => bi(e.parent),
    $root: (e) => bi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Vu(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Yi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = He.bind(e.proxy)),
    $watch: (e) => Yf.bind(e)
  })
), Kr = (e, t) => e !== De && !e.__isScriptSetup && Ve(e, t), Af = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: o, props: r, accessCache: i, type: a, appContext: s } = e;
    let c;
    if (t[0] !== "$") {
      const f = i[t];
      if (f !== void 0)
        switch (f) {
          case 1:
            return l[t];
          case 2:
            return o[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (Kr(l, t))
          return i[t] = 1, l[t];
        if (o !== De && Ve(o, t))
          return i[t] = 2, o[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Ve(c, t)
        )
          return i[t] = 3, r[t];
        if (n !== De && Ve(n, t))
          return i[t] = 4, n[t];
        wi && (i[t] = 0);
      }
    }
    const u = Gl[t];
    let d, p;
    if (u)
      return t === "$attrs" && ft(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== De && Ve(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      p = s.config.globalProperties, Ve(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: o, ctx: r } = e;
    return Kr(o, t) ? (o[t] = n, !0) : l !== De && Ve(l, t) ? (l[t] = n, !0) : Ve(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: o, propsOptions: r, type: i }
  }, a) {
    let s, c;
    return !!(n[a] || e !== De && a[0] !== "$" && Ve(e, a) || Kr(t, a) || (s = r[0]) && Ve(s, a) || Ve(l, a) || Ve(Gl, a) || Ve(o.config.globalProperties, a) || (c = i.__cssModules) && c[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ve(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Pf() {
  return Mu().slots;
}
function Sr() {
  return Mu().attrs;
}
function Mu(e) {
  const t = rt();
  return t.setupContext || (t.setupContext = oc(t));
}
function no(e) {
  return ye(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function $f(e, t) {
  const n = no(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let o = n[l];
    o ? ye(o) || Oe(o) ? o = n[l] = { type: o, default: t[l] } : o.default = t[l] : o === null && (o = n[l] = { default: t[l] }), o && t[`__skip_${l}`] && (o.skipFactory = !0);
  }
  return n;
}
function kt(e, t) {
  return !e || !t ? e || t : ye(e) && ye(t) ? e.concat(t) : ot({}, no(e), no(t));
}
let wi = !0;
function Tf(e) {
  const t = Vu(e), n = e.proxy, l = e.ctx;
  wi = !1, t.beforeCreate && Da(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: r,
    methods: i,
    watch: a,
    provide: s,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: p,
    beforeUpdate: f,
    updated: v,
    activated: y,
    deactivated: _,
    beforeDestroy: g,
    beforeUnmount: b,
    destroyed: m,
    unmounted: C,
    render: R,
    renderTracked: I,
    renderTriggered: q,
    errorCaptured: U,
    serverPrefetch: O,
    // public API
    expose: te,
    inheritAttrs: ce,
    // assets
    components: X,
    directives: pe,
    filters: le
  } = t;
  if (c && If(c, l, null), i)
    for (const k in i) {
      const T = i[k];
      Oe(T) && (l[k] = T.bind(n));
    }
  if (o) {
    const k = o.call(n, n);
    Ne(k) && (e.data = Ol(k));
  }
  if (wi = !0, r)
    for (const k in r) {
      const T = r[k], Y = Oe(T) ? T.bind(n, n) : Oe(T.get) ? T.get.bind(n, n) : Zt, j = !Oe(T) && Oe(T.set) ? T.set.bind(n) : Zt, Ce = P({
        get: Y,
        set: j
      });
      Object.defineProperty(l, k, {
        enumerable: !0,
        configurable: !0,
        get: () => Ce.value,
        set: (Ee) => Ce.value = Ee
      });
    }
  if (a)
    for (const k in a)
      Du(a[k], l, n, k);
  if (s) {
    const k = Oe(s) ? s.call(n) : s;
    Reflect.ownKeys(k).forEach((T) => {
      kr(T, k[T]);
    });
  }
  u && Da(u, e, "c");
  function D(k, T) {
    ye(T) ? T.forEach((Y) => k(Y.bind(n))) : T && k(T.bind(n));
  }
  if (D(Ru, d), D(Xe, p), D(_r, f), D($n, v), D(Xi, y), D(Zi, _), D(Sf, U), D(xf, I), D(_f, q), D(Pt, b), D($t, C), D(Cf, O), ye(te))
    if (te.length) {
      const k = e.exposed || (e.exposed = {});
      te.forEach((T) => {
        Object.defineProperty(k, T, {
          get: () => n[T],
          set: (Y) => n[T] = Y,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === Zt && (e.render = R), ce != null && (e.inheritAttrs = ce), X && (e.components = X), pe && (e.directives = pe), O && $u(e);
}
function If(e, t, n = Zt) {
  ye(e) && (e = Ci(e));
  for (const l in e) {
    const o = e[l];
    let r;
    Ne(o) ? "default" in o ? r = Sn(
      o.from || l,
      o.default,
      !0
    ) : r = Sn(o.from || l) : r = Sn(o), lt(r) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (i) => r.value = i
    }) : t[l] = r;
  }
}
function Da(e, t, n) {
  Kt(
    ye(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Du(e, t, n, l) {
  let o = l.includes(".") ? Yu(n, l) : () => n[l];
  if (Ye(e)) {
    const r = t[e];
    Oe(r) && fe(o, r);
  } else if (Oe(e))
    fe(o, e.bind(n));
  else if (Ne(e))
    if (ye(e))
      e.forEach((r) => Du(r, t, n, l));
    else {
      const r = Oe(e.handler) ? e.handler.bind(n) : t[e.handler];
      Oe(r) && fe(o, r, e);
    }
}
function Vu(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: o,
    optionsCache: r,
    config: { optionMergeStrategies: i }
  } = e.appContext, a = r.get(t);
  let s;
  return a ? s = a : !o.length && !n && !l ? s = t : (s = {}, o.length && o.forEach(
    (c) => Yo(s, c, i, !0)
  ), Yo(s, t, i)), Ne(t) && r.set(t, s), s;
}
function Yo(e, t, n, l = !1) {
  const { mixins: o, extends: r } = t;
  r && Yo(e, r, n, !0), o && o.forEach(
    (i) => Yo(e, i, n, !0)
  );
  for (const i in t)
    if (!(l && i === "expose")) {
      const a = Rf[i] || n && n[i];
      e[i] = a ? a(e[i], t[i]) : t[i];
    }
  return e;
}
const Rf = {
  data: Va,
  props: La,
  emits: La,
  // objects
  methods: Bl,
  computed: Bl,
  // lifecycle
  beforeCreate: mt,
  created: mt,
  beforeMount: mt,
  mounted: mt,
  beforeUpdate: mt,
  updated: mt,
  beforeDestroy: mt,
  beforeUnmount: mt,
  destroyed: mt,
  unmounted: mt,
  activated: mt,
  deactivated: mt,
  errorCaptured: mt,
  serverPrefetch: mt,
  // assets
  components: Bl,
  directives: Bl,
  // watch
  watch: qf,
  // provide / inject
  provide: Va,
  inject: Ff
};
function Va(e, t) {
  return t ? e ? function() {
    return ot(
      Oe(e) ? e.call(this, this) : e,
      Oe(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ff(e, t) {
  return Bl(Ci(e), Ci(t));
}
function Ci(e) {
  if (ye(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function mt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Bl(e, t) {
  return e ? ot(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function La(e, t) {
  return e ? ye(e) && ye(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ot(
    /* @__PURE__ */ Object.create(null),
    no(e),
    no(t ?? {})
  ) : t;
}
function qf(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = ot(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = mt(e[l], t[l]);
  return n;
}
function Lu() {
  return {
    app: null,
    config: {
      isNativeTag: Ks,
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
let Mf = 0;
function Df(e, t) {
  return function(l, o = null) {
    Oe(l) || (l = ot({}, l)), o != null && !Ne(o) && (o = null);
    const r = Lu(), i = /* @__PURE__ */ new WeakSet(), a = [];
    let s = !1;
    const c = r.app = {
      _uid: Mf++,
      _component: l,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: mp,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return i.has(u) || (u && Oe(u.install) ? (i.add(u), u.install(c, ...d)) : Oe(u) && (i.add(u), u(c, ...d))), c;
      },
      mixin(u) {
        return r.mixins.includes(u) || r.mixins.push(u), c;
      },
      component(u, d) {
        return d ? (r.components[u] = d, c) : r.components[u];
      },
      directive(u, d) {
        return d ? (r.directives[u] = d, c) : r.directives[u];
      },
      mount(u, d, p) {
        if (!s) {
          const f = c._ceVNode || N(l, o);
          return f.appContext = r, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(f, u, p), s = !0, c._container = u, u.__vue_app__ = c, Ar(f.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        s && (Kt(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return r.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = ml;
        ml = c;
        try {
          return u();
        } finally {
          ml = d;
        }
      }
    };
    return c;
  };
}
let ml = null;
function kr(e, t) {
  if (pt) {
    let n = pt.provides;
    const l = pt.parent && pt.parent.provides;
    l === n && (n = pt.provides = Object.create(l)), n[e] = t;
  }
}
function Sn(e, t, n = !1) {
  const l = rt();
  if (l || ml) {
    let o = ml ? ml._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && Oe(t) ? t.call(l && l.proxy) : t;
  }
}
const Bu = {}, Nu = () => Object.create(Bu), ju = (e) => Object.getPrototypeOf(e) === Bu;
function Vf(e, t, n, l = !1) {
  const o = {}, r = Nu();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Uu(e, t, o, r);
  for (const i in e.propsOptions[0])
    i in o || (o[i] = void 0);
  n ? e.props = l ? o : Zd(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function Lf(e, t, n, l) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: i }
  } = e, a = Ie(o), [s] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let p = u[d];
        if (Er(e.emitsOptions, p))
          continue;
        const f = t[p];
        if (s)
          if (Ve(r, p))
            f !== r[p] && (r[p] = f, c = !0);
          else {
            const v = St(p);
            o[v] = _i(
              s,
              a,
              v,
              f,
              e,
              !1
            );
          }
        else
          f !== r[p] && (r[p] = f, c = !0);
      }
    }
  } else {
    Uu(e, t, o, r) && (c = !0);
    let u;
    for (const d in a)
      (!t || // for camelCase
      !Ve(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = vn(d)) === d || !Ve(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[d] = _i(
        s,
        a,
        d,
        void 0,
        e,
        !0
      )) : delete o[d]);
    if (r !== a)
      for (const d in r)
        (!t || !Ve(t, d)) && (delete r[d], c = !0);
  }
  c && on(e.attrs, "set", "");
}
function Uu(e, t, n, l) {
  const [o, r] = e.propsOptions;
  let i = !1, a;
  if (t)
    for (let s in t) {
      if (jl(s))
        continue;
      const c = t[s];
      let u;
      o && Ve(o, u = St(s)) ? !r || !r.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : Er(e.emitsOptions, s) || (!(s in l) || c !== l[s]) && (l[s] = c, i = !0);
    }
  if (r) {
    const s = Ie(n), c = a || De;
    for (let u = 0; u < r.length; u++) {
      const d = r[u];
      n[d] = _i(
        o,
        s,
        d,
        c[d],
        e,
        !Ve(c, d)
      );
    }
  }
  return i;
}
function _i(e, t, n, l, o, r) {
  const i = e[n];
  if (i != null) {
    const a = Ve(i, "default");
    if (a && l === void 0) {
      const s = i.default;
      if (i.type !== Function && !i.skipFactory && Oe(s)) {
        const { propsDefaults: c } = o;
        if (n in c)
          l = c[n];
        else {
          const u = ho(o);
          l = c[n] = s.call(
            null,
            t
          ), u();
        }
      } else
        l = s;
      o.ce && o.ce._setProp(n, l);
    }
    i[
      0
      /* shouldCast */
    ] && (r && !a ? l = !1 : i[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === vn(n)) && (l = !0));
  }
  return l;
}
const Bf = /* @__PURE__ */ new WeakMap();
function Hu(e, t, n = !1) {
  const l = n ? Bf : t.propsCache, o = l.get(e);
  if (o)
    return o;
  const r = e.props, i = {}, a = [];
  let s = !1;
  if (!Oe(e)) {
    const u = (d) => {
      s = !0;
      const [p, f] = Hu(d, t, !0);
      ot(i, p), f && a.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!r && !s)
    return Ne(e) && l.set(e, fl), fl;
  if (ye(r))
    for (let u = 0; u < r.length; u++) {
      const d = St(r[u]);
      Ba(d) && (i[d] = De);
    }
  else if (r)
    for (const u in r) {
      const d = St(u);
      if (Ba(d)) {
        const p = r[u], f = i[d] = ye(p) || Oe(p) ? { type: p } : ot({}, p), v = f.type;
        let y = !1, _ = !0;
        if (ye(v))
          for (let g = 0; g < v.length; ++g) {
            const b = v[g], m = Oe(b) && b.name;
            if (m === "Boolean") {
              y = !0;
              break;
            } else m === "String" && (_ = !1);
          }
        else
          y = Oe(v) && v.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = y, f[
          1
          /* shouldCastTrue */
        ] = _, (y || Ve(f, "default")) && a.push(d);
      }
    }
  const c = [i, a];
  return Ne(e) && l.set(e, c), c;
}
function Ba(e) {
  return e[0] !== "$" && !jl(e);
}
const Qi = (e) => e === "_" || e === "_ctx" || e === "$stable", ea = (e) => ye(e) ? e.map(Xt) : [Xt(e)], Nf = (e, t, n) => {
  if (t._n)
    return t;
  const l = $((...o) => ea(t(...o)), n);
  return l._c = !1, l;
}, Ku = (e, t, n) => {
  const l = e._ctx;
  for (const o in e) {
    if (Qi(o)) continue;
    const r = e[o];
    if (Oe(r))
      t[o] = Nf(o, r, l);
    else if (r != null) {
      const i = ea(r);
      t[o] = () => i;
    }
  }
}, zu = (e, t) => {
  const n = ea(t);
  e.slots.default = () => n;
}, Wu = (e, t, n) => {
  for (const l in t)
    (n || !Qi(l)) && (e[l] = t[l]);
}, jf = (e, t, n) => {
  const l = e.slots = Nu();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Wu(l, t, n), n && Js(l, "_", o, !0)) : Ku(t, l);
  } else t && zu(e, t);
}, Uf = (e, t, n) => {
  const { vnode: l, slots: o } = e;
  let r = !0, i = De;
  if (l.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : Wu(o, t, n) : (r = !t.$stable, Ku(t, o)), i = t;
  } else t && (zu(e, t), i = { default: 1 });
  if (r)
    for (const a in o)
      !Qi(a) && i[a] == null && delete o[a];
}, gt = lp;
function Hf(e) {
  return Kf(e);
}
function Kf(e, t) {
  const n = vr();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: o,
    patchProp: r,
    createElement: i,
    createText: a,
    createComment: s,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: p,
    setScopeId: f = Zt,
    insertStaticContent: v
  } = e, y = (x, S, F, J = null, W = null, z = null, se = void 0, ie = null, oe = !!S.dynamicChildren) => {
    if (x === S)
      return;
    x && !ul(x, S) && (J = Se(x), Ee(x, W, z, !0), x = null), S.patchFlag === -2 && (oe = !1, S.dynamicChildren = null);
    const { type: G, ref: me, shapeFlag: ue } = S;
    switch (G) {
      case Or:
        _(x, S, F, J);
        break;
      case zt:
        g(x, S, F, J);
        break;
      case qo:
        x == null && b(S, F, J, se);
        break;
      case de:
        X(
          x,
          S,
          F,
          J,
          W,
          z,
          se,
          ie,
          oe
        );
        break;
      default:
        ue & 1 ? R(
          x,
          S,
          F,
          J,
          W,
          z,
          se,
          ie,
          oe
        ) : ue & 6 ? pe(
          x,
          S,
          F,
          J,
          W,
          z,
          se,
          ie,
          oe
        ) : (ue & 64 || ue & 128) && G.process(
          x,
          S,
          F,
          J,
          W,
          z,
          se,
          ie,
          oe,
          ht
        );
    }
    me != null && W ? Wl(me, x && x.ref, z, S || x, !S) : me == null && x && x.ref != null && Wl(x.ref, null, z, x, !0);
  }, _ = (x, S, F, J) => {
    if (x == null)
      l(
        S.el = a(S.children),
        F,
        J
      );
    else {
      const W = S.el = x.el;
      S.children !== x.children && c(W, S.children);
    }
  }, g = (x, S, F, J) => {
    x == null ? l(
      S.el = s(S.children || ""),
      F,
      J
    ) : S.el = x.el;
  }, b = (x, S, F, J) => {
    [x.el, x.anchor] = v(
      x.children,
      S,
      F,
      J,
      x.el,
      x.anchor
    );
  }, m = ({ el: x, anchor: S }, F, J) => {
    let W;
    for (; x && x !== S; )
      W = p(x), l(x, F, J), x = W;
    l(S, F, J);
  }, C = ({ el: x, anchor: S }) => {
    let F;
    for (; x && x !== S; )
      F = p(x), o(x), x = F;
    o(S);
  }, R = (x, S, F, J, W, z, se, ie, oe) => {
    S.type === "svg" ? se = "svg" : S.type === "math" && (se = "mathml"), x == null ? I(
      S,
      F,
      J,
      W,
      z,
      se,
      ie,
      oe
    ) : O(
      x,
      S,
      W,
      z,
      se,
      ie,
      oe
    );
  }, I = (x, S, F, J, W, z, se, ie) => {
    let oe, G;
    const { props: me, shapeFlag: ue, transition: ge, dirs: he } = x;
    if (oe = x.el = i(
      x.type,
      z,
      me && me.is,
      me
    ), ue & 8 ? u(oe, x.children) : ue & 16 && U(
      x.children,
      oe,
      null,
      J,
      W,
      zr(x, z),
      se,
      ie
    ), he && Bn(x, null, J, "created"), q(oe, x, x.scopeId, se, J), me) {
      for (const Q in me)
        Q !== "value" && !jl(Q) && r(oe, Q, null, me[Q], z, J);
      "value" in me && r(oe, "value", null, me.value, z), (G = me.onVnodeBeforeMount) && Gt(G, J, x);
    }
    he && Bn(x, null, J, "beforeMount");
    const B = zf(W, ge);
    B && ge.beforeEnter(oe), l(oe, S, F), ((G = me && me.onVnodeMounted) || B || he) && gt(() => {
      G && Gt(G, J, x), B && ge.enter(oe), he && Bn(x, null, J, "mounted");
    }, W);
  }, q = (x, S, F, J, W) => {
    if (F && f(x, F), J)
      for (let z = 0; z < J.length; z++)
        f(x, J[z]);
    if (W) {
      let z = W.subTree;
      if (S === z || Qu(z.type) && (z.ssContent === S || z.ssFallback === S)) {
        const se = W.vnode;
        q(
          x,
          se,
          se.scopeId,
          se.slotScopeIds,
          W.parent
        );
      }
    }
  }, U = (x, S, F, J, W, z, se, ie, oe = 0) => {
    for (let G = oe; G < x.length; G++) {
      const me = x[G] = ie ? Cn(x[G]) : Xt(x[G]);
      y(
        null,
        me,
        S,
        F,
        J,
        W,
        z,
        se,
        ie
      );
    }
  }, O = (x, S, F, J, W, z, se) => {
    const ie = S.el = x.el;
    let { patchFlag: oe, dynamicChildren: G, dirs: me } = S;
    oe |= x.patchFlag & 16;
    const ue = x.props || De, ge = S.props || De;
    let he;
    if (F && Nn(F, !1), (he = ge.onVnodeBeforeUpdate) && Gt(he, F, S, x), me && Bn(S, x, F, "beforeUpdate"), F && Nn(F, !0), (ue.innerHTML && ge.innerHTML == null || ue.textContent && ge.textContent == null) && u(ie, ""), G ? te(
      x.dynamicChildren,
      G,
      ie,
      F,
      J,
      zr(S, W),
      z
    ) : se || T(
      x,
      S,
      ie,
      null,
      F,
      J,
      zr(S, W),
      z,
      !1
    ), oe > 0) {
      if (oe & 16)
        ce(ie, ue, ge, F, W);
      else if (oe & 2 && ue.class !== ge.class && r(ie, "class", null, ge.class, W), oe & 4 && r(ie, "style", ue.style, ge.style, W), oe & 8) {
        const B = S.dynamicProps;
        for (let Q = 0; Q < B.length; Q++) {
          const re = B[Q], ve = ue[re], ke = ge[re];
          (ke !== ve || re === "value") && r(ie, re, ve, ke, W, F);
        }
      }
      oe & 1 && x.children !== S.children && u(ie, S.children);
    } else !se && G == null && ce(ie, ue, ge, F, W);
    ((he = ge.onVnodeUpdated) || me) && gt(() => {
      he && Gt(he, F, S, x), me && Bn(S, x, F, "updated");
    }, J);
  }, te = (x, S, F, J, W, z, se) => {
    for (let ie = 0; ie < S.length; ie++) {
      const oe = x[ie], G = S[ie], me = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oe.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oe.type === de || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ul(oe, G) || // - In the case of a component, it could contain anything.
        oe.shapeFlag & 198) ? d(oe.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          F
        )
      );
      y(
        oe,
        G,
        me,
        null,
        J,
        W,
        z,
        se,
        !0
      );
    }
  }, ce = (x, S, F, J, W) => {
    if (S !== F) {
      if (S !== De)
        for (const z in S)
          !jl(z) && !(z in F) && r(
            x,
            z,
            S[z],
            null,
            W,
            J
          );
      for (const z in F) {
        if (jl(z)) continue;
        const se = F[z], ie = S[z];
        se !== ie && z !== "value" && r(x, z, ie, se, W, J);
      }
      "value" in F && r(x, "value", S.value, F.value, W);
    }
  }, X = (x, S, F, J, W, z, se, ie, oe) => {
    const G = S.el = x ? x.el : a(""), me = S.anchor = x ? x.anchor : a("");
    let { patchFlag: ue, dynamicChildren: ge, slotScopeIds: he } = S;
    he && (ie = ie ? ie.concat(he) : he), x == null ? (l(G, F, J), l(me, F, J), U(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      S.children || [],
      F,
      me,
      W,
      z,
      se,
      ie,
      oe
    )) : ue > 0 && ue & 64 && ge && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    x.dynamicChildren ? (te(
      x.dynamicChildren,
      ge,
      F,
      W,
      z,
      se,
      ie
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (S.key != null || W && S === W.subTree) && ta(
      x,
      S,
      !0
      /* shallow */
    )) : T(
      x,
      S,
      F,
      me,
      W,
      z,
      se,
      ie,
      oe
    );
  }, pe = (x, S, F, J, W, z, se, ie, oe) => {
    S.slotScopeIds = ie, x == null ? S.shapeFlag & 512 ? W.ctx.activate(
      S,
      F,
      J,
      se,
      oe
    ) : le(
      S,
      F,
      J,
      W,
      z,
      se,
      oe
    ) : ne(x, S, oe);
  }, le = (x, S, F, J, W, z, se) => {
    const ie = x.component = up(
      x,
      J,
      W
    );
    if (Tu(x) && (ie.ctx.renderer = ht), cp(ie, !1, se), ie.asyncDep) {
      if (W && W.registerDep(ie, D, se), !x.el) {
        const oe = ie.subTree = N(zt);
        g(null, oe, S, F), x.placeholder = oe.el;
      }
    } else
      D(
        ie,
        x,
        S,
        F,
        W,
        z,
        se
      );
  }, ne = (x, S, F) => {
    const J = S.component = x.component;
    if (tp(x, S, F))
      if (J.asyncDep && !J.asyncResolved) {
        k(J, S, F);
        return;
      } else
        J.next = S, J.update();
    else
      S.el = x.el, J.vnode = S;
  }, D = (x, S, F, J, W, z, se) => {
    const ie = () => {
      if (x.isMounted) {
        let { next: ue, bu: ge, u: he, parent: B, vnode: Q } = x;
        {
          const qe = Gu(x);
          if (qe) {
            ue && (ue.el = Q.el, k(x, ue, se)), qe.asyncDep.then(() => {
              x.isUnmounted || ie();
            });
            return;
          }
        }
        let re = ue, ve;
        Nn(x, !1), ue ? (ue.el = Q.el, k(x, ue, se)) : ue = Q, ge && Ro(ge), (ve = ue.props && ue.props.onVnodeBeforeUpdate) && Gt(ve, B, ue, Q), Nn(x, !0);
        const ke = ja(x), Te = x.subTree;
        x.subTree = ke, y(
          Te,
          ke,
          // parent may have changed if it's in a teleport
          d(Te.el),
          // anchor may have changed if it's in a fragment
          Se(Te),
          x,
          W,
          z
        ), ue.el = ke.el, re === null && np(x, ke.el), he && gt(he, W), (ve = ue.props && ue.props.onVnodeUpdated) && gt(
          () => Gt(ve, B, ue, Q),
          W
        );
      } else {
        let ue;
        const { el: ge, props: he } = S, { bm: B, m: Q, parent: re, root: ve, type: ke } = x, Te = hl(S);
        Nn(x, !1), B && Ro(B), !Te && (ue = he && he.onVnodeBeforeMount) && Gt(ue, re, S), Nn(x, !0);
        {
          ve.ce && // @ts-expect-error _def is private
          ve.ce._def.shadowRoot !== !1 && ve.ce._injectChildStyle(ke);
          const qe = x.subTree = ja(x);
          y(
            null,
            qe,
            F,
            J,
            x,
            W,
            z
          ), S.el = qe.el;
        }
        if (Q && gt(Q, W), !Te && (ue = he && he.onVnodeMounted)) {
          const qe = S;
          gt(
            () => Gt(ue, re, qe),
            W
          );
        }
        (S.shapeFlag & 256 || re && hl(re.vnode) && re.vnode.shapeFlag & 256) && x.a && gt(x.a, W), x.isMounted = !0, S = F = J = null;
      }
    };
    x.scope.on();
    const oe = x.effect = new tu(ie);
    x.scope.off();
    const G = x.update = oe.run.bind(oe), me = x.job = oe.runIfDirty.bind(oe);
    me.i = x, me.id = x.uid, oe.scheduler = () => Yi(me), Nn(x, !0), G();
  }, k = (x, S, F) => {
    S.component = x;
    const J = x.vnode.props;
    x.vnode = S, x.next = null, Lf(x, S.props, J, F), Uf(x, S.children, F), un(), Ta(x), cn();
  }, T = (x, S, F, J, W, z, se, ie, oe = !1) => {
    const G = x && x.children, me = x ? x.shapeFlag : 0, ue = S.children, { patchFlag: ge, shapeFlag: he } = S;
    if (ge > 0) {
      if (ge & 128) {
        j(
          G,
          ue,
          F,
          J,
          W,
          z,
          se,
          ie,
          oe
        );
        return;
      } else if (ge & 256) {
        Y(
          G,
          ue,
          F,
          J,
          W,
          z,
          se,
          ie,
          oe
        );
        return;
      }
    }
    he & 8 ? (me & 16 && ze(G, W, z), ue !== G && u(F, ue)) : me & 16 ? he & 16 ? j(
      G,
      ue,
      F,
      J,
      W,
      z,
      se,
      ie,
      oe
    ) : ze(G, W, z, !0) : (me & 8 && u(F, ""), he & 16 && U(
      ue,
      F,
      J,
      W,
      z,
      se,
      ie,
      oe
    ));
  }, Y = (x, S, F, J, W, z, se, ie, oe) => {
    x = x || fl, S = S || fl;
    const G = x.length, me = S.length, ue = Math.min(G, me);
    let ge;
    for (ge = 0; ge < ue; ge++) {
      const he = S[ge] = oe ? Cn(S[ge]) : Xt(S[ge]);
      y(
        x[ge],
        he,
        F,
        null,
        W,
        z,
        se,
        ie,
        oe
      );
    }
    G > me ? ze(
      x,
      W,
      z,
      !0,
      !1,
      ue
    ) : U(
      S,
      F,
      J,
      W,
      z,
      se,
      ie,
      oe,
      ue
    );
  }, j = (x, S, F, J, W, z, se, ie, oe) => {
    let G = 0;
    const me = S.length;
    let ue = x.length - 1, ge = me - 1;
    for (; G <= ue && G <= ge; ) {
      const he = x[G], B = S[G] = oe ? Cn(S[G]) : Xt(S[G]);
      if (ul(he, B))
        y(
          he,
          B,
          F,
          null,
          W,
          z,
          se,
          ie,
          oe
        );
      else
        break;
      G++;
    }
    for (; G <= ue && G <= ge; ) {
      const he = x[ue], B = S[ge] = oe ? Cn(S[ge]) : Xt(S[ge]);
      if (ul(he, B))
        y(
          he,
          B,
          F,
          null,
          W,
          z,
          se,
          ie,
          oe
        );
      else
        break;
      ue--, ge--;
    }
    if (G > ue) {
      if (G <= ge) {
        const he = ge + 1, B = he < me ? S[he].el : J;
        for (; G <= ge; )
          y(
            null,
            S[G] = oe ? Cn(S[G]) : Xt(S[G]),
            F,
            B,
            W,
            z,
            se,
            ie,
            oe
          ), G++;
      }
    } else if (G > ge)
      for (; G <= ue; )
        Ee(x[G], W, z, !0), G++;
    else {
      const he = G, B = G, Q = /* @__PURE__ */ new Map();
      for (G = B; G <= ge; G++) {
        const Ue = S[G] = oe ? Cn(S[G]) : Xt(S[G]);
        Ue.key != null && Q.set(Ue.key, G);
      }
      let re, ve = 0;
      const ke = ge - B + 1;
      let Te = !1, qe = 0;
      const We = new Array(ke);
      for (G = 0; G < ke; G++) We[G] = 0;
      for (G = he; G <= ue; G++) {
        const Ue = x[G];
        if (ve >= ke) {
          Ee(Ue, W, z, !0);
          continue;
        }
        let it;
        if (Ue.key != null)
          it = Q.get(Ue.key);
        else
          for (re = B; re <= ge; re++)
            if (We[re - B] === 0 && ul(Ue, S[re])) {
              it = re;
              break;
            }
        it === void 0 ? Ee(Ue, W, z, !0) : (We[it - B] = G + 1, it >= qe ? qe = it : Te = !0, y(
          Ue,
          S[it],
          F,
          null,
          W,
          z,
          se,
          ie,
          oe
        ), ve++);
      }
      const et = Te ? Wf(We) : fl;
      for (re = et.length - 1, G = ke - 1; G >= 0; G--) {
        const Ue = B + G, it = S[Ue], Lt = S[Ue + 1], H = Ue + 1 < me ? (
          // #13559, fallback to el placeholder for unresolved async component
          Lt.el || Lt.placeholder
        ) : J;
        We[G] === 0 ? y(
          null,
          it,
          F,
          H,
          W,
          z,
          se,
          ie,
          oe
        ) : Te && (re < 0 || G !== et[re] ? Ce(it, F, H, 2) : re--);
      }
    }
  }, Ce = (x, S, F, J, W = null) => {
    const { el: z, type: se, transition: ie, children: oe, shapeFlag: G } = x;
    if (G & 6) {
      Ce(x.component.subTree, S, F, J);
      return;
    }
    if (G & 128) {
      x.suspense.move(S, F, J);
      return;
    }
    if (G & 64) {
      se.move(x, S, F, ht);
      return;
    }
    if (se === de) {
      l(z, S, F);
      for (let ue = 0; ue < oe.length; ue++)
        Ce(oe[ue], S, F, J);
      l(x.anchor, S, F);
      return;
    }
    if (se === qo) {
      m(x, S, F);
      return;
    }
    if (J !== 2 && G & 1 && ie)
      if (J === 0)
        ie.beforeEnter(z), l(z, S, F), gt(() => ie.enter(z), W);
      else {
        const { leave: ue, delayLeave: ge, afterLeave: he } = ie, B = () => {
          x.ctx.isUnmounted ? o(z) : l(z, S, F);
        }, Q = () => {
          z._isLeaving && z[zn](
            !0
            /* cancelled */
          ), ue(z, () => {
            B(), he && he();
          });
        };
        ge ? ge(z, B, Q) : Q();
      }
    else
      l(z, S, F);
  }, Ee = (x, S, F, J = !1, W = !1) => {
    const {
      type: z,
      props: se,
      ref: ie,
      children: oe,
      dynamicChildren: G,
      shapeFlag: me,
      patchFlag: ue,
      dirs: ge,
      cacheIndex: he
    } = x;
    if (ue === -2 && (W = !1), ie != null && (un(), Wl(ie, null, F, x, !0), cn()), he != null && (S.renderCache[he] = void 0), me & 256) {
      S.ctx.deactivate(x);
      return;
    }
    const B = me & 1 && ge, Q = !hl(x);
    let re;
    if (Q && (re = se && se.onVnodeBeforeUnmount) && Gt(re, S, x), me & 6)
      Pe(x.component, F, J);
    else {
      if (me & 128) {
        x.suspense.unmount(F, J);
        return;
      }
      B && Bn(x, null, S, "beforeUnmount"), me & 64 ? x.type.remove(
        x,
        S,
        F,
        ht,
        J
      ) : G && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !G.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (z !== de || ue > 0 && ue & 64) ? ze(
        G,
        S,
        F,
        !1,
        !0
      ) : (z === de && ue & 384 || !W && me & 16) && ze(oe, S, F), J && Ze(x);
    }
    (Q && (re = se && se.onVnodeUnmounted) || B) && gt(() => {
      re && Gt(re, S, x), B && Bn(x, null, S, "unmounted");
    }, F);
  }, Ze = (x) => {
    const { type: S, el: F, anchor: J, transition: W } = x;
    if (S === de) {
      je(F, J);
      return;
    }
    if (S === qo) {
      C(x);
      return;
    }
    const z = () => {
      o(F), W && !W.persisted && W.afterLeave && W.afterLeave();
    };
    if (x.shapeFlag & 1 && W && !W.persisted) {
      const { leave: se, delayLeave: ie } = W, oe = () => se(F, z);
      ie ? ie(x.el, z, oe) : oe();
    } else
      z();
  }, je = (x, S) => {
    let F;
    for (; x !== S; )
      F = p(x), o(x), x = F;
    o(S);
  }, Pe = (x, S, F) => {
    const { bum: J, scope: W, job: z, subTree: se, um: ie, m: oe, a: G } = x;
    Na(oe), Na(G), J && Ro(J), W.stop(), z && (z.flags |= 8, Ee(se, x, S, F)), ie && gt(ie, S), gt(() => {
      x.isUnmounted = !0;
    }, S);
  }, ze = (x, S, F, J = !1, W = !1, z = 0) => {
    for (let se = z; se < x.length; se++)
      Ee(x[se], S, F, J, W);
  }, Se = (x) => {
    if (x.shapeFlag & 6)
      return Se(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const S = p(x.anchor || x.el), F = S && S[Eu];
    return F ? p(F) : S;
  };
  let we = !1;
  const Fe = (x, S, F) => {
    x == null ? S._vnode && Ee(S._vnode, null, null, !0) : y(
      S._vnode || null,
      x,
      S,
      null,
      null,
      null,
      F
    ), S._vnode = x, we || (we = !0, Ta(), xu(), we = !1);
  }, ht = {
    p: y,
    um: Ee,
    m: Ce,
    r: Ze,
    mt: le,
    mc: U,
    pc: T,
    pbc: te,
    n: Se,
    o: e
  };
  return {
    render: Fe,
    hydrate: void 0,
    createApp: Df(Fe)
  };
}
function zr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Nn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function zf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ta(e, t, n = !1) {
  const l = e.children, o = t.children;
  if (ye(l) && ye(o))
    for (let r = 0; r < l.length; r++) {
      const i = l[r];
      let a = o[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = o[r] = Cn(o[r]), a.el = i.el), !n && a.patchFlag !== -2 && ta(i, a)), a.type === Or && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = i.el), a.type === zt && !a.el && (a.el = i.el);
    }
}
function Wf(e) {
  const t = e.slice(), n = [0];
  let l, o, r, i, a;
  const s = e.length;
  for (l = 0; l < s; l++) {
    const c = e[l];
    if (c !== 0) {
      if (o = n[n.length - 1], e[o] < c) {
        t[l] = o, n.push(l);
        continue;
      }
      for (r = 0, i = n.length - 1; r < i; )
        a = r + i >> 1, e[n[a]] < c ? r = a + 1 : i = a;
      c < e[n[r]] && (r > 0 && (t[l] = n[r - 1]), n[r] = l);
    }
  }
  for (r = n.length, i = n[r - 1]; r-- > 0; )
    n[r] = i, i = t[i];
  return n;
}
function Gu(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Gu(t);
}
function Na(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Gf = Symbol.for("v-scx"), Jf = () => Sn(Gf);
function en(e, t) {
  return vo(e, null, t);
}
function na(e, t) {
  return vo(
    e,
    null,
    { flush: "post" }
  );
}
function Ju(e, t) {
  return vo(
    e,
    null,
    { flush: "sync" }
  );
}
function fe(e, t, n) {
  return vo(e, t, n);
}
function vo(e, t, n = De) {
  const { immediate: l, deep: o, flush: r, once: i } = n, a = ot({}, n), s = t && l || !t && r !== "post";
  let c;
  if (oo) {
    if (r === "sync") {
      const f = Jf();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!s) {
      const f = () => {
      };
      return f.stop = Zt, f.resume = Zt, f.pause = Zt, f;
    }
  }
  const u = pt;
  a.call = (f, v, y) => Kt(f, u, v, y);
  let d = !1;
  r === "post" ? a.scheduler = (f) => {
    gt(f, u && u.suspense);
  } : r !== "sync" && (d = !0, a.scheduler = (f, v) => {
    v ? f() : Yi(f);
  }), a.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const p = cf(e, t, a);
  return oo && (c ? c.push(p) : s && p()), p;
}
function Yf(e, t, n) {
  const l = this.proxy, o = Ye(e) ? e.includes(".") ? Yu(l, e) : () => l[e] : e.bind(l, l);
  let r;
  Oe(t) ? r = t : (r = t.handler, n = t);
  const i = ho(this), a = vo(o, r.bind(l), n);
  return i(), a;
}
function Yu(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let o = 0; o < n.length && l; o++)
      l = l[n[o]];
    return l;
  };
}
function Dt(e, t, n = De) {
  const l = rt(), o = St(t), r = vn(t), i = Xu(e, o), a = bu((s, c) => {
    let u, d = De, p;
    return Ju(() => {
      const f = e[o];
      bt(u, f) && (u = f, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(f) {
        const v = n.set ? n.set(f) : f;
        if (!bt(v, u) && !(d !== De && bt(f, d)))
          return;
        const y = l.vnode.props;
        y && // check if parent has passed v-model
        (t in y || o in y || r in y) && (`onUpdate:${t}` in y || `onUpdate:${o}` in y || `onUpdate:${r}` in y) || (u = f, c()), l.emit(`update:${t}`, v), bt(f, v) && bt(f, d) && !bt(v, p) && c(), d = f, p = v;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? i || De : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Xu = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${St(t)}Modifiers`] || e[`${vn(t)}Modifiers`];
function Xf(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || De;
  let o = n;
  const r = t.startsWith("update:"), i = r && Xu(l, t.slice(7));
  i && (i.trim && (o = n.map((u) => Ye(u) ? u.trim() : u)), i.number && (o = n.map(Uo)));
  let a, s = l[a = Ul(t)] || // also try camelCase event handler (#2249)
  l[a = Ul(St(t))];
  !s && r && (s = l[a = Ul(vn(t))]), s && Kt(
    s,
    e,
    6,
    o
  );
  const c = l[a + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, Kt(
      c,
      e,
      6,
      o
    );
  }
}
const Zf = /* @__PURE__ */ new WeakMap();
function Zu(e, t, n = !1) {
  const l = n ? Zf : t.emitsCache, o = l.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let i = {}, a = !1;
  if (!Oe(e)) {
    const s = (c) => {
      const u = Zu(c, t, !0);
      u && (a = !0, ot(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !r && !a ? (Ne(e) && l.set(e, null), null) : (ye(r) ? r.forEach((s) => i[s] = null) : ot(i, r), Ne(e) && l.set(e, i), i);
}
function Er(e, t) {
  return !e || !dr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ve(e, t[0].toLowerCase() + t.slice(1)) || Ve(e, vn(t)) || Ve(e, t));
}
function ja(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: o,
    propsOptions: [r],
    slots: i,
    attrs: a,
    emit: s,
    render: c,
    renderCache: u,
    props: d,
    data: p,
    setupState: f,
    ctx: v,
    inheritAttrs: y
  } = e, _ = Go(e);
  let g, b;
  try {
    if (n.shapeFlag & 4) {
      const C = o || l, R = C;
      g = Xt(
        c.call(
          R,
          C,
          u,
          d,
          f,
          p,
          v
        )
      ), b = a;
    } else {
      const C = t;
      g = Xt(
        C.length > 1 ? C(
          d,
          { attrs: a, slots: i, emit: s }
        ) : C(
          d,
          null
        )
      ), b = t.props ? a : Qf(a);
    }
  } catch (C) {
    Jl.length = 0, br(C, e, 1), g = N(zt);
  }
  let m = g;
  if (b && y !== !1) {
    const C = Object.keys(b), { shapeFlag: R } = m;
    C.length && R & 7 && (r && C.some(ji) && (b = ep(
      b,
      r
    )), m = Tn(m, b, !1, !0));
  }
  return n.dirs && (m = Tn(m, null, !1, !0), m.dirs = m.dirs ? m.dirs.concat(n.dirs) : n.dirs), n.transition && to(m, n.transition), g = m, Go(_), g;
}
const Qf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || dr(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ep = (e, t) => {
  const n = {};
  for (const l in e)
    (!ji(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function tp(e, t, n) {
  const { props: l, children: o, component: r } = e, { props: i, children: a, patchFlag: s } = t, c = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return l ? Ua(l, i, c) : !!i;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const p = u[d];
        if (i[p] !== l[p] && !Er(c, p))
          return !0;
      }
    }
  } else
    return (o || a) && (!a || !a.$stable) ? !0 : l === i ? !1 : l ? i ? Ua(l, i, c) : !0 : !!i;
  return !1;
}
function Ua(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < l.length; o++) {
    const r = l[o];
    if (t[r] !== e[r] && !Er(n, r))
      return !0;
  }
  return !1;
}
function np({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Qu = (e) => e.__isSuspense;
function lp(e, t) {
  t && t.pendingBranch ? ye(e) ? t.effects.push(...e) : t.effects.push(e) : pf(e);
}
const de = Symbol.for("v-fgt"), Or = Symbol.for("v-txt"), zt = Symbol.for("v-cmt"), qo = Symbol.for("v-stc"), Jl = [];
let _t = null;
function w(e = !1) {
  Jl.push(_t = e ? null : []);
}
function op() {
  Jl.pop(), _t = Jl[Jl.length - 1] || null;
}
let yl = 1;
function Xo(e, t = !1) {
  yl += e, e < 0 && _t && t && (_t.hasOnce = !0);
}
function ec(e) {
  return e.dynamicChildren = yl > 0 ? _t || fl : null, op(), yl > 0 && _t && _t.push(e), e;
}
function A(e, t, n, l, o, r) {
  return ec(
    V(
      e,
      t,
      n,
      l,
      o,
      r,
      !0
    )
  );
}
function K(e, t, n, l, o) {
  return ec(
    N(
      e,
      t,
      n,
      l,
      o,
      !0
    )
  );
}
function lo(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ul(e, t) {
  return e.type === t.type && e.key === t.key;
}
const tc = ({ key: e }) => e ?? null, Mo = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ye(e) || lt(e) || Oe(e) ? { i: ut, r: e, k: t, f: !!n } : e : null);
function V(e, t = null, n = null, l = 0, o = null, r = e === de ? 0 : 1, i = !1, a = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && tc(t),
    ref: t && Mo(t),
    scopeId: ku,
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
    shapeFlag: r,
    patchFlag: l,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: ut
  };
  return a ? (la(s, n), r & 128 && e.normalize(s)) : n && (s.shapeFlag |= Ye(n) ? 8 : 16), yl > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  _t && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && _t.push(s), s;
}
const N = rp;
function rp(e, t = null, n = null, l = 0, o = null, r = !1) {
  if ((!e || e === Fu) && (e = zt), lo(e)) {
    const a = Tn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && la(a, n), yl > 0 && !r && _t && (a.shapeFlag & 6 ? _t[_t.indexOf(e)] = a : _t.push(a)), a.patchFlag = -2, a;
  }
  if (vp(e) && (e = e.__vccOpts), t) {
    t = qn(t);
    let { class: a, style: s } = t;
    a && !Ye(a) && (t.class = tt(a)), Ne(s) && (Ji(s) && !ye(s) && (s = ot({}, s)), t.style = Qt(s));
  }
  const i = Ye(e) ? 1 : Qu(e) ? 128 : vf(e) ? 64 : Ne(e) ? 4 : Oe(e) ? 2 : 0;
  return V(
    e,
    t,
    n,
    l,
    o,
    i,
    r,
    !0
  );
}
function qn(e) {
  return e ? Ji(e) || ju(e) ? ot({}, e) : e : null;
}
function Tn(e, t, n = !1, l = !1) {
  const { props: o, ref: r, patchFlag: i, children: a, transition: s } = e, c = t ? Ae(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && tc(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? ye(r) ? r.concat(Mo(t)) : [r, Mo(t)] : Mo(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: a,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== de ? i === -1 ? 16 : i | 16 : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: s,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Tn(e.ssContent),
    ssFallback: e.ssFallback && Tn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return s && l && to(
    u,
    s.clone(u)
  ), u;
}
function xe(e = " ", t = 0) {
  return N(Or, null, e, t);
}
function ip(e, t) {
  const n = N(qo, null, e);
  return n.staticCount = t, n;
}
function Z(e = "", t = !1) {
  return t ? (w(), K(zt, null, e)) : N(zt, null, e);
}
function Xt(e) {
  return e == null || typeof e == "boolean" ? N(zt) : ye(e) ? N(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : lo(e) ? Cn(e) : N(Or, null, String(e));
}
function Cn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Tn(e);
}
function la(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (ye(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), la(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !ju(t) ? t._ctx = ut : o === 3 && ut && (ut.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Oe(t) ? (t = { default: t, _ctx: ut }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [xe(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ae(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const o in l)
      if (o === "class")
        t.class !== l.class && (t.class = tt([t.class, l.class]));
      else if (o === "style")
        t.style = Qt([t.style, l.style]);
      else if (dr(o)) {
        const r = t[o], i = l[o];
        i && r !== i && !(ye(r) && r.includes(i)) && (t[o] = r ? [].concat(r, i) : i);
      } else o !== "" && (t[o] = l[o]);
  }
  return t;
}
function Gt(e, t, n, l = null) {
  Kt(e, t, 7, [
    n,
    l
  ]);
}
const ap = Lu();
let sp = 0;
function up(e, t, n) {
  const l = e.type, o = (t ? t.appContext : e.appContext) || ap, r = {
    uid: sp++,
    vnode: e,
    type: l,
    parent: t,
    appContext: o,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Qs(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(o.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Hu(l, o),
    emitsOptions: Zu(l, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: De,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: De,
    data: De,
    props: De,
    attrs: De,
    slots: De,
    refs: De,
    setupState: De,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Xf.bind(null, r), e.ce && e.ce(r), r;
}
let pt = null;
const rt = () => pt || ut;
let Zo, xi;
{
  const e = vr(), t = (n, l) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(l), (r) => {
      o.length > 1 ? o.forEach((i) => i(r)) : o[0](r);
    };
  };
  Zo = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => pt = n
  ), xi = t(
    "__VUE_SSR_SETTERS__",
    (n) => oo = n
  );
}
const ho = (e) => {
  const t = pt;
  return Zo(e), e.scope.on(), () => {
    e.scope.off(), Zo(t);
  };
}, Ha = () => {
  pt && pt.scope.off(), Zo(null);
};
function nc(e) {
  return e.vnode.shapeFlag & 4;
}
let oo = !1;
function cp(e, t = !1, n = !1) {
  t && xi(t);
  const { props: l, children: o } = e.vnode, r = nc(e);
  Vf(e, l, r, t), jf(e, o, n || t);
  const i = r ? dp(e, t) : void 0;
  return t && xi(!1), i;
}
function dp(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Af);
  const { setup: l } = n;
  if (l) {
    un();
    const o = e.setupContext = l.length > 1 ? oc(e) : null, r = ho(e), i = po(
      l,
      e,
      0,
      [
        e.props,
        o
      ]
    ), a = zs(i);
    if (cn(), r(), (a || e.sp) && !hl(e) && $u(e), a) {
      if (i.then(Ha, Ha), t)
        return i.then((s) => {
          Ka(e, s);
        }).catch((s) => {
          br(s, e, 0);
        });
      e.asyncDep = i;
    } else
      Ka(e, i);
  } else
    lc(e);
}
function Ka(e, t, n) {
  Oe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ne(t) && (e.setupState = yu(t)), lc(e);
}
function lc(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || Zt);
  {
    const o = ho(e);
    un();
    try {
      Tf(e);
    } finally {
      cn(), o();
    }
  }
}
const fp = {
  get(e, t) {
    return ft(e, "get", ""), e[t];
  }
};
function oc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, fp),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ar(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(yu(mi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Gl)
        return Gl[n](e);
    },
    has(t, n) {
      return n in t || n in Gl;
    }
  })) : e.proxy;
}
function pp(e, t = !0) {
  return Oe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function vp(e) {
  return Oe(e) && "__vccOpts" in e;
}
const P = (e, t) => sf(e, t, oo);
function xt(e, t, n) {
  try {
    Xo(-1);
    const l = arguments.length;
    return l === 2 ? Ne(t) && !ye(t) ? lo(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && lo(n) && (n = [n]), N(e, t, n));
  } finally {
    Xo(1);
  }
}
function oa(e, t, n, l) {
  const o = n[l];
  if (o && hp(o, e))
    return o;
  const r = t();
  return r.memo = e.slice(), r.cacheIndex = l, n[l] = r;
}
function hp(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (bt(n[l], t[l]))
      return !1;
  return yl > 0 && _t && _t.push(e), !0;
}
const mp = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Si;
const za = typeof window < "u" && window.trustedTypes;
if (za)
  try {
    Si = /* @__PURE__ */ za.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const rc = Si ? (e) => Si.createHTML(e) : (e) => e, gp = "http://www.w3.org/2000/svg", yp = "http://www.w3.org/1998/Math/MathML", ln = typeof document < "u" ? document : null, Wa = ln && /* @__PURE__ */ ln.createElement("template"), bp = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const o = t === "svg" ? ln.createElementNS(gp, e) : t === "mathml" ? ln.createElementNS(yp, e) : n ? ln.createElement(e, { is: n }) : ln.createElement(e);
    return e === "select" && l && l.multiple != null && o.setAttribute("multiple", l.multiple), o;
  },
  createText: (e) => ln.createTextNode(e),
  createComment: (e) => ln.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ln.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, l, o, r) {
    const i = n ? n.previousSibling : t.lastChild;
    if (o && (o === r || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === r || !(o = o.nextSibling)); )
        ;
    else {
      Wa.innerHTML = rc(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Wa.content;
      if (l === "svg" || l === "mathml") {
        const s = a.firstChild;
        for (; s.firstChild; )
          a.appendChild(s.firstChild);
        a.removeChild(s);
      }
      t.insertBefore(a, n);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, gn = "transition", Ml = "animation", bl = Symbol("_vtc"), ic = {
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
}, wp = /* @__PURE__ */ ot(
  {},
  yf,
  ic
), jn = (e, t = []) => {
  ye(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Ga = (e) => e ? ye(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Cp(e) {
  const t = {};
  for (const X in e)
    X in ic || (t[X] = e[X]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: l,
    duration: o,
    enterFromClass: r = `${n}-enter-from`,
    enterActiveClass: i = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: s = r,
    appearActiveClass: c = i,
    appearToClass: u = a,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: p = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, v = _p(o), y = v && v[0], _ = v && v[1], {
    onBeforeEnter: g,
    onEnter: b,
    onEnterCancelled: m,
    onLeave: C,
    onLeaveCancelled: R,
    onBeforeAppear: I = g,
    onAppear: q = b,
    onAppearCancelled: U = m
  } = t, O = (X, pe, le, ne) => {
    X._enterCancelled = ne, bn(X, pe ? u : a), bn(X, pe ? c : i), le && le();
  }, te = (X, pe) => {
    X._isLeaving = !1, bn(X, d), bn(X, f), bn(X, p), pe && pe();
  }, ce = (X) => (pe, le) => {
    const ne = X ? q : b, D = () => O(pe, X, le);
    jn(ne, [pe, D]), Ja(() => {
      bn(pe, X ? s : r), Jt(pe, X ? u : a), Ga(ne) || Ya(pe, l, y, D);
    });
  };
  return ot(t, {
    onBeforeEnter(X) {
      jn(g, [X]), Jt(X, r), Jt(X, i);
    },
    onBeforeAppear(X) {
      jn(I, [X]), Jt(X, s), Jt(X, c);
    },
    onEnter: ce(!1),
    onAppear: ce(!0),
    onLeave(X, pe) {
      X._isLeaving = !0;
      const le = () => te(X, pe);
      Jt(X, d), X._enterCancelled ? (Jt(X, p), ki(X)) : (ki(X), Jt(X, p)), Ja(() => {
        X._isLeaving && (bn(X, d), Jt(X, f), Ga(C) || Ya(X, l, _, le));
      }), jn(C, [X, le]);
    },
    onEnterCancelled(X) {
      O(X, !1, void 0, !0), jn(m, [X]);
    },
    onAppearCancelled(X) {
      O(X, !0, void 0, !0), jn(U, [X]);
    },
    onLeaveCancelled(X) {
      te(X), jn(R, [X]);
    }
  });
}
function _p(e) {
  if (e == null)
    return null;
  if (Ne(e))
    return [Wr(e.enter), Wr(e.leave)];
  {
    const t = Wr(e);
    return [t, t];
  }
}
function Wr(e) {
  return kd(e);
}
function Jt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[bl] || (e[bl] = /* @__PURE__ */ new Set())).add(t);
}
function bn(e, t) {
  t.split(/\s+/).forEach((l) => l && e.classList.remove(l));
  const n = e[bl];
  n && (n.delete(t), n.size || (e[bl] = void 0));
}
function Ja(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let xp = 0;
function Ya(e, t, n, l) {
  const o = e._endId = ++xp, r = () => {
    o === e._endId && l();
  };
  if (n != null)
    return setTimeout(r, n);
  const { type: i, timeout: a, propCount: s } = ac(e, t);
  if (!i)
    return l();
  const c = i + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, p), r();
  }, p = (f) => {
    f.target === e && ++u >= s && d();
  };
  setTimeout(() => {
    u < s && d();
  }, a + 1), e.addEventListener(c, p);
}
function ac(e, t) {
  const n = window.getComputedStyle(e), l = (v) => (n[v] || "").split(", "), o = l(`${gn}Delay`), r = l(`${gn}Duration`), i = Xa(o, r), a = l(`${Ml}Delay`), s = l(`${Ml}Duration`), c = Xa(a, s);
  let u = null, d = 0, p = 0;
  t === gn ? i > 0 && (u = gn, d = i, p = r.length) : t === Ml ? c > 0 && (u = Ml, d = c, p = s.length) : (d = Math.max(i, c), u = d > 0 ? i > c ? gn : Ml : null, p = u ? u === gn ? r.length : s.length : 0);
  const f = u === gn && /\b(?:transform|all)(?:,|$)/.test(
    l(`${gn}Property`).toString()
  );
  return {
    type: u,
    timeout: d,
    propCount: p,
    hasTransform: f
  };
}
function Xa(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, l) => Za(n) + Za(e[l])));
}
function Za(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ki(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Sp(e, t, n) {
  const l = e[bl];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Qo = Symbol("_vod"), sc = Symbol("_vsh"), Ft = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Qo] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Dl(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), Dl(e, !0), l.enter(e)) : l.leave(e, () => {
      Dl(e, !1);
    }) : Dl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Dl(e, t);
  }
};
function Dl(e, t) {
  e.style.display = t ? e[Qo] : "none", e[sc] = !t;
}
const kp = Symbol(""), Ep = /(?:^|;)\s*display\s*:/;
function Op(e, t, n) {
  const l = e.style, o = Ye(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (Ye(t))
        for (const i of t.split(";")) {
          const a = i.slice(0, i.indexOf(":")).trim();
          n[a] == null && Do(l, a, "");
        }
      else
        for (const i in t)
          n[i] == null && Do(l, i, "");
    for (const i in n)
      i === "display" && (r = !0), Do(l, i, n[i]);
  } else if (o) {
    if (t !== n) {
      const i = l[kp];
      i && (n += ";" + i), l.cssText = n, r = Ep.test(n);
    }
  } else t && e.removeAttribute("style");
  Qo in e && (e[Qo] = r ? l.display : "", e[sc] && (l.display = "none"));
}
const Qa = /\s*!important$/;
function Do(e, t, n) {
  if (ye(n))
    n.forEach((l) => Do(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = Ap(e, t);
    Qa.test(n) ? e.setProperty(
      vn(l),
      n.replace(Qa, ""),
      "important"
    ) : e[l] = n;
  }
}
const es = ["Webkit", "Moz", "ms"], Gr = {};
function Ap(e, t) {
  const n = Gr[t];
  if (n)
    return n;
  let l = St(t);
  if (l !== "filter" && l in e)
    return Gr[t] = l;
  l = pr(l);
  for (let o = 0; o < es.length; o++) {
    const r = es[o] + l;
    if (r in e)
      return Gr[t] = r;
  }
  return t;
}
const ts = "http://www.w3.org/1999/xlink";
function ns(e, t, n, l, o, r = Td(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ts, t.slice(6, t.length)) : e.setAttributeNS(ts, t, n) : n == null || r && !Ys(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Ht(n) ? String(n) : n
  );
}
function ls(e, t, n, l, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? rc(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const a = r === "OPTION" ? e.getAttribute("value") || "" : e.value, s = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== s || !("_value" in e)) && (e.value = s), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = Ys(n) : n == null && a === "string" ? (n = "", i = !0) : a === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  i && e.removeAttribute(o || t);
}
function an(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function Pp(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const os = Symbol("_vei");
function $p(e, t, n, l, o = null) {
  const r = e[os] || (e[os] = {}), i = r[t];
  if (l && i)
    i.value = l;
  else {
    const [a, s] = Tp(t);
    if (l) {
      const c = r[t] = Fp(
        l,
        o
      );
      an(e, a, c, s);
    } else i && (Pp(e, a, i, s), r[t] = void 0);
  }
}
const rs = /(?:Once|Passive|Capture)$/;
function Tp(e) {
  let t;
  if (rs.test(e)) {
    t = {};
    let l;
    for (; l = e.match(rs); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : vn(e.slice(2)), t];
}
let Jr = 0;
const Ip = /* @__PURE__ */ Promise.resolve(), Rp = () => Jr || (Ip.then(() => Jr = 0), Jr = Date.now());
function Fp(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    Kt(
      qp(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Rp(), n;
}
function qp(e, t) {
  if (ye(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (o) => !o._stopped && l && l(o)
    );
  } else
    return t;
}
const is = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Mp = (e, t, n, l, o, r) => {
  const i = o === "svg";
  t === "class" ? Sp(e, l, i) : t === "style" ? Op(e, n, l) : dr(t) ? ji(t) || $p(e, t, n, l, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Dp(e, t, l, i)) ? (ls(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ns(e, t, l, i, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ye(l)) ? ls(e, St(t), l, r, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), ns(e, t, l, i));
};
function Dp(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && is(t) && Oe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return is(t) && Ye(n) ? !1 : t in e;
}
const uc = /* @__PURE__ */ new WeakMap(), cc = /* @__PURE__ */ new WeakMap(), er = Symbol("_moveCb"), as = Symbol("_enterCb"), Vp = (e) => (delete e.props.mode, e), Lp = /* @__PURE__ */ Vp({
  name: "TransitionGroup",
  props: /* @__PURE__ */ ot({}, wp, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = rt(), l = gf();
    let o, r;
    return $n(() => {
      if (!o.length)
        return;
      const i = e.moveClass || `${e.name || "v"}-move`;
      if (!Hp(
        o[0].el,
        n.vnode.el,
        i
      )) {
        o = [];
        return;
      }
      o.forEach(Np), o.forEach(jp);
      const a = o.filter(Up);
      ki(n.vnode.el), a.forEach((s) => {
        const c = s.el, u = c.style;
        Jt(c, i), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[er] = (p) => {
          p && p.target !== c || (!p || p.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[er] = null, bn(c, i));
        };
        c.addEventListener("transitionend", d);
      }), o = [];
    }), () => {
      const i = Ie(e), a = Cp(i);
      let s = i.tag || de;
      if (o = [], r)
        for (let c = 0; c < r.length; c++) {
          const u = r[c];
          u.el && u.el instanceof Element && (o.push(u), to(
            u,
            yi(
              u,
              a,
              l,
              n
            )
          ), uc.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      r = t.default ? Pu(t.default()) : [];
      for (let c = 0; c < r.length; c++) {
        const u = r[c];
        u.key != null && to(
          u,
          yi(u, a, l, n)
        );
      }
      return N(s, null, r);
    };
  }
}), Bp = Lp;
function Np(e) {
  const t = e.el;
  t[er] && t[er](), t[as] && t[as]();
}
function jp(e) {
  cc.set(e, e.el.getBoundingClientRect());
}
function Up(e) {
  const t = uc.get(e), n = cc.get(e), l = t.left - n.left, o = t.top - n.top;
  if (l || o) {
    const r = e.el.style;
    return r.transform = r.webkitTransform = `translate(${l}px,${o}px)`, r.transitionDuration = "0s", e;
  }
}
function Hp(e, t, n) {
  const l = e.cloneNode(), o = e[bl];
  o && o.forEach((a) => {
    a.split(/\s+/).forEach((s) => s && l.classList.remove(s));
  }), n.split(/\s+/).forEach((a) => a && l.classList.add(a)), l.style.display = "none";
  const r = t.nodeType === 1 ? t : t.parentNode;
  r.appendChild(l);
  const { hasTransform: i } = ac(l);
  return r.removeChild(l), i;
}
const In = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ye(t) ? (n) => Ro(t, n) : t;
};
function Kp(e) {
  e.target.composing = !0;
}
function ss(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Mt = Symbol("_assign"), ro = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, o) {
    e[Mt] = In(o);
    const r = l || o.props && o.props.type === "number";
    an(e, t ? "change" : "input", (i) => {
      if (i.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = Uo(a)), e[Mt](a);
    }), n && an(e, "change", () => {
      e.value = e.value.trim();
    }), t || (an(e, "compositionstart", Kp), an(e, "compositionend", ss), an(e, "change", ss));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: o, number: r } }, i) {
    if (e[Mt] = In(i), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? Uo(e.value) : e.value, s = t ?? "";
    a !== s && (document.activeElement === e && e.type !== "range" && (l && t === n || o && e.value.trim() === s) || (e.value = s));
  }
}, zp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Mt] = In(n), an(e, "change", () => {
      const l = e._modelValue, o = wl(e), r = e.checked, i = e[Mt];
      if (ye(l)) {
        const a = Ki(l, o), s = a !== -1;
        if (r && !s)
          i(l.concat(o));
        else if (!r && s) {
          const c = [...l];
          c.splice(a, 1), i(c);
        }
      } else if (kl(l)) {
        const a = new Set(l);
        r ? a.add(o) : a.delete(o), i(a);
      } else
        i(dc(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: us,
  beforeUpdate(e, t, n) {
    e[Mt] = In(n), us(e, t, n);
  }
};
function us(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let o;
  if (ye(t))
    o = Ki(t, l.props.value) > -1;
  else if (kl(t))
    o = t.has(l.props.value);
  else {
    if (t === n) return;
    o = Yn(t, dc(e, !0));
  }
  e.checked !== o && (e.checked = o);
}
const Wp = {
  created(e, { value: t }, n) {
    e.checked = Yn(t, n.props.value), e[Mt] = In(n), an(e, "change", () => {
      e[Mt](wl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Mt] = In(l), t !== n && (e.checked = Yn(t, l.props.value));
  }
}, Yl = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const o = kl(t);
    an(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (i) => i.selected).map(
        (i) => n ? Uo(wl(i)) : wl(i)
      );
      e[Mt](
        e.multiple ? o ? new Set(r) : r : r[0]
      ), e._assigning = !0, He(() => {
        e._assigning = !1;
      });
    }), e[Mt] = In(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    cs(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Mt] = In(n);
  },
  updated(e, { value: t }) {
    e._assigning || cs(e, t);
  }
};
function cs(e, t) {
  const n = e.multiple, l = ye(t);
  if (!(n && !l && !kl(t))) {
    for (let o = 0, r = e.options.length; o < r; o++) {
      const i = e.options[o], a = wl(i);
      if (n)
        if (l) {
          const s = typeof a;
          s === "string" || s === "number" ? i.selected = t.some((c) => String(c) === String(a)) : i.selected = Ki(t, a) > -1;
        } else
          i.selected = t.has(a);
      else if (Yn(wl(i), t)) {
        e.selectedIndex !== o && (e.selectedIndex = o);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function wl(e) {
  return "_value" in e ? e._value : e.value;
}
function dc(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Gp = {
  created(e, t, n) {
    _o(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    _o(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    _o(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    _o(e, t, n, l, "updated");
  }
};
function Jp(e, t) {
  switch (e) {
    case "SELECT":
      return Yl;
    case "TEXTAREA":
      return ro;
    default:
      switch (t) {
        case "checkbox":
          return zp;
        case "radio":
          return Wp;
        default:
          return ro;
      }
  }
}
function _o(e, t, n, l, o) {
  const i = Jp(
    e.tagName,
    n.props && n.props.type
  )[o];
  i && i(e, t, n, l);
}
const Yp = ["ctrl", "shift", "alt", "meta"], Xp = {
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
  exact: (e, t) => Yp.some((n) => e[`${n}Key`] && !t.includes(n))
}, Je = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((o, ...r) => {
    for (let i = 0; i < t.length; i++) {
      const a = Xp[t[i]];
      if (a && a(o, t)) return;
    }
    return e(o, ...r);
  }));
}, Zp = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, vt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((o) => {
    if (!("key" in o))
      return;
    const r = vn(o.key);
    if (t.some(
      (i) => i === r || Zp[i] === r
    ))
      return e(o);
  }));
}, Qp = /* @__PURE__ */ ot({ patchProp: Mp }, bp);
let ds;
function ev() {
  return ds || (ds = Hf(Qp));
}
const tv = ((...e) => {
  const t = ev().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const o = lv(l);
    if (!o) return;
    const r = t._component;
    !Oe(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const i = n(o, !1, nv(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), i;
  }, t;
});
function nv(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function lv(e) {
  return Ye(e) ? document.querySelector(e) : e;
}
const Yr = { fa: { pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, fs = document.documentElement.lang, Rt = Yr[fs] ?? Yr[fs.split("-")[0]] ?? Yr.fa, Un = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, ov = ["width", "height"], rv = ["innerHTML"], iv = ["href"], Be = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = Sn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, l) => (w(), A("svg", {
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
      h(t) ? (w(), A("g", {
        key: 0,
        innerHTML: Object.hasOwn(h(t), e.name) ? h(t)[e.name] : null
      }, null, 8, rv)) : (w(), A("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, iv))
    ], 8, ov));
  }
};
function Ei(e) {
  return typeof e == "string" ? `'${e}'` : new sv().serialize(e);
}
const av = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", xo = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[av.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Xr(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let o = 0; o < n; o++) {
    const r = e.charCodeAt(o), i = t.charCodeAt(o);
    if (r === i) continue;
    const a = r < 128 && xo[r] ? xo[r] : r + 128, s = i < 128 && xo[i] ? xo[i] : i + 128;
    if (a !== s) return a < s ? -1 : 1;
    l === 0 && (l = r > i ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const sv = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Ea(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, o) {
      const r = typeof l, i = typeof o;
      return r === "string" && i === "string" ? Xr(l, o) : r === "number" && i === "number" ? l - o : Xr(this.serialize(l, !0), this.serialize(o, !0));
    }
    serialize(l, o) {
      if (l === null) return "null";
      switch (typeof l) {
        case "string":
          return o ? l : `'${l}'`;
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
      const o = Object.prototype.toString.call(l);
      if (o !== "[object Object]") return this.serializeBuiltInType(o.length < 10 ? `unknown:${o}` : o.slice(8, -1), l);
      const r = l.constructor, i = r === Object || r === void 0 ? "" : r.name;
      if (i !== "" && globalThis[i] === r) return this.serializeBuiltInType(i, l);
      if ("toJSON" in l && typeof l.toJSON == "function") {
        const c = l.toJSON();
        return i + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const a = Object.keys(l).sort(Xr);
      let s = `${i}{`;
      for (let c = 0; c < a.length; c++) {
        const u = a[c];
        s += `${u}:${this.serialize(l[u])}`, c < a.length - 1 && (s += ",");
      }
      return s + "}";
    }
    serializeBuiltInType(l, o) {
      const r = this["$" + l];
      if (r) return r.call(this, o);
      if (typeof o.entries == "function") return this.serializeObjectEntries(l, o.entries());
      throw new Error(`Cannot serialize ${l}`);
    }
    serializeObjectEntries(l, o) {
      const r = Array.from(o).sort((a, s) => this.compare(a[0], s[0]));
      let i = `${l}{`;
      for (let a = 0; a < r.length; a++) {
        const [s, c] = r[a];
        i += `${this.serialize(s, !0)}:${this.serialize(c)}`, a < r.length - 1 && (i += ",");
      }
      return i + "}";
    }
    $object(l) {
      let o = Fl(this, t).get(l);
      return o === void 0 && (Fl(this, t).set(l, `#${Fl(this, t).size}`), o = this.serializeObject(l), Fl(this, t).set(l, o)), o;
    }
    $function(l) {
      const o = Function.prototype.toString.call(l);
      return o.slice(-15) === "[native code] }" ? `${l.name || ""}()[native]` : `${l.name}(${l.length})${o.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(l) {
      let o = "[";
      for (let r = 0; r < l.length; r++)
        o += this.serialize(l[r]), r < l.length - 1 && (o += ",");
      return o + "]";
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
      return `Set${this.$Array(Array.from(l).sort((o, r) => this.compare(o, r)))}`;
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
function kn(e, t) {
  return e === t || Ei(e) === Ei(t);
}
function uv(e, t, n) {
  const l = e.findIndex((a) => kn(a, t)), o = e.findIndex((a) => kn(a, n));
  if (l === -1 || o === -1) return [];
  const [r, i] = [l, o].sort((a, s) => a - s);
  return e.slice(r, i + 1);
}
function Zr(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const cv = "2.13.1";
function dv(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function fv(e, t) {
  return [(o) => {
    const r = Sn(t, o);
    if (r || r === null) return r;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (o) => (kr(t, o), o)];
}
function pv(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${dv(t, n)}`);
  return fv(t, l);
}
function at(e, t) {
  return pv(cv, e, t);
}
function ra(e) {
  return typeof e == "string" && !e.includes("-");
}
function Mn(e, t, n) {
  return !n && t !== "template" && ra(t) ? e || void 0 : e;
}
const vv = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function fc(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && ra(e) && e !== "template" && !vv.includes(e) ? "true" : void 0;
}
function nt() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function ia(e, t, n) {
  const l = n.originalEvent.target, o = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && l.addEventListener(e, t, { once: !0 }), l.dispatchEvent(o);
}
function Jn(e) {
  return e == null;
}
function _n(e, t) {
  return Jn(e) ? !1 : Array.isArray(e) ? e.some((n) => kn(n, t)) : kn(e, t);
}
function Pr(e, t) {
  return El() ? (fo(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Vo() {
  const e = /* @__PURE__ */ new Set(), t = (r) => {
    e.delete(r);
  };
  return {
    on: (r) => {
      e.add(r);
      const i = () => t(r);
      return Pr(i), { off: i };
    },
    off: t,
    trigger: (...r) => Promise.all(Array.from(e).map((i) => i(...r))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function hv(e) {
  let t = !1, n;
  const l = eu(!0);
  return ((...o) => (t || (n = l.run(() => e(...o)), t = !0), n));
}
const Et = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const mv = (e) => typeof e < "u", gv = (e) => e != null, yv = Object.prototype.toString, bv = (e) => yv.call(e) === "[object Object]", ps = /* @__PURE__ */ wv();
function wv() {
  var e, t, n;
  return Et && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Lo(e) {
  return Array.isArray(e) ? e : [e];
}
function Cv(e) {
  return rt();
}
// @__NO_SIDE_EFFECTS__
function _v(e) {
  if (!Et) return e;
  let t = 0, n, l;
  const o = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...r) => (t += 1, l || (l = eu(!0), n = l.run(() => e(...r))), Pr(o), n));
}
function pc(e, t = 1e4) {
  return bu((n, l) => {
    let o = Qe(e), r;
    const i = () => setTimeout(() => {
      o = Qe(e), l();
    }, Qe(t));
    return Pr(() => {
      clearTimeout(r);
    }), {
      get() {
        return n(), o;
      },
      set(a) {
        o = a, l(), clearTimeout(r), r = i();
      }
    };
  });
}
function xv(e, t) {
  Cv() && Pt(e, t);
}
function Sv(e, t, n) {
  return fe(e, t, {
    ...n,
    immediate: !0
  });
}
const $r = Et ? window : void 0;
function tl(e) {
  var t;
  const n = Qe(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function io(...e) {
  const t = (l, o, r, i) => (l.addEventListener(o, r, i), () => l.removeEventListener(o, r, i)), n = P(() => {
    const l = Lo(Qe(e[0])).filter((o) => o != null);
    return l.every((o) => typeof o != "string") ? l : void 0;
  });
  return Sv(() => {
    var l, o;
    return [
      (l = (o = n.value) === null || o === void 0 ? void 0 : o.map((r) => tl(r))) !== null && l !== void 0 ? l : [$r].filter((r) => r != null),
      Lo(Qe(n.value ? e[1] : e[0])),
      Lo(h(n.value ? e[2] : e[1])),
      Qe(n.value ? e[3] : e[2])
    ];
  }, ([l, o, r, i], a, s) => {
    if (!(l != null && l.length) || !(o != null && o.length) || !(r != null && r.length)) return;
    const c = bv(i) ? { ...i } : i, u = l.flatMap((d) => o.flatMap((p) => r.map((f) => t(d, p, f, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function vc() {
  const e = At(!1), t = rt();
  return t && Xe(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function kv(e) {
  const t = /* @__PURE__ */ vc();
  return P(() => (t.value, !!e()));
}
function Ev(e, t, n = {}) {
  const { window: l = $r, ...o } = n;
  let r;
  const i = /* @__PURE__ */ kv(() => l && "MutationObserver" in l), a = () => {
    r && (r.disconnect(), r = void 0);
  }, s = fe(P(() => {
    const d = Lo(Qe(e)).map(tl).filter(gv);
    return new Set(d);
  }), (d) => {
    a(), i.value && d.size && (r = new MutationObserver(t), d.forEach((p) => r.observe(p, o)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => r == null ? void 0 : r.takeRecords(), u = () => {
    s(), a();
  };
  return Pr(u), {
    isSupported: i,
    stop: u,
    takeRecords: c
  };
}
function Ov(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Av(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: o = $r, eventName: r = "keydown", passive: i = !1, dedupe: a = !1 } = l, s = Ov(t);
  return io(o, r, (u) => {
    u.repeat && Qe(a) || s(u) && n(u);
  }, i);
}
function Pv(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function dn(e, t, n, l = {}) {
  var o, r;
  const { clone: i = !1, passive: a = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = l, p = rt(), f = n || (p == null ? void 0 : p.emit) || (p == null || (o = p.$emit) === null || o === void 0 ? void 0 : o.bind(p)) || (p == null || (r = p.proxy) === null || r === void 0 || (r = r.$emit) === null || r === void 0 ? void 0 : r.bind(p == null ? void 0 : p.proxy));
  let v = s;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const y = (b) => i ? typeof i == "function" ? i(b) : Pv(b) : b, _ = () => mv(e[t]) ? y(e[t]) : u, g = (b) => {
    d ? d(b) && f(v, b) : f(v, b);
  };
  if (a) {
    const b = M(_());
    let m = !1;
    return fe(() => e[t], (C) => {
      m || (m = !0, b.value = y(C), He(() => m = !1));
    }), fe(b, (C) => {
      !m && (C !== e[t] || c) && g(C);
    }, { deep: c }), b;
  } else return P({
    get() {
      return _();
    },
    set(b) {
      g(b);
    }
  });
}
function aa(e) {
  return e ? e.flatMap((t) => t.type === de ? aa(t.children) : [t]) : [];
}
const $v = /* @__PURE__ */ Object.freeze({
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
}), Tv = /\{(\w+)\}/g;
function Iv(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Tv, (l, o) => o in n ? String(n[o]) : l);
}
const Rv = (e, ...t) => Iv(e, $v[e], t[0]), [Al, k1] = /* @__PURE__ */ at("ConfigProvider"), tr = /* @__PURE__ */ new WeakMap();
function hc(e, t) {
  let n = tr.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, tr.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function mc(e, t) {
  const n = tr.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (tr.delete(e), e.body.style.pointerEvents = n.original);
}
const vs = Symbol("useBodyScrollLock"), Fv = /* @__PURE__ */ _v(() => {
  const e = M(/* @__PURE__ */ new Map()), t = M();
  let n, l, o = 0;
  const r = P(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), i = Al({ scrollBody: M(!0) });
  let a = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), mc(document, vs), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: p, priority: f } of l) u.setProperty(d, p, f);
      l = void 0;
    }
    ps && (a == null || a()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && l === void 0) {
      const { style: d } = document.documentElement;
      l = qv(d), d.overflow = "hidden";
    }
  };
  return fe(r, (u, d) => {
    var y;
    if (!Et) return;
    if (o++, !u) {
      d && s();
      return;
    }
    const p = o;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, v = hs(document.documentElement) || hs(document.body);
    if (f > 0) {
      const { style: _ } = document.body;
      n ?? (n = {
        paddingRight: _.paddingRight,
        marginRight: _.marginRight
      });
      const g = (y = i.scrollBody) == null ? void 0 : y.value;
      if (g) {
        const b = typeof g == "object" ? g : {}, { padding: m = b.margin !== !0, margin: C = !1 } = b, R = getComputedStyle(document.body), I = (O, te) => O === !0 ? `${(Number.parseFloat(te) || 0) + f}px` : typeof O == "number" ? `${O}px` : String(O), q = m === !1 ? void 0 : I(m, R.paddingRight), U = C === !1 ? void 0 : I(C, R.marginRight);
        q !== void 0 && (_.paddingRight = q), U !== void 0 && (_.marginRight = U);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(v);
    }
    if (ps) {
      let _;
      const g = io(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (m) => {
        const C = m.touches[0];
        _ = m.type === "touchstart" && m.touches.length === 1 ? {
          identifier: C.identifier,
          x: C.clientX,
          y: C.clientY
        } : void 0;
      }, { passive: !0 }), b = io(document, "touchmove", (m) => {
        const C = m.touches[0];
        _ && m.touches.length === 1 && C.identifier === _.identifier && Math.hypot(C.clientX - _.x, C.clientY - _.y) <= 0.01 || (_ = void 0, Dv(m));
      }, { passive: !1 });
      a = () => {
        g(), b();
      };
    }
    He(() => {
      !r.value || p !== o || (hc(document, vs), c(v));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function sa(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Fv();
  n.value.set(t, e ?? !1);
  const l = P({
    get: () => n.value.get(t) ?? !1,
    set: (o) => n.value.set(t, o)
  });
  return xv(() => {
    n.value.delete(t);
  }), l;
}
function qv(e) {
  const t = (l) => ({
    property: l,
    value: e.getPropertyValue(l),
    priority: e.getPropertyPriority(l)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: l }) => l);
  return n.length ? n : [t("overflow")].filter(({ value: l }) => l);
}
const Mv = /\bsize\b/;
function hs(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || Mv.test(n ?? "") || !!l && l !== "visible";
}
function gc(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : gc(n);
  }
}
function Dv(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && gc(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Vv = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Lv = /android/i;
function Bv() {
  return typeof navigator < "u" && Lv.test(navigator.userAgent);
}
function yc(e) {
  const t = M(!1), n = M(!0), l = M(!1), o = P(() => t.value && n.value);
  function r() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function i(s) {
    s.data && (Vv.test(s.data) ? (n.value = !0, l.value = !0) : Bv() && !l.value && (n.value = !1));
  }
  function a(s) {
    He(() => {
      t.value = !1, e == null || e(s);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: o,
    handleCompositionStart: r,
    handleCompositionUpdate: i,
    handleCompositionEnd: a
  };
}
function ua(e) {
  const t = Al({ dir: M("ltr") });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Tr(e) {
  const t = rt(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((o) => {
    l[Ul(St(o))] = (...r) => e(o, ...r);
  }), l;
}
const ms = /^[\x20-\x7E]*$/, Oi = new RegExp("\\p{M}", "gu"), Nv = /[\p{P}\s]/u, jv = new RegExp("\\p{Decimal_Number}{2}", "u");
function gs(e, t) {
  if (t != null && t.ignorePunctuation && Nv.test(e) || t != null && t.numeric && jv.test(e)) return !0;
  if (ms.test(e)) return !1;
  const n = e.normalize("NFD").replace(Oi, "");
  return n.length !== e.length || !ms.test(n);
}
function Uv(e) {
  const t = P(() => h(e)), n = P(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), l = P(() => {
    var a;
    const r = n.value.compare;
    if (((a = t.value) == null ? void 0 : a.usage) !== "sort") return r;
    const i = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (s, c) => {
      const u = r(s, c);
      return u === 0 ? 0 : i(s, c) || u;
    };
  });
  function o(r, i, a) {
    if (i.length === 0) return !0;
    r = r.normalize("NFC"), i = i.normalize("NFC");
    const s = n.value.compare;
    if (r[a](i)) return !0;
    if (!r.length) return !1;
    const c = Math.min(r.length, i.length), u = r.length - c, d = a === "endsWith" ? u : 0, p = a === "startsWith" ? 0 : u;
    for (let b = d; b <= p; b++) if (s(r.slice(b, b + c), i) === 0) return !0;
    const f = t.value;
    if (!gs(r, f) && !gs(i, f)) return !1;
    const v = [0];
    for (const b of r) v.push(v.at(-1) + b.length);
    const y = l.value, _ = a === "startsWith" ? 1 : v.length - 1, g = a !== "startsWith" && r.search(Oi) < 0 && i.search(Oi) < 0;
    for (let b = 0; b < _; b++) {
      const m = v[b], C = r.slice(m, v[b + 1]);
      if (g && b + 1 < _ && s(C, "") === 0) {
        if (a === "includes" && s(C, i) === 0) return !0;
        continue;
      }
      const R = y(r.slice(m), i);
      if (R === 0) return !0;
      if (a === "endsWith" || b + 2 === v.length) continue;
      const I = y(C, i);
      if (I === 0) return !0;
      if (I > 0 || R < 0) continue;
      let q = b + 2, U = v.length - 2;
      for (; q <= U; ) {
        const O = Math.floor((q + U) / 2), te = y(r.slice(m, v[O]), i);
        if (te === 0) return !0;
        te < 0 ? q = O + 1 : U = O - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (r, i) => o(r, i, "startsWith"),
    endsWith: (r, i) => o(r, i, "endsWith"),
    contains: (r, i) => o(r, i, "includes")
  };
}
let Qr = 0;
function Hv(e = !0) {
  en((t) => {
    if (!Et || !Qe(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? nr()), document.body.insertAdjacentElement("beforeend", n[1] ?? nr()), Qr++, t(() => {
      Qr === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Qr--;
    });
  });
}
function nr(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function ca(e) {
  return P(() => {
    var t;
    return Qe(e) ? !!((t = tl(e)) != null && t.closest("form")) : !0;
  });
}
function bc(e, t) {
  if (!t.default) return null;
  const n = aa(t.default()), l = n.findIndex((s) => s.type !== zt);
  if (l === -1) return n;
  const o = n[l], r = o.props ? Ae(e, o.props) : e;
  r !== e && delete r.ref;
  const i = Tn({
    ...o,
    props: {}
  }, r);
  i.props.disabled === !1 && ra(i.type) && (i.props.disabled = void 0);
  const a = fc(i.type, i.props);
  return a && (i.props["aria-disabled"] = a), n.length === 1 ? i : (n[l] = i, n);
}
const ys = /* @__PURE__ */ be({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = rt();
    return () => bc(e, t);
  }
}), Kv = [
  "area",
  "img",
  "input"
];
function Ai(e) {
  return !!e && typeof e == "object" && (!!e.template || Ai(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Ai));
}
function zv(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Ai(t);
}
const Wv = /^[a-z][\w.-]*$/i, Gv = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Jv = /[_.]/;
function Yv(e) {
  return !Wv.test(e) || Gv.test(e) ? !1 : e.includes("-") || !Jv.test(e);
}
function Xv(e) {
  return typeof e == "string" ? !Yv(e) : zv(e);
}
const $e = /* @__PURE__ */ be({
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
    const { attrs: t, slots: n } = rt(), l = Ie(e);
    return () => {
      const o = l.as;
      if (l.asChild || o === "template") return bc(t, n);
      if (typeof o == "string" && Kv.includes(o)) return xt(o, t);
      const i = Xv(o) ? "div" : o, a = fc(i, t);
      return xt(i, a ? {
        ...t,
        "aria-disabled": a
      } : t, { default: n.default });
    };
  }
});
function wc(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return tl(e);
}
function Rn() {
  const e = M(), t = P(() => wc(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Re() {
  const e = rt(), t = M(), n = P(() => i());
  function l() {
    var v;
    r((v = t.value) == null ? void 0 : v.$), n.value !== i() && ef(t);
  }
  $n(l);
  let o;
  function r(v) {
    var y;
    for (; v; v = (y = v.subTree) == null ? void 0 : y.component)
      v.type === $e && !v.props.asChild && v.props.as !== "template" || (o ?? (o = /* @__PURE__ */ new WeakSet()), o.has(v) || (o.add(v), $n(l, v)));
  }
  function i() {
    return wc(t.value);
  }
  if (!Et) return {
    forwardRef: (v) => {
      t.value = v;
    },
    currentRef: t,
    currentElement: n
  };
  const a = Object.assign({}, e.exposed), s = {};
  for (const v in e.props) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[v]
  });
  if (Object.keys(a).length > 0) for (const v in a) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => a[v]
  });
  Object.defineProperty(s, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const v = t.value;
      return v ? v instanceof Element ? v : v.$el : e.vnode.el;
    }
  }), e.exposed = s;
  let c, u, d = [];
  function p(v) {
    let y = 0;
    for (const _ in v) if (d[y++] !== _) return !1;
    return y === d.length;
  }
  function f(v) {
    if (v && v === c && v.$.exposed === u && v.$.vnode.el && p(u)) {
      t.value = v;
      return;
    }
    const y = !v || "$el" in v && !(v.$ ? v.$.vnode.el : v.$el);
    if (t.value = y ? null : v, c = void 0, u = void 0, d = [], y) {
      e.exposed = s, n.value;
      return;
    }
    if (r(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const _ = v.$.exposed;
      let g = s;
      for (const b in _) {
        d.push(b), g === s && (g = Object.defineProperties({}, Object.getOwnPropertyDescriptors(s)));
        const m = Object.getOwnPropertyDescriptor(s, b);
        Object.defineProperty(g, b, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var I, q;
            const C = t.value, R = C instanceof Element || (I = C == null ? void 0 : C.$) == null ? void 0 : I.exposed;
            return R && b in R ? R[b] : (q = m == null ? void 0 : m.get) == null ? void 0 : q.call(m);
          }
        });
      }
      e.exposed = g, c = v, u = _;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function Cc(e) {
  const t = rt(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((i, a) => {
    const s = (t == null ? void 0 : t.type.props[a]).default;
    return s !== void 0 && (i[a] = s), i;
  }, {}), l = [];
  let o;
  if (t) {
    const i = o = At(0);
    _r(() => {
      let a = 0;
      for (const s in t.vnode.props) if (l[a++] !== s) {
        i.value++;
        return;
      }
      a !== l.length && i.value++;
    });
  }
  const r = rf(e);
  return P(() => {
    o == null || o.value;
    const i = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(a).forEach((s) => {
      l.push(s), i[St(s)] = a[s];
    }), Object.keys({
      ...n,
      ...i
    }).reduce((s, c) => (r.value[c] !== void 0 && (s[c] = r.value[c]), s), {});
  });
}
function Zv(e, t) {
  const n = Cc(e), l = t ? Tr(t) : {};
  return P(() => ({
    ...n.value,
    ...l
  }));
}
function _c() {
  var t, n;
  const e = (n = (t = rt()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const ei = Symbol.for("reka-ui:agent"), sn = globalThis[ei] || (globalThis[ei] = {});
function Pl(e, t, n, l, o) {
  var r;
  (r = sn.root) == null || r.call(sn, e, t, n, l, o);
}
function xc(e, t, n, l) {
  var o;
  (o = sn.item) == null || o.call(sn, e, t, n, l);
}
var Qv = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, il = /* @__PURE__ */ new WeakMap(), So = /* @__PURE__ */ new WeakMap(), ko = {}, ti = 0, Sc = function(e) {
  return e && (e.host || Sc(e.parentNode));
}, eh = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = Sc(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, th = function(e, t, n, l) {
  var o = eh(t, Array.isArray(e) ? e : [e]);
  ko[n] || (ko[n] = /* @__PURE__ */ new WeakMap());
  var r = ko[n], i = [], a = /* @__PURE__ */ new Set(), s = new Set(o), c = function(d) {
    !d || a.has(d) || (a.add(d), c(d.parentNode));
  };
  o.forEach(c);
  var u = function(d) {
    !d || s.has(d) || Array.prototype.forEach.call(d.children, function(p) {
      if (a.has(p))
        u(p);
      else
        try {
          var f = p.getAttribute(l), v = f !== null && f !== "false", y = (il.get(p) || 0) + 1, _ = (r.get(p) || 0) + 1;
          il.set(p, y), r.set(p, _), i.push(p), y === 1 && v && So.set(p, !0), _ === 1 && p.setAttribute(n, "true"), v || p.setAttribute(l, "true");
        } catch (g) {
          console.error("aria-hidden: cannot operate on ", p, g);
        }
    });
  };
  return u(t), a.clear(), ti++, function() {
    i.forEach(function(d) {
      var p = il.get(d) - 1, f = r.get(d) - 1;
      il.set(d, p), r.set(d, f), p || (So.has(d) || d.removeAttribute(l), So.delete(d)), f || d.removeAttribute(n);
    }), ti--, ti || (il = /* @__PURE__ */ new WeakMap(), il = /* @__PURE__ */ new WeakMap(), So = /* @__PURE__ */ new WeakMap(), ko = {});
  };
}, nh = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var l = Array.from(Array.isArray(e) ? e : [e]), o = Qv(e);
  return o ? (l.push.apply(l, Array.from(o.querySelectorAll("[aria-live], script"))), th(l, o, n, "aria-hidden")) : function() {
    return null;
  };
};
function lh(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  fe(() => tl(e), async (l, o, r) => {
    var s;
    if (n(), !l) return;
    let i = !1;
    if (r(() => {
      i = !0;
    }), await He(), await He(), i) return;
    let a = !1;
    try {
      a = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    a || ((s = sn.hiding) == null || s.call(sn), t = nh(l));
  }, { flush: "sync" }), Pt(n);
}
function fn(e, t = "reka") {
  const n = Al({ useId: void 0 }), l = n.useId ? n.useId() : wr();
  return t ? `${t}-${l}` : l;
}
function oh() {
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
const Pi = /* @__PURE__ */ new WeakMap();
function rh(e, t, n) {
  let l = Pi.get(e);
  l || Pi.set(e, l = {});
  let o = l[t];
  if (o) return o;
  if (o = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: At()
  }, n) {
    const r = Object.getOwnPropertyDescriptor(e, t);
    let i = r == null ? void 0 : r.value;
    const a = r != null && r.get ? () => r.get.call(e) : () => i, { types: s, id: c } = o;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = rt(), d = a();
        return u && s.has(u.type) ? d : c.value || d;
      },
      set: r != null && r.set ? (u) => {
        r.set.call(e, u);
      } : (u) => {
        i = u;
      }
    });
  }
  return o;
}
function bs(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function kc(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function ws(e) {
  return e.provides;
}
function ih(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = ws(n);
    if (!(n.parent && l === ws(n.parent)) && Object.getOwnPropertySymbols(l).some((o) => l[o] === t))
      return n;
  }
}
function Nl(e, t) {
  if (e) {
    if (e.component)
      t(e.component), Nl(e.component.subTree, t);
    else if (e.suspense)
      Nl(e.suspense.activeBranch, t), Nl(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) Nl(n, t);
  }
}
function ah(e, t) {
  var l;
  const n = ih(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), Nl(n.subTree, (o) => {
    var r;
    o !== e && !o.isUnmounted && o.update && ((r = o.proxy) == null || r.$forceUpdate());
  }));
}
function Ec(e) {
  var l, o;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((o = e.subTree.props) == null ? void 0 : o.id) ? n : void 0;
}
function Cs(e, t, n, l, o, r) {
  var d;
  const i = !((d = Pi.get(t)) != null && d[n]), a = rh(t, n, l);
  a.types.add(e.type);
  const s = () => {
    const p = o && Ec(e) || kc(e);
    p ? a.claims.set(e, p) : a.claims.delete(e), bs(a);
  };
  s(), i && l && ah(e, t);
  let c, u;
  if (o) {
    const p = () => {
      var v;
      s();
      const f = (v = e.subTree) == null ? void 0 : v.el;
      f === u || typeof MutationObserver > "u" || (u = f ?? void 0, c ?? (c = new MutationObserver(s)), c.disconnect(), f instanceof Element && c.observe(f, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    r ? Xe(p, e) : p(), $n(p, e);
  } else _r(s, e);
  Pt(() => {
    c == null || c.disconnect(), a.claims.delete(e), bs(a);
  }, e);
}
function Oc(e, t, n = !0) {
  const l = rt();
  if (!l) return;
  const o = !!l.props.asChild;
  kc(l) ? Cs(l, e, t, n, o, !0) : o && Xe(() => {
    Ec(l) && Cs(l, e, t, n, !0, !1);
  });
}
function sh(e) {
  const t = M(), n = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.width) ?? 0;
  }), l = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.height) ?? 0;
  });
  let o;
  return Xe(() => {
    const r = tl(e);
    r ? (t.value = {
      width: r.offsetWidth,
      height: r.offsetHeight
    }, o = new ResizeObserver((i) => {
      if (!Array.isArray(i) || !i.length) return;
      const a = i[0];
      let s, c;
      if ("borderBoxSize" in a) {
        const u = a.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        s = d.inlineSize, c = d.blockSize;
      } else
        s = r.offsetWidth, c = r.offsetHeight;
      t.value = {
        width: s,
        height: c
      };
    }), o.observe(r, { box: "border-box" })) : t.value = void 0;
  }), $t(() => {
    o == null || o.disconnect(), o = void 0;
  }), {
    width: n,
    height: l
  };
}
function uh(e, t) {
  const n = M(e);
  function l(r) {
    return t[n.value][r] ?? n.value;
  }
  return {
    state: n,
    dispatch: (r) => {
      n.value = l(r);
    }
  };
}
function nl() {
  var e;
  return ((e = Al(null)) == null ? void 0 : e.translate) ?? Rv;
}
const _s = /* @__PURE__ */ new WeakMap();
function Ac(e) {
  let t = _s.get(e);
  return t || (t = M(0), _s.set(e, t)), t;
}
function Pc(e, t) {
  for (const n of t) {
    const l = M(e[n]);
    Object.defineProperty(e, n, {
      enumerable: !0,
      get: () => l.value,
      set: (o) => {
        l.value = o;
      }
    });
  }
  return e;
}
function ch(e, t, n) {
  const l = Sr();
  let o = l.id;
  typeof o == "string" && o ? e.triggerId = o : e.triggerId, _r(() => {
    l.id !== o && (o = l.id, typeof o == "string" && o && (e.triggerId = o));
  });
  const r = () => {
    var a;
    const i = (a = t.value) == null ? void 0 : a.id;
    i && i !== e.triggerId && (e.triggerId = i);
  };
  Xe(r), $n(r);
}
function $c(e, t) {
  ch({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), dh(e, t);
}
function dh(e, t) {
  fe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Tc(e, t) {
  const n = Ac(e), l = rt();
  let o = !1;
  const r = (p) => {
    p !== o && (o = p, n.value += p ? 1 : -1);
  };
  let i = !1;
  const a = () => {
    const p = t.value;
    return !!p && (i ? p.isConnected : !!p.parentNode);
  };
  let s, c;
  const u = () => {
    var f;
    if (s ?? (s = new MutationObserver(() => {
      var v;
      a() ? !i && t.value.parentNode !== c && u() : (r(!1), i ? s.disconnect() : (v = l.proxy) == null || v.$forceUpdate());
    })), s.disconnect(), i) {
      o && s.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (f = t.value) == null ? void 0 : f.parentNode;
    const p = l.vnode.el;
    for (const v of c ? [c] : [p, p == null ? void 0 : p.parentNode]) v && s.observe(v, { childList: !0 });
  }, d = () => {
    r(a()), u();
  };
  Ru(() => {
    for (let p = l.parent; p && !i; p = p.parent) i = !!p.isDeactivated;
    r(!i);
  }), Xe(d), fe(t, d, { flush: "post" }), Xi(() => {
    i = !1, d();
  }), Zi(() => {
    i = !0, d();
  }), Pt(() => {
    s == null || s.disconnect(), r(!1);
  });
}
function Ic(e, t = e) {
  const n = Ac(t);
  return P(() => n.value > 0 && e.contentId || void 0);
}
function fh(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function ph(e) {
  const t = pc("", 1e3), n = (r, i, a) => (t.value = t.value + r, hh(i, t.value, a, fh));
  return {
    search: t,
    handleTypeaheadSearch: (r, i) => {
      const a = n(r, i, i.find((s) => s.ref === nt()));
      return a && a.ref.focus(), a == null ? void 0 : a.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function vh(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function hh(e, t, n, l = String) {
  const r = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1;
  let a = vh(e, Math.max(i, 0));
  r.length === 1 && (a = a.filter((u) => u !== n));
  const c = a.find((u) => l(u).toLowerCase().startsWith(r.toLowerCase()));
  return c !== n ? c : void 0;
}
function mh(e, t) {
  var b;
  const n = M(), l = M("none"), o = M(e), r = e.value ? "mounted" : "unmounted";
  let i;
  const a = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? $r, { state: s, dispatch: c } = uh(r, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (m) => {
    var C;
    if (Et) {
      const R = new CustomEvent(m, {
        bubbles: !1,
        cancelable: !1
      });
      (C = t.value) == null || C.dispatchEvent(R);
    }
  };
  let d = !1;
  const p = () => {
    u("enter"), Vl(t.value) === "none" && u("after-enter");
  };
  fe(e, async (m, C) => {
    var I;
    const R = C !== m;
    if (await He(), R) {
      d = !1;
      const q = l.value, U = Vl(t.value);
      m ? (c("MOUNT"), t.value ? p() : d = !0) : U === "none" || U === "undefined" || ((I = n.value) == null ? void 0 : I.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : C && q !== U ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (m) => {
    if (m.target !== t.value) return;
    const C = Vl(t.value), R = C.includes(CSS.escape(m.animationName)), I = s.value === "mounted" ? "enter" : "leave";
    if (R && (u(`after-${I}`), c("ANIMATION_END"), !o.value)) {
      const q = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", i = a == null ? void 0 : a.setTimeout(() => {
        var U;
        ((U = t.value) == null ? void 0 : U.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = q);
      });
    }
    C === "none" && c("ANIMATION_END");
  }, v = (m) => {
    m.target === t.value && (l.value = Vl(t.value));
  }, y = fe(t, (m, C, R) => {
    m ? (n.value = getComputedStyle(m), m.addEventListener("animationstart", v), m.addEventListener("animationcancel", f), m.addEventListener("animationend", f), R(() => {
      n.value = void 0, i !== void 0 && (a == null || a.clearTimeout(i)), m.removeEventListener("animationstart", v), m.removeEventListener("animationcancel", f), m.removeEventListener("animationend", f);
    }), d && (d = !1, p())) : c("ANIMATION_END");
  }, { immediate: !0 }), _ = fe(s, (m) => {
    l.value = m === "mounted" ? Vl(t.value) : "none";
  });
  return $t(() => {
    y(), _(), i !== void 0 && (a == null || a.clearTimeout(i));
  }), { isPresent: P(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function Vl(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var mo = /* @__PURE__ */ be({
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
    var c;
    const { present: l, forceMount: o } = Fn(e), r = M(), { isPresent: i } = mh(l, r);
    n({ present: i });
    let a = t.default({ present: i.value });
    a = aa(a || []);
    const s = rt();
    if (a && (a == null ? void 0 : a.length) > 1) {
      const u = (c = s == null ? void 0 : s.parent) != null && c.type.name ? `<${s.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${u}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((d) => `  - ${d}`).join(`
`)
      ].join(`
`));
    }
    return () => o.value || l.value || i.value ? xt(t.default({ present: i.value })[0], { ref: (u) => {
      const d = tl(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? r.value = d.firstElementChild : r.value = d), d) : (r.value = void 0, d);
    } }) : null;
  }
});
function Rc(e) {
  const t = Object.keys(e), n = El(), l = At(0);
  let o = !1;
  function r() {
    if (o = !0, !Et || n && !n.active) return;
    const i = () => fe(t.map((a) => e[a]), () => {
      l.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(i) : i();
  }
  return () => {
    const i = {};
    if (o) {
      for (const a of t) i[a] = e[a]();
      return i;
    }
    l.value;
    for (const a of t) {
      let s = !1, c;
      Object.defineProperty(i, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, c = e[a](), o || r()), c;
        }
      });
    }
    return i;
  };
}
const [mn, gh] = /* @__PURE__ */ at("DialogRoot");
var yh = /* @__PURE__ */ be({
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
    const n = e, o = /* @__PURE__ */ dn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), r = M(), i = M(), a = M(!1), { modal: s, unmountOnHide: c } = Fn(n), u = mn(null), d = M(0);
    let p;
    if (u) {
      const v = Symbol("nestedDialog");
      fe([o, d], ([y, _]) => u.onNestedOpenChange(v, _ + (y ? 1 : 0)), { immediate: !0 }), Pt(() => u.onNestedOpenChange(v, 0));
    }
    const f = gh(Pc({
      open: o,
      modal: s,
      unmountOnHide: c,
      openModal: () => {
        o.value = !0;
      },
      onOpenChange: (v) => {
        o.value = v;
      },
      onOpenToggle: () => {
        o.value = !o.value;
      },
      contentId: "",
      titleId: "",
      descriptionId: "",
      triggerElement: r,
      contentElement: i,
      overlayPresent: a,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (v, y) => {
        p ?? (p = /* @__PURE__ */ new Map()), y > 0 ? p.set(v, y) : p.delete(v);
        let _ = 0;
        for (const g of p.values()) _ += g;
        d.value = _;
      }
    }, ["contentId"]));
    return Pl("dialog", f, n), (v, y) => ae(v.$slots, "default", {
      open: h(o),
      close: () => o.value = !1
    });
  }
}), bh = yh, wh = /* @__PURE__ */ be({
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
    Re();
    const n = mn();
    return (l, o) => (w(), K(h($e), Ae(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: o[0] || (o[0] = (r) => h(n).onOpenChange(!1))
    }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Ch = wh;
const _h = "kept", al = (e) => e.arg === _h, Fc = (e) => ({
  ...e,
  transition: null
}), xs = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : Fc(e);
}, qc = {
  name: "show",
  beforeMount(e, t, n, l) {
    al(t) && Ft.beforeMount(e, t, xs(n), l);
  },
  mounted(e, t, n, l) {
    al(t) && Ft.mounted(e, t, xs(n), l);
  },
  updated(e, t, n, l) {
    var r;
    const o = ((r = l.dirs) == null ? void 0 : r.some((i) => i.dir === qc && al(i))) ?? !1;
    al(t) ? o ? Ft.updated(e, t, n, l) : Ft.beforeMount(e, t, Fc(n), null) : o && Ft.updated(e, {
      ...t,
      value: !0
    }, n, l);
  },
  beforeUnmount(e, t, n, l) {
    al(t) && Ft.beforeUnmount(e, t, n, l);
  },
  getSSRProps(e) {
    return al(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, ni = "focusScope.autoFocusOnMount", li = "focusScope.autoFocusOnUnmount", Ss = {
  bubbles: !1,
  cancelable: !0
}, $i = /* @__PURE__ */ new WeakMap();
function Cl(e) {
  var o;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = $i.get(e);
  for (let r = n == null ? void 0 : n.parent; r; r = r.parent) if (r.focusLeftAtUnmount !== void 0) return r.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (o = l == null ? void 0 : l.shadowRoot) != null && o.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let r = l; r; r = r.parentElement ?? r.getRootNode().host ?? null) {
    if (r === e) return !1;
    for (let i = $i.get(r); i; i = i.parent) if (i === n) return !1;
  }
  return !0;
}
function Bo(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function xh(e, { select: t = !1 } = {}) {
  const n = nt();
  for (const l of e)
    if (yt(l, { select: t }), nt() !== n) return !0;
}
function ks(e, t = Ti(e)) {
  const n = Ri(t, e), l = Ri([...t].reverse(), e);
  return [n, l];
}
function Ti(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const o = l.tagName === "INPUT" && l.type === "hidden";
    return Sh(l) || l.hidden || o ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return kh(t, e).sort((l, o) => l.tabIndex === o.tabIndex ? 0 : l.tabIndex === 0 ? 1 : o.tabIndex === 0 ? -1 : l.tabIndex - o.tabIndex);
}
function Sh(e) {
  return !!e.disabled || e.matches(":disabled");
}
function _l(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Ii(e, t) {
  return _l(e) && _l(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function kh(e, t) {
  const n = e.filter((o) => _l(o) && o.checked && o.name !== "" && !da(o, { upTo: t }));
  if (!n.length) return e;
  const l = nt();
  return e.filter((o) => !_l(o) || o === l || n.includes(o) || !n.some((r) => Ii(r, o)));
}
function Eh(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((o) => Ii(o, t)));
  const l = _l(t) ? [t] : [];
  return e.filter((o, r) => !_l(o) || o.name === "" ? r > n : da(o, {}) || !o.checked && l.some((i) => Ii(i, o)) ? !1 : (l.push(o), r > n));
}
function Ri(e, t) {
  for (const n of e) if (!da(n, { upTo: t })) return n;
}
function da(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Oh(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function yt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = nt();
    e.focus({ preventScroll: !0 }), e !== n && Oh(e) && t && e.select();
  }
}
const Bt = /* @__PURE__ */ Ol({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Ah = "dismissableLayer.pointerDownOutside", Ph = "dismissableLayer.focusOutside";
function $h(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Mc(e, t) {
  if (!$h(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Bt.layersRoot].some((i) => i.contains(t) && !i.contains(e)))
    return !1;
  const o = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || o.indexOf(l) < o.indexOf(n)));
}
function Th(e, t, n = !0, l = () => !0) {
  const o = M(!1), r = M(() => {
  }), i = /* @__PURE__ */ new WeakMap();
  let a = !1, s = [], c = () => {
  };
  function u() {
    a = !1, c();
    const p = s;
    s = [], p.forEach((f) => f());
  }
  function d(p) {
    a ? s.push(p) : p();
  }
  return en((p) => {
    var b;
    if (!Et || !Qe(n)) return;
    const f = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, v = () => u(), y = (m) => {
      a && u(), i.set(m, l());
    }, _ = async (m) => {
      const C = m.target;
      if (!(!(t != null && t.value) || !C)) {
        if (!(i.get(m) ?? l())) {
          f.removeEventListener("click", r.value), o.value = !1;
          return;
        }
        if (Mc(t.value, C)) {
          f.removeEventListener("click", r.value), o.value = !1;
          return;
        }
        if (m.target && !o.value) {
          let q = function() {
            ia(Ah, e, I);
          };
          var R = q;
          const I = { originalEvent: m };
          if (m.pointerType === "touch") {
            f.removeEventListener("click", r.value), r.value = () => {
              q(), u();
            }, f.addEventListener("click", r.value, { once: !0 }), a = !0, c();
            let U;
            const O = () => {
              window.clearTimeout(U), U = window.setTimeout(u);
            };
            f.addEventListener("click", O, !0), c = () => {
              window.clearTimeout(U), f.removeEventListener("click", O, !0), c = () => {
              };
            };
          } else q();
        } else f.removeEventListener("click", r.value);
        o.value = !1;
      }
    }, g = window.setTimeout(() => {
      f.addEventListener("pointerdown", y, !0), f.addEventListener("pointerdown", _), f.addEventListener("pointercancel", v, !0);
    }, 0);
    p(() => {
      window.clearTimeout(g), f.removeEventListener("pointerdown", y, !0), f.removeEventListener("pointerdown", _), f.removeEventListener("pointercancel", v, !0), f.removeEventListener("click", r.value), a = !1, s = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      Qe(n) && (o.value = !0);
    },
    runAfterTouchPress: d
  };
}
function Ih(e, t, n = !0) {
  const l = M(!1);
  return en((o) => {
    var a;
    if (!Et || !Qe(n)) return;
    const r = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, i = async (s) => {
      if (!(t != null && t.value)) return;
      await He(), await He();
      const c = s.target;
      !t.value || !c || Mc(t.value, c) || s.target && !l.value && ia(Ph, e, { originalEvent: s });
    };
    r.addEventListener("focusin", i), o(() => r.removeEventListener("focusin", i));
  }), {
    onFocusCapture: () => {
      Qe(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      Qe(n) && (l.value = !1);
    }
  };
}
var Rh = /* @__PURE__ */ be({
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
    const n = e, l = t, o = P(() => n.present && !n.exiting), { forwardRef: r, currentElement: i } = Re(), a = P(() => {
      var f;
      return ((f = i.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), s = P(() => [...Bt.layersRoot].filter((f) => f.ownerDocument === a.value)), c = P(() => [...Bt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === a.value)), u = P(() => {
      let f = -1;
      return s.value.forEach((v, y) => {
        c.value.includes(v) && (f = y);
      }), !!i.value && s.value.indexOf(i.value) >= f;
    }), d = Th(async (f) => {
      const v = [...Bt.branches].some((y) => y == null ? void 0 : y.contains(f.target));
      !o.value || v || (l("pointerDownOutside", f), l("interactOutside", f), await He(), f.defaultPrevented || l("dismiss"));
    }, i, () => o.value, () => u.value), p = Ih((f) => d.runAfterTouchPress(() => {
      const v = [...Bt.branches].some((y) => y == null ? void 0 : y.contains(f.target));
      !o.value || v || (l("focusOutside", f), l("interactOutside", f), f.defaultPrevented || l("dismiss"));
    }), i);
    return io(i, "focus", p.onFocusCapture, { capture: !0 }), io(i, "blur", p.onBlurCapture, { capture: !0 }), Av("Escape", (f) => {
      !o.value || !i.value || s.value.at(-1) !== i.value || (l("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), l("dismiss")));
    }, { target: () => {
      var f;
      return ((f = a.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), fe([
      i,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, v, y], _, g) => {
      if (!(!f || !y) && v) {
        const b = f.ownerDocument;
        hc(b, f), Bt.layersWithOutsidePointerEventsDisabled.add(f), g(() => {
          Bt.layersWithOutsidePointerEventsDisabled.delete(f), mc(b, f);
        });
      }
    }, { immediate: !0 }), fe([i, o], ([f, v], y, _) => {
      !f || !v || (Bt.layersRoot.add(f), _(() => {
        Bt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), en((f) => {
      f(() => {
        i.value && (Bt.layersRoot.delete(i.value), Bt.layersWithOutsidePointerEventsDisabled.delete(i.value));
      });
    }), (f, v) => (w(), K(h($e), {
      ref: h(r),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Qt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: h(d).onPointerDownCapture
    }, {
      default: $(() => [ae(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Dc = Rh;
const Fh = /* @__PURE__ */ hv(() => M([]));
function qh() {
  const e = Fh();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = Es(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = Es(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function Es(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const Os = Symbol("FocusScopeNode");
var Mh = /* @__PURE__ */ be({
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
    const n = e, l = t, { currentRef: o, currentElement: r } = Re(), i = M(null), a = qh(), s = { parent: Sn(Os, void 0) };
    kr(Os, s), fe(r, (v) => {
      v && $i.set(v, s);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ Ol({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const v = r.value, y = i.value;
      if (!n.trapped || u.paused || !v || y === null) return;
      const _ = nt();
      if (_ && Bo(v, _)) {
        i.value = _;
        return;
      }
      v.contains(y) || yt(v);
    }
    en((v) => {
      var X, pe;
      if (!Et) return;
      const y = r.value;
      if (!n.trapped) return;
      const _ = (y == null ? void 0 : y.ownerDocument) ?? document, g = y ? y.getRootNode() : _;
      let b = [], m;
      function C() {
        b.forEach((le) => le.remove()), b = [];
      }
      function R() {
        const le = nt();
        u.paused || !y || b.length || (le == null ? void 0 : le.tagName) !== "IFRAME" || !Bo(y, le) || (i.value ?? (i.value = le), b = [nr("data-reka-focus-scope-guard"), nr("data-reka-focus-scope-guard")], y.before(b[0]), y.after(b[1]));
      }
      c = () => u.paused ? C() : R();
      function I() {
        clearTimeout(m), m = setTimeout(R, 0);
      }
      function q(le) {
        const ne = le.target, D = b.indexOf(ne);
        if (C(), !(u.paused || !y))
          if (D !== -1 && n.loop) {
            const [k, T] = ks(y);
            i.value = (D === 0 ? T : k) ?? i.value, yt(i.value, { select: !0 });
          } else y.contains(ne) ? i.value = ne : yt(i.value, { select: !0 });
      }
      function U(le) {
        if (u.paused || !y) return;
        const ne = le.relatedTarget;
        ne !== null && (y.contains(ne) || yt(i.value, { select: !0 }));
      }
      function O(le) {
        le.some((ne) => ne.removedNodes.length > 0) && d();
      }
      function te(le) {
        if (u.paused || !y) return;
        const ne = le.composedPath()[0];
        Bo(y, ne) || yt(i.value, { select: !0 });
      }
      g.addEventListener("focusin", q), g.addEventListener("focusout", U), g !== _ && _.addEventListener("focusin", te), (X = _.defaultView) == null || X.addEventListener("blur", I), ((pe = nt()) == null ? void 0 : pe.tagName) === "IFRAME" && I();
      const ce = new MutationObserver(O);
      y && ce.observe(y, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var le;
        g.removeEventListener("focusin", q), g.removeEventListener("focusout", U), g !== _ && _.removeEventListener("focusin", te), (le = _.defaultView) == null || le.removeEventListener("blur", I), clearTimeout(m), c = void 0, C(), ce.disconnect();
      });
    });
    function p(v, y) {
      const _ = new CustomEvent(ni, Ss), g = (b) => l("mountAutoFocus", b);
      v.addEventListener(ni, g), v.dispatchEvent(_), v.removeEventListener(ni, g), _.defaultPrevented || (xh(Ti(v), { select: !0 }), nt() === y && yt(v));
    }
    en(async (v) => {
      const y = r.value;
      let _ = !1;
      if (v(() => {
        _ = !0;
      }), await He(), !y || _) return;
      n.present !== !1 && a.add(u);
      const g = nt();
      !y.contains(g) && n.present !== !1 && p(y, g), v(() => {
        const m = new CustomEvent(li, Ss), C = (R) => {
          l("unmountAutoFocus", R);
        };
        y.addEventListener(li, C), s.focusLeftAtUnmount = Cl(y), y.dispatchEvent(m), y.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !m.defaultPrevented && !Cl(y) && yt(g ?? document.body, { select: !0 }), y.removeEventListener(li, C), a.remove(u), y.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (v, y) => {
      if (!Et) return;
      if (v === !1 && y === !0) {
        a.remove(u);
        return;
      }
      if (v !== !0 || y !== !1) return;
      a.add(u), await He();
      const _ = r.value;
      if (!_) return;
      const g = nt();
      _.contains(g) || p(_, g);
    });
    function f(v) {
      if (!n.loop && !n.trapped || u.paused || v.defaultPrevented) return;
      const y = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, _ = nt();
      if (y && _) {
        const g = v.currentTarget, b = Ti(g), [m, C] = ks(g, b);
        if (!(m && C))
          _ === g && v.preventDefault();
        else {
          const I = v.shiftKey ? [...b].reverse() : b;
          Ri(Eh(I, _), g) || (v.preventDefault(), n.loop && yt(v.shiftKey ? C : m, { select: !0 }));
        }
      }
    }
    return (v, y) => (w(), K(h($e), {
      ref_key: "currentRef",
      ref: o,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: $(() => [ae(v.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Vc = Mh;
function Dh(e) {
  return e ? "open" : "closed";
}
const Lc = /* @__PURE__ */ new WeakMap(), Vh = /* @__PURE__ */ new WeakSet();
function Lh(e, t) {
  if (Vh.delete(e)) return;
  const n = nt();
  n && t && Bo(t, n) || Lc.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function Bc(e) {
  return Lc.get(e) ?? void 0;
}
function lr(e) {
  return [Bc(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var Bh = /* @__PURE__ */ be({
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
    const n = e, l = t, o = mn(), { forwardRef: r, currentElement: i } = Re();
    return $c(o, i), Tc(o, i), o.titleId || (o.titleId = fn(void 0, "reka-dialog-title")), o.descriptionId || (o.descriptionId = fn(void 0, "reka-dialog-description")), Xe(() => {
      o.contentElement = i;
    }), fe(o.open, (a) => {
      a && Et && Lh(o, i.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), $t(() => {
      o.contentElement === i && (o.contentElement = At());
    }), (a, s) => (w(), K(h(Vc), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => l("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => l("closeAutoFocus", c))
    }, {
      default: $(() => [N(h(Dc), Ae({
        id: h(o).contentId,
        ref: h(r),
        as: e.as,
        "as-child": e.asChild,
        present: h(o).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": h(o).descriptionId,
        "aria-labelledby": h(o).titleId,
        "data-state": h(Dh)(h(o).open.value),
        "data-nested-dialog-open": h(o).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": h(o).nestedOpenDialogCount.value }
      }, a.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => h(o).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => l("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => l("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => l("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => l("pointerDownOutside", c))
      }), {
        default: $(() => [ae(a.$slots, "default")]),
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
}), Nc = Bh, Nh = /* @__PURE__ */ be({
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
    const n = e, l = t, o = mn(), r = sa(!1);
    fe([
      () => n.present,
      o.overlayPresent,
      o.open
    ], ([d, p, f]) => {
      d ? p ? r.value = !0 : f && (r.value = !1) : r.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const i = Tr(l), { forwardRef: a, currentElement: s } = Re(), c = P(() => o.open.value && n.present ? s.value : void 0);
    lh(c);
    const u = P(() => {
      const { present: d, ...p } = n;
      return p;
    });
    return fe(() => n.present, (d, p) => {
      !d && p && !Cl(o.contentElement.value ?? null) && yt(lr(o));
    }), (d, p) => (w(), K(Nc, Ae({
      ...u.value,
      ...h(i)
    }, {
      ref: h(a),
      present: e.present,
      "trap-focus": h(o).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: p[0] || (p[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), h(Cl)(f.target) || h(yt)(h(lr)(h(o))));
      }),
      onPointerDownOutside: p[1] || (p[1] = (f) => {
        const v = f.detail.originalEvent, y = v.button === 0 && v.ctrlKey === !0;
        (v.button === 2 || y) && f.preventDefault();
      }),
      onFocusOutside: p[2] || (p[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: $(() => [ae(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), jh = Nh, Uh = /* @__PURE__ */ be({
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
    const n = e, o = Tr(t);
    Re();
    const r = mn(), i = M(!1), a = M(!1), s = P(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return fe(() => n.present, (c, u) => {
      !c && u && (!i.value && !Cl(r.contentElement.value ?? null) && yt(lr(r)), i.value = !1, a.value = !1);
    }), (c, u) => (w(), K(Nc, Ae({
      ...s.value,
      ...h(o)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!i.value && !h(Cl)(d.target) && h(yt)(h(lr)(h(r))), d.preventDefault()), i.value = !1, a.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (i.value = !0, d.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const p = d.target;
        [h(r).triggerElement.value, h(Bc)(h(r))].some((v) => v == null ? void 0 : v.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && a.value && d.preventDefault();
      })
    }), {
      default: $(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Hh = Uh, Kh = /* @__PURE__ */ be({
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
    const n = e, l = t, o = mn(), r = Tr(l), { forwardRef: i } = Re(), a = P(() => n.forceMount || !o.unmountOnHide.value), s = P(() => !n.forceMount && !o.unmountOnHide.value), c = P(() => s.value ? "kept" : null), u = P(() => o.modal.value ? jh : Hh);
    return (d, p) => (w(), K(h(mo), {
      present: h(o).open.value,
      "force-mount": a.value
    }, {
      default: $(({ present: f }) => [Ct((w(), K(xr(u.value), Ae({
        ref: h(i),
        present: a.value ? f : !0
      }, {
        ...n,
        ...h(r),
        ...d.$attrs
      }), {
        default: $(() => [ae(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        h(qc),
        s.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), zh = Kh, Wh = /* @__PURE__ */ be({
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
    const t = e, n = mn(), l = sa(t.present);
    return fe(() => t.present, (o) => l.value = o), fe(() => t.present || n.open.value, (o) => n.overlayPresent.value = o, { immediate: !0 }), Pt(() => n.overlayPresent.value = !1), Re(), (o, r) => (w(), K(h($e), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": h(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: r[0] || (r[0] = Je(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: $(() => [ae(o.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), Gh = Wh, Jh = /* @__PURE__ */ be({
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
    const t = e, n = mn(), { forwardRef: l } = Re(), o = P(() => t.forceMount || !n.unmountOnHide.value);
    return (r, i) => {
      var a;
      return (a = h(n)) != null && a.modal.value ? (w(), K(h(mo), {
        key: 0,
        present: h(n).open.value,
        "force-mount": o.value
      }, {
        default: $(({ present: s }) => [Ct(N(Gh, Ae(r.$attrs, {
          ref: h(l),
          as: e.as,
          "as-child": e.asChild,
          present: o.value ? s : !0
        }), {
          default: $(() => [ae(r.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Ft, e.forceMount || h(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : Z("v-if", !0);
    };
  }
}), Yh = Jh, Xh = /* @__PURE__ */ be({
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
    const t = e, n = Al({}), l = P(() => {
      var r;
      return t.to ?? ((r = n.teleportTo) == null ? void 0 : r.value) ?? "body";
    }), o = /* @__PURE__ */ vc();
    return Pl("portal", t, t), (r, i) => h(o) || e.forceMount ? (w(), K(mf, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(r.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Z("v-if", !0);
  }
}), jc = Xh, Zh = /* @__PURE__ */ be({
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
    return (n, l) => (w(), K(h(jc), el(qn(t)), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Qh = Zh, em = /* @__PURE__ */ be({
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
    const t = e, n = mn();
    return Oc(n, "titleId"), Re(), (l, o) => (w(), K(h($e), Ae(t, { id: h(n).titleId }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), As = em;
const Ir = "data-reka-collection-item", Uc = `[${Ir}]`, Fi = "data-disabled";
function tm(e) {
  return e.getAttribute(Fi) !== "";
}
function nm(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Ir) || n.querySelector(Uc))) return !0;
  }
  return !1;
}
function lm(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Ps, Eo = !1;
function om(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Ps && (Ps = t, Eo = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), o = new t(() => {
      });
      o.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const r = o.takeRecords();
      o.disconnect(), Eo = r.length === 1 && r[0].addedNodes.length === 1;
    } catch {
      Eo = !1;
    }
  return Eo ? t : void 0;
}
function rm(e, t) {
  let n = null, l = [], o = null, r = !1, i = null, a, s = null;
  function c() {
    n = null, o = null, l = [];
  }
  function u() {
    if (c(), s) {
      try {
        i.disconnect();
      } catch {
      }
      s = null;
    }
  }
  function d(y) {
    for (let _ = 0; _ < y.length; _++) {
      const g = y[_];
      if (g.type === "attributes") {
        if (g.attributeName === Fi) {
          o = null;
          continue;
        }
      } else if (!nm(g.addedNodes) && !lm(g.removedNodes)) continue;
      c();
      return;
    }
  }
  function p(y) {
    const _ = Ie(e.value), g = y.querySelectorAll(Uc), b = [];
    for (let m = 0; m < g.length; m++) _.has(g[m]) && b.push(g[m]);
    if (r = b.length === _.size, r) l = b;
    else {
      const m = new Set(b);
      l = [];
      for (const C of _.keys()) m.has(C) || l.push(C);
      for (let C = 0; C < b.length; C++) l.push(b[C]);
    }
    n = l.map((m) => /* @__PURE__ */ Ol(_.get(m))), o = null;
  }
  function f() {
    const y = [];
    for (let _ = 0; _ < l.length; _++) tm(l[_]) && y.push(n[_]);
    return y;
  }
  function v(y = !1) {
    const _ = t.value;
    if (!_)
      return s && u(), [];
    const g = e.value.size, b = om(_);
    if (!b) {
      s && u(), p(_);
      const m = y ? n : f();
      return c(), m;
    }
    if (s !== _ || a !== b)
      u(), a !== b && (i = new b(d), a = b), i.observe(_, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Ir, Fi]
      }), s = _;
    else {
      const m = i.takeRecords();
      m.length && d(m);
    }
    return (!n || n.length !== g) && p(_), y ? n.slice() : r ? (o ?? (o = f())).slice() : f();
  }
  return {
    getItems: v,
    invalidate: c,
    reset: u
  };
}
function Hc() {
  const e = M(/* @__PURE__ */ new Map()), t = M(), n = rm(e, t), l = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, o = /* @__PURE__ */ be({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Rn();
      return fe(f, () => {
        t.value = f.value, n.reset();
      }), Pt(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => xt(ys, {
        ref: p,
        ...d
      }, u);
    }
  });
  function r(c, u) {
    let d;
    function p() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function f() {
      const v = c.value ?? void 0;
      v !== d && (p(), v && (d = mi(v), e.value.set(d, {
        ref: v,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Xe(f), $n(f), Pt(p);
  }
  const i = /* @__PURE__ */ be({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Rn();
      return en((v) => {
        if (f.value) {
          const y = mi(f.value);
          e.value.set(y, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), v(() => {
            e.value.delete(y), n.invalidate();
          });
        }
      }), () => xt(ys, {
        ...d,
        [Ir]: "",
        ref: p
      }, u);
    }
  }), a = P(() => Array.from(e.value.values())), s = P(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: r,
    api: {
      getItems: n.getItems,
      getItem: l,
      reactiveItems: a,
      itemMapSize: s,
      CollectionSlot: o,
      CollectionItem: i
    }
  };
}
function im(e) {
  return Sn(`${e}CollectionProvider`) ?? Hc();
}
function fa(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let o;
  if (n) {
    o = Hc(), kr(l, o);
    const { order: d } = o;
    fo(d.reset);
  } else o = im(t);
  const { getItems: r, getItem: i, reactiveItems: a, itemMapSize: s, CollectionSlot: c, CollectionItem: u } = o.api;
  return {
    getItems: r,
    getItem: i,
    reactiveItems: a,
    itemMapSize: s,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const $s = /* @__PURE__ */ new Set();
var Kc = class {
  constructor(e, t) {
    Tt(this, "strong");
    Tt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    Tt(this, "current");
    /** Tracked by readers that hold no cell. */
    Tt(this, "currentRef");
    Tt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    Tt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    Tt(this, "updating", !1);
    Tt(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = At(e), this.activeRef = At(this.isActive(e));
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
      ref: At(this.matches(this.current, e)),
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
      const n = t ?? $s, l = e ?? $s;
      for (const o of n) l.has(o) || this.flip(o, !1);
      for (const o of l) n.has(o) || this.flip(o, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function am(e) {
  return zc(new Kc(!1), e);
}
function zc(e, t, n) {
  const l = El();
  return e.pending = () => {
    let o = !1;
    const r = () => fe(t, (i) => {
      if (!o) {
        o = !0, e.start(i);
        return;
      }
      e.update(i), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    l ? l.run(r) : r();
  }, e;
}
var Wc = class {
  constructor(e) {
    Tt(this, "key");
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
function sm(e, t) {
  const n = new Wc(e);
  return El() && fo(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var um = /* @__PURE__ */ be({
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
      const { name: o } = l;
      return (t.feature === "fully-hidden" || String(l["aria-hidden"]) === "true") && typeof o == "string" && o ? o : void 0;
    }
    return (l, o) => (w(), K(h($e), {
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
      default: $(() => [ae(l.$slots, "default")]),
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
}), cm = um, dm = /* @__PURE__ */ be({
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
    const t = e, { primitiveElement: n, currentElement: l } = Rn(), o = P(() => t.checked ?? t.value);
    return fe(o, (r, i) => {
      if (!l.value) return;
      const a = l.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && r !== i) {
        const p = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(a, r ?? ""), a.dispatchEvent(p), a.dispatchEvent(f);
      }
    }, { flush: "post" }), (r, i) => (w(), K(cm, Ae({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...r.$attrs
    }, { as: "input" }), null, 16));
  }
}), Ts = dm, fm = /* @__PURE__ */ be({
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
    const t = e, n = P(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), l = P(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((o, r) => o !== null && typeof o == "object" ? Object.entries(o).map(([i, a]) => ({
      name: `${t.name}[${r}][${i}]`,
      value: a
    })) : {
      name: `${t.name}[${r}]`,
      value: o
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([o, r]) => ({
      name: `${t.name}[${o}]`,
      value: r
    })) : []);
    return (o, r) => n.value ? (w(), K(Ts, Ae({ key: e.name }, {
      ...t,
      ...o.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (w(!0), A(de, { key: 1 }, Le(l.value, (i) => (w(), K(Ts, Ae({ key: i.name }, { ref_for: !0 }, {
      ...t,
      ...o.$attrs
    }, {
      name: i.name,
      value: i.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), pa = fm;
function No(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => cl(l, t, n)) : cl(e, t, n);
}
function cl(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : kn(e, t);
}
const pm = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function jo(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!pm.has(l) || n && !xn(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [r, i] of e) if (!jo(r, t, n) || !jo(i, t, n)) return !1;
    return !0;
  }
  const o = l === "[object Object]" ? Object.values(e) : e;
  for (const r of o) if (!jo(r, t, n)) return !1;
  return !0;
}
function Is(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !xn(e)) return;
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
      return jo(e, /* @__PURE__ */ new Set(), n) ? `h:${Ei(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var vm = class {
  constructor(e, t) {
    Tt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Tt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !Et) return;
    const n = this.selector = new Kc(!0);
    zc(n, () => this.modelKeys(), (o) => {
      this.keyed.value = o !== null;
    });
    const l = n.pending;
    n.pending = () => {
      l(), this.keyed = At(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const l = Is(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new Wc(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return No(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), No(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = Is(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), No(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const hm = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function mm(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function gm(e, t, n) {
  const l = mm(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return hm[l];
}
const [Rr, ym] = /* @__PURE__ */ at("ListboxRoot"), [bm, Gc] = /* @__PURE__ */ at("ListboxHighlightScroll");
var wm = /* @__PURE__ */ be({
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
    const l = e, o = n, { multiple: r, max: i, highlightOnHover: a, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: p } = Fn(l), { getItems: f, getItem: v } = fa({ isProvider: !0 }), { handleTypeaheadSearch: y } = ph(), { primitiveElement: _, currentElement: g } = Rn(), b = oh(), m = ua(p), C = bm(null);
    Gc({
      suppressHighlightScroll: M(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const R = ca(g), I = M(), q = M(!1), U = M(!0), O = /* @__PURE__ */ dn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (r.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), te = new vm(() => O.value, l.by), ce = Rc({ modelValue: () => O.value });
    function X(B) {
      return !r.value || !i.value || B.length <= i.value ? !1 : (o("invalid", B[i.value]), !0);
    }
    function pe(B) {
      if (l.multiple) {
        const Q = Array.isArray(O.value) ? [...O.value] : [], re = Q.findIndex((ve) => cl(ve, B, l.by));
        if (l.selectionBehavior === "toggle" && re === -1 && X([...Q, B])) return !1;
        q.value = !0, l.selectionBehavior === "toggle" ? (re === -1 ? Q.push(B) : Q.splice(re, 1), O.value = Q) : (O.value = [B], I.value = B);
      } else
        q.value = !0, l.selectionBehavior === "toggle" && cl(O.value, B, l.by) ? O.value = void 0 : O.value = B;
      return setTimeout(() => {
        q.value = !1;
      }, 1), !0;
    }
    const le = M(null), ne = am(() => le.value), D = M(null), k = M(!1), T = M(!1);
    let Y = 0, j;
    const Ce = /* @__PURE__ */ Vo(), Ee = /* @__PURE__ */ Vo(), Ze = /* @__PURE__ */ Vo();
    function je() {
      return f().map((B) => B.ref);
    }
    function Pe(B, Q = !0, re) {
      if (!B) return;
      le.value = B;
      const ve = (C == null ? void 0 : C.suppressHighlightScroll.value) ?? !1;
      (re ?? U.value) && (ve ? le.value.focus({ preventScroll: !0 }) : le.value.focus()), ve ? C == null || C.onHighlightScrollRequest(Q ? () => {
        const Te = le.value;
        Te != null && Te.isConnected && Te.scrollIntoView({ block: "nearest" });
      } : void 0) : Q && le.value.scrollIntoView({ block: "nearest" });
      const ke = v(B);
      o("highlight", ke);
    }
    function ze() {
      Y++, j = void 0;
    }
    function Se(B) {
      var Lt;
      if (Y !== B) return;
      const Q = j;
      if (!Q || Q.token !== B) return;
      j = void 0;
      const re = g.value, ve = nt(), ke = !ve || ve === document.body || ve === document.documentElement, Te = !!Q.activeElement && Q.selectedElement.contains(Q.activeElement);
      if (k.value || u.value || !U.value || !(re != null && re.isConnected) || !ke || !Te || Q.selectedElement.isConnected || le.value && le.value !== Q.selectedElement) return;
      const qe = f(), We = Q.candidates.findIndex((H) => H.ref === Q.selectedElement);
      if (We === -1) return;
      (D.value === Q.selectedElement || !((Lt = D.value) != null && Lt.isConnected)) && (D.value = null);
      const et = (H) => {
        const L = qe.find((E) => cl(E.value, H.value, l.by));
        return L != null && L.ref.isConnected ? L : void 0;
      }, Ue = [...Q.candidates.slice(We + 1), ...Q.candidates.slice(0, We).reverse()];
      let it;
      for (const H of Ue) {
        const L = et(H);
        if (L) {
          it = L;
          break;
        }
      }
      it && Pe(it.ref);
    }
    function we(B, Q) {
      const re = ++Y;
      j = void 0;
      const ve = nt(), ke = !!ve && B.contains(ve), Te = ke && !k.value && !u.value && U.value && (B != null && B.isConnected) ? f(!0) : [], qe = ke && Te.some((et) => et.ref === B) ? {
        token: re,
        selectedElement: B,
        candidates: Te.map((et) => ({
          ref: et.ref,
          value: et.value
        })),
        activeElement: ve
      } : void 0;
      if (!Q()) {
        Y === re && (j = void 0, Pe(B));
        return;
      }
      if (Y !== re) return;
      const We = nt() !== ve;
      We || Pe(B), qe && !We && Y === re && (j = qe, He(() => Se(re)));
    }
    function Fe(B, Q = {}) {
      const re = Q.focus === !1 ? !1 : void 0;
      if (k.value) Ze.trigger({
        value: B,
        focus: re
      });
      else {
        const ve = f().find((ke) => cl(ke.value, B, l.by));
        ve && Pe(ve.ref, !0, re);
      }
    }
    function ht(B) {
      if (le.value && le.value.isConnected) {
        if (B.ctrlKey || B.metaKey || B.altKey) return;
        B.preventDefault(), B.stopPropagation(), T.value || le.value.click();
      }
    }
    function Me(B) {
      if (U.value) {
        if (q.value = !0, k.value) Ee.trigger(B);
        else {
          const Q = B.altKey || B.ctrlKey || B.metaKey;
          if (Q && B.key === "a" && r.value) {
            const re = f(), ve = re.map((Te) => Te.value);
            B.preventDefault(), X(ve) || (O.value = [...ve]);
            const ke = re.at(-1);
            ke && Pe(ke.ref);
          } else if (!Q && B.key.length === 1) {
            const re = y(B.key, f());
            re && Pe(re);
          }
        }
        setTimeout(() => {
          q.value = !1;
        }, 1);
      }
    }
    function x() {
      T.value = !0;
    }
    function S() {
      He(() => {
        T.value = !1;
      });
    }
    function F() {
      He(() => {
        const B = new KeyboardEvent("keydown", { key: "PageUp" });
        ie(B);
      });
    }
    function J(B) {
      ze();
      const Q = le.value;
      Q != null && Q.isConnected && (D.value = Q), le.value = null, o("leave", B);
    }
    async function W(B) {
      const Q = B.relatedTarget || B.target;
      await He();
      const re = g.value;
      le.value && re && !re.contains(Q) && !re.contains(nt()) && J(B);
    }
    function z(B) {
      var re, ve;
      ze();
      const Q = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((re = B.currentTarget) == null || re.dispatchEvent(Q), o("entryFocus", Q), !Q.defaultPrevented)
        if (D.value) Pe(D.value);
        else {
          const ke = (ve = je()) == null ? void 0 : ve[0];
          Pe(ke);
        }
    }
    function se(B) {
      const Q = f(!0).map((Te) => Te.ref), re = B === "next" ? Q.at(-1) : Q[0];
      if (!re) return !1;
      const ve = Number(re.getAttribute("aria-posinset")), ke = Number(re.getAttribute("aria-setsize"));
      return B === "next" ? ve === ke : ve === 1;
    }
    function ie(B) {
      const Q = gm(B, c.value, m.value);
      if (!Q) return;
      let re = je();
      if (le.value) {
        if (Q === "last") re.reverse();
        else if (Q === "prev" || Q === "next") {
          Q === "prev" && re.reverse();
          const ve = re.indexOf(le.value), ke = s.value && ve === re.length - 1;
          if (ke && k.value) {
            if (se(Q)) {
              const Te = Q === "next" ? b.HOME : b.END;
              return Ee.trigger(new KeyboardEvent("keydown", {
                key: Te,
                shiftKey: B.shiftKey
              }));
            }
            re = [];
          } else re = ke ? re.slice(0, 1) : re.slice(ve + 1);
        }
        oe(B, re[0]);
      }
      if (re.length) {
        const ve = !le.value && Q === "prev" ? re.length - 1 : 0;
        Pe(re[ve]);
      }
      if (k.value) return Ee.trigger(B);
    }
    function oe(B, Q) {
      var ve, ke, Te;
      if (!(k.value || l.selectionBehavior !== "replace" || !r.value || !Array.isArray(O.value) || (B.altKey || B.ctrlKey || B.metaKey) && !B.shiftKey) && B.shiftKey) {
        const qe = f().filter((Ue) => Ue.ref.dataset.disabled !== "");
        let We = (ve = qe.find((Ue) => Ue.ref === Q)) == null ? void 0 : ve.value;
        if (B.key === b.END ? We = (ke = qe.at(-1)) == null ? void 0 : ke.value : B.key === b.HOME && (We = (Te = qe[0]) == null ? void 0 : Te.value), We === void 0 || I.value === void 0) return;
        const et = uv(qe.map((Ue) => Ue.value), I.value, We);
        X(et) || (O.value = et);
      }
    }
    function G(B, Q = !0) {
      return me(B, Q, !1);
    }
    async function me(B, Q, re, ve) {
      if (Et && (await He(), !(ve != null && ve())))
        if (k.value) Ce.trigger({
          event: B,
          scroll: Q,
          keepFocus: re,
          isStale: ve
        });
        else {
          const ke = je(), Te = ke.find((We) => We.dataset.state === "checked"), qe = Q ? void 0 : !1;
          Te ? Pe(Te, Q, qe) : ke.length && Pe(ke[0], Q, qe);
        }
    }
    let ue = !1, ge = 0;
    fe(O, () => {
      var B;
      if (!q.value) {
        const Q = ue;
        ue = !0;
        const re = Q && !!l.keepFocusOnValueChange && !((B = g.value) != null && B.contains(nt())), ve = l.keepFocusOnValueChange ? ++ge : void 0, ke = ve === void 0 ? void 0 : () => ve !== ge;
        He(() => {
          ke != null && ke() || me(void 0, Q && !re, re, ke);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: le,
      highlightItem: Fe,
      highlightFirstItem: F,
      highlightSelected: G,
      getItems: f
    });
    const he = ym({
      modelValue: O,
      onValueChange: pe,
      onSelection: we,
      multiple: r,
      max: i,
      exceedsMax: X,
      orientation: c,
      dir: m,
      disabled: u,
      highlightOnHover: a,
      loop: s,
      highlightedElement: le,
      highlight: ne,
      selection: te,
      isVirtual: k,
      virtualFocusHook: Ce,
      virtualKeydownHook: Ee,
      virtualHighlightHook: Ze,
      by: l.by,
      firstValue: I,
      selectionBehavior: d,
      focusable: U,
      onLeave: J,
      onEnter: z,
      changeHighlight: Pe,
      onKeydownEnter: ht,
      onKeydownNavigation: ie,
      onKeydownTypeAhead: Me,
      onCompositionStart: x,
      onCompositionEnd: S,
      highlightFirstItem: F
    });
    return Pl("listbox", he, l, g), (B, Q) => (w(), K(h($e), {
      ref_key: "primitiveElement",
      ref: _,
      as: e.as,
      "as-child": e.asChild,
      dir: h(m),
      "data-disabled": h(u) ? "" : void 0,
      onPointerleave: J,
      onFocusout: W
    }, {
      default: $(() => [ae(B.$slots, "default", el(qn(h(ce)()))), h(R) && e.name ? (w(), K(h(pa), {
        key: 0,
        name: e.name,
        value: h(O),
        disabled: h(u),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : Z("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Cm = wm, _m = /* @__PURE__ */ be({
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
    const { CollectionSlot: t } = fa(), n = Rr(), l = pc(!1, 10), o = P(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (r, i) => (w(), K(h(t), null, {
      default: $(() => [N(h($e), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: o.value,
        "aria-orientation": h(n).orientation.value,
        "aria-multiselectable": !!h(n).multiple.value,
        "data-orientation": h(n).orientation.value,
        onMousedown: i[0] || (i[0] = Je((a) => l.value = !0, ["left"])),
        onFocus: i[1] || (i[1] = (a) => {
          h(l) || h(n).onEnter(a);
        }),
        onKeydown: [
          i[2] || (i[2] = vt((a) => {
            h(n).orientation.value === "vertical" && (a.key === "ArrowLeft" || a.key === "ArrowRight") || h(n).orientation.value === "horizontal" && (a.key === "ArrowUp" || a.key === "ArrowDown") || (a.preventDefault(), h(n).focusable.value && h(n).onKeydownNavigation(a));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          vt(h(n).onKeydownEnter, ["enter"]),
          h(n).onKeydownTypeAhead
        ]
      }, {
        default: $(() => [ae(r.$slots, "default")]),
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
}), xm = _m, Sm = /* @__PURE__ */ be({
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
    const n = e, o = /* @__PURE__ */ dn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), r = Rr(), { primitiveElement: i, currentElement: a } = Rn(), s = P(() => n.disabled || r.disabled.value || !1), c = M();
    Ju(() => {
      var m;
      return c.value = (m = r.highlightedElement.value) == null ? void 0 : m.id;
    }), Xe(() => {
      r.focusable.value = !1, setTimeout(() => {
        var m;
        n.autoFocus && ((m = a.value) == null || m.focus());
      }, 1);
    }), $t(() => {
      r.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: p, handleCompositionUpdate: f, handleCompositionEnd: v } = yc((m) => {
      o.value = m.target.value, r.onCompositionEnd(), r.highlightFirstItem();
    });
    function y() {
      r.onCompositionStart(), p();
    }
    function _(m) {
      d.value || (o.value = m.target.value, r.highlightFirstItem());
    }
    function g(m) {
      u.value || (m.preventDefault(), r.onKeydownNavigation(m));
    }
    function b(m) {
      u.value || r.onKeydownEnter(m);
    }
    return (m, C) => (w(), K(h($e), {
      ref_key: "primitiveElement",
      ref: i,
      as: e.as,
      "as-child": e.asChild,
      value: h(o),
      disabled: s.value ? "" : void 0,
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [vt(g, [
        "down",
        "up",
        "home",
        "end"
      ]), vt(b, ["enter"])],
      onInput: _,
      onCompositionstart: y,
      onCompositionupdate: h(f),
      onCompositionend: h(v)
    }, {
      default: $(() => [ae(m.$slots, "default", { modelValue: h(o) })]),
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
}), km = Sm;
const [E1, Em] = /* @__PURE__ */ at("ListboxGroup");
var Om = /* @__PURE__ */ be({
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
    const t = e, n = Em({ id: fn(void 0, "reka-listbox-group") });
    return (l, o) => (w(), K(h($e), Ae({ role: "group" }, t, { "aria-labelledby": h(n).id }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Am = Om;
const Pm = "listbox.select", [$m, Tm] = /* @__PURE__ */ at("ListboxItem");
var Im = /* @__PURE__ */ be({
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
    const n = e, l = t, o = fn(void 0, "reka-listbox-item"), { CollectionItem: r } = fa(), { forwardRef: i, currentElement: a } = Re(), s = Rr();
    xc(s, n, a);
    const c = P(s.highlight ? sm(s.highlight, () => a.value) : () => a.value != null && a.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && fo(() => d.release());
    const p = P(() => u ? u.isSelected(n.value, d) : No(s.modelValue.value, n.value, s.by)), f = P(() => s.disabled.value || n.disabled);
    Pt(() => {
      !s.isVirtual.value && s.highlightedElement.value === a.value && (s.highlightedElement.value = null);
    });
    async function v(_) {
      if (l("select", _), _ != null && _.defaultPrevented) return;
      const g = a.value;
      g && !f.value && _ && s.onSelection(g, () => s.onValueChange(n.value));
    }
    function y(_) {
      const g = {
        originalEvent: _,
        value: n.value
      };
      ia(Pm, v, g);
    }
    return Tm({ isSelected: p }), (_, g) => (w(), K(h(r), { value: e.value }, {
      default: $(() => [oa([
        c.value,
        p.value,
        f.value,
        h(s).focusable.value,
        ...Object.entries(_.$attrs).flat()
      ], () => N(h($e), Ae({ id: h(o) }, _.$attrs, {
        ref: h(i),
        role: "option",
        tabindex: h(s).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": p.value,
        "aria-disabled": f.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: f.value ? "" : void 0,
        "data-disabled": f.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": p.value ? "checked" : "unchecked",
        onClick: y,
        onKeydown: vt(Je(y, ["prevent"]), ["space"]),
        onPointermove: g[0] || (g[0] = () => {
          h(s).highlightedElement.value !== h(a) && h(s).highlightOnHover.value && h(s).changeHighlight(h(a), !1, !1);
        })
      }), {
        default: $(() => [ae(_.$slots, "default", { selected: p.value })]),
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
      ]), g, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), Rm = Im, Fm = /* @__PURE__ */ be({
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
    const { forwardRef: t } = Re(), n = $m();
    return (l, o) => (w(), K(h(mo), { present: e.forceMount || h(n).isSelected.value }, {
      default: $(() => [N(h($e), {
        ref: h(t),
        "aria-hidden": "true",
        "data-state": h(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: $(() => [ae(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), qm = Fm;
const Jc = /* @__PURE__ */ at("PopperRoot"), Rs = /* @__PURE__ */ new Map();
function Yc(e) {
  let t = Rs.get(e);
  return t || (t = /* @__PURE__ */ at(`PopperRoot (${e})`), Rs.set(e, t)), t;
}
function Xc(e) {
  return (e ? Yc(e) : Jc)[0]();
}
function Mm(e, t) {
  Jc[1](e), t && Yc(t)[1](e);
}
var Dm = /* @__PURE__ */ be({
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
    const t = e, { forwardRef: n, currentElement: l } = Re(), o = Xc(t.scope);
    return na(() => {
      o.onAnchorChange(t.reference ?? l.value);
    }), (r, i) => (w(), K(h($e), {
      ref: h(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: $(() => [ae(r.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Vm = Dm;
const [O1, Lm] = /* @__PURE__ */ at("PopperContent");
function Bm(e) {
  return e !== null;
}
function Nm(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var g, b, m;
      const { placement: n, rects: l, middlewareData: o } = t, i = ((g = o.arrow) == null ? void 0 : g.centerOffset) !== 0, a = i ? 0 : e.arrowWidth, s = i ? 0 : e.arrowHeight, [c, u] = qi(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], p = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((b = o.arrow) == null ? void 0 : b.x) ?? 0) + a / 2, v = (((m = o.arrow) == null ? void 0 : m.y) ?? 0) + s / 2;
      let y = "", _ = "";
      return c === "bottom" ? (y = i ? d : `${f}px`, _ = `${-s}px`) : c === "top" ? (y = i ? d : `${f}px`, _ = `${l.floating.height + s}px`) : c === "right" ? (y = `${-s}px`, _ = i ? p : `${v}px`) : c === "left" && (y = `${l.floating.width + s}px`, _ = i ? p : `${v}px`), { data: {
        x: y,
        y: _
      } };
    }
  };
}
function qi(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const jm = ["top", "right", "bottom", "left"], Xn = Math.min, En = Math.max, or = Math.round, Oo = Math.floor, On = (e) => ({
  x: e,
  y: e
}), Um = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function va(e, t, n) {
  return En(e, Xn(t, n));
}
function pn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Zn(e) {
  return e.split("-")[0];
}
function $l(e) {
  return e.split("-")[1];
}
function ha(e) {
  return e === "x" ? "y" : "x";
}
function rr(e) {
  return e === "y" ? "height" : "width";
}
function jt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function ma(e) {
  return ha(jt(e));
}
function Hm(e, t, n) {
  n === void 0 && (n = !1);
  const l = $l(e), o = ma(e), r = rr(o);
  let i = o === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[r] > t.floating[r] && (i = ir(i)), [i, ir(i)];
}
function Km(e) {
  const t = ir(e);
  return [Mi(e), t, Mi(t)];
}
function Mi(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function zm(e, t, n) {
  return jt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Wm(e, t, n, l) {
  const o = $l(e);
  let r = zm(e, n === "start", l);
  return o && (r = r.map((i) => i + "-" + o), t && (r = r.concat(r.map(Mi)))), r;
}
function ir(e) {
  const t = Zn(e);
  return Um[t] + e.slice(t.length);
}
function Gm(e) {
  var t, n, l, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function Zc(e) {
  return typeof e != "number" ? Gm(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ar(e) {
  const {
    x: t,
    y: n,
    width: l,
    height: o
  } = e;
  return {
    width: l,
    height: o,
    top: n,
    left: t,
    right: t + l,
    bottom: n + o,
    x: t,
    y: n
  };
}
function Fs(e, t, n) {
  let {
    reference: l,
    floating: o
  } = e;
  const r = jt(t), i = ma(t), a = rr(r), s = rr(i), c = Zn(t), u = $l(t), d = l[s] / 2 - o[s] / 2;
  return {
    [r]: c === "top" || c === "left" ? l[r] - o[a] : l[r] + l[a],
    [i]: l[i] + l[s] / 2 - o[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && r === "y" ? -1 : 1) : 0)
  };
}
async function Jm(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: l,
    y: o,
    platform: r,
    rects: i,
    elements: a,
    strategy: s
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = pn(t, e), v = Zc(f), _ = a[p ? d === "floating" ? "reference" : "floating" : d], g = ar(await r.getClippingRect({
    element: (n = await (r.isElement == null ? void 0 : r.isElement(_))) == null || n ? _ : _.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), b = d === "floating" ? {
    x: l,
    y: o,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, m = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(a.floating)), C = ar(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: b,
    offsetParent: m,
    strategy: s
  }) : b), R = b.width ? C.width / b.width : 0, I = b.height ? C.height / b.height : 0, q = await (r.isElement == null ? void 0 : r.isElement(m)) && await (r.getScale == null ? void 0 : r.getScale(m)) || {
    x: R || I || 1,
    y: I || R || 1
  };
  return {
    top: (g.top - C.top + v.top) / q.y,
    bottom: (C.bottom - g.bottom + v.bottom) / q.y,
    left: (g.left - C.left + v.left) / q.x,
    right: (C.right - g.right + v.right) / q.x
  };
}
const Ym = 50, Xm = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: Jm
  }, s = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let c = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: d
  } = Fs(c, l, s), p = l, f = 0;
  const v = {};
  for (let y = 0; y < r.length; y++) {
    const _ = r[y];
    if (!_)
      continue;
    const {
      name: g,
      fn: b
    } = _, {
      x: m,
      y: C,
      data: R,
      reset: I
    } = await b({
      x: u,
      y: d,
      initialPlacement: l,
      placement: p,
      strategy: o,
      middlewareData: v,
      rects: c,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = m ?? u, d = C ?? d, v[g] = {
      ...v[g],
      ...R
    }, I && f < Ym && (f++, typeof I == "object" && (I.placement && (p = I.placement), I.rects && (c = I.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : I.rects), {
      x: u,
      y: d
    } = Fs(c, p, s)), y = -1);
  }
  return {
    x: u,
    y: d,
    placement: p,
    strategy: o,
    middlewareData: v
  };
}, Zm = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: l,
      platform: o,
      elements: r,
      middlewareData: i
    } = t, {
      element: a,
      padding: s = 0
    } = pn(e, t) || {};
    if (a == null)
      return {};
    const c = Zc(s), u = ma(n), d = rr(u), p = await o.getDimensions(a), f = u === "y", v = f ? "top" : "left", y = f ? "bottom" : "right", _ = f ? "clientHeight" : "clientWidth", g = l.reference[d] + l.reference[u] - t[u] - l.floating[d], b = t[u] - l.reference[u], m = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a));
    let C = m ? m[_] : 0;
    (!C || !await (o.isElement == null ? void 0 : o.isElement(m))) && (C = r.floating[_] || l.floating[d]);
    const R = g / 2 - b / 2, I = C / 2 - p[d] / 2 - 1, q = Xn(c[v], I), U = Xn(c[y], I), O = C - p[d] - U, te = C / 2 - p[d] / 2 + R, ce = va(q, te, O), X = !i.arrow && $l(n) != null && te !== ce && l.reference[d] / 2 - (te < q ? q : U) - p[d] / 2 < 0, pe = X ? te < q ? te - q : te - O : 0;
    return {
      [u]: t[u] + pe,
      data: {
        [u]: ce,
        centerOffset: te - ce - pe,
        ...X && {
          alignmentOffset: pe
        }
      },
      reset: X
    };
  }
}), Qm = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, l;
      const {
        placement: o,
        middlewareData: r,
        rects: i,
        initialPlacement: a,
        platform: s,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: p,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: y = !0,
        ..._
      } = pn(e, t);
      if ((n = r.arrow) != null && n.alignmentOffset)
        return {};
      const g = Zn(o), b = jt(a), m = Zn(a) === a, C = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), R = p || (m || !y ? [ir(a)] : Km(a)), I = v !== "none";
      !p && I && R.push(...Wm(a, y, v, C));
      const q = [a, ...R], U = await s.detectOverflow(t, _), O = [];
      let te = ((l = r.flip) == null ? void 0 : l.overflows) || [];
      if (u && O.push(U[g]), d) {
        const le = Hm(o, i, C);
        O.push(U[le[0]], U[le[1]]);
      }
      if (te = [...te, {
        placement: o,
        overflows: O
      }], !O.every((le) => le <= 0)) {
        var ce, X;
        const le = (((ce = r.flip) == null ? void 0 : ce.index) || 0) + 1, ne = q[le];
        if (ne && (!(d === "alignment" ? b !== jt(ne) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        te.every((T) => jt(T.placement) === b ? T.overflows[0] > 0 : !0)))
          return {
            data: {
              index: le,
              overflows: te
            },
            reset: {
              placement: ne
            }
          };
        let D = (X = te.filter((k) => k.overflows[0] <= 0).sort((k, T) => k.overflows[1] - T.overflows[1])[0]) == null ? void 0 : X.placement;
        if (!D)
          if (f === "bestFit") {
            var pe;
            D = (pe = te.filter((k) => {
              const T = jt(k.placement);
              return !I || T === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              T === "y";
            }).map((k) => [k.placement, k.overflows.reduce((T, Y) => T + (Y > 0 ? Y : 0), 0)]).sort((k, T) => k[1] - T[1])[0]) == null ? void 0 : pe[0];
          } else f === "initialPlacement" && (D = a);
        if (o !== D)
          return {
            reset: {
              placement: D
            }
          };
      }
      return {};
    }
  };
};
function eg(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function tg(e) {
  return jm.some((t) => e[t] >= 0);
}
const ng = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: l
      } = t, {
        strategy: o = "referenceHidden",
        ...r
      } = pn(e, t), i = o === "escaped", a = await l.detectOverflow(t, {
        ...r,
        ...i ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = eg(a, i ? n.floating : n.reference);
      return {
        data: {
          [o + "Offsets"]: s,
          [o]: tg(s)
        }
      };
    }
  };
}, Qc = /* @__PURE__ */ new Set(["left", "top"]);
async function lg(e, t) {
  const {
    placement: n,
    platform: l,
    elements: o
  } = e, r = await (l.isRTL == null ? void 0 : l.isRTL(o.floating)), i = Zn(n), a = $l(n), s = jt(n) === "y", c = Qc.has(i) ? -1 : 1, u = r && s ? -1 : 1, d = pn(t, e);
  let p, f = 0, v;
  return typeof d == "number" ? p = d : (p = d.mainAxis || 0, f = d.crossAxis || 0, v = d.alignmentAxis), a && typeof v == "number" && (f = a === "end" ? v * -1 : v), s ? {
    x: f * u,
    y: p * c
  } : {
    x: p * c,
    y: f * u
  };
}
const og = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, l;
      const {
        x: o,
        y: r,
        placement: i,
        middlewareData: a
      } = t, s = await lg(t, e);
      return i === ((n = a.offset) == null ? void 0 : n.placement) && (l = a.arrow) != null && l.alignmentOffset ? {} : {
        x: o + s.x,
        y: r + s.y,
        data: {
          ...s,
          placement: i
        }
      };
    }
  };
}, rg = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: l,
        placement: o,
        platform: r
      } = t, {
        mainAxis: i = !0,
        crossAxis: a = !1,
        limiter: s = {
          fn: (g) => {
            let {
              x: b,
              y: m
            } = g;
            return {
              x: b,
              y: m
            };
          }
        },
        ...c
      } = pn(e, t), u = await r.detectOverflow(t, c), d = jt(o), p = ha(d);
      let f = t[p], v = t[d];
      const y = (g, b) => va(b + u[g === "y" ? "top" : "left"], b, b - u[g === "y" ? "bottom" : "right"]);
      i && (f = y(p, f)), a && (v = y(d, v));
      const _ = s.fn({
        ...t,
        [p]: f,
        [d]: v
      });
      return {
        ..._,
        data: {
          x: _.x - n,
          y: _.y - l,
          enabled: {
            [p]: i,
            [d]: a
          }
        }
      };
    }
  };
}, ig = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: l,
        middlewareData: o
      } = t, {
        offset: r = 0,
        mainAxis: i = !0,
        crossAxis: a = !0
      } = pn(e, t), s = jt(n), c = ha(s);
      let u = t[c], d = t[s];
      const p = pn(r, t), {
        mainAxis: f = 0,
        crossAxis: v = 0
      } = typeof p == "number" ? {
        mainAxis: p
      } : p;
      if (i) {
        const _ = c === "y" ? "height" : "width", g = l.reference[c] - l.floating[_] + f, b = l.reference[c] + l.reference[_] - f;
        u < g ? u = g : u > b && (u = b);
      }
      if (a) {
        var y;
        const _ = c === "y" ? "width" : "height", g = Qc.has(Zn(n)), b = ((y = o.offset) == null ? void 0 : y[s]) || 0, m = l.reference[s] - l.floating[_] + (g ? b : v), C = l.reference[s] + l.reference[_] + (g ? -v : b);
        d < m ? d = m : d > C && (d = C);
      }
      return {
        [c]: u,
        [s]: d
      };
    }
  };
}, ag = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: l,
        platform: o,
        elements: r
      } = t, {
        apply: i = () => {
        },
        ...a
      } = pn(e, t), s = await o.detectOverflow(t, a), c = Zn(n), u = $l(n), d = jt(n) === "y", {
        width: p,
        height: f
      } = l.floating;
      let v, y;
      d ? (v = c, y = u === (await (o.isRTL == null ? void 0 : o.isRTL(r.floating)) ? "start" : "end") ? "left" : "right") : (y = c, v = u === "end" ? "top" : "bottom");
      const _ = f - s.top - s.bottom, g = p - s.left - s.right, b = Xn(f - s[v], _), m = Xn(p - s[y], g), C = t.middlewareData.shift, R = !C;
      let I = b, q = m;
      C != null && C.enabled.x && (q = g), C != null && C.enabled.y && (I = _), R && !u && (d ? q = p - 2 * En(s.left, s.right) : I = f - 2 * En(s.top, s.bottom)), await i({
        ...t,
        availableWidth: q,
        availableHeight: I
      });
      const U = await o.getDimensions(r.floating);
      return p !== U.width || f !== U.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Fr() {
  return typeof window < "u";
}
function Tl(e) {
  return ga(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ot(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function tn(e) {
  var t;
  return (t = (ga(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ga(e) {
  return Fr() ? e instanceof Node || e instanceof Ot(e).Node : !1;
}
function Vt(e) {
  return Fr() ? e instanceof Element || e instanceof Ot(e).Element : !1;
}
function Dn(e) {
  return Fr() ? e instanceof HTMLElement || e instanceof Ot(e).HTMLElement : !1;
}
function qs(e) {
  return !Fr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ot(e).ShadowRoot;
}
function qr(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: o
  } = Wt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && o !== "inline" && o !== "contents";
}
function sg(e) {
  return /^(table|td|th)$/.test(Tl(e));
}
const oi = [":popover-open", ":modal"];
function Mr(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < oi.length; )
    try {
      if (e.matches(oi[t]))
        return !0;
      t++;
    } catch {
      oi.splice(t, 1);
    }
  return !1;
}
const ug = /transform|translate|scale|rotate|perspective|filter/, cg = /paint|layout|strict|content/, Hn = (e) => !!e && e !== "none";
let ri;
function ya(e) {
  const t = Vt(e) ? Wt(e) : e;
  return Hn(t.transform) || Hn(t.translate) || Hn(t.scale) || Hn(t.rotate) || Hn(t.perspective) || !ba() && (Hn(t.backdropFilter) || Hn(t.filter)) || ug.test(t.willChange || "") || cg.test(t.contain || "");
}
function dg(e) {
  let t = Qn(e);
  for (; Dn(t) && !xl(t); ) {
    if (ya(t))
      return t;
    if (Mr(t))
      return null;
    t = Qn(t);
  }
  return null;
}
function ba() {
  return ri == null && (ri = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ri;
}
function xl(e) {
  return /^(html|body|#document)$/.test(Tl(e));
}
function Wt(e) {
  return Ot(e).getComputedStyle(e);
}
function wa(e) {
  return Vt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Qn(e) {
  if (Tl(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    qs(e) && e.host || // Fallback.
    tn(e)
  );
  return qs(t) ? t.host : t;
}
function ed(e) {
  const t = Qn(e);
  return xl(t) ? (e.ownerDocument || e).body || tn(e) : Dn(t) && qr(t) ? t : ed(t);
}
function Sl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = ed(e), r = o === ((l = e.ownerDocument) == null ? void 0 : l.body) || o === tn(e), i = Ot(o);
  if (r) {
    const a = Di(i);
    return t.concat(
      i,
      i.visualViewport || [],
      // A template content document has neither a body nor a document element.
      o && qr(o) ? o : [],
      a && n ? Sl(a) : []
    );
  } else
    return t.concat(o, Sl(o, [], n));
}
function Di(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function td(e) {
  const t = Wt(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const o = Dn(e), r = o ? e.offsetWidth : n, i = o ? e.offsetHeight : l, a = or(n) !== r || or(l) !== i;
  return a && (n = r, l = i), {
    width: n,
    height: l,
    $: a
  };
}
function Ca(e) {
  return Vt(e) ? e : e.contextElement;
}
function ao(e) {
  const t = Ca(e);
  if (!Dn(t))
    return On(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: o,
    $: r
  } = td(t), i = (r ? or(n.width) : n.width) / l, a = (r ? or(n.height) : n.height) / o;
  return {
    x: i && Number.isFinite(i) ? i : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const fg = /* @__PURE__ */ On(0);
function nd(e) {
  const t = Ot(e);
  return !ba() || !t.visualViewport ? fg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function pg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Ot(e);
}
function so(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), r = Ca(e), i = t && (!l || Vt(l)) ? ao(l || e) : On(1), a = pg(r, n, l) ? nd(r) : On(0);
  let s = (o.left + a.x) / i.x, c = (o.top + a.y) / i.y, u = o.width / i.x, d = o.height / i.y;
  if (r && l) {
    const p = Ot(r), f = Vt(l) ? Ot(l) : l;
    let v = p, y = Di(v);
    for (; y && f !== v; ) {
      const _ = ao(y), g = y.getBoundingClientRect(), b = Wt(y), m = g.left + (y.clientLeft + parseFloat(b.paddingLeft)) * _.x, C = g.top + (y.clientTop + parseFloat(b.paddingTop)) * _.y;
      s *= _.x, c *= _.y, u *= _.x, d *= _.y, s += m, c += C, v = Ot(y), y = Di(v);
    }
  }
  return ar({
    width: u,
    height: d,
    x: s,
    y: c
  });
}
function sr(e) {
  return e.currentCSSZoom || 1;
}
function Dr(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ld(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - Dr(e, n), o = n.top + t.scrollTop;
  return {
    x: l,
    y: o
  };
}
function vg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: o
  } = e;
  const r = o === "fixed", i = tn(l);
  if (l === i)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = On(1), c = 0, u = 0;
  const d = Dn(l);
  if ((d || !r) && ((Tl(l) !== "body" || qr(i)) && (a = wa(l)), d)) {
    const f = so(l);
    s = ao(l), c = f.x + l.clientLeft * s.x, u = f.y + l.clientTop * s.y;
  }
  const p = !d && !r ? ld(i, a) : On(0);
  return !Vt(l) && t && (s = On(sr(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - a.scrollLeft * (d ? s.x : 1) + c + p.x,
    y: n.y * s.y - a.scrollTop * (d ? s.y : 1) + u + p.y
  };
}
function hg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function mg(e) {
  const t = wa(e), n = e.ownerDocument.body || e, l = En(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = En(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let r = -t.scrollLeft + Dr(e);
  const i = -t.scrollTop;
  return Wt(n).direction === "rtl" && (r += En(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: o,
    x: r,
    y: i
  };
}
const gg = 25;
function yg(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", o = Ot(e), r = tn(e), i = o.visualViewport;
  let a = r.clientWidth, s = r.clientHeight, c = 0, u = 0;
  if (i) {
    const v = !ba() || t === "fixed";
    l ? v || (c = -i.offsetLeft, u = -i.offsetTop) : (a = i.width, s = i.height, v && (c = i.offsetLeft, u = i.offsetTop));
  }
  const d = r.getBoundingClientRect(), p = Dr(r, d), f = o.document.compatMode === "BackCompat" ? a - r.clientWidth : r.clientWidth - r.offsetWidth * sr(r);
  if (p <= 0 && f > 0 && f / sr(r.ownerDocument.body || r) <= gg) {
    const v = Wt(r).scrollbarGutter;
    v && v !== "auto" && (a -= f);
  }
  return {
    width: a,
    height: s,
    x: c,
    y: u
  };
}
function bg(e, t) {
  const n = so(e, !0, t === "fixed"), l = n.top + e.clientTop, o = n.left + e.clientLeft, r = ao(e), i = e.clientWidth * r.x, a = e.clientHeight * r.y, s = o * r.x, c = l * r.y;
  return {
    width: i,
    height: a,
    x: s,
    y: c
  };
}
function Ms(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = yg(e, n, t);
  else if (t === "document")
    l = mg(tn(e));
  else if (Vt(t))
    l = bg(t, n);
  else {
    const o = nd(e);
    l = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return ar(l);
}
function wg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = Sl(e, [], !1).filter((a) => Vt(a) && !xl(a)), o = null;
  const r = Wt(e).position === "fixed";
  let i = r ? Qn(e) : e;
  for (; Vt(i) && !xl(i); ) {
    const a = Wt(i), s = ya(i), c = o ? o.position : r ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && a.position === "static") ? l = l.filter((d) => d !== i) : o = a, Mr(i)) {
      const d = Sl(i, [], !1);
      l = l.filter((p) => !d.includes(p));
      break;
    }
    i = Qn(i);
  }
  return t.set(e, l), l;
}
function Cg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: o
  } = e;
  const i = [...n === "clippingAncestors" ? Mr(t) ? [] : wg(t, this._c) : [].concat(n), l], a = Ms(t, i[0], o);
  let s = a.top, c = a.right, u = a.bottom, d = a.left;
  for (let p = 1; p < i.length; p++) {
    const f = Ms(t, i[p], o);
    s = En(f.top, s), c = Xn(f.right, c), u = Xn(f.bottom, u), d = En(f.left, d);
  }
  return {
    width: c - d,
    height: u - s,
    x: d,
    y: s
  };
}
function _g(e) {
  const {
    width: t,
    height: n
  } = td(e);
  return {
    width: t,
    height: n
  };
}
function xg(e, t, n, l) {
  const o = Dn(t), r = tn(t), i = n === "fixed", a = so(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((o || !i) && ((Tl(t) !== "body" || qr(r)) && (s = wa(t)), o)) {
    const f = so(t, !0, i, t);
    c = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  o || (c = Dr(r));
  const d = !o && !i ? ld(r, s) : On(0), p = Vt(t) ? 1 : sr(l);
  return {
    x: (a.left + s.scrollLeft - c - d.x) / p,
    y: (a.top + s.scrollTop - u - d.y) / p,
    width: a.width / p,
    height: a.height / p
  };
}
function ii(e) {
  return Wt(e).position === "static";
}
function Ds(e, t) {
  if (!Dn(e) || Wt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return tn(e) === n && (n = n.ownerDocument.body), n;
}
function od(e, t) {
  const n = Ot(e);
  if (Mr(e))
    return n;
  if (!Dn(e)) {
    let o = Qn(e);
    for (; o && !xl(o); ) {
      if (Vt(o) && !ii(o))
        return o;
      o = Qn(o);
    }
    return n;
  }
  let l = Ds(e, t);
  for (; l && sg(l) && ii(l); )
    l = Ds(l, t);
  return l && xl(l) && ii(l) && !ya(l) ? n : l || dg(e) || n;
}
const Sg = async function(e) {
  const t = this.getOffsetParent || od, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: xg(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function kg(e) {
  return Wt(e).direction === "rtl";
}
const Eg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: vg,
  getDocumentElement: tn,
  getClippingRect: Cg,
  getOffsetParent: od,
  getElementRects: Sg,
  getClientRects: hg,
  getDimensions: _g,
  getScale: ao,
  isElement: Vt,
  isRTL: kg
};
function rd(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Og(e, t, n) {
  let l = null, o;
  const r = tn(e);
  function i() {
    var u;
    clearTimeout(o), (u = l) == null || u.disconnect(), l = null;
  }
  function a(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), i();
    const p = e.getBoundingClientRect(), {
      left: f,
      top: v,
      width: y,
      height: _
    } = p;
    if (u || t(), !y || !_)
      return;
    const g = Oo(v), b = Oo(r.clientWidth - (f + y)), m = Oo(r.clientHeight - (v + _)), C = Oo(f), I = {
      rootMargin: -g + "px " + -b + "px " + -m + "px " + -C + "px",
      threshold: va(0, d, 1) || 1
    };
    let q = !0;
    function U(O) {
      const te = O[0].intersectionRatio;
      if (!rd(p, e.getBoundingClientRect()))
        return a();
      if (te !== d) {
        if (!q)
          return a();
        te ? a(!1, te) : o = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      q = !1;
    }
    try {
      l = new IntersectionObserver(U, {
        ...I,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(U, I);
    }
    l.observe(e);
  }
  const s = Ot(e), c = () => a(n);
  return s.addEventListener("resize", c), a(!0), () => {
    s.removeEventListener("resize", c), i();
  };
}
function Ag(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: r = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = l, c = Ca(e), u = o || r ? [...c ? Sl(c) : [], ...t ? Sl(t) : []] : [];
  u.forEach((R) => {
    o && R.addEventListener("scroll", n), r && R.addEventListener("resize", n);
  });
  const d = c && a ? Og(c, n, r) : null;
  let p = -1, f = null, v = -1, y = -1, _ = !1;
  i && (f = new ResizeObserver((R) => {
    let I = !1, q = !1;
    R.forEach((U) => {
      let {
        target: O,
        contentRect: te
      } = U;
      if (O !== t) {
        I = !0, q = !0;
        return;
      }
      _ && (_ = !1, I = !0);
      const {
        width: ce,
        height: X
      } = te;
      (ce !== v || X !== y) && (I = !0), v = ce, y = X;
    }), I && (f && t && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var U;
      (U = f) == null || U.observe(t);
    }), _ = q), n());
  }), c && !s && f.observe(c), t && f.observe(t));
  let g, b = null, m = !1;
  s && C();
  function C() {
    const R = so(e);
    b && !rd(b, R) && n(), b = R, m || (g = requestAnimationFrame(C));
  }
  return n(), () => {
    var R;
    u.forEach((I) => {
      o && I.removeEventListener("scroll", n), r && I.removeEventListener("resize", n);
    }), d == null || d(), (R = f) == null || R.disconnect(), f = null, s && (m = !0, cancelAnimationFrame(g));
  };
}
const Pg = og, $g = rg, Vs = Qm, Tg = ag, Ig = ng, Rg = Zm, Fg = ig, qg = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), o = n ?? {}, r = {
    ...Eg,
    ...o.platform,
    _c: l
  };
  return Xm(e, t, {
    ...o,
    platform: r
  });
};
function Mg(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Vi(e) {
  if (Mg(e)) {
    const t = e.$el;
    return ga(t) && Tl(t) === "#comment" ? null : t;
  }
  return e;
}
function Dg(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Vi(Qe(e.element));
      return n == null ? {} : Rg({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function id(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ls(e, t) {
  const n = id(e);
  return Math.round(t * n) / n;
}
function Vg(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, o = P(() => {
    var q;
    return (q = Qe(n.open)) != null ? q : !0;
  }), r = P(() => Qe(n.middleware)), i = P(() => {
    var q;
    return (q = Qe(n.placement)) != null ? q : "bottom";
  }), a = P(() => {
    var q;
    return (q = Qe(n.strategy)) != null ? q : "absolute";
  }), s = P(() => {
    var q;
    return (q = Qe(n.transform)) != null ? q : !0;
  }), c = P(() => Vi(e.value)), u = P(() => Vi(t.value)), d = M(0), p = M(0), f = M(a.value), v = M(i.value), y = At({}), _ = M(!1), g = P(() => {
    const q = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return q;
    const U = Ls(u.value, d.value), O = Ls(u.value, p.value);
    return s.value ? {
      ...q,
      transform: "translate(" + U + "px, " + O + "px)",
      ...id(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: U + "px",
      top: O + "px"
    };
  });
  let b;
  function m() {
    if (c.value == null || u.value == null)
      return;
    const q = o.value;
    qg(c.value, u.value, {
      middleware: r.value,
      placement: i.value,
      strategy: a.value
    }).then((U) => {
      d.value = U.x, p.value = U.y, f.value = U.strategy, v.value = U.placement, y.value = U.middlewareData, _.value = q !== !1;
    });
  }
  function C() {
    typeof b == "function" && (b(), b = void 0);
  }
  function R() {
    if (C(), l === void 0) {
      m();
      return;
    }
    if (c.value != null && u.value != null) {
      b = l(c.value, u.value, m);
      return;
    }
  }
  function I() {
    o.value || (_.value = !1);
  }
  return fe([r, i, a, o], m, {
    flush: "sync"
  }), fe([c, u], R, {
    flush: "sync"
  }), fe(o, I, {
    flush: "sync"
  }), El() && fo(C), {
    x: rl(d),
    y: rl(p),
    strategy: rl(f),
    placement: rl(v),
    middlewareData: rl(y),
    isPositioned: rl(_),
    floatingStyles: g,
    update: m
  };
}
const Lg = ["dir"], Bg = {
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
var Ng = /* @__PURE__ */ be({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ $f({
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
    ...Bg
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = Xc(n.scope), { forwardRef: r, currentElement: i } = Re(), a = ua(P(() => n.dir)), s = M(), c = M(), { width: u, height: d } = sh(c), p = P(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = P(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = P(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), y = P(() => ({
      padding: f.value,
      boundary: v.value.filter(Bm),
      altBoundary: v.value.length > 0
    })), _ = P(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), g = P(() => [
      Pg({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Vs({
        ...y.value,
        ..._.value
      }),
      n.avoidCollisions && $g({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Fg() : void 0,
        ...y.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Vs({
        ...y.value,
        ..._.value
      }),
      Tg({
        ...y.value,
        apply: ({ elements: j, rects: Ce, availableWidth: Ee, availableHeight: Ze }) => {
          const { width: je, height: Pe } = Ce.reference, ze = j.floating.style;
          ze.setProperty("--reka-popper-available-width", `${Ee}px`), ze.setProperty("--reka-popper-available-height", `${Ze}px`), ze.setProperty("--reka-popper-anchor-width", `${je}px`), ze.setProperty("--reka-popper-anchor-height", `${Pe}px`);
        }
      }),
      c.value && Dg({
        element: c.value,
        padding: n.arrowPadding
      }),
      Nm({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: a.value
      }),
      n.hideWhenDetached && Ig({
        strategy: "referenceHidden",
        ...y.value
      })
    ]), b = M(!1);
    Zi(() => b.value = !0), Xi(() => b.value = !1);
    const m = P(() => n.present && !b.value ? n.reference ?? o.anchor.value : void 0), { floatingStyles: C, placement: R, isPositioned: I, middlewareData: q } = Vg(m, s, {
      strategy: n.positionStrategy,
      placement: p,
      whileElementsMounted: (...j) => Ag(...j, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: g
    }), U = P(() => qi(R.value)[0]), O = P(() => qi(R.value)[1]);
    na(() => {
      I.value && l("placed");
    });
    const te = P(() => {
      var Ce;
      const j = ((Ce = q.value.arrow) == null ? void 0 : Ce.centerOffset) !== 0;
      return n.hideShiftedArrow && j;
    });
    en(() => {
      i.value && s.value && (s.value.style.zIndex = window.getComputedStyle(i.value).zIndex);
    });
    const ce = P(() => C.value.position), X = P(() => C.value.left), pe = P(() => C.value.top), le = P(() => I.value ? C.value.transform : "translate(0, -200%)"), ne = P(() => C.value.willChange), D = P(() => {
      var j, Ce;
      return [(j = q.value.transformOrigin) == null ? void 0 : j.x, (Ce = q.value.transformOrigin) == null ? void 0 : Ce.y].join(" ");
    }), k = P(() => {
      var j;
      return !!((j = q.value.hide) != null && j.referenceHidden);
    }), T = P(() => {
      var j;
      return ((j = q.value.arrow) == null ? void 0 : j.x) ?? 0;
    }), Y = P(() => {
      var j;
      return ((j = q.value.arrow) == null ? void 0 : j.y) ?? 0;
    });
    return Lm({
      placedSide: U,
      onArrowChange: (j) => c.value = j,
      arrowX: T,
      arrowY: Y,
      shouldHideArrow: te
    }), (j, Ce) => (w(), A("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: h(a),
      style: Qt({
        position: ce.value,
        left: X.value,
        top: pe.value,
        transform: le.value,
        ...ne.value && { willChange: ne.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": D.value,
        ...k.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? oa([
      n.asChild,
      n.as,
      U.value,
      O.value,
      h(a),
      h(I),
      ...Object.values(j.$attrs),
      ...n.memoDependencies
    ], () => (w(), K(h($e), Ae({
      key: 0,
      ref: h(r)
    }, j.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": U.value,
      "data-align": O.value,
      dir: h(a),
      style: { animation: h(I) ? void 0 : "none" }
    }), {
      default: $(() => [ae(j.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), Ce, 0) : (w(), K(h($e), Ae({
      key: 1,
      ref: h(r)
    }, j.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": U.value,
      "data-align": O.value,
      dir: h(a),
      style: { animation: h(I) ? void 0 : "none" }
    }), {
      default: $(() => [ae(j.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, Lg));
  }
}), jg = Ng, Ug = /* @__PURE__ */ be({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = M();
    return Mm({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, o) => ae(l.$slots, "default");
  }
}), Hg = Ug;
function Kg(e) {
  const t = M("inline"), n = M(!1), l = M(), o = P(() => t.value === "popper" && !n.value);
  let r;
  Gc({
    suppressHighlightScroll: o,
    onHighlightScrollRequest(c) {
      r = c;
    }
  });
  function i(c, u) {
    (l.value !== c || t.value !== u) && (n.value = !1, r = void 0), l.value = c, t.value = u;
  }
  function a(c) {
    if (l.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = r;
    r = void 0, e.value && (u == null || u());
  }
  function s(c) {
    l.value === c && (l.value = void 0, t.value = "inline", n.value = !1, r = void 0);
  }
  return {
    onContentPositionChange: i,
    onContentPlaced: a,
    onContentUnmount: s
  };
}
const [ll, zg] = /* @__PURE__ */ at("ComboboxRoot");
var Wg = /* @__PURE__ */ be({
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
    var je, Pe, ze;
    const l = e, o = n, { primitiveElement: r, currentElement: i } = Rn(), { multiple: a, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: p, dir: f, resetModelValueOnClear: v, highlightOnHover: y, loop: _, unmountOnHide: g } = Fn(l), b = ua(f), m = /* @__PURE__ */ dn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (a.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), C = /* @__PURE__ */ dn(l, "open", o, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), R = Rc({
      open: () => C.value,
      modelValue: () => m.value
    });
    let I = !1;
    async function q(Se) {
      var we, Fe;
      I = Se, C.value = Se, Y.value = "", Se ? (await He(), I = !1, (we = r.value) == null || we.highlightSelected(), O.value = !0, X.value && ((Fe = ce.value) == null || Fe.focus())) : (O.value = !1, setTimeout(() => {
        !Se && l.resetSearchTermOnBlur && U.trigger();
      }, 1));
    }
    const U = /* @__PURE__ */ Vo(), O = M(!1), te = M(!1), ce = M(), X = M(!0), pe = M(), le = P(() => {
      var Se;
      return ((Se = r.value) == null ? void 0 : Se.highlightedElement) ?? void 0;
    }), ne = Kg(C);
    fe([C, le], ([Se], [we]) => {
      const Fe = r.value;
      Fe && (Se ? !we && !I && !le.value && Fe.getItems().length && Fe.highlightSelected() : le.value && (Fe.highlightedElement = null));
    });
    const D = M(/* @__PURE__ */ new Map()), k = M(/* @__PURE__ */ new Map()), { contains: T } = Uv({ sensitivity: "base" }), Y = M(""), j = P((Se) => {
      if (!Y.value || l.ignoreFilter || te.value) return {
        count: D.value.size,
        items: (Se == null ? void 0 : Se.items) ?? /* @__PURE__ */ new Map(),
        groups: (Se == null ? void 0 : Se.groups) ?? new Set(k.value.keys())
      };
      let we = 0;
      const Fe = /* @__PURE__ */ new Map(), ht = /* @__PURE__ */ new Set();
      for (const [Me, x] of D.value) {
        const S = T(x, Y.value);
        Fe.set(Me, S ? 1 : 0), S && we++;
      }
      for (const [Me, x] of k.value) for (const S of x) if (Fe.get(S) > 0) {
        ht.add(Me);
        break;
      }
      return {
        count: we,
        items: Fe,
        groups: ht
      };
    });
    function Ce() {
      const Se = l.clearValue ? l.clearValue() : null;
      return a.value ? Array.isArray(Se) ? Se : [] : Se;
    }
    const Ee = rt();
    Xe(() => {
      var Se, we, Fe;
      Ee != null && Ee.exposed && (Ee.exposed.highlightItem = (Se = r.value) == null ? void 0 : Se.highlightItem, Ee.exposed.highlightFirstItem = (we = r.value) == null ? void 0 : we.highlightFirstItem, Ee.exposed.highlightSelected = (Fe = r.value) == null ? void 0 : Fe.highlightSelected);
    }), t({
      filtered: j,
      highlightedElement: le,
      highlightItem: (je = r.value) == null ? void 0 : je.highlightItem,
      highlightFirstItem: (Pe = r.value) == null ? void 0 : Pe.highlightFirstItem,
      highlightSelected: (ze = r.value) == null ? void 0 : ze.highlightSelected
    });
    const Ze = zg(Pc({
      modelValue: m,
      multiple: a,
      disabled: s,
      open: C,
      onOpenChange: q,
      ...ne,
      contentId: "",
      isUserInputted: O,
      isVirtual: te,
      inputElement: ce,
      highlightedElement: le,
      onInputElementChange: (Se) => ce.value = Se,
      focusInputOnOpen: X,
      triggerElement: pe,
      onTriggerElementChange: (Se) => pe.value = Se,
      parentElement: i,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: U.on,
      allItems: D,
      allGroups: k,
      filterSearch: Y,
      filterState: j,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: p,
      resetModelValueOnClear: v,
      getClearValue: Ce,
      unmountOnHide: g
    }, ["contentId"]));
    return Pl("combobox", Ze, l, i), (Se, we) => (w(), K(h(Hg), { scope: "combobox" }, {
      default: $(() => [N(h(Cm), Ae({
        ref_key: "primitiveElement",
        ref: r
      }, Se.$attrs, {
        modelValue: h(m),
        "onUpdate:modelValue": we[0] || (we[0] = (Fe) => lt(m) ? m.value = Fe : null),
        style: { pointerEvents: h(C) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: h(b),
        multiple: h(a),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: h(s),
        "highlight-on-hover": h(y),
        loop: h(_),
        by: l.by,
        onInvalid: we[1] || (we[1] = (Fe) => o("invalid", Fe)),
        onHighlight: we[2] || (we[2] = (Fe) => o("highlight", Fe))
      }), {
        default: $(() => [ae(Se.$slots, "default", el(qn(h(R)())))]),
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
}), Gg = Wg, Jg = /* @__PURE__ */ be({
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
    const { forwardRef: t } = Re();
    return (n, l) => (w(), K(h(Vm), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: $(() => [N(h($e), Ae({
        ref: h(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: $(() => [ae(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), Yg = Jg;
const [A1, Xg] = /* @__PURE__ */ at("ComboboxContent");
var Zg = /* @__PURE__ */ be({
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
    const n = e, l = t, { position: o } = Fn(n), r = ll(), i = Symbol("ComboboxContent");
    fe(o, (b) => r.onContentPositionChange(i, b), { immediate: !0 });
    const a = P(() => r.ignoreFilter.value ? r.allItems.value.size === 0 : r.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Re();
    $c(r, c), Tc(r, c);
    const u = sa(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([b, m]) => u.value = b && m), Hv();
    const d = P(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: m, ...C } = n;
        return C;
      } else return {};
    }), p = Cc(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    Xg({ position: o });
    const v = M(!1);
    Xe(() => {
      var b;
      r.inputElement.value && (v.value = ((b = c.value) == null ? void 0 : b.contains(r.inputElement.value)) ?? !1, n.present && v.value && r.focusInputOnOpen.value && r.inputElement.value.focus());
    }), fe(() => n.present, async (b, m) => {
      var R, I;
      if (b) {
        !m && v.value && (await He(), n.present && r.focusInputOnOpen.value && ((R = r.inputElement.value) == null || R.focus()));
        return;
      }
      if (!m) return;
      const C = nt();
      !C || !((I = c.value) != null && I.contains(C)) || (await He(), yt(r.triggerElement.value));
    }), $t(() => {
      r.onContentUnmount(i);
      const b = nt();
      v.value && (!b || b === document.body) && yt(r.triggerElement.value);
    });
    function y(b) {
      var R, I;
      if ((R = r.parentElement.value) != null && R.contains(b)) return !0;
      const m = b instanceof Element ? b.closest("label") : null, C = m == null ? void 0 : m.control;
      return !!C && !!((I = r.parentElement.value) != null && I.contains(C));
    }
    const _ = [], g = { placed: () => r.onContentPlaced(i) };
    return (b, m) => (w(), K(h(xm), { "as-child": "" }, {
      default: $(() => [N(h(Vc), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: m[5] || (m[5] = Je(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: m[6] || (m[6] = Je(() => {
        }, ["prevent"]))
      }, {
        default: $(() => [N(h(Dc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: m[0] || (m[0] = (C) => h(r).onOpenChange(!1)),
          onFocusOutside: m[1] || (m[1] = (C) => {
            y(C.target) && C.preventDefault(), l("focusOutside", C);
          }),
          onInteractOutside: m[2] || (m[2] = (C) => l("interactOutside", C)),
          onEscapeKeyDown: m[3] || (m[3] = (C) => l("escapeKeyDown", C)),
          onPointerDownOutside: m[4] || (m[4] = (C) => {
            y(C.target) && C.preventDefault(), l("pointerDownOutside", C);
          })
        }, {
          default: $(() => [(w(), K(xr(h(o) === "popper" ? h(jg) : h($e)), Ae({
            ...b.$attrs,
            ...h(p)
          }, {
            id: h(r).contentId,
            ref: h(s),
            scope: h(o) === "popper" ? "combobox" : void 0,
            "memo-dependencies": h(o) === "popper" ? _ : void 0,
            "data-state": h(r).open.value ? "open" : "closed",
            "data-empty": a.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && a.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...h(o) === "popper" ? f : {}
            }
          }, Of(h(o) === "popper" ? g : {})), {
            default: $(() => [ae(b.$slots, "default")]),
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
}), Qg = Zg, ey = /* @__PURE__ */ be({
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
    const n = e, o = Zv(n, t), { forwardRef: r } = Re(), i = ll();
    xc(i, Sr(), void 0, "content"), i.contentId || (i.contentId = fn(void 0, "reka-combobox-content"));
    const a = P(() => i.open.value || !!n.forceMount);
    return (s, c) => (w(), K(h(mo), {
      present: e.forceMount || h(i).open.value,
      "force-mount": e.forceMount || !h(i).unmountOnHide.value
    }, {
      default: $(({ present: u }) => [Ct(N(Qg, Ae({
        ...h(o),
        ...s.$attrs
      }, {
        ref: h(r),
        present: h(i).unmountOnHide.value || u,
        "layer-present": (h(i).unmountOnHide.value || u) && a.value
      }), {
        default: $(() => [ae(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Ft, h(i).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), ty = ey;
const [ad, ny] = /* @__PURE__ */ at("ComboboxGroup");
var ly = /* @__PURE__ */ be({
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
    const t = e, n = fn(void 0, "reka-combobox-group"), l = ll(), o = P(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), r = ny({
      id: n,
      labelId: ""
    });
    return Xe(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), $t(() => {
      l.allGroups.value.delete(n);
    }), (i, a) => (w(), K(h(Am), Ae({
      id: h(n),
      "aria-labelledby": h(r).labelId
    }, t, { hidden: o.value ? void 0 : !0 }), {
      default: $(() => [ae(i.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), oy = ly, ry = /* @__PURE__ */ be({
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
    const n = e, l = t, o = ll(), r = Ic(o), i = Rr(), { primitiveElement: a, currentElement: s } = Rn(), c = /* @__PURE__ */ dn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (O) => o.focusInputOnOpen.value = O, { immediate: !0 }), Xe(() => {
      s.value && o.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: p, handleCompositionStart: f, handleCompositionUpdate: v, handleCompositionEnd: y } = yc((O) => {
      const te = O.target;
      te && (O.data !== "" || te.value !== u) && g(te.value);
    });
    function _(O) {
      d.value || (O.preventDefault(), o.open.value || o.onOpenChange(!0));
    }
    function g(O) {
      u = void 0, o.open.value ? o.filterSearch.value = O : (o.onOpenChange(!0), He(() => {
        O && (o.filterSearch.value = O, i.highlightFirstItem());
      }));
    }
    function b(O) {
      p.value || g(O.target.value);
    }
    function m() {
      o.openOnFocus.value && !o.open.value && o.onOpenChange(!0);
    }
    function C(O) {
      var pe, le;
      if (!o.open.value) return;
      const te = O.relatedTarget;
      if (!te) return;
      const ce = (pe = o.parentElement.value) == null ? void 0 : pe.contains(te), X = (le = document.getElementById(o.contentId)) == null ? void 0 : le.contains(te);
      !ce && !X && requestAnimationFrame(() => {
        var k, T;
        if (!o.open.value) return;
        const ne = document.activeElement;
        !((k = o.parentElement.value) != null && k.contains(ne)) && !((T = document.getElementById(o.contentId)) != null && T.contains(ne)) && o.onOpenChange(!1);
      });
    }
    function R() {
      o.openOnClick.value && !o.open.value && o.onOpenChange(!0);
    }
    function I() {
      const O = o.modelValue.value;
      return n.displayValue ? n.displayValue(O) : !o.multiple.value && O != null && typeof O != "object" ? O.toString() : "";
    }
    const q = P(() => {
      if (o.resetSearchTermOnSelect.value && !o.isUserInputted.value) return I();
    });
    function U(O = I()) {
      u = O, c.value = O, He(() => {
        c.value = c.value;
      });
    }
    return o.onResetSearchTerm(() => {
      U();
    }), fe(o.modelValue, () => {
      !d.value && q.value !== void 0 && U(q.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([q, d], ([O, te]) => {
      te || O === void 0 || u === void 0 || O !== u && c.value === u && U(O);
    }), fe(o.filterState, (O, te) => {
      !o.isVirtual.value && te.count === 0 && i.highlightFirstItem();
    }), (O, te) => {
      var ce;
      return w(), K(h(km), {
        ref_key: "primitiveElement",
        ref: a,
        modelValue: h(c),
        "onUpdate:modelValue": te[0] || (te[0] = (X) => lt(c) ? c.value = X : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": h(o).open.value,
        "aria-controls": h(o).open.value ? h(r) : void 0,
        "aria-activedescendant": h(o).open.value ? (ce = h(i).highlightedElement.value) == null ? void 0 : ce.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: R,
        onInput: b,
        onKeydown: vt(_, ["down", "up"]),
        onFocus: m,
        onBlur: C,
        onCompositionstart: h(f),
        onCompositionupdate: h(v),
        onCompositionend: h(y)
      }, {
        default: $(() => [ae(O.$slots, "default")]),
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
}), iy = ry, ay = /* @__PURE__ */ be({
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
    const n = e, l = t, o = fn(void 0, "reka-combobox-item"), r = ll(), i = ad(null), { primitiveElement: a, currentElement: s } = Rn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = P(() => {
      if (r.isVirtual.value || r.ignoreFilter.value || !r.filterSearch.value) return !0;
      {
        const u = r.filterState.value.items.get(o);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Xe(() => {
      var d, p, f;
      r.allItems.value.set(o, n.textValue || ((d = s.value) == null ? void 0 : d.textContent) || ((p = s.value) == null ? void 0 : p.innerText));
      const u = i == null ? void 0 : i.id;
      u && (r.allGroups.value.has(u) ? (f = r.allGroups.value.get(u)) == null || f.add(o) : r.allGroups.value.set(u, /* @__PURE__ */ new Set([o])));
    }), $t(() => {
      var u;
      r.allItems.value.delete(o), i != null && i.id && ((u = r.allGroups.value.get(i.id)) == null || u.delete(o));
    }), (u, d) => c.value ? oa([
      c.value,
      h(r).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (w(), K(h(Rm), Ae({ key: 0 }, n, {
      id: h(o),
      ref_key: "primitiveElement",
      ref: a,
      disabled: h(r).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (p) => {
        var f;
        l("select", p), !p.defaultPrevented && (!h(r).multiple.value && !e.disabled && !h(r).disabled.value ? (p.preventDefault(), h(r).onOpenChange(!1), h(r).modelValue.value = n.value) : h(r).multiple.value && ((f = h(r).inputElement.value) == null || f.focus()));
      })
    }), {
      default: $((p) => [ae(u.$slots, "default", el(qn(p)), () => [xe(ee(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : Z("v-if", !0);
  }
}), sy = ay, uy = /* @__PURE__ */ be({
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
    return (n, l) => (w(), K(h(qm), el(qn(t)), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), cy = uy, dy = /* @__PURE__ */ be({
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
    Re();
    const n = ad({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = fn(void 0, "reka-combobox-group-label")), Oc(n, "labelId"), (l, o) => (w(), K(h($e), Ae(t, { id: h(n).labelId }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), fy = dy, py = /* @__PURE__ */ be({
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
    return (n, l) => (w(), K(h(jc), el(qn(t)), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), vy = py, hy = /* @__PURE__ */ be({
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
    const t = e, n = nl(), { forwardRef: l, currentElement: o } = Re(), r = ll(), i = Ic(r), a = P(() => t.disabled || r.disabled.value || !1);
    Xe(() => {
      o.value && r.onTriggerElementChange(o.value);
    });
    function s(c) {
      !r.open.value || r.focusInputOnOpen.value || !r.inputElement.value || (c.preventDefault(), r.inputElement.value.focus());
    }
    return (c, u) => (w(), K(h($e), Ae(t, {
      ref: h(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": h(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": h(r).open.value,
      "aria-controls": h(r).open.value ? h(i) : void 0,
      "data-state": h(r).open.value ? "open" : "closed",
      disabled: h(Mn)(a.value, t.as, t.asChild),
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => h(r).onOpenChange(!h(r).open.value)),
      onKeydown: vt(s, ["down", "up"])
    }), {
      default: $(() => [ae(c.$slots, "default")]),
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
}), my = hy;
function gy(e) {
  const t = Al({ nonce: M() });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var yy = /* @__PURE__ */ be({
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
    const t = e, { forwardRef: n } = Re(), { nonce: l } = Fn(t), o = gy(l), r = ll();
    return (i, a) => (w(), A(de, null, [N(h($e), Ae({
      ...i.$attrs,
      ...t
    }, {
      ref: h(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: h(r).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: $(() => [ae(i.$slots, "default")]),
      _: 3
    }, 16, ["style"]), N(h($e), {
      as: "style",
      nonce: h(o)
    }, {
      default: $(() => [...a[0] || (a[0] = [xe(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), by = yy;
const [wy, P1] = /* @__PURE__ */ at("CheckboxGroupRoot"), [Cy, $1] = /* @__PURE__ */ at("FieldRoot");
var _y = /* @__PURE__ */ be({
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
    return Re(), (n, l) => (w(), K(h($e), Ae(t, { onMousedown: l[0] || (l[0] = (o) => {
      !o.defaultPrevented && o.detail > 1 && o.preventDefault();
    }) }), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), xy = _y;
function _a(e) {
  return e === "indeterminate";
}
function sd(e) {
  return _a(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function ud(e, t) {
  let n = 0;
  for (const l of e) _n(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Sy(e, t, n, l) {
  const o = e.filter((i) => !n(i)), r = t.filter((i) => !_n(o, i));
  if (ud(e, t) !== !0) {
    const i = [...t];
    for (const a of o) {
      if (!Jn(l) && i.length >= l) break;
      _n(i, a) || i.push(a);
    }
    if (i.length !== t.length) return i;
  }
  return r;
}
function cd(e, t, n) {
  const l = e.modelValue !== void 0;
  let o = !1;
  const r = /* @__PURE__ */ dn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !o
  });
  return l ? r : (fe(r, (i) => {
    o = !1, e.modelValue !== void 0 && Ie(i) !== Ie(e.modelValue) && (o = !0, r.value = e.modelValue);
  }, { flush: "post" }), P({
    get: () => e.modelValue !== void 0 ? e.modelValue : r.value,
    set: (i) => r.value = i
  }));
}
const [ky, Ey] = /* @__PURE__ */ at("CheckboxRoot");
let Oy = 0;
var Ay = /* @__PURE__ */ be({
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
    const n = e, l = t, { forwardRef: o, currentElement: r } = Re(), i = wy(null), a = P(() => !!(i && n.parent)), s = () => !!(i != null && i.allValues.value && !n.parent), c = At(s() ? fn(void 0, "reka-checkbox") : void 0), u = Cy(null), d = cd(n, l, n.defaultValue ?? n.falseValue), p = P(() => {
      const k = i == null ? void 0 : i.max.value;
      if (Jn(k) || a.value) return !1;
      const T = i.modelValue.value ?? [];
      return !_n(T, n.value) && T.length >= k;
    }), f = P(() => !!(i != null && i.disabled.value || n.disabled || u != null && u.disabled.value)), v = P(() => f.value || p.value), y = { value: !!u && !i }, _ = P(() => n.id ?? (y.value ? u == null ? void 0 : u.fieldId.value : c.value)), g = P(() => n.name ?? (u == null ? void 0 : u.name.value)), b = P(() => u ? n.required || u.required.value : n.required), m = P(() => kn(d.value, n.trueValue)), C = P(() => Jn(i == null ? void 0 : i.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : m.value : a.value ? ud(i.allValues.value ?? [], i.modelValue.value) : _n(i.modelValue.value, n.value));
    function R(k) {
      if (v.value) return;
      const T = typeof k == "boolean" ? k : void 0;
      if (T !== void 0 && C.value === T) return;
      const Y = T ?? C.value !== !0;
      if (Jn(i == null ? void 0 : i.modelValue.value))
        d.value === "indeterminate" ? d.value = T === !1 ? n.falseValue : n.trueValue : d.value = m.value ? n.falseValue : n.trueValue;
      else {
        let j = [...i.modelValue.value || []];
        if (a.value) {
          const Ce = le().filter((Pe) => Pe.disabled()), Ee = (Pe) => Ce.some((ze) => kn(ze.value(), Pe)), Ze = i.allValues.value ?? [], je = Sy(Ze, j, Ee, i.max.value);
          if (T === !0 && je.length <= j.length) return;
          j = T === !1 && C.value !== !0 ? j.filter((Pe) => Ee(Pe) || !_n(Ze, Pe)) : je;
        } else if (_n(j, n.value)) {
          const Ce = j.findIndex((Ee) => kn(Ee, n.value));
          j.splice(Ce, 1);
        } else j.push(n.value);
        i.modelValue.value = j;
      }
      y.value && (u == null || u.handleControlInput({ value: Y }));
    }
    y.value && fe(C, (k) => {
      u == null || u.reportControlState({ filled: k === !0 });
    });
    const I = ca(r), q = _c(), U = Sr(), O = P(() => {
      var k;
      if (!U["aria-label"])
        return _.value && r.value ? (k = document.querySelector(`[for="${_.value}"]`)) == null ? void 0 : k.innerText : void 0;
    });
    function te() {
      const k = (T, Y) => [T, Y].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": k(U["aria-labelledby"], y.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": k(U["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": U["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function ce() {
      u == null || u.handleControlFocus();
    }
    function X() {
      y.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let pe;
    Xe(() => {
      y.value && (pe = u == null ? void 0 : u.registerControl({
        id: () => _.value,
        element: () => r.value,
        getValue: () => C.value,
        required: () => n.required,
        isFilled: (k) => k === !0
      }));
    }), Pt(() => pe == null ? void 0 : pe());
    function le() {
      const k = i.allValues.value ?? [];
      return [...i.items].filter((T) => _n(k, T.value()));
    }
    const ne = P(() => a.value && le().map((k) => k.id()).filter(Boolean).join(" ") || void 0);
    if (i) {
      const k = i.items, T = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => _.value
      };
      let Y = c.value;
      Xe(() => {
        s() && k.add(T);
      }), fe(s, (j) => {
        j ? (Y ?? (Y = `reka-checkbox-late-${++Oy}`), c.value = Y, k.add(T)) : (c.value = void 0, k.delete(T));
      }), Pt(() => k.delete(T));
    }
    const D = Ey({
      disabled: f,
      state: C
    });
    return Pl("checkbox", D, n, r, R), (k, T) => {
      var Y, j, Ce;
      return w(), A(de, null, [(w(), K(xr((Y = h(i)) != null && Y.rovingFocus.value ? h(i).RovingFocusItem : h($e)), Ae({
        ...(j = h(u)) == null ? void 0 : j.dataAttributes.value,
        "aria-controls": ne.value,
        ...k.$attrs,
        ...h(q),
        ...te()
      }, {
        id: _.value,
        ref: h(o),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": h(_a)(C.value) ? "mixed" : C.value,
        "aria-required": b.value,
        "aria-label": k.$attrs["aria-label"] || O.value,
        "data-state": h(sd)(C.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: h(Mn)(f.value, n.as, n.asChild),
        focusable: (Ce = h(i)) != null && Ce.rovingFocus.value ? !f.value : void 0,
        onKeydown: vt(Je(() => {
        }, ["prevent"]), ["enter"]),
        onClick: R,
        onFocus: ce,
        onBlur: X
      }), {
        default: $(() => [ae(k.$slots, "default", {
          modelValue: h(d),
          state: C.value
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
      ])), !h(i) && g.value && h(I) ? (w(), K(h(pa), Ae({
        key: 0,
        type: "checkbox",
        checked: !!C.value,
        name: g.value,
        value: e.value,
        disabled: f.value,
        required: b.value
      }, h(q)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Z("v-if", !0)], 64);
    };
  }
}), dd = Ay, Py = /* @__PURE__ */ be({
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
    const { forwardRef: t } = Re(), n = ky();
    return (l, o) => (w(), K(h(mo), { present: e.forceMount || h(_a)(h(n).state.value) || h(n).state.value === !0 }, {
      default: $(() => [N(h($e), Ae({
        ref: h(t),
        "data-state": h(sd)(h(n).state.value),
        "data-disabled": h(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: $(() => [ae(l.$slots, "default")]),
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
}), fd = Py, $y = /* @__PURE__ */ be({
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
    const t = e, { forwardRef: n, currentElement: l } = Re(), o = M(!1), r = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', i = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function a() {
      var p;
      const s = l.value;
      if (!s || typeof s.matches != "function") {
        o.value = !1;
        return;
      }
      const c = ((p = s.textContent) == null ? void 0 : p.trim()) ?? "", u = s.matches(i) || !!s.querySelector(i), d = s.matches(r) || !!s.querySelector(r);
      o.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return Xe(a), Ev(l, a, {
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
    }), (s, c) => (w(), K(h($e), Ae(t, {
      ref: h(n),
      "data-type": "ellipsis",
      "aria-hidden": o.value ? !0 : void 0
    }), {
      default: $(() => [ae(s.$slots, "default", {}, () => [c[0] || (c[0] = xe("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Ty = $y;
const [Il, Iy] = /* @__PURE__ */ at("PaginationRoot");
var Ry = /* @__PURE__ */ be({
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
    const n = e, l = t, o = nl(), r = Sr(), i = P(() => n.as === "nav" && !n.asChild && !r["aria-labelledby"] ? o("paginationLabel") : void 0), { siblingCount: a, disabled: s, showEdges: c } = Fn(n);
    Re();
    let u;
    const d = /* @__PURE__ */ dn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== u
    }), p = P(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = P({
      get: () => n.clampPage ? Zr(d.value, 1, p.value) : d.value,
      set(v) {
        d.value = Zr(v, 1, p.value);
      }
    });
    return fe([
      () => n.clampPage,
      d,
      p
    ], ([v, y, _]) => {
      const g = Zr(y, 1, _);
      !v || y === g || (u = g, l("update:page", g), d.value = g, He(() => u = void 0));
    }, { immediate: !0 }), Iy({
      page: f,
      onPageChange(v) {
        f.value = v;
      },
      pageCount: p,
      siblingCount: a,
      disabled: s,
      showEdges: c
    }), (v, y) => (w(), K(h($e), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": i.value
    }, {
      default: $(() => [ae(v.$slots, "default", {
        page: f.value,
        pageCount: p.value
      })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label"
    ]));
  }
}), Fy = Ry, qy = /* @__PURE__ */ be({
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
    const t = e, n = nl(), l = Il();
    Re();
    const o = P(() => l.page.value === 1 || l.disabled.value);
    return (r, i) => (w(), K(h($e), Ae(t, {
      "aria-label": h(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Mn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(1))
    }), {
      default: $(() => [ae(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), My = qy, Dy = /* @__PURE__ */ be({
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
    const t = e, n = nl(), l = Il();
    Re();
    const o = P(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (r, i) => (w(), K(h($e), Ae(t, {
      "aria-label": h(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Mn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(h(l).pageCount.value))
    }), {
      default: $(() => [ae(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Vy = Dy;
function yn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (l, o) => o + e);
}
function Ly(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const Ao = "ellipsis";
function By(e, t, n, l) {
  const r = t, i = Math.max(e - n, 1), a = Math.min(e + n, r);
  if (l) {
    const c = Math.min(2 * n + 5, t) - 2, u = i > 3 && Math.abs(r - c - 1 + 1) > 2 && Math.abs(i - 1) > 2, d = a < r - 2 && Math.abs(r - c) > 2 && Math.abs(r - a) > 2;
    if (!u && d)
      return [
        ...yn(1, c),
        Ao,
        r
      ];
    if (u && !d) {
      const f = yn(r - c + 1, r);
      return [
        1,
        Ao,
        ...f
      ];
    }
    if (u && d) {
      const f = yn(i, a);
      return [
        1,
        Ao,
        ...f,
        Ao,
        r
      ];
    }
    return yn(1, r);
  } else {
    const s = n * 2 + 1;
    return t < s ? yn(1, r) : e <= n + 1 ? yn(1, s) : t - e <= n ? yn(t - s + 1, r) : yn(i, a);
  }
}
var Ny = /* @__PURE__ */ be({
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
    Re();
    const n = Il(), l = P(() => Ly(By(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (o, r) => (w(), K(h($e), el(qn(t)), {
      default: $(() => [ae(o.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), jy = Ny, Uy = /* @__PURE__ */ be({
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
    const t = e, n = nl();
    Re();
    const l = Il(), o = P(() => l.page.value === t.value), r = P(() => l.disabled.value);
    return (i, a) => (w(), K(h($e), Ae(t, {
      "data-type": "page",
      "aria-label": h(n)("paginationPage", { page: e.value }),
      "aria-current": o.value ? "page" : void 0,
      "data-selected": o.value ? "true" : void 0,
      disabled: h(Mn)(r.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (s) => !r.value && h(l).onPageChange(e.value))
    }), {
      default: $(() => [ae(i.$slots, "default", {}, () => [xe(ee(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Hy = Uy, Ky = /* @__PURE__ */ be({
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
    const t = e, n = nl();
    Re();
    const l = Il(), o = P(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (r, i) => (w(), K(h($e), Ae(t, {
      "aria-label": h(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Mn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value + 1))
    }), {
      default: $(() => [ae(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), zy = Ky, Wy = /* @__PURE__ */ be({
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
    const t = e, n = nl();
    Re();
    const l = Il(), o = P(() => l.page.value <= 1 || l.disabled.value);
    return (r, i) => (w(), K(h($e), Ae(t, {
      "aria-label": h(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Mn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value - 1))
    }), {
      default: $(() => [ae(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Gy = Wy;
const uo = 100, [Jy, Yy] = /* @__PURE__ */ at("ProgressRoot"), ur = (e) => typeof e == "number";
function Xy(e, t) {
  return Jn(e) || ur(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${uo} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function Zy(e) {
  return ur(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${uo}\`.`), uo);
}
var Qy = /* @__PURE__ */ be({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: uo
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => ur(e) ? `${Math.round(e / t * uo)}%` : void 0
    },
    getValueText: {
      type: Function,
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
  emits: ["update:modelValue", "update:max"],
  setup(e, { emit: t }) {
    const n = e, l = t;
    Re();
    const o = /* @__PURE__ */ dn(n, "modelValue", l), r = P(() => Zy(n.max)), i = P(() => Xy(o.value, r.value));
    en(() => {
      r.value !== n.max && l("update:max", r.value);
    }), na(() => {
      i.value !== o.value && (o.value = i.value);
    });
    const a = P(() => Jn(i.value) ? "indeterminate" : i.value === r.value ? "complete" : "loading");
    return Yy({
      modelValue: i,
      max: r,
      progressState: a
    }), (s, c) => {
      var u;
      return w(), K(h($e), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": r.value,
        "aria-valuemin": 0,
        "aria-valuenow": ur(i.value) ? i.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, i.value, r.value),
        "aria-label": e.getValueLabel(i.value, r.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": i.value ?? void 0,
        "data-max": r.value
      }, {
        default: $(() => [ae(s.$slots, "default", { modelValue: i.value })]),
        _: 3
      }, 8, [
        "as-child",
        "as",
        "aria-valuemax",
        "aria-valuenow",
        "aria-valuetext",
        "aria-label",
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), eb = Qy, tb = /* @__PURE__ */ be({
  __name: "ProgressIndicator",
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
    const t = e, n = Jy();
    return Re(), (l, o) => {
      var r;
      return w(), K(h($e), Ae(t, {
        "data-state": h(n).progressState.value,
        "data-value": ((r = h(n).modelValue) == null ? void 0 : r.value) ?? void 0,
        "data-max": h(n).max.value
      }), {
        default: $(() => [ae(l.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), nb = tb;
const [lb, ob] = /* @__PURE__ */ at("SwitchRoot");
var rb = /* @__PURE__ */ be({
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
    const n = e, l = t, { disabled: o } = Fn(n), r = cd(n, l, n.defaultValue ?? n.falseValue), i = P(() => r.value === n.trueValue);
    function a() {
      o.value || (r.value = i.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = Re(), u = ca(c), d = _c(), p = P(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), f = ob({
      checked: i,
      toggleCheck: a,
      disabled: o
    });
    return Pl("switch", f, n, c), (v, y) => (w(), A(de, null, [N(h($e), Ae({
      id: e.id,
      ref: h(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": v.$attrs["aria-label"] || p.value,
      "aria-checked": i.value,
      "aria-required": e.required,
      "data-state": i.value ? "checked" : "unchecked",
      "data-disabled": h(o) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: h(Mn)(h(o), n.as, n.asChild)
    }, {
      ...h(d),
      ...v.$attrs
    }, {
      onClick: a,
      onKeydown: vt(Je(a, ["prevent"]), ["enter"])
    }), {
      default: $(() => [ae(v.$slots, "default", {
        modelValue: h(r),
        checked: i.value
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
    ]), h(u) && e.name ? (w(), K(h(pa), Ae({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: h(o),
      required: e.required,
      value: e.value,
      checked: i.value
    }, h(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : Z("v-if", !0)], 64));
  }
}), ib = rb, ab = /* @__PURE__ */ be({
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
    const t = lb();
    return Re(), (n, l) => (w(), K(h($e), {
      "data-state": h(t).checked.value ? "checked" : "unchecked",
      "data-disabled": h(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), sb = ab;
const ub = { class: "lab-choice" }, cb = { key: 0 }, xa = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ kt({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Dt(e, "modelValue");
    return (n, l) => (w(), A("label", ub, [
      e.kind === "switch" ? (w(), K(h(ib), Ae({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (o) => t.value = o)
      }, n.$attrs), {
        default: $(() => [
          N(h(sb))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (w(), K(h(dd), Ae({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (o) => t.value = o)
      }), {
        default: $(() => [
          N(h(fd), null, {
            default: $(() => [
              e.mixed ? (w(), A("span", cb, "−")) : (w(), K(Be, {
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
      ae(n.$slots, "default")
    ]));
  }
}), ai = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), si = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), db = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], fb = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ge = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: si.tone },
    variant: { default: si.variant },
    size: { default: si.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (w(), A("button", {
      type: e.type,
      class: tt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (w(), A("span", fb)) : ae(t.$slots, "icon", { key: 1 }),
      ae(t.$slots, "default")
    ], 10, db));
  }
}, pb = ["role"], vb = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, hb = ["stroke"], mb = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, gb = {
  key: 1,
  d: "m79 56 10 10"
}, pd = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (w(), A("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ae(t.$slots, "icon", {}, () => [
        (w(), A("svg", vb, [
          n[1] || (n[1] = ip('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          V("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = V("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (w(), A("path", mb)) : (w(), A("path", gb))
          ], 8, hb)
        ]))
      ]),
      V("strong", null, ee(e.title), 1),
      ae(t.$slots, "default")
    ], 8, pb));
  }
}, yb = ["multiple", "accept"], bb = { key: 0 }, wb = { key: 1 }, Cb = {
  key: 0,
  role: "alert"
}, _b = ["data-state"], xb = ["src", "onError"], Sb = { class: "between" }, kb = { role: "status" }, Eb = { dir: "ltr" }, Ob = {
  key: 2,
  class: "row"
}, Ab = {
  key: 2,
  role: "status"
}, Pb = { key: 3 }, $b = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: ai.automatic },
    maxFiles: { type: Number, default: ai.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: ai.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = M([]), r = M(), i = M(!1), a = M(!1), s = M([]);
    let c = 0;
    const u = {
      ready: "آماده",
      sending: "در حال ارسال",
      paused: "متوقف",
      failed: "ارتباط قطع شد",
      done: "تکمیل شد",
      cancelled: "لغو شد"
    }, d = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    function p(g) {
      if (i.value = !1, s.value = [], n.single && g.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], r.value.value = "";
        return;
      }
      for (const b of g) {
        const m = b.name.lastIndexOf("."), R = (n.extensions ? m > 0 && n.extensions.split(",").includes(b.name.slice(m).toLowerCase()) : d.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : o.value.some(
          (I) => I.file.name === b.name && I.file.size === b.size && I.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && o.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (R) {
          s.value.push(b.name + " · " + R);
          continue;
        }
        if (n.single) for (const I of o.value) v(I);
        o.value.push({
          id: ++c,
          file: b,
          url: !n.single && b.type.startsWith("image/") ? URL.createObjectURL(b) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && y(o.value.at(-1));
      }
      r.value.value = "";
    }
    function f(g) {
      URL.revokeObjectURL(g.url), g.url = null;
    }
    function v(g) {
      var b;
      (b = g.controller) == null || b.abort(), g.url && URL.revokeObjectURL(g.url), o.value = o.value.filter((m) => m.id !== g.id);
    }
    async function y(g) {
      if (g.state === "cancelled" && (g.percent = 0), g.state = "sending", n.preview) return;
      const b = new AbortController();
      g.controller = b;
      try {
        if (n.upload && await n.upload(g.file, {
          signal: b.signal,
          destination: g.destination,
          progress: (m) => {
            b.signal.aborted || (g.percent = Math.max(0, Math.min(100, m)));
          }
        }), b.signal.aborted) return;
        g.percent = 100, g.state = "done", l("complete", g.file, g.destination);
      } catch {
        b.signal.aborted || (g.state = "failed");
      }
    }
    const _ = n.preview && setInterval(() => {
      for (const g of o.value)
        if (g.state === "sending") {
          if (a.value && g.percent >= 30) {
            g.state = "failed", a.value = !1;
            continue;
          }
          g.percent = Math.min(g.percent + 5, 100), g.percent === 100 && (g.state = "done", l("complete", g.file, g.destination));
        }
    }, 180);
    return $t(() => {
      clearInterval(_), o.value.forEach((g) => {
        var b;
        (b = g.controller) == null || b.abort(), g.url && URL.revokeObjectURL(g.url);
      });
    }), (g, b) => (w(), A("div", {
      class: tt(["upload-demo", { single: e.single }])
    }, [
      V("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: r,
        accept: e.extensions || d.join(","),
        onChange: b[0] || (b[0] = (m) => p(m.target.files))
      }, null, 40, yb),
      V("button", {
        type: "button",
        class: tt(["upload-zone", { over: i.value }]),
        onClick: b[1] || (b[1] = (m) => r.value.click()),
        onDragover: b[2] || (b[2] = Je((m) => i.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (m) => i.value = !1),
        onDrop: b[4] || (b[4] = Je((m) => p(m.dataTransfer.files), ["prevent"]))
      }, [
        N(pd, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (w(), A("small", bb, "هر فایل تا " + ee(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (w(), A("small", wb, "تا " + ee(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + ee(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (w(), A("div", Cb, [
        (w(!0), A(de, null, Le(s.value, (m, C) => (w(), A("p", { key: C }, [
          V("bdi", null, ee(m), 1)
        ]))), 128))
      ])) : Z("", !0),
      (w(!0), A(de, null, Le(o.value, (m) => (w(), A("article", {
        key: m.id,
        "data-state": m.state
      }, [
        m.url ? (w(), A("img", {
          key: 0,
          src: m.url,
          alt: "",
          onError: (C) => f(m)
        }, null, 40, xb)) : (w(), K(Be, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        V("div", null, [
          V("bdi", null, ee(m.file.name), 1),
          N(h(eb), {
            "model-value": m.percent,
            "aria-label": m.file.name
          }, {
            default: $(() => [
              N(h(nb), {
                style: Qt({ width: m.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          V("div", Sb, [
            V("small", kb, ee(u[m.state]) + " · " + ee(m.percent.toLocaleString("fa")) + "٪", 1),
            V("small", Eb, ee(m.file.size >= 1048576 ? (m.file.size / 1048576).toFixed(1) + "M" : Math.ceil(m.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? Z("", !0) : (w(), A("div", Ob, [
          m.state === "sending" ? (w(), K(Ge, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (C) => {
              var R;
              (R = m.controller) == null || R.abort(), m.state = "paused";
            }
          }, {
            default: $(() => [...b[6] || (b[6] = [
              xe("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : m.state !== "done" ? (w(), K(Ge, {
            key: 1,
            size: "sm",
            onClick: (C) => y(m)
          }, {
            default: $(() => [
              xe(ee({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[m.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : Z("", !0),
          ["paused", "sending"].includes(m.state) ? (w(), K(Ge, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (C) => {
              var R;
              (R = m.controller) == null || R.abort(), m.state = "cancelled", m.percent = 0;
            }
          }, {
            default: $(() => [...b[7] || (b[7] = [
              xe("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (w(), K(Ge, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + m.file.name,
            onClick: (C) => v(m)
          }, {
            icon: $(() => [
              N(Be, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, _b))), 128)),
      e.preview && !e.automatic ? (w(), K(xa, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": b[5] || (b[5] = (m) => a.value = m)
      }, {
        default: $(() => [...b[8] || (b[8] = [
          xe("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : Z("", !0),
      e.automatic && o.value.some((m) => m.state === "sending") ? (w(), A("small", Ab, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : Z("", !0),
      e.preview && !e.automatic ? (w(), A("small", Pb, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : Z("", !0)
    ], 2));
  }
}, Ll = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
});
function Wn(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Tb = {
  key: 0,
  class: "lab-caption"
}, Ib = ["disabled", "onClick"], Rb = ["disabled"], Fb = { key: 0 }, qb = { key: 1 }, Mb = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Sa = {
  __name: "ComboBox",
  props: /* @__PURE__ */ kt({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: Ll.searchable },
    multiple: { type: Boolean, default: Ll.multiple },
    grouped: { type: Boolean, default: Ll.grouped },
    clearable: { type: Boolean, default: Ll.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: Ll.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ kt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = M(), o = M(document.documentElement.dir || "rtl"), r = M(!1), i = M(!1);
    Xe(() => {
      var g, b, m, C;
      o.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, r.value = !!((b = (g = l.value) == null ? void 0 : g.$el) != null && b.closest(".page-size")), i.value = !!((C = (m = l.value) == null ? void 0 : m.$el) != null && C.closest("dialog"));
    });
    const a = Dt(e, "modelValue"), s = t, c = M(""), u = P(
      () => n.options.map(
        (g) => typeof g == "string" ? { label: g, value: g } : g
      )
    ), d = P(
      () => n.multiple ? a.value ?? [] : [a.value]
    ), p = P(() => {
      const g = /* @__PURE__ */ new Map();
      for (const b of u.value) {
        if (!Wn(b.label).includes(Wn(c.value))) continue;
        const m = n.grouped ? b.group || "سایر" : "";
        g.has(m) || g.set(m, []), g.get(m).push(b);
      }
      return Array.from(g);
    });
    function f(g) {
      var b;
      return ((b = u.value.find((m) => m.value === g)) == null ? void 0 : b.label) ?? "";
    }
    function v(g) {
      n.navigation ? s("navigate", g) : a.value = g, c.value = "";
    }
    function y(g) {
      c.value = g, s("search", g);
    }
    function _() {
      n.multiple && !c.value && v(d.value.slice(0, -1));
    }
    return (g, b) => (w(), A(de, null, [
      e.showLabel ? (w(), A("span", Tb, ee(e.label), 1)) : Z("", !0),
      N(h(Gg), {
        class: "lab-combo",
        dir: o.value,
        multiple: e.multiple,
        "model-value": a.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": v,
        "onUpdate:open": b[2] || (b[2] = (m) => !m && y(""))
      }, {
        default: $(() => [
          N(h(Yg), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: $(() => [
              e.multiple ? (w(!0), A(de, { key: 0 }, Le(d.value, (m) => (w(), A("button", {
                key: m,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Je((C) => v(d.value.filter((R) => R !== m)), ["stop"])
              }, ee(f(m)) + " × ", 9, Ib))), 128)) : Z("", !0),
              N(h(iy), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (m) => y(m.target.value)),
                onKeydown: vt(_, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((m) => m != null) ? (w(), A("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = Je((m) => v(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, Rb)) : Z("", !0),
              N(h(my), { "aria-label": "گزینه‌ها" }, {
                default: $(() => [
                  N(Be, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          N(h(vy), { disabled: i.value }, {
            default: $(() => [
              N(h(ty), {
                class: tt(["lab-popup lab-options", { "lab-page-options": r.value }]),
                dir: o.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: $(() => [
                  N(h(by), null, {
                    default: $(() => [
                      e.loading ? (w(), A("p", Fb, "در حال بارگذاری…")) : p.value.length ? (w(!0), A(de, { key: 2 }, Le(p.value, ([m, C]) => (w(), K(h(oy), { key: m }, {
                        default: $(() => [
                          m ? (w(), K(h(fy), { key: 0 }, {
                            default: $(() => [
                              xe(ee(m), 1)
                            ]),
                            _: 2
                          }, 1024)) : Z("", !0),
                          (w(!0), A(de, null, Le(C, (R) => (w(), K(h(sy), {
                            key: R.value,
                            value: R.value,
                            disabled: R.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(R.value))
                          }, {
                            default: $(() => [
                              e.multiple ? (w(), A("span", Mb, [
                                N(h(dd), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(R.value)
                                }, {
                                  default: $(() => [
                                    N(h(fd), null, {
                                      default: $(() => [
                                        N(Be, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : Z("", !0),
                              xe(" " + ee(R.label), 1),
                              !r.value && !e.multiple ? (w(), K(h(cy), { key: 1 }, {
                                default: $(() => [
                                  N(Be, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : Z("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (w(), A("p", qb, "نتیجه‌ای پیدا نشد"))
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
}, gl = {
  __name: "SelectBox",
  setup(e) {
    const t = M(), n = At([]), l = M(), o = M(""), r = M(!1), i = M(!1);
    let a = "";
    function s() {
      var v, y, _;
      const u = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (g, b) => ({ label: g.label, value: b, disabled: g.disabled })), p = JSON.stringify(d);
      p !== a && (n.value = d, a = p), l.value = u.selectedIndex < 0 ? null : u.selectedIndex, r.value = u.disabled, i.value = u.required && !u.value;
      const f = u.closest("label");
      o.value = u.getAttribute("aria-label") || ((_ = (y = f == null ? void 0 : f.firstChild) == null ? void 0 : y.textContent) == null ? void 0 : _.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), He(s);
    }
    return Xe(s), $n(s), (u, d) => (w(), A("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      V("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: d[0] || (d[0] = Je((p) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        ae(u.$slots, "default")
      ], 32),
      N(Sa, {
        label: o.value,
        options: n.value,
        disabled: r.value,
        required: i.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": l.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, Db = { class: "ck-field" }, Vb = ["aria-required", "id", "aria-describedby", "aria-invalid"], Lb = ["value"], Bb = ["aria-required", "id", "aria-describedby", "aria-invalid"], Nb = ["aria-required", "id", "aria-describedby", "aria-invalid"], jb = ["id", "role"], Ub = { key: 1 }, Nt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ kt({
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
    const t = Dt(e, "modelValue"), n = wr();
    return (l, o) => (w(), A("div", Db, [
      N(h(xy), { for: h(n) }, {
        default: $(() => [
          xe(ee(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (w(), K(gl, { key: 0 }, {
        default: $(() => [
          Ct(V("select", Ae(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: h(n),
            "onUpdate:modelValue": o[0] || (o[0] = (r) => t.value = r),
            "aria-describedby": h(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (w(!0), A(de, null, Le(e.options, (r) => (w(), A("option", {
              key: r,
              value: r
            }, ee(r), 9, Lb))), 128))
          ], 16, Vb), [
            [Yl, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Ct((w(), A("textarea", Ae({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[1] || (o[1] = (r) => t.value = r),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Bb)), [
        [ro, t.value]
      ]) : Ct((w(), A("input", Ae({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[2] || (o[2] = (r) => t.value = r),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Nb)), [
        [Gp, t.value]
      ]),
      ae(l.$slots, "action", { id: h(n) }),
      Ct(V("small", {
        id: h(n) + "-hint",
        class: tt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ae(l.$slots, "hintIcon", { key: 0 }) : Z("", !0),
        xe(ee(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (w(), A("span", Ub, ee(String(t.value ?? "").length) + " از " + ee(l.$attrs.maxlength) + " نویسه", 1)) : Z("", !0)
      ], 10, jb), [
        [Ft, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Bs = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ kt({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Dt(e, "modelValue"), n = M(!1);
    return fe(t, (l) => {
      l || (n.value = !1);
    }), (l, o) => (w(), K(Nt, Ae({
      modelValue: t.value,
      "onUpdate:modelValue": o[1] || (o[1] = (r) => t.value = r)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: $(({ id: r }) => [
        N(Ge, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": r,
          "aria-pressed": n.value,
          onClick: o[0] || (o[0] = (i) => n.value = !n.value)
        }, {
          default: $(() => [
            N(Be, {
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
}), Po = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), Hb = {
  key: 0,
  class: "dialog-head"
}, Kb = { class: "dialog-body" }, zb = {
  key: 2,
  class: "dialog-actions"
}, cr = {
  __name: "Overlay",
  props: /* @__PURE__ */ kt({
    title: String,
    drawer: { type: Boolean, default: Po.drawer },
    header: { type: Boolean, default: Po.header },
    close: { type: Boolean, default: Po.close },
    footer: { type: Boolean, default: Po.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Dt(e, "modelValue");
    let n;
    function l() {
      n = document.activeElement;
    }
    function o(r) {
      n != null && n.isConnected && (r.preventDefault(), n.focus());
    }
    return (r, i) => (w(), K(h(bh), {
      open: t.value,
      "onUpdate:open": i[0] || (i[0] = (a) => t.value = a)
    }, {
      default: $(() => [
        N(h(Qh), null, {
          default: $(() => [
            N(h(Yh), { class: "lab-mask" }),
            N(h(zh), {
              class: tt(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: o
            }, {
              default: $(() => [
                e.header && (e.title || e.close) ? (w(), A("div", Hb, [
                  e.title ? (w(), K(h(As), { key: 0 }, {
                    default: $(() => [
                      xe(ee(e.title), 1)
                    ]),
                    _: 1
                  })) : Z("", !0),
                  e.close ? (w(), K(h(Ch), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: $(() => [...i[1] || (i[1] = [
                      xe("×", -1)
                    ])]),
                    _: 1
                  })) : Z("", !0)
                ])) : Z("", !0),
                !e.header || !e.title ? (w(), K(h(As), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: $(() => [
                    xe(ee(e.label), 1)
                  ]),
                  _: 1
                })) : Z("", !0),
                V("div", Kb, [
                  ae(r.$slots, "default")
                ]),
                e.footer && r.$slots.footer ? (w(), A("div", zb, [
                  ae(r.$slots, "footer")
                ])) : Z("", !0)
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
}, Wb = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, Gb = { class: "dt-photo" }, Jb = ["src", "alt"], Ns = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = M(!1);
    return fe(
      () => t.src,
      () => n.value = !1
    ), (l, o) => (w(), A("span", Gb, [
      e.src && !n.value ? (w(), A("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: o[0] || (o[0] = (r) => n.value = !0)
      }, null, 40, Jb)) : (w(), K(Be, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Yb(e, t, { search: n = "", filters: l = {}, sort: o = [], locale: r = "fa" }) {
  const i = Wn(n), a = t.filter((d) => d.searchable !== !1), s = [];
  for (const { key: d, type: p } of t) {
    const f = l[d];
    if (f != null) {
      if (p === "number" || p === "date") {
        const v = p === "number" ? (y) => Number(
          String(y).replace(/[۰-۹٠-٩]/g, (_) => _.charCodeAt(0) & 15)
        ) : String;
        for (const y of ["min", "max"]) {
          if (f[y] == null || f[y] === "") continue;
          const _ = v(f[y]);
          s.push(
            (g) => g[d] != null && g[d] !== "" && (y === "min" ? v(g[d]) >= _ : v(g[d]) <= _)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const v = new Set(f);
          s.push((y) => v.has(y[d]));
        }
      } else if (Wn(f)) {
        const v = Wn(f);
        s.push((y) => Wn(y[d]).includes(v));
      }
    }
  }
  const c = i || s.length ? e.filter(
    (d) => s.every((p) => p(d)) && (!i || a.some((p) => Wn(d[p.key]).includes(i)))
  ) : e;
  if (!o.length) return c;
  const u = new Intl.Collator(r, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, p) => {
    for (const { key: f, desc: v } of o) {
      const y = d[f], _ = p[f];
      if (y == null && _ == null) continue;
      if (y == null || _ == null) return y == null ? 1 : -1;
      const g = typeof y == "number" && typeof _ == "number" ? y - _ : u(y, _);
      if (g) return v ? -g : g;
    }
    return 0;
  });
}
function Xb(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function Zb(e, t, n) {
  const l = e.find((r) => r.key === t), o = n ? e.slice() : [];
  return l ? l.desc ? o.filter((r) => r.key !== t) : n ? o.map((r) => r.key === t ? { key: t, desc: !0 } : r) : [{ key: t, desc: !0 }] : [...o, { key: t, desc: !1 }];
}
function Qb(e, t) {
  const n = (o) => {
    let r = String(o ?? "");
    return typeof o != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(r) && (r = "'" + r), '"' + r.replaceAll('"', '""') + '"';
  }, l = (o) => o.map(n).join(",");
  return "\uFEFF" + [
    l(t.map((o) => o.label)),
    ...e.map((o) => l(t.map((r) => o[r.key])))
  ].join(`\r
`);
}
function $o(e, t = {}) {
  const n = e.map((r) => r.key), l = (r) => Array.isArray(r) ? [...new Set(r.filter((i) => n.includes(i)))] : [], o = l(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...l(t == null ? void 0 : t.order), ...n])],
    hidden: o.length === n.length ? [] : o,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((r) => {
        var i;
        return [
          r.key,
          Math.min(
            600,
            Math.max(100, Number((i = t == null ? void 0 : t.widths) == null ? void 0 : i[r.key]) || r.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const Xl = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var o;
  return xt("span", { class: "pill", "data-tone": e }, [
    (o = n.default) == null ? void 0 : o.call(n),
    t && xt(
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
Xl.props = ["tone", "removeLabel"];
Xl.emits = ["remove"];
const Vr = ({ tone: e = "info", toast: t, dismissible: n }, { slots: l, emit: o }) => {
  var r;
  return xt(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (r = l.default) == null ? void 0 : r.call(l),
      (t || n) && xt(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => o("dismiss")
        },
        "×"
      )
    ]
  );
};
Vr.props = { tone: String, toast: Boolean, dismissible: Boolean };
Vr.emits = ["dismiss"];
const Li = ({ skeleton: e, label: t = "در حال بارگذاری" }) => xt("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  xt("span", { class: e ? "ck-hidden" : "ck-spin" }),
  xt("span", { class: e ? "ck-hidden" : "" }, t)
]);
Li.props = { skeleton: Boolean, label: String };
const vd = ({ items: e, label: t = "مسیر صفحه" }) => xt(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: l }, o) => o === e.length - 1 ? xt("span", { "aria-current": "page" }, n) : xt("a", { href: l }, n)
  )
);
vd.props = ["items", "label"];
const ui = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), e0 = {
  __name: "Pagination",
  props: /* @__PURE__ */ kt({
    total: Number,
    edges: { type: Boolean, default: ui.edges },
    siblings: { type: Number, default: ui.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: ui.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Dt(e, "modelValue");
    return (n, l) => (w(), K(h(Fy), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (o) => t.value = o),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: $(() => [
        N(h(jy), { class: "ck-pages lab-pages" }, {
          default: $(({ items: o }) => [
            e.edges ? (w(), K(h(My), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: $(() => [...l[1] || (l[1] = [
                V("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  V("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : Z("", !0),
            N(h(Gy), { "aria-label": "قبلی" }, {
              default: $(() => [
                N(Be, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (w(!0), A(de, null, Le(o, (r, i) => (w(), A(de, { key: i }, [
              r.type === "page" ? (w(), K(h(Hy), {
                key: 0,
                value: r.value,
                "aria-label": "صفحهٔ " + r.value.toLocaleString(e.locale)
              }, {
                default: $(() => [
                  xe(ee(r.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (w(), K(h(Ty), {
                key: 1,
                index: i
              }, {
                default: $(() => [...l[2] || (l[2] = [
                  xe("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            N(h(zy), { "aria-label": "بعدی" }, {
              default: $(() => [
                N(Be, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (w(), K(h(Vy), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: $(() => [...l[3] || (l[3] = [
                V("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  V("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : Z("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, t0 = ["aria-label", "placeholder", "onKeydown"], n0 = ["aria-label"], l0 = {
  __name: "SearchBox",
  props: /* @__PURE__ */ kt({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = Dt(e, "modelValue"), l = M(n.value), o = M();
    let r;
    fe(n, (c) => {
      clearTimeout(r), l.value = c;
    });
    function i() {
      clearTimeout(r), n.value = l.value;
    }
    function a() {
      l.value = "", i();
    }
    function s() {
      clearTimeout(r), r = setTimeout(i, t.delay);
    }
    return $t(() => clearTimeout(r)), (c, u) => (w(), A("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => o.value.focus())
    }, [
      ae(c.$slots, "default"),
      Ct(V("input", {
        ref_key: "field",
        ref: o,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (d) => l.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: s,
        onKeydown: [
          vt(Je(i, ["prevent"]), ["enter"]),
          vt(Je(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, t0), [
        [ro, l.value]
      ]),
      e.clearLabel && l.value ? (w(), A("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          a(), o.value.focus();
        })
      }, [...u[3] || (u[3] = [
        V("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          V("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, n0)) : Z("", !0)
    ]));
  }
}, o0 = Object.freeze({ calendar: "persian" }), An = 864e5, r0 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), i0 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), dl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Lr(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    r0.formatToParts(e * An).map((o) => [o.type, Number(o.value)])
  );
  return { year: l, month: t, date: n };
}
const Bi = (e) => new Date(e * An).toISOString().slice(0, 10), To = (e) => Date.parse(e + "T00:00:00Z") / An;
function ci() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / An;
}
function a0(e) {
  const { year: t, month: n, date: l } = Lr(e);
  return dl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function Br(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / An;
  return n - Lr(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const js = Br(1200), Us = Br(1600) - 1, di = (e) => (e % 7 + 12) % 7;
function hd(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function s0(e) {
  const t = hd(e);
  if (!t) return null;
  const [n, l, o] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || o < 1 || o > 31) return null;
  const r = Br(n, l) + o - 1;
  return Lr(r).month === l ? r : null;
}
const u0 = { months: i0, parts: Lr, start: Br, display: a0, parse: s0 }, md = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * An);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / An;
  },
  display(e) {
    return dl(Bi(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = hd(e);
    if (!t) return null;
    const [n, l, o] = t;
    if (n < 1e3 || l < 1 || l > 12 || o < 1 || o > 31) return null;
    const r = Date.UTC(n, l - 1, o) / An;
    return md.parts(r).month === l ? r : null;
  }
}, c0 = { class: "ck-field" }, d0 = ["for"], f0 = { class: "ck-date" }, p0 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], v0 = ["aria-label", "disabled"], h0 = ["id"], m0 = ["aria-label"], g0 = { class: "between" }, y0 = { class: "ck-month" }, b0 = ["disabled"], w0 = ["value"], C0 = ["value", "disabled"], _0 = ["value"], x0 = ["value"], S0 = ["disabled"], k0 = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], E0 = { class: "ck-actions" }, O0 = ["disabled"], Hs = {
  __name: "DatePicker",
  props: /* @__PURE__ */ kt({
    label: { default: "تاریخ" },
    calendar: { default: o0.calendar },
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
    const t = e, n = P(
      () => t.calendar === "gregory" ? md : u0
    ), l = (T) => n.value.parts(T), o = (T, Y) => n.value.start(T, Y), r = (T) => n.value.display(T), i = (T) => n.value.parse(T), a = P(() => n.value.months), s = Dt(e, "modelValue"), c = wr(), u = M(), d = M(), p = M(""), f = M(""), v = M(ci()), y = M(ci()), _ = P(
      () => t.min ? Math.max(js, To(t.min)) : js
    ), g = P(
      () => t.max ? Math.min(Us, To(t.max)) : Us
    ), b = P(() => s.value ? To(s.value) : null), m = P(() => l(v.value)), C = P(() => o(m.value.year, m.value.month)), R = P(
      () => m.value.month === 12 ? o(m.value.year + 1) : o(m.value.year, m.value.month + 1)
    ), I = P(
      () => Array.from(
        { length: Math.max(0, l(g.value).year - l(_.value).year + 1) },
        (T, Y) => l(_.value).year + Y
      )
    );
    function q(T) {
      return T >= _.value && T <= g.value;
    }
    function U(T = "") {
      var Y;
      f.value = T, (Y = d.value) == null || Y.setCustomValidity(T);
    }
    function O(T) {
      U(
        T == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : q(T) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [s, d, n],
      ([T]) => {
        const Y = T ? To(T) : null;
        p.value = Y === null ? "" : Number.isFinite(Y) ? r(Y) : T, T ? O(Y) : U();
      },
      { immediate: !0 }
    ), fe([_, g], () => O(i(p.value)));
    function te() {
      const T = i(p.value);
      O(T), f.value || (s.value = T === null ? "" : Bi(T), T !== null && (p.value = r(T)));
    }
    function ce(T) {
      q(T) && (s.value = Bi(T), p.value = r(T), U(), u.value.close());
    }
    function X() {
      p.value = "", s.value = "", U(), u.value.close(), d.value.focus();
    }
    function pe(T, Y = !0) {
      v.value = Math.max(_.value, Math.min(g.value, T)), Y && He(() => {
        var j;
        return (j = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : j.focus();
      });
    }
    function le() {
      y.value = ci(), u.value.showModal(), pe(Number.isFinite(b.value) ? b.value : y.value);
    }
    function ne(T, Y, j = !1) {
      const Ce = Y === 12 ? o(T + 1) : o(T, Y + 1);
      pe(Math.min(o(T, Y) + m.value.date - 1, Ce - 1), j);
    }
    function D(T, Y = !1) {
      const { year: j, month: Ce } = l(T > 0 ? R.value : C.value - 1);
      ne(j, Ce, Y);
    }
    function k(T) {
      const Y = v.value, j = getComputedStyle(u.value).direction === "rtl", Ce = {
        ArrowLeft: j ? 1 : -1,
        ArrowRight: j ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -di(Y),
        End: 6 - di(Y)
      }[T.key];
      if (Ce !== void 0) pe(Y + Ce);
      else if (["PageUp", "PageDown"].includes(T.key)) {
        const Ee = T.key === "PageUp" ? -1 : 1;
        T.shiftKey ? ne(m.value.year + Ee, m.value.month, !0) : D(Ee, !0);
      } else return;
      T.preventDefault();
    }
    return (T, Y) => (w(), A("div", c0, [
      V("label", { for: h(c) }, ee(e.label), 9, d0),
      V("div", f0, [
        Ct(V("input", {
          ref_key: "input",
          ref: d,
          id: h(c),
          "onUpdate:modelValue": Y[0] || (Y[0] = (j) => p.value = j),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": h(c) + "hint",
          onInput: Y[1] || (Y[1] = (j) => U()),
          onInvalid: Y[2] || (Y[2] = (j) => O(i(p.value))),
          onBlur: te,
          onKeydown: [
            vt(Je(te, ["prevent"]), ["enter"]),
            vt(Je(le, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, p0), [
          [ro, p.value]
        ]),
        V("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > g.value,
          onClick: le
        }, [...Y[10] || (Y[10] = [
          V("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            V("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            V("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, v0)
      ]),
      V("small", {
        id: h(c) + "hint",
        "aria-live": "polite",
        class: tt({ "ck-error": f.value })
      }, ee(f.value || "سال / ماه / روز"), 11, h0),
      V("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: Y[9] || (Y[9] = Je((j) => u.value.close(), ["self"]))
      }, [
        V("div", null, [
          V("div", g0, [
            V("strong", null, ee(e.label), 1),
            V("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: Y[3] || (Y[3] = (j) => u.value.close())
            }, " × ")
          ]),
          V("div", y0, [
            V("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= _.value,
              onClick: Y[4] || (Y[4] = (j) => D(-1))
            }, " ‹ ", 8, b0),
            N(gl, null, {
              default: $(() => [
                V("select", {
                  "aria-label": "ماه",
                  value: m.value.month,
                  onChange: Y[5] || (Y[5] = (j) => ne(m.value.year, +j.target.value))
                }, [
                  (w(!0), A(de, null, Le(a.value, (j, Ce) => (w(), A("option", {
                    key: j,
                    value: Ce + 1,
                    disabled: Ce + 1 < (m.value.year === l(_.value).year ? l(_.value).month : 1) || Ce + 1 > (m.value.year === l(g.value).year ? l(g.value).month : 12)
                  }, ee(j), 9, C0))), 128))
                ], 40, w0)
              ]),
              _: 1
            }),
            N(gl, null, {
              default: $(() => [
                V("select", {
                  "aria-label": "سال",
                  value: m.value.year,
                  onChange: Y[6] || (Y[6] = (j) => ne(+j.target.value, m.value.month))
                }, [
                  (w(!0), A(de, null, Le(I.value, (j) => (w(), A("option", {
                    key: j,
                    value: j
                  }, ee(h(dl)(j)), 9, x0))), 128))
                ], 40, _0)
              ]),
              _: 1
            }),
            V("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: R.value > g.value,
              onClick: Y[7] || (Y[7] = (j) => D(1))
            }, " › ", 8, S0)
          ]),
          V("div", {
            class: "ck-grid",
            onKeydown: k
          }, [
            (w(), A(de, null, Le(["ش", "ی", "د", "س", "چ", "پ", "ج"], (j) => V("small", { key: j }, ee(j), 1)), 64)),
            (w(!0), A(de, null, Le(h(di)(C.value), (j) => (w(), A("span", {
              key: "pad" + j
            }))), 128)),
            (w(!0), A(de, null, Le(R.value - C.value, (j) => (w(), A("button", {
              type: "button",
              key: j,
              "aria-label": h(dl)(j) + " " + a.value[m.value.month - 1] + " " + h(dl)(m.value.year),
              tabindex: C.value + j - 1 === v.value ? 0 : -1,
              disabled: !q(C.value + j - 1),
              "aria-current": C.value + j - 1 === y.value ? "date" : void 0,
              "aria-pressed": C.value + j - 1 === b.value,
              onClick: (Ce) => ce(C.value + j - 1)
            }, ee(h(dl)(j)), 9, k0))), 128))
          ], 32),
          V("div", E0, [
            V("button", {
              type: "button",
              disabled: !q(y.value),
              onClick: Y[8] || (Y[8] = (j) => ce(y.value))
            }, " امروز", 8, O0),
            e.required ? Z("", !0) : (w(), A("button", {
              key: 0,
              type: "button",
              onClick: X
            }, " پاک کردن "))
          ])
        ])
      ], 8, m0)
    ]));
  }
}, A0 = { key: 0 }, P0 = { key: 1 }, $0 = { class: "row" }, T0 = {
  __name: "TableFilters",
  props: /* @__PURE__ */ kt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ kt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = Dt(e, "modelValue"), o = t, r = M({});
    fe(l, (a) => {
      a && (r.value = Object.fromEntries(
        n.columns.map((s) => [
          s.key,
          JSON.parse(
            JSON.stringify(
              n.filters[s.key] ?? (s.options ? [] : ["number", "date"].includes(s.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function i() {
      const a = {};
      for (const [s, c] of Object.entries(r.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (a[s] = c);
      o("apply", a), l.value = !1;
    }
    return (a, s) => (w(), K(cr, {
      modelValue: l.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => l.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: $(() => [
        l.value ? (w(), A("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Je(i, ["prevent"])
        }, [
          (w(!0), A(de, null, Le(e.columns, (c) => (w(), A(de, {
            key: c.key
          }, [
            c.options ? (w(), A("div", A0, [
              N(Sa, {
                "show-label": "",
                modelValue: r.value[c.key],
                "onUpdate:modelValue": (u) => r.value[c.key] = u,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (w(), A("fieldset", P0, [
              V("legend", null, ee(c.label), 1),
              c.type === "date" ? (w(), A(de, { key: 0 }, [
                N(Hs, {
                  label: "از تاریخ",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (u) => r.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Hs, {
                  label: "تا تاریخ",
                  min: r.value[c.key].min,
                  modelValue: r.value[c.key].max,
                  "onUpdate:modelValue": (u) => r.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (w(), A(de, { key: 1 }, [
                N(Nt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (u) => r.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Nt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: r.value[c.key].min,
                  modelValue: r.value[c.key].max,
                  "onUpdate:modelValue": (u) => r.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (w(), K(Nt, {
              key: 2,
              label: c.label,
              modelValue: r.value[c.key],
              "onUpdate:modelValue": (u) => r.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          V("div", $0, [
            N(Ge, { type: "submit" }, {
              default: $(() => [...s[2] || (s[2] = [
                xe("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            N(Ge, {
              variant: "ghost",
              onClick: s[0] || (s[0] = (c) => {
                o("apply", {}), l.value = !1;
              })
            }, {
              default: $(() => [...s[3] || (s[3] = [
                xe("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : Z("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, I0 = ["data-view", "data-density"], R0 = { class: "dt-head" }, F0 = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, q0 = ["title", "aria-label", "aria-pressed", "onClick"], M0 = {
  key: 0,
  class: "dt-tools dt-primary"
}, D0 = { key: 0 }, V0 = ["aria-expanded"], L0 = { class: "lab-layout" }, B0 = { key: 0 }, N0 = { key: 1 }, j0 = { key: 1 }, U0 = ["disabled", "aria-pressed", "onClick"], H0 = ["disabled", "aria-label", "onClick"], K0 = ["disabled", "aria-label", "onClick"], z0 = { key: 3 }, W0 = { class: "layout-actions" }, G0 = {
  key: 3,
  class: "dt-tools"
}, J0 = ["onClick"], Y0 = {
  key: 4,
  class: "dt-tools dt-selection"
}, X0 = {
  key: 5,
  class: "dt-cardtools"
}, Z0 = { key: 0 }, Q0 = ["disabled", "checked", "indeterminate"], ew = ["value"], tw = ["onClick"], nw = {
  key: 6,
  class: "dt-records"
}, lw = ["onClick"], ow = { class: "dt-record-top" }, rw = ["type", "name", "aria-label", "checked", "onChange"], iw = { class: "dt-record-title" }, aw = ["aria-expanded", "onClick"], sw = {
  key: 1,
  class: "dt-description"
}, uw = ["aria-label", "aria-busy"], cw = ["aria-label"], dw = {
  key: 0,
  style: { width: "48px" }
}, fw = {
  key: 1,
  style: { width: "48px" }
}, pw = {
  key: 0,
  scope: "col"
}, vw = ["disabled", "checked", "indeterminate"], hw = {
  key: 1,
  class: "ck-hidden"
}, mw = {
  key: 1,
  scope: "col"
}, gw = ["aria-sort"], yw = ["onClick", "title"], bw = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], ww = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Cw = { key: 0 }, _w = ["onClick"], xw = { key: 0 }, Sw = ["type", "name", "aria-label", "checked", "onChange"], kw = { key: 1 }, Ew = ["aria-label", "aria-expanded", "onClick"], Ow = {
  key: 2,
  class: "dt-actions"
}, Aw = { class: "record-actions" }, Pw = { key: 0 }, $w = ["colspan"], Tw = { class: "dt-message" }, Iw = {
  key: 9,
  class: "dt-message"
}, Rw = {
  key: 10,
  class: "dt-message"
}, Fw = {
  key: 11,
  class: "dt-foot"
}, qw = {
  key: 0,
  class: "page-size"
}, Mw = ["value"], Dw = { "aria-live": "polite" }, Vw = {
  __name: "DataTable",
  props: /* @__PURE__ */ kt({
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
  emits: /* @__PURE__ */ kt(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = Pf(), l = e, o = t;
    function r(H, L) {
      var E;
      !H.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((E = window.getSelection()) != null && E.toString()) && o("open", L);
    }
    const i = Dt(e, "selected"), a = P(() => ({
      ...Wb,
      ...l.features
    })), s = M(!1), c = wr(), u = M(1), d = M(l.sizes[0]), p = M(""), f = M({}), v = M([]), y = M(/* @__PURE__ */ new Set()), _ = M(!1), g = M(!1), b = At({ rows: [], total: 0 }), m = M(!1), C = M(!1), R = M(0), I = P(() => l.loading || m.value), q = P(
      () => l.error || (C.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), U = (H) => H.toLocaleString(l.locale), O = (H) => H[l.rowKey], te = P(
      () => l.columns.filter((H) => H.filterable !== !1)
    ), ce = P((H) => {
      const L = {
        locale: l.locale,
        search: a.value.search ? p.value : "",
        sort: a.value.sort ? v.value : [],
        filters: a.value.filters ? { ...f.value } : {}
      };
      return H && H.search === L.search && H.locale === L.locale && JSON.stringify(H.sort) === JSON.stringify(L.sort) && JSON.stringify(H.filters) === JSON.stringify(L.filters) ? H : L;
    }), X = P(() => [...l.sizes].sort((H, L) => H - L)), pe = P(() => a.value.pagination ? d.value : 0);
    fe(
      [ce, pe],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), fe(
      () => l.sizes,
      (H) => {
        H.includes(d.value) || (d.value = H[0]);
      }
    ), fe(
      () => a.value.selection,
      () => i.value = []
    ), fe(
      () => a.value.multiSort,
      (H) => {
        H || (v.value = v.value.slice(0, 1));
      }
    );
    const le = P(
      () => l.loadPage ? b.value.rows : Yb(l.rows, l.columns, ce.value)
    ), ne = P(
      () => l.loadPage ? b.value.total : le.value.length
    ), D = P(
      () => pe.value ? Math.max(1, Math.ceil(ne.value / pe.value)) : 1
    );
    fe([u], () => y.value.clear()), fe(D, (H) => {
      u.value > H && (u.value = H);
    });
    const k = P(
      () => l.loadPage ? le.value : Xb(le.value, u.value, pe.value)
    );
    fe(k, (H) => o("visible", H), { immediate: !0 }), fe(
      [() => l.loadPage, ce, u, pe, R],
      async ([H, L, E, _e], ct, Rl) => {
        if (m.value = !1, C.value = !1, !H) return;
        const Vn = new AbortController();
        Rl(() => Vn.abort()), m.value = !0;
        try {
          const Ln = await H(
            {
              ...L,
              sort: JSON.parse(JSON.stringify(L.sort)),
              filters: JSON.parse(JSON.stringify(L.filters)),
              page: E,
              size: _e
            },
            Vn.signal
          );
          if (Vn.signal.aborted) return;
          if (!Array.isArray(Ln.rows) || !Number.isSafeInteger(Ln.total) || Ln.total < 0)
            throw Error("Invalid page");
          b.value = Ln, o("loaded", Ln.total);
        } catch (Ln) {
          Vn.signal.aborted || (C.value = !0, o("load-error", Ln));
        } finally {
          Vn.signal.aborted || (m.value = !1);
        }
      },
      { immediate: !0 }
    );
    function T() {
      R.value++, o("retry");
    }
    const Y = P(() => new Set(i.value)), j = P(
      () => k.value.filter((H) => Y.value.has(O(H))).length
    );
    function Ce(H) {
      const L = new Set(i.value);
      for (const E of k.value)
        H ? L.add(O(E)) : L.delete(O(E));
      i.value = [...L];
    }
    function Ee(H, L) {
      const E = O(H);
      i.value = a.value.selection === "single" ? [E] : L ? [...i.value, E] : i.value.filter((_e) => _e !== E);
    }
    function Ze(H) {
      y.value.has(H) ? y.value.delete(H) : y.value.add(H);
    }
    const je = P(
      () => l.storageKey && a.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Pe = M(!0);
    function ze() {
      try {
        return je.value ? JSON.parse(localStorage.getItem(je.value)) : null;
      } catch {
        return Pe.value = !1, null;
      }
    }
    const Se = ze();
    l.sizes.includes(Se == null ? void 0 : Se.size) && (d.value = Se.size);
    const we = M($o(l.columns, Se));
    fe(je, () => {
      Pe.value = !0;
      const H = ze();
      we.value = $o(l.columns, H), d.value = l.sizes.includes(H == null ? void 0 : H.size) ? H.size : l.sizes[0];
    }), fe(
      () => l.columns,
      (H) => we.value = $o(H, we.value)
    );
    const Fe = M(!1);
    fe(
      [we, d, Fe],
      ([H, L, E]) => {
        if (je.value && !E)
          try {
            localStorage.setItem(je.value, JSON.stringify({ ...H, size: L })), Pe.value = !0;
          } catch {
            Pe.value = !1;
          }
      },
      { deep: !0 }
    );
    const ht = P(
      () => ["density", "hide", "reorder", "pin"].some((H) => a.value[H])
    ), Me = P(() => new Map(l.columns.map((H) => [H.key, H]))), x = P(() => a.value.pin ? we.value.pin : null), S = P(() => (a.value.reorder ? we.value.order : [...Me.value.keys()]).filter((L) => !a.value.hide || !we.value.hidden.includes(L)).map((L) => Me.value.get(L)).sort((L, E) => +(E.key === x.value) - +(L.key === x.value))), F = P(() => S.value.map((H) => H.key)), J = P(() => a.value.csv || a.value.sort && a.value.multiSort && !n.sortTools), W = P(
      () => +!!a.value.selection + +!!a.value.details + +!!a.value.actions
    ), z = P(() => {
      const H = a.value.reorder ? we.value.order : [...Me.value.keys()];
      return x.value ? [x.value, ...H.filter((L) => L !== x.value)] : H;
    });
    function se(H, L) {
      const E = [...z.value];
      !E[H + L] || E[H] === x.value || E[H + L] === x.value || (E.splice(H + L, 0, ...E.splice(H, 1)), we.value.order = E);
    }
    function ie(H) {
      H.some((L) => Me.value.has(L)) && (we.value.hidden = we.value.order.filter((L) => !H.includes(L)), we.value.hidden.includes(x.value) && (we.value.pin = null));
    }
    function oe() {
      we.value = $o(l.columns), d.value = l.sizes[0];
    }
    function G(H) {
      return a.value.resize ? we.value.widths[H.key] : H.width || 150;
    }
    function me(H, L) {
      we.value.widths[H.key] = Math.max(100, Math.min(600, L));
    }
    function ue(H) {
      return getComputedStyle(H).direction === "rtl";
    }
    function ge(H, L) {
      const E = H.currentTarget, _e = ue(E) ? -1 : 1, ct = G(L), Rl = H.clientX;
      E.setPointerCapture(H.pointerId), Fe.value = !0, E.onpointermove = (Vn) => me(L, ct + _e * (Vn.clientX - Rl)), E.onlostpointercapture = () => {
        E.onpointermove = null, Fe.value = !1;
      };
    }
    function he(H) {
      return ce.value.sort.find((L) => L.key === H.key);
    }
    function B() {
      v.value = [];
    }
    function Q(H, L) {
      v.value = Zb(
        v.value,
        H.key,
        a.value.multiSort && (L.shiftKey || s.value)
      );
    }
    function re() {
      const H = Qb(
        l.loadPage ? k.value : le.value,
        S.value.filter((E) => E.exportable !== !1)
      ), L = document.createElement("a");
      L.href = URL.createObjectURL(
        new Blob([H], { type: "text/csv;charset=utf-8" })
      ), L.download = l.title + ".csv", L.click(), setTimeout(() => URL.revokeObjectURL(L.href), 1e3);
    }
    const ve = M(), ke = M(!1), Te = M(""), qe = M(!1), We = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, et = P(
      () => l.views.includes(Te.value) ? Te.value : ke.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Ue;
    Xe(() => {
      l.views.length > 1 && (Ue = new ResizeObserver(
        ([H]) => ke.value = H.contentRect.width < 580
      ), Ue.observe(ve.value));
    }), $t(() => Ue == null ? void 0 : Ue.disconnect());
    const it = P(() => l.imageKey && a.value.images !== !1), Lt = M("");
    return (H, L) => (w(), A("section", {
      ref_key: "host",
      ref: ve,
      class: tt(["dt", { "dt-more": qe.value }]),
      "data-view": et.value,
      "data-density": a.value.density ? we.value.density : "normal"
    }, [
      V("div", R0, [
        V("h2", null, ee(e.title), 1),
        e.views.length > 1 ? (w(), A("div", F0, [
          (w(!0), A(de, null, Le(e.views, (E) => (w(), A("button", {
            type: "button",
            key: E,
            title: We[E][0],
            "aria-label": We[E][0],
            "aria-pressed": et.value === E,
            onClick: (_e) => Te.value = E
          }, [
            N(Be, {
              name: We[E][1],
              size: 17
            }, null, 8, ["name"]),
            V("span", null, ee(We[E][0]), 1)
          ], 8, q0))), 128))
        ])) : Z("", !0),
        a.value.sort && a.value.multiSort && et.value === "table" ? ae(H.$slots, "sortTools", {
          key: 1,
          clear: B,
          orders: ce.value.sort
        }) : Z("", !0),
        ae(H.$slots, "toolbar")
      ]),
      a.value.search || a.value.filters || ht.value || a.value.csv || a.value.multiSort && a.value.sort ? (w(), A("div", M0, [
        a.value.search ? (w(), K(l0, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: p.value,
          "onUpdate:modelValue": L[0] || (L[0] = (E) => p.value = E),
          label: "جست‌وجو در " + e.title
        }, {
          default: $(() => [
            N(Be, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : Z("", !0),
        a.value.filters ? (w(), K(Ge, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": g.value,
          onClick: L[1] || (L[1] = (E) => {
            g.value = !g.value, _.value = !1, qe.value = !1;
          })
        }, {
          default: $(() => [
            N(Be, {
              name: "funnel",
              size: 16
            }),
            L[19] || (L[19] = xe("فیلتر ", -1)),
            Object.keys(f.value).length ? (w(), A("span", D0, ee(U(Object.keys(f.value).length)), 1)) : Z("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : Z("", !0),
        J.value ? (w(), A("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": qe.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: L[2] || (L[2] = (E) => {
            qe.value = !qe.value, _.value = !1, g.value = !1;
          })
        }, [
          N(Be, { name: "ellipsis" })
        ], 8, V0)) : Z("", !0),
        a.value.sort && a.value.multiSort && !H.$slots.sortTools ? Ct((w(), K(Ge, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: L[3] || (L[3] = (E) => s.value = !s.value)
        }, {
          default: $(() => [
            N(Be, {
              name: "list-filter",
              size: 16
            }),
            L[20] || (L[20] = xe("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Ft, qe.value]
        ]) : Z("", !0),
        ht.value ? Ct((w(), K(Ge, {
          key: 4,
          class: tt({ "dt-extra": J.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": _.value,
          onClick: L[4] || (L[4] = (E) => {
            _.value = !_.value, g.value = !1;
          })
        }, {
          default: $(() => [
            N(Be, {
              name: "sliders-horizontal",
              size: 16
            }),
            L[21] || (L[21] = xe("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [Ft, qe.value || !J.value]
        ]) : Z("", !0),
        a.value.csv ? Ct((w(), K(Ge, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: I.value || !!q.value || !k.value.length,
          onClick: re
        }, {
          default: $(() => [
            N(Be, {
              name: "download",
              size: 16
            }),
            xe(ee(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Ft, qe.value]
        ]) : Z("", !0)
      ])) : Z("", !0),
      a.value.filters ? (w(), K(T0, {
        key: 1,
        modelValue: g.value,
        "onUpdate:modelValue": L[5] || (L[5] = (E) => g.value = E),
        columns: te.value,
        filters: f.value,
        onApply: L[6] || (L[6] = (E) => f.value = E)
      }, null, 8, ["modelValue", "columns", "filters"])) : Z("", !0),
      _.value ? ae(H.$slots, "displaySettings", {
        key: 2,
        pinned: x.value,
        ordered: z.value,
        shown: F.value,
        choose: ie,
        prefs: we.value,
        features: a.value,
        move: se,
        reset: oe,
        saved: Pe.value,
        close: () => _.value = !1
      }, () => [
        N(cr, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": L[9] || (L[9] = (E) => _.value = !1)
        }, {
          default: $(() => [
            V("div", L0, [
              a.value.density ? (w(), A("label", B0, [
                L[23] || (L[23] = xe("تراکم ردیف‌ها ", -1)),
                N(gl, null, {
                  default: $(() => [
                    Ct(V("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": L[7] || (L[7] = (E) => we.value.density = E)
                    }, [...L[22] || (L[22] = [
                      V("option", { value: "compact" }, "فشرده", -1),
                      V("option", { value: "normal" }, "معمولی", -1),
                      V("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Yl, we.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : Z("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (w(), A("strong", N0, "چیدمان ستون‌ها")) : Z("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (w(), K(Bp, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: $(() => [
                  (w(!0), A(de, null, Le(z.value, (E, _e) => (w(), A("div", {
                    key: E,
                    class: "lab-position"
                  }, [
                    a.value.hide ? (w(), K(xa, {
                      key: 0,
                      "model-value": F.value.includes(E),
                      disabled: F.value.length === 1 && F.value.includes(E),
                      "onUpdate:modelValue": (ct) => ie(ct ? [...F.value, E] : F.value.filter((Rl) => Rl !== E))
                    }, {
                      default: $(() => [
                        xe(ee(Me.value.get(E).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (w(), A("span", j0, ee(Me.value.get(E).label), 1)),
                    a.value.pin ? (w(), A("button", {
                      key: 2,
                      disabled: a.value.hide && we.value.hidden.includes(E),
                      "aria-pressed": we.value.pin === E,
                      onClick: (ct) => we.value.pin = we.value.pin === E ? null : E
                    }, ee(we.value.pin === E ? "آزاد کردن" : "ثابت"), 9, U0)) : Z("", !0),
                    a.value.reorder ? (w(), A(de, { key: 3 }, [
                      V("button", {
                        disabled: !_e || z.value[_e - 1] === x.value,
                        "aria-label": "بالا بردن " + Me.value.get(E).label,
                        onClick: (ct) => se(_e, -1)
                      }, "↑", 8, H0),
                      V("button", {
                        disabled: E === x.value || _e === z.value.length - 1,
                        "aria-label": "پایین بردن " + Me.value.get(E).label,
                        onClick: (ct) => se(_e, 1)
                      }, "↓", 8, K0)
                    ], 64)) : Z("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : Z("", !0),
              Pe.value ? Z("", !0) : (w(), A("p", z0, "ذخیرهٔ محلی در دسترس نیست.")),
              V("div", W0, [
                N(Ge, {
                  variant: "ghost",
                  onClick: oe
                }, {
                  default: $(() => [...L[24] || (L[24] = [
                    xe("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                N(Ge, {
                  onClick: L[8] || (L[8] = (E) => _.value = !1)
                }, {
                  default: $(() => [...L[25] || (L[25] = [
                    xe("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : Z("", !0),
      Object.keys(ce.value.filters).length ? (w(), A("div", G0, [
        (w(!0), A(de, null, Le(Object.keys(ce.value.filters), (E) => {
          var _e;
          return w(), A("button", {
            type: "button",
            class: "pill",
            key: E,
            onClick: (ct) => delete f.value[E]
          }, ee((_e = Me.value.get(E)) == null ? void 0 : _e.label) + " × ", 9, J0);
        }), 128))
      ])) : Z("", !0),
      i.value.length && a.value.selection ? (w(), A("div", Y0, [
        V("strong", null, ee(U(i.value.length)) + " انتخاب", 1),
        a.value.bulk && !I.value && !q.value ? ae(H.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : Z("", !0),
        V("button", {
          type: "button",
          onClick: L[10] || (L[10] = (E) => i.value = [])
        }, "لغو انتخاب")
      ])) : Z("", !0),
      et.value !== "table" ? (w(), A("div", X0, [
        a.value.selection === "multiple" ? (w(), A("label", Z0, [
          V("input", {
            type: "checkbox",
            disabled: I.value || !!q.value || !k.value.length,
            checked: !!k.value.length && j.value === k.value.length,
            indeterminate: j.value > 0 && j.value < k.value.length,
            onChange: L[11] || (L[11] = (E) => Ce(E.target.checked))
          }, null, 40, Q0),
          L[26] || (L[26] = xe(" انتخاب صفحه", -1))
        ])) : Z("", !0),
        a.value.sort ? (w(), K(gl, { key: 1 }, {
          default: $(() => [
            Ct(V("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": L[12] || (L[12] = (E) => Lt.value = E),
              onChange: L[13] || (L[13] = (E) => {
                Lt.value ? Q(Me.value.get(Lt.value), E) : v.value = [], Lt.value = "";
              })
            }, [
              L[27] || (L[27] = V("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (w(!0), A(de, null, Le(S.value.filter((E) => E.sortable !== !1), (E) => (w(), A("option", {
                key: E.key,
                value: E.key
              }, ee(E.label) + " " + ee(he(E) ? he(E).desc ? "↓" : "↑" : ""), 9, ew))), 128))
            ], 544), [
              [Yl, Lt.value]
            ])
          ]),
          _: 1
        })) : Z("", !0),
        (w(!0), A(de, null, Le(ce.value.sort, (E) => (w(), A("button", {
          key: E.key,
          type: "button",
          class: "pill",
          onClick: (_e) => Q(Me.value.get(E.key), _e)
        }, ee(Me.value.get(E.key).label) + " " + ee(E.desc ? "↓" : "↑"), 9, tw))), 128)),
        ce.value.sort.length ? (w(), A("button", {
          key: 2,
          type: "button",
          onClick: L[14] || (L[14] = (E) => v.value = [])
        }, " پاک کردن ترتیب ")) : Z("", !0)
      ])) : Z("", !0),
      et.value !== "table" && !I.value && !q.value && k.value.length ? (w(), A("div", nw, [
        (w(!0), A(de, null, Le(k.value, (E) => (w(), A("article", {
          onClick: (_e) => r(_e, E),
          key: O(E),
          class: tt({ "dt-chosen": Y.value.has(O(E)) })
        }, [
          V("div", ow, [
            a.value.selection ? (w(), A("input", {
              key: 0,
              type: a.value.selection === "single" ? "radio" : "checkbox",
              name: h(c),
              "aria-label": "انتخاب " + O(E),
              checked: Y.value.has(O(E)),
              onChange: (_e) => Ee(E, _e.target.checked)
            }, null, 40, rw)) : Z("", !0),
            it.value ? (w(), K(Ns, {
              key: 1,
              src: E[e.imageKey],
              alt: E[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : Z("", !0),
            V("div", iw, [
              ae(H.$slots, "heading", { row: E }, () => [
                V("bdi", null, ee(E[S.value[0].key]), 1)
              ])
            ]),
            a.value.actions ? ae(H.$slots, "actions", {
              key: 2,
              row: E
            }) : Z("", !0)
          ]),
          V("dl", null, [
            (w(!0), A(de, null, Le(S.value.slice(1), (_e) => (w(), A("div", {
              key: _e.key
            }, [
              V("dt", null, ee(_e.label), 1),
              V("dd", null, [
                ae(H.$slots, "cell-" + _e.key, {
                  row: E,
                  value: E[_e.key]
                }, () => [
                  V("bdi", null, ee(_e.format ? _e.format(E[_e.key]) : E[_e.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          a.value.details ? (w(), A("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(O(E)),
            onClick: (_e) => Ze(O(E))
          }, [
            xe(ee(y.value.has(O(E)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Be, {
              name: "chevron-down",
              size: 15
            })
          ], 8, aw)) : Z("", !0),
          a.value.details && y.value.has(O(E)) ? (w(), A("div", sw, [
            ae(H.$slots, "details", { row: E })
          ])) : Z("", !0)
        ], 10, lw))), 128))
      ])) : Z("", !0),
      et.value === "table" ? (w(), A("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": I.value
      }, [
        V("table", {
          "aria-label": e.title,
          class: tt({ "dt-sticky": a.value.sticky }),
          style: Qt({
            width: S.value.reduce((E, _e) => E + G(_e), W.value * 48 + (a.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          V("colgroup", null, [
            a.value.selection ? (w(), A("col", dw)) : Z("", !0),
            a.value.details ? (w(), A("col", fw)) : Z("", !0),
            (w(!0), A(de, null, Le(S.value, (E) => (w(), A("col", {
              key: E.key,
              style: Qt({ width: G(E) + "px" })
            }, null, 4))), 128)),
            a.value.actions ? (w(), A("col", {
              key: 2,
              style: Qt({ width: e.actionWidth + "px" })
            }, null, 4)) : Z("", !0)
          ]),
          V("thead", null, [
            V("tr", null, [
              a.value.selection ? (w(), A("th", pw, [
                a.value.selection === "multiple" ? (w(), A("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: I.value || !!q.value || !k.value.length,
                  checked: !!k.value.length && j.value === k.value.length,
                  indeterminate: j.value > 0 && j.value < k.value.length,
                  onChange: L[15] || (L[15] = (E) => Ce(E.target.checked))
                }, null, 40, vw)) : (w(), A("span", hw, "انتخاب"))
              ])) : Z("", !0),
              a.value.details ? (w(), A("th", mw, [...L[28] || (L[28] = [
                V("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : Z("", !0),
              (w(!0), A(de, null, Le(S.value, (E) => {
                var _e;
                return w(), A("th", {
                  key: E.key,
                  scope: "col",
                  class: tt({ "dt-pin": x.value === E.key }),
                  "aria-sort": he(E) && ((_e = ce.value.sort[0]) == null ? void 0 : _e.key) === E.key ? he(E).desc ? "descending" : "ascending" : void 0
                }, [
                  a.value.sort && E.sortable !== !1 ? (w(), A("button", {
                    key: 0,
                    type: "button",
                    onClick: (ct) => Q(E, ct),
                    title: a.value.multiSort ? "با Shift چند ستون را مرتب کنید" : E.label
                  }, [
                    ae(H.$slots, "sortLabel", {
                      column: E,
                      order: he(E),
                      rank: ce.value.sort.indexOf(he(E)) + 1,
                      multi: s.value && a.value.multiSort
                    }, () => [
                      xe(ee(E.label) + " ", 1),
                      V("span", null, ee(he(E) ? he(E).desc ? "↓" : "↑" : "") + ee(he(E) && v.value.length > 1 ? U(v.value.indexOf(he(E)) + 1) : ""), 1)
                    ])
                  ], 8, yw)) : (w(), A(de, { key: 1 }, [
                    xe(ee(E.label), 1)
                  ], 64)),
                  a.value.resize && E.resizable !== !1 ? (w(), A("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + E.label,
                    "aria-valuenow": G(E),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Je((ct) => ge(ct, E), ["prevent"]),
                    onKeydown: [
                      vt(Je((ct) => me(E, G(E) + (ue(ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      vt(Je((ct) => me(E, G(E) + (ue(ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, bw)) : Z("", !0)
                ], 10, gw);
              }), 128)),
              a.value.actions ? (w(), A("th", ww, [
                V("span", null, ee(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : Z("", !0)
            ])
          ]),
          !I.value && !q.value ? (w(), A("tbody", Cw, [
            (w(!0), A(de, null, Le(k.value, (E) => (w(), A(de, {
              key: O(E)
            }, [
              V("tr", {
                onClick: (_e) => r(_e, E),
                class: tt({ "dt-chosen": Y.value.has(O(E)) })
              }, [
                a.value.selection ? (w(), A("td", xw, [
                  V("input", {
                    type: a.value.selection === "single" ? "radio" : "checkbox",
                    name: h(c),
                    "aria-label": "انتخاب " + O(E),
                    checked: Y.value.has(O(E)),
                    onChange: (_e) => Ee(E, _e.target.checked)
                  }, null, 40, Sw)
                ])) : Z("", !0),
                a.value.details ? (w(), A("td", kw, [
                  V("button", {
                    type: "button",
                    "aria-label": "جزئیات " + O(E),
                    "aria-expanded": y.value.has(O(E)),
                    onClick: (_e) => Ze(O(E))
                  }, [
                    N(Be, {
                      name: y.value.has(O(E)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Ew)
                ])) : Z("", !0),
                (w(!0), A(de, null, Le(S.value, (_e) => (w(), A("td", {
                  key: _e.key,
                  class: tt({ "dt-pin": x.value === _e.key })
                }, [
                  it.value && _e.key === S.value[0].key ? (w(), K(Ns, {
                    key: 0,
                    src: E[e.imageKey],
                    alt: E[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : Z("", !0),
                  ae(H.$slots, "cell-" + _e.key, {
                    row: E,
                    value: E[_e.key]
                  }, () => [
                    V("bdi", null, ee(_e.format ? _e.format(E[_e.key]) : E[_e.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                a.value.actions ? (w(), A("td", Ow, [
                  V("div", Aw, [
                    ae(H.$slots, "actions", { row: E })
                  ])
                ])) : Z("", !0)
              ], 10, _w),
              a.value.details && y.value.has(O(E)) ? (w(), A("tr", Pw, [
                V("td", {
                  colspan: S.value.length + W.value
                }, [
                  ae(H.$slots, "details", { row: E })
                ], 8, $w)
              ])) : Z("", !0)
            ], 64))), 128))
          ])) : Z("", !0),
          I.value ? ae(H.$slots, "loadingRows", {
            key: 1,
            columns: S.value,
            features: a.value,
            size: d.value
          }) : Z("", !0)
        ], 14, cw)
      ], 8, uw)) : Z("", !0),
      I.value ? ae(H.$slots, "loading", {
        key: 8,
        view: et.value,
        columns: S.value,
        features: a.value,
        photo: it.value,
        size: d.value
      }, () => [
        V("div", Tw, [
          N(h(Li), { skeleton: "" }),
          N(h(Li))
        ])
      ]) : q.value ? (w(), A("div", Iw, [
        ae(H.$slots, "failure", {
          error: q.value,
          retry: T
        }, () => [
          N(h(Vr), { tone: "danger" }, {
            default: $(() => [
              xe(ee(q.value), 1)
            ]),
            _: 1
          }),
          N(Ge, {
            size: "sm",
            onClick: T
          }, {
            default: $(() => [...L[29] || (L[29] = [
              xe("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : k.value.length ? Z("", !0) : (w(), A("div", Rw, [
        N(h(pd), { title: "نتیجه‌ای پیدا نشد" }, {
          default: $(() => [
            p.value || Object.keys(ce.value.filters).length ? (w(), K(Ge, {
              key: 0,
              variant: "soft",
              onClick: L[16] || (L[16] = (E) => {
                f.value = {}, p.value = "";
              })
            }, {
              default: $(() => [
                xe(ee(p.value && !Object.keys(ce.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : Z("", !0)
          ]),
          _: 1
        })
      ])),
      a.value.pagination ? (w(), A("div", Fw, [
        a.value.size ? (w(), A("label", qw, [
          L[30] || (L[30] = xe("ردیف ", -1)),
          N(gl, null, {
            default: $(() => [
              Ct(V("select", {
                "onUpdate:modelValue": L[17] || (L[17] = (E) => d.value = E),
                "aria-label": "تعداد ردیف"
              }, [
                (w(!0), A(de, null, Le(X.value, (E) => (w(), A("option", {
                  key: E,
                  value: E
                }, ee(U(E)), 9, Mw))), 128))
              ], 512), [
                [Yl, d.value]
              ])
            ]),
            _: 1
          })
        ])) : Z("", !0),
        V("span", Dw, ee(U(ne.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + ee(U(Math.min(u.value * d.value, ne.value))) + " از " + ee(U(ne.value)), 1),
        N(h(e0), {
          total: D.value,
          modelValue: u.value,
          "onUpdate:modelValue": L[18] || (L[18] = (E) => u.value = E),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : Z("", !0)
    ], 10, I0));
  }
}, gd = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, o] of t)
    n[l] = o;
  return n;
}, Lw = { class: "member-name" }, Bw = ["src"], Nw = {
  key: 1,
  "aria-hidden": "true"
}, jw = { dir: "ltr" }, Uw = { dir: "ltr" }, Hw = { key: 1 }, Kw = { class: "member-name profile-summary" }, zw = ["src"], Ww = {
  key: 1,
  "aria-hidden": "true"
}, Gw = { class: "profile-identity" }, Jw = { dir: "ltr" }, Yw = { dir: "ltr" }, Xw = { class: "portrait-upload" }, Zw = {
  key: 7,
  role: "alert"
}, Qw = {
  key: 8,
  class: "profile-actions"
}, e1 = { class: "remove-actions" }, Io = "/admin/api/modules/users/members", t1 = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (ne, D) => t ? ne : D;
    class l extends Error {
    }
    async function o(ne) {
      var D;
      if (!ne.ok) {
        if ((D = ne.headers.get("content-type")) != null && D.startsWith("application/problem+json")) {
          const k = await ne.json();
          if (typeof k.detail == "string" && k.detail)
            throw new l(k.detail);
        }
        throw Error();
      }
    }
    const r = {
      pending: { label: n(Rt.pending, "Pending"), tone: "warning" },
      active: { label: n(Rt.active, "Active"), tone: "success" },
      disabled: { label: n(Rt.disabled, "Disabled"), tone: "danger" }
    }, i = M(!0), a = M([]), s = M(!1), c = M(0), u = M(!1), d = M(!1), p = M(""), f = M({});
    fe(u, (ne) => {
      ne || (s.value = !1, f.value.password = "", f.value.confirmation = "", delete f.value.portrait);
    });
    const v = M(""), y = M(le), _ = M([]), g = M("profile"), b = {
      create: [
        n("افزودن کاربر", "Add user"),
        Un.create.icon,
        Un.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        Un.edit.icon,
        Un.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function m(ne) {
      const D = ["profile"];
      return ne.id === "owner" || (ne.status !== "pending" && D.push("password"), _.value.length && (ne.status !== "active" && D.push(ne.status === "pending" ? "approve" : "activate"), ne.status !== "pending" && _.value.some((k) => k.value !== ne.roleId) && D.push("role")), ne.status === "active" && D.push("suspend")), D;
    }
    async function C(ne, D = "details") {
      if (!(d.value || !["create", "details"].includes(D) && !m(ne).includes(D))) {
        if (D === "details")
          try {
            const k = await fetch(Io + "/" + encodeURIComponent(ne.id));
            await o(k), ne = await k.json();
          } catch (k) {
            p.value = k instanceof l ? k.message : n(Rt.profileError, "Could not load profile."), g.value = "details", f.value = {}, u.value = !0;
            return;
          }
        i.value = !0, g.value = D, f.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...ne,
          enabled: ne.status === "active",
          nextRole: D === "activate" && _.value.some((k) => k.value === ne.roleId) ? ne.roleId : null,
          password: "",
          confirmation: ""
        }, p.value = "", u.value = !0;
      }
    }
    const R = P(() => f.value.id === "owner"), I = P(
      () => ["create", "approve", "activate", "role"].includes(g.value)
    ), q = P(
      () => !R.value && (f.value.status === "active" || f.value.status === "disabled" && _.value.some((ne) => ne.value === f.value.roleId))
    ), U = M(!1);
    async function O(ne) {
      if (U.value) throw Error();
      const D = f.value;
      p.value = "", U.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(ne.type))
          throw Error();
        const k = await createImageBitmap(ne);
        try {
          const T = document.createElement("canvas");
          T.width = T.height = 256;
          const Y = T.getContext("2d"), j = Math.min(k.width, k.height);
          Y.drawImage(
            k,
            (k.width - j) / 2,
            (k.height - j) / 2,
            j,
            j,
            0,
            0,
            256,
            256
          ), D.portrait = T.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          k.close();
        }
      } catch {
        throw p.value = n(Rt.decodeError, "Cannot decode image."), Error();
      } finally {
        U.value = !1;
      }
    }
    const te = P(() => f.value.portrait ?? f.value.thumbnail);
    async function ce() {
      const ne = f.value;
      if (!(d.value || U.value)) {
        d.value = !0, p.value = "";
        try {
          if (ne.thumbnail) {
            const D = await fetch(Io + "/" + encodeURIComponent(ne.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                ne.id === "owner" ? { portrait: "" } : { portrait: "", roleId: ne.roleId, status: ne.status }
              )
            });
            await o(D), y.value = (...k) => le(...k);
          }
          ne.thumbnail = "", delete ne.portrait, c.value++;
        } catch (D) {
          p.value = D instanceof l ? D.message : n(Rt.removeError, "Could not remove photo.");
        } finally {
          d.value = !1, s.value = !1;
        }
      }
    }
    async function X() {
      if (d.value || U.value || g.value === "details") return;
      const { id: ne, roleId: D, status: k, nextRole: T, password: Y, confirmation: j, portrait: Ce } = f.value, Ee = g.value === "create", Ze = f.value.name.trim(), je = f.value.firstName.trim(), Pe = f.value.lastName.trim(), ze = f.value.email.trim().toLowerCase(), Se = f.value.phone.trim().replace(/[۰-۹٠-٩]/g, (Me) => String(Me.charCodeAt(0) % 16)), we = (Me, x) => {
        p.value = n(Me, x);
      };
      if (Ee || g.value === "profile") {
        const Me = Ee ? [je, Pe] : [Ze];
        if (Me.some((x) => !/[\p{L}]/u.test(x) || /[\p{Cc}]/u.test(x)) || Ee && new TextEncoder().encode(Me.join(" ")).length > 150)
          return we(Rt.nameError, "Enter a valid name.");
        if ((Ee || Se) && !/^09[0-9]{9}$/.test(Se))
          return we(Rt.phoneError, "Enter 11 digits starting with 09.");
        if (Ee && (!/^[^@\s]+@[^@\s]+$/.test(ze) || ze.length > 254))
          return we(Rt.emailError, "Enter a valid email.");
      }
      if (Ee || g.value === "password") {
        if ([...Y].length < 12 || new TextEncoder().encode(Y).length > 256)
          return we(
            Rt.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (Y !== j)
          return we(Rt.confirmationError, "Passwords must match.");
      }
      if (I.value && !T) return;
      const Fe = g.value === "profile", ht = Ee ? { firstName: je, lastName: Pe, email: ze, phone: Se, password: Y, confirmation: j, nextRole: T } : {
        ...R.value ? {} : { roleId: D, status: k },
        ...Fe ? {
          name: Ze,
          phone: Se,
          portrait: Ce,
          ...q.value && f.value.enabled !== (k === "active") ? { nextStatus: f.value.enabled ? "active" : "disabled" } : {}
        } : I.value ? { nextRole: T } : g.value === "password" ? { password: Y, confirmation: j } : {}
      };
      d.value = !0, p.value = "";
      try {
        const Me = await fetch(
          Ee ? Io : Io + "/" + encodeURIComponent(ne) + (Fe ? "" : "/" + g.value),
          {
            method: Fe ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(ht)
          }
        );
        await o(Me), y.value = (...x) => le(...x), u.value = !1;
      } catch (Me) {
        p.value = Me instanceof l ? Me.message : n(Rt.saveError, "Could not save. Try again.");
      } finally {
        d.value = !1;
      }
    }
    const pe = P(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 142
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 160 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 108 },
      { key: "role", label: n("نقش", "Role"), options: a.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(r).map(([ne, { label: D }]) => ({
          value: ne,
          label: D
        })),
        width: 110
      }
    ]);
    async function le({ page: ne, size: D, search: k, sort: T, filters: Y }, j) {
      const Ce = new URLSearchParams({ page: ne, size: D, search: k });
      for (const { key: je, desc: Pe } of T)
        Ce.append("sort", (Pe ? "-" : "") + je);
      for (const je of ["status", "role"])
        for (const Pe of Y[je] ?? []) Ce.append(je, Pe);
      const Ee = await fetch("/admin/api/modules/users/members?" + Ce, {
        signal: j
      });
      await o(Ee);
      const Ze = await Ee.json();
      return j.aborted || (a.value = Ze.roles, _.value = Ze.assignable || []), Ze;
    }
    return (ne, D) => (w(), A(de, null, [
      N(Vw, {
        error: v.value,
        onLoaded: D[1] || (D[1] = (k) => v.value = ""),
        onLoadError: D[2] || (D[2] = (k) => v.value = k instanceof l ? k.message : ""),
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: pe.value,
        "storage-key": "users-directory",
        features: {
          filters: !0,
          actions: !0,
          hide: !0,
          pin: !0,
          reorder: !0,
          density: !0,
          persist: !0
        },
        "action-width": 164,
        "load-page": y.value,
        onOpen: D[3] || (D[3] = (k) => C(k))
      }, {
        toolbar: $(() => [
          N(Ge, {
            variant: "soft",
            tone: h(Un).create.tone,
            onClick: D[0] || (D[0] = (k) => C({}, "create"))
          }, {
            default: $(() => [
              xe(ee(b.create[0]), 1),
              N(Be, { name: "plus" })
            ]),
            _: 1
          }, 8, ["tone"])
        ]),
        actions: $(({ row: k }) => [
          (w(!0), A(de, null, Le(m(k), (T) => (w(), K(Ge, {
            key: T,
            size: "sm",
            variant: "soft",
            tone: b[T][2],
            "icon-label": k.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : b[T][0],
            title: b[T][0],
            onClick: Je((Y) => C(k, T), ["stop"])
          }, {
            icon: $(() => [
              N(Be, {
                name: b[T][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": $(({ row: k }) => [
          V("span", Lw, [
            k.thumbnail ? (w(), A("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + k.thumbnail
            }, null, 8, Bw)) : (w(), A("span", Nw, ee(Array.from(k.name || k.email)[0]), 1)),
            N(Ge, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": b.details[0] + " " + k.email,
              onClick: Je((T) => C(k, "details"), ["stop"])
            }, {
              default: $(() => [
                V("bdi", null, ee(k.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": $(({ value: k }) => [
          V("bdi", jw, ee(k), 1)
        ]),
        "cell-phone": $(({ value: k }) => [
          V("bdi", Uw, ee(k || "—"), 1)
        ]),
        "cell-role": $(({ row: k }) => [
          k.id === "owner" ? (w(), K(h(Xl), {
            key: 0,
            tone: "info"
          }, {
            default: $(() => [
              xe(ee(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (w(), A("bdi", Hw, ee(k.role || "—"), 1))
        ]),
        "cell-status": $(({ value: k }) => [
          N(h(Xl), {
            tone: r[k].tone
          }, {
            default: $(() => [
              xe(ee(r[k].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["error", "title", "locale", "columns", "load-page"]),
      N(cr, {
        modelValue: u.value,
        "onUpdate:modelValue": D[20] || (D[20] = (k) => u.value = k),
        title: ["profile", "details"].includes(g.value) ? n("نمایه کاربر", "User profile") : b[g.value][0],
        drawer: ""
      }, {
        default: $(() => [
          V("form", {
            class: "owner-profile",
            onSubmit: Je(X, ["prevent"])
          }, [
            g.value === "create" && !_.value.length && i.value ? (w(), K(h(Vr), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: D[4] || (D[4] = (k) => i.value = !1)
            }, {
              default: $(() => [
                N(Be, {
                  name: "info",
                  size: 18
                }),
                V("span", null, ee(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : Z("", !0),
            g.value === "profile" || g.value === "details" ? (w(), A(de, { key: 1 }, [
              V("div", Kw, [
                te.value ? (w(), A("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + te.value,
                  alt: ""
                }, null, 8, zw)) : (w(), A("span", Ww, ee((f.value.name || f.value.email || "—")[0]), 1)),
                V("div", Gw, [
                  V("strong", null, [
                    V("bdi", null, ee(f.value.name || "—"), 1)
                  ]),
                  V("small", null, ee(f.value.role || "—"), 1)
                ]),
                g.value === "profile" ? (w(), K(xa, {
                  key: 2,
                  kind: "switch",
                  modelValue: f.value.enabled,
                  "onUpdate:modelValue": D[5] || (D[5] = (k) => f.value.enabled = k),
                  disabled: d.value || !q.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: $(() => [
                    xe(ee(r[f.value.status === "pending" ? "pending" : f.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : f.value.status ? (w(), K(h(Xl), {
                  key: 3,
                  tone: r[f.value.status].tone
                }, {
                  default: $(() => [
                    xe(ee(r[f.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : Z("", !0)
              ]),
              g.value === "details" ? (w(), A(de, { key: 0 }, [
                V("bdi", Jw, ee(f.value.email || "—"), 1),
                V("bdi", Yw, ee(f.value.phone || "—"), 1)
              ], 64)) : Z("", !0)
            ], 64)) : g.value === "create" ? (w(), A(de, { key: 2 }, [
              N(Nt, {
                modelValue: f.value.firstName,
                "onUpdate:modelValue": D[6] || (D[6] = (k) => f.value.firstName = k),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              N(Nt, {
                modelValue: f.value.lastName,
                "onUpdate:modelValue": D[7] || (D[7] = (k) => f.value.lastName = k),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              N(Nt, {
                modelValue: f.value.email,
                "onUpdate:modelValue": D[8] || (D[8] = (k) => f.value.email = k),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              N(Nt, {
                modelValue: f.value.phone,
                "onUpdate:modelValue": D[9] || (D[9] = (k) => f.value.phone = k),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (w(), A(de, { key: 3 }, [
              V("bdi", null, ee(f.value.name || f.value.email), 1),
              V("small", null, ee(g.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            I.value ? (w(), K(Sa, {
              key: 4,
              modelValue: f.value.nextRole,
              "onUpdate:modelValue": D[10] || (D[10] = (k) => f.value.nextRole = k),
              options: _.value.filter(
                (k) => g.value !== "role" || k.value !== f.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : Z("", !0),
            g.value === "password" || g.value === "create" ? (w(), A(de, { key: 5 }, [
              N(Bs, {
                modelValue: f.value.password,
                "onUpdate:modelValue": D[11] || (D[11] = (k) => f.value.password = k),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              N(Bs, {
                modelValue: f.value.confirmation,
                "onUpdate:modelValue": D[12] || (D[12] = (k) => f.value.confirmation = k),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : Z("", !0),
            g.value === "profile" ? (w(), A(de, { key: 6 }, [
              N(Nt, {
                modelValue: f.value.name,
                "onUpdate:modelValue": D[13] || (D[13] = (k) => f.value.name = k),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              N(Nt, {
                modelValue: f.value.phone,
                "onUpdate:modelValue": D[14] || (D[14] = (k) => f.value.phone = k),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              N(Nt, {
                modelValue: f.value.email,
                "onUpdate:modelValue": D[15] || (D[15] = (k) => f.value.email = k),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              V("div", Xw, [
                (w(), K($b, {
                  key: f.value.id + c.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: O
                })),
                te.value ? (w(), K(Ge, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: h(Un).delete.tone,
                  disabled: d.value || U.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: D[16] || (D[16] = (k) => s.value = !0)
                }, {
                  icon: $(() => [
                    N(Be, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : Z("", !0)
              ])
            ], 64)) : Z("", !0),
            p.value ? (w(), A("p", Zw, ee(p.value), 1)) : Z("", !0),
            g.value !== "details" ? (w(), A("div", Qw, [
              N(Ge, {
                type: "submit",
                disabled: U.value || I.value && !f.value.nextRole,
                tone: g.value === "profile" ? "success" : b[g.value][2],
                variant: g.value === "profile" ? "ghost" : "solid",
                busy: d.value
              }, {
                default: $(() => [
                  xe(ee(g.value === "profile" ? n("ذخیره", "Save") : b[g.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              N(Ge, {
                variant: "ghost",
                tone: g.value === "profile" ? "neutral" : "primary",
                disabled: d.value,
                onClick: D[17] || (D[17] = (k) => u.value = !1)
              }, {
                default: $(() => [
                  xe(ee(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : Z("", !0)
          ], 32),
          N(cr, {
            modelValue: s.value,
            "onUpdate:modelValue": D[19] || (D[19] = (k) => s.value = k),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: $(() => [
              V("div", e1, [
                N(Ge, {
                  variant: "ghost",
                  onClick: D[18] || (D[18] = (k) => s.value = !1)
                }, {
                  default: $(() => [
                    xe(ee(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                N(Ge, {
                  tone: h(Un).delete.tone,
                  busy: d.value,
                  onClick: ce
                }, {
                  default: $(() => [
                    xe(ee(n("تأیید حذف", "Confirm removal")), 1)
                  ]),
                  _: 1
                }, 8, ["tone", "busy"])
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 64));
  }
}, n1 = /* @__PURE__ */ gd(t1, [["__scopeId", "data-v-b48efcbc"]]), l1 = { class: "between" }, o1 = { class: "row" }, r1 = ["href"], i1 = { class: "row" }, a1 = ["aria-label", "aria-pressed"], s1 = { class: "between catalog-top" }, u1 = { key: 0 }, c1 = ["aria-label", "aria-expanded"], d1 = {
  __name: "Frame",
  props: /* @__PURE__ */ kt({
    home: String,
    title: String,
    menu: String,
    brand: { default: "کاروانک" },
    lightLabel: { default: "حالت روشن" },
    darkLabel: { default: "حالت تاریک" },
    expandLabel: { default: "باز کردن فهرست" },
    collapseLabel: { default: "جمع کردن فهرست" }
  }, {
    dark: {},
    darkModifiers: {},
    rail: {},
    railModifiers: {}
  }),
  emits: /* @__PURE__ */ kt(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = Dt(e, "dark"), n = Dt(e, "rail");
    return (l, o) => (w(), A(de, null, [
      V("header", null, [
        V("div", l1, [
          V("div", o1, [
            V("a", {
              class: "brand",
              href: e.home
            }, ee(e.brand), 9, r1),
            o[2] || (o[2] = V("span", { class: "divider" }, null, -1)),
            V("strong", null, ee(e.title), 1),
            ae(l.$slots, "version")
          ]),
          V("div", i1, [
            ae(l.$slots, "actions"),
            V("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: o[0] || (o[0] = (r) => t.value = !t.value)
            }, [
              N(Be, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, a1)
          ])
        ])
      ]),
      V("div", {
        class: tt(["layout", { rail: n.value }])
      }, [
        V("aside", null, [
          V("div", s1, [
            n.value ? Z("", !0) : (w(), A("b", u1, ee(e.menu), 1)),
            V("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: o[1] || (o[1] = (r) => {
                n.value = !n.value, l.$emit("toggle");
              })
            }, [
              N(Be, {
                name: "panel-right",
                size: 18
              })
            ], 8, c1)
          ]),
          ae(l.$slots, "navigation")
        ]),
        V("main", null, [
          ae(l.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, f1 = {
  key: 0,
  role: "alert"
}, p1 = ["disabled"], v1 = ["aria-current", "aria-label", "title"], h1 = { key: 0 }, m1 = { key: 0 }, g1 = ["href", "aria-current", "title", "aria-label"], y1 = { key: 0 }, b1 = { class: "heading" }, w1 = { class: "between page-path" }, C1 = ["title", "src"], _1 = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (C, R) => t ? C : R, l = n("مستندات توسعه", "Developer documentation"), o = n("پیشخوان", "Dashboard"), r = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": n1
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: C }) => ({
        ...C,
        component: r["./modules/" + C.module + "/pages/" + C.page + ".vue"]
      })
    ).filter((C) => C.component), a = [...new Set(i.map((C) => C.group))], s = M(location.hash.slice(1)), c = () => {
      s.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", c), $t(() => window.removeEventListener("hashchange", c));
    const u = P(() => s.value.endsWith("/scalar")), d = P(
      () => i.find((C) => C.page === s.value.replace(/\/scalar$/, ""))
    ), p = P(() => {
      var R;
      const C = (R = d.value) == null ? void 0 : R.moduleTitle;
      return C ? n("ماژول " + C, C + " module") : o;
    }), f = P(() => {
      var C;
      return ((C = d.value) == null ? void 0 : C.title) ?? o;
    }), v = M(localStorage.getItem("admin-theme") === "dark"), y = M(!1), _ = M(!1), g = M(!1);
    en(() => {
      document.body.classList.toggle("dark", v.value), localStorage.setItem("admin-theme", v.value ? "dark" : "light");
    });
    async function b() {
      _.value = !0, g.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      g.value = !0, _.value = !1;
    }
    function m() {
      location.hash = d.value.page + (u.value ? "" : "/scalar");
    }
    return (C, R) => (w(), K(d1, {
      dark: v.value,
      "onUpdate:dark": R[0] || (R[0] = (I) => v.value = I),
      rail: y.value,
      "onUpdate:rail": R[1] || (R[1] = (I) => y.value = I),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: $(() => [
        g.value ? (w(), A("span", f1, ee(n("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Z("", !0),
        V("button", {
          type: "button",
          class: "guide sign-out",
          disabled: _.value,
          onClick: b
        }, [
          N(Be, { name: "log-out" }),
          xe(ee(n("خروج", "Sign out")), 1)
        ], 8, p1)
      ]),
      navigation: $(() => [
        V("nav", {
          class: tt(y.value ? "mini-nav" : "catalog-nav")
        }, [
          V("a", {
            href: "/admin",
            "aria-current": d.value ? void 0 : "page",
            "aria-label": h(o),
            title: h(o)
          }, [
            N(Be, {
              name: "layout-dashboard",
              size: 17
            }),
            y.value ? Z("", !0) : (w(), A("span", h1, ee(h(o)), 1))
          ], 8, v1),
          (w(), A(de, null, Le(a, (I) => (w(), A(de, { key: I }, [
            y.value ? Z("", !0) : (w(), A("h3", m1, ee(I), 1)),
            (w(!0), A(de, null, Le(h(i).filter((q) => q.group === I), (q) => (w(), A("a", {
              key: q.page,
              href: "#" + q.page,
              "aria-current": d.value === q ? "page" : void 0,
              title: q.title,
              "aria-label": q.title
            }, [
              N(Be, {
                name: q.icon,
                size: 17
              }, null, 8, ["name"]),
              y.value ? Z("", !0) : (w(), A("span", y1, ee(q.title), 1))
            ], 8, g1))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: $(() => [
        V("div", b1, [
          V("h1", null, ee(p.value), 1)
        ]),
        V("div", w1, [
          N(h(vd), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ...d.value && u.value ? [{ text: f.value, href: "#" + d.value.page }, { text: h(l) }] : [{ text: f.value }]
            ]
          }, null, 8, ["label", "items"]),
          d.value ? (w(), K(Ge, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: m
          }, {
            default: $(() => [
              xe(ee(u.value ? n("بازگشت", "Back") : h(l)), 1),
              N(Be, {
                name: u.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : Z("", !0)
        ]),
        d.value ? (w(), A(de, { key: 0 }, [
          u.value ? (w(), A("iframe", {
            key: 0,
            title: h(l),
            src: "/admin/docs/" + encodeURIComponent(d.value.module) + "?panel=1&mode=" + (v.value ? "dark" : "light")
          }, null, 8, C1)) : (w(), K(xr(d.value.component), {
            key: d.value.page
          }))
        ], 64)) : Z("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, x1 = /* @__PURE__ */ gd(_1, [["__scopeId", "data-v-c3f37f37"]]);
tv(x1).mount("#lab");
