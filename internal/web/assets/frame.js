var vd = Object.defineProperty;
var _a = (e) => {
  throw TypeError(e);
};
var hd = (e, t, n) => t in e ? vd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Tt = (e, t, n) => hd(e, typeof t != "symbol" ? t + "" : t, n), md = (e, t, n) => t.has(e) || _a("Cannot " + n);
var Il = (e, t, n) => (md(e, t, "read from private field"), n ? n.call(e) : t.get(e)), xa = (e, t, n) => t.has(e) ? _a("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Di(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const qe = {}, cl = [], Xt = () => {
}, Ns = () => !1, ur = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Vi = (e) => e.startsWith("onUpdate:"), lt = Object.assign, Li = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, gd = Object.prototype.hasOwnProperty, Me = (e, t) => gd.call(e, t), ye = Array.isArray, dl = (e) => so(e) === "[object Map]", xl = (e) => so(e) === "[object Set]", Sa = (e) => so(e) === "[object Date]", Ee = (e) => typeof e == "function", Ge = (e) => typeof e == "string", Ut = (e) => typeof e == "symbol", Le = (e) => e !== null && typeof e == "object", js = (e) => (Le(e) || Ee(e)) && Ee(e.then) && Ee(e.catch), Us = Object.prototype.toString, so = (e) => Us.call(e), yd = (e) => so(e).slice(8, -1), Hs = (e) => so(e) === "[object Object]", Bi = (e) => Ge(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Bl = /* @__PURE__ */ Di(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), cr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, bd = /-\w/g, xt = cr(
  (e) => e.replace(bd, (t) => t.slice(1).toUpperCase())
), wd = /\B([A-Z])/g, pn = cr(
  (e) => e.replace(wd, "-$1").toLowerCase()
), dr = cr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Nl = cr(
  (e) => e ? `on${dr(e)}` : ""
), yt = (e, t) => !Object.is(e, t), To = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Ks = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, No = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Cd = (e) => {
  const t = Ge(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ka;
const fr = () => ka || (ka = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Zt(e) {
  if (ye(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], o = Ge(l) ? kd(l) : Zt(l);
      if (o)
        for (const r in o)
          t[r] = o[r];
    }
    return t;
  } else if (Ge(e) || Le(e))
    return e;
}
const _d = /;(?![^(]*\))/g, xd = /:([^]+)/, Sd = /\/\*[^]*?\*\//g;
function kd(e) {
  const t = {};
  return e.replace(Sd, "").split(_d).forEach((n) => {
    if (n) {
      const l = n.split(xd);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function et(e) {
  let t = "";
  if (Ge(e))
    t = e;
  else if (ye(e))
    for (let n = 0; n < e.length; n++) {
      const l = et(e[n]);
      l && (t += l + " ");
    }
  else if (Le(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Zn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Ge(t) && (e.class = et(t)), n && (e.style = Zt(n)), e;
}
const Ed = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Od = /* @__PURE__ */ Di(Ed);
function zs(e) {
  return !!e || e === "";
}
function Ad(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Gn(e[l], t[l]);
  return n;
}
function Gn(e, t) {
  if (e === t) return !0;
  let n = Sa(e), l = Sa(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = Ut(e), l = Ut(t), n || l)
    return e === t;
  if (n = ye(e), l = ye(t), n || l)
    return n && l ? Ad(e, t) : !1;
  if (n = Le(e), l = Le(t), n || l) {
    if (!n || !l)
      return !1;
    const o = Object.keys(e).length, r = Object.keys(t).length;
    if (o !== r)
      return !1;
    for (const i in e) {
      const a = e.hasOwnProperty(i), u = t.hasOwnProperty(i);
      if (a && !u || !a && u || !Gn(e[i], t[i]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Ni(e, t) {
  return e.findIndex((n) => Gn(n, t));
}
const Ws = (e) => !!(e && e.__v_isRef === !0), ee = (e) => Ge(e) ? e : e == null ? "" : ye(e) || Le(e) && (e.toString === Us || !Ee(e.toString)) ? Ws(e) ? ee(e.value) : JSON.stringify(e, Gs, 2) : String(e), Gs = (e, t) => Ws(t) ? Gs(e, t.value) : dl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, o], r) => (n[Vr(l, r) + " =>"] = o, n),
    {}
  )
} : xl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Vr(n))
} : Ut(t) ? Vr(t) : Le(t) && !ye(t) && !Hs(t) ? String(t) : t, Vr = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ut(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let dt;
class Js {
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
function Ys(e) {
  return new Js(e);
}
function Sl() {
  return dt;
}
function uo(e, t = !1) {
  dt && dt.cleanups.push(e);
}
let He;
const Lr = /* @__PURE__ */ new WeakSet();
class Xs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, dt && dt.active && dt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Lr.has(this) && (Lr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Qs(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ea(this), eu(this);
    const t = He, n = jt;
    He = this, jt = !0;
    try {
      return this.fn();
    } finally {
      tu(this), He = t, jt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Hi(t);
      this.deps = this.depsTail = void 0, Ea(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Lr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    si(this) && this.run();
  }
  get dirty() {
    return si(this);
  }
}
let Zs = 0, jl, Ul;
function Qs(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ul, Ul = e;
    return;
  }
  e.next = jl, jl = e;
}
function ji() {
  Zs++;
}
function Ui() {
  if (--Zs > 0)
    return;
  if (Ul) {
    let t = Ul;
    for (Ul = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; jl; ) {
    let t = jl;
    for (jl = void 0; t; ) {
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
function eu(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function tu(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const o = l.prevDep;
    l.version === -1 ? (l === n && (n = o), Hi(l), Pd(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = o;
  }
  e.deps = t, e.depsTail = n;
}
function si(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (nu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function nu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Yl) || (e.globalVersion = Yl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !si(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = He, l = jt;
  He = e, jt = !0;
  try {
    eu(e);
    const o = e.fn(e._value);
    (t.version === 0 || yt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    He = n, jt = l, tu(e), e.flags &= -3;
  }
}
function Hi(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: o } = e;
  if (l && (l.nextSub = o, e.prevSub = void 0), o && (o.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Hi(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Pd(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let jt = !0;
const lu = [];
function sn() {
  lu.push(jt), jt = !1;
}
function un() {
  const e = lu.pop();
  jt = e === void 0 ? !0 : e;
}
function Ea(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = He;
    He = void 0;
    try {
      t();
    } finally {
      He = n;
    }
  }
}
let Yl = 0;
class $d {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class pr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!He || !jt || He === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== He)
      n = this.activeLink = new $d(He, this), He.deps ? (n.prevDep = He.depsTail, He.depsTail.nextDep = n, He.depsTail = n) : He.deps = He.depsTail = n, ou(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = He.depsTail, n.nextDep = void 0, He.depsTail.nextDep = n, He.depsTail = n, He.deps === n && (He.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, Yl++, this.notify(t);
  }
  notify(t) {
    ji();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ui();
    }
  }
}
function ou(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        ou(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const jo = /* @__PURE__ */ new WeakMap(), zn = Symbol(
  ""
), ui = Symbol(
  ""
), Xl = Symbol(
  ""
);
function ft(e, t, n) {
  if (jt && He) {
    let l = jo.get(e);
    l || jo.set(e, l = /* @__PURE__ */ new Map());
    let o = l.get(n);
    o || (l.set(n, o = new pr()), o.map = l, o.key = n), o.track();
  }
}
function ln(e, t, n, l, o, r) {
  const i = jo.get(e);
  if (!i) {
    Yl++;
    return;
  }
  const a = (u) => {
    u && u.trigger();
  };
  if (ji(), t === "clear")
    i.forEach(a);
  else {
    const u = ye(e), c = u && Bi(n);
    if (u && n === "length") {
      const s = Number(l);
      i.forEach((d, p) => {
        (p === "length" || p === Xl || !Ut(p) && p >= s) && a(d);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)), c && a(i.get(Xl)), t) {
        case "add":
          u ? c && a(i.get("length")) : (a(i.get(zn)), dl(e) && a(i.get(ui)));
          break;
        case "delete":
          u || (a(i.get(zn)), dl(e) && a(i.get(ui)));
          break;
        case "set":
          dl(e) && a(i.get(zn));
          break;
      }
  }
  Ui();
}
function Td(e, t) {
  const n = jo.get(e);
  return n && n.get(t);
}
function nl(e) {
  const t = Ie(e);
  return t === e ? t : (ft(t, "iterate", Xl), Ft(e) ? t : t.map(st));
}
function vr(e) {
  return ft(e = Ie(e), "iterate", Xl), e;
}
const Id = {
  __proto__: null,
  [Symbol.iterator]() {
    return Br(this, Symbol.iterator, st);
  },
  concat(...e) {
    return nl(this).concat(
      ...e.map((t) => ye(t) ? nl(t) : t)
    );
  },
  entries() {
    return Br(this, "entries", (e) => (e[1] = st(e[1]), e));
  },
  every(e, t) {
    return tn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return tn(this, "filter", e, t, (n) => n.map(st), arguments);
  },
  find(e, t) {
    return tn(this, "find", e, t, st, arguments);
  },
  findIndex(e, t) {
    return tn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return tn(this, "findLast", e, t, st, arguments);
  },
  findLastIndex(e, t) {
    return tn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return tn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Nr(this, "includes", e);
  },
  indexOf(...e) {
    return Nr(this, "indexOf", e);
  },
  join(e) {
    return nl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Nr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return tn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Rl(this, "pop");
  },
  push(...e) {
    return Rl(this, "push", e);
  },
  reduce(e, ...t) {
    return Oa(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Oa(this, "reduceRight", e, t);
  },
  shift() {
    return Rl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return tn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Rl(this, "splice", e);
  },
  toReversed() {
    return nl(this).toReversed();
  },
  toSorted(e) {
    return nl(this).toSorted(e);
  },
  toSpliced(...e) {
    return nl(this).toSpliced(...e);
  },
  unshift(...e) {
    return Rl(this, "unshift", e);
  },
  values() {
    return Br(this, "values", st);
  }
};
function Br(e, t, n) {
  const l = vr(e), o = l[t]();
  return l !== e && !Ft(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const Rd = Array.prototype;
function tn(e, t, n, l, o, r) {
  const i = vr(e), a = i !== e && !Ft(e), u = i[t];
  if (u !== Rd[t]) {
    const d = u.apply(e, r);
    return a ? st(d) : d;
  }
  let c = n;
  i !== e && (a ? c = function(d, p) {
    return n.call(this, st(d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const s = u.call(i, c, l);
  return a && o ? o(s) : s;
}
function Oa(e, t, n, l) {
  const o = vr(e);
  let r = n;
  return o !== e && (Ft(e) ? n.length > 3 && (r = function(i, a, u) {
    return n.call(this, i, a, u, e);
  }) : r = function(i, a, u) {
    return n.call(this, i, st(a), u, e);
  }), o[t](r, ...l);
}
function Nr(e, t, n) {
  const l = Ie(e);
  ft(l, "iterate", Xl);
  const o = l[t](...n);
  return (o === -1 || o === !1) && Ki(n[0]) ? (n[0] = Ie(n[0]), l[t](...n)) : o;
}
function Rl(e, t, n = []) {
  sn(), ji();
  const l = Ie(e)[t].apply(e, n);
  return Ui(), un(), l;
}
const Fd = /* @__PURE__ */ Di("__proto__,__v_isRef,__isVue"), ru = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ut)
);
function qd(e) {
  Ut(e) || (e = String(e));
  const t = Ie(this);
  return ft(t, "has", e), t.hasOwnProperty(e);
}
class iu {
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
      return l === (o ? r ? fu : du : r ? cu : uu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const i = ye(t);
    if (!o) {
      let u;
      if (i && (u = Id[n]))
        return u;
      if (n === "hasOwnProperty")
        return qd;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      nt(t) ? t : l
    );
    if ((Ut(n) ? ru.has(n) : Fd(n)) || (o || ft(t, "get", n), r))
      return a;
    if (nt(a)) {
      const u = i && Bi(n) ? a : a.value;
      return o && Le(u) ? di(u) : u;
    }
    return Le(a) ? o ? di(a) : kl(a) : a;
  }
}
class au extends iu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, o) {
    let r = t[n];
    if (!this._isShallow) {
      const u = An(r);
      if (!Ft(l) && !An(l) && (r = Ie(r), l = Ie(l)), !ye(t) && nt(r) && !nt(l))
        return u || (r.value = l), !0;
    }
    const i = ye(t) && Bi(n) ? Number(n) < t.length : Me(t, n), a = Reflect.set(
      t,
      n,
      l,
      nt(t) ? t : o
    );
    return t === Ie(o) && (i ? yt(l, r) && ln(t, "set", n, l) : ln(t, "add", n, l)), a;
  }
  deleteProperty(t, n) {
    const l = Me(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && l && ln(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!Ut(n) || !ru.has(n)) && ft(t, "has", n), l;
  }
  ownKeys(t) {
    return ft(
      t,
      "iterate",
      ye(t) ? "length" : zn
    ), Reflect.ownKeys(t);
  }
}
class su extends iu {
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
const Md = /* @__PURE__ */ new au(), Dd = /* @__PURE__ */ new su(), Vd = /* @__PURE__ */ new au(!0), Ld = /* @__PURE__ */ new su(!0), ci = (e) => e, ho = (e) => Reflect.getPrototypeOf(e);
function Bd(e, t, n) {
  return function(...l) {
    const o = this.__v_raw, r = Ie(o), i = dl(r), a = e === "entries" || e === Symbol.iterator && i, u = e === "keys" && i, c = o[e](...l), s = n ? ci : t ? Uo : st;
    return !t && ft(
      r,
      "iterate",
      u ? ui : zn
    ), {
      // iterator protocol
      next() {
        const { value: d, done: p } = c.next();
        return p ? { value: d, done: p } : {
          value: a ? [s(d[0]), s(d[1])] : s(d),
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
function mo(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Nd(e, t) {
  const n = {
    get(o) {
      const r = this.__v_raw, i = Ie(r), a = Ie(o);
      e || (yt(o, a) && ft(i, "get", o), ft(i, "get", a));
      const { has: u } = ho(i), c = t ? ci : e ? Uo : st;
      if (u.call(i, o))
        return c(r.get(o));
      if (u.call(i, a))
        return c(r.get(a));
      r !== i && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && ft(Ie(o), "iterate", zn), o.size;
    },
    has(o) {
      const r = this.__v_raw, i = Ie(r), a = Ie(o);
      return e || (yt(o, a) && ft(i, "has", o), ft(i, "has", a)), o === a ? r.has(o) : r.has(o) || r.has(a);
    },
    forEach(o, r) {
      const i = this, a = i.__v_raw, u = Ie(a), c = t ? ci : e ? Uo : st;
      return !e && ft(u, "iterate", zn), a.forEach((s, d) => o.call(r, c(s), c(d), i));
    }
  };
  return lt(
    n,
    e ? {
      add: mo("add"),
      set: mo("set"),
      delete: mo("delete"),
      clear: mo("clear")
    } : {
      add(o) {
        !t && !Ft(o) && !An(o) && (o = Ie(o));
        const r = Ie(this);
        return ho(r).has.call(r, o) || (r.add(o), ln(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !Ft(r) && !An(r) && (r = Ie(r));
        const i = Ie(this), { has: a, get: u } = ho(i);
        let c = a.call(i, o);
        c || (o = Ie(o), c = a.call(i, o));
        const s = u.call(i, o);
        return i.set(o, r), c ? yt(r, s) && ln(i, "set", o, r) : ln(i, "add", o, r), this;
      },
      delete(o) {
        const r = Ie(this), { has: i, get: a } = ho(r);
        let u = i.call(r, o);
        u || (o = Ie(o), u = i.call(r, o)), a && a.call(r, o);
        const c = r.delete(o);
        return u && ln(r, "delete", o, void 0), c;
      },
      clear() {
        const o = Ie(this), r = o.size !== 0, i = o.clear();
        return r && ln(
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
    n[o] = Bd(o, e, t);
  }), n;
}
function hr(e, t) {
  const n = Nd(e, t);
  return (l, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? l : Reflect.get(
    Me(n, o) && o in l ? n : l,
    o,
    r
  );
}
const jd = {
  get: /* @__PURE__ */ hr(!1, !1)
}, Ud = {
  get: /* @__PURE__ */ hr(!1, !0)
}, Hd = {
  get: /* @__PURE__ */ hr(!0, !1)
}, Kd = {
  get: /* @__PURE__ */ hr(!0, !0)
}, uu = /* @__PURE__ */ new WeakMap(), cu = /* @__PURE__ */ new WeakMap(), du = /* @__PURE__ */ new WeakMap(), fu = /* @__PURE__ */ new WeakMap();
function zd(e) {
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
function Wd(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : zd(yd(e));
}
function kl(e) {
  return An(e) ? e : mr(
    e,
    !1,
    Md,
    jd,
    uu
  );
}
function Gd(e) {
  return mr(
    e,
    !1,
    Vd,
    Ud,
    cu
  );
}
function di(e) {
  return mr(
    e,
    !0,
    Dd,
    Hd,
    du
  );
}
function ll(e) {
  return mr(
    e,
    !0,
    Ld,
    Kd,
    fu
  );
}
function mr(e, t, n, l, o) {
  if (!Le(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Wd(e);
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
function _n(e) {
  return An(e) ? _n(e.__v_raw) : !!(e && e.__v_isReactive);
}
function An(e) {
  return !!(e && e.__v_isReadonly);
}
function Ft(e) {
  return !!(e && e.__v_isShallow);
}
function Ki(e) {
  return e ? !!e.__v_raw : !1;
}
function Ie(e) {
  const t = e && e.__v_raw;
  return t ? Ie(t) : e;
}
function fi(e) {
  return !Me(e, "__v_skip") && Object.isExtensible(e) && Ks(e, "__v_skip", !0), e;
}
const st = (e) => Le(e) ? kl(e) : e, Uo = (e) => Le(e) ? di(e) : e;
function nt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function M(e) {
  return pu(e, !1);
}
function At(e) {
  return pu(e, !0);
}
function pu(e, t) {
  return nt(e) ? e : new Jd(e, t);
}
class Jd {
  constructor(t, n) {
    this.dep = new pr(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ie(t), this._value = n ? t : st(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || Ft(t) || An(t);
    t = l ? t : Ie(t), yt(t, n) && (this._rawValue = t, this._value = l ? t : st(t), this.dep.trigger());
  }
}
function Yd(e) {
  e.dep && e.dep.trigger();
}
function h(e) {
  return nt(e) ? e.value : e;
}
function Xe(e) {
  return Ee(e) ? e() : h(e);
}
const Xd = {
  get: (e, t, n) => t === "__v_raw" ? e : h(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const o = e[t];
    return nt(o) && !nt(n) ? (o.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function vu(e) {
  return _n(e) ? e : new Proxy(e, Xd);
}
class Zd {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new pr(), { get: l, set: o } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = o;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function hu(e) {
  return new Zd(e);
}
function Rn(e) {
  const t = ye(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = mu(e, n);
  return t;
}
class Qd {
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
    return Td(Ie(this._object), this._key);
  }
}
class ef {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function tf(e, t, n) {
  return nt(e) ? e : Ee(e) ? new ef(e) : Le(e) && arguments.length > 1 ? mu(e, t, n) : M(e);
}
function mu(e, t, n) {
  const l = e[t];
  return nt(l) ? l : new Qd(e, t, n);
}
class nf {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new pr(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Yl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    He !== this)
      return Qs(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return nu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function lf(e, t, n = !1) {
  let l, o;
  return Ee(e) ? l = e : (l = e.get, o = e.set), new nf(l, o, n);
}
const go = {}, Ho = /* @__PURE__ */ new WeakMap();
let Un;
function of(e, t = !1, n = Un) {
  if (n) {
    let l = Ho.get(n);
    l || Ho.set(n, l = []), l.push(e);
  }
}
function rf(e, t, n = qe) {
  const { immediate: l, deep: o, once: r, scheduler: i, augmentJob: a, call: u } = n, c = (_) => o ? _ : Ft(_) || o === !1 || o === 0 ? on(_, 1) : on(_);
  let s, d, p, f, v = !1, g = !1;
  if (nt(e) ? (d = () => e.value, v = Ft(e)) : _n(e) ? (d = () => c(e), v = !0) : ye(e) ? (g = !0, v = e.some((_) => _n(_) || Ft(_)), d = () => e.map((_) => {
    if (nt(_))
      return _.value;
    if (_n(_))
      return c(_);
    if (Ee(_))
      return u ? u(_, 2) : _();
  })) : Ee(e) ? t ? d = u ? () => u(e, 2) : e : d = () => {
    if (p) {
      sn();
      try {
        p();
      } finally {
        un();
      }
    }
    const _ = Un;
    Un = s;
    try {
      return u ? u(e, 3, [f]) : e(f);
    } finally {
      Un = _;
    }
  } : d = Xt, t && o) {
    const _ = d, R = o === !0 ? 1 / 0 : o;
    d = () => on(_(), R);
  }
  const C = Sl(), w = () => {
    s.stop(), C && C.active && Li(C.effects, s);
  };
  if (r && t) {
    const _ = t;
    t = (...R) => {
      _(...R), w();
    };
  }
  let y = g ? new Array(e.length).fill(go) : go;
  const m = (_) => {
    if (!(!(s.flags & 1) || !s.dirty && !_))
      if (t) {
        const R = s.run();
        if (o || v || (g ? R.some((T, V) => yt(T, y[V])) : yt(R, y))) {
          p && p();
          const T = Un;
          Un = s;
          try {
            const V = [
              R,
              // pass undefined as the old value when it's changed for the first time
              y === go ? void 0 : g && y[0] === go ? [] : y,
              f
            ];
            y = R, u ? u(t, 3, V) : (
              // @ts-expect-error
              t(...V)
            );
          } finally {
            Un = T;
          }
        }
      } else
        s.run();
  };
  return a && a(m), s = new Xs(d), s.scheduler = i ? () => i(m, !1) : m, f = (_) => of(_, !1, s), p = s.onStop = () => {
    const _ = Ho.get(s);
    if (_) {
      if (u)
        u(_, 4);
      else
        for (const R of _) R();
      Ho.delete(s);
    }
  }, t ? l ? m(!0) : y = s.run() : i ? i(m.bind(null, !0), !0) : s.run(), w.pause = s.pause.bind(s), w.resume = s.resume.bind(s), w.stop = w, w;
}
function on(e, t = 1 / 0, n) {
  if (t <= 0 || !Le(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, nt(e))
    on(e.value, t, n);
  else if (ye(e))
    for (let l = 0; l < e.length; l++)
      on(e[l], t, n);
  else if (xl(e) || dl(e))
    e.forEach((l) => {
      on(l, t, n);
    });
  else if (Hs(e)) {
    for (const l in e)
      on(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && on(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function co(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (o) {
    gr(o, t, n);
  }
}
function Ht(e, t, n, l) {
  if (Ee(e)) {
    const o = co(e, t, n, l);
    return o && js(o) && o.catch((r) => {
      gr(r, t, n);
    }), o;
  }
  if (ye(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(Ht(e[r], t, n, l));
    return o;
  }
}
function gr(e, t, n, l = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: i } = t && t.appContext.config || qe;
  if (t) {
    let a = t.parent;
    const u = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const s = a.ec;
      if (s) {
        for (let d = 0; d < s.length; d++)
          if (s[d](e, u, c) === !1)
            return;
      }
      a = a.parent;
    }
    if (r) {
      sn(), co(r, null, 10, [
        e,
        u,
        c
      ]), un();
      return;
    }
  }
  af(e, n, o, l, i);
}
function af(e, t, n, l = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const bt = [];
let Jt = -1;
const fl = [];
let bn = null, il = 0;
const gu = /* @__PURE__ */ Promise.resolve();
let Ko = null;
function Ue(e) {
  const t = Ko || gu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function sf(e) {
  let t = Jt + 1, n = bt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, o = bt[l], r = Zl(o);
    r < e || r === e && o.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function zi(e) {
  if (!(e.flags & 1)) {
    const t = Zl(e), n = bt[bt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Zl(n) ? bt.push(e) : bt.splice(sf(t), 0, e), e.flags |= 1, yu();
  }
}
function yu() {
  Ko || (Ko = gu.then(wu));
}
function uf(e) {
  ye(e) ? fl.push(...e) : bn && e.id === -1 ? bn.splice(il + 1, 0, e) : e.flags & 1 || (fl.push(e), e.flags |= 1), yu();
}
function Aa(e, t, n = Jt + 1) {
  for (; n < bt.length; n++) {
    const l = bt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      bt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function bu(e) {
  if (fl.length) {
    const t = [...new Set(fl)].sort(
      (n, l) => Zl(n) - Zl(l)
    );
    if (fl.length = 0, bn) {
      bn.push(...t);
      return;
    }
    for (bn = t, il = 0; il < bn.length; il++) {
      const n = bn[il];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    bn = null, il = 0;
  }
}
const Zl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function wu(e) {
  try {
    for (Jt = 0; Jt < bt.length; Jt++) {
      const t = bt[Jt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), co(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Jt < bt.length; Jt++) {
      const t = bt[Jt];
      t && (t.flags &= -2);
    }
    Jt = -1, bt.length = 0, bu(), Ko = null, (bt.length || fl.length) && wu();
  }
}
let ut = null, Cu = null;
function zo(e) {
  const t = ut;
  return ut = e, Cu = e && e.type.__scopeId || null, t;
}
function $(e, t = ut, n) {
  if (!t || e._n)
    return e;
  const l = (...o) => {
    l._d && Jo(-1);
    const r = zo(t);
    let i;
    try {
      i = e(...o);
    } finally {
      zo(r), l._d && Jo(1);
    }
    return i;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function wt(e, t) {
  if (ut === null)
    return e;
  const n = Er(ut), l = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, i, a, u = qe] = t[o];
    r && (Ee(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && on(i), l.push({
      dir: r,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: a,
      modifiers: u
    }));
  }
  return e;
}
function Ln(e, t, n, l) {
  const o = e.dirs, r = t && t.dirs;
  for (let i = 0; i < o.length; i++) {
    const a = o[i];
    r && (a.oldValue = r[i].value);
    let u = a.dir[l];
    u && (sn(), Ht(u, n, 8, [
      e.el,
      a,
      e,
      t
    ]), un());
  }
}
const _u = Symbol("_vte"), cf = (e) => e.__isTeleport, Hl = (e) => e && (e.disabled || e.disabled === ""), Pa = (e) => e && (e.defer || e.defer === ""), $a = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ta = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, pi = (e, t) => {
  const n = e && e.to;
  return Ge(n) ? t ? t(n) : null : n;
}, xu = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, o, r, i, a, u, c) {
    const {
      mc: s,
      pc: d,
      pbc: p,
      o: { insert: f, querySelector: v, createText: g, createComment: C }
    } = c, w = Hl(t.props);
    let { shapeFlag: y, children: m, dynamicChildren: _ } = t;
    if (e == null) {
      const R = t.el = g(""), T = t.anchor = g("");
      f(R, n, l), f(T, n, l);
      const V = (E, ne) => {
        y & 16 && s(
          m,
          E,
          ne,
          o,
          r,
          i,
          a,
          u
        );
      }, z = () => {
        const E = t.target = pi(t.props, v), ne = Su(E, t, g, f);
        E && (i !== "svg" && $a(E) ? i = "svg" : i !== "mathml" && Ta(E) && (i = "mathml"), o && o.isCE && (o.ce._teleportTargets || (o.ce._teleportTargets = /* @__PURE__ */ new Set())).add(E), w || (V(E, ne), Io(t, !1)));
      };
      w && (V(n, T), Io(t, !0)), Pa(t.props) ? (t.el.__isMounted = !1, mt(() => {
        z(), delete t.el.__isMounted;
      }, r)) : z();
    } else {
      if (Pa(t.props) && e.el.__isMounted === !1) {
        mt(() => {
          xu.process(
            e,
            t,
            n,
            l,
            o,
            r,
            i,
            a,
            u,
            c
          );
        }, r);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const R = t.anchor = e.anchor, T = t.target = e.target, V = t.targetAnchor = e.targetAnchor, z = Hl(e.props), E = z ? n : T, ne = z ? R : V;
      if (i === "svg" || $a(T) ? i = "svg" : (i === "mathml" || Ta(T)) && (i = "mathml"), _ ? (p(
        e.dynamicChildren,
        _,
        E,
        o,
        r,
        i,
        a
      ), Xi(e, t, !0)) : u || d(
        e,
        t,
        E,
        ne,
        o,
        r,
        i,
        a,
        !1
      ), w)
        z ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : yo(
          t,
          n,
          R,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const H = t.target = pi(
          t.props,
          v
        );
        H && yo(
          t,
          H,
          null,
          c,
          0
        );
      } else z && yo(
        t,
        T,
        V,
        c,
        1
      );
      Io(t, w);
    }
  },
  remove(e, t, n, { um: l, o: { remove: o } }, r) {
    const {
      shapeFlag: i,
      children: a,
      anchor: u,
      targetStart: c,
      targetAnchor: s,
      target: d,
      props: p
    } = e;
    if (d && (o(c), o(s)), r && o(u), i & 16) {
      const f = r || !Hl(p);
      for (let v = 0; v < a.length; v++) {
        const g = a[v];
        l(
          g,
          t,
          n,
          f,
          !!g.dynamicChildren
        );
      }
    }
  },
  move: yo,
  hydrate: df
};
function yo(e, t, n, { o: { insert: l }, m: o }, r = 2) {
  r === 0 && l(e.targetAnchor, t, n);
  const { el: i, anchor: a, shapeFlag: u, children: c, props: s } = e, d = r === 2;
  if (d && l(i, t, n), (!d || Hl(s)) && u & 16)
    for (let p = 0; p < c.length; p++)
      o(
        c[p],
        t,
        n,
        2
      );
  d && l(a, t, n);
}
function df(e, t, n, l, o, r, {
  o: { nextSibling: i, parentNode: a, querySelector: u, insert: c, createText: s }
}, d) {
  function p(g, C, w, y) {
    C.anchor = d(
      i(g),
      C,
      a(g),
      n,
      l,
      o,
      r
    ), C.targetStart = w, C.targetAnchor = y;
  }
  const f = t.target = pi(
    t.props,
    u
  ), v = Hl(t.props);
  if (f) {
    const g = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (v)
        p(
          e,
          t,
          g,
          g && i(g)
        );
      else {
        t.anchor = i(e);
        let C = g;
        for (; C; ) {
          if (C && C.nodeType === 8) {
            if (C.data === "teleport start anchor")
              t.targetStart = C;
            else if (C.data === "teleport anchor") {
              t.targetAnchor = C, f._lpa = t.targetAnchor && i(t.targetAnchor);
              break;
            }
          }
          C = i(C);
        }
        t.targetAnchor || Su(f, t, s, c), d(
          g && i(g),
          t,
          f,
          n,
          l,
          o,
          r
        );
      }
    Io(t, v);
  } else v && t.shapeFlag & 16 && p(e, t, e, i(e));
  return t.anchor && i(t.anchor);
}
const ff = xu;
function Io(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, o;
    for (t ? (l = e.el, o = e.anchor) : (l = e.targetStart, o = e.targetAnchor); l && l !== o; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function Su(e, t, n, l) {
  const o = t.targetStart = n(""), r = t.targetAnchor = n("");
  return o[_u] = r, e && (l(o, e), l(r, e)), r;
}
const Hn = Symbol("_leaveCb"), bo = Symbol("_enterCb");
function pf() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ye(() => {
    e.isMounted = !0;
  }), Pt(() => {
    e.isUnmounting = !0;
  }), e;
}
const It = [Function, Array], vf = {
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
function hf(e, t) {
  const { leavingVNodes: n } = e;
  let l = n.get(t.type);
  return l || (l = /* @__PURE__ */ Object.create(null), n.set(t.type, l)), l;
}
function vi(e, t, n, l, o) {
  const {
    appear: r,
    mode: i,
    persisted: a = !1,
    onBeforeEnter: u,
    onEnter: c,
    onAfterEnter: s,
    onEnterCancelled: d,
    onBeforeLeave: p,
    onLeave: f,
    onAfterLeave: v,
    onLeaveCancelled: g,
    onBeforeAppear: C,
    onAppear: w,
    onAfterAppear: y,
    onAppearCancelled: m
  } = t, _ = String(e.key), R = hf(n, e), T = (E, ne) => {
    E && Ht(
      E,
      l,
      9,
      ne
    );
  }, V = (E, ne) => {
    const H = ne[1];
    T(E, ne), ye(E) ? E.every((A) => A.length <= 1) && H() : E.length <= 1 && H();
  }, z = {
    mode: i,
    persisted: a,
    beforeEnter(E) {
      let ne = u;
      if (!n.isMounted)
        if (r)
          ne = C || u;
        else
          return;
      E[Hn] && E[Hn](
        !0
        /* cancelled */
      );
      const H = R[_];
      H && al(e, H) && H.el[Hn] && H.el[Hn](), T(ne, [E]);
    },
    enter(E) {
      let ne = c, H = s, A = d;
      if (!n.isMounted)
        if (r)
          ne = w || c, H = y || s, A = m || d;
        else
          return;
      let I = !1;
      const J = E[bo] = (ve) => {
        I || (I = !0, ve ? T(A, [E]) : T(H, [E]), z.delayedLeave && z.delayedLeave(), E[bo] = void 0);
      };
      ne ? V(ne, [E, J]) : J();
    },
    leave(E, ne) {
      const H = String(e.key);
      if (E[bo] && E[bo](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return ne();
      T(p, [E]);
      let A = !1;
      const I = E[Hn] = (J) => {
        A || (A = !0, ne(), J ? T(g, [E]) : T(v, [E]), E[Hn] = void 0, R[H] === e && delete R[H]);
      };
      R[H] = e, f ? V(f, [E, I]) : I();
    },
    clone(E) {
      return vi(
        E,
        t,
        n,
        l
      );
    }
  };
  return z;
}
function Ql(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ql(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ku(e, t = !1, n) {
  let l = [], o = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    const a = n == null ? i.key : String(n) + String(i.key != null ? i.key : r);
    i.type === ce ? (i.patchFlag & 128 && o++, l = l.concat(
      ku(i.children, t, a)
    )) : (t || i.type !== Kt) && l.push(a != null ? $n(i, { key: a }) : i);
  }
  if (o > 1)
    for (let r = 0; r < l.length; r++)
      l[r].patchFlag = -2;
  return l;
}
// @__NO_SIDE_EFFECTS__
function be(e, t) {
  return Ee(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    lt({ name: e.name }, t, { setup: e })
  ) : e;
}
function yr() {
  const e = rt();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Eu(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Wo = /* @__PURE__ */ new WeakMap();
function Kl(e, t, n, l, o = !1) {
  if (ye(e)) {
    e.forEach(
      (v, g) => Kl(
        v,
        t && (ye(t) ? t[g] : t),
        n,
        l,
        o
      )
    );
    return;
  }
  if (pl(l) && !o) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && Kl(e, t, n, l.component.subTree);
    return;
  }
  const r = l.shapeFlag & 4 ? Er(l.component) : l.el, i = o ? null : r, { i: a, r: u } = e, c = t && t.r, s = a.refs === qe ? a.refs = {} : a.refs, d = a.setupState, p = Ie(d), f = d === qe ? Ns : (v) => Me(p, v);
  if (c != null && c !== u) {
    if (Ia(t), Ge(c))
      s[c] = null, f(c) && (d[c] = null);
    else if (nt(c)) {
      c.value = null;
      const v = t;
      v.k && (s[v.k] = null);
    }
  }
  if (Ee(u))
    co(u, a, 12, [i, s]);
  else {
    const v = Ge(u), g = nt(u);
    if (v || g) {
      const C = () => {
        if (e.f) {
          const w = v ? f(u) ? d[u] : s[u] : u.value;
          if (o)
            ye(w) && Li(w, r);
          else if (ye(w))
            w.includes(r) || w.push(r);
          else if (v)
            s[u] = [r], f(u) && (d[u] = s[u]);
          else {
            const y = [r];
            u.value = y, e.k && (s[e.k] = y);
          }
        } else v ? (s[u] = i, f(u) && (d[u] = i)) : g && (u.value = i, e.k && (s[e.k] = i));
      };
      if (i) {
        const w = () => {
          C(), Wo.delete(e);
        };
        w.id = -1, Wo.set(e, w), mt(w, n);
      } else
        Ia(e), C();
    }
  }
}
function Ia(e) {
  const t = Wo.get(e);
  t && (t.flags |= 8, Wo.delete(e));
}
fr().requestIdleCallback;
fr().cancelIdleCallback;
const pl = (e) => !!e.type.__asyncLoader, Ou = (e) => e.type.__isKeepAlive;
function Wi(e, t) {
  Au(e, "a", t);
}
function Gi(e, t) {
  Au(e, "da", t);
}
function Au(e, t, n = pt) {
  const l = e.__wdc || (e.__wdc = () => {
    let o = n;
    for (; o; ) {
      if (o.isDeactivated)
        return;
      o = o.parent;
    }
    return e();
  });
  if (br(t, l, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      Ou(o.parent.vnode) && mf(l, t, n, o), o = o.parent;
  }
}
function mf(e, t, n, l) {
  const o = br(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  $t(() => {
    Li(l[t], o);
  }, n);
}
function br(e, t, n = pt, l = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...i) => {
      sn();
      const a = po(n), u = Ht(t, n, e, i);
      return a(), un(), u;
    });
    return l ? o.unshift(r) : o.push(r), r;
  }
}
const vn = (e) => (t, n = pt) => {
  (!no || e === "sp") && br(e, (...l) => t(...l), n);
}, Pu = vn("bm"), Ye = vn("m"), wr = vn(
  "bu"
), Pn = vn("u"), Pt = vn(
  "bum"
), $t = vn("um"), gf = vn(
  "sp"
), yf = vn("rtg"), bf = vn("rtc");
function wf(e, t = pt) {
  br("ec", e, t);
}
const Cf = "components", $u = Symbol.for("v-ndc");
function Cr(e) {
  return Ge(e) ? _f(Cf, e, !1) || e : e || $u;
}
function _f(e, t, n = !0, l = !1) {
  const o = ut || pt;
  if (o) {
    const r = o.type;
    {
      const a = up(
        r,
        !1
      );
      if (a && (a === t || a === xt(t) || a === dr(xt(t))))
        return r;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ra(o[e] || r[e], t) || // global registration
      Ra(o.appContext[e], t)
    );
    return !i && l ? r : i;
  }
}
function Ra(e, t) {
  return e && (e[t] || e[xt(t)] || e[dr(xt(t))]);
}
function Ve(e, t, n, l) {
  let o;
  const r = n, i = ye(e);
  if (i || Ge(e)) {
    const a = i && _n(e);
    let u = !1, c = !1;
    a && (u = !Ft(e), c = An(e), e = vr(e)), o = new Array(e.length);
    for (let s = 0, d = e.length; s < d; s++)
      o[s] = t(
        u ? c ? Uo(st(e[s])) : st(e[s]) : e[s],
        s,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let a = 0; a < e; a++)
      o[a] = t(a + 1, a, void 0, r);
  } else if (Le(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (a, u) => t(a, u, void 0, r)
      );
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let u = 0, c = a.length; u < c; u++) {
        const s = a[u];
        o[u] = t(e[s], s, u, r);
      }
    }
  else
    o = [];
  return o;
}
function ae(e, t, n = {}, l, o) {
  if (ut.ce || ut.parent && pl(ut.parent) && ut.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), b(), W(
      ce,
      null,
      [N("slot", n, l && l())],
      c ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), b();
  const i = r && Tu(r(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  i && i.key, u = W(
    ce,
    {
      key: (a && !Ut(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!i && l ? "_fb" : "")
    },
    i || (l ? l() : []),
    i && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), r && r._c && (r._d = !0), u;
}
function Tu(e) {
  return e.some((t) => to(t) ? !(t.type === Kt || t.type === ce && !Tu(t.children)) : !0) ? e : null;
}
function xf(e, t) {
  const n = {};
  for (const l in e)
    n[Nl(l)] = e[l];
  return n;
}
const hi = (e) => e ? Zu(e) ? Er(e) : hi(e.parent) : null, zl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ lt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => hi(e.parent),
    $root: (e) => hi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Fu(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      zi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ue.bind(e.proxy)),
    $watch: (e) => zf.bind(e)
  })
), jr = (e, t) => e !== qe && !e.__isScriptSetup && Me(e, t), Sf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: o, props: r, accessCache: i, type: a, appContext: u } = e;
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
        if (jr(l, t))
          return i[t] = 1, l[t];
        if (o !== qe && Me(o, t))
          return i[t] = 2, o[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Me(c, t)
        )
          return i[t] = 3, r[t];
        if (n !== qe && Me(n, t))
          return i[t] = 4, n[t];
        mi && (i[t] = 0);
      }
    }
    const s = zl[t];
    let d, p;
    if (s)
      return t === "$attrs" && ft(e.attrs, "get", ""), s(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== qe && Me(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      p = u.config.globalProperties, Me(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: o, ctx: r } = e;
    return jr(o, t) ? (o[t] = n, !0) : l !== qe && Me(l, t) ? (l[t] = n, !0) : Me(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: o, propsOptions: r, type: i }
  }, a) {
    let u, c;
    return !!(n[a] || e !== qe && a[0] !== "$" && Me(e, a) || jr(t, a) || (u = r[0]) && Me(u, a) || Me(l, a) || Me(zl, a) || Me(o.config.globalProperties, a) || (c = i.__cssModules) && c[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Me(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function kf() {
  return Iu().slots;
}
function _r() {
  return Iu().attrs;
}
function Iu(e) {
  const t = rt();
  return t.setupContext || (t.setupContext = ec(t));
}
function eo(e) {
  return ye(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Ef(e, t) {
  const n = eo(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let o = n[l];
    o ? ye(o) || Ee(o) ? o = n[l] = { type: o, default: t[l] } : o.default = t[l] : o === null && (o = n[l] = { default: t[l] }), o && t[`__skip_${l}`] && (o.skipFactory = !0);
  }
  return n;
}
function St(e, t) {
  return !e || !t ? e || t : ye(e) && ye(t) ? e.concat(t) : lt({}, eo(e), eo(t));
}
let mi = !0;
function Of(e) {
  const t = Fu(e), n = e.proxy, l = e.ctx;
  mi = !1, t.beforeCreate && Fa(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: r,
    methods: i,
    watch: a,
    provide: u,
    inject: c,
    // lifecycle
    created: s,
    beforeMount: d,
    mounted: p,
    beforeUpdate: f,
    updated: v,
    activated: g,
    deactivated: C,
    beforeDestroy: w,
    beforeUnmount: y,
    destroyed: m,
    unmounted: _,
    render: R,
    renderTracked: T,
    renderTriggered: V,
    errorCaptured: z,
    serverPrefetch: E,
    // public API
    expose: ne,
    inheritAttrs: H,
    // assets
    components: A,
    directives: I,
    filters: J
  } = t;
  if (c && Af(c, l, null), i)
    for (const K in i) {
      const F = i[K];
      Ee(F) && (l[K] = F.bind(n));
    }
  if (o) {
    const K = o.call(n, n);
    Le(K) && (e.data = kl(K));
  }
  if (mi = !0, r)
    for (const K in r) {
      const F = r[K], le = Ee(F) ? F.bind(n, n) : Ee(F.get) ? F.get.bind(n, n) : Xt, j = !Ee(F) && Ee(F.set) ? F.set.bind(n) : Xt, _e = P({
        get: le,
        set: j
      });
      Object.defineProperty(l, K, {
        enumerable: !0,
        configurable: !0,
        get: () => _e.value,
        set: (Ae) => _e.value = Ae
      });
    }
  if (a)
    for (const K in a)
      Ru(a[K], l, n, K);
  if (u) {
    const K = Ee(u) ? u.call(n) : u;
    Reflect.ownKeys(K).forEach((F) => {
      xr(F, K[F]);
    });
  }
  s && Fa(s, e, "c");
  function fe(K, F) {
    ye(F) ? F.forEach((le) => K(le.bind(n))) : F && K(F.bind(n));
  }
  if (fe(Pu, d), fe(Ye, p), fe(wr, f), fe(Pn, v), fe(Wi, g), fe(Gi, C), fe(wf, z), fe(bf, T), fe(yf, V), fe(Pt, y), fe($t, _), fe(gf, E), ye(ne))
    if (ne.length) {
      const K = e.exposed || (e.exposed = {});
      ne.forEach((F) => {
        Object.defineProperty(K, F, {
          get: () => n[F],
          set: (le) => n[F] = le,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === Xt && (e.render = R), H != null && (e.inheritAttrs = H), A && (e.components = A), I && (e.directives = I), E && Eu(e);
}
function Af(e, t, n = Xt) {
  ye(e) && (e = gi(e));
  for (const l in e) {
    const o = e[l];
    let r;
    Le(o) ? "default" in o ? r = xn(
      o.from || l,
      o.default,
      !0
    ) : r = xn(o.from || l) : r = xn(o), nt(r) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (i) => r.value = i
    }) : t[l] = r;
  }
}
function Fa(e, t, n) {
  Ht(
    ye(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Ru(e, t, n, l) {
  let o = l.includes(".") ? zu(n, l) : () => n[l];
  if (Ge(e)) {
    const r = t[e];
    Ee(r) && de(o, r);
  } else if (Ee(e))
    de(o, e.bind(n));
  else if (Le(e))
    if (ye(e))
      e.forEach((r) => Ru(r, t, n, l));
    else {
      const r = Ee(e.handler) ? e.handler.bind(n) : t[e.handler];
      Ee(r) && de(o, r, e);
    }
}
function Fu(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: o,
    optionsCache: r,
    config: { optionMergeStrategies: i }
  } = e.appContext, a = r.get(t);
  let u;
  return a ? u = a : !o.length && !n && !l ? u = t : (u = {}, o.length && o.forEach(
    (c) => Go(u, c, i, !0)
  ), Go(u, t, i)), Le(t) && r.set(t, u), u;
}
function Go(e, t, n, l = !1) {
  const { mixins: o, extends: r } = t;
  r && Go(e, r, n, !0), o && o.forEach(
    (i) => Go(e, i, n, !0)
  );
  for (const i in t)
    if (!(l && i === "expose")) {
      const a = Pf[i] || n && n[i];
      e[i] = a ? a(e[i], t[i]) : t[i];
    }
  return e;
}
const Pf = {
  data: qa,
  props: Ma,
  emits: Ma,
  // objects
  methods: Vl,
  computed: Vl,
  // lifecycle
  beforeCreate: ht,
  created: ht,
  beforeMount: ht,
  mounted: ht,
  beforeUpdate: ht,
  updated: ht,
  beforeDestroy: ht,
  beforeUnmount: ht,
  destroyed: ht,
  unmounted: ht,
  activated: ht,
  deactivated: ht,
  errorCaptured: ht,
  serverPrefetch: ht,
  // assets
  components: Vl,
  directives: Vl,
  // watch
  watch: Tf,
  // provide / inject
  provide: qa,
  inject: $f
};
function qa(e, t) {
  return t ? e ? function() {
    return lt(
      Ee(e) ? e.call(this, this) : e,
      Ee(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function $f(e, t) {
  return Vl(gi(e), gi(t));
}
function gi(e) {
  if (ye(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function ht(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Vl(e, t) {
  return e ? lt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ma(e, t) {
  return e ? ye(e) && ye(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : lt(
    /* @__PURE__ */ Object.create(null),
    eo(e),
    eo(t ?? {})
  ) : t;
}
function Tf(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = lt(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = ht(e[l], t[l]);
  return n;
}
function qu() {
  return {
    app: null,
    config: {
      isNativeTag: Ns,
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
let If = 0;
function Rf(e, t) {
  return function(l, o = null) {
    Ee(l) || (l = lt({}, l)), o != null && !Le(o) && (o = null);
    const r = qu(), i = /* @__PURE__ */ new WeakSet(), a = [];
    let u = !1;
    const c = r.app = {
      _uid: If++,
      _component: l,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: fp,
      get config() {
        return r.config;
      },
      set config(s) {
      },
      use(s, ...d) {
        return i.has(s) || (s && Ee(s.install) ? (i.add(s), s.install(c, ...d)) : Ee(s) && (i.add(s), s(c, ...d))), c;
      },
      mixin(s) {
        return r.mixins.includes(s) || r.mixins.push(s), c;
      },
      component(s, d) {
        return d ? (r.components[s] = d, c) : r.components[s];
      },
      directive(s, d) {
        return d ? (r.directives[s] = d, c) : r.directives[s];
      },
      mount(s, d, p) {
        if (!u) {
          const f = c._ceVNode || N(l, o);
          return f.appContext = r, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(f, s, p), u = !0, c._container = s, s.__vue_app__ = c, Er(f.component);
        }
      },
      onUnmount(s) {
        a.push(s);
      },
      unmount() {
        u && (Ht(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(s, d) {
        return r.provides[s] = d, c;
      },
      runWithContext(s) {
        const d = vl;
        vl = c;
        try {
          return s();
        } finally {
          vl = d;
        }
      }
    };
    return c;
  };
}
let vl = null;
function xr(e, t) {
  if (pt) {
    let n = pt.provides;
    const l = pt.parent && pt.parent.provides;
    l === n && (n = pt.provides = Object.create(l)), n[e] = t;
  }
}
function xn(e, t, n = !1) {
  const l = rt();
  if (l || vl) {
    let o = vl ? vl._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && Ee(t) ? t.call(l && l.proxy) : t;
  }
}
const Mu = {}, Du = () => Object.create(Mu), Vu = (e) => Object.getPrototypeOf(e) === Mu;
function Ff(e, t, n, l = !1) {
  const o = {}, r = Du();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Lu(e, t, o, r);
  for (const i in e.propsOptions[0])
    i in o || (o[i] = void 0);
  n ? e.props = l ? o : Gd(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function qf(e, t, n, l) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: i }
  } = e, a = Ie(o), [u] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const s = e.vnode.dynamicProps;
      for (let d = 0; d < s.length; d++) {
        let p = s[d];
        if (Sr(e.emitsOptions, p))
          continue;
        const f = t[p];
        if (u)
          if (Me(r, p))
            f !== r[p] && (r[p] = f, c = !0);
          else {
            const v = xt(p);
            o[v] = yi(
              u,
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
    Lu(e, t, o, r) && (c = !0);
    let s;
    for (const d in a)
      (!t || // for camelCase
      !Me(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((s = pn(d)) === d || !Me(t, s))) && (u ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[s] !== void 0) && (o[d] = yi(
        u,
        a,
        d,
        void 0,
        e,
        !0
      )) : delete o[d]);
    if (r !== a)
      for (const d in r)
        (!t || !Me(t, d)) && (delete r[d], c = !0);
  }
  c && ln(e.attrs, "set", "");
}
function Lu(e, t, n, l) {
  const [o, r] = e.propsOptions;
  let i = !1, a;
  if (t)
    for (let u in t) {
      if (Bl(u))
        continue;
      const c = t[u];
      let s;
      o && Me(o, s = xt(u)) ? !r || !r.includes(s) ? n[s] = c : (a || (a = {}))[s] = c : Sr(e.emitsOptions, u) || (!(u in l) || c !== l[u]) && (l[u] = c, i = !0);
    }
  if (r) {
    const u = Ie(n), c = a || qe;
    for (let s = 0; s < r.length; s++) {
      const d = r[s];
      n[d] = yi(
        o,
        u,
        d,
        c[d],
        e,
        !Me(c, d)
      );
    }
  }
  return i;
}
function yi(e, t, n, l, o, r) {
  const i = e[n];
  if (i != null) {
    const a = Me(i, "default");
    if (a && l === void 0) {
      const u = i.default;
      if (i.type !== Function && !i.skipFactory && Ee(u)) {
        const { propsDefaults: c } = o;
        if (n in c)
          l = c[n];
        else {
          const s = po(o);
          l = c[n] = u.call(
            null,
            t
          ), s();
        }
      } else
        l = u;
      o.ce && o.ce._setProp(n, l);
    }
    i[
      0
      /* shouldCast */
    ] && (r && !a ? l = !1 : i[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === pn(n)) && (l = !0));
  }
  return l;
}
const Mf = /* @__PURE__ */ new WeakMap();
function Bu(e, t, n = !1) {
  const l = n ? Mf : t.propsCache, o = l.get(e);
  if (o)
    return o;
  const r = e.props, i = {}, a = [];
  let u = !1;
  if (!Ee(e)) {
    const s = (d) => {
      u = !0;
      const [p, f] = Bu(d, t, !0);
      lt(i, p), f && a.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  if (!r && !u)
    return Le(e) && l.set(e, cl), cl;
  if (ye(r))
    for (let s = 0; s < r.length; s++) {
      const d = xt(r[s]);
      Da(d) && (i[d] = qe);
    }
  else if (r)
    for (const s in r) {
      const d = xt(s);
      if (Da(d)) {
        const p = r[s], f = i[d] = ye(p) || Ee(p) ? { type: p } : lt({}, p), v = f.type;
        let g = !1, C = !0;
        if (ye(v))
          for (let w = 0; w < v.length; ++w) {
            const y = v[w], m = Ee(y) && y.name;
            if (m === "Boolean") {
              g = !0;
              break;
            } else m === "String" && (C = !1);
          }
        else
          g = Ee(v) && v.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = g, f[
          1
          /* shouldCastTrue */
        ] = C, (g || Me(f, "default")) && a.push(d);
      }
    }
  const c = [i, a];
  return Le(e) && l.set(e, c), c;
}
function Da(e) {
  return e[0] !== "$" && !Bl(e);
}
const Ji = (e) => e === "_" || e === "_ctx" || e === "$stable", Yi = (e) => ye(e) ? e.map(Yt) : [Yt(e)], Df = (e, t, n) => {
  if (t._n)
    return t;
  const l = $((...o) => Yi(t(...o)), n);
  return l._c = !1, l;
}, Nu = (e, t, n) => {
  const l = e._ctx;
  for (const o in e) {
    if (Ji(o)) continue;
    const r = e[o];
    if (Ee(r))
      t[o] = Df(o, r, l);
    else if (r != null) {
      const i = Yi(r);
      t[o] = () => i;
    }
  }
}, ju = (e, t) => {
  const n = Yi(t);
  e.slots.default = () => n;
}, Uu = (e, t, n) => {
  for (const l in t)
    (n || !Ji(l)) && (e[l] = t[l]);
}, Vf = (e, t, n) => {
  const l = e.slots = Du();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Uu(l, t, n), n && Ks(l, "_", o, !0)) : Nu(t, l);
  } else t && ju(e, t);
}, Lf = (e, t, n) => {
  const { vnode: l, slots: o } = e;
  let r = !0, i = qe;
  if (l.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : Uu(o, t, n) : (r = !t.$stable, Nu(t, o)), i = t;
  } else t && (ju(e, t), i = { default: 1 });
  if (r)
    for (const a in o)
      !Ji(a) && i[a] == null && delete o[a];
}, mt = Qf;
function Bf(e) {
  return Nf(e);
}
function Nf(e, t) {
  const n = fr();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: o,
    patchProp: r,
    createElement: i,
    createText: a,
    createComment: u,
    setText: c,
    setElementText: s,
    parentNode: d,
    nextSibling: p,
    setScopeId: f = Xt,
    insertStaticContent: v
  } = e, g = (x, S, q, Z = null, Y = null, G = null, se = void 0, ie = null, oe = !!S.dynamicChildren) => {
    if (x === S)
      return;
    x && !al(x, S) && (Z = Ce(x), Ae(x, Y, G, !0), x = null), S.patchFlag === -2 && (oe = !1, S.dynamicChildren = null);
    const { type: X, ref: me, shapeFlag: ue } = S;
    switch (X) {
      case kr:
        C(x, S, q, Z);
        break;
      case Kt:
        w(x, S, q, Z);
        break;
      case Ro:
        x == null && y(S, q, Z, se);
        break;
      case ce:
        A(
          x,
          S,
          q,
          Z,
          Y,
          G,
          se,
          ie,
          oe
        );
        break;
      default:
        ue & 1 ? R(
          x,
          S,
          q,
          Z,
          Y,
          G,
          se,
          ie,
          oe
        ) : ue & 6 ? I(
          x,
          S,
          q,
          Z,
          Y,
          G,
          se,
          ie,
          oe
        ) : (ue & 64 || ue & 128) && X.process(
          x,
          S,
          q,
          Z,
          Y,
          G,
          se,
          ie,
          oe,
          Ot
        );
    }
    me != null && Y ? Kl(me, x && x.ref, G, S || x, !S) : me == null && x && x.ref != null && Kl(x.ref, null, G, x, !0);
  }, C = (x, S, q, Z) => {
    if (x == null)
      l(
        S.el = a(S.children),
        q,
        Z
      );
    else {
      const Y = S.el = x.el;
      S.children !== x.children && c(Y, S.children);
    }
  }, w = (x, S, q, Z) => {
    x == null ? l(
      S.el = u(S.children || ""),
      q,
      Z
    ) : S.el = x.el;
  }, y = (x, S, q, Z) => {
    [x.el, x.anchor] = v(
      x.children,
      S,
      q,
      Z,
      x.el,
      x.anchor
    );
  }, m = ({ el: x, anchor: S }, q, Z) => {
    let Y;
    for (; x && x !== S; )
      Y = p(x), l(x, q, Z), x = Y;
    l(S, q, Z);
  }, _ = ({ el: x, anchor: S }) => {
    let q;
    for (; x && x !== S; )
      q = p(x), o(x), x = q;
    o(S);
  }, R = (x, S, q, Z, Y, G, se, ie, oe) => {
    S.type === "svg" ? se = "svg" : S.type === "math" && (se = "mathml"), x == null ? T(
      S,
      q,
      Z,
      Y,
      G,
      se,
      ie,
      oe
    ) : E(
      x,
      S,
      Y,
      G,
      se,
      ie,
      oe
    );
  }, T = (x, S, q, Z, Y, G, se, ie) => {
    let oe, X;
    const { props: me, shapeFlag: ue, transition: ge, dirs: he } = x;
    if (oe = x.el = i(
      x.type,
      G,
      me && me.is,
      me
    ), ue & 8 ? s(oe, x.children) : ue & 16 && z(
      x.children,
      oe,
      null,
      Z,
      Y,
      Ur(x, G),
      se,
      ie
    ), he && Ln(x, null, Z, "created"), V(oe, x, x.scopeId, se, Z), me) {
      for (const te in me)
        te !== "value" && !Bl(te) && r(oe, te, null, me[te], G, Z);
      "value" in me && r(oe, "value", null, me.value, G), (X = me.onVnodeBeforeMount) && Wt(X, Z, x);
    }
    he && Ln(x, null, Z, "beforeMount");
    const B = jf(Y, ge);
    B && ge.beforeEnter(oe), l(oe, S, q), ((X = me && me.onVnodeMounted) || B || he) && mt(() => {
      X && Wt(X, Z, x), B && ge.enter(oe), he && Ln(x, null, Z, "mounted");
    }, Y);
  }, V = (x, S, q, Z, Y) => {
    if (q && f(x, q), Z)
      for (let G = 0; G < Z.length; G++)
        f(x, Z[G]);
    if (Y) {
      let G = Y.subTree;
      if (S === G || Ju(G.type) && (G.ssContent === S || G.ssFallback === S)) {
        const se = Y.vnode;
        V(
          x,
          se,
          se.scopeId,
          se.slotScopeIds,
          Y.parent
        );
      }
    }
  }, z = (x, S, q, Z, Y, G, se, ie, oe = 0) => {
    for (let X = oe; X < x.length; X++) {
      const me = x[X] = ie ? wn(x[X]) : Yt(x[X]);
      g(
        null,
        me,
        S,
        q,
        Z,
        Y,
        G,
        se,
        ie
      );
    }
  }, E = (x, S, q, Z, Y, G, se) => {
    const ie = S.el = x.el;
    let { patchFlag: oe, dynamicChildren: X, dirs: me } = S;
    oe |= x.patchFlag & 16;
    const ue = x.props || qe, ge = S.props || qe;
    let he;
    if (q && Bn(q, !1), (he = ge.onVnodeBeforeUpdate) && Wt(he, q, S, x), me && Ln(S, x, q, "beforeUpdate"), q && Bn(q, !0), (ue.innerHTML && ge.innerHTML == null || ue.textContent && ge.textContent == null) && s(ie, ""), X ? ne(
      x.dynamicChildren,
      X,
      ie,
      q,
      Z,
      Ur(S, Y),
      G
    ) : se || F(
      x,
      S,
      ie,
      null,
      q,
      Z,
      Ur(S, Y),
      G,
      !1
    ), oe > 0) {
      if (oe & 16)
        H(ie, ue, ge, q, Y);
      else if (oe & 2 && ue.class !== ge.class && r(ie, "class", null, ge.class, Y), oe & 4 && r(ie, "style", ue.style, ge.style, Y), oe & 8) {
        const B = S.dynamicProps;
        for (let te = 0; te < B.length; te++) {
          const re = B[te], pe = ue[re], ke = ge[re];
          (ke !== pe || re === "value") && r(ie, re, pe, ke, Y, q);
        }
      }
      oe & 1 && x.children !== S.children && s(ie, S.children);
    } else !se && X == null && H(ie, ue, ge, q, Y);
    ((he = ge.onVnodeUpdated) || me) && mt(() => {
      he && Wt(he, q, S, x), me && Ln(S, x, q, "updated");
    }, Z);
  }, ne = (x, S, q, Z, Y, G, se) => {
    for (let ie = 0; ie < S.length; ie++) {
      const oe = x[ie], X = S[ie], me = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oe.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oe.type === ce || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !al(oe, X) || // - In the case of a component, it could contain anything.
        oe.shapeFlag & 198) ? d(oe.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          q
        )
      );
      g(
        oe,
        X,
        me,
        null,
        Z,
        Y,
        G,
        se,
        !0
      );
    }
  }, H = (x, S, q, Z, Y) => {
    if (S !== q) {
      if (S !== qe)
        for (const G in S)
          !Bl(G) && !(G in q) && r(
            x,
            G,
            S[G],
            null,
            Y,
            Z
          );
      for (const G in q) {
        if (Bl(G)) continue;
        const se = q[G], ie = S[G];
        se !== ie && G !== "value" && r(x, G, ie, se, Y, Z);
      }
      "value" in q && r(x, "value", S.value, q.value, Y);
    }
  }, A = (x, S, q, Z, Y, G, se, ie, oe) => {
    const X = S.el = x ? x.el : a(""), me = S.anchor = x ? x.anchor : a("");
    let { patchFlag: ue, dynamicChildren: ge, slotScopeIds: he } = S;
    he && (ie = ie ? ie.concat(he) : he), x == null ? (l(X, q, Z), l(me, q, Z), z(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      S.children || [],
      q,
      me,
      Y,
      G,
      se,
      ie,
      oe
    )) : ue > 0 && ue & 64 && ge && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    x.dynamicChildren ? (ne(
      x.dynamicChildren,
      ge,
      q,
      Y,
      G,
      se,
      ie
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (S.key != null || Y && S === Y.subTree) && Xi(
      x,
      S,
      !0
      /* shallow */
    )) : F(
      x,
      S,
      q,
      me,
      Y,
      G,
      se,
      ie,
      oe
    );
  }, I = (x, S, q, Z, Y, G, se, ie, oe) => {
    S.slotScopeIds = ie, x == null ? S.shapeFlag & 512 ? Y.ctx.activate(
      S,
      q,
      Z,
      se,
      oe
    ) : J(
      S,
      q,
      Z,
      Y,
      G,
      se,
      oe
    ) : ve(x, S, oe);
  }, J = (x, S, q, Z, Y, G, se) => {
    const ie = x.component = rp(
      x,
      Z,
      Y
    );
    if (Ou(x) && (ie.ctx.renderer = Ot), ip(ie, !1, se), ie.asyncDep) {
      if (Y && Y.registerDep(ie, fe, se), !x.el) {
        const oe = ie.subTree = N(Kt);
        w(null, oe, S, q), x.placeholder = oe.el;
      }
    } else
      fe(
        ie,
        x,
        S,
        q,
        Y,
        G,
        se
      );
  }, ve = (x, S, q) => {
    const Z = S.component = x.component;
    if (Xf(x, S, q))
      if (Z.asyncDep && !Z.asyncResolved) {
        K(Z, S, q);
        return;
      } else
        Z.next = S, Z.update();
    else
      S.el = x.el, Z.vnode = S;
  }, fe = (x, S, q, Z, Y, G, se) => {
    const ie = () => {
      if (x.isMounted) {
        let { next: ue, bu: ge, u: he, parent: B, vnode: te } = x;
        {
          const Fe = Hu(x);
          if (Fe) {
            ue && (ue.el = te.el, K(x, ue, se)), Fe.asyncDep.then(() => {
              x.isUnmounted || ie();
            });
            return;
          }
        }
        let re = ue, pe;
        Bn(x, !1), ue ? (ue.el = te.el, K(x, ue, se)) : ue = te, ge && To(ge), (pe = ue.props && ue.props.onVnodeBeforeUpdate) && Wt(pe, B, ue, te), Bn(x, !0);
        const ke = La(x), Te = x.subTree;
        x.subTree = ke, g(
          Te,
          ke,
          // parent may have changed if it's in a teleport
          d(Te.el),
          // anchor may have changed if it's in a fragment
          Ce(Te),
          x,
          Y,
          G
        ), ue.el = ke.el, re === null && Zf(x, ke.el), he && mt(he, Y), (pe = ue.props && ue.props.onVnodeUpdated) && mt(
          () => Wt(pe, B, ue, te),
          Y
        );
      } else {
        let ue;
        const { el: ge, props: he } = S, { bm: B, m: te, parent: re, root: pe, type: ke } = x, Te = pl(S);
        Bn(x, !1), B && To(B), !Te && (ue = he && he.onVnodeBeforeMount) && Wt(ue, re, S), Bn(x, !0);
        {
          pe.ce && // @ts-expect-error _def is private
          pe.ce._def.shadowRoot !== !1 && pe.ce._injectChildStyle(ke);
          const Fe = x.subTree = La(x);
          g(
            null,
            Fe,
            q,
            Z,
            x,
            Y,
            G
          ), S.el = Fe.el;
        }
        if (te && mt(te, Y), !Te && (ue = he && he.onVnodeMounted)) {
          const Fe = S;
          mt(
            () => Wt(ue, re, Fe),
            Y
          );
        }
        (S.shapeFlag & 256 || re && pl(re.vnode) && re.vnode.shapeFlag & 256) && x.a && mt(x.a, Y), x.isMounted = !0, S = q = Z = null;
      }
    };
    x.scope.on();
    const oe = x.effect = new Xs(ie);
    x.scope.off();
    const X = x.update = oe.run.bind(oe), me = x.job = oe.runIfDirty.bind(oe);
    me.i = x, me.id = x.uid, oe.scheduler = () => zi(me), Bn(x, !0), X();
  }, K = (x, S, q) => {
    S.component = x;
    const Z = x.vnode.props;
    x.vnode = S, x.next = null, qf(x, S.props, Z, q), Lf(x, S.children, q), sn(), Aa(x), un();
  }, F = (x, S, q, Z, Y, G, se, ie, oe = !1) => {
    const X = x && x.children, me = x ? x.shapeFlag : 0, ue = S.children, { patchFlag: ge, shapeFlag: he } = S;
    if (ge > 0) {
      if (ge & 128) {
        j(
          X,
          ue,
          q,
          Z,
          Y,
          G,
          se,
          ie,
          oe
        );
        return;
      } else if (ge & 256) {
        le(
          X,
          ue,
          q,
          Z,
          Y,
          G,
          se,
          ie,
          oe
        );
        return;
      }
    }
    he & 8 ? (me & 16 && Je(X, Y, G), ue !== X && s(q, ue)) : me & 16 ? he & 16 ? j(
      X,
      ue,
      q,
      Z,
      Y,
      G,
      se,
      ie,
      oe
    ) : Je(X, Y, G, !0) : (me & 8 && s(q, ""), he & 16 && z(
      ue,
      q,
      Z,
      Y,
      G,
      se,
      ie,
      oe
    ));
  }, le = (x, S, q, Z, Y, G, se, ie, oe) => {
    x = x || cl, S = S || cl;
    const X = x.length, me = S.length, ue = Math.min(X, me);
    let ge;
    for (ge = 0; ge < ue; ge++) {
      const he = S[ge] = oe ? wn(S[ge]) : Yt(S[ge]);
      g(
        x[ge],
        he,
        q,
        null,
        Y,
        G,
        se,
        ie,
        oe
      );
    }
    X > me ? Je(
      x,
      Y,
      G,
      !0,
      !1,
      ue
    ) : z(
      S,
      q,
      Z,
      Y,
      G,
      se,
      ie,
      oe,
      ue
    );
  }, j = (x, S, q, Z, Y, G, se, ie, oe) => {
    let X = 0;
    const me = S.length;
    let ue = x.length - 1, ge = me - 1;
    for (; X <= ue && X <= ge; ) {
      const he = x[X], B = S[X] = oe ? wn(S[X]) : Yt(S[X]);
      if (al(he, B))
        g(
          he,
          B,
          q,
          null,
          Y,
          G,
          se,
          ie,
          oe
        );
      else
        break;
      X++;
    }
    for (; X <= ue && X <= ge; ) {
      const he = x[ue], B = S[ge] = oe ? wn(S[ge]) : Yt(S[ge]);
      if (al(he, B))
        g(
          he,
          B,
          q,
          null,
          Y,
          G,
          se,
          ie,
          oe
        );
      else
        break;
      ue--, ge--;
    }
    if (X > ue) {
      if (X <= ge) {
        const he = ge + 1, B = he < me ? S[he].el : Z;
        for (; X <= ge; )
          g(
            null,
            S[X] = oe ? wn(S[X]) : Yt(S[X]),
            q,
            B,
            Y,
            G,
            se,
            ie,
            oe
          ), X++;
      }
    } else if (X > ge)
      for (; X <= ue; )
        Ae(x[X], Y, G, !0), X++;
    else {
      const he = X, B = X, te = /* @__PURE__ */ new Map();
      for (X = B; X <= ge; X++) {
        const je = S[X] = oe ? wn(S[X]) : Yt(S[X]);
        je.key != null && te.set(je.key, X);
      }
      let re, pe = 0;
      const ke = ge - B + 1;
      let Te = !1, Fe = 0;
      const Ke = new Array(ke);
      for (X = 0; X < ke; X++) Ke[X] = 0;
      for (X = he; X <= ue; X++) {
        const je = x[X];
        if (pe >= ke) {
          Ae(je, Y, G, !0);
          continue;
        }
        let it;
        if (je.key != null)
          it = te.get(je.key);
        else
          for (re = B; re <= ge; re++)
            if (Ke[re - B] === 0 && al(je, S[re])) {
              it = re;
              break;
            }
        it === void 0 ? Ae(je, Y, G, !0) : (Ke[it - B] = X + 1, it >= Fe ? Fe = it : Te = !0, g(
          je,
          S[it],
          q,
          null,
          Y,
          G,
          se,
          ie,
          oe
        ), pe++);
      }
      const Qe = Te ? Uf(Ke) : cl;
      for (re = Qe.length - 1, X = ke - 1; X >= 0; X--) {
        const je = B + X, it = S[je], Vt = S[je + 1], U = je + 1 < me ? (
          // #13559, fallback to el placeholder for unresolved async component
          Vt.el || Vt.placeholder
        ) : Z;
        Ke[X] === 0 ? g(
          null,
          it,
          q,
          U,
          Y,
          G,
          se,
          ie,
          oe
        ) : Te && (re < 0 || X !== Qe[re] ? _e(it, q, U, 2) : re--);
      }
    }
  }, _e = (x, S, q, Z, Y = null) => {
    const { el: G, type: se, transition: ie, children: oe, shapeFlag: X } = x;
    if (X & 6) {
      _e(x.component.subTree, S, q, Z);
      return;
    }
    if (X & 128) {
      x.suspense.move(S, q, Z);
      return;
    }
    if (X & 64) {
      se.move(x, S, q, Ot);
      return;
    }
    if (se === ce) {
      l(G, S, q);
      for (let ue = 0; ue < oe.length; ue++)
        _e(oe[ue], S, q, Z);
      l(x.anchor, S, q);
      return;
    }
    if (se === Ro) {
      m(x, S, q);
      return;
    }
    if (Z !== 2 && X & 1 && ie)
      if (Z === 0)
        ie.beforeEnter(G), l(G, S, q), mt(() => ie.enter(G), Y);
      else {
        const { leave: ue, delayLeave: ge, afterLeave: he } = ie, B = () => {
          x.ctx.isUnmounted ? o(G) : l(G, S, q);
        }, te = () => {
          G._isLeaving && G[Hn](
            !0
            /* cancelled */
          ), ue(G, () => {
            B(), he && he();
          });
        };
        ge ? ge(G, B, te) : te();
      }
    else
      l(G, S, q);
  }, Ae = (x, S, q, Z = !1, Y = !1) => {
    const {
      type: G,
      props: se,
      ref: ie,
      children: oe,
      dynamicChildren: X,
      shapeFlag: me,
      patchFlag: ue,
      dirs: ge,
      cacheIndex: he
    } = x;
    if (ue === -2 && (Y = !1), ie != null && (sn(), Kl(ie, null, q, x, !0), un()), he != null && (S.renderCache[he] = void 0), me & 256) {
      S.ctx.deactivate(x);
      return;
    }
    const B = me & 1 && ge, te = !pl(x);
    let re;
    if (te && (re = se && se.onVnodeBeforeUnmount) && Wt(re, S, x), me & 6)
      Pe(x.component, q, Z);
    else {
      if (me & 128) {
        x.suspense.unmount(q, Z);
        return;
      }
      B && Ln(x, null, S, "beforeUnmount"), me & 64 ? x.type.remove(
        x,
        S,
        q,
        Ot,
        Z
      ) : X && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !X.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (G !== ce || ue > 0 && ue & 64) ? Je(
        X,
        S,
        q,
        !1,
        !0
      ) : (G === ce && ue & 384 || !Y && me & 16) && Je(oe, S, q), Z && Ze(x);
    }
    (te && (re = se && se.onVnodeUnmounted) || B) && mt(() => {
      re && Wt(re, S, x), B && Ln(x, null, S, "unmounted");
    }, q);
  }, Ze = (x) => {
    const { type: S, el: q, anchor: Z, transition: Y } = x;
    if (S === ce) {
      Ne(q, Z);
      return;
    }
    if (S === Ro) {
      _(x);
      return;
    }
    const G = () => {
      o(q), Y && !Y.persisted && Y.afterLeave && Y.afterLeave();
    };
    if (x.shapeFlag & 1 && Y && !Y.persisted) {
      const { leave: se, delayLeave: ie } = Y, oe = () => se(q, G);
      ie ? ie(x.el, G, oe) : oe();
    } else
      G();
  }, Ne = (x, S) => {
    let q;
    for (; x !== S; )
      q = p(x), o(x), x = q;
    o(S);
  }, Pe = (x, S, q) => {
    const { bum: Z, scope: Y, job: G, subTree: se, um: ie, m: oe, a: X } = x;
    Va(oe), Va(X), Z && To(Z), Y.stop(), G && (G.flags |= 8, Ae(se, x, S, q)), ie && mt(ie, S), mt(() => {
      x.isUnmounted = !0;
    }, S);
  }, Je = (x, S, q, Z = !1, Y = !1, G = 0) => {
    for (let se = G; se < x.length; se++)
      Ae(x[se], S, q, Z, Y);
  }, Ce = (x) => {
    if (x.shapeFlag & 6)
      return Ce(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const S = p(x.anchor || x.el), q = S && S[_u];
    return q ? p(q) : S;
  };
  let we = !1;
  const De = (x, S, q) => {
    x == null ? S._vnode && Ae(S._vnode, null, null, !0) : g(
      S._vnode || null,
      x,
      S,
      null,
      null,
      null,
      q
    ), S._vnode = x, we || (we = !0, Aa(), bu(), we = !1);
  }, Ot = {
    p: g,
    um: Ae,
    m: _e,
    r: Ze,
    mt: J,
    mc: z,
    pc: F,
    pbc: ne,
    n: Ce,
    o: e
  };
  return {
    render: De,
    hydrate: void 0,
    createApp: Rf(De)
  };
}
function Ur({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Bn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function jf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Xi(e, t, n = !1) {
  const l = e.children, o = t.children;
  if (ye(l) && ye(o))
    for (let r = 0; r < l.length; r++) {
      const i = l[r];
      let a = o[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = o[r] = wn(o[r]), a.el = i.el), !n && a.patchFlag !== -2 && Xi(i, a)), a.type === kr && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = i.el), a.type === Kt && !a.el && (a.el = i.el);
    }
}
function Uf(e) {
  const t = e.slice(), n = [0];
  let l, o, r, i, a;
  const u = e.length;
  for (l = 0; l < u; l++) {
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
function Hu(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Hu(t);
}
function Va(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Hf = Symbol.for("v-scx"), Kf = () => xn(Hf);
function Qt(e, t) {
  return fo(e, null, t);
}
function Zi(e, t) {
  return fo(
    e,
    null,
    { flush: "post" }
  );
}
function Ku(e, t) {
  return fo(
    e,
    null,
    { flush: "sync" }
  );
}
function de(e, t, n) {
  return fo(e, t, n);
}
function fo(e, t, n = qe) {
  const { immediate: l, deep: o, flush: r, once: i } = n, a = lt({}, n), u = t && l || !t && r !== "post";
  let c;
  if (no) {
    if (r === "sync") {
      const f = Kf();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!u) {
      const f = () => {
      };
      return f.stop = Xt, f.resume = Xt, f.pause = Xt, f;
    }
  }
  const s = pt;
  a.call = (f, v, g) => Ht(f, s, v, g);
  let d = !1;
  r === "post" ? a.scheduler = (f) => {
    mt(f, s && s.suspense);
  } : r !== "sync" && (d = !0, a.scheduler = (f, v) => {
    v ? f() : zi(f);
  }), a.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, s && (f.id = s.uid, f.i = s));
  };
  const p = rf(e, t, a);
  return no && (c ? c.push(p) : u && p()), p;
}
function zf(e, t, n) {
  const l = this.proxy, o = Ge(e) ? e.includes(".") ? zu(l, e) : () => l[e] : e.bind(l, l);
  let r;
  Ee(t) ? r = t : (r = t.handler, n = t);
  const i = po(this), a = fo(o, r.bind(l), n);
  return i(), a;
}
function zu(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let o = 0; o < n.length && l; o++)
      l = l[n[o]];
    return l;
  };
}
function Mt(e, t, n = qe) {
  const l = rt(), o = xt(t), r = pn(t), i = Wu(e, o), a = hu((u, c) => {
    let s, d = qe, p;
    return Ku(() => {
      const f = e[o];
      yt(s, f) && (s = f, c());
    }), {
      get() {
        return u(), n.get ? n.get(s) : s;
      },
      set(f) {
        const v = n.set ? n.set(f) : f;
        if (!yt(v, s) && !(d !== qe && yt(f, d)))
          return;
        const g = l.vnode.props;
        g && // check if parent has passed v-model
        (t in g || o in g || r in g) && (`onUpdate:${t}` in g || `onUpdate:${o}` in g || `onUpdate:${r}` in g) || (s = f, c()), l.emit(`update:${t}`, v), yt(f, v) && yt(f, d) && !yt(v, p) && c(), d = f, p = v;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? i || qe : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Wu = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xt(t)}Modifiers`] || e[`${pn(t)}Modifiers`];
function Wf(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || qe;
  let o = n;
  const r = t.startsWith("update:"), i = r && Wu(l, t.slice(7));
  i && (i.trim && (o = n.map((s) => Ge(s) ? s.trim() : s)), i.number && (o = n.map(No)));
  let a, u = l[a = Nl(t)] || // also try camelCase event handler (#2249)
  l[a = Nl(xt(t))];
  !u && r && (u = l[a = Nl(pn(t))]), u && Ht(
    u,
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
    e.emitted[a] = !0, Ht(
      c,
      e,
      6,
      o
    );
  }
}
const Gf = /* @__PURE__ */ new WeakMap();
function Gu(e, t, n = !1) {
  const l = n ? Gf : t.emitsCache, o = l.get(e);
  if (o !== void 0)
    return o;
  const r = e.emits;
  let i = {}, a = !1;
  if (!Ee(e)) {
    const u = (c) => {
      const s = Gu(c, t, !0);
      s && (a = !0, lt(i, s));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !r && !a ? (Le(e) && l.set(e, null), null) : (ye(r) ? r.forEach((u) => i[u] = null) : lt(i, r), Le(e) && l.set(e, i), i);
}
function Sr(e, t) {
  return !e || !ur(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Me(e, t[0].toLowerCase() + t.slice(1)) || Me(e, pn(t)) || Me(e, t));
}
function La(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: o,
    propsOptions: [r],
    slots: i,
    attrs: a,
    emit: u,
    render: c,
    renderCache: s,
    props: d,
    data: p,
    setupState: f,
    ctx: v,
    inheritAttrs: g
  } = e, C = zo(e);
  let w, y;
  try {
    if (n.shapeFlag & 4) {
      const _ = o || l, R = _;
      w = Yt(
        c.call(
          R,
          _,
          s,
          d,
          f,
          p,
          v
        )
      ), y = a;
    } else {
      const _ = t;
      w = Yt(
        _.length > 1 ? _(
          d,
          { attrs: a, slots: i, emit: u }
        ) : _(
          d,
          null
        )
      ), y = t.props ? a : Jf(a);
    }
  } catch (_) {
    Wl.length = 0, gr(_, e, 1), w = N(Kt);
  }
  let m = w;
  if (y && g !== !1) {
    const _ = Object.keys(y), { shapeFlag: R } = m;
    _.length && R & 7 && (r && _.some(Vi) && (y = Yf(
      y,
      r
    )), m = $n(m, y, !1, !0));
  }
  return n.dirs && (m = $n(m, null, !1, !0), m.dirs = m.dirs ? m.dirs.concat(n.dirs) : n.dirs), n.transition && Ql(m, n.transition), w = m, zo(C), w;
}
const Jf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ur(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Yf = (e, t) => {
  const n = {};
  for (const l in e)
    (!Vi(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Xf(e, t, n) {
  const { props: l, children: o, component: r } = e, { props: i, children: a, patchFlag: u } = t, c = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return l ? Ba(l, i, c) : !!i;
    if (u & 8) {
      const s = t.dynamicProps;
      for (let d = 0; d < s.length; d++) {
        const p = s[d];
        if (i[p] !== l[p] && !Sr(c, p))
          return !0;
      }
    }
  } else
    return (o || a) && (!a || !a.$stable) ? !0 : l === i ? !1 : l ? i ? Ba(l, i, c) : !0 : !!i;
  return !1;
}
function Ba(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < l.length; o++) {
    const r = l[o];
    if (t[r] !== e[r] && !Sr(n, r))
      return !0;
  }
  return !1;
}
function Zf({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ju = (e) => e.__isSuspense;
function Qf(e, t) {
  t && t.pendingBranch ? ye(e) ? t.effects.push(...e) : t.effects.push(e) : uf(e);
}
const ce = Symbol.for("v-fgt"), kr = Symbol.for("v-txt"), Kt = Symbol.for("v-cmt"), Ro = Symbol.for("v-stc"), Wl = [];
let Ct = null;
function b(e = !1) {
  Wl.push(Ct = e ? null : []);
}
function ep() {
  Wl.pop(), Ct = Wl[Wl.length - 1] || null;
}
let ml = 1;
function Jo(e, t = !1) {
  ml += e, e < 0 && Ct && t && (Ct.hasOnce = !0);
}
function Yu(e) {
  return e.dynamicChildren = ml > 0 ? Ct || cl : null, ep(), ml > 0 && Ct && Ct.push(e), e;
}
function O(e, t, n, l, o, r) {
  return Yu(
    D(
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
function W(e, t, n, l, o) {
  return Yu(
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
function to(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function al(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Xu = ({ key: e }) => e ?? null, Fo = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ge(e) || nt(e) || Ee(e) ? { i: ut, r: e, k: t, f: !!n } : e : null);
function D(e, t = null, n = null, l = 0, o = null, r = e === ce ? 0 : 1, i = !1, a = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xu(t),
    ref: t && Fo(t),
    scopeId: Cu,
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
  return a ? (Qi(u, n), r & 128 && e.normalize(u)) : n && (u.shapeFlag |= Ge(n) ? 8 : 16), ml > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  Ct && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && Ct.push(u), u;
}
const N = tp;
function tp(e, t = null, n = null, l = 0, o = null, r = !1) {
  if ((!e || e === $u) && (e = Kt), to(e)) {
    const a = $n(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Qi(a, n), ml > 0 && !r && Ct && (a.shapeFlag & 6 ? Ct[Ct.indexOf(e)] = a : Ct.push(a)), a.patchFlag = -2, a;
  }
  if (cp(e) && (e = e.__vccOpts), t) {
    t = Fn(t);
    let { class: a, style: u } = t;
    a && !Ge(a) && (t.class = et(a)), Le(u) && (Ki(u) && !ye(u) && (u = lt({}, u)), t.style = Zt(u));
  }
  const i = Ge(e) ? 1 : Ju(e) ? 128 : cf(e) ? 64 : Le(e) ? 4 : Ee(e) ? 2 : 0;
  return D(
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
function Fn(e) {
  return e ? Ki(e) || Vu(e) ? lt({}, e) : e : null;
}
function $n(e, t, n = !1, l = !1) {
  const { props: o, ref: r, patchFlag: i, children: a, transition: u } = e, c = t ? Oe(o || {}, t) : o, s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Xu(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? ye(r) ? r.concat(Fo(t)) : [r, Fo(t)] : Fo(t)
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
    patchFlag: t && e.type !== ce ? i === -1 ? 16 : i | 16 : i,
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
    ssContent: e.ssContent && $n(e.ssContent),
    ssFallback: e.ssFallback && $n(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && l && Ql(
    s,
    u.clone(s)
  ), s;
}
function xe(e = " ", t = 0) {
  return N(kr, null, e, t);
}
function np(e, t) {
  const n = N(Ro, null, e);
  return n.staticCount = t, n;
}
function Q(e = "", t = !1) {
  return t ? (b(), W(Kt, null, e)) : N(Kt, null, e);
}
function Yt(e) {
  return e == null || typeof e == "boolean" ? N(Kt) : ye(e) ? N(
    ce,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : to(e) ? wn(e) : N(kr, null, String(e));
}
function wn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : $n(e);
}
function Qi(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (ye(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), Qi(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Vu(t) ? t._ctx = ut : o === 3 && ut && (ut.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ee(t) ? (t = { default: t, _ctx: ut }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [xe(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Oe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const o in l)
      if (o === "class")
        t.class !== l.class && (t.class = et([t.class, l.class]));
      else if (o === "style")
        t.style = Zt([t.style, l.style]);
      else if (ur(o)) {
        const r = t[o], i = l[o];
        i && r !== i && !(ye(r) && r.includes(i)) && (t[o] = r ? [].concat(r, i) : i);
      } else o !== "" && (t[o] = l[o]);
  }
  return t;
}
function Wt(e, t, n, l = null) {
  Ht(e, t, 7, [
    n,
    l
  ]);
}
const lp = qu();
let op = 0;
function rp(e, t, n) {
  const l = e.type, o = (t ? t.appContext : e.appContext) || lp, r = {
    uid: op++,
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
    scope: new Js(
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
    propsOptions: Bu(l, o),
    emitsOptions: Gu(l, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: qe,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: qe,
    data: qe,
    props: qe,
    attrs: qe,
    slots: qe,
    refs: qe,
    setupState: qe,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Wf.bind(null, r), e.ce && e.ce(r), r;
}
let pt = null;
const rt = () => pt || ut;
let Yo, bi;
{
  const e = fr(), t = (n, l) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(l), (r) => {
      o.length > 1 ? o.forEach((i) => i(r)) : o[0](r);
    };
  };
  Yo = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => pt = n
  ), bi = t(
    "__VUE_SSR_SETTERS__",
    (n) => no = n
  );
}
const po = (e) => {
  const t = pt;
  return Yo(e), e.scope.on(), () => {
    e.scope.off(), Yo(t);
  };
}, Na = () => {
  pt && pt.scope.off(), Yo(null);
};
function Zu(e) {
  return e.vnode.shapeFlag & 4;
}
let no = !1;
function ip(e, t = !1, n = !1) {
  t && bi(t);
  const { props: l, children: o } = e.vnode, r = Zu(e);
  Ff(e, l, r, t), Vf(e, o, n || t);
  const i = r ? ap(e, t) : void 0;
  return t && bi(!1), i;
}
function ap(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Sf);
  const { setup: l } = n;
  if (l) {
    sn();
    const o = e.setupContext = l.length > 1 ? ec(e) : null, r = po(e), i = co(
      l,
      e,
      0,
      [
        e.props,
        o
      ]
    ), a = js(i);
    if (un(), r(), (a || e.sp) && !pl(e) && Eu(e), a) {
      if (i.then(Na, Na), t)
        return i.then((u) => {
          ja(e, u);
        }).catch((u) => {
          gr(u, e, 0);
        });
      e.asyncDep = i;
    } else
      ja(e, i);
  } else
    Qu(e);
}
function ja(e, t, n) {
  Ee(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Le(t) && (e.setupState = vu(t)), Qu(e);
}
function Qu(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || Xt);
  {
    const o = po(e);
    sn();
    try {
      Of(e);
    } finally {
      un(), o();
    }
  }
}
const sp = {
  get(e, t) {
    return ft(e, "get", ""), e[t];
  }
};
function ec(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, sp),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Er(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(vu(fi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in zl)
        return zl[n](e);
    },
    has(t, n) {
      return n in t || n in zl;
    }
  })) : e.proxy;
}
function up(e, t = !0) {
  return Ee(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function cp(e) {
  return Ee(e) && "__vccOpts" in e;
}
const P = (e, t) => lf(e, t, no);
function _t(e, t, n) {
  try {
    Jo(-1);
    const l = arguments.length;
    return l === 2 ? Le(t) && !ye(t) ? to(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && to(n) && (n = [n]), N(e, t, n));
  } finally {
    Jo(1);
  }
}
function ea(e, t, n, l) {
  const o = n[l];
  if (o && dp(o, e))
    return o;
  const r = t();
  return r.memo = e.slice(), r.cacheIndex = l, n[l] = r;
}
function dp(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (yt(n[l], t[l]))
      return !1;
  return ml > 0 && Ct && Ct.push(e), !0;
}
const fp = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let wi;
const Ua = typeof window < "u" && window.trustedTypes;
if (Ua)
  try {
    wi = /* @__PURE__ */ Ua.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const tc = wi ? (e) => wi.createHTML(e) : (e) => e, pp = "http://www.w3.org/2000/svg", vp = "http://www.w3.org/1998/Math/MathML", nn = typeof document < "u" ? document : null, Ha = nn && /* @__PURE__ */ nn.createElement("template"), hp = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const o = t === "svg" ? nn.createElementNS(pp, e) : t === "mathml" ? nn.createElementNS(vp, e) : n ? nn.createElement(e, { is: n }) : nn.createElement(e);
    return e === "select" && l && l.multiple != null && o.setAttribute("multiple", l.multiple), o;
  },
  createText: (e) => nn.createTextNode(e),
  createComment: (e) => nn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => nn.querySelector(e),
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
      Ha.innerHTML = tc(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Ha.content;
      if (l === "svg" || l === "mathml") {
        const u = a.firstChild;
        for (; u.firstChild; )
          a.appendChild(u.firstChild);
        a.removeChild(u);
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
}, mn = "transition", Fl = "animation", gl = Symbol("_vtc"), nc = {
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
}, mp = /* @__PURE__ */ lt(
  {},
  vf,
  nc
), Nn = (e, t = []) => {
  ye(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Ka = (e) => e ? ye(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function gp(e) {
  const t = {};
  for (const A in e)
    A in nc || (t[A] = e[A]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: l,
    duration: o,
    enterFromClass: r = `${n}-enter-from`,
    enterActiveClass: i = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: u = r,
    appearActiveClass: c = i,
    appearToClass: s = a,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: p = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, v = yp(o), g = v && v[0], C = v && v[1], {
    onBeforeEnter: w,
    onEnter: y,
    onEnterCancelled: m,
    onLeave: _,
    onLeaveCancelled: R,
    onBeforeAppear: T = w,
    onAppear: V = y,
    onAppearCancelled: z = m
  } = t, E = (A, I, J, ve) => {
    A._enterCancelled = ve, yn(A, I ? s : a), yn(A, I ? c : i), J && J();
  }, ne = (A, I) => {
    A._isLeaving = !1, yn(A, d), yn(A, f), yn(A, p), I && I();
  }, H = (A) => (I, J) => {
    const ve = A ? V : y, fe = () => E(I, A, J);
    Nn(ve, [I, fe]), za(() => {
      yn(I, A ? u : r), Gt(I, A ? s : a), Ka(ve) || Wa(I, l, g, fe);
    });
  };
  return lt(t, {
    onBeforeEnter(A) {
      Nn(w, [A]), Gt(A, r), Gt(A, i);
    },
    onBeforeAppear(A) {
      Nn(T, [A]), Gt(A, u), Gt(A, c);
    },
    onEnter: H(!1),
    onAppear: H(!0),
    onLeave(A, I) {
      A._isLeaving = !0;
      const J = () => ne(A, I);
      Gt(A, d), A._enterCancelled ? (Gt(A, p), Ci(A)) : (Ci(A), Gt(A, p)), za(() => {
        A._isLeaving && (yn(A, d), Gt(A, f), Ka(_) || Wa(A, l, C, J));
      }), Nn(_, [A, J]);
    },
    onEnterCancelled(A) {
      E(A, !1, void 0, !0), Nn(m, [A]);
    },
    onAppearCancelled(A) {
      E(A, !0, void 0, !0), Nn(z, [A]);
    },
    onLeaveCancelled(A) {
      ne(A), Nn(R, [A]);
    }
  });
}
function yp(e) {
  if (e == null)
    return null;
  if (Le(e))
    return [Hr(e.enter), Hr(e.leave)];
  {
    const t = Hr(e);
    return [t, t];
  }
}
function Hr(e) {
  return Cd(e);
}
function Gt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[gl] || (e[gl] = /* @__PURE__ */ new Set())).add(t);
}
function yn(e, t) {
  t.split(/\s+/).forEach((l) => l && e.classList.remove(l));
  const n = e[gl];
  n && (n.delete(t), n.size || (e[gl] = void 0));
}
function za(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let bp = 0;
function Wa(e, t, n, l) {
  const o = e._endId = ++bp, r = () => {
    o === e._endId && l();
  };
  if (n != null)
    return setTimeout(r, n);
  const { type: i, timeout: a, propCount: u } = lc(e, t);
  if (!i)
    return l();
  const c = i + "end";
  let s = 0;
  const d = () => {
    e.removeEventListener(c, p), r();
  }, p = (f) => {
    f.target === e && ++s >= u && d();
  };
  setTimeout(() => {
    s < u && d();
  }, a + 1), e.addEventListener(c, p);
}
function lc(e, t) {
  const n = window.getComputedStyle(e), l = (v) => (n[v] || "").split(", "), o = l(`${mn}Delay`), r = l(`${mn}Duration`), i = Ga(o, r), a = l(`${Fl}Delay`), u = l(`${Fl}Duration`), c = Ga(a, u);
  let s = null, d = 0, p = 0;
  t === mn ? i > 0 && (s = mn, d = i, p = r.length) : t === Fl ? c > 0 && (s = Fl, d = c, p = u.length) : (d = Math.max(i, c), s = d > 0 ? i > c ? mn : Fl : null, p = s ? s === mn ? r.length : u.length : 0);
  const f = s === mn && /\b(?:transform|all)(?:,|$)/.test(
    l(`${mn}Property`).toString()
  );
  return {
    type: s,
    timeout: d,
    propCount: p,
    hasTransform: f
  };
}
function Ga(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, l) => Ja(n) + Ja(e[l])));
}
function Ja(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Ci(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function wp(e, t, n) {
  const l = e[gl];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Xo = Symbol("_vod"), oc = Symbol("_vsh"), Rt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Xo] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ql(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), ql(e, !0), l.enter(e)) : l.leave(e, () => {
      ql(e, !1);
    }) : ql(e, t));
  },
  beforeUnmount(e, { value: t }) {
    ql(e, t);
  }
};
function ql(e, t) {
  e.style.display = t ? e[Xo] : "none", e[oc] = !t;
}
const Cp = Symbol(""), _p = /(?:^|;)\s*display\s*:/;
function xp(e, t, n) {
  const l = e.style, o = Ge(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (Ge(t))
        for (const i of t.split(";")) {
          const a = i.slice(0, i.indexOf(":")).trim();
          n[a] == null && qo(l, a, "");
        }
      else
        for (const i in t)
          n[i] == null && qo(l, i, "");
    for (const i in n)
      i === "display" && (r = !0), qo(l, i, n[i]);
  } else if (o) {
    if (t !== n) {
      const i = l[Cp];
      i && (n += ";" + i), l.cssText = n, r = _p.test(n);
    }
  } else t && e.removeAttribute("style");
  Xo in e && (e[Xo] = r ? l.display : "", e[oc] && (l.display = "none"));
}
const Ya = /\s*!important$/;
function qo(e, t, n) {
  if (ye(n))
    n.forEach((l) => qo(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = Sp(e, t);
    Ya.test(n) ? e.setProperty(
      pn(l),
      n.replace(Ya, ""),
      "important"
    ) : e[l] = n;
  }
}
const Xa = ["Webkit", "Moz", "ms"], Kr = {};
function Sp(e, t) {
  const n = Kr[t];
  if (n)
    return n;
  let l = xt(t);
  if (l !== "filter" && l in e)
    return Kr[t] = l;
  l = dr(l);
  for (let o = 0; o < Xa.length; o++) {
    const r = Xa[o] + l;
    if (r in e)
      return Kr[t] = r;
  }
  return t;
}
const Za = "http://www.w3.org/1999/xlink";
function Qa(e, t, n, l, o, r = Od(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Za, t.slice(6, t.length)) : e.setAttributeNS(Za, t, n) : n == null || r && !zs(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Ut(n) ? String(n) : n
  );
}
function es(e, t, n, l, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? tc(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const a = r === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = zs(n) : n == null && a === "string" ? (n = "", i = !0) : a === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  i && e.removeAttribute(o || t);
}
function rn(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function kp(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const ts = Symbol("_vei");
function Ep(e, t, n, l, o = null) {
  const r = e[ts] || (e[ts] = {}), i = r[t];
  if (l && i)
    i.value = l;
  else {
    const [a, u] = Op(t);
    if (l) {
      const c = r[t] = $p(
        l,
        o
      );
      rn(e, a, c, u);
    } else i && (kp(e, a, i, u), r[t] = void 0);
  }
}
const ns = /(?:Once|Passive|Capture)$/;
function Op(e) {
  let t;
  if (ns.test(e)) {
    t = {};
    let l;
    for (; l = e.match(ns); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : pn(e.slice(2)), t];
}
let zr = 0;
const Ap = /* @__PURE__ */ Promise.resolve(), Pp = () => zr || (Ap.then(() => zr = 0), zr = Date.now());
function $p(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    Ht(
      Tp(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Pp(), n;
}
function Tp(e, t) {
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
const ls = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ip = (e, t, n, l, o, r) => {
  const i = o === "svg";
  t === "class" ? wp(e, l, i) : t === "style" ? xp(e, n, l) : ur(t) ? Vi(t) || Ep(e, t, n, l, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Rp(e, t, l, i)) ? (es(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Qa(e, t, l, i, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ge(l)) ? es(e, xt(t), l, r, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Qa(e, t, l, i));
};
function Rp(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ls(t) && Ee(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return ls(t) && Ge(n) ? !1 : t in e;
}
const rc = /* @__PURE__ */ new WeakMap(), ic = /* @__PURE__ */ new WeakMap(), Zo = Symbol("_moveCb"), os = Symbol("_enterCb"), Fp = (e) => (delete e.props.mode, e), qp = /* @__PURE__ */ Fp({
  name: "TransitionGroup",
  props: /* @__PURE__ */ lt({}, mp, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = rt(), l = pf();
    let o, r;
    return Pn(() => {
      if (!o.length)
        return;
      const i = e.moveClass || `${e.name || "v"}-move`;
      if (!Bp(
        o[0].el,
        n.vnode.el,
        i
      )) {
        o = [];
        return;
      }
      o.forEach(Dp), o.forEach(Vp);
      const a = o.filter(Lp);
      Ci(n.vnode.el), a.forEach((u) => {
        const c = u.el, s = c.style;
        Gt(c, i), s.transform = s.webkitTransform = s.transitionDuration = "";
        const d = c[Zo] = (p) => {
          p && p.target !== c || (!p || p.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[Zo] = null, yn(c, i));
        };
        c.addEventListener("transitionend", d);
      }), o = [];
    }), () => {
      const i = Ie(e), a = gp(i);
      let u = i.tag || ce;
      if (o = [], r)
        for (let c = 0; c < r.length; c++) {
          const s = r[c];
          s.el && s.el instanceof Element && (o.push(s), Ql(
            s,
            vi(
              s,
              a,
              l,
              n
            )
          ), rc.set(
            s,
            s.el.getBoundingClientRect()
          ));
        }
      r = t.default ? ku(t.default()) : [];
      for (let c = 0; c < r.length; c++) {
        const s = r[c];
        s.key != null && Ql(
          s,
          vi(s, a, l, n)
        );
      }
      return N(u, null, r);
    };
  }
}), Mp = qp;
function Dp(e) {
  const t = e.el;
  t[Zo] && t[Zo](), t[os] && t[os]();
}
function Vp(e) {
  ic.set(e, e.el.getBoundingClientRect());
}
function Lp(e) {
  const t = rc.get(e), n = ic.get(e), l = t.left - n.left, o = t.top - n.top;
  if (l || o) {
    const r = e.el.style;
    return r.transform = r.webkitTransform = `translate(${l}px,${o}px)`, r.transitionDuration = "0s", e;
  }
}
function Bp(e, t, n) {
  const l = e.cloneNode(), o = e[gl];
  o && o.forEach((a) => {
    a.split(/\s+/).forEach((u) => u && l.classList.remove(u));
  }), n.split(/\s+/).forEach((a) => a && l.classList.add(a)), l.style.display = "none";
  const r = t.nodeType === 1 ? t : t.parentNode;
  r.appendChild(l);
  const { hasTransform: i } = lc(l);
  return r.removeChild(l), i;
}
const Tn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ye(t) ? (n) => To(t, n) : t;
};
function Np(e) {
  e.target.composing = !0;
}
function rs(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const qt = Symbol("_assign"), lo = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, o) {
    e[qt] = Tn(o);
    const r = l || o.props && o.props.type === "number";
    rn(e, t ? "change" : "input", (i) => {
      if (i.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = No(a)), e[qt](a);
    }), n && rn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (rn(e, "compositionstart", Np), rn(e, "compositionend", rs), rn(e, "change", rs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: o, number: r } }, i) {
    if (e[qt] = Tn(i), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? No(e.value) : e.value, u = t ?? "";
    a !== u && (document.activeElement === e && e.type !== "range" && (l && t === n || o && e.value.trim() === u) || (e.value = u));
  }
}, jp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[qt] = Tn(n), rn(e, "change", () => {
      const l = e._modelValue, o = yl(e), r = e.checked, i = e[qt];
      if (ye(l)) {
        const a = Ni(l, o), u = a !== -1;
        if (r && !u)
          i(l.concat(o));
        else if (!r && u) {
          const c = [...l];
          c.splice(a, 1), i(c);
        }
      } else if (xl(l)) {
        const a = new Set(l);
        r ? a.add(o) : a.delete(o), i(a);
      } else
        i(ac(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: is,
  beforeUpdate(e, t, n) {
    e[qt] = Tn(n), is(e, t, n);
  }
};
function is(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let o;
  if (ye(t))
    o = Ni(t, l.props.value) > -1;
  else if (xl(t))
    o = t.has(l.props.value);
  else {
    if (t === n) return;
    o = Gn(t, ac(e, !0));
  }
  e.checked !== o && (e.checked = o);
}
const Up = {
  created(e, { value: t }, n) {
    e.checked = Gn(t, n.props.value), e[qt] = Tn(n), rn(e, "change", () => {
      e[qt](yl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[qt] = Tn(l), t !== n && (e.checked = Gn(t, l.props.value));
  }
}, Gl = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const o = xl(t);
    rn(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (i) => i.selected).map(
        (i) => n ? No(yl(i)) : yl(i)
      );
      e[qt](
        e.multiple ? o ? new Set(r) : r : r[0]
      ), e._assigning = !0, Ue(() => {
        e._assigning = !1;
      });
    }), e[qt] = Tn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    as(e, t);
  },
  beforeUpdate(e, t, n) {
    e[qt] = Tn(n);
  },
  updated(e, { value: t }) {
    e._assigning || as(e, t);
  }
};
function as(e, t) {
  const n = e.multiple, l = ye(t);
  if (!(n && !l && !xl(t))) {
    for (let o = 0, r = e.options.length; o < r; o++) {
      const i = e.options[o], a = yl(i);
      if (n)
        if (l) {
          const u = typeof a;
          u === "string" || u === "number" ? i.selected = t.some((c) => String(c) === String(a)) : i.selected = Ni(t, a) > -1;
        } else
          i.selected = t.has(a);
      else if (Gn(yl(i), t)) {
        e.selectedIndex !== o && (e.selectedIndex = o);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function yl(e) {
  return "_value" in e ? e._value : e.value;
}
function ac(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Hp = {
  created(e, t, n) {
    wo(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    wo(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    wo(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    wo(e, t, n, l, "updated");
  }
};
function Kp(e, t) {
  switch (e) {
    case "SELECT":
      return Gl;
    case "TEXTAREA":
      return lo;
    default:
      switch (t) {
        case "checkbox":
          return jp;
        case "radio":
          return Up;
        default:
          return lo;
      }
  }
}
function wo(e, t, n, l, o) {
  const i = Kp(
    e.tagName,
    n.props && n.props.type
  )[o];
  i && i(e, t, n, l);
}
const zp = ["ctrl", "shift", "alt", "meta"], Wp = {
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
  exact: (e, t) => zp.some((n) => e[`${n}Key`] && !t.includes(n))
}, We = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((o, ...r) => {
    for (let i = 0; i < t.length; i++) {
      const a = Wp[t[i]];
      if (a && a(o, t)) return;
    }
    return e(o, ...r);
  }));
}, Gp = {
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
    const r = pn(o.key);
    if (t.some(
      (i) => i === r || Gp[i] === r
    ))
      return e(o);
  }));
}, Jp = /* @__PURE__ */ lt({ patchProp: Ip }, hp);
let ss;
function Yp() {
  return ss || (ss = Bf(Jp));
}
const Xp = ((...e) => {
  const t = Yp().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const o = Qp(l);
    if (!o) return;
    const r = t._component;
    !Ee(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const i = n(o, !1, Zp(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), i;
  }, t;
});
function Zp(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Qp(e) {
  return Ge(e) ? document.querySelector(e) : e;
}
const ev = ["width", "height"], tv = ["innerHTML"], nv = ["href"], Be = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = xn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, l) => (b(), O("svg", {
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
      h(t) ? (b(), O("g", {
        key: 0,
        innerHTML: Object.hasOwn(h(t), e.name) ? h(t)[e.name] : null
      }, null, 8, tv)) : (b(), O("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, nv))
    ], 8, ev));
  }
};
function _i(e) {
  return typeof e == "string" ? `'${e}'` : new ov().serialize(e);
}
const lv = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Co = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[lv.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Wr(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let o = 0; o < n; o++) {
    const r = e.charCodeAt(o), i = t.charCodeAt(o);
    if (r === i) continue;
    const a = r < 128 && Co[r] ? Co[r] : r + 128, u = i < 128 && Co[i] ? Co[i] : i + 128;
    if (a !== u) return a < u ? -1 : 1;
    l === 0 && (l = r > i ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const ov = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      xa(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, o) {
      const r = typeof l, i = typeof o;
      return r === "string" && i === "string" ? Wr(l, o) : r === "number" && i === "number" ? l - o : Wr(this.serialize(l, !0), this.serialize(o, !0));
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
      const a = Object.keys(l).sort(Wr);
      let u = `${i}{`;
      for (let c = 0; c < a.length; c++) {
        const s = a[c];
        u += `${s}:${this.serialize(l[s])}`, c < a.length - 1 && (u += ",");
      }
      return u + "}";
    }
    serializeBuiltInType(l, o) {
      const r = this["$" + l];
      if (r) return r.call(this, o);
      if (typeof o.entries == "function") return this.serializeObjectEntries(l, o.entries());
      throw new Error(`Cannot serialize ${l}`);
    }
    serializeObjectEntries(l, o) {
      const r = Array.from(o).sort((a, u) => this.compare(a[0], u[0]));
      let i = `${l}{`;
      for (let a = 0; a < r.length; a++) {
        const [u, c] = r[a];
        i += `${this.serialize(u, !0)}:${this.serialize(c)}`, a < r.length - 1 && (i += ",");
      }
      return i + "}";
    }
    $object(l) {
      let o = Il(this, t).get(l);
      return o === void 0 && (Il(this, t).set(l, `#${Il(this, t).size}`), o = this.serializeObject(l), Il(this, t).set(l, o)), o;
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
function Sn(e, t) {
  return e === t || _i(e) === _i(t);
}
function rv(e, t, n) {
  const l = e.findIndex((a) => Sn(a, t)), o = e.findIndex((a) => Sn(a, n));
  if (l === -1 || o === -1) return [];
  const [r, i] = [l, o].sort((a, u) => a - u);
  return e.slice(r, i + 1);
}
function Gr(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const iv = "2.13.1";
function av(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function sv(e, t) {
  return [(o) => {
    const r = xn(t, o);
    if (r || r === null) return r;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (o) => (xr(t, o), o)];
}
function uv(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${av(t, n)}`);
  return sv(t, l);
}
function at(e, t) {
  return uv(iv, e, t);
}
function ta(e) {
  return typeof e == "string" && !e.includes("-");
}
function qn(e, t, n) {
  return !n && t !== "template" && ta(t) ? e || void 0 : e;
}
const cv = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function sc(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && ta(e) && e !== "template" && !cv.includes(e) ? "true" : void 0;
}
function tt() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function na(e, t, n) {
  const l = n.originalEvent.target, o = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && l.addEventListener(e, t, { once: !0 }), l.dispatchEvent(o);
}
function Wn(e) {
  return e == null;
}
function Cn(e, t) {
  return Wn(e) ? !1 : Array.isArray(e) ? e.some((n) => Sn(n, t)) : Sn(e, t);
}
function Or(e, t) {
  return Sl() ? (uo(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Mo() {
  const e = /* @__PURE__ */ new Set(), t = (r) => {
    e.delete(r);
  };
  return {
    on: (r) => {
      e.add(r);
      const i = () => t(r);
      return Or(i), { off: i };
    },
    off: t,
    trigger: (...r) => Promise.all(Array.from(e).map((i) => i(...r))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function dv(e) {
  let t = !1, n;
  const l = Ys(!0);
  return ((...o) => (t || (n = l.run(() => e(...o)), t = !0), n));
}
const kt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const fv = (e) => typeof e < "u", pv = (e) => e != null, vv = Object.prototype.toString, hv = (e) => vv.call(e) === "[object Object]", us = /* @__PURE__ */ mv();
function mv() {
  var e, t, n;
  return kt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Do(e) {
  return Array.isArray(e) ? e : [e];
}
function gv(e) {
  return rt();
}
// @__NO_SIDE_EFFECTS__
function yv(e) {
  if (!kt) return e;
  let t = 0, n, l;
  const o = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...r) => (t += 1, l || (l = Ys(!0), n = l.run(() => e(...r))), Or(o), n));
}
function uc(e, t = 1e4) {
  return hu((n, l) => {
    let o = Xe(e), r;
    const i = () => setTimeout(() => {
      o = Xe(e), l();
    }, Xe(t));
    return Or(() => {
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
function bv(e, t) {
  gv() && Pt(e, t);
}
function wv(e, t, n) {
  return de(e, t, {
    ...n,
    immediate: !0
  });
}
const Ar = kt ? window : void 0;
function Qn(e) {
  var t;
  const n = Xe(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function oo(...e) {
  const t = (l, o, r, i) => (l.addEventListener(o, r, i), () => l.removeEventListener(o, r, i)), n = P(() => {
    const l = Do(Xe(e[0])).filter((o) => o != null);
    return l.every((o) => typeof o != "string") ? l : void 0;
  });
  return wv(() => {
    var l, o;
    return [
      (l = (o = n.value) === null || o === void 0 ? void 0 : o.map((r) => Qn(r))) !== null && l !== void 0 ? l : [Ar].filter((r) => r != null),
      Do(Xe(n.value ? e[1] : e[0])),
      Do(h(n.value ? e[2] : e[1])),
      Xe(n.value ? e[3] : e[2])
    ];
  }, ([l, o, r, i], a, u) => {
    if (!(l != null && l.length) || !(o != null && o.length) || !(r != null && r.length)) return;
    const c = hv(i) ? { ...i } : i, s = l.flatMap((d) => o.flatMap((p) => r.map((f) => t(d, p, f, c))));
    u(() => {
      s.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function cc() {
  const e = At(!1), t = rt();
  return t && Ye(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Cv(e) {
  const t = /* @__PURE__ */ cc();
  return P(() => (t.value, !!e()));
}
function _v(e, t, n = {}) {
  const { window: l = Ar, ...o } = n;
  let r;
  const i = /* @__PURE__ */ Cv(() => l && "MutationObserver" in l), a = () => {
    r && (r.disconnect(), r = void 0);
  }, u = de(P(() => {
    const d = Do(Xe(e)).map(Qn).filter(pv);
    return new Set(d);
  }), (d) => {
    a(), i.value && d.size && (r = new MutationObserver(t), d.forEach((p) => r.observe(p, o)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => r == null ? void 0 : r.takeRecords(), s = () => {
    u(), a();
  };
  return Or(s), {
    isSupported: i,
    stop: s,
    takeRecords: c
  };
}
function xv(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Sv(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: o = Ar, eventName: r = "keydown", passive: i = !1, dedupe: a = !1 } = l, u = xv(t);
  return oo(o, r, (s) => {
    s.repeat && Xe(a) || u(s) && n(s);
  }, i);
}
function kv(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function cn(e, t, n, l = {}) {
  var o, r;
  const { clone: i = !1, passive: a = !1, eventName: u, deep: c = !1, defaultValue: s, shouldEmit: d } = l, p = rt(), f = n || (p == null ? void 0 : p.emit) || (p == null || (o = p.$emit) === null || o === void 0 ? void 0 : o.bind(p)) || (p == null || (r = p.proxy) === null || r === void 0 || (r = r.$emit) === null || r === void 0 ? void 0 : r.bind(p == null ? void 0 : p.proxy));
  let v = u;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const g = (y) => i ? typeof i == "function" ? i(y) : kv(y) : y, C = () => fv(e[t]) ? g(e[t]) : s, w = (y) => {
    d ? d(y) && f(v, y) : f(v, y);
  };
  if (a) {
    const y = M(C());
    let m = !1;
    return de(() => e[t], (_) => {
      m || (m = !0, y.value = g(_), Ue(() => m = !1));
    }), de(y, (_) => {
      !m && (_ !== e[t] || c) && w(_);
    }, { deep: c }), y;
  } else return P({
    get() {
      return C();
    },
    set(y) {
      w(y);
    }
  });
}
function la(e) {
  return e ? e.flatMap((t) => t.type === ce ? la(t.children) : [t]) : [];
}
const Ev = /* @__PURE__ */ Object.freeze({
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
}), Ov = /\{(\w+)\}/g;
function Av(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Ov, (l, o) => o in n ? String(n[o]) : l);
}
const Pv = (e, ...t) => Av(e, Ev[e], t[0]), [El, _1] = /* @__PURE__ */ at("ConfigProvider"), Qo = /* @__PURE__ */ new WeakMap();
function dc(e, t) {
  let n = Qo.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Qo.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function fc(e, t) {
  const n = Qo.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Qo.delete(e), e.body.style.pointerEvents = n.original);
}
const cs = Symbol("useBodyScrollLock"), $v = /* @__PURE__ */ yv(() => {
  const e = M(/* @__PURE__ */ new Map()), t = M();
  let n, l, o = 0;
  const r = P(() => {
    for (const s of e.value.values()) if (s) return !0;
    return !1;
  }), i = El({ scrollBody: M(!0) });
  let a = null;
  const u = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), fc(document, cs), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: s } = document.documentElement;
      s.removeProperty("overflow");
      for (const { property: d, value: p, priority: f } of l) s.setProperty(d, p, f);
      l = void 0;
    }
    us && (a == null || a()), t.value = void 0;
  }, c = (s) => {
    if (document.body.style.overflow = "hidden", s && l === void 0) {
      const { style: d } = document.documentElement;
      l = Tv(d), d.overflow = "hidden";
    }
  };
  return de(r, (s, d) => {
    var g;
    if (!kt) return;
    if (o++, !s) {
      d && u();
      return;
    }
    const p = o;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, v = ds(document.documentElement) || ds(document.body);
    if (f > 0) {
      const { style: C } = document.body;
      n ?? (n = {
        paddingRight: C.paddingRight,
        marginRight: C.marginRight
      });
      const w = (g = i.scrollBody) == null ? void 0 : g.value;
      if (w) {
        const y = typeof w == "object" ? w : {}, { padding: m = y.margin !== !0, margin: _ = !1 } = y, R = getComputedStyle(document.body), T = (E, ne) => E === !0 ? `${(Number.parseFloat(ne) || 0) + f}px` : typeof E == "number" ? `${E}px` : String(E), V = m === !1 ? void 0 : T(m, R.paddingRight), z = _ === !1 ? void 0 : T(_, R.marginRight);
        V !== void 0 && (C.paddingRight = V), z !== void 0 && (C.marginRight = z);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(v);
    }
    if (us) {
      let C;
      const w = oo(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (m) => {
        const _ = m.touches[0];
        C = m.type === "touchstart" && m.touches.length === 1 ? {
          identifier: _.identifier,
          x: _.clientX,
          y: _.clientY
        } : void 0;
      }, { passive: !0 }), y = oo(document, "touchmove", (m) => {
        const _ = m.touches[0];
        C && m.touches.length === 1 && _.identifier === C.identifier && Math.hypot(_.clientX - C.x, _.clientY - C.y) <= 0.01 || (C = void 0, Rv(m));
      }, { passive: !1 });
      a = () => {
        w(), y();
      };
    }
    Ue(() => {
      !r.value || p !== o || (dc(document, cs), c(v));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function oa(e) {
  const t = Math.random().toString(36).substring(2, 7), n = $v();
  n.value.set(t, e ?? !1);
  const l = P({
    get: () => n.value.get(t) ?? !1,
    set: (o) => n.value.set(t, o)
  });
  return bv(() => {
    n.value.delete(t);
  }), l;
}
function Tv(e) {
  const t = (l) => ({
    property: l,
    value: e.getPropertyValue(l),
    priority: e.getPropertyPriority(l)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: l }) => l);
  return n.length ? n : [t("overflow")].filter(({ value: l }) => l);
}
const Iv = /\bsize\b/;
function ds(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || Iv.test(n ?? "") || !!l && l !== "visible";
}
function pc(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : pc(n);
  }
}
function Rv(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && pc(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Fv = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, qv = /android/i;
function Mv() {
  return typeof navigator < "u" && qv.test(navigator.userAgent);
}
function vc(e) {
  const t = M(!1), n = M(!0), l = M(!1), o = P(() => t.value && n.value);
  function r() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function i(u) {
    u.data && (Fv.test(u.data) ? (n.value = !0, l.value = !0) : Mv() && !l.value && (n.value = !1));
  }
  function a(u) {
    Ue(() => {
      t.value = !1, e == null || e(u);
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
function ra(e) {
  const t = El({ dir: M("ltr") });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Pr(e) {
  const t = rt(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((o) => {
    l[Nl(xt(o))] = (...r) => e(o, ...r);
  }), l;
}
const fs = /^[\x20-\x7E]*$/, xi = new RegExp("\\p{M}", "gu"), Dv = /[\p{P}\s]/u, Vv = new RegExp("\\p{Decimal_Number}{2}", "u");
function ps(e, t) {
  if (t != null && t.ignorePunctuation && Dv.test(e) || t != null && t.numeric && Vv.test(e)) return !0;
  if (fs.test(e)) return !1;
  const n = e.normalize("NFD").replace(xi, "");
  return n.length !== e.length || !fs.test(n);
}
function Lv(e) {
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
    return (u, c) => {
      const s = r(u, c);
      return s === 0 ? 0 : i(u, c) || s;
    };
  });
  function o(r, i, a) {
    if (i.length === 0) return !0;
    r = r.normalize("NFC"), i = i.normalize("NFC");
    const u = n.value.compare;
    if (r[a](i)) return !0;
    if (!r.length) return !1;
    const c = Math.min(r.length, i.length), s = r.length - c, d = a === "endsWith" ? s : 0, p = a === "startsWith" ? 0 : s;
    for (let y = d; y <= p; y++) if (u(r.slice(y, y + c), i) === 0) return !0;
    const f = t.value;
    if (!ps(r, f) && !ps(i, f)) return !1;
    const v = [0];
    for (const y of r) v.push(v.at(-1) + y.length);
    const g = l.value, C = a === "startsWith" ? 1 : v.length - 1, w = a !== "startsWith" && r.search(xi) < 0 && i.search(xi) < 0;
    for (let y = 0; y < C; y++) {
      const m = v[y], _ = r.slice(m, v[y + 1]);
      if (w && y + 1 < C && u(_, "") === 0) {
        if (a === "includes" && u(_, i) === 0) return !0;
        continue;
      }
      const R = g(r.slice(m), i);
      if (R === 0) return !0;
      if (a === "endsWith" || y + 2 === v.length) continue;
      const T = g(_, i);
      if (T === 0) return !0;
      if (T > 0 || R < 0) continue;
      let V = y + 2, z = v.length - 2;
      for (; V <= z; ) {
        const E = Math.floor((V + z) / 2), ne = g(r.slice(m, v[E]), i);
        if (ne === 0) return !0;
        ne < 0 ? V = E + 1 : z = E - 1;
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
let Jr = 0;
function Bv(e = !0) {
  Qt((t) => {
    if (!kt || !Xe(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? er()), document.body.insertAdjacentElement("beforeend", n[1] ?? er()), Jr++, t(() => {
      Jr === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Jr--;
    });
  });
}
function er(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function ia(e) {
  return P(() => {
    var t;
    return Xe(e) ? !!((t = Qn(e)) != null && t.closest("form")) : !0;
  });
}
function hc(e, t) {
  if (!t.default) return null;
  const n = la(t.default()), l = n.findIndex((u) => u.type !== Kt);
  if (l === -1) return n;
  const o = n[l], r = o.props ? Oe(e, o.props) : e;
  r !== e && delete r.ref;
  const i = $n({
    ...o,
    props: {}
  }, r);
  i.props.disabled === !1 && ta(i.type) && (i.props.disabled = void 0);
  const a = sc(i.type, i.props);
  return a && (i.props["aria-disabled"] = a), n.length === 1 ? i : (n[l] = i, n);
}
const vs = /* @__PURE__ */ be({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = rt();
    return () => hc(e, t);
  }
}), Nv = [
  "area",
  "img",
  "input"
];
function Si(e) {
  return !!e && typeof e == "object" && (!!e.template || Si(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Si));
}
function jv(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Si(t);
}
const Uv = /^[a-z][\w.-]*$/i, Hv = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Kv = /[_.]/;
function zv(e) {
  return !Uv.test(e) || Hv.test(e) ? !1 : e.includes("-") || !Kv.test(e);
}
function Wv(e) {
  return typeof e == "string" ? !zv(e) : jv(e);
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
      if (l.asChild || o === "template") return hc(t, n);
      if (typeof o == "string" && Nv.includes(o)) return _t(o, t);
      const i = Wv(o) ? "div" : o, a = sc(i, t);
      return _t(i, a ? {
        ...t,
        "aria-disabled": a
      } : t, { default: n.default });
    };
  }
});
function mc(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return Qn(e);
}
function In() {
  const e = M(), t = P(() => mc(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Re() {
  const e = rt(), t = M(), n = P(() => i());
  function l() {
    var v;
    r((v = t.value) == null ? void 0 : v.$), n.value !== i() && Yd(t);
  }
  Pn(l);
  let o;
  function r(v) {
    var g;
    for (; v; v = (g = v.subTree) == null ? void 0 : g.component)
      v.type === $e && !v.props.asChild && v.props.as !== "template" || (o ?? (o = /* @__PURE__ */ new WeakSet()), o.has(v) || (o.add(v), Pn(l, v)));
  }
  function i() {
    return mc(t.value);
  }
  if (!kt) return {
    forwardRef: (v) => {
      t.value = v;
    },
    currentRef: t,
    currentElement: n
  };
  const a = Object.assign({}, e.exposed), u = {};
  for (const v in e.props) Object.defineProperty(u, v, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[v]
  });
  if (Object.keys(a).length > 0) for (const v in a) Object.defineProperty(u, v, {
    enumerable: !0,
    configurable: !0,
    get: () => a[v]
  });
  Object.defineProperty(u, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const v = t.value;
      return v ? v instanceof Element ? v : v.$el : e.vnode.el;
    }
  }), e.exposed = u;
  let c, s, d = [];
  function p(v) {
    let g = 0;
    for (const C in v) if (d[g++] !== C) return !1;
    return g === d.length;
  }
  function f(v) {
    if (v && v === c && v.$.exposed === s && v.$.vnode.el && p(s)) {
      t.value = v;
      return;
    }
    const g = !v || "$el" in v && !(v.$ ? v.$.vnode.el : v.$el);
    if (t.value = g ? null : v, c = void 0, s = void 0, d = [], g) {
      e.exposed = u, n.value;
      return;
    }
    if (r(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const C = v.$.exposed;
      let w = u;
      for (const y in C) {
        d.push(y), w === u && (w = Object.defineProperties({}, Object.getOwnPropertyDescriptors(u)));
        const m = Object.getOwnPropertyDescriptor(u, y);
        Object.defineProperty(w, y, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var T, V;
            const _ = t.value, R = _ instanceof Element || (T = _ == null ? void 0 : _.$) == null ? void 0 : T.exposed;
            return R && y in R ? R[y] : (V = m == null ? void 0 : m.get) == null ? void 0 : V.call(m);
          }
        });
      }
      e.exposed = w, c = v, s = C;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function gc(e) {
  const t = rt(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((i, a) => {
    const u = (t == null ? void 0 : t.type.props[a]).default;
    return u !== void 0 && (i[a] = u), i;
  }, {}), l = [];
  let o;
  if (t) {
    const i = o = At(0);
    wr(() => {
      let a = 0;
      for (const u in t.vnode.props) if (l[a++] !== u) {
        i.value++;
        return;
      }
      a !== l.length && i.value++;
    });
  }
  const r = tf(e);
  return P(() => {
    o == null || o.value;
    const i = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(a).forEach((u) => {
      l.push(u), i[xt(u)] = a[u];
    }), Object.keys({
      ...n,
      ...i
    }).reduce((u, c) => (r.value[c] !== void 0 && (u[c] = r.value[c]), u), {});
  });
}
function Gv(e, t) {
  const n = gc(e), l = t ? Pr(t) : {};
  return P(() => ({
    ...n.value,
    ...l
  }));
}
function yc() {
  var t, n;
  const e = (n = (t = rt()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const Yr = Symbol.for("reka-ui:agent"), an = globalThis[Yr] || (globalThis[Yr] = {});
function Ol(e, t, n, l, o) {
  var r;
  (r = an.root) == null || r.call(an, e, t, n, l, o);
}
function bc(e, t, n, l) {
  var o;
  (o = an.item) == null || o.call(an, e, t, n, l);
}
var Jv = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, ol = /* @__PURE__ */ new WeakMap(), _o = /* @__PURE__ */ new WeakMap(), xo = {}, Xr = 0, wc = function(e) {
  return e && (e.host || wc(e.parentNode));
}, Yv = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = wc(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, Xv = function(e, t, n, l) {
  var o = Yv(t, Array.isArray(e) ? e : [e]);
  xo[n] || (xo[n] = /* @__PURE__ */ new WeakMap());
  var r = xo[n], i = [], a = /* @__PURE__ */ new Set(), u = new Set(o), c = function(d) {
    !d || a.has(d) || (a.add(d), c(d.parentNode));
  };
  o.forEach(c);
  var s = function(d) {
    !d || u.has(d) || Array.prototype.forEach.call(d.children, function(p) {
      if (a.has(p))
        s(p);
      else
        try {
          var f = p.getAttribute(l), v = f !== null && f !== "false", g = (ol.get(p) || 0) + 1, C = (r.get(p) || 0) + 1;
          ol.set(p, g), r.set(p, C), i.push(p), g === 1 && v && _o.set(p, !0), C === 1 && p.setAttribute(n, "true"), v || p.setAttribute(l, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", p, w);
        }
    });
  };
  return s(t), a.clear(), Xr++, function() {
    i.forEach(function(d) {
      var p = ol.get(d) - 1, f = r.get(d) - 1;
      ol.set(d, p), r.set(d, f), p || (_o.has(d) || d.removeAttribute(l), _o.delete(d)), f || d.removeAttribute(n);
    }), Xr--, Xr || (ol = /* @__PURE__ */ new WeakMap(), ol = /* @__PURE__ */ new WeakMap(), _o = /* @__PURE__ */ new WeakMap(), xo = {});
  };
}, Zv = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var l = Array.from(Array.isArray(e) ? e : [e]), o = Jv(e);
  return o ? (l.push.apply(l, Array.from(o.querySelectorAll("[aria-live], script"))), Xv(l, o, n, "aria-hidden")) : function() {
    return null;
  };
};
function Qv(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  de(() => Qn(e), async (l, o, r) => {
    var u;
    if (n(), !l) return;
    let i = !1;
    if (r(() => {
      i = !0;
    }), await Ue(), await Ue(), i) return;
    let a = !1;
    try {
      a = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    a || ((u = an.hiding) == null || u.call(an), t = Zv(l));
  }, { flush: "sync" }), Pt(n);
}
function dn(e, t = "reka") {
  const n = El({ useId: void 0 }), l = n.useId ? n.useId() : yr();
  return t ? `${t}-${l}` : l;
}
function eh() {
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
const ki = /* @__PURE__ */ new WeakMap();
function th(e, t, n) {
  let l = ki.get(e);
  l || ki.set(e, l = {});
  let o = l[t];
  if (o) return o;
  if (o = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: At()
  }, n) {
    const r = Object.getOwnPropertyDescriptor(e, t);
    let i = r == null ? void 0 : r.value;
    const a = r != null && r.get ? () => r.get.call(e) : () => i, { types: u, id: c } = o;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const s = rt(), d = a();
        return s && u.has(s.type) ? d : c.value || d;
      },
      set: r != null && r.set ? (s) => {
        r.set.call(e, s);
      } : (s) => {
        i = s;
      }
    });
  }
  return o;
}
function hs(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Cc(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function ms(e) {
  return e.provides;
}
function nh(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = ms(n);
    if (!(n.parent && l === ms(n.parent)) && Object.getOwnPropertySymbols(l).some((o) => l[o] === t))
      return n;
  }
}
function Ll(e, t) {
  if (e) {
    if (e.component)
      t(e.component), Ll(e.component.subTree, t);
    else if (e.suspense)
      Ll(e.suspense.activeBranch, t), Ll(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) Ll(n, t);
  }
}
function lh(e, t) {
  var l;
  const n = nh(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), Ll(n.subTree, (o) => {
    var r;
    o !== e && !o.isUnmounted && o.update && ((r = o.proxy) == null || r.$forceUpdate());
  }));
}
function _c(e) {
  var l, o;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((o = e.subTree.props) == null ? void 0 : o.id) ? n : void 0;
}
function gs(e, t, n, l, o, r) {
  var d;
  const i = !((d = ki.get(t)) != null && d[n]), a = th(t, n, l);
  a.types.add(e.type);
  const u = () => {
    const p = o && _c(e) || Cc(e);
    p ? a.claims.set(e, p) : a.claims.delete(e), hs(a);
  };
  u(), i && l && lh(e, t);
  let c, s;
  if (o) {
    const p = () => {
      var v;
      u();
      const f = (v = e.subTree) == null ? void 0 : v.el;
      f === s || typeof MutationObserver > "u" || (s = f ?? void 0, c ?? (c = new MutationObserver(u)), c.disconnect(), f instanceof Element && c.observe(f, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    r ? Ye(p, e) : p(), Pn(p, e);
  } else wr(u, e);
  Pt(() => {
    c == null || c.disconnect(), a.claims.delete(e), hs(a);
  }, e);
}
function xc(e, t, n = !0) {
  const l = rt();
  if (!l) return;
  const o = !!l.props.asChild;
  Cc(l) ? gs(l, e, t, n, o, !0) : o && Ye(() => {
    _c(l) && gs(l, e, t, n, !0, !1);
  });
}
function oh(e) {
  const t = M(), n = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.width) ?? 0;
  }), l = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.height) ?? 0;
  });
  let o;
  return Ye(() => {
    const r = Qn(e);
    r ? (t.value = {
      width: r.offsetWidth,
      height: r.offsetHeight
    }, o = new ResizeObserver((i) => {
      if (!Array.isArray(i) || !i.length) return;
      const a = i[0];
      let u, c;
      if ("borderBoxSize" in a) {
        const s = a.borderBoxSize, d = Array.isArray(s) ? s[0] : s;
        u = d.inlineSize, c = d.blockSize;
      } else
        u = r.offsetWidth, c = r.offsetHeight;
      t.value = {
        width: u,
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
function rh(e, t) {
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
function el() {
  var e;
  return ((e = El(null)) == null ? void 0 : e.translate) ?? Pv;
}
const ys = /* @__PURE__ */ new WeakMap();
function Sc(e) {
  let t = ys.get(e);
  return t || (t = M(0), ys.set(e, t)), t;
}
function kc(e, t) {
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
function ih(e, t, n) {
  const l = _r();
  let o = l.id;
  typeof o == "string" && o ? e.triggerId = o : e.triggerId, wr(() => {
    l.id !== o && (o = l.id, typeof o == "string" && o && (e.triggerId = o));
  });
  const r = () => {
    var a;
    const i = (a = t.value) == null ? void 0 : a.id;
    i && i !== e.triggerId && (e.triggerId = i);
  };
  Ye(r), Pn(r);
}
function Ec(e, t) {
  ih({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), ah(e, t);
}
function ah(e, t) {
  de(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Oc(e, t) {
  const n = Sc(e), l = rt();
  let o = !1;
  const r = (p) => {
    p !== o && (o = p, n.value += p ? 1 : -1);
  };
  let i = !1;
  const a = () => {
    const p = t.value;
    return !!p && (i ? p.isConnected : !!p.parentNode);
  };
  let u, c;
  const s = () => {
    var f;
    if (u ?? (u = new MutationObserver(() => {
      var v;
      a() ? !i && t.value.parentNode !== c && s() : (r(!1), i ? u.disconnect() : (v = l.proxy) == null || v.$forceUpdate());
    })), u.disconnect(), i) {
      o && u.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (f = t.value) == null ? void 0 : f.parentNode;
    const p = l.vnode.el;
    for (const v of c ? [c] : [p, p == null ? void 0 : p.parentNode]) v && u.observe(v, { childList: !0 });
  }, d = () => {
    r(a()), s();
  };
  Pu(() => {
    for (let p = l.parent; p && !i; p = p.parent) i = !!p.isDeactivated;
    r(!i);
  }), Ye(d), de(t, d, { flush: "post" }), Wi(() => {
    i = !1, d();
  }), Gi(() => {
    i = !0, d();
  }), Pt(() => {
    u == null || u.disconnect(), r(!1);
  });
}
function Ac(e, t = e) {
  const n = Sc(t);
  return P(() => n.value > 0 && e.contentId || void 0);
}
function sh(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function uh(e) {
  const t = uc("", 1e3), n = (r, i, a) => (t.value = t.value + r, dh(i, t.value, a, sh));
  return {
    search: t,
    handleTypeaheadSearch: (r, i) => {
      const a = n(r, i, i.find((u) => u.ref === tt()));
      return a && a.ref.focus(), a == null ? void 0 : a.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function ch(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function dh(e, t, n, l = String) {
  const r = t.length > 1 && Array.from(t).every((s) => s === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1;
  let a = ch(e, Math.max(i, 0));
  r.length === 1 && (a = a.filter((s) => s !== n));
  const c = a.find((s) => l(s).toLowerCase().startsWith(r.toLowerCase()));
  return c !== n ? c : void 0;
}
function fh(e, t) {
  var y;
  const n = M(), l = M("none"), o = M(e), r = e.value ? "mounted" : "unmounted";
  let i;
  const a = ((y = t.value) == null ? void 0 : y.ownerDocument.defaultView) ?? Ar, { state: u, dispatch: c } = rh(r, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), s = (m) => {
    var _;
    if (kt) {
      const R = new CustomEvent(m, {
        bubbles: !1,
        cancelable: !1
      });
      (_ = t.value) == null || _.dispatchEvent(R);
    }
  };
  let d = !1;
  const p = () => {
    s("enter"), Ml(t.value) === "none" && s("after-enter");
  };
  de(e, async (m, _) => {
    var T;
    const R = _ !== m;
    if (await Ue(), R) {
      d = !1;
      const V = l.value, z = Ml(t.value);
      m ? (c("MOUNT"), t.value ? p() : d = !0) : z === "none" || z === "undefined" || ((T = n.value) == null ? void 0 : T.display) === "none" ? (c("UNMOUNT"), s("leave"), s("after-leave")) : _ && V !== z ? (c("ANIMATION_OUT"), s("leave")) : (c("UNMOUNT"), s("after-leave"));
    }
  }, { immediate: !0 });
  const f = (m) => {
    if (m.target !== t.value) return;
    const _ = Ml(t.value), R = _.includes(CSS.escape(m.animationName)), T = u.value === "mounted" ? "enter" : "leave";
    if (R && (s(`after-${T}`), c("ANIMATION_END"), !o.value)) {
      const V = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", i = a == null ? void 0 : a.setTimeout(() => {
        var z;
        ((z = t.value) == null ? void 0 : z.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = V);
      });
    }
    _ === "none" && c("ANIMATION_END");
  }, v = (m) => {
    m.target === t.value && (l.value = Ml(t.value));
  }, g = de(t, (m, _, R) => {
    m ? (n.value = getComputedStyle(m), m.addEventListener("animationstart", v), m.addEventListener("animationcancel", f), m.addEventListener("animationend", f), R(() => {
      n.value = void 0, i !== void 0 && (a == null || a.clearTimeout(i)), m.removeEventListener("animationstart", v), m.removeEventListener("animationcancel", f), m.removeEventListener("animationend", f);
    }), d && (d = !1, p())) : c("ANIMATION_END");
  }, { immediate: !0 }), C = de(u, (m) => {
    l.value = m === "mounted" ? Ml(t.value) : "none";
  });
  return $t(() => {
    g(), C(), i !== void 0 && (a == null || a.clearTimeout(i));
  }), { isPresent: P(() => ["mounted", "unmountSuspended"].includes(u.value)) };
}
function Ml(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var vo = /* @__PURE__ */ be({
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
    const { present: l, forceMount: o } = Rn(e), r = M(), { isPresent: i } = fh(l, r);
    n({ present: i });
    let a = t.default({ present: i.value });
    a = la(a || []);
    const u = rt();
    if (a && (a == null ? void 0 : a.length) > 1) {
      const s = (c = u == null ? void 0 : u.parent) != null && c.type.name ? `<${u.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${s}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((d) => `  - ${d}`).join(`
`)
      ].join(`
`));
    }
    return () => o.value || l.value || i.value ? _t(t.default({ present: i.value })[0], { ref: (s) => {
      const d = Qn(s);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? r.value = d.firstElementChild : r.value = d), d) : (r.value = void 0, d);
    } }) : null;
  }
});
function Pc(e) {
  const t = Object.keys(e), n = Sl(), l = At(0);
  let o = !1;
  function r() {
    if (o = !0, !kt || n && !n.active) return;
    const i = () => de(t.map((a) => e[a]), () => {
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
      let u = !1, c;
      Object.defineProperty(i, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return u || (u = !0, c = e[a](), o || r()), c;
        }
      });
    }
    return i;
  };
}
const [hn, ph] = /* @__PURE__ */ at("DialogRoot");
var vh = /* @__PURE__ */ be({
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
    const n = e, o = /* @__PURE__ */ cn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), r = M(), i = M(), a = M(!1), { modal: u, unmountOnHide: c } = Rn(n), s = hn(null), d = M(0);
    let p;
    if (s) {
      const v = Symbol("nestedDialog");
      de([o, d], ([g, C]) => s.onNestedOpenChange(v, C + (g ? 1 : 0)), { immediate: !0 }), Pt(() => s.onNestedOpenChange(v, 0));
    }
    const f = ph(kc({
      open: o,
      modal: u,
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
      onNestedOpenChange: (v, g) => {
        p ?? (p = /* @__PURE__ */ new Map()), g > 0 ? p.set(v, g) : p.delete(v);
        let C = 0;
        for (const w of p.values()) C += w;
        d.value = C;
      }
    }, ["contentId"]));
    return Ol("dialog", f, n), (v, g) => ae(v.$slots, "default", {
      open: h(o),
      close: () => o.value = !1
    });
  }
}), hh = vh, mh = /* @__PURE__ */ be({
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
    const n = hn();
    return (l, o) => (b(), W(h($e), Oe(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: o[0] || (o[0] = (r) => h(n).onOpenChange(!1))
    }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), gh = mh;
const yh = "kept", rl = (e) => e.arg === yh, $c = (e) => ({
  ...e,
  transition: null
}), bs = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : $c(e);
}, Tc = {
  name: "show",
  beforeMount(e, t, n, l) {
    rl(t) && Rt.beforeMount(e, t, bs(n), l);
  },
  mounted(e, t, n, l) {
    rl(t) && Rt.mounted(e, t, bs(n), l);
  },
  updated(e, t, n, l) {
    var r;
    const o = ((r = l.dirs) == null ? void 0 : r.some((i) => i.dir === Tc && rl(i))) ?? !1;
    rl(t) ? o ? Rt.updated(e, t, n, l) : Rt.beforeMount(e, t, $c(n), null) : o && Rt.updated(e, {
      ...t,
      value: !0
    }, n, l);
  },
  beforeUnmount(e, t, n, l) {
    rl(t) && Rt.beforeUnmount(e, t, n, l);
  },
  getSSRProps(e) {
    return rl(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, Zr = "focusScope.autoFocusOnMount", Qr = "focusScope.autoFocusOnUnmount", ws = {
  bubbles: !1,
  cancelable: !0
}, Ei = /* @__PURE__ */ new WeakMap();
function bl(e) {
  var o;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Ei.get(e);
  for (let r = n == null ? void 0 : n.parent; r; r = r.parent) if (r.focusLeftAtUnmount !== void 0) return r.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (o = l == null ? void 0 : l.shadowRoot) != null && o.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let r = l; r; r = r.parentElement ?? r.getRootNode().host ?? null) {
    if (r === e) return !1;
    for (let i = Ei.get(r); i; i = i.parent) if (i === n) return !1;
  }
  return !0;
}
function Vo(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function bh(e, { select: t = !1 } = {}) {
  const n = tt();
  for (const l of e)
    if (gt(l, { select: t }), tt() !== n) return !0;
}
function Cs(e, t = Oi(e)) {
  const n = Pi(t, e), l = Pi([...t].reverse(), e);
  return [n, l];
}
function Oi(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const o = l.tagName === "INPUT" && l.type === "hidden";
    return wh(l) || l.hidden || o ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return Ch(t, e).sort((l, o) => l.tabIndex === o.tabIndex ? 0 : l.tabIndex === 0 ? 1 : o.tabIndex === 0 ? -1 : l.tabIndex - o.tabIndex);
}
function wh(e) {
  return !!e.disabled || e.matches(":disabled");
}
function wl(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Ai(e, t) {
  return wl(e) && wl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Ch(e, t) {
  const n = e.filter((o) => wl(o) && o.checked && o.name !== "" && !aa(o, { upTo: t }));
  if (!n.length) return e;
  const l = tt();
  return e.filter((o) => !wl(o) || o === l || n.includes(o) || !n.some((r) => Ai(r, o)));
}
function _h(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((o) => Ai(o, t)));
  const l = wl(t) ? [t] : [];
  return e.filter((o, r) => !wl(o) || o.name === "" ? r > n : aa(o, {}) || !o.checked && l.some((i) => Ai(i, o)) ? !1 : (l.push(o), r > n));
}
function Pi(e, t) {
  for (const n of e) if (!aa(n, { upTo: t })) return n;
}
function aa(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function xh(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function gt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = tt();
    e.focus({ preventScroll: !0 }), e !== n && xh(e) && t && e.select();
  }
}
const Lt = /* @__PURE__ */ kl({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Sh = "dismissableLayer.pointerDownOutside", kh = "dismissableLayer.focusOutside";
function Eh(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Ic(e, t) {
  if (!Eh(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Lt.layersRoot].some((i) => i.contains(t) && !i.contains(e)))
    return !1;
  const o = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || o.indexOf(l) < o.indexOf(n)));
}
function Oh(e, t, n = !0, l = () => !0) {
  const o = M(!1), r = M(() => {
  }), i = /* @__PURE__ */ new WeakMap();
  let a = !1, u = [], c = () => {
  };
  function s() {
    a = !1, c();
    const p = u;
    u = [], p.forEach((f) => f());
  }
  function d(p) {
    a ? u.push(p) : p();
  }
  return Qt((p) => {
    var y;
    if (!kt || !Xe(n)) return;
    const f = ((y = t == null ? void 0 : t.value) == null ? void 0 : y.ownerDocument) ?? globalThis.document, v = () => s(), g = (m) => {
      a && s(), i.set(m, l());
    }, C = async (m) => {
      const _ = m.target;
      if (!(!(t != null && t.value) || !_)) {
        if (!(i.get(m) ?? l())) {
          f.removeEventListener("click", r.value), o.value = !1;
          return;
        }
        if (Ic(t.value, _)) {
          f.removeEventListener("click", r.value), o.value = !1;
          return;
        }
        if (m.target && !o.value) {
          let V = function() {
            na(Sh, e, T);
          };
          var R = V;
          const T = { originalEvent: m };
          if (m.pointerType === "touch") {
            f.removeEventListener("click", r.value), r.value = () => {
              V(), s();
            }, f.addEventListener("click", r.value, { once: !0 }), a = !0, c();
            let z;
            const E = () => {
              window.clearTimeout(z), z = window.setTimeout(s);
            };
            f.addEventListener("click", E, !0), c = () => {
              window.clearTimeout(z), f.removeEventListener("click", E, !0), c = () => {
              };
            };
          } else V();
        } else f.removeEventListener("click", r.value);
        o.value = !1;
      }
    }, w = window.setTimeout(() => {
      f.addEventListener("pointerdown", g, !0), f.addEventListener("pointerdown", C), f.addEventListener("pointercancel", v, !0);
    }, 0);
    p(() => {
      window.clearTimeout(w), f.removeEventListener("pointerdown", g, !0), f.removeEventListener("pointerdown", C), f.removeEventListener("pointercancel", v, !0), f.removeEventListener("click", r.value), a = !1, u = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      Xe(n) && (o.value = !0);
    },
    runAfterTouchPress: d
  };
}
function Ah(e, t, n = !0) {
  const l = M(!1);
  return Qt((o) => {
    var a;
    if (!kt || !Xe(n)) return;
    const r = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, i = async (u) => {
      if (!(t != null && t.value)) return;
      await Ue(), await Ue();
      const c = u.target;
      !t.value || !c || Ic(t.value, c) || u.target && !l.value && na(kh, e, { originalEvent: u });
    };
    r.addEventListener("focusin", i), o(() => r.removeEventListener("focusin", i));
  }), {
    onFocusCapture: () => {
      Xe(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      Xe(n) && (l.value = !1);
    }
  };
}
var Ph = /* @__PURE__ */ be({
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
    }), u = P(() => [...Lt.layersRoot].filter((f) => f.ownerDocument === a.value)), c = P(() => [...Lt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === a.value)), s = P(() => {
      let f = -1;
      return u.value.forEach((v, g) => {
        c.value.includes(v) && (f = g);
      }), !!i.value && u.value.indexOf(i.value) >= f;
    }), d = Oh(async (f) => {
      const v = [...Lt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || v || (l("pointerDownOutside", f), l("interactOutside", f), await Ue(), f.defaultPrevented || l("dismiss"));
    }, i, () => o.value, () => s.value), p = Ah((f) => d.runAfterTouchPress(() => {
      const v = [...Lt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || v || (l("focusOutside", f), l("interactOutside", f), f.defaultPrevented || l("dismiss"));
    }), i);
    return oo(i, "focus", p.onFocusCapture, { capture: !0 }), oo(i, "blur", p.onBlurCapture, { capture: !0 }), Sv("Escape", (f) => {
      !o.value || !i.value || u.value.at(-1) !== i.value || (l("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), l("dismiss")));
    }, { target: () => {
      var f;
      return ((f = a.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), de([
      i,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, v, g], C, w) => {
      if (!(!f || !g) && v) {
        const y = f.ownerDocument;
        dc(y, f), Lt.layersWithOutsidePointerEventsDisabled.add(f), w(() => {
          Lt.layersWithOutsidePointerEventsDisabled.delete(f), fc(y, f);
        });
      }
    }, { immediate: !0 }), de([i, o], ([f, v], g, C) => {
      !f || !v || (Lt.layersRoot.add(f), C(() => {
        Lt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Qt((f) => {
      f(() => {
        i.value && (Lt.layersRoot.delete(i.value), Lt.layersWithOutsidePointerEventsDisabled.delete(i.value));
      });
    }), (f, v) => (b(), W(h($e), {
      ref: h(r),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Zt({ pointerEvents: c.value.length ? s.value ? "auto" : "none" : void 0 }),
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
}), Rc = Ph;
const $h = /* @__PURE__ */ dv(() => M([]));
function Th() {
  const e = $h();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = _s(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = _s(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function _s(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const xs = Symbol("FocusScopeNode");
var Ih = /* @__PURE__ */ be({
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
    const n = e, l = t, { currentRef: o, currentElement: r } = Re(), i = M(null), a = Th(), u = { parent: xn(xs, void 0) };
    xr(xs, u), de(r, (v) => {
      v && Ei.set(v, u);
    }, { immediate: !0 });
    let c;
    const s = /* @__PURE__ */ kl({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const v = r.value, g = i.value;
      if (!n.trapped || s.paused || !v || g === null) return;
      const C = tt();
      if (C && Vo(v, C)) {
        i.value = C;
        return;
      }
      v.contains(g) || gt(v);
    }
    Qt((v) => {
      var A, I;
      if (!kt) return;
      const g = r.value;
      if (!n.trapped) return;
      const C = (g == null ? void 0 : g.ownerDocument) ?? document, w = g ? g.getRootNode() : C;
      let y = [], m;
      function _() {
        y.forEach((J) => J.remove()), y = [];
      }
      function R() {
        const J = tt();
        s.paused || !g || y.length || (J == null ? void 0 : J.tagName) !== "IFRAME" || !Vo(g, J) || (i.value ?? (i.value = J), y = [er("data-reka-focus-scope-guard"), er("data-reka-focus-scope-guard")], g.before(y[0]), g.after(y[1]));
      }
      c = () => s.paused ? _() : R();
      function T() {
        clearTimeout(m), m = setTimeout(R, 0);
      }
      function V(J) {
        const ve = J.target, fe = y.indexOf(ve);
        if (_(), !(s.paused || !g))
          if (fe !== -1 && n.loop) {
            const [K, F] = Cs(g);
            i.value = (fe === 0 ? F : K) ?? i.value, gt(i.value, { select: !0 });
          } else g.contains(ve) ? i.value = ve : gt(i.value, { select: !0 });
      }
      function z(J) {
        if (s.paused || !g) return;
        const ve = J.relatedTarget;
        ve !== null && (g.contains(ve) || gt(i.value, { select: !0 }));
      }
      function E(J) {
        J.some((ve) => ve.removedNodes.length > 0) && d();
      }
      function ne(J) {
        if (s.paused || !g) return;
        const ve = J.composedPath()[0];
        Vo(g, ve) || gt(i.value, { select: !0 });
      }
      w.addEventListener("focusin", V), w.addEventListener("focusout", z), w !== C && C.addEventListener("focusin", ne), (A = C.defaultView) == null || A.addEventListener("blur", T), ((I = tt()) == null ? void 0 : I.tagName) === "IFRAME" && T();
      const H = new MutationObserver(E);
      g && H.observe(g, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var J;
        w.removeEventListener("focusin", V), w.removeEventListener("focusout", z), w !== C && C.removeEventListener("focusin", ne), (J = C.defaultView) == null || J.removeEventListener("blur", T), clearTimeout(m), c = void 0, _(), H.disconnect();
      });
    });
    function p(v, g) {
      const C = new CustomEvent(Zr, ws), w = (y) => l("mountAutoFocus", y);
      v.addEventListener(Zr, w), v.dispatchEvent(C), v.removeEventListener(Zr, w), C.defaultPrevented || (bh(Oi(v), { select: !0 }), tt() === g && gt(v));
    }
    Qt(async (v) => {
      const g = r.value;
      let C = !1;
      if (v(() => {
        C = !0;
      }), await Ue(), !g || C) return;
      n.present !== !1 && a.add(s);
      const w = tt();
      !g.contains(w) && n.present !== !1 && p(g, w), v(() => {
        const m = new CustomEvent(Qr, ws), _ = (R) => {
          l("unmountAutoFocus", R);
        };
        g.addEventListener(Qr, _), u.focusLeftAtUnmount = bl(g), g.dispatchEvent(m), g.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !m.defaultPrevented && !bl(g) && gt(w ?? document.body, { select: !0 }), g.removeEventListener(Qr, _), a.remove(s), g.removeAttribute("data-focus-scope-unmounting"), u.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), de(() => n.present, async (v, g) => {
      if (!kt) return;
      if (v === !1 && g === !0) {
        a.remove(s);
        return;
      }
      if (v !== !0 || g !== !1) return;
      a.add(s), await Ue();
      const C = r.value;
      if (!C) return;
      const w = tt();
      C.contains(w) || p(C, w);
    });
    function f(v) {
      if (!n.loop && !n.trapped || s.paused || v.defaultPrevented) return;
      const g = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, C = tt();
      if (g && C) {
        const w = v.currentTarget, y = Oi(w), [m, _] = Cs(w, y);
        if (!(m && _))
          C === w && v.preventDefault();
        else {
          const T = v.shiftKey ? [...y].reverse() : y;
          Pi(_h(T, C), w) || (v.preventDefault(), n.loop && gt(v.shiftKey ? _ : m, { select: !0 }));
        }
      }
    }
    return (v, g) => (b(), W(h($e), {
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
}), Fc = Ih;
function Rh(e) {
  return e ? "open" : "closed";
}
const qc = /* @__PURE__ */ new WeakMap(), Fh = /* @__PURE__ */ new WeakSet();
function qh(e, t) {
  if (Fh.delete(e)) return;
  const n = tt();
  n && t && Vo(t, n) || qc.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function Mc(e) {
  return qc.get(e) ?? void 0;
}
function tr(e) {
  return [Mc(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var Mh = /* @__PURE__ */ be({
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
    const n = e, l = t, o = hn(), { forwardRef: r, currentElement: i } = Re();
    return Ec(o, i), Oc(o, i), o.titleId || (o.titleId = dn(void 0, "reka-dialog-title")), o.descriptionId || (o.descriptionId = dn(void 0, "reka-dialog-description")), Ye(() => {
      o.contentElement = i;
    }), de(o.open, (a) => {
      a && kt && qh(o, i.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), $t(() => {
      o.contentElement === i && (o.contentElement = At());
    }), (a, u) => (b(), W(h(Fc), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: u[5] || (u[5] = (c) => l("openAutoFocus", c)),
      onUnmountAutoFocus: u[6] || (u[6] = (c) => l("closeAutoFocus", c))
    }, {
      default: $(() => [N(h(Rc), Oe({
        id: h(o).contentId,
        ref: h(r),
        as: e.as,
        "as-child": e.asChild,
        present: h(o).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": h(o).descriptionId,
        "aria-labelledby": h(o).titleId,
        "data-state": h(Rh)(h(o).open.value),
        "data-nested-dialog-open": h(o).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": h(o).nestedOpenDialogCount.value }
      }, a.$attrs, {
        onDismiss: u[0] || (u[0] = (c) => h(o).onOpenChange(!1)),
        onEscapeKeyDown: u[1] || (u[1] = (c) => l("escapeKeyDown", c)),
        onFocusOutside: u[2] || (u[2] = (c) => l("focusOutside", c)),
        onInteractOutside: u[3] || (u[3] = (c) => l("interactOutside", c)),
        onPointerDownOutside: u[4] || (u[4] = (c) => l("pointerDownOutside", c))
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
}), Dc = Mh, Dh = /* @__PURE__ */ be({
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
    const n = e, l = t, o = hn(), r = oa(!1);
    de([
      () => n.present,
      o.overlayPresent,
      o.open
    ], ([d, p, f]) => {
      d ? p ? r.value = !0 : f && (r.value = !1) : r.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const i = Pr(l), { forwardRef: a, currentElement: u } = Re(), c = P(() => o.open.value && n.present ? u.value : void 0);
    Qv(c);
    const s = P(() => {
      const { present: d, ...p } = n;
      return p;
    });
    return de(() => n.present, (d, p) => {
      !d && p && !bl(o.contentElement.value ?? null) && gt(tr(o));
    }), (d, p) => (b(), W(Dc, Oe({
      ...s.value,
      ...h(i)
    }, {
      ref: h(a),
      present: e.present,
      "trap-focus": h(o).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: p[0] || (p[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), h(bl)(f.target) || h(gt)(h(tr)(h(o))));
      }),
      onPointerDownOutside: p[1] || (p[1] = (f) => {
        const v = f.detail.originalEvent, g = v.button === 0 && v.ctrlKey === !0;
        (v.button === 2 || g) && f.preventDefault();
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
}), Vh = Dh, Lh = /* @__PURE__ */ be({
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
    const n = e, o = Pr(t);
    Re();
    const r = hn(), i = M(!1), a = M(!1), u = P(() => {
      const { present: c, ...s } = n;
      return s;
    });
    return de(() => n.present, (c, s) => {
      !c && s && (!i.value && !bl(r.contentElement.value ?? null) && gt(tr(r)), i.value = !1, a.value = !1);
    }), (c, s) => (b(), W(Dc, Oe({
      ...u.value,
      ...h(o)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: s[0] || (s[0] = (d) => {
        d.defaultPrevented || (!i.value && !h(bl)(d.target) && h(gt)(h(tr)(h(r))), d.preventDefault()), i.value = !1, a.value = !1;
      }),
      onInteractOutside: s[1] || (s[1] = (d) => {
        d.defaultPrevented || (i.value = !0, d.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const p = d.target;
        [h(r).triggerElement.value, h(Mc)(h(r))].some((v) => v == null ? void 0 : v.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && a.value && d.preventDefault();
      })
    }), {
      default: $(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Bh = Lh, Nh = /* @__PURE__ */ be({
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
    const n = e, l = t, o = hn(), r = Pr(l), { forwardRef: i } = Re(), a = P(() => n.forceMount || !o.unmountOnHide.value), u = P(() => !n.forceMount && !o.unmountOnHide.value), c = P(() => u.value ? "kept" : null), s = P(() => o.modal.value ? Vh : Bh);
    return (d, p) => (b(), W(h(vo), {
      present: h(o).open.value,
      "force-mount": a.value
    }, {
      default: $(({ present: f }) => [wt((b(), W(Cr(s.value), Oe({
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
        h(Tc),
        u.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), jh = Nh, Uh = /* @__PURE__ */ be({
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
    const t = e, n = hn(), l = oa(t.present);
    return de(() => t.present, (o) => l.value = o), de(() => t.present || n.open.value, (o) => n.overlayPresent.value = o, { immediate: !0 }), Pt(() => n.overlayPresent.value = !1), Re(), (o, r) => (b(), W(h($e), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": h(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: r[0] || (r[0] = We(() => {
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
}), Hh = Uh, Kh = /* @__PURE__ */ be({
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
    const t = e, n = hn(), { forwardRef: l } = Re(), o = P(() => t.forceMount || !n.unmountOnHide.value);
    return (r, i) => {
      var a;
      return (a = h(n)) != null && a.modal.value ? (b(), W(h(vo), {
        key: 0,
        present: h(n).open.value,
        "force-mount": o.value
      }, {
        default: $(({ present: u }) => [wt(N(Hh, Oe(r.$attrs, {
          ref: h(l),
          as: e.as,
          "as-child": e.asChild,
          present: o.value ? u : !0
        }), {
          default: $(() => [ae(r.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Rt, e.forceMount || h(n).unmountOnHide.value || u]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : Q("v-if", !0);
    };
  }
}), zh = Kh, Wh = /* @__PURE__ */ be({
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
    const t = e, n = El({}), l = P(() => {
      var r;
      return t.to ?? ((r = n.teleportTo) == null ? void 0 : r.value) ?? "body";
    }), o = /* @__PURE__ */ cc();
    return Ol("portal", t, t), (r, i) => h(o) || e.forceMount ? (b(), W(ff, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(r.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Q("v-if", !0);
  }
}), Vc = Wh, Gh = /* @__PURE__ */ be({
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
    return (n, l) => (b(), W(h(Vc), Zn(Fn(t)), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Jh = Gh, Yh = /* @__PURE__ */ be({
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
    const t = e, n = hn();
    return xc(n, "titleId"), Re(), (l, o) => (b(), W(h($e), Oe(t, { id: h(n).titleId }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Ss = Yh;
const $r = "data-reka-collection-item", Lc = `[${$r}]`, $i = "data-disabled";
function Xh(e) {
  return e.getAttribute($i) !== "";
}
function Zh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute($r) || n.querySelector(Lc))) return !0;
  }
  return !1;
}
function Qh(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let ks, So = !1;
function em(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== ks && (ks = t, So = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), o = new t(() => {
      });
      o.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const r = o.takeRecords();
      o.disconnect(), So = r.length === 1 && r[0].addedNodes.length === 1;
    } catch {
      So = !1;
    }
  return So ? t : void 0;
}
function tm(e, t) {
  let n = null, l = [], o = null, r = !1, i = null, a, u = null;
  function c() {
    n = null, o = null, l = [];
  }
  function s() {
    if (c(), u) {
      try {
        i.disconnect();
      } catch {
      }
      u = null;
    }
  }
  function d(g) {
    for (let C = 0; C < g.length; C++) {
      const w = g[C];
      if (w.type === "attributes") {
        if (w.attributeName === $i) {
          o = null;
          continue;
        }
      } else if (!Zh(w.addedNodes) && !Qh(w.removedNodes)) continue;
      c();
      return;
    }
  }
  function p(g) {
    const C = Ie(e.value), w = g.querySelectorAll(Lc), y = [];
    for (let m = 0; m < w.length; m++) C.has(w[m]) && y.push(w[m]);
    if (r = y.length === C.size, r) l = y;
    else {
      const m = new Set(y);
      l = [];
      for (const _ of C.keys()) m.has(_) || l.push(_);
      for (let _ = 0; _ < y.length; _++) l.push(y[_]);
    }
    n = l.map((m) => /* @__PURE__ */ kl(C.get(m))), o = null;
  }
  function f() {
    const g = [];
    for (let C = 0; C < l.length; C++) Xh(l[C]) && g.push(n[C]);
    return g;
  }
  function v(g = !1) {
    const C = t.value;
    if (!C)
      return u && s(), [];
    const w = e.value.size, y = em(C);
    if (!y) {
      u && s(), p(C);
      const m = g ? n : f();
      return c(), m;
    }
    if (u !== C || a !== y)
      s(), a !== y && (i = new y(d), a = y), i.observe(C, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [$r, $i]
      }), u = C;
    else {
      const m = i.takeRecords();
      m.length && d(m);
    }
    return (!n || n.length !== w) && p(C), g ? n.slice() : r ? (o ?? (o = f())).slice() : f();
  }
  return {
    getItems: v,
    invalidate: c,
    reset: s
  };
}
function Bc() {
  const e = M(/* @__PURE__ */ new Map()), t = M(), n = tm(e, t), l = (c, s = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (s || d.ref.dataset.disabled !== "") ? d : void 0;
  }, o = /* @__PURE__ */ be({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: s, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = In();
      return de(f, () => {
        t.value = f.value, n.reset();
      }), Pt(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => _t(vs, {
        ref: p,
        ...d
      }, s);
    }
  });
  function r(c, s) {
    let d;
    function p() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function f() {
      const v = c.value ?? void 0;
      v !== d && (p(), v && (d = fi(v), e.value.set(d, {
        ref: v,
        get value() {
          return s();
        }
      }), n.invalidate()));
    }
    Ye(f), Pn(f), Pt(p);
  }
  const i = /* @__PURE__ */ be({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: s, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = In();
      return Qt((v) => {
        if (f.value) {
          const g = fi(f.value);
          e.value.set(g, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), v(() => {
            e.value.delete(g), n.invalidate();
          });
        }
      }), () => _t(vs, {
        ...d,
        [$r]: "",
        ref: p
      }, s);
    }
  }), a = P(() => Array.from(e.value.values())), u = P(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: r,
    api: {
      getItems: n.getItems,
      getItem: l,
      reactiveItems: a,
      itemMapSize: u,
      CollectionSlot: o,
      CollectionItem: i
    }
  };
}
function nm(e) {
  return xn(`${e}CollectionProvider`) ?? Bc();
}
function sa(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let o;
  if (n) {
    o = Bc(), xr(l, o);
    const { order: d } = o;
    uo(d.reset);
  } else o = nm(t);
  const { getItems: r, getItem: i, reactiveItems: a, itemMapSize: u, CollectionSlot: c, CollectionItem: s } = o.api;
  return {
    getItems: r,
    getItem: i,
    reactiveItems: a,
    itemMapSize: u,
    CollectionSlot: c,
    CollectionItem: s
  };
}
const Es = /* @__PURE__ */ new Set();
var Nc = class {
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
      const n = t ?? Es, l = e ?? Es;
      for (const o of n) l.has(o) || this.flip(o, !1);
      for (const o of l) n.has(o) || this.flip(o, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function lm(e) {
  return jc(new Nc(!1), e);
}
function jc(e, t, n) {
  const l = Sl();
  return e.pending = () => {
    let o = !1;
    const r = () => de(t, (i) => {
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
var Uc = class {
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
function om(e, t) {
  const n = new Uc(e);
  return Sl() && uo(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var rm = /* @__PURE__ */ be({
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
    return (l, o) => (b(), W(h($e), {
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
}), im = rm, am = /* @__PURE__ */ be({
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
    const t = e, { primitiveElement: n, currentElement: l } = In(), o = P(() => t.checked ?? t.value);
    return de(o, (r, i) => {
      if (!l.value) return;
      const a = l.value, u = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(u, c).set;
      if (d && r !== i) {
        const p = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(a, r ?? ""), a.dispatchEvent(p), a.dispatchEvent(f);
      }
    }, { flush: "post" }), (r, i) => (b(), W(im, Oe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...r.$attrs
    }, { as: "input" }), null, 16));
  }
}), Os = am, sm = /* @__PURE__ */ be({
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
    return (o, r) => n.value ? (b(), W(Os, Oe({ key: e.name }, {
      ...t,
      ...o.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (b(!0), O(ce, { key: 1 }, Ve(l.value, (i) => (b(), W(Os, Oe({ key: i.name }, { ref_for: !0 }, {
      ...t,
      ...o.$attrs
    }, {
      name: i.name,
      value: i.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), ua = sm;
function Lo(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => sl(l, t, n)) : sl(e, t, n);
}
function sl(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Sn(e, t);
}
const um = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Bo(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!um.has(l) || n && !_n(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [r, i] of e) if (!Bo(r, t, n) || !Bo(i, t, n)) return !1;
    return !0;
  }
  const o = l === "[object Object]" ? Object.values(e) : e;
  for (const r of o) if (!Bo(r, t, n)) return !1;
  return !0;
}
function As(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !_n(e)) return;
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
      return Bo(e, /* @__PURE__ */ new Set(), n) ? `h:${_i(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var cm = class {
  constructor(e, t) {
    Tt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Tt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !kt) return;
    const n = this.selector = new Nc(!0);
    jc(n, () => this.modelKeys(), (o) => {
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
      const l = As(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new Uc(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Lo(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Lo(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = As(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), Lo(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const dm = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function fm(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function pm(e, t, n) {
  const l = fm(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return dm[l];
}
const [Tr, vm] = /* @__PURE__ */ at("ListboxRoot"), [hm, Hc] = /* @__PURE__ */ at("ListboxHighlightScroll");
var mm = /* @__PURE__ */ be({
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
    const l = e, o = n, { multiple: r, max: i, highlightOnHover: a, loop: u, orientation: c, disabled: s, selectionBehavior: d, dir: p } = Rn(l), { getItems: f, getItem: v } = sa({ isProvider: !0 }), { handleTypeaheadSearch: g } = uh(), { primitiveElement: C, currentElement: w } = In(), y = eh(), m = ra(p), _ = hm(null);
    Hc({
      suppressHighlightScroll: M(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const R = ia(w), T = M(), V = M(!1), z = M(!0), E = /* @__PURE__ */ cn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (r.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), ne = new cm(() => E.value, l.by), H = Pc({ modelValue: () => E.value });
    function A(B) {
      return !r.value || !i.value || B.length <= i.value ? !1 : (o("invalid", B[i.value]), !0);
    }
    function I(B) {
      if (l.multiple) {
        const te = Array.isArray(E.value) ? [...E.value] : [], re = te.findIndex((pe) => sl(pe, B, l.by));
        if (l.selectionBehavior === "toggle" && re === -1 && A([...te, B])) return !1;
        V.value = !0, l.selectionBehavior === "toggle" ? (re === -1 ? te.push(B) : te.splice(re, 1), E.value = te) : (E.value = [B], T.value = B);
      } else
        V.value = !0, l.selectionBehavior === "toggle" && sl(E.value, B, l.by) ? E.value = void 0 : E.value = B;
      return setTimeout(() => {
        V.value = !1;
      }, 1), !0;
    }
    const J = M(null), ve = lm(() => J.value), fe = M(null), K = M(!1), F = M(!1);
    let le = 0, j;
    const _e = /* @__PURE__ */ Mo(), Ae = /* @__PURE__ */ Mo(), Ze = /* @__PURE__ */ Mo();
    function Ne() {
      return f().map((B) => B.ref);
    }
    function Pe(B, te = !0, re) {
      if (!B) return;
      J.value = B;
      const pe = (_ == null ? void 0 : _.suppressHighlightScroll.value) ?? !1;
      (re ?? z.value) && (pe ? J.value.focus({ preventScroll: !0 }) : J.value.focus()), pe ? _ == null || _.onHighlightScrollRequest(te ? () => {
        const Te = J.value;
        Te != null && Te.isConnected && Te.scrollIntoView({ block: "nearest" });
      } : void 0) : te && J.value.scrollIntoView({ block: "nearest" });
      const ke = v(B);
      o("highlight", ke);
    }
    function Je() {
      le++, j = void 0;
    }
    function Ce(B) {
      var Vt;
      if (le !== B) return;
      const te = j;
      if (!te || te.token !== B) return;
      j = void 0;
      const re = w.value, pe = tt(), ke = !pe || pe === document.body || pe === document.documentElement, Te = !!te.activeElement && te.selectedElement.contains(te.activeElement);
      if (K.value || s.value || !z.value || !(re != null && re.isConnected) || !ke || !Te || te.selectedElement.isConnected || J.value && J.value !== te.selectedElement) return;
      const Fe = f(), Ke = te.candidates.findIndex((U) => U.ref === te.selectedElement);
      if (Ke === -1) return;
      (fe.value === te.selectedElement || !((Vt = fe.value) != null && Vt.isConnected)) && (fe.value = null);
      const Qe = (U) => {
        const L = Fe.find((k) => sl(k.value, U.value, l.by));
        return L != null && L.ref.isConnected ? L : void 0;
      }, je = [...te.candidates.slice(Ke + 1), ...te.candidates.slice(0, Ke).reverse()];
      let it;
      for (const U of je) {
        const L = Qe(U);
        if (L) {
          it = L;
          break;
        }
      }
      it && Pe(it.ref);
    }
    function we(B, te) {
      const re = ++le;
      j = void 0;
      const pe = tt(), ke = !!pe && B.contains(pe), Te = ke && !K.value && !s.value && z.value && (B != null && B.isConnected) ? f(!0) : [], Fe = ke && Te.some((Qe) => Qe.ref === B) ? {
        token: re,
        selectedElement: B,
        candidates: Te.map((Qe) => ({
          ref: Qe.ref,
          value: Qe.value
        })),
        activeElement: pe
      } : void 0;
      if (!te()) {
        le === re && (j = void 0, Pe(B));
        return;
      }
      if (le !== re) return;
      const Ke = tt() !== pe;
      Ke || Pe(B), Fe && !Ke && le === re && (j = Fe, Ue(() => Ce(re)));
    }
    function De(B, te = {}) {
      const re = te.focus === !1 ? !1 : void 0;
      if (K.value) Ze.trigger({
        value: B,
        focus: re
      });
      else {
        const pe = f().find((ke) => sl(ke.value, B, l.by));
        pe && Pe(pe.ref, !0, re);
      }
    }
    function Ot(B) {
      if (J.value && J.value.isConnected) {
        if (B.ctrlKey || B.metaKey || B.altKey) return;
        B.preventDefault(), B.stopPropagation(), F.value || J.value.click();
      }
    }
    function ot(B) {
      if (z.value) {
        if (V.value = !0, K.value) Ae.trigger(B);
        else {
          const te = B.altKey || B.ctrlKey || B.metaKey;
          if (te && B.key === "a" && r.value) {
            const re = f(), pe = re.map((Te) => Te.value);
            B.preventDefault(), A(pe) || (E.value = [...pe]);
            const ke = re.at(-1);
            ke && Pe(ke.ref);
          } else if (!te && B.key.length === 1) {
            const re = g(B.key, f());
            re && Pe(re);
          }
        }
        setTimeout(() => {
          V.value = !1;
        }, 1);
      }
    }
    function x() {
      F.value = !0;
    }
    function S() {
      Ue(() => {
        F.value = !1;
      });
    }
    function q() {
      Ue(() => {
        const B = new KeyboardEvent("keydown", { key: "PageUp" });
        ie(B);
      });
    }
    function Z(B) {
      Je();
      const te = J.value;
      te != null && te.isConnected && (fe.value = te), J.value = null, o("leave", B);
    }
    async function Y(B) {
      const te = B.relatedTarget || B.target;
      await Ue();
      const re = w.value;
      J.value && re && !re.contains(te) && !re.contains(tt()) && Z(B);
    }
    function G(B) {
      var re, pe;
      Je();
      const te = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((re = B.currentTarget) == null || re.dispatchEvent(te), o("entryFocus", te), !te.defaultPrevented)
        if (fe.value) Pe(fe.value);
        else {
          const ke = (pe = Ne()) == null ? void 0 : pe[0];
          Pe(ke);
        }
    }
    function se(B) {
      const te = f(!0).map((Te) => Te.ref), re = B === "next" ? te.at(-1) : te[0];
      if (!re) return !1;
      const pe = Number(re.getAttribute("aria-posinset")), ke = Number(re.getAttribute("aria-setsize"));
      return B === "next" ? pe === ke : pe === 1;
    }
    function ie(B) {
      const te = pm(B, c.value, m.value);
      if (!te) return;
      let re = Ne();
      if (J.value) {
        if (te === "last") re.reverse();
        else if (te === "prev" || te === "next") {
          te === "prev" && re.reverse();
          const pe = re.indexOf(J.value), ke = u.value && pe === re.length - 1;
          if (ke && K.value) {
            if (se(te)) {
              const Te = te === "next" ? y.HOME : y.END;
              return Ae.trigger(new KeyboardEvent("keydown", {
                key: Te,
                shiftKey: B.shiftKey
              }));
            }
            re = [];
          } else re = ke ? re.slice(0, 1) : re.slice(pe + 1);
        }
        oe(B, re[0]);
      }
      if (re.length) {
        const pe = !J.value && te === "prev" ? re.length - 1 : 0;
        Pe(re[pe]);
      }
      if (K.value) return Ae.trigger(B);
    }
    function oe(B, te) {
      var pe, ke, Te;
      if (!(K.value || l.selectionBehavior !== "replace" || !r.value || !Array.isArray(E.value) || (B.altKey || B.ctrlKey || B.metaKey) && !B.shiftKey) && B.shiftKey) {
        const Fe = f().filter((je) => je.ref.dataset.disabled !== "");
        let Ke = (pe = Fe.find((je) => je.ref === te)) == null ? void 0 : pe.value;
        if (B.key === y.END ? Ke = (ke = Fe.at(-1)) == null ? void 0 : ke.value : B.key === y.HOME && (Ke = (Te = Fe[0]) == null ? void 0 : Te.value), Ke === void 0 || T.value === void 0) return;
        const Qe = rv(Fe.map((je) => je.value), T.value, Ke);
        A(Qe) || (E.value = Qe);
      }
    }
    function X(B, te = !0) {
      return me(B, te, !1);
    }
    async function me(B, te, re, pe) {
      if (kt && (await Ue(), !(pe != null && pe())))
        if (K.value) _e.trigger({
          event: B,
          scroll: te,
          keepFocus: re,
          isStale: pe
        });
        else {
          const ke = Ne(), Te = ke.find((Ke) => Ke.dataset.state === "checked"), Fe = te ? void 0 : !1;
          Te ? Pe(Te, te, Fe) : ke.length && Pe(ke[0], te, Fe);
        }
    }
    let ue = !1, ge = 0;
    de(E, () => {
      var B;
      if (!V.value) {
        const te = ue;
        ue = !0;
        const re = te && !!l.keepFocusOnValueChange && !((B = w.value) != null && B.contains(tt())), pe = l.keepFocusOnValueChange ? ++ge : void 0, ke = pe === void 0 ? void 0 : () => pe !== ge;
        Ue(() => {
          ke != null && ke() || me(void 0, te && !re, re, ke);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: J,
      highlightItem: De,
      highlightFirstItem: q,
      highlightSelected: X,
      getItems: f
    });
    const he = vm({
      modelValue: E,
      onValueChange: I,
      onSelection: we,
      multiple: r,
      max: i,
      exceedsMax: A,
      orientation: c,
      dir: m,
      disabled: s,
      highlightOnHover: a,
      loop: u,
      highlightedElement: J,
      highlight: ve,
      selection: ne,
      isVirtual: K,
      virtualFocusHook: _e,
      virtualKeydownHook: Ae,
      virtualHighlightHook: Ze,
      by: l.by,
      firstValue: T,
      selectionBehavior: d,
      focusable: z,
      onLeave: Z,
      onEnter: G,
      changeHighlight: Pe,
      onKeydownEnter: Ot,
      onKeydownNavigation: ie,
      onKeydownTypeAhead: ot,
      onCompositionStart: x,
      onCompositionEnd: S,
      highlightFirstItem: q
    });
    return Ol("listbox", he, l, w), (B, te) => (b(), W(h($e), {
      ref_key: "primitiveElement",
      ref: C,
      as: e.as,
      "as-child": e.asChild,
      dir: h(m),
      "data-disabled": h(s) ? "" : void 0,
      onPointerleave: Z,
      onFocusout: Y
    }, {
      default: $(() => [ae(B.$slots, "default", Zn(Fn(h(H)()))), h(R) && e.name ? (b(), W(h(ua), {
        key: 0,
        name: e.name,
        value: h(E),
        disabled: h(s),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : Q("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), gm = mm, ym = /* @__PURE__ */ be({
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
    const { CollectionSlot: t } = sa(), n = Tr(), l = uc(!1, 10), o = P(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (r, i) => (b(), W(h(t), null, {
      default: $(() => [N(h($e), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: o.value,
        "aria-orientation": h(n).orientation.value,
        "aria-multiselectable": !!h(n).multiple.value,
        "data-orientation": h(n).orientation.value,
        onMousedown: i[0] || (i[0] = We((a) => l.value = !0, ["left"])),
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
}), bm = ym, wm = /* @__PURE__ */ be({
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
    const n = e, o = /* @__PURE__ */ cn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), r = Tr(), { primitiveElement: i, currentElement: a } = In(), u = P(() => n.disabled || r.disabled.value || !1), c = M();
    Ku(() => {
      var m;
      return c.value = (m = r.highlightedElement.value) == null ? void 0 : m.id;
    }), Ye(() => {
      r.focusable.value = !1, setTimeout(() => {
        var m;
        n.autoFocus && ((m = a.value) == null || m.focus());
      }, 1);
    }), $t(() => {
      r.focusable.value = !0;
    });
    const { isComposing: s, shouldDeferInput: d, handleCompositionStart: p, handleCompositionUpdate: f, handleCompositionEnd: v } = vc((m) => {
      o.value = m.target.value, r.onCompositionEnd(), r.highlightFirstItem();
    });
    function g() {
      r.onCompositionStart(), p();
    }
    function C(m) {
      d.value || (o.value = m.target.value, r.highlightFirstItem());
    }
    function w(m) {
      s.value || (m.preventDefault(), r.onKeydownNavigation(m));
    }
    function y(m) {
      s.value || r.onKeydownEnter(m);
    }
    return (m, _) => (b(), W(h($e), {
      ref_key: "primitiveElement",
      ref: i,
      as: e.as,
      "as-child": e.asChild,
      value: h(o),
      disabled: u.value ? "" : void 0,
      "data-disabled": u.value ? "" : void 0,
      "aria-disabled": u.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [vt(w, [
        "down",
        "up",
        "home",
        "end"
      ]), vt(y, ["enter"])],
      onInput: C,
      onCompositionstart: g,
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
}), Cm = wm;
const [x1, _m] = /* @__PURE__ */ at("ListboxGroup");
var xm = /* @__PURE__ */ be({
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
    const t = e, n = _m({ id: dn(void 0, "reka-listbox-group") });
    return (l, o) => (b(), W(h($e), Oe({ role: "group" }, t, { "aria-labelledby": h(n).id }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Sm = xm;
const km = "listbox.select", [Em, Om] = /* @__PURE__ */ at("ListboxItem");
var Am = /* @__PURE__ */ be({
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
    const n = e, l = t, o = dn(void 0, "reka-listbox-item"), { CollectionItem: r } = sa(), { forwardRef: i, currentElement: a } = Re(), u = Tr();
    bc(u, n, a);
    const c = P(u.highlight ? om(u.highlight, () => a.value) : () => a.value != null && a.value === u.highlightedElement.value), s = u.selection, d = s == null ? void 0 : s.createHold();
    d && uo(() => d.release());
    const p = P(() => s ? s.isSelected(n.value, d) : Lo(u.modelValue.value, n.value, u.by)), f = P(() => u.disabled.value || n.disabled);
    Pt(() => {
      !u.isVirtual.value && u.highlightedElement.value === a.value && (u.highlightedElement.value = null);
    });
    async function v(C) {
      if (l("select", C), C != null && C.defaultPrevented) return;
      const w = a.value;
      w && !f.value && C && u.onSelection(w, () => u.onValueChange(n.value));
    }
    function g(C) {
      const w = {
        originalEvent: C,
        value: n.value
      };
      na(km, v, w);
    }
    return Om({ isSelected: p }), (C, w) => (b(), W(h(r), { value: e.value }, {
      default: $(() => [ea([
        c.value,
        p.value,
        f.value,
        h(u).focusable.value,
        ...Object.entries(C.$attrs).flat()
      ], () => N(h($e), Oe({ id: h(o) }, C.$attrs, {
        ref: h(i),
        role: "option",
        tabindex: h(u).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": p.value,
        "aria-disabled": f.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: f.value ? "" : void 0,
        "data-disabled": f.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": p.value ? "checked" : "unchecked",
        onClick: g,
        onKeydown: vt(We(g, ["prevent"]), ["space"]),
        onPointermove: w[0] || (w[0] = () => {
          h(u).highlightedElement.value !== h(a) && h(u).highlightOnHover.value && h(u).changeHighlight(h(a), !1, !1);
        })
      }), {
        default: $(() => [ae(C.$slots, "default", { selected: p.value })]),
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
      ]), w, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), Pm = Am, $m = /* @__PURE__ */ be({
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
    const { forwardRef: t } = Re(), n = Em();
    return (l, o) => (b(), W(h(vo), { present: e.forceMount || h(n).isSelected.value }, {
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
}), Tm = $m;
const Kc = /* @__PURE__ */ at("PopperRoot"), Ps = /* @__PURE__ */ new Map();
function zc(e) {
  let t = Ps.get(e);
  return t || (t = /* @__PURE__ */ at(`PopperRoot (${e})`), Ps.set(e, t)), t;
}
function Wc(e) {
  return (e ? zc(e) : Kc)[0]();
}
function Im(e, t) {
  Kc[1](e), t && zc(t)[1](e);
}
var Rm = /* @__PURE__ */ be({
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
    const t = e, { forwardRef: n, currentElement: l } = Re(), o = Wc(t.scope);
    return Zi(() => {
      o.onAnchorChange(t.reference ?? l.value);
    }), (r, i) => (b(), W(h($e), {
      ref: h(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: $(() => [ae(r.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Fm = Rm;
const [S1, qm] = /* @__PURE__ */ at("PopperContent");
function Mm(e) {
  return e !== null;
}
function Dm(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var w, y, m;
      const { placement: n, rects: l, middlewareData: o } = t, i = ((w = o.arrow) == null ? void 0 : w.centerOffset) !== 0, a = i ? 0 : e.arrowWidth, u = i ? 0 : e.arrowHeight, [c, s] = Ti(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[s], p = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[s], f = (((y = o.arrow) == null ? void 0 : y.x) ?? 0) + a / 2, v = (((m = o.arrow) == null ? void 0 : m.y) ?? 0) + u / 2;
      let g = "", C = "";
      return c === "bottom" ? (g = i ? d : `${f}px`, C = `${-u}px`) : c === "top" ? (g = i ? d : `${f}px`, C = `${l.floating.height + u}px`) : c === "right" ? (g = `${-u}px`, C = i ? p : `${v}px`) : c === "left" && (g = `${l.floating.width + u}px`, C = i ? p : `${v}px`), { data: {
        x: g,
        y: C
      } };
    }
  };
}
function Ti(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Vm = ["top", "right", "bottom", "left"], Jn = Math.min, kn = Math.max, nr = Math.round, ko = Math.floor, En = (e) => ({
  x: e,
  y: e
}), Lm = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ca(e, t, n) {
  return kn(e, Jn(t, n));
}
function fn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Yn(e) {
  return e.split("-")[0];
}
function Al(e) {
  return e.split("-")[1];
}
function da(e) {
  return e === "x" ? "y" : "x";
}
function lr(e) {
  return e === "y" ? "height" : "width";
}
function Nt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function fa(e) {
  return da(Nt(e));
}
function Bm(e, t, n) {
  n === void 0 && (n = !1);
  const l = Al(e), o = fa(e), r = lr(o);
  let i = o === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[r] > t.floating[r] && (i = or(i)), [i, or(i)];
}
function Nm(e) {
  const t = or(e);
  return [Ii(e), t, Ii(t)];
}
function Ii(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function jm(e, t, n) {
  return Nt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Um(e, t, n, l) {
  const o = Al(e);
  let r = jm(e, n === "start", l);
  return o && (r = r.map((i) => i + "-" + o), t && (r = r.concat(r.map(Ii)))), r;
}
function or(e) {
  const t = Yn(e);
  return Lm[t] + e.slice(t.length);
}
function Hm(e) {
  var t, n, l, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function Gc(e) {
  return typeof e != "number" ? Hm(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function rr(e) {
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
function $s(e, t, n) {
  let {
    reference: l,
    floating: o
  } = e;
  const r = Nt(t), i = fa(t), a = lr(r), u = lr(i), c = Yn(t), s = Al(t), d = l[u] / 2 - o[u] / 2;
  return {
    [r]: c === "top" || c === "left" ? l[r] - o[a] : l[r] + l[a],
    [i]: l[i] + l[u] / 2 - o[u] / 2 + (s ? d * (s === "end" ? 1 : -1) * (n && r === "y" ? -1 : 1) : 0)
  };
}
async function Km(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: l,
    y: o,
    platform: r,
    rects: i,
    elements: a,
    strategy: u
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: s = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = fn(t, e), v = Gc(f), C = a[p ? d === "floating" ? "reference" : "floating" : d], w = rr(await r.getClippingRect({
    element: (n = await (r.isElement == null ? void 0 : r.isElement(C))) == null || n ? C : C.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: s,
    strategy: u
  })), y = d === "floating" ? {
    x: l,
    y: o,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, m = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(a.floating)), _ = rr(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: y,
    offsetParent: m,
    strategy: u
  }) : y), R = y.width ? _.width / y.width : 0, T = y.height ? _.height / y.height : 0, V = await (r.isElement == null ? void 0 : r.isElement(m)) && await (r.getScale == null ? void 0 : r.getScale(m)) || {
    x: R || T || 1,
    y: T || R || 1
  };
  return {
    top: (w.top - _.top + v.top) / V.y,
    bottom: (_.bottom - w.bottom + v.bottom) / V.y,
    left: (w.left - _.left + v.left) / V.x,
    right: (_.right - w.right + v.right) / V.x
  };
}
const zm = 50, Wm = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: Km
  }, u = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let c = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: s,
    y: d
  } = $s(c, l, u), p = l, f = 0;
  const v = {};
  for (let g = 0; g < r.length; g++) {
    const C = r[g];
    if (!C)
      continue;
    const {
      name: w,
      fn: y
    } = C, {
      x: m,
      y: _,
      data: R,
      reset: T
    } = await y({
      x: s,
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
    s = m ?? s, d = _ ?? d, v[w] = {
      ...v[w],
      ...R
    }, T && f < zm && (f++, typeof T == "object" && (T.placement && (p = T.placement), T.rects && (c = T.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : T.rects), {
      x: s,
      y: d
    } = $s(c, p, u)), g = -1);
  }
  return {
    x: s,
    y: d,
    placement: p,
    strategy: o,
    middlewareData: v
  };
}, Gm = (e) => ({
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
      padding: u = 0
    } = fn(e, t) || {};
    if (a == null)
      return {};
    const c = Gc(u), s = fa(n), d = lr(s), p = await o.getDimensions(a), f = s === "y", v = f ? "top" : "left", g = f ? "bottom" : "right", C = f ? "clientHeight" : "clientWidth", w = l.reference[d] + l.reference[s] - t[s] - l.floating[d], y = t[s] - l.reference[s], m = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a));
    let _ = m ? m[C] : 0;
    (!_ || !await (o.isElement == null ? void 0 : o.isElement(m))) && (_ = r.floating[C] || l.floating[d]);
    const R = w / 2 - y / 2, T = _ / 2 - p[d] / 2 - 1, V = Jn(c[v], T), z = Jn(c[g], T), E = _ - p[d] - z, ne = _ / 2 - p[d] / 2 + R, H = ca(V, ne, E), A = !i.arrow && Al(n) != null && ne !== H && l.reference[d] / 2 - (ne < V ? V : z) - p[d] / 2 < 0, I = A ? ne < V ? ne - V : ne - E : 0;
    return {
      [s]: t[s] + I,
      data: {
        [s]: H,
        centerOffset: ne - H - I,
        ...A && {
          alignmentOffset: I
        }
      },
      reset: A
    };
  }
}), Jm = function(e) {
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
        platform: u,
        elements: c
      } = t, {
        mainAxis: s = !0,
        crossAxis: d = !0,
        fallbackPlacements: p,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: g = !0,
        ...C
      } = fn(e, t);
      if ((n = r.arrow) != null && n.alignmentOffset)
        return {};
      const w = Yn(o), y = Nt(a), m = Yn(a) === a, _ = await (u.isRTL == null ? void 0 : u.isRTL(c.floating)), R = p || (m || !g ? [or(a)] : Nm(a)), T = v !== "none";
      !p && T && R.push(...Um(a, g, v, _));
      const V = [a, ...R], z = await u.detectOverflow(t, C), E = [];
      let ne = ((l = r.flip) == null ? void 0 : l.overflows) || [];
      if (s && E.push(z[w]), d) {
        const J = Bm(o, i, _);
        E.push(z[J[0]], z[J[1]]);
      }
      if (ne = [...ne, {
        placement: o,
        overflows: E
      }], !E.every((J) => J <= 0)) {
        var H, A;
        const J = (((H = r.flip) == null ? void 0 : H.index) || 0) + 1, ve = V[J];
        if (ve && (!(d === "alignment" ? y !== Nt(ve) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        ne.every((F) => Nt(F.placement) === y ? F.overflows[0] > 0 : !0)))
          return {
            data: {
              index: J,
              overflows: ne
            },
            reset: {
              placement: ve
            }
          };
        let fe = (A = ne.filter((K) => K.overflows[0] <= 0).sort((K, F) => K.overflows[1] - F.overflows[1])[0]) == null ? void 0 : A.placement;
        if (!fe)
          if (f === "bestFit") {
            var I;
            fe = (I = ne.filter((K) => {
              const F = Nt(K.placement);
              return !T || F === y || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              F === "y";
            }).map((K) => [K.placement, K.overflows.reduce((F, le) => F + (le > 0 ? le : 0), 0)]).sort((K, F) => K[1] - F[1])[0]) == null ? void 0 : I[0];
          } else f === "initialPlacement" && (fe = a);
        if (o !== fe)
          return {
            reset: {
              placement: fe
            }
          };
      }
      return {};
    }
  };
};
function Ym(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Xm(e) {
  return Vm.some((t) => e[t] >= 0);
}
const Zm = function(e) {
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
      } = fn(e, t), i = o === "escaped", a = await l.detectOverflow(t, {
        ...r,
        ...i ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), u = Ym(a, i ? n.floating : n.reference);
      return {
        data: {
          [o + "Offsets"]: u,
          [o]: Xm(u)
        }
      };
    }
  };
}, Jc = /* @__PURE__ */ new Set(["left", "top"]);
async function Qm(e, t) {
  const {
    placement: n,
    platform: l,
    elements: o
  } = e, r = await (l.isRTL == null ? void 0 : l.isRTL(o.floating)), i = Yn(n), a = Al(n), u = Nt(n) === "y", c = Jc.has(i) ? -1 : 1, s = r && u ? -1 : 1, d = fn(t, e);
  let p, f = 0, v;
  return typeof d == "number" ? p = d : (p = d.mainAxis || 0, f = d.crossAxis || 0, v = d.alignmentAxis), a && typeof v == "number" && (f = a === "end" ? v * -1 : v), u ? {
    x: f * s,
    y: p * c
  } : {
    x: p * c,
    y: f * s
  };
}
const eg = function(e) {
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
      } = t, u = await Qm(t, e);
      return i === ((n = a.offset) == null ? void 0 : n.placement) && (l = a.arrow) != null && l.alignmentOffset ? {} : {
        x: o + u.x,
        y: r + u.y,
        data: {
          ...u,
          placement: i
        }
      };
    }
  };
}, tg = function(e) {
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
        limiter: u = {
          fn: (w) => {
            let {
              x: y,
              y: m
            } = w;
            return {
              x: y,
              y: m
            };
          }
        },
        ...c
      } = fn(e, t), s = await r.detectOverflow(t, c), d = Nt(o), p = da(d);
      let f = t[p], v = t[d];
      const g = (w, y) => ca(y + s[w === "y" ? "top" : "left"], y, y - s[w === "y" ? "bottom" : "right"]);
      i && (f = g(p, f)), a && (v = g(d, v));
      const C = u.fn({
        ...t,
        [p]: f,
        [d]: v
      });
      return {
        ...C,
        data: {
          x: C.x - n,
          y: C.y - l,
          enabled: {
            [p]: i,
            [d]: a
          }
        }
      };
    }
  };
}, ng = function(e) {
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
      } = fn(e, t), u = Nt(n), c = da(u);
      let s = t[c], d = t[u];
      const p = fn(r, t), {
        mainAxis: f = 0,
        crossAxis: v = 0
      } = typeof p == "number" ? {
        mainAxis: p
      } : p;
      if (i) {
        const C = c === "y" ? "height" : "width", w = l.reference[c] - l.floating[C] + f, y = l.reference[c] + l.reference[C] - f;
        s < w ? s = w : s > y && (s = y);
      }
      if (a) {
        var g;
        const C = c === "y" ? "width" : "height", w = Jc.has(Yn(n)), y = ((g = o.offset) == null ? void 0 : g[u]) || 0, m = l.reference[u] - l.floating[C] + (w ? y : v), _ = l.reference[u] + l.reference[C] + (w ? -v : y);
        d < m ? d = m : d > _ && (d = _);
      }
      return {
        [c]: s,
        [u]: d
      };
    }
  };
}, lg = function(e) {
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
      } = fn(e, t), u = await o.detectOverflow(t, a), c = Yn(n), s = Al(n), d = Nt(n) === "y", {
        width: p,
        height: f
      } = l.floating;
      let v, g;
      d ? (v = c, g = s === (await (o.isRTL == null ? void 0 : o.isRTL(r.floating)) ? "start" : "end") ? "left" : "right") : (g = c, v = s === "end" ? "top" : "bottom");
      const C = f - u.top - u.bottom, w = p - u.left - u.right, y = Jn(f - u[v], C), m = Jn(p - u[g], w), _ = t.middlewareData.shift, R = !_;
      let T = y, V = m;
      _ != null && _.enabled.x && (V = w), _ != null && _.enabled.y && (T = C), R && !s && (d ? V = p - 2 * kn(u.left, u.right) : T = f - 2 * kn(u.top, u.bottom)), await i({
        ...t,
        availableWidth: V,
        availableHeight: T
      });
      const z = await o.getDimensions(r.floating);
      return p !== z.width || f !== z.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ir() {
  return typeof window < "u";
}
function Pl(e) {
  return pa(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Et(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function en(e) {
  var t;
  return (t = (pa(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function pa(e) {
  return Ir() ? e instanceof Node || e instanceof Et(e).Node : !1;
}
function Dt(e) {
  return Ir() ? e instanceof Element || e instanceof Et(e).Element : !1;
}
function Mn(e) {
  return Ir() ? e instanceof HTMLElement || e instanceof Et(e).HTMLElement : !1;
}
function Ts(e) {
  return !Ir() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Et(e).ShadowRoot;
}
function Rr(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: o
  } = zt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && o !== "inline" && o !== "contents";
}
function og(e) {
  return /^(table|td|th)$/.test(Pl(e));
}
const ei = [":popover-open", ":modal"];
function Fr(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < ei.length; )
    try {
      if (e.matches(ei[t]))
        return !0;
      t++;
    } catch {
      ei.splice(t, 1);
    }
  return !1;
}
const rg = /transform|translate|scale|rotate|perspective|filter/, ig = /paint|layout|strict|content/, jn = (e) => !!e && e !== "none";
let ti;
function va(e) {
  const t = Dt(e) ? zt(e) : e;
  return jn(t.transform) || jn(t.translate) || jn(t.scale) || jn(t.rotate) || jn(t.perspective) || !ha() && (jn(t.backdropFilter) || jn(t.filter)) || rg.test(t.willChange || "") || ig.test(t.contain || "");
}
function ag(e) {
  let t = Xn(e);
  for (; Mn(t) && !Cl(t); ) {
    if (va(t))
      return t;
    if (Fr(t))
      return null;
    t = Xn(t);
  }
  return null;
}
function ha() {
  return ti == null && (ti = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ti;
}
function Cl(e) {
  return /^(html|body|#document)$/.test(Pl(e));
}
function zt(e) {
  return Et(e).getComputedStyle(e);
}
function ma(e) {
  return Dt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Xn(e) {
  if (Pl(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Ts(e) && e.host || // Fallback.
    en(e)
  );
  return Ts(t) ? t.host : t;
}
function Yc(e) {
  const t = Xn(e);
  return Cl(t) ? (e.ownerDocument || e).body || en(e) : Mn(t) && Rr(t) ? t : Yc(t);
}
function _l(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Yc(e), r = o === ((l = e.ownerDocument) == null ? void 0 : l.body) || o === en(e), i = Et(o);
  if (r) {
    const a = Ri(i);
    return t.concat(
      i,
      i.visualViewport || [],
      // A template content document has neither a body nor a document element.
      o && Rr(o) ? o : [],
      a && n ? _l(a) : []
    );
  } else
    return t.concat(o, _l(o, [], n));
}
function Ri(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Xc(e) {
  const t = zt(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const o = Mn(e), r = o ? e.offsetWidth : n, i = o ? e.offsetHeight : l, a = nr(n) !== r || nr(l) !== i;
  return a && (n = r, l = i), {
    width: n,
    height: l,
    $: a
  };
}
function ga(e) {
  return Dt(e) ? e : e.contextElement;
}
function ro(e) {
  const t = ga(e);
  if (!Mn(t))
    return En(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: o,
    $: r
  } = Xc(t), i = (r ? nr(n.width) : n.width) / l, a = (r ? nr(n.height) : n.height) / o;
  return {
    x: i && Number.isFinite(i) ? i : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const sg = /* @__PURE__ */ En(0);
function Zc(e) {
  const t = Et(e);
  return !ha() || !t.visualViewport ? sg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function ug(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Et(e);
}
function io(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), r = ga(e), i = t && (!l || Dt(l)) ? ro(l || e) : En(1), a = ug(r, n, l) ? Zc(r) : En(0);
  let u = (o.left + a.x) / i.x, c = (o.top + a.y) / i.y, s = o.width / i.x, d = o.height / i.y;
  if (r && l) {
    const p = Et(r), f = Dt(l) ? Et(l) : l;
    let v = p, g = Ri(v);
    for (; g && f !== v; ) {
      const C = ro(g), w = g.getBoundingClientRect(), y = zt(g), m = w.left + (g.clientLeft + parseFloat(y.paddingLeft)) * C.x, _ = w.top + (g.clientTop + parseFloat(y.paddingTop)) * C.y;
      u *= C.x, c *= C.y, s *= C.x, d *= C.y, u += m, c += _, v = Et(g), g = Ri(v);
    }
  }
  return rr({
    width: s,
    height: d,
    x: u,
    y: c
  });
}
function ir(e) {
  return e.currentCSSZoom || 1;
}
function qr(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function Qc(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - qr(e, n), o = n.top + t.scrollTop;
  return {
    x: l,
    y: o
  };
}
function cg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: o
  } = e;
  const r = o === "fixed", i = en(l);
  if (l === i)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = En(1), c = 0, s = 0;
  const d = Mn(l);
  if ((d || !r) && ((Pl(l) !== "body" || Rr(i)) && (a = ma(l)), d)) {
    const f = io(l);
    u = ro(l), c = f.x + l.clientLeft * u.x, s = f.y + l.clientTop * u.y;
  }
  const p = !d && !r ? Qc(i, a) : En(0);
  return !Dt(l) && t && (u = En(ir(t.floating))), {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - a.scrollLeft * (d ? u.x : 1) + c + p.x,
    y: n.y * u.y - a.scrollTop * (d ? u.y : 1) + s + p.y
  };
}
function dg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function fg(e) {
  const t = ma(e), n = e.ownerDocument.body || e, l = kn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = kn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let r = -t.scrollLeft + qr(e);
  const i = -t.scrollTop;
  return zt(n).direction === "rtl" && (r += kn(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: o,
    x: r,
    y: i
  };
}
const pg = 25;
function vg(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", o = Et(e), r = en(e), i = o.visualViewport;
  let a = r.clientWidth, u = r.clientHeight, c = 0, s = 0;
  if (i) {
    const v = !ha() || t === "fixed";
    l ? v || (c = -i.offsetLeft, s = -i.offsetTop) : (a = i.width, u = i.height, v && (c = i.offsetLeft, s = i.offsetTop));
  }
  const d = r.getBoundingClientRect(), p = qr(r, d), f = o.document.compatMode === "BackCompat" ? a - r.clientWidth : r.clientWidth - r.offsetWidth * ir(r);
  if (p <= 0 && f > 0 && f / ir(r.ownerDocument.body || r) <= pg) {
    const v = zt(r).scrollbarGutter;
    v && v !== "auto" && (a -= f);
  }
  return {
    width: a,
    height: u,
    x: c,
    y: s
  };
}
function hg(e, t) {
  const n = io(e, !0, t === "fixed"), l = n.top + e.clientTop, o = n.left + e.clientLeft, r = ro(e), i = e.clientWidth * r.x, a = e.clientHeight * r.y, u = o * r.x, c = l * r.y;
  return {
    width: i,
    height: a,
    x: u,
    y: c
  };
}
function Is(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = vg(e, n, t);
  else if (t === "document")
    l = fg(en(e));
  else if (Dt(t))
    l = hg(t, n);
  else {
    const o = Zc(e);
    l = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return rr(l);
}
function mg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = _l(e, [], !1).filter((a) => Dt(a) && !Cl(a)), o = null;
  const r = zt(e).position === "fixed";
  let i = r ? Xn(e) : e;
  for (; Dt(i) && !Cl(i); ) {
    const a = zt(i), u = va(i), c = o ? o.position : r ? "fixed" : "";
    if (!u && (c === "fixed" || c === "absolute" && a.position === "static") ? l = l.filter((d) => d !== i) : o = a, Fr(i)) {
      const d = _l(i, [], !1);
      l = l.filter((p) => !d.includes(p));
      break;
    }
    i = Xn(i);
  }
  return t.set(e, l), l;
}
function gg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: o
  } = e;
  const i = [...n === "clippingAncestors" ? Fr(t) ? [] : mg(t, this._c) : [].concat(n), l], a = Is(t, i[0], o);
  let u = a.top, c = a.right, s = a.bottom, d = a.left;
  for (let p = 1; p < i.length; p++) {
    const f = Is(t, i[p], o);
    u = kn(f.top, u), c = Jn(f.right, c), s = Jn(f.bottom, s), d = kn(f.left, d);
  }
  return {
    width: c - d,
    height: s - u,
    x: d,
    y: u
  };
}
function yg(e) {
  const {
    width: t,
    height: n
  } = Xc(e);
  return {
    width: t,
    height: n
  };
}
function bg(e, t, n, l) {
  const o = Mn(t), r = en(t), i = n === "fixed", a = io(e, !0, i, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, s = 0;
  if ((o || !i) && ((Pl(t) !== "body" || Rr(r)) && (u = ma(t)), o)) {
    const f = io(t, !0, i, t);
    c = f.x + t.clientLeft, s = f.y + t.clientTop;
  }
  o || (c = qr(r));
  const d = !o && !i ? Qc(r, u) : En(0), p = Dt(t) ? 1 : ir(l);
  return {
    x: (a.left + u.scrollLeft - c - d.x) / p,
    y: (a.top + u.scrollTop - s - d.y) / p,
    width: a.width / p,
    height: a.height / p
  };
}
function ni(e) {
  return zt(e).position === "static";
}
function Rs(e, t) {
  if (!Mn(e) || zt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return en(e) === n && (n = n.ownerDocument.body), n;
}
function ed(e, t) {
  const n = Et(e);
  if (Fr(e))
    return n;
  if (!Mn(e)) {
    let o = Xn(e);
    for (; o && !Cl(o); ) {
      if (Dt(o) && !ni(o))
        return o;
      o = Xn(o);
    }
    return n;
  }
  let l = Rs(e, t);
  for (; l && og(l) && ni(l); )
    l = Rs(l, t);
  return l && Cl(l) && ni(l) && !va(l) ? n : l || ag(e) || n;
}
const wg = async function(e) {
  const t = this.getOffsetParent || ed, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: bg(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function Cg(e) {
  return zt(e).direction === "rtl";
}
const _g = {
  convertOffsetParentRelativeRectToViewportRelativeRect: cg,
  getDocumentElement: en,
  getClippingRect: gg,
  getOffsetParent: ed,
  getElementRects: wg,
  getClientRects: dg,
  getDimensions: yg,
  getScale: ro,
  isElement: Dt,
  isRTL: Cg
};
function td(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function xg(e, t, n) {
  let l = null, o;
  const r = en(e);
  function i() {
    var s;
    clearTimeout(o), (s = l) == null || s.disconnect(), l = null;
  }
  function a(s, d) {
    s === void 0 && (s = !1), d === void 0 && (d = 1), i();
    const p = e.getBoundingClientRect(), {
      left: f,
      top: v,
      width: g,
      height: C
    } = p;
    if (s || t(), !g || !C)
      return;
    const w = ko(v), y = ko(r.clientWidth - (f + g)), m = ko(r.clientHeight - (v + C)), _ = ko(f), T = {
      rootMargin: -w + "px " + -y + "px " + -m + "px " + -_ + "px",
      threshold: ca(0, d, 1) || 1
    };
    let V = !0;
    function z(E) {
      const ne = E[0].intersectionRatio;
      if (!td(p, e.getBoundingClientRect()))
        return a();
      if (ne !== d) {
        if (!V)
          return a();
        ne ? a(!1, ne) : o = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      V = !1;
    }
    try {
      l = new IntersectionObserver(z, {
        ...T,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(z, T);
    }
    l.observe(e);
  }
  const u = Et(e), c = () => a(n);
  return u.addEventListener("resize", c), a(!0), () => {
    u.removeEventListener("resize", c), i();
  };
}
function Sg(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: r = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: u = !1
  } = l, c = ga(e), s = o || r ? [...c ? _l(c) : [], ...t ? _l(t) : []] : [];
  s.forEach((R) => {
    o && R.addEventListener("scroll", n), r && R.addEventListener("resize", n);
  });
  const d = c && a ? xg(c, n, r) : null;
  let p = -1, f = null, v = -1, g = -1, C = !1;
  i && (f = new ResizeObserver((R) => {
    let T = !1, V = !1;
    R.forEach((z) => {
      let {
        target: E,
        contentRect: ne
      } = z;
      if (E !== t) {
        T = !0, V = !0;
        return;
      }
      C && (C = !1, T = !0);
      const {
        width: H,
        height: A
      } = ne;
      (H !== v || A !== g) && (T = !0), v = H, g = A;
    }), T && (f && t && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var z;
      (z = f) == null || z.observe(t);
    }), C = V), n());
  }), c && !u && f.observe(c), t && f.observe(t));
  let w, y = null, m = !1;
  u && _();
  function _() {
    const R = io(e);
    y && !td(y, R) && n(), y = R, m || (w = requestAnimationFrame(_));
  }
  return n(), () => {
    var R;
    s.forEach((T) => {
      o && T.removeEventListener("scroll", n), r && T.removeEventListener("resize", n);
    }), d == null || d(), (R = f) == null || R.disconnect(), f = null, u && (m = !0, cancelAnimationFrame(w));
  };
}
const kg = eg, Eg = tg, Fs = Jm, Og = lg, Ag = Zm, Pg = Gm, $g = ng, Tg = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), o = n ?? {}, r = {
    ..._g,
    ...o.platform,
    _c: l
  };
  return Wm(e, t, {
    ...o,
    platform: r
  });
};
function Ig(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Fi(e) {
  if (Ig(e)) {
    const t = e.$el;
    return pa(t) && Pl(t) === "#comment" ? null : t;
  }
  return e;
}
function Rg(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Fi(Xe(e.element));
      return n == null ? {} : Pg({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function nd(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function qs(e, t) {
  const n = nd(e);
  return Math.round(t * n) / n;
}
function Fg(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, o = P(() => {
    var V;
    return (V = Xe(n.open)) != null ? V : !0;
  }), r = P(() => Xe(n.middleware)), i = P(() => {
    var V;
    return (V = Xe(n.placement)) != null ? V : "bottom";
  }), a = P(() => {
    var V;
    return (V = Xe(n.strategy)) != null ? V : "absolute";
  }), u = P(() => {
    var V;
    return (V = Xe(n.transform)) != null ? V : !0;
  }), c = P(() => Fi(e.value)), s = P(() => Fi(t.value)), d = M(0), p = M(0), f = M(a.value), v = M(i.value), g = At({}), C = M(!1), w = P(() => {
    const V = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!s.value)
      return V;
    const z = qs(s.value, d.value), E = qs(s.value, p.value);
    return u.value ? {
      ...V,
      transform: "translate(" + z + "px, " + E + "px)",
      ...nd(s.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: z + "px",
      top: E + "px"
    };
  });
  let y;
  function m() {
    if (c.value == null || s.value == null)
      return;
    const V = o.value;
    Tg(c.value, s.value, {
      middleware: r.value,
      placement: i.value,
      strategy: a.value
    }).then((z) => {
      d.value = z.x, p.value = z.y, f.value = z.strategy, v.value = z.placement, g.value = z.middlewareData, C.value = V !== !1;
    });
  }
  function _() {
    typeof y == "function" && (y(), y = void 0);
  }
  function R() {
    if (_(), l === void 0) {
      m();
      return;
    }
    if (c.value != null && s.value != null) {
      y = l(c.value, s.value, m);
      return;
    }
  }
  function T() {
    o.value || (C.value = !1);
  }
  return de([r, i, a, o], m, {
    flush: "sync"
  }), de([c, s], R, {
    flush: "sync"
  }), de(o, T, {
    flush: "sync"
  }), Sl() && uo(_), {
    x: ll(d),
    y: ll(p),
    strategy: ll(f),
    placement: ll(v),
    middlewareData: ll(g),
    isPositioned: ll(C),
    floatingStyles: w,
    update: m
  };
}
const qg = ["dir"], Mg = {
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
var Dg = /* @__PURE__ */ be({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Ef({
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
    ...Mg
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = Wc(n.scope), { forwardRef: r, currentElement: i } = Re(), a = ra(P(() => n.dir)), u = M(), c = M(), { width: s, height: d } = oh(c), p = P(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = P(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = P(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), g = P(() => ({
      padding: f.value,
      boundary: v.value.filter(Mm),
      altBoundary: v.value.length > 0
    })), C = P(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), w = P(() => [
      kg({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Fs({
        ...g.value,
        ...C.value
      }),
      n.avoidCollisions && Eg({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? $g() : void 0,
        ...g.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Fs({
        ...g.value,
        ...C.value
      }),
      Og({
        ...g.value,
        apply: ({ elements: j, rects: _e, availableWidth: Ae, availableHeight: Ze }) => {
          const { width: Ne, height: Pe } = _e.reference, Je = j.floating.style;
          Je.setProperty("--reka-popper-available-width", `${Ae}px`), Je.setProperty("--reka-popper-available-height", `${Ze}px`), Je.setProperty("--reka-popper-anchor-width", `${Ne}px`), Je.setProperty("--reka-popper-anchor-height", `${Pe}px`);
        }
      }),
      c.value && Rg({
        element: c.value,
        padding: n.arrowPadding
      }),
      Dm({
        arrowWidth: s.value,
        arrowHeight: d.value,
        dir: a.value
      }),
      n.hideWhenDetached && Ag({
        strategy: "referenceHidden",
        ...g.value
      })
    ]), y = M(!1);
    Gi(() => y.value = !0), Wi(() => y.value = !1);
    const m = P(() => n.present && !y.value ? n.reference ?? o.anchor.value : void 0), { floatingStyles: _, placement: R, isPositioned: T, middlewareData: V } = Fg(m, u, {
      strategy: n.positionStrategy,
      placement: p,
      whileElementsMounted: (...j) => Sg(...j, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: w
    }), z = P(() => Ti(R.value)[0]), E = P(() => Ti(R.value)[1]);
    Zi(() => {
      T.value && l("placed");
    });
    const ne = P(() => {
      var _e;
      const j = ((_e = V.value.arrow) == null ? void 0 : _e.centerOffset) !== 0;
      return n.hideShiftedArrow && j;
    });
    Qt(() => {
      i.value && u.value && (u.value.style.zIndex = window.getComputedStyle(i.value).zIndex);
    });
    const H = P(() => _.value.position), A = P(() => _.value.left), I = P(() => _.value.top), J = P(() => T.value ? _.value.transform : "translate(0, -200%)"), ve = P(() => _.value.willChange), fe = P(() => {
      var j, _e;
      return [(j = V.value.transformOrigin) == null ? void 0 : j.x, (_e = V.value.transformOrigin) == null ? void 0 : _e.y].join(" ");
    }), K = P(() => {
      var j;
      return !!((j = V.value.hide) != null && j.referenceHidden);
    }), F = P(() => {
      var j;
      return ((j = V.value.arrow) == null ? void 0 : j.x) ?? 0;
    }), le = P(() => {
      var j;
      return ((j = V.value.arrow) == null ? void 0 : j.y) ?? 0;
    });
    return qm({
      placedSide: z,
      onArrowChange: (j) => c.value = j,
      arrowX: F,
      arrowY: le,
      shouldHideArrow: ne
    }), (j, _e) => (b(), O("div", {
      ref_key: "floatingRef",
      ref: u,
      "data-reka-popper-content-wrapper": "",
      dir: h(a),
      style: Zt({
        position: H.value,
        left: A.value,
        top: I.value,
        transform: J.value,
        ...ve.value && { willChange: ve.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": fe.value,
        ...K.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? ea([
      n.asChild,
      n.as,
      z.value,
      E.value,
      h(a),
      h(T),
      ...Object.values(j.$attrs),
      ...n.memoDependencies
    ], () => (b(), W(h($e), Oe({
      key: 0,
      ref: h(r)
    }, j.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": z.value,
      "data-align": E.value,
      dir: h(a),
      style: { animation: h(T) ? void 0 : "none" }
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
    ])), _e, 0) : (b(), W(h($e), Oe({
      key: 1,
      ref: h(r)
    }, j.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": z.value,
      "data-align": E.value,
      dir: h(a),
      style: { animation: h(T) ? void 0 : "none" }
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
    ]))], 12, qg));
  }
}), Vg = Dg, Lg = /* @__PURE__ */ be({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = M();
    return Im({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, o) => ae(l.$slots, "default");
  }
}), Bg = Lg;
function Ng(e) {
  const t = M("inline"), n = M(!1), l = M(), o = P(() => t.value === "popper" && !n.value);
  let r;
  Hc({
    suppressHighlightScroll: o,
    onHighlightScrollRequest(c) {
      r = c;
    }
  });
  function i(c, s) {
    (l.value !== c || t.value !== s) && (n.value = !1, r = void 0), l.value = c, t.value = s;
  }
  function a(c) {
    if (l.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const s = r;
    r = void 0, e.value && (s == null || s());
  }
  function u(c) {
    l.value === c && (l.value = void 0, t.value = "inline", n.value = !1, r = void 0);
  }
  return {
    onContentPositionChange: i,
    onContentPlaced: a,
    onContentUnmount: u
  };
}
const [tl, jg] = /* @__PURE__ */ at("ComboboxRoot");
var Ug = /* @__PURE__ */ be({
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
    var Ne, Pe, Je;
    const l = e, o = n, { primitiveElement: r, currentElement: i } = In(), { multiple: a, disabled: u, ignoreFilter: c, resetSearchTermOnSelect: s, openOnFocus: d, openOnClick: p, dir: f, resetModelValueOnClear: v, highlightOnHover: g, loop: C, unmountOnHide: w } = Rn(l), y = ra(f), m = /* @__PURE__ */ cn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (a.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), _ = /* @__PURE__ */ cn(l, "open", o, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), R = Pc({
      open: () => _.value,
      modelValue: () => m.value
    });
    let T = !1;
    async function V(Ce) {
      var we, De;
      T = Ce, _.value = Ce, le.value = "", Ce ? (await Ue(), T = !1, (we = r.value) == null || we.highlightSelected(), E.value = !0, A.value && ((De = H.value) == null || De.focus())) : (E.value = !1, setTimeout(() => {
        !Ce && l.resetSearchTermOnBlur && z.trigger();
      }, 1));
    }
    const z = /* @__PURE__ */ Mo(), E = M(!1), ne = M(!1), H = M(), A = M(!0), I = M(), J = P(() => {
      var Ce;
      return ((Ce = r.value) == null ? void 0 : Ce.highlightedElement) ?? void 0;
    }), ve = Ng(_);
    de([_, J], ([Ce], [we]) => {
      const De = r.value;
      De && (Ce ? !we && !T && !J.value && De.getItems().length && De.highlightSelected() : J.value && (De.highlightedElement = null));
    });
    const fe = M(/* @__PURE__ */ new Map()), K = M(/* @__PURE__ */ new Map()), { contains: F } = Lv({ sensitivity: "base" }), le = M(""), j = P((Ce) => {
      if (!le.value || l.ignoreFilter || ne.value) return {
        count: fe.value.size,
        items: (Ce == null ? void 0 : Ce.items) ?? /* @__PURE__ */ new Map(),
        groups: (Ce == null ? void 0 : Ce.groups) ?? new Set(K.value.keys())
      };
      let we = 0;
      const De = /* @__PURE__ */ new Map(), Ot = /* @__PURE__ */ new Set();
      for (const [ot, x] of fe.value) {
        const S = F(x, le.value);
        De.set(ot, S ? 1 : 0), S && we++;
      }
      for (const [ot, x] of K.value) for (const S of x) if (De.get(S) > 0) {
        Ot.add(ot);
        break;
      }
      return {
        count: we,
        items: De,
        groups: Ot
      };
    });
    function _e() {
      const Ce = l.clearValue ? l.clearValue() : null;
      return a.value ? Array.isArray(Ce) ? Ce : [] : Ce;
    }
    const Ae = rt();
    Ye(() => {
      var Ce, we, De;
      Ae != null && Ae.exposed && (Ae.exposed.highlightItem = (Ce = r.value) == null ? void 0 : Ce.highlightItem, Ae.exposed.highlightFirstItem = (we = r.value) == null ? void 0 : we.highlightFirstItem, Ae.exposed.highlightSelected = (De = r.value) == null ? void 0 : De.highlightSelected);
    }), t({
      filtered: j,
      highlightedElement: J,
      highlightItem: (Ne = r.value) == null ? void 0 : Ne.highlightItem,
      highlightFirstItem: (Pe = r.value) == null ? void 0 : Pe.highlightFirstItem,
      highlightSelected: (Je = r.value) == null ? void 0 : Je.highlightSelected
    });
    const Ze = jg(kc({
      modelValue: m,
      multiple: a,
      disabled: u,
      open: _,
      onOpenChange: V,
      ...ve,
      contentId: "",
      isUserInputted: E,
      isVirtual: ne,
      inputElement: H,
      highlightedElement: J,
      onInputElementChange: (Ce) => H.value = Ce,
      focusInputOnOpen: A,
      triggerElement: I,
      onTriggerElementChange: (Ce) => I.value = Ce,
      parentElement: i,
      resetSearchTermOnSelect: s,
      onResetSearchTerm: z.on,
      allItems: fe,
      allGroups: K,
      filterSearch: le,
      filterState: j,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: p,
      resetModelValueOnClear: v,
      getClearValue: _e,
      unmountOnHide: w
    }, ["contentId"]));
    return Ol("combobox", Ze, l, i), (Ce, we) => (b(), W(h(Bg), { scope: "combobox" }, {
      default: $(() => [N(h(gm), Oe({
        ref_key: "primitiveElement",
        ref: r
      }, Ce.$attrs, {
        modelValue: h(m),
        "onUpdate:modelValue": we[0] || (we[0] = (De) => nt(m) ? m.value = De : null),
        style: { pointerEvents: h(_) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: h(y),
        multiple: h(a),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: h(u),
        "highlight-on-hover": h(g),
        loop: h(C),
        by: l.by,
        onInvalid: we[1] || (we[1] = (De) => o("invalid", De)),
        onHighlight: we[2] || (we[2] = (De) => o("highlight", De))
      }), {
        default: $(() => [ae(Ce.$slots, "default", Zn(Fn(h(R)())))]),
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
}), Hg = Ug, Kg = /* @__PURE__ */ be({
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
    return (n, l) => (b(), W(h(Fm), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: $(() => [N(h($e), Oe({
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
}), zg = Kg;
const [k1, Wg] = /* @__PURE__ */ at("ComboboxContent");
var Gg = /* @__PURE__ */ be({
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
    const n = e, l = t, { position: o } = Rn(n), r = tl(), i = Symbol("ComboboxContent");
    de(o, (y) => r.onContentPositionChange(i, y), { immediate: !0 });
    const a = P(() => r.ignoreFilter.value ? r.allItems.value.size === 0 : r.filterState.value.count === 0), { forwardRef: u, currentElement: c } = Re();
    Ec(r, c), Oc(r, c);
    const s = oa(n.present && n.bodyLock);
    de([() => n.present, () => n.bodyLock], ([y, m]) => s.value = y && m), Bv();
    const d = P(() => {
      if (n.position === "popper") {
        const { present: y, layerPresent: m, ..._ } = n;
        return _;
      } else return {};
    }), p = gc(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    Wg({ position: o });
    const v = M(!1);
    Ye(() => {
      var y;
      r.inputElement.value && (v.value = ((y = c.value) == null ? void 0 : y.contains(r.inputElement.value)) ?? !1, n.present && v.value && r.focusInputOnOpen.value && r.inputElement.value.focus());
    }), de(() => n.present, async (y, m) => {
      var R, T;
      if (y) {
        !m && v.value && (await Ue(), n.present && r.focusInputOnOpen.value && ((R = r.inputElement.value) == null || R.focus()));
        return;
      }
      if (!m) return;
      const _ = tt();
      !_ || !((T = c.value) != null && T.contains(_)) || (await Ue(), gt(r.triggerElement.value));
    }), $t(() => {
      r.onContentUnmount(i);
      const y = tt();
      v.value && (!y || y === document.body) && gt(r.triggerElement.value);
    });
    function g(y) {
      var R, T;
      if ((R = r.parentElement.value) != null && R.contains(y)) return !0;
      const m = y instanceof Element ? y.closest("label") : null, _ = m == null ? void 0 : m.control;
      return !!_ && !!((T = r.parentElement.value) != null && T.contains(_));
    }
    const C = [], w = { placed: () => r.onContentPlaced(i) };
    return (y, m) => (b(), W(h(bm), { "as-child": "" }, {
      default: $(() => [N(h(Fc), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: m[5] || (m[5] = We(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: m[6] || (m[6] = We(() => {
        }, ["prevent"]))
      }, {
        default: $(() => [N(h(Rc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: m[0] || (m[0] = (_) => h(r).onOpenChange(!1)),
          onFocusOutside: m[1] || (m[1] = (_) => {
            g(_.target) && _.preventDefault(), l("focusOutside", _);
          }),
          onInteractOutside: m[2] || (m[2] = (_) => l("interactOutside", _)),
          onEscapeKeyDown: m[3] || (m[3] = (_) => l("escapeKeyDown", _)),
          onPointerDownOutside: m[4] || (m[4] = (_) => {
            g(_.target) && _.preventDefault(), l("pointerDownOutside", _);
          })
        }, {
          default: $(() => [(b(), W(Cr(h(o) === "popper" ? h(Vg) : h($e)), Oe({
            ...y.$attrs,
            ...h(p)
          }, {
            id: h(r).contentId,
            ref: h(u),
            scope: h(o) === "popper" ? "combobox" : void 0,
            "memo-dependencies": h(o) === "popper" ? C : void 0,
            "data-state": h(r).open.value ? "open" : "closed",
            "data-empty": a.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && a.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...h(o) === "popper" ? f : {}
            }
          }, xf(h(o) === "popper" ? w : {})), {
            default: $(() => [ae(y.$slots, "default")]),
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
}), Jg = Gg, Yg = /* @__PURE__ */ be({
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
    const n = e, o = Gv(n, t), { forwardRef: r } = Re(), i = tl();
    bc(i, _r(), void 0, "content"), i.contentId || (i.contentId = dn(void 0, "reka-combobox-content"));
    const a = P(() => i.open.value || !!n.forceMount);
    return (u, c) => (b(), W(h(vo), {
      present: e.forceMount || h(i).open.value,
      "force-mount": e.forceMount || !h(i).unmountOnHide.value
    }, {
      default: $(({ present: s }) => [wt(N(Jg, Oe({
        ...h(o),
        ...u.$attrs
      }, {
        ref: h(r),
        present: h(i).unmountOnHide.value || s,
        "layer-present": (h(i).unmountOnHide.value || s) && a.value
      }), {
        default: $(() => [ae(u.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Rt, h(i).unmountOnHide.value || s]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Xg = Yg;
const [ld, Zg] = /* @__PURE__ */ at("ComboboxGroup");
var Qg = /* @__PURE__ */ be({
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
    const t = e, n = dn(void 0, "reka-combobox-group"), l = tl(), o = P(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), r = Zg({
      id: n,
      labelId: ""
    });
    return Ye(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), $t(() => {
      l.allGroups.value.delete(n);
    }), (i, a) => (b(), W(h(Sm), Oe({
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
}), ey = Qg, ty = /* @__PURE__ */ be({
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
    const n = e, l = t, o = tl(), r = Ac(o), i = Tr(), { primitiveElement: a, currentElement: u } = In(), c = /* @__PURE__ */ cn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    de(() => n.focusOnOpen, (E) => o.focusInputOnOpen.value = E, { immediate: !0 }), Ye(() => {
      u.value && o.onInputElementChange(u.value);
    });
    let s;
    const { isComposing: d, shouldDeferInput: p, handleCompositionStart: f, handleCompositionUpdate: v, handleCompositionEnd: g } = vc((E) => {
      const ne = E.target;
      ne && (E.data !== "" || ne.value !== s) && w(ne.value);
    });
    function C(E) {
      d.value || (E.preventDefault(), o.open.value || o.onOpenChange(!0));
    }
    function w(E) {
      s = void 0, o.open.value ? o.filterSearch.value = E : (o.onOpenChange(!0), Ue(() => {
        E && (o.filterSearch.value = E, i.highlightFirstItem());
      }));
    }
    function y(E) {
      p.value || w(E.target.value);
    }
    function m() {
      o.openOnFocus.value && !o.open.value && o.onOpenChange(!0);
    }
    function _(E) {
      var I, J;
      if (!o.open.value) return;
      const ne = E.relatedTarget;
      if (!ne) return;
      const H = (I = o.parentElement.value) == null ? void 0 : I.contains(ne), A = (J = document.getElementById(o.contentId)) == null ? void 0 : J.contains(ne);
      !H && !A && requestAnimationFrame(() => {
        var K, F;
        if (!o.open.value) return;
        const ve = document.activeElement;
        !((K = o.parentElement.value) != null && K.contains(ve)) && !((F = document.getElementById(o.contentId)) != null && F.contains(ve)) && o.onOpenChange(!1);
      });
    }
    function R() {
      o.openOnClick.value && !o.open.value && o.onOpenChange(!0);
    }
    function T() {
      const E = o.modelValue.value;
      return n.displayValue ? n.displayValue(E) : !o.multiple.value && E != null && typeof E != "object" ? E.toString() : "";
    }
    const V = P(() => {
      if (o.resetSearchTermOnSelect.value && !o.isUserInputted.value) return T();
    });
    function z(E = T()) {
      s = E, c.value = E, Ue(() => {
        c.value = c.value;
      });
    }
    return o.onResetSearchTerm(() => {
      z();
    }), de(o.modelValue, () => {
      !d.value && V.value !== void 0 && z(V.value);
    }, {
      immediate: !0,
      deep: !0
    }), de([V, d], ([E, ne]) => {
      ne || E === void 0 || s === void 0 || E !== s && c.value === s && z(E);
    }), de(o.filterState, (E, ne) => {
      !o.isVirtual.value && ne.count === 0 && i.highlightFirstItem();
    }), (E, ne) => {
      var H;
      return b(), W(h(Cm), {
        ref_key: "primitiveElement",
        ref: a,
        modelValue: h(c),
        "onUpdate:modelValue": ne[0] || (ne[0] = (A) => nt(c) ? c.value = A : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": h(o).open.value,
        "aria-controls": h(o).open.value ? h(r) : void 0,
        "aria-activedescendant": h(o).open.value ? (H = h(i).highlightedElement.value) == null ? void 0 : H.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: R,
        onInput: y,
        onKeydown: vt(C, ["down", "up"]),
        onFocus: m,
        onBlur: _,
        onCompositionstart: h(f),
        onCompositionupdate: h(v),
        onCompositionend: h(g)
      }, {
        default: $(() => [ae(E.$slots, "default")]),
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
}), ny = ty, ly = /* @__PURE__ */ be({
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
    const n = e, l = t, o = dn(void 0, "reka-combobox-item"), r = tl(), i = ld(null), { primitiveElement: a, currentElement: u } = In();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = P(() => {
      if (r.isVirtual.value || r.ignoreFilter.value || !r.filterSearch.value) return !0;
      {
        const s = r.filterState.value.items.get(o);
        return s === void 0 ? !0 : s > 0;
      }
    });
    return Ye(() => {
      var d, p, f;
      r.allItems.value.set(o, n.textValue || ((d = u.value) == null ? void 0 : d.textContent) || ((p = u.value) == null ? void 0 : p.innerText));
      const s = i == null ? void 0 : i.id;
      s && (r.allGroups.value.has(s) ? (f = r.allGroups.value.get(s)) == null || f.add(o) : r.allGroups.value.set(s, /* @__PURE__ */ new Set([o])));
    }), $t(() => {
      var s;
      r.allItems.value.delete(o), i != null && i.id && ((s = r.allGroups.value.get(i.id)) == null || s.delete(o));
    }), (s, d) => c.value ? ea([
      c.value,
      h(r).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(s.$attrs)
    ], () => (b(), W(h(Pm), Oe({ key: 0 }, n, {
      id: h(o),
      ref_key: "primitiveElement",
      ref: a,
      disabled: h(r).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (p) => {
        var f;
        l("select", p), !p.defaultPrevented && (!h(r).multiple.value && !e.disabled && !h(r).disabled.value ? (p.preventDefault(), h(r).onOpenChange(!1), h(r).modelValue.value = n.value) : h(r).multiple.value && ((f = h(r).inputElement.value) == null || f.focus()));
      })
    }), {
      default: $((p) => [ae(s.$slots, "default", Zn(Fn(p)), () => [xe(ee(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : Q("v-if", !0);
  }
}), oy = ly, ry = /* @__PURE__ */ be({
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
    return (n, l) => (b(), W(h(Tm), Zn(Fn(t)), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), iy = ry, ay = /* @__PURE__ */ be({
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
    const n = ld({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = dn(void 0, "reka-combobox-group-label")), xc(n, "labelId"), (l, o) => (b(), W(h($e), Oe(t, { id: h(n).labelId }), {
      default: $(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), sy = ay, uy = /* @__PURE__ */ be({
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
    return (n, l) => (b(), W(h(Vc), Zn(Fn(t)), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), cy = uy, dy = /* @__PURE__ */ be({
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
    const t = e, n = el(), { forwardRef: l, currentElement: o } = Re(), r = tl(), i = Ac(r), a = P(() => t.disabled || r.disabled.value || !1);
    Ye(() => {
      o.value && r.onTriggerElementChange(o.value);
    });
    function u(c) {
      !r.open.value || r.focusInputOnOpen.value || !r.inputElement.value || (c.preventDefault(), r.inputElement.value.focus());
    }
    return (c, s) => (b(), W(h($e), Oe(t, {
      ref: h(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": h(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": h(r).open.value,
      "aria-controls": h(r).open.value ? h(i) : void 0,
      "data-state": h(r).open.value ? "open" : "closed",
      disabled: h(qn)(a.value, t.as, t.asChild),
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      onClick: s[0] || (s[0] = (d) => h(r).onOpenChange(!h(r).open.value)),
      onKeydown: vt(u, ["down", "up"])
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
}), fy = dy;
function py(e) {
  const t = El({ nonce: M() });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var vy = /* @__PURE__ */ be({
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
    const t = e, { forwardRef: n } = Re(), { nonce: l } = Rn(t), o = py(l), r = tl();
    return (i, a) => (b(), O(ce, null, [N(h($e), Oe({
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
}), hy = vy;
const [my, E1] = /* @__PURE__ */ at("CheckboxGroupRoot"), [gy, O1] = /* @__PURE__ */ at("FieldRoot");
var yy = /* @__PURE__ */ be({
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
    return Re(), (n, l) => (b(), W(h($e), Oe(t, { onMousedown: l[0] || (l[0] = (o) => {
      !o.defaultPrevented && o.detail > 1 && o.preventDefault();
    }) }), {
      default: $(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), by = yy;
function ya(e) {
  return e === "indeterminate";
}
function od(e) {
  return ya(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function rd(e, t) {
  let n = 0;
  for (const l of e) Cn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function wy(e, t, n, l) {
  const o = e.filter((i) => !n(i)), r = t.filter((i) => !Cn(o, i));
  if (rd(e, t) !== !0) {
    const i = [...t];
    for (const a of o) {
      if (!Wn(l) && i.length >= l) break;
      Cn(i, a) || i.push(a);
    }
    if (i.length !== t.length) return i;
  }
  return r;
}
function id(e, t, n) {
  const l = e.modelValue !== void 0;
  let o = !1;
  const r = /* @__PURE__ */ cn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !o
  });
  return l ? r : (de(r, (i) => {
    o = !1, e.modelValue !== void 0 && Ie(i) !== Ie(e.modelValue) && (o = !0, r.value = e.modelValue);
  }, { flush: "post" }), P({
    get: () => e.modelValue !== void 0 ? e.modelValue : r.value,
    set: (i) => r.value = i
  }));
}
const [Cy, _y] = /* @__PURE__ */ at("CheckboxRoot");
let xy = 0;
var Sy = /* @__PURE__ */ be({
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
    const n = e, l = t, { forwardRef: o, currentElement: r } = Re(), i = my(null), a = P(() => !!(i && n.parent)), u = () => !!(i != null && i.allValues.value && !n.parent), c = At(u() ? dn(void 0, "reka-checkbox") : void 0), s = gy(null), d = id(n, l, n.defaultValue ?? n.falseValue), p = P(() => {
      const K = i == null ? void 0 : i.max.value;
      if (Wn(K) || a.value) return !1;
      const F = i.modelValue.value ?? [];
      return !Cn(F, n.value) && F.length >= K;
    }), f = P(() => !!(i != null && i.disabled.value || n.disabled || s != null && s.disabled.value)), v = P(() => f.value || p.value), g = { value: !!s && !i }, C = P(() => n.id ?? (g.value ? s == null ? void 0 : s.fieldId.value : c.value)), w = P(() => n.name ?? (s == null ? void 0 : s.name.value)), y = P(() => s ? n.required || s.required.value : n.required), m = P(() => Sn(d.value, n.trueValue)), _ = P(() => Wn(i == null ? void 0 : i.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : m.value : a.value ? rd(i.allValues.value ?? [], i.modelValue.value) : Cn(i.modelValue.value, n.value));
    function R(K) {
      if (v.value) return;
      const F = typeof K == "boolean" ? K : void 0;
      if (F !== void 0 && _.value === F) return;
      const le = F ?? _.value !== !0;
      if (Wn(i == null ? void 0 : i.modelValue.value))
        d.value === "indeterminate" ? d.value = F === !1 ? n.falseValue : n.trueValue : d.value = m.value ? n.falseValue : n.trueValue;
      else {
        let j = [...i.modelValue.value || []];
        if (a.value) {
          const _e = J().filter((Pe) => Pe.disabled()), Ae = (Pe) => _e.some((Je) => Sn(Je.value(), Pe)), Ze = i.allValues.value ?? [], Ne = wy(Ze, j, Ae, i.max.value);
          if (F === !0 && Ne.length <= j.length) return;
          j = F === !1 && _.value !== !0 ? j.filter((Pe) => Ae(Pe) || !Cn(Ze, Pe)) : Ne;
        } else if (Cn(j, n.value)) {
          const _e = j.findIndex((Ae) => Sn(Ae, n.value));
          j.splice(_e, 1);
        } else j.push(n.value);
        i.modelValue.value = j;
      }
      g.value && (s == null || s.handleControlInput({ value: le }));
    }
    g.value && de(_, (K) => {
      s == null || s.reportControlState({ filled: K === !0 });
    });
    const T = ia(r), V = yc(), z = _r(), E = P(() => {
      var K;
      if (!z["aria-label"])
        return C.value && r.value ? (K = document.querySelector(`[for="${C.value}"]`)) == null ? void 0 : K.innerText : void 0;
    });
    function ne() {
      const K = (F, le) => [F, le].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": K(z["aria-labelledby"], g.value ? s == null ? void 0 : s.labelId.value : void 0),
        "aria-describedby": K(z["aria-describedby"], s == null ? void 0 : s.describedBy.value),
        "aria-invalid": z["aria-invalid"] ?? ((s == null ? void 0 : s.invalid.value) || void 0)
      };
    }
    function H() {
      s == null || s.handleControlFocus();
    }
    function A() {
      g.value ? s == null || s.handleControlBlur() : s == null || s.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let I;
    Ye(() => {
      g.value && (I = s == null ? void 0 : s.registerControl({
        id: () => C.value,
        element: () => r.value,
        getValue: () => _.value,
        required: () => n.required,
        isFilled: (K) => K === !0
      }));
    }), Pt(() => I == null ? void 0 : I());
    function J() {
      const K = i.allValues.value ?? [];
      return [...i.items].filter((F) => Cn(K, F.value()));
    }
    const ve = P(() => a.value && J().map((K) => K.id()).filter(Boolean).join(" ") || void 0);
    if (i) {
      const K = i.items, F = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => C.value
      };
      let le = c.value;
      Ye(() => {
        u() && K.add(F);
      }), de(u, (j) => {
        j ? (le ?? (le = `reka-checkbox-late-${++xy}`), c.value = le, K.add(F)) : (c.value = void 0, K.delete(F));
      }), Pt(() => K.delete(F));
    }
    const fe = _y({
      disabled: f,
      state: _
    });
    return Ol("checkbox", fe, n, r, R), (K, F) => {
      var le, j, _e;
      return b(), O(ce, null, [(b(), W(Cr((le = h(i)) != null && le.rovingFocus.value ? h(i).RovingFocusItem : h($e)), Oe({
        ...(j = h(s)) == null ? void 0 : j.dataAttributes.value,
        "aria-controls": ve.value,
        ...K.$attrs,
        ...h(V),
        ...ne()
      }, {
        id: C.value,
        ref: h(o),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": h(ya)(_.value) ? "mixed" : _.value,
        "aria-required": y.value,
        "aria-label": K.$attrs["aria-label"] || E.value,
        "data-state": h(od)(_.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: h(qn)(f.value, n.as, n.asChild),
        focusable: (_e = h(i)) != null && _e.rovingFocus.value ? !f.value : void 0,
        onKeydown: vt(We(() => {
        }, ["prevent"]), ["enter"]),
        onClick: R,
        onFocus: H,
        onBlur: A
      }), {
        default: $(() => [ae(K.$slots, "default", {
          modelValue: h(d),
          state: _.value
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
      ])), !h(i) && w.value && h(T) ? (b(), W(h(ua), Oe({
        key: 0,
        type: "checkbox",
        checked: !!_.value,
        name: w.value,
        value: e.value,
        disabled: f.value,
        required: y.value
      }, h(V)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Q("v-if", !0)], 64);
    };
  }
}), ad = Sy, ky = /* @__PURE__ */ be({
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
    const { forwardRef: t } = Re(), n = Cy();
    return (l, o) => (b(), W(h(vo), { present: e.forceMount || h(ya)(h(n).state.value) || h(n).state.value === !0 }, {
      default: $(() => [N(h($e), Oe({
        ref: h(t),
        "data-state": h(od)(h(n).state.value),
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
}), sd = ky, Ey = /* @__PURE__ */ be({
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
      const u = l.value;
      if (!u || typeof u.matches != "function") {
        o.value = !1;
        return;
      }
      const c = ((p = u.textContent) == null ? void 0 : p.trim()) ?? "", s = u.matches(i) || !!u.querySelector(i), d = u.matches(r) || !!u.querySelector(r);
      o.value = !s && !d && (c === "" || c === "…" || c === "...");
    }
    return Ye(a), _v(l, a, {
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
    }), (u, c) => (b(), W(h($e), Oe(t, {
      ref: h(n),
      "data-type": "ellipsis",
      "aria-hidden": o.value ? !0 : void 0
    }), {
      default: $(() => [ae(u.$slots, "default", {}, () => [c[0] || (c[0] = xe("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Oy = Ey;
const [$l, Ay] = /* @__PURE__ */ at("PaginationRoot");
var Py = /* @__PURE__ */ be({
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
    const n = e, l = t, o = el(), r = _r(), i = P(() => n.as === "nav" && !n.asChild && !r["aria-labelledby"] ? o("paginationLabel") : void 0), { siblingCount: a, disabled: u, showEdges: c } = Rn(n);
    Re();
    let s;
    const d = /* @__PURE__ */ cn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== s
    }), p = P(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = P({
      get: () => n.clampPage ? Gr(d.value, 1, p.value) : d.value,
      set(v) {
        d.value = Gr(v, 1, p.value);
      }
    });
    return de([
      () => n.clampPage,
      d,
      p
    ], ([v, g, C]) => {
      const w = Gr(g, 1, C);
      !v || g === w || (s = w, l("update:page", w), d.value = w, Ue(() => s = void 0));
    }, { immediate: !0 }), Ay({
      page: f,
      onPageChange(v) {
        f.value = v;
      },
      pageCount: p,
      siblingCount: a,
      disabled: u,
      showEdges: c
    }), (v, g) => (b(), W(h($e), {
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
}), $y = Py, Ty = /* @__PURE__ */ be({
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
    const t = e, n = el(), l = $l();
    Re();
    const o = P(() => l.page.value === 1 || l.disabled.value);
    return (r, i) => (b(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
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
}), Iy = Ty, Ry = /* @__PURE__ */ be({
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
    const t = e, n = el(), l = $l();
    Re();
    const o = P(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (r, i) => (b(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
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
}), Fy = Ry;
function gn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (l, o) => o + e);
}
function qy(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const Eo = "ellipsis";
function My(e, t, n, l) {
  const r = t, i = Math.max(e - n, 1), a = Math.min(e + n, r);
  if (l) {
    const c = Math.min(2 * n + 5, t) - 2, s = i > 3 && Math.abs(r - c - 1 + 1) > 2 && Math.abs(i - 1) > 2, d = a < r - 2 && Math.abs(r - c) > 2 && Math.abs(r - a) > 2;
    if (!s && d)
      return [
        ...gn(1, c),
        Eo,
        r
      ];
    if (s && !d) {
      const f = gn(r - c + 1, r);
      return [
        1,
        Eo,
        ...f
      ];
    }
    if (s && d) {
      const f = gn(i, a);
      return [
        1,
        Eo,
        ...f,
        Eo,
        r
      ];
    }
    return gn(1, r);
  } else {
    const u = n * 2 + 1;
    return t < u ? gn(1, r) : e <= n + 1 ? gn(1, u) : t - e <= n ? gn(t - u + 1, r) : gn(i, a);
  }
}
var Dy = /* @__PURE__ */ be({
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
    const n = $l(), l = P(() => qy(My(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (o, r) => (b(), W(h($e), Zn(Fn(t)), {
      default: $(() => [ae(o.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), Vy = Dy, Ly = /* @__PURE__ */ be({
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
    const t = e, n = el();
    Re();
    const l = $l(), o = P(() => l.page.value === t.value), r = P(() => l.disabled.value);
    return (i, a) => (b(), W(h($e), Oe(t, {
      "data-type": "page",
      "aria-label": h(n)("paginationPage", { page: e.value }),
      "aria-current": o.value ? "page" : void 0,
      "data-selected": o.value ? "true" : void 0,
      disabled: h(qn)(r.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (u) => !r.value && h(l).onPageChange(e.value))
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
}), By = Ly, Ny = /* @__PURE__ */ be({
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
    const t = e, n = el();
    Re();
    const l = $l(), o = P(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (r, i) => (b(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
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
}), jy = Ny, Uy = /* @__PURE__ */ be({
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
    const t = e, n = el();
    Re();
    const l = $l(), o = P(() => l.page.value <= 1 || l.disabled.value);
    return (r, i) => (b(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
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
}), Hy = Uy;
const ao = 100, [Ky, zy] = /* @__PURE__ */ at("ProgressRoot"), ar = (e) => typeof e == "number";
function Wy(e, t) {
  return Wn(e) || ar(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${ao} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function Gy(e) {
  return ar(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${ao}\`.`), ao);
}
var Jy = /* @__PURE__ */ be({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: ao
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => ar(e) ? `${Math.round(e / t * ao)}%` : void 0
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
    const o = /* @__PURE__ */ cn(n, "modelValue", l), r = P(() => Gy(n.max)), i = P(() => Wy(o.value, r.value));
    Qt(() => {
      r.value !== n.max && l("update:max", r.value);
    }), Zi(() => {
      i.value !== o.value && (o.value = i.value);
    });
    const a = P(() => Wn(i.value) ? "indeterminate" : i.value === r.value ? "complete" : "loading");
    return zy({
      modelValue: i,
      max: r,
      progressState: a
    }), (u, c) => {
      var s;
      return b(), W(h($e), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": r.value,
        "aria-valuemin": 0,
        "aria-valuenow": ar(i.value) ? i.value : void 0,
        "aria-valuetext": (s = e.getValueText) == null ? void 0 : s.call(e, i.value, r.value),
        "aria-label": e.getValueLabel(i.value, r.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": i.value ?? void 0,
        "data-max": r.value
      }, {
        default: $(() => [ae(u.$slots, "default", { modelValue: i.value })]),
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
}), Yy = Jy, Xy = /* @__PURE__ */ be({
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
    const t = e, n = Ky();
    return Re(), (l, o) => {
      var r;
      return b(), W(h($e), Oe(t, {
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
}), Zy = Xy;
const [Qy, eb] = /* @__PURE__ */ at("SwitchRoot");
var tb = /* @__PURE__ */ be({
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
    const n = e, l = t, { disabled: o } = Rn(n), r = id(n, l, n.defaultValue ?? n.falseValue), i = P(() => r.value === n.trueValue);
    function a() {
      o.value || (r.value = i.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: u, currentElement: c } = Re(), s = ia(c), d = yc(), p = P(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), f = eb({
      checked: i,
      toggleCheck: a,
      disabled: o
    });
    return Ol("switch", f, n, c), (v, g) => (b(), O(ce, null, [N(h($e), Oe({
      id: e.id,
      ref: h(u),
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
      disabled: h(qn)(h(o), n.as, n.asChild)
    }, {
      ...h(d),
      ...v.$attrs
    }, {
      onClick: a,
      onKeydown: vt(We(a, ["prevent"]), ["enter"])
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
    ]), h(s) && e.name ? (b(), W(h(ua), Oe({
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
    ])) : Q("v-if", !0)], 64));
  }
}), nb = tb, lb = /* @__PURE__ */ be({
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
    const t = Qy();
    return Re(), (n, l) => (b(), W(h($e), {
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
}), ob = lb;
const rb = { class: "lab-choice" }, ib = { key: 0 }, ba = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ St({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue");
    return (n, l) => (b(), O("label", rb, [
      e.kind === "switch" ? (b(), W(h(nb), Oe({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (o) => t.value = o)
      }, n.$attrs), {
        default: $(() => [
          N(h(ob))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (b(), W(h(ad), Oe({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (o) => t.value = o)
      }), {
        default: $(() => [
          N(h(sd), null, {
            default: $(() => [
              e.mixed ? (b(), O("span", ib, "−")) : (b(), W(Be, {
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
}), li = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), oi = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), ab = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], sb = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, ze = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: oi.tone },
    variant: { default: oi.variant },
    size: { default: oi.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (b(), O("button", {
      type: e.type,
      class: et(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (b(), O("span", sb)) : ae(t.$slots, "icon", { key: 1 }),
      ae(t.$slots, "default")
    ], 10, ab));
  }
}, ub = ["role"], cb = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, db = ["stroke"], fb = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, pb = {
  key: 1,
  d: "m79 56 10 10"
}, ud = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (b(), O("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ae(t.$slots, "icon", {}, () => [
        (b(), O("svg", cb, [
          n[1] || (n[1] = np('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          D("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = D("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (b(), O("path", fb)) : (b(), O("path", pb))
          ], 8, db)
        ]))
      ]),
      D("strong", null, ee(e.title), 1),
      ae(t.$slots, "default")
    ], 8, ub));
  }
}, vb = ["multiple", "accept"], hb = { key: 0 }, mb = { key: 1 }, gb = {
  key: 0,
  role: "alert"
}, yb = ["data-state"], bb = ["src", "onError"], wb = { class: "between" }, Cb = { role: "status" }, _b = { dir: "ltr" }, xb = {
  key: 2,
  class: "row"
}, Sb = {
  key: 2,
  role: "status"
}, kb = { key: 3 }, Eb = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: li.automatic },
    maxFiles: { type: Number, default: li.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: li.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = M([]), r = M(), i = M(!1), a = M(!1), u = M([]);
    let c = 0;
    const s = {
      ready: "آماده",
      sending: "در حال ارسال",
      paused: "متوقف",
      failed: "ارتباط قطع شد",
      done: "تکمیل شد",
      cancelled: "لغو شد"
    }, d = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    function p(w) {
      if (i.value = !1, u.value = [], n.single && w.length > 1) {
        u.value = ["یک فایل انتخاب کنید"], r.value.value = "";
        return;
      }
      for (const y of w) {
        const m = y.name.lastIndexOf("."), R = (n.extensions ? m > 0 && n.extensions.split(",").includes(y.name.slice(m).toLowerCase()) : d.includes(y.type)) ? y.size ? y.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : o.value.some(
          (T) => T.file.name === y.name && T.file.size === y.size && T.file.lastModified === y.lastModified
        ) ? "فایل تکراری است" : !n.automatic && o.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (R) {
          u.value.push(y.name + " · " + R);
          continue;
        }
        if (n.single) for (const T of o.value) v(T);
        o.value.push({
          id: ++c,
          file: y,
          url: !n.single && y.type.startsWith("image/") ? URL.createObjectURL(y) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && g(o.value.at(-1));
      }
      r.value.value = "";
    }
    function f(w) {
      URL.revokeObjectURL(w.url), w.url = null;
    }
    function v(w) {
      var y;
      (y = w.controller) == null || y.abort(), w.url && URL.revokeObjectURL(w.url), o.value = o.value.filter((m) => m.id !== w.id);
    }
    async function g(w) {
      if (w.state === "cancelled" && (w.percent = 0), w.state = "sending", n.preview) return;
      const y = new AbortController();
      w.controller = y;
      try {
        if (n.upload && await n.upload(w.file, {
          signal: y.signal,
          destination: w.destination,
          progress: (m) => {
            y.signal.aborted || (w.percent = Math.max(0, Math.min(100, m)));
          }
        }), y.signal.aborted) return;
        w.percent = 100, w.state = "done", l("complete", w.file, w.destination);
      } catch {
        y.signal.aborted || (w.state = "failed");
      }
    }
    const C = n.preview && setInterval(() => {
      for (const w of o.value)
        if (w.state === "sending") {
          if (a.value && w.percent >= 30) {
            w.state = "failed", a.value = !1;
            continue;
          }
          w.percent = Math.min(w.percent + 5, 100), w.percent === 100 && (w.state = "done", l("complete", w.file, w.destination));
        }
    }, 180);
    return $t(() => {
      clearInterval(C), o.value.forEach((w) => {
        var y;
        (y = w.controller) == null || y.abort(), w.url && URL.revokeObjectURL(w.url);
      });
    }), (w, y) => (b(), O("div", {
      class: et(["upload-demo", { single: e.single }])
    }, [
      D("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: r,
        accept: e.extensions || d.join(","),
        onChange: y[0] || (y[0] = (m) => p(m.target.files))
      }, null, 40, vb),
      D("button", {
        type: "button",
        class: et(["upload-zone", { over: i.value }]),
        onClick: y[1] || (y[1] = (m) => r.value.click()),
        onDragover: y[2] || (y[2] = We((m) => i.value = !0, ["prevent"])),
        onDragleave: y[3] || (y[3] = (m) => i.value = !1),
        onDrop: y[4] || (y[4] = We((m) => p(m.dataTransfer.files), ["prevent"]))
      }, [
        N(ud, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (b(), O("small", hb, "هر فایل تا " + ee(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (b(), O("small", mb, "تا " + ee(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + ee(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      u.value.length ? (b(), O("div", gb, [
        (b(!0), O(ce, null, Ve(u.value, (m, _) => (b(), O("p", { key: _ }, [
          D("bdi", null, ee(m), 1)
        ]))), 128))
      ])) : Q("", !0),
      (b(!0), O(ce, null, Ve(o.value, (m) => (b(), O("article", {
        key: m.id,
        "data-state": m.state
      }, [
        m.url ? (b(), O("img", {
          key: 0,
          src: m.url,
          alt: "",
          onError: (_) => f(m)
        }, null, 40, bb)) : (b(), W(Be, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        D("div", null, [
          D("bdi", null, ee(m.file.name), 1),
          N(h(Yy), {
            "model-value": m.percent,
            "aria-label": m.file.name
          }, {
            default: $(() => [
              N(h(Zy), {
                style: Zt({ width: m.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          D("div", wb, [
            D("small", Cb, ee(s[m.state]) + " · " + ee(m.percent.toLocaleString("fa")) + "٪", 1),
            D("small", _b, ee(m.file.size >= 1048576 ? (m.file.size / 1048576).toFixed(1) + "M" : Math.ceil(m.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? Q("", !0) : (b(), O("div", xb, [
          m.state === "sending" ? (b(), W(ze, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (_) => {
              var R;
              (R = m.controller) == null || R.abort(), m.state = "paused";
            }
          }, {
            default: $(() => [...y[6] || (y[6] = [
              xe("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : m.state !== "done" ? (b(), W(ze, {
            key: 1,
            size: "sm",
            onClick: (_) => g(m)
          }, {
            default: $(() => [
              xe(ee({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[m.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : Q("", !0),
          ["paused", "sending"].includes(m.state) ? (b(), W(ze, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (_) => {
              var R;
              (R = m.controller) == null || R.abort(), m.state = "cancelled", m.percent = 0;
            }
          }, {
            default: $(() => [...y[7] || (y[7] = [
              xe("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (b(), W(ze, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + m.file.name,
            onClick: (_) => v(m)
          }, {
            icon: $(() => [
              N(Be, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, yb))), 128)),
      e.preview && !e.automatic ? (b(), W(ba, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": y[5] || (y[5] = (m) => a.value = m)
      }, {
        default: $(() => [...y[8] || (y[8] = [
          xe("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : Q("", !0),
      e.automatic && o.value.some((m) => m.state === "sending") ? (b(), O("small", Sb, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : Q("", !0),
      e.preview && !e.automatic ? (b(), O("small", kb, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : Q("", !0)
    ], 2));
  }
}, Dl = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
});
function Kn(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Ob = {
  key: 0,
  class: "lab-caption"
}, Ab = ["disabled", "onClick"], Pb = ["disabled"], $b = { key: 0 }, Tb = { key: 1 }, Ib = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, wa = {
  __name: "ComboBox",
  props: /* @__PURE__ */ St({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: Dl.searchable },
    multiple: { type: Boolean, default: Dl.multiple },
    grouped: { type: Boolean, default: Dl.grouped },
    clearable: { type: Boolean, default: Dl.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: Dl.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ St(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = M(), o = M(document.documentElement.dir || "rtl"), r = M(!1), i = M(!1);
    Ye(() => {
      var w, y, m, _;
      o.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, r.value = !!((y = (w = l.value) == null ? void 0 : w.$el) != null && y.closest(".page-size")), i.value = !!((_ = (m = l.value) == null ? void 0 : m.$el) != null && _.closest("dialog"));
    });
    const a = Mt(e, "modelValue"), u = t, c = M(""), s = P(
      () => n.options.map(
        (w) => typeof w == "string" ? { label: w, value: w } : w
      )
    ), d = P(
      () => n.multiple ? a.value ?? [] : [a.value]
    ), p = P(() => {
      const w = /* @__PURE__ */ new Map();
      for (const y of s.value) {
        if (!Kn(y.label).includes(Kn(c.value))) continue;
        const m = n.grouped ? y.group || "سایر" : "";
        w.has(m) || w.set(m, []), w.get(m).push(y);
      }
      return Array.from(w);
    });
    function f(w) {
      var y;
      return ((y = s.value.find((m) => m.value === w)) == null ? void 0 : y.label) ?? "";
    }
    function v(w) {
      n.navigation ? u("navigate", w) : a.value = w, c.value = "";
    }
    function g(w) {
      c.value = w, u("search", w);
    }
    function C() {
      n.multiple && !c.value && v(d.value.slice(0, -1));
    }
    return (w, y) => (b(), O(ce, null, [
      e.showLabel ? (b(), O("span", Ob, ee(e.label), 1)) : Q("", !0),
      N(h(Hg), {
        class: "lab-combo",
        dir: o.value,
        multiple: e.multiple,
        "model-value": a.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": v,
        "onUpdate:open": y[2] || (y[2] = (m) => !m && g(""))
      }, {
        default: $(() => [
          N(h(zg), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: $(() => [
              e.multiple ? (b(!0), O(ce, { key: 0 }, Ve(d.value, (m) => (b(), O("button", {
                key: m,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: We((_) => v(d.value.filter((R) => R !== m)), ["stop"])
              }, ee(f(m)) + " × ", 9, Ab))), 128)) : Q("", !0),
              N(h(ny), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: y[0] || (y[0] = (m) => g(m.target.value)),
                onKeydown: vt(C, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((m) => m != null) ? (b(), O("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: y[1] || (y[1] = We((m) => v(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, Pb)) : Q("", !0),
              N(h(fy), { "aria-label": "گزینه‌ها" }, {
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
          N(h(cy), { disabled: i.value }, {
            default: $(() => [
              N(h(Xg), {
                class: et(["lab-popup lab-options", { "lab-page-options": r.value }]),
                dir: o.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: $(() => [
                  N(h(hy), null, {
                    default: $(() => [
                      e.loading ? (b(), O("p", $b, "در حال بارگذاری…")) : p.value.length ? (b(!0), O(ce, { key: 2 }, Ve(p.value, ([m, _]) => (b(), W(h(ey), { key: m }, {
                        default: $(() => [
                          m ? (b(), W(h(sy), { key: 0 }, {
                            default: $(() => [
                              xe(ee(m), 1)
                            ]),
                            _: 2
                          }, 1024)) : Q("", !0),
                          (b(!0), O(ce, null, Ve(_, (R) => (b(), W(h(oy), {
                            key: R.value,
                            value: R.value,
                            disabled: R.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(R.value))
                          }, {
                            default: $(() => [
                              e.multiple ? (b(), O("span", Ib, [
                                N(h(ad), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(R.value)
                                }, {
                                  default: $(() => [
                                    N(h(sd), null, {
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
                              ])) : Q("", !0),
                              xe(" " + ee(R.label), 1),
                              !r.value && !e.multiple ? (b(), W(h(iy), { key: 1 }, {
                                default: $(() => [
                                  N(Be, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : Q("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (b(), O("p", Tb, "نتیجه‌ای پیدا نشد"))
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
}, hl = {
  __name: "SelectBox",
  setup(e) {
    const t = M(), n = At([]), l = M(), o = M(""), r = M(!1), i = M(!1);
    let a = "";
    function u() {
      var v, g, C;
      const s = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!s) return;
      const d = Array.from(s.options, (w, y) => ({ label: w.label, value: y, disabled: w.disabled })), p = JSON.stringify(d);
      p !== a && (n.value = d, a = p), l.value = s.selectedIndex < 0 ? null : s.selectedIndex, r.value = s.disabled, i.value = s.required && !s.value;
      const f = s.closest("label");
      o.value = s.getAttribute("aria-label") || ((C = (g = f == null ? void 0 : f.firstChild) == null ? void 0 : g.textContent) == null ? void 0 : C.trim()) || s.name || "انتخاب";
    }
    function c(s) {
      const d = t.value.querySelector("select");
      d.selectedIndex = s, d.dispatchEvent(new Event("change", { bubbles: !0 })), Ue(u);
    }
    return Ye(u), Pn(u), (s, d) => (b(), O("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      D("span", {
        hidden: "",
        onChange: u,
        onInvalidCapture: d[0] || (d[0] = We((p) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        ae(s.$slots, "default")
      ], 32),
      N(wa, {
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
}, Rb = { class: "ck-field" }, Fb = ["aria-required", "id", "aria-describedby", "aria-invalid"], qb = ["value"], Mb = ["aria-required", "id", "aria-describedby", "aria-invalid"], Db = ["aria-required", "id", "aria-describedby", "aria-invalid"], Vb = ["id", "role"], Lb = { key: 1 }, Bt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ St({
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
    const t = Mt(e, "modelValue"), n = yr();
    return (l, o) => (b(), O("div", Rb, [
      N(h(by), { for: h(n) }, {
        default: $(() => [
          xe(ee(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (b(), W(hl, { key: 0 }, {
        default: $(() => [
          wt(D("select", Oe(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: h(n),
            "onUpdate:modelValue": o[0] || (o[0] = (r) => t.value = r),
            "aria-describedby": h(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (b(!0), O(ce, null, Ve(e.options, (r) => (b(), O("option", {
              key: r,
              value: r
            }, ee(r), 9, qb))), 128))
          ], 16, Fb), [
            [Gl, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? wt((b(), O("textarea", Oe({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[1] || (o[1] = (r) => t.value = r),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Mb)), [
        [lo, t.value]
      ]) : wt((b(), O("input", Oe({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[2] || (o[2] = (r) => t.value = r),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Db)), [
        [Hp, t.value]
      ]),
      ae(l.$slots, "action", { id: h(n) }),
      wt(D("small", {
        id: h(n) + "-hint",
        class: et({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ae(l.$slots, "hintIcon", { key: 0 }) : Q("", !0),
        xe(ee(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (b(), O("span", Lb, ee(String(t.value ?? "").length) + " از " + ee(l.$attrs.maxlength) + " نویسه", 1)) : Q("", !0)
      ], 10, Vb), [
        [Rt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Ms = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ St({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue"), n = M(!1);
    return de(t, (l) => {
      l || (n.value = !1);
    }), (l, o) => (b(), W(Bt, Oe({
      modelValue: t.value,
      "onUpdate:modelValue": o[1] || (o[1] = (r) => t.value = r)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: $(({ id: r }) => [
        N(ze, {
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
}), Oo = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), Bb = {
  key: 0,
  class: "dialog-head"
}, Nb = { class: "dialog-body" }, jb = {
  key: 2,
  class: "dialog-actions"
}, sr = {
  __name: "Overlay",
  props: /* @__PURE__ */ St({
    title: String,
    drawer: { type: Boolean, default: Oo.drawer },
    header: { type: Boolean, default: Oo.header },
    close: { type: Boolean, default: Oo.close },
    footer: { type: Boolean, default: Oo.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue");
    let n;
    function l() {
      n = document.activeElement;
    }
    function o(r) {
      n != null && n.isConnected && (r.preventDefault(), n.focus());
    }
    return (r, i) => (b(), W(h(hh), {
      open: t.value,
      "onUpdate:open": i[0] || (i[0] = (a) => t.value = a)
    }, {
      default: $(() => [
        N(h(Jh), null, {
          default: $(() => [
            N(h(zh), { class: "lab-mask" }),
            N(h(jh), {
              class: et(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: o
            }, {
              default: $(() => [
                e.header && (e.title || e.close) ? (b(), O("div", Bb, [
                  e.title ? (b(), W(h(Ss), { key: 0 }, {
                    default: $(() => [
                      xe(ee(e.title), 1)
                    ]),
                    _: 1
                  })) : Q("", !0),
                  e.close ? (b(), W(h(gh), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: $(() => [...i[1] || (i[1] = [
                      xe("×", -1)
                    ])]),
                    _: 1
                  })) : Q("", !0)
                ])) : Q("", !0),
                !e.header || !e.title ? (b(), W(h(Ss), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: $(() => [
                    xe(ee(e.label), 1)
                  ]),
                  _: 1
                })) : Q("", !0),
                D("div", Nb, [
                  ae(r.$slots, "default")
                ]),
                e.footer && r.$slots.footer ? (b(), O("div", jb, [
                  ae(r.$slots, "footer")
                ])) : Q("", !0)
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
}, Ub = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, Hb = { class: "dt-photo" }, Kb = ["src", "alt"], Ds = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = M(!1);
    return de(
      () => t.src,
      () => n.value = !1
    ), (l, o) => (b(), O("span", Hb, [
      e.src && !n.value ? (b(), O("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: o[0] || (o[0] = (r) => n.value = !0)
      }, null, 40, Kb)) : (b(), W(Be, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function zb(e, t, { search: n = "", filters: l = {}, sort: o = [], locale: r = "fa" }) {
  const i = Kn(n), a = t.filter((d) => d.searchable !== !1), u = [];
  for (const { key: d, type: p } of t) {
    const f = l[d];
    if (f != null) {
      if (p === "number" || p === "date") {
        const v = p === "number" ? (g) => Number(
          String(g).replace(/[۰-۹٠-٩]/g, (C) => C.charCodeAt(0) & 15)
        ) : String;
        for (const g of ["min", "max"]) {
          if (f[g] == null || f[g] === "") continue;
          const C = v(f[g]);
          u.push(
            (w) => w[d] != null && w[d] !== "" && (g === "min" ? v(w[d]) >= C : v(w[d]) <= C)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const v = new Set(f);
          u.push((g) => v.has(g[d]));
        }
      } else if (Kn(f)) {
        const v = Kn(f);
        u.push((g) => Kn(g[d]).includes(v));
      }
    }
  }
  const c = i || u.length ? e.filter(
    (d) => u.every((p) => p(d)) && (!i || a.some((p) => Kn(d[p.key]).includes(i)))
  ) : e;
  if (!o.length) return c;
  const s = new Intl.Collator(r, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, p) => {
    for (const { key: f, desc: v } of o) {
      const g = d[f], C = p[f];
      if (g == null && C == null) continue;
      if (g == null || C == null) return g == null ? 1 : -1;
      const w = typeof g == "number" && typeof C == "number" ? g - C : s(g, C);
      if (w) return v ? -w : w;
    }
    return 0;
  });
}
function Wb(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function Gb(e, t, n) {
  const l = e.find((r) => r.key === t), o = n ? e.slice() : [];
  return l ? l.desc ? o.filter((r) => r.key !== t) : n ? o.map((r) => r.key === t ? { key: t, desc: !0 } : r) : [{ key: t, desc: !0 }] : [...o, { key: t, desc: !1 }];
}
function Jb(e, t) {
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
function Ao(e, t = {}) {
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
const Jl = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var o;
  return _t("span", { class: "pill", "data-tone": e }, [
    (o = n.default) == null ? void 0 : o.call(n),
    t && _t(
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
Jl.props = ["tone", "removeLabel"];
Jl.emits = ["remove"];
const Ca = ({ tone: e = "info", toast: t }, { slots: n, emit: l }) => {
  var o;
  return _t(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (o = n.default) == null ? void 0 : o.call(n),
      t && _t(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => l("dismiss")
        },
        "×"
      )
    ]
  );
};
Ca.props = { tone: String, toast: Boolean };
Ca.emits = ["dismiss"];
const qi = ({ skeleton: e, label: t = "در حال بارگذاری" }) => _t("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  _t("span", { class: e ? "ck-hidden" : "ck-spin" }),
  _t("span", { class: e ? "ck-hidden" : "" }, t)
]);
qi.props = { skeleton: Boolean, label: String };
const cd = ({ items: e, label: t = "مسیر صفحه" }) => _t(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: l }, o) => o === e.length - 1 ? _t("span", { "aria-current": "page" }, n) : _t("a", { href: l }, n)
  )
);
cd.props = ["items", "label"];
const ri = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), Yb = {
  __name: "Pagination",
  props: /* @__PURE__ */ St({
    total: Number,
    edges: { type: Boolean, default: ri.edges },
    siblings: { type: Number, default: ri.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: ri.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue");
    return (n, l) => (b(), W(h($y), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (o) => t.value = o),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: $(() => [
        N(h(Vy), { class: "ck-pages lab-pages" }, {
          default: $(({ items: o }) => [
            e.edges ? (b(), W(h(Iy), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: $(() => [...l[1] || (l[1] = [
                D("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  D("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : Q("", !0),
            N(h(Hy), { "aria-label": "قبلی" }, {
              default: $(() => [
                N(Be, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (b(!0), O(ce, null, Ve(o, (r, i) => (b(), O(ce, { key: i }, [
              r.type === "page" ? (b(), W(h(By), {
                key: 0,
                value: r.value,
                "aria-label": "صفحهٔ " + r.value.toLocaleString(e.locale)
              }, {
                default: $(() => [
                  xe(ee(r.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (b(), W(h(Oy), {
                key: 1,
                index: i
              }, {
                default: $(() => [...l[2] || (l[2] = [
                  xe("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            N(h(jy), { "aria-label": "بعدی" }, {
              default: $(() => [
                N(Be, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (b(), W(h(Fy), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: $(() => [...l[3] || (l[3] = [
                D("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  D("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : Q("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, Xb = ["aria-label", "placeholder", "onKeydown"], Zb = ["aria-label"], Qb = {
  __name: "SearchBox",
  props: /* @__PURE__ */ St({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = Mt(e, "modelValue"), l = M(n.value), o = M();
    let r;
    de(n, (c) => {
      clearTimeout(r), l.value = c;
    });
    function i() {
      clearTimeout(r), n.value = l.value;
    }
    function a() {
      l.value = "", i();
    }
    function u() {
      clearTimeout(r), r = setTimeout(i, t.delay);
    }
    return $t(() => clearTimeout(r)), (c, s) => (b(), O("div", {
      class: "ck-search",
      onClick: s[2] || (s[2] = (d) => o.value.focus())
    }, [
      ae(c.$slots, "default"),
      wt(D("input", {
        ref_key: "field",
        ref: o,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": s[0] || (s[0] = (d) => l.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: u,
        onKeydown: [
          vt(We(i, ["prevent"]), ["enter"]),
          vt(We(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, Xb), [
        [lo, l.value]
      ]),
      e.clearLabel && l.value ? (b(), O("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: s[1] || (s[1] = (d) => {
          a(), o.value.focus();
        })
      }, [...s[3] || (s[3] = [
        D("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          D("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, Zb)) : Q("", !0)
    ]));
  }
}, e0 = Object.freeze({ calendar: "persian" }), On = 864e5, t0 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), n0 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), ul = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Mr(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    t0.formatToParts(e * On).map((o) => [o.type, Number(o.value)])
  );
  return { year: l, month: t, date: n };
}
const Mi = (e) => new Date(e * On).toISOString().slice(0, 10), Po = (e) => Date.parse(e + "T00:00:00Z") / On;
function ii() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / On;
}
function l0(e) {
  const { year: t, month: n, date: l } = Mr(e);
  return ul(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function Dr(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / On;
  return n - Mr(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Vs = Dr(1200), Ls = Dr(1600) - 1, ai = (e) => (e % 7 + 12) % 7;
function dd(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function o0(e) {
  const t = dd(e);
  if (!t) return null;
  const [n, l, o] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || o < 1 || o > 31) return null;
  const r = Dr(n, l) + o - 1;
  return Mr(r).month === l ? r : null;
}
const r0 = { months: n0, parts: Mr, start: Dr, display: l0, parse: o0 }, fd = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * On);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / On;
  },
  display(e) {
    return ul(Mi(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = dd(e);
    if (!t) return null;
    const [n, l, o] = t;
    if (n < 1e3 || l < 1 || l > 12 || o < 1 || o > 31) return null;
    const r = Date.UTC(n, l - 1, o) / On;
    return fd.parts(r).month === l ? r : null;
  }
}, i0 = { class: "ck-field" }, a0 = ["for"], s0 = { class: "ck-date" }, u0 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], c0 = ["aria-label", "disabled"], d0 = ["id"], f0 = ["aria-label"], p0 = { class: "between" }, v0 = { class: "ck-month" }, h0 = ["disabled"], m0 = ["value"], g0 = ["value", "disabled"], y0 = ["value"], b0 = ["value"], w0 = ["disabled"], C0 = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], _0 = { class: "ck-actions" }, x0 = ["disabled"], Bs = {
  __name: "DatePicker",
  props: /* @__PURE__ */ St({
    label: { default: "تاریخ" },
    calendar: { default: e0.calendar },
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
      () => t.calendar === "gregory" ? fd : r0
    ), l = (F) => n.value.parts(F), o = (F, le) => n.value.start(F, le), r = (F) => n.value.display(F), i = (F) => n.value.parse(F), a = P(() => n.value.months), u = Mt(e, "modelValue"), c = yr(), s = M(), d = M(), p = M(""), f = M(""), v = M(ii()), g = M(ii()), C = P(
      () => t.min ? Math.max(Vs, Po(t.min)) : Vs
    ), w = P(
      () => t.max ? Math.min(Ls, Po(t.max)) : Ls
    ), y = P(() => u.value ? Po(u.value) : null), m = P(() => l(v.value)), _ = P(() => o(m.value.year, m.value.month)), R = P(
      () => m.value.month === 12 ? o(m.value.year + 1) : o(m.value.year, m.value.month + 1)
    ), T = P(
      () => Array.from(
        { length: Math.max(0, l(w.value).year - l(C.value).year + 1) },
        (F, le) => l(C.value).year + le
      )
    );
    function V(F) {
      return F >= C.value && F <= w.value;
    }
    function z(F = "") {
      var le;
      f.value = F, (le = d.value) == null || le.setCustomValidity(F);
    }
    function E(F) {
      z(
        F == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : V(F) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    de(
      [u, d, n],
      ([F]) => {
        const le = F ? Po(F) : null;
        p.value = le === null ? "" : Number.isFinite(le) ? r(le) : F, F ? E(le) : z();
      },
      { immediate: !0 }
    ), de([C, w], () => E(i(p.value)));
    function ne() {
      const F = i(p.value);
      E(F), f.value || (u.value = F === null ? "" : Mi(F), F !== null && (p.value = r(F)));
    }
    function H(F) {
      V(F) && (u.value = Mi(F), p.value = r(F), z(), s.value.close());
    }
    function A() {
      p.value = "", u.value = "", z(), s.value.close(), d.value.focus();
    }
    function I(F, le = !0) {
      v.value = Math.max(C.value, Math.min(w.value, F)), le && Ue(() => {
        var j;
        return (j = s.value.querySelector('[tabindex="0"]')) == null ? void 0 : j.focus();
      });
    }
    function J() {
      g.value = ii(), s.value.showModal(), I(Number.isFinite(y.value) ? y.value : g.value);
    }
    function ve(F, le, j = !1) {
      const _e = le === 12 ? o(F + 1) : o(F, le + 1);
      I(Math.min(o(F, le) + m.value.date - 1, _e - 1), j);
    }
    function fe(F, le = !1) {
      const { year: j, month: _e } = l(F > 0 ? R.value : _.value - 1);
      ve(j, _e, le);
    }
    function K(F) {
      const le = v.value, j = getComputedStyle(s.value).direction === "rtl", _e = {
        ArrowLeft: j ? 1 : -1,
        ArrowRight: j ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -ai(le),
        End: 6 - ai(le)
      }[F.key];
      if (_e !== void 0) I(le + _e);
      else if (["PageUp", "PageDown"].includes(F.key)) {
        const Ae = F.key === "PageUp" ? -1 : 1;
        F.shiftKey ? ve(m.value.year + Ae, m.value.month, !0) : fe(Ae, !0);
      } else return;
      F.preventDefault();
    }
    return (F, le) => (b(), O("div", i0, [
      D("label", { for: h(c) }, ee(e.label), 9, a0),
      D("div", s0, [
        wt(D("input", {
          ref_key: "input",
          ref: d,
          id: h(c),
          "onUpdate:modelValue": le[0] || (le[0] = (j) => p.value = j),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": h(c) + "hint",
          onInput: le[1] || (le[1] = (j) => z()),
          onInvalid: le[2] || (le[2] = (j) => E(i(p.value))),
          onBlur: ne,
          onKeydown: [
            vt(We(ne, ["prevent"]), ["enter"]),
            vt(We(J, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, u0), [
          [lo, p.value]
        ]),
        D("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || C.value > w.value,
          onClick: J
        }, [...le[10] || (le[10] = [
          D("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            D("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            D("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, c0)
      ]),
      D("small", {
        id: h(c) + "hint",
        "aria-live": "polite",
        class: et({ "ck-error": f.value })
      }, ee(f.value || "سال / ماه / روز"), 11, d0),
      D("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: s,
        "aria-label": "انتخاب " + e.label,
        onClick: le[9] || (le[9] = We((j) => s.value.close(), ["self"]))
      }, [
        D("div", null, [
          D("div", p0, [
            D("strong", null, ee(e.label), 1),
            D("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: le[3] || (le[3] = (j) => s.value.close())
            }, " × ")
          ]),
          D("div", v0, [
            D("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: _.value <= C.value,
              onClick: le[4] || (le[4] = (j) => fe(-1))
            }, " ‹ ", 8, h0),
            N(hl, null, {
              default: $(() => [
                D("select", {
                  "aria-label": "ماه",
                  value: m.value.month,
                  onChange: le[5] || (le[5] = (j) => ve(m.value.year, +j.target.value))
                }, [
                  (b(!0), O(ce, null, Ve(a.value, (j, _e) => (b(), O("option", {
                    key: j,
                    value: _e + 1,
                    disabled: _e + 1 < (m.value.year === l(C.value).year ? l(C.value).month : 1) || _e + 1 > (m.value.year === l(w.value).year ? l(w.value).month : 12)
                  }, ee(j), 9, g0))), 128))
                ], 40, m0)
              ]),
              _: 1
            }),
            N(hl, null, {
              default: $(() => [
                D("select", {
                  "aria-label": "سال",
                  value: m.value.year,
                  onChange: le[6] || (le[6] = (j) => ve(+j.target.value, m.value.month))
                }, [
                  (b(!0), O(ce, null, Ve(T.value, (j) => (b(), O("option", {
                    key: j,
                    value: j
                  }, ee(h(ul)(j)), 9, b0))), 128))
                ], 40, y0)
              ]),
              _: 1
            }),
            D("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: R.value > w.value,
              onClick: le[7] || (le[7] = (j) => fe(1))
            }, " › ", 8, w0)
          ]),
          D("div", {
            class: "ck-grid",
            onKeydown: K
          }, [
            (b(), O(ce, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (j) => D("small", { key: j }, ee(j), 1)), 64)),
            (b(!0), O(ce, null, Ve(h(ai)(_.value), (j) => (b(), O("span", {
              key: "pad" + j
            }))), 128)),
            (b(!0), O(ce, null, Ve(R.value - _.value, (j) => (b(), O("button", {
              type: "button",
              key: j,
              "aria-label": h(ul)(j) + " " + a.value[m.value.month - 1] + " " + h(ul)(m.value.year),
              tabindex: _.value + j - 1 === v.value ? 0 : -1,
              disabled: !V(_.value + j - 1),
              "aria-current": _.value + j - 1 === g.value ? "date" : void 0,
              "aria-pressed": _.value + j - 1 === y.value,
              onClick: (_e) => H(_.value + j - 1)
            }, ee(h(ul)(j)), 9, C0))), 128))
          ], 32),
          D("div", _0, [
            D("button", {
              type: "button",
              disabled: !V(g.value),
              onClick: le[8] || (le[8] = (j) => H(g.value))
            }, " امروز", 8, x0),
            e.required ? Q("", !0) : (b(), O("button", {
              key: 0,
              type: "button",
              onClick: A
            }, " پاک کردن "))
          ])
        ])
      ], 8, f0)
    ]));
  }
}, S0 = { key: 0 }, k0 = { key: 1 }, E0 = { class: "row" }, O0 = {
  __name: "TableFilters",
  props: /* @__PURE__ */ St({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ St(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = Mt(e, "modelValue"), o = t, r = M({});
    de(l, (a) => {
      a && (r.value = Object.fromEntries(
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
    function i() {
      const a = {};
      for (const [u, c] of Object.entries(r.value))
        c != null && (typeof c == "object" ? Object.values(c).some((s) => s != null && s !== "") : String(c).trim()) && (a[u] = c);
      o("apply", a), l.value = !1;
    }
    return (a, u) => (b(), W(sr, {
      modelValue: l.value,
      "onUpdate:modelValue": u[1] || (u[1] = (c) => l.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: $(() => [
        l.value ? (b(), O("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: We(i, ["prevent"])
        }, [
          (b(!0), O(ce, null, Ve(e.columns, (c) => (b(), O(ce, {
            key: c.key
          }, [
            c.options ? (b(), O("div", S0, [
              N(wa, {
                "show-label": "",
                modelValue: r.value[c.key],
                "onUpdate:modelValue": (s) => r.value[c.key] = s,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (b(), O("fieldset", k0, [
              D("legend", null, ee(c.label), 1),
              c.type === "date" ? (b(), O(ce, { key: 0 }, [
                N(Bs, {
                  label: "از تاریخ",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (s) => r.value[c.key].min = s
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Bs, {
                  label: "تا تاریخ",
                  min: r.value[c.key].min,
                  modelValue: r.value[c.key].max,
                  "onUpdate:modelValue": (s) => r.value[c.key].max = s
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (b(), O(ce, { key: 1 }, [
                N(Bt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (s) => r.value[c.key].min = s
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Bt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: r.value[c.key].min,
                  modelValue: r.value[c.key].max,
                  "onUpdate:modelValue": (s) => r.value[c.key].max = s
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (b(), W(Bt, {
              key: 2,
              label: c.label,
              modelValue: r.value[c.key],
              "onUpdate:modelValue": (s) => r.value[c.key] = s
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          D("div", E0, [
            N(ze, { type: "submit" }, {
              default: $(() => [...u[2] || (u[2] = [
                xe("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            N(ze, {
              variant: "ghost",
              onClick: u[0] || (u[0] = (c) => {
                o("apply", {}), l.value = !1;
              })
            }, {
              default: $(() => [...u[3] || (u[3] = [
                xe("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : Q("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, A0 = ["data-view", "data-density"], P0 = { class: "dt-head" }, $0 = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, T0 = ["title", "aria-label", "aria-pressed", "onClick"], I0 = {
  key: 0,
  class: "dt-tools dt-primary"
}, R0 = { key: 0 }, F0 = ["aria-expanded"], q0 = { class: "lab-layout" }, M0 = { key: 0 }, D0 = { key: 1 }, V0 = { key: 1 }, L0 = ["disabled", "aria-pressed", "onClick"], B0 = ["disabled", "aria-label", "onClick"], N0 = ["disabled", "aria-label", "onClick"], j0 = { key: 3 }, U0 = { class: "layout-actions" }, H0 = {
  key: 3,
  class: "dt-tools"
}, K0 = ["onClick"], z0 = {
  key: 4,
  class: "dt-tools dt-selection"
}, W0 = {
  key: 5,
  class: "dt-cardtools"
}, G0 = { key: 0 }, J0 = ["disabled", "checked", "indeterminate"], Y0 = ["value"], X0 = ["onClick"], Z0 = {
  key: 6,
  class: "dt-records"
}, Q0 = ["onClick"], ew = { class: "dt-record-top" }, tw = ["type", "name", "aria-label", "checked", "onChange"], nw = { class: "dt-record-title" }, lw = ["aria-expanded", "onClick"], ow = {
  key: 1,
  class: "dt-description"
}, rw = ["aria-label", "aria-busy"], iw = ["aria-label"], aw = {
  key: 0,
  style: { width: "48px" }
}, sw = {
  key: 1,
  style: { width: "48px" }
}, uw = {
  key: 0,
  scope: "col"
}, cw = ["disabled", "checked", "indeterminate"], dw = {
  key: 1,
  class: "ck-hidden"
}, fw = {
  key: 1,
  scope: "col"
}, pw = ["aria-sort"], vw = ["onClick", "title"], hw = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], mw = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, gw = { key: 0 }, yw = ["onClick"], bw = { key: 0 }, ww = ["type", "name", "aria-label", "checked", "onChange"], Cw = { key: 1 }, _w = ["aria-label", "aria-expanded", "onClick"], xw = {
  key: 2,
  class: "dt-actions"
}, Sw = { class: "record-actions" }, kw = { key: 0 }, Ew = ["colspan"], Ow = { class: "dt-message" }, Aw = {
  key: 9,
  class: "dt-message"
}, Pw = {
  key: 10,
  class: "dt-message"
}, $w = {
  key: 11,
  class: "dt-foot"
}, Tw = {
  key: 0,
  class: "page-size"
}, Iw = ["value"], Rw = { "aria-live": "polite" }, Fw = {
  __name: "DataTable",
  props: /* @__PURE__ */ St({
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
  emits: /* @__PURE__ */ St(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = kf(), l = e, o = t;
    function r(U, L) {
      var k;
      !U.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((k = window.getSelection()) != null && k.toString()) && o("open", L);
    }
    const i = Mt(e, "selected"), a = P(() => ({
      ...Ub,
      ...l.features
    })), u = M(!1), c = yr(), s = M(1), d = M(l.sizes[0]), p = M(""), f = M({}), v = M([]), g = M(/* @__PURE__ */ new Set()), C = M(!1), w = M(!1), y = At({ rows: [], total: 0 }), m = M(!1), _ = M(!1), R = M(0), T = P(() => l.loading || m.value), V = P(
      () => l.error || (_.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), z = (U) => U.toLocaleString(l.locale), E = (U) => U[l.rowKey], ne = P(
      () => l.columns.filter((U) => U.filterable !== !1)
    ), H = P((U) => {
      const L = {
        locale: l.locale,
        search: a.value.search ? p.value : "",
        sort: a.value.sort ? v.value : [],
        filters: a.value.filters ? { ...f.value } : {}
      };
      return U && U.search === L.search && U.locale === L.locale && JSON.stringify(U.sort) === JSON.stringify(L.sort) && JSON.stringify(U.filters) === JSON.stringify(L.filters) ? U : L;
    }), A = P(() => [...l.sizes].sort((U, L) => U - L)), I = P(() => a.value.pagination ? d.value : 0);
    de(
      [H, I],
      () => {
        s.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), de(
      () => l.sizes,
      (U) => {
        U.includes(d.value) || (d.value = U[0]);
      }
    ), de(
      () => a.value.selection,
      () => i.value = []
    ), de(
      () => a.value.multiSort,
      (U) => {
        U || (v.value = v.value.slice(0, 1));
      }
    );
    const J = P(
      () => l.loadPage ? y.value.rows : zb(l.rows, l.columns, H.value)
    ), ve = P(
      () => l.loadPage ? y.value.total : J.value.length
    ), fe = P(
      () => I.value ? Math.max(1, Math.ceil(ve.value / I.value)) : 1
    );
    de([s], () => g.value.clear()), de(fe, (U) => {
      s.value > U && (s.value = U);
    });
    const K = P(
      () => l.loadPage ? J.value : Wb(J.value, s.value, I.value)
    );
    de(K, (U) => o("visible", U), { immediate: !0 }), de(
      [() => l.loadPage, H, s, I, R],
      async ([U, L, k, Se], ct, Tl) => {
        if (m.value = !1, _.value = !1, !U) return;
        const Dn = new AbortController();
        Tl(() => Dn.abort()), m.value = !0;
        try {
          const Vn = await U(
            {
              ...L,
              sort: JSON.parse(JSON.stringify(L.sort)),
              filters: JSON.parse(JSON.stringify(L.filters)),
              page: k,
              size: Se
            },
            Dn.signal
          );
          if (Dn.signal.aborted) return;
          if (!Array.isArray(Vn.rows) || !Number.isSafeInteger(Vn.total) || Vn.total < 0)
            throw Error("Invalid page");
          y.value = Vn, o("loaded", Vn.total);
        } catch (Vn) {
          Dn.signal.aborted || (_.value = !0, o("load-error", Vn));
        } finally {
          Dn.signal.aborted || (m.value = !1);
        }
      },
      { immediate: !0 }
    );
    function F() {
      R.value++, o("retry");
    }
    const le = P(() => new Set(i.value)), j = P(
      () => K.value.filter((U) => le.value.has(E(U))).length
    );
    function _e(U) {
      const L = new Set(i.value);
      for (const k of K.value)
        U ? L.add(E(k)) : L.delete(E(k));
      i.value = [...L];
    }
    function Ae(U, L) {
      const k = E(U);
      i.value = a.value.selection === "single" ? [k] : L ? [...i.value, k] : i.value.filter((Se) => Se !== k);
    }
    function Ze(U) {
      g.value.has(U) ? g.value.delete(U) : g.value.add(U);
    }
    const Ne = P(
      () => l.storageKey && a.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Pe = M(!0);
    function Je() {
      try {
        return Ne.value ? JSON.parse(localStorage.getItem(Ne.value)) : null;
      } catch {
        return Pe.value = !1, null;
      }
    }
    const Ce = Je();
    l.sizes.includes(Ce == null ? void 0 : Ce.size) && (d.value = Ce.size);
    const we = M(Ao(l.columns, Ce));
    de(Ne, () => {
      Pe.value = !0;
      const U = Je();
      we.value = Ao(l.columns, U), d.value = l.sizes.includes(U == null ? void 0 : U.size) ? U.size : l.sizes[0];
    }), de(
      () => l.columns,
      (U) => we.value = Ao(U, we.value)
    );
    const De = M(!1);
    de(
      [we, d, De],
      ([U, L, k]) => {
        if (Ne.value && !k)
          try {
            localStorage.setItem(Ne.value, JSON.stringify({ ...U, size: L })), Pe.value = !0;
          } catch {
            Pe.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ot = P(
      () => ["density", "hide", "reorder", "pin"].some((U) => a.value[U])
    ), ot = P(() => new Map(l.columns.map((U) => [U.key, U]))), x = P(() => a.value.pin ? we.value.pin : null), S = P(() => (a.value.reorder ? we.value.order : [...ot.value.keys()]).filter((L) => !a.value.hide || !we.value.hidden.includes(L)).map((L) => ot.value.get(L)).sort((L, k) => +(k.key === x.value) - +(L.key === x.value))), q = P(() => S.value.map((U) => U.key)), Z = P(() => a.value.csv || a.value.sort && a.value.multiSort && !n.sortTools), Y = P(
      () => +!!a.value.selection + +!!a.value.details + +!!a.value.actions
    ), G = P(() => {
      const U = a.value.reorder ? we.value.order : [...ot.value.keys()];
      return x.value ? [x.value, ...U.filter((L) => L !== x.value)] : U;
    });
    function se(U, L) {
      const k = [...G.value];
      !k[U + L] || k[U] === x.value || k[U + L] === x.value || (k.splice(U + L, 0, ...k.splice(U, 1)), we.value.order = k);
    }
    function ie(U) {
      U.some((L) => ot.value.has(L)) && (we.value.hidden = we.value.order.filter((L) => !U.includes(L)), we.value.hidden.includes(x.value) && (we.value.pin = null));
    }
    function oe() {
      we.value = Ao(l.columns), d.value = l.sizes[0];
    }
    function X(U) {
      return a.value.resize ? we.value.widths[U.key] : U.width || 150;
    }
    function me(U, L) {
      we.value.widths[U.key] = Math.max(100, Math.min(600, L));
    }
    function ue(U) {
      return getComputedStyle(U).direction === "rtl";
    }
    function ge(U, L) {
      const k = U.currentTarget, Se = ue(k) ? -1 : 1, ct = X(L), Tl = U.clientX;
      k.setPointerCapture(U.pointerId), De.value = !0, k.onpointermove = (Dn) => me(L, ct + Se * (Dn.clientX - Tl)), k.onlostpointercapture = () => {
        k.onpointermove = null, De.value = !1;
      };
    }
    function he(U) {
      return H.value.sort.find((L) => L.key === U.key);
    }
    function B() {
      v.value = [];
    }
    function te(U, L) {
      v.value = Gb(
        v.value,
        U.key,
        a.value.multiSort && (L.shiftKey || u.value)
      );
    }
    function re() {
      const U = Jb(
        l.loadPage ? K.value : J.value,
        S.value.filter((k) => k.exportable !== !1)
      ), L = document.createElement("a");
      L.href = URL.createObjectURL(
        new Blob([U], { type: "text/csv;charset=utf-8" })
      ), L.download = l.title + ".csv", L.click(), setTimeout(() => URL.revokeObjectURL(L.href), 1e3);
    }
    const pe = M(), ke = M(!1), Te = M(""), Fe = M(!1), Ke = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Qe = P(
      () => l.views.includes(Te.value) ? Te.value : ke.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let je;
    Ye(() => {
      l.views.length > 1 && (je = new ResizeObserver(
        ([U]) => ke.value = U.contentRect.width < 580
      ), je.observe(pe.value));
    }), $t(() => je == null ? void 0 : je.disconnect());
    const it = P(() => l.imageKey && a.value.images !== !1), Vt = M("");
    return (U, L) => (b(), O("section", {
      ref_key: "host",
      ref: pe,
      class: et(["dt", { "dt-more": Fe.value }]),
      "data-view": Qe.value,
      "data-density": a.value.density ? we.value.density : "normal"
    }, [
      D("div", P0, [
        D("h2", null, [
          xe(ee(e.title) + " ", 1),
          D("small", null, ee(z(ve.value)), 1)
        ]),
        e.views.length > 1 ? (b(), O("div", $0, [
          (b(!0), O(ce, null, Ve(e.views, (k) => (b(), O("button", {
            type: "button",
            key: k,
            title: Ke[k][0],
            "aria-label": Ke[k][0],
            "aria-pressed": Qe.value === k,
            onClick: (Se) => Te.value = k
          }, [
            N(Be, {
              name: Ke[k][1],
              size: 17
            }, null, 8, ["name"]),
            D("span", null, ee(Ke[k][0]), 1)
          ], 8, T0))), 128))
        ])) : Q("", !0),
        a.value.sort && a.value.multiSort && Qe.value === "table" ? ae(U.$slots, "sortTools", {
          key: 1,
          clear: B,
          orders: H.value.sort
        }) : Q("", !0),
        ae(U.$slots, "toolbar")
      ]),
      a.value.search || a.value.filters || Ot.value || a.value.csv || a.value.multiSort && a.value.sort ? (b(), O("div", I0, [
        a.value.search ? (b(), W(Qb, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: p.value,
          "onUpdate:modelValue": L[0] || (L[0] = (k) => p.value = k),
          label: "جست‌وجو در " + e.title
        }, {
          default: $(() => [
            N(Be, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : Q("", !0),
        a.value.filters ? (b(), W(ze, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: L[1] || (L[1] = (k) => {
            w.value = !w.value, C.value = !1, Fe.value = !1;
          })
        }, {
          default: $(() => [
            N(Be, {
              name: "funnel",
              size: 16
            }),
            L[19] || (L[19] = xe("فیلتر ", -1)),
            Object.keys(f.value).length ? (b(), O("span", R0, ee(z(Object.keys(f.value).length)), 1)) : Q("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : Q("", !0),
        Z.value ? (b(), O("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Fe.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: L[2] || (L[2] = (k) => {
            Fe.value = !Fe.value, C.value = !1, w.value = !1;
          })
        }, [
          N(Be, { name: "ellipsis" })
        ], 8, F0)) : Q("", !0),
        a.value.sort && a.value.multiSort && !U.$slots.sortTools ? wt((b(), W(ze, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": u.value,
          size: "sm",
          variant: u.value ? "soft" : "outline",
          onClick: L[3] || (L[3] = (k) => u.value = !u.value)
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
          [Rt, Fe.value]
        ]) : Q("", !0),
        Ot.value ? wt((b(), W(ze, {
          key: 4,
          class: et({ "dt-extra": Z.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: L[4] || (L[4] = (k) => {
            C.value = !C.value, w.value = !1;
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
          [Rt, Fe.value || !Z.value]
        ]) : Q("", !0),
        a.value.csv ? wt((b(), W(ze, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: T.value || !!V.value || !K.value.length,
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
          [Rt, Fe.value]
        ]) : Q("", !0)
      ])) : Q("", !0),
      a.value.filters ? (b(), W(O0, {
        key: 1,
        modelValue: w.value,
        "onUpdate:modelValue": L[5] || (L[5] = (k) => w.value = k),
        columns: ne.value,
        filters: f.value,
        onApply: L[6] || (L[6] = (k) => f.value = k)
      }, null, 8, ["modelValue", "columns", "filters"])) : Q("", !0),
      C.value ? ae(U.$slots, "displaySettings", {
        key: 2,
        pinned: x.value,
        ordered: G.value,
        shown: q.value,
        choose: ie,
        prefs: we.value,
        features: a.value,
        move: se,
        reset: oe,
        saved: Pe.value,
        close: () => C.value = !1
      }, () => [
        N(sr, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": L[9] || (L[9] = (k) => C.value = !1)
        }, {
          default: $(() => [
            D("div", q0, [
              a.value.density ? (b(), O("label", M0, [
                L[23] || (L[23] = xe("تراکم ردیف‌ها ", -1)),
                N(hl, null, {
                  default: $(() => [
                    wt(D("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": L[7] || (L[7] = (k) => we.value.density = k)
                    }, [...L[22] || (L[22] = [
                      D("option", { value: "compact" }, "فشرده", -1),
                      D("option", { value: "normal" }, "معمولی", -1),
                      D("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Gl, we.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : Q("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (b(), O("strong", D0, "چیدمان ستون‌ها")) : Q("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (b(), W(Mp, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: $(() => [
                  (b(!0), O(ce, null, Ve(G.value, (k, Se) => (b(), O("div", {
                    key: k,
                    class: "lab-position"
                  }, [
                    a.value.hide ? (b(), W(ba, {
                      key: 0,
                      "model-value": q.value.includes(k),
                      disabled: q.value.length === 1 && q.value.includes(k),
                      "onUpdate:modelValue": (ct) => ie(ct ? [...q.value, k] : q.value.filter((Tl) => Tl !== k))
                    }, {
                      default: $(() => [
                        xe(ee(ot.value.get(k).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (b(), O("span", V0, ee(ot.value.get(k).label), 1)),
                    a.value.pin ? (b(), O("button", {
                      key: 2,
                      disabled: a.value.hide && we.value.hidden.includes(k),
                      "aria-pressed": we.value.pin === k,
                      onClick: (ct) => we.value.pin = we.value.pin === k ? null : k
                    }, ee(we.value.pin === k ? "آزاد کردن" : "ثابت"), 9, L0)) : Q("", !0),
                    a.value.reorder ? (b(), O(ce, { key: 3 }, [
                      D("button", {
                        disabled: !Se || G.value[Se - 1] === x.value,
                        "aria-label": "بالا بردن " + ot.value.get(k).label,
                        onClick: (ct) => se(Se, -1)
                      }, "↑", 8, B0),
                      D("button", {
                        disabled: k === x.value || Se === G.value.length - 1,
                        "aria-label": "پایین بردن " + ot.value.get(k).label,
                        onClick: (ct) => se(Se, 1)
                      }, "↓", 8, N0)
                    ], 64)) : Q("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : Q("", !0),
              Pe.value ? Q("", !0) : (b(), O("p", j0, "ذخیرهٔ محلی در دسترس نیست.")),
              D("div", U0, [
                N(ze, {
                  variant: "ghost",
                  onClick: oe
                }, {
                  default: $(() => [...L[24] || (L[24] = [
                    xe("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                N(ze, {
                  onClick: L[8] || (L[8] = (k) => C.value = !1)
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
      ]) : Q("", !0),
      Object.keys(H.value.filters).length ? (b(), O("div", H0, [
        (b(!0), O(ce, null, Ve(Object.keys(H.value.filters), (k) => {
          var Se;
          return b(), O("button", {
            type: "button",
            class: "pill",
            key: k,
            onClick: (ct) => delete f.value[k]
          }, ee((Se = ot.value.get(k)) == null ? void 0 : Se.label) + " × ", 9, K0);
        }), 128))
      ])) : Q("", !0),
      i.value.length && a.value.selection ? (b(), O("div", z0, [
        D("strong", null, ee(z(i.value.length)) + " انتخاب", 1),
        a.value.bulk && !T.value && !V.value ? ae(U.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : Q("", !0),
        D("button", {
          type: "button",
          onClick: L[10] || (L[10] = (k) => i.value = [])
        }, "لغو انتخاب")
      ])) : Q("", !0),
      Qe.value !== "table" ? (b(), O("div", W0, [
        a.value.selection === "multiple" ? (b(), O("label", G0, [
          D("input", {
            type: "checkbox",
            disabled: T.value || !!V.value || !K.value.length,
            checked: !!K.value.length && j.value === K.value.length,
            indeterminate: j.value > 0 && j.value < K.value.length,
            onChange: L[11] || (L[11] = (k) => _e(k.target.checked))
          }, null, 40, J0),
          L[26] || (L[26] = xe(" انتخاب صفحه", -1))
        ])) : Q("", !0),
        a.value.sort ? (b(), W(hl, { key: 1 }, {
          default: $(() => [
            wt(D("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": L[12] || (L[12] = (k) => Vt.value = k),
              onChange: L[13] || (L[13] = (k) => {
                Vt.value ? te(ot.value.get(Vt.value), k) : v.value = [], Vt.value = "";
              })
            }, [
              L[27] || (L[27] = D("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (b(!0), O(ce, null, Ve(S.value.filter((k) => k.sortable !== !1), (k) => (b(), O("option", {
                key: k.key,
                value: k.key
              }, ee(k.label) + " " + ee(he(k) ? he(k).desc ? "↓" : "↑" : ""), 9, Y0))), 128))
            ], 544), [
              [Gl, Vt.value]
            ])
          ]),
          _: 1
        })) : Q("", !0),
        (b(!0), O(ce, null, Ve(H.value.sort, (k) => (b(), O("button", {
          key: k.key,
          type: "button",
          class: "pill",
          onClick: (Se) => te(ot.value.get(k.key), Se)
        }, ee(ot.value.get(k.key).label) + " " + ee(k.desc ? "↓" : "↑"), 9, X0))), 128)),
        H.value.sort.length ? (b(), O("button", {
          key: 2,
          type: "button",
          onClick: L[14] || (L[14] = (k) => v.value = [])
        }, " پاک کردن ترتیب ")) : Q("", !0)
      ])) : Q("", !0),
      Qe.value !== "table" && !T.value && !V.value && K.value.length ? (b(), O("div", Z0, [
        (b(!0), O(ce, null, Ve(K.value, (k) => (b(), O("article", {
          onClick: (Se) => r(Se, k),
          key: E(k),
          class: et({ "dt-chosen": le.value.has(E(k)) })
        }, [
          D("div", ew, [
            a.value.selection ? (b(), O("input", {
              key: 0,
              type: a.value.selection === "single" ? "radio" : "checkbox",
              name: h(c),
              "aria-label": "انتخاب " + E(k),
              checked: le.value.has(E(k)),
              onChange: (Se) => Ae(k, Se.target.checked)
            }, null, 40, tw)) : Q("", !0),
            it.value ? (b(), W(Ds, {
              key: 1,
              src: k[e.imageKey],
              alt: k[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : Q("", !0),
            D("div", nw, [
              ae(U.$slots, "heading", { row: k }, () => [
                D("bdi", null, ee(k[S.value[0].key]), 1)
              ])
            ]),
            a.value.actions ? ae(U.$slots, "actions", {
              key: 2,
              row: k
            }) : Q("", !0)
          ]),
          D("dl", null, [
            (b(!0), O(ce, null, Ve(S.value.slice(1), (Se) => (b(), O("div", {
              key: Se.key
            }, [
              D("dt", null, ee(Se.label), 1),
              D("dd", null, [
                ae(U.$slots, "cell-" + Se.key, {
                  row: k,
                  value: k[Se.key]
                }, () => [
                  D("bdi", null, ee(Se.format ? Se.format(k[Se.key]) : k[Se.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          a.value.details ? (b(), O("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(E(k)),
            onClick: (Se) => Ze(E(k))
          }, [
            xe(ee(g.value.has(E(k)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Be, {
              name: "chevron-down",
              size: 15
            })
          ], 8, lw)) : Q("", !0),
          a.value.details && g.value.has(E(k)) ? (b(), O("div", ow, [
            ae(U.$slots, "details", { row: k })
          ])) : Q("", !0)
        ], 10, Q0))), 128))
      ])) : Q("", !0),
      Qe.value === "table" ? (b(), O("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": T.value
      }, [
        D("table", {
          "aria-label": e.title,
          class: et({ "dt-sticky": a.value.sticky }),
          style: Zt({
            width: S.value.reduce((k, Se) => k + X(Se), Y.value * 48 + (a.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          D("colgroup", null, [
            a.value.selection ? (b(), O("col", aw)) : Q("", !0),
            a.value.details ? (b(), O("col", sw)) : Q("", !0),
            (b(!0), O(ce, null, Ve(S.value, (k) => (b(), O("col", {
              key: k.key,
              style: Zt({ width: X(k) + "px" })
            }, null, 4))), 128)),
            a.value.actions ? (b(), O("col", {
              key: 2,
              style: Zt({ width: e.actionWidth + "px" })
            }, null, 4)) : Q("", !0)
          ]),
          D("thead", null, [
            D("tr", null, [
              a.value.selection ? (b(), O("th", uw, [
                a.value.selection === "multiple" ? (b(), O("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: T.value || !!V.value || !K.value.length,
                  checked: !!K.value.length && j.value === K.value.length,
                  indeterminate: j.value > 0 && j.value < K.value.length,
                  onChange: L[15] || (L[15] = (k) => _e(k.target.checked))
                }, null, 40, cw)) : (b(), O("span", dw, "انتخاب"))
              ])) : Q("", !0),
              a.value.details ? (b(), O("th", fw, [...L[28] || (L[28] = [
                D("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : Q("", !0),
              (b(!0), O(ce, null, Ve(S.value, (k) => {
                var Se;
                return b(), O("th", {
                  key: k.key,
                  scope: "col",
                  class: et({ "dt-pin": x.value === k.key }),
                  "aria-sort": he(k) && ((Se = H.value.sort[0]) == null ? void 0 : Se.key) === k.key ? he(k).desc ? "descending" : "ascending" : void 0
                }, [
                  a.value.sort && k.sortable !== !1 ? (b(), O("button", {
                    key: 0,
                    type: "button",
                    onClick: (ct) => te(k, ct),
                    title: a.value.multiSort ? "با Shift چند ستون را مرتب کنید" : k.label
                  }, [
                    ae(U.$slots, "sortLabel", {
                      column: k,
                      order: he(k),
                      rank: H.value.sort.indexOf(he(k)) + 1,
                      multi: u.value && a.value.multiSort
                    }, () => [
                      xe(ee(k.label) + " ", 1),
                      D("span", null, ee(he(k) ? he(k).desc ? "↓" : "↑" : "") + ee(he(k) && v.value.length > 1 ? z(v.value.indexOf(he(k)) + 1) : ""), 1)
                    ])
                  ], 8, vw)) : (b(), O(ce, { key: 1 }, [
                    xe(ee(k.label), 1)
                  ], 64)),
                  a.value.resize && k.resizable !== !1 ? (b(), O("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + k.label,
                    "aria-valuenow": X(k),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: We((ct) => ge(ct, k), ["prevent"]),
                    onKeydown: [
                      vt(We((ct) => me(k, X(k) + (ue(ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      vt(We((ct) => me(k, X(k) + (ue(ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, hw)) : Q("", !0)
                ], 10, pw);
              }), 128)),
              a.value.actions ? (b(), O("th", mw, [
                D("span", null, ee(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : Q("", !0)
            ])
          ]),
          !T.value && !V.value ? (b(), O("tbody", gw, [
            (b(!0), O(ce, null, Ve(K.value, (k) => (b(), O(ce, {
              key: E(k)
            }, [
              D("tr", {
                onClick: (Se) => r(Se, k),
                class: et({ "dt-chosen": le.value.has(E(k)) })
              }, [
                a.value.selection ? (b(), O("td", bw, [
                  D("input", {
                    type: a.value.selection === "single" ? "radio" : "checkbox",
                    name: h(c),
                    "aria-label": "انتخاب " + E(k),
                    checked: le.value.has(E(k)),
                    onChange: (Se) => Ae(k, Se.target.checked)
                  }, null, 40, ww)
                ])) : Q("", !0),
                a.value.details ? (b(), O("td", Cw, [
                  D("button", {
                    type: "button",
                    "aria-label": "جزئیات " + E(k),
                    "aria-expanded": g.value.has(E(k)),
                    onClick: (Se) => Ze(E(k))
                  }, [
                    N(Be, {
                      name: g.value.has(E(k)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, _w)
                ])) : Q("", !0),
                (b(!0), O(ce, null, Ve(S.value, (Se) => (b(), O("td", {
                  key: Se.key,
                  class: et({ "dt-pin": x.value === Se.key })
                }, [
                  it.value && Se.key === S.value[0].key ? (b(), W(Ds, {
                    key: 0,
                    src: k[e.imageKey],
                    alt: k[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : Q("", !0),
                  ae(U.$slots, "cell-" + Se.key, {
                    row: k,
                    value: k[Se.key]
                  }, () => [
                    D("bdi", null, ee(Se.format ? Se.format(k[Se.key]) : k[Se.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                a.value.actions ? (b(), O("td", xw, [
                  D("div", Sw, [
                    ae(U.$slots, "actions", { row: k })
                  ])
                ])) : Q("", !0)
              ], 10, yw),
              a.value.details && g.value.has(E(k)) ? (b(), O("tr", kw, [
                D("td", {
                  colspan: S.value.length + Y.value
                }, [
                  ae(U.$slots, "details", { row: k })
                ], 8, Ew)
              ])) : Q("", !0)
            ], 64))), 128))
          ])) : Q("", !0),
          T.value ? ae(U.$slots, "loadingRows", {
            key: 1,
            columns: S.value,
            features: a.value,
            size: d.value
          }) : Q("", !0)
        ], 14, iw)
      ], 8, rw)) : Q("", !0),
      T.value ? ae(U.$slots, "loading", {
        key: 8,
        view: Qe.value,
        columns: S.value,
        features: a.value,
        photo: it.value,
        size: d.value
      }, () => [
        D("div", Ow, [
          N(h(qi), { skeleton: "" }),
          N(h(qi))
        ])
      ]) : V.value ? (b(), O("div", Aw, [
        ae(U.$slots, "failure", {
          error: V.value,
          retry: F
        }, () => [
          N(h(Ca), { tone: "danger" }, {
            default: $(() => [
              xe(ee(V.value), 1)
            ]),
            _: 1
          }),
          N(ze, {
            size: "sm",
            onClick: F
          }, {
            default: $(() => [...L[29] || (L[29] = [
              xe("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : K.value.length ? Q("", !0) : (b(), O("div", Pw, [
        N(h(ud), { title: "نتیجه‌ای پیدا نشد" }, {
          default: $(() => [
            p.value || Object.keys(H.value.filters).length ? (b(), W(ze, {
              key: 0,
              variant: "soft",
              onClick: L[16] || (L[16] = (k) => {
                f.value = {}, p.value = "";
              })
            }, {
              default: $(() => [
                xe(ee(p.value && !Object.keys(H.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : Q("", !0)
          ]),
          _: 1
        })
      ])),
      a.value.pagination ? (b(), O("div", $w, [
        a.value.size ? (b(), O("label", Tw, [
          L[30] || (L[30] = xe("ردیف ", -1)),
          N(hl, null, {
            default: $(() => [
              wt(D("select", {
                "onUpdate:modelValue": L[17] || (L[17] = (k) => d.value = k),
                "aria-label": "تعداد ردیف"
              }, [
                (b(!0), O(ce, null, Ve(A.value, (k) => (b(), O("option", {
                  key: k,
                  value: k
                }, ee(z(k)), 9, Iw))), 128))
              ], 512), [
                [Gl, d.value]
              ])
            ]),
            _: 1
          })
        ])) : Q("", !0),
        D("span", Rw, ee(z(ve.value ? (s.value - 1) * d.value + 1 : 0)) + " تا " + ee(z(Math.min(s.value * d.value, ve.value))) + " از " + ee(z(ve.value)), 1),
        N(h(Yb), {
          total: fe.value,
          modelValue: s.value,
          "onUpdate:modelValue": L[18] || (L[18] = (k) => s.value = k),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : Q("", !0)
    ], 10, A0));
  }
}, pd = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, o] of t)
    n[l] = o;
  return n;
}, qw = { class: "member-name" }, Mw = ["src"], Dw = {
  key: 1,
  "aria-hidden": "true"
}, Vw = { dir: "ltr" }, Lw = { dir: "ltr" }, Bw = { key: 1 }, Nw = {
  key: 0,
  class: "role-help"
}, jw = { class: "member-name profile-summary" }, Uw = ["src"], Hw = {
  key: 1,
  "aria-hidden": "true"
}, Kw = { class: "profile-identity" }, zw = { dir: "ltr" }, Ww = { dir: "ltr" }, Gw = { class: "portrait-upload" }, Jw = {
  key: 7,
  role: "alert"
}, Yw = {
  key: 8,
  class: "profile-actions"
}, Xw = { class: "remove-actions" }, $o = "/admin/api/modules/users/members", Zw = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (H, A) => t ? H : A, l = {
      pending: { label: n("در انتظار تأیید", "Pending"), tone: "warning" },
      active: { label: n("فعال", "Active"), tone: "success" },
      disabled: { label: n("غیرفعال", "Disabled"), tone: "danger" }
    }, o = M([]), r = M(!1), i = M(0), a = M(!1), u = M(!1), c = M(""), s = M({});
    de(a, (H) => {
      H || (r.value = !1, s.value.password = "", s.value.confirmation = "", delete s.value.portrait);
    });
    const d = M(ne), p = M([]), f = M("profile"), v = {
      create: [n("افزودن کاربر", "Add user"), "plus", "primary"],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [n("ویرایش نمایه", "Edit profile"), "pencil", "info"],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function g(H) {
      const A = ["profile"];
      return H.id === "owner" || (H.status !== "pending" && A.push("password"), p.value.length && (H.status !== "active" && A.push(H.status === "pending" ? "approve" : "activate"), H.status !== "pending" && p.value.some((I) => I.value !== H.roleId) && A.push("role")), H.status === "active" && A.push("suspend")), A;
    }
    async function C(H, A = "details") {
      if (!(u.value || !["create", "details"].includes(A) && !g(H).includes(A))) {
        if (A === "details")
          try {
            const I = await fetch($o + "/" + encodeURIComponent(H.id));
            if (!I.ok) throw Error();
            H = await I.json();
          } catch {
            c.value = n("خواندن نمایه ممکن نشد.", "Could not load profile."), f.value = "details", s.value = {}, a.value = !0;
            return;
          }
        f.value = A, s.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...H,
          enabled: H.status === "active",
          nextRole: A === "activate" && p.value.some((I) => I.value === H.roleId) ? H.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = "", a.value = !0;
      }
    }
    const w = P(() => s.value.id === "owner"), y = P(
      () => ["create", "approve", "activate", "role"].includes(f.value)
    ), m = P(
      () => !w.value && (s.value.status === "active" || s.value.status === "disabled" && p.value.some((H) => H.value === s.value.roleId))
    ), _ = M(!1);
    async function R(H) {
      if (_.value) throw Error();
      const A = s.value;
      c.value = "", _.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(H.type))
          throw Error();
        const I = await createImageBitmap(H);
        try {
          const J = document.createElement("canvas");
          J.width = J.height = 256;
          const ve = J.getContext("2d"), fe = Math.min(I.width, I.height);
          ve.drawImage(
            I,
            (I.width - fe) / 2,
            (I.height - fe) / 2,
            fe,
            fe,
            0,
            0,
            256,
            256
          ), A.portrait = J.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          I.close();
        }
      } catch {
        throw c.value = n("تصویر قابل خواندن نیست.", "Cannot decode image."), Error();
      } finally {
        _.value = !1;
      }
    }
    const T = P(() => s.value.portrait ?? s.value.thumbnail);
    async function V() {
      const H = s.value;
      if (!(u.value || _.value)) {
        u.value = !0, c.value = "";
        try {
          if (H.thumbnail) {
            if (!(await fetch($o + "/" + encodeURIComponent(H.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                H.id === "owner" ? { portrait: "" } : { portrait: "", roleId: H.roleId, status: H.status }
              )
            })).ok) throw Error();
            d.value = (...I) => ne(...I);
          }
          H.thumbnail = "", delete H.portrait, i.value++;
        } catch {
          c.value = n("حذف تصویر انجام نشد.", "Could not remove photo.");
        } finally {
          u.value = !1, r.value = !1;
        }
      }
    }
    async function z() {
      if (u.value || _.value || f.value === "details") return;
      const { id: H, roleId: A, status: I, nextRole: J, password: ve, confirmation: fe, portrait: K } = s.value, F = f.value === "create", le = s.value.name.trim(), j = s.value.firstName.trim(), _e = s.value.lastName.trim(), Ae = s.value.email.trim().toLowerCase(), Ze = s.value.phone.trim().replace(/[۰-۹٠-٩]/g, (Ce) => String(Ce.charCodeAt(0) % 16)), Ne = (Ce, we) => {
        c.value = n(Ce, we);
      };
      if (F || f.value === "profile") {
        const Ce = F ? [j, _e] : [le];
        if (Ce.some((we) => !/[\p{L}]/u.test(we) || /[\p{Cc}]/u.test(we)) || F && new TextEncoder().encode(Ce.join(" ")).length > 150)
          return Ne("نام معتبر وارد کنید.", "Enter a valid name.");
        if ((F || Ze) && !/^09[0-9]{9}$/.test(Ze))
          return Ne(
            "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.",
            "Enter 11 digits starting with 09."
          );
        if (F && (!/^[^@\s]+@[^@\s]+$/.test(Ae) || Ae.length > 254))
          return Ne("ایمیل معتبر وارد کنید.", "Enter a valid email.");
      }
      if (F || f.value === "password") {
        if ([...ve].length < 12 || new TextEncoder().encode(ve).length > 256)
          return Ne(
            "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.",
            "Use at least 12 characters and at most 256 bytes."
          );
        if (ve !== fe)
          return Ne("رمز و تکرار آن یکسان نیستند.", "Passwords must match.");
      }
      if (y.value && !J) return;
      const Pe = f.value === "profile", Je = F ? { firstName: j, lastName: _e, email: Ae, phone: Ze, password: ve, confirmation: fe, nextRole: J } : {
        ...w.value ? {} : { roleId: A, status: I },
        ...Pe ? {
          name: le,
          phone: Ze,
          portrait: K,
          ...m.value && s.value.enabled !== (I === "active") ? { nextStatus: s.value.enabled ? "active" : "disabled" } : {}
        } : y.value ? { nextRole: J } : f.value === "password" ? { password: ve, confirmation: fe } : {}
      };
      u.value = !0, c.value = "";
      try {
        const Ce = await fetch(
          F ? $o : $o + "/" + encodeURIComponent(H) + (Pe ? "" : "/" + f.value),
          {
            method: Pe ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(Je)
          }
        );
        if (Ce.status === 409)
          return Ne(
            "اطلاعات تغییر کرده است. فهرست را بازخوانی کنید.",
            "Refresh the directory and retry."
          );
        if (Ce.status === 400)
          return Ne(
            "اطلاعات، ایمیل و نقش را بررسی کنید.",
            "Check profile, email and role."
          );
        if (!Ce.ok) throw Error();
        d.value = (...we) => ne(...we), a.value = !1;
      } catch {
        c.value = n(
          "ذخیره انجام نشد. دوباره تلاش کنید.",
          "Could not save. Try again."
        );
      } finally {
        u.value = !1;
      }
    }
    const E = P(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 142
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 160 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 108 },
      { key: "role", label: n("نقش", "Role"), options: o.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([H, { label: A }]) => ({
          value: H,
          label: A
        })),
        width: 110
      }
    ]);
    async function ne({ page: H, size: A, search: I, sort: J, filters: ve }, fe) {
      const K = new URLSearchParams({ page: H, size: A, search: I });
      for (const { key: j, desc: _e } of J)
        K.append("sort", (_e ? "-" : "") + j);
      for (const j of ["status", "role"])
        for (const _e of ve[j] ?? []) K.append(j, _e);
      const F = await fetch("/admin/api/modules/users/members?" + K, {
        signal: fe
      });
      if (!F.ok) throw Error(String(F.status));
      const le = await F.json();
      return fe.aborted || (o.value = le.roles, p.value = le.assignable || []), le;
    }
    return (H, A) => (b(), O(ce, null, [
      N(Fw, {
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: E.value,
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
        "load-page": d.value,
        onOpen: A[1] || (A[1] = (I) => C(I))
      }, {
        toolbar: $(() => [
          N(ze, {
            variant: "soft",
            tone: "success",
            onClick: A[0] || (A[0] = (I) => C({}, "create"))
          }, {
            default: $(() => [
              xe(ee(v.create[0]), 1),
              N(Be, { name: "plus" })
            ]),
            _: 1
          })
        ]),
        actions: $(({ row: I }) => [
          (b(!0), O(ce, null, Ve(g(I), (J) => (b(), W(ze, {
            key: J,
            size: "sm",
            variant: "soft",
            tone: v[J][2],
            "icon-label": I.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : v[J][0],
            title: v[J][0],
            onClick: We((ve) => C(I, J), ["stop"])
          }, {
            icon: $(() => [
              N(Be, {
                name: v[J][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": $(({ row: I }) => [
          D("span", qw, [
            I.thumbnail ? (b(), O("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + I.thumbnail
            }, null, 8, Mw)) : (b(), O("span", Dw, ee(Array.from(I.name || I.email)[0]), 1)),
            N(ze, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": v.details[0] + " " + I.email,
              onClick: We((J) => C(I, "details"), ["stop"])
            }, {
              default: $(() => [
                D("bdi", null, ee(I.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": $(({ value: I }) => [
          D("bdi", Vw, ee(I), 1)
        ]),
        "cell-phone": $(({ value: I }) => [
          D("bdi", Lw, ee(I || "—"), 1)
        ]),
        "cell-role": $(({ row: I }) => [
          I.id === "owner" ? (b(), W(h(Jl), {
            key: 0,
            tone: "info"
          }, {
            default: $(() => [
              xe(ee(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (b(), O("bdi", Bw, ee(I.role || "—"), 1))
        ]),
        "cell-status": $(({ value: I }) => [
          N(h(Jl), {
            tone: l[I].tone
          }, {
            default: $(() => [
              xe(ee(l[I].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["title", "locale", "columns", "load-page"]),
      N(sr, {
        modelValue: a.value,
        "onUpdate:modelValue": A[17] || (A[17] = (I) => a.value = I),
        title: ["profile", "details"].includes(f.value) ? n("نمایه کاربر", "User profile") : v[f.value][0],
        drawer: ""
      }, {
        default: $(() => [
          D("form", {
            class: "owner-profile",
            onSubmit: We(z, ["prevent"])
          }, [
            f.value === "create" && !p.value.length ? (b(), O("p", Nw, ee(n(
              "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
              "Create an assignable IAM role to add or approve members."
            )), 1)) : Q("", !0),
            f.value === "profile" || f.value === "details" ? (b(), O(ce, { key: 1 }, [
              D("div", jw, [
                T.value ? (b(), O("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + T.value,
                  alt: ""
                }, null, 8, Uw)) : (b(), O("span", Hw, ee((s.value.name || s.value.email || "—")[0]), 1)),
                D("div", Kw, [
                  D("strong", null, [
                    D("bdi", null, ee(s.value.name || "—"), 1)
                  ]),
                  D("small", null, ee(s.value.role || "—"), 1)
                ]),
                f.value === "profile" ? (b(), W(ba, {
                  key: 2,
                  kind: "switch",
                  modelValue: s.value.enabled,
                  "onUpdate:modelValue": A[2] || (A[2] = (I) => s.value.enabled = I),
                  disabled: u.value || !m.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: $(() => [
                    xe(ee(l[s.value.status === "pending" ? "pending" : s.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : s.value.status ? (b(), W(h(Jl), {
                  key: 3,
                  tone: l[s.value.status].tone
                }, {
                  default: $(() => [
                    xe(ee(l[s.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : Q("", !0)
              ]),
              f.value === "details" ? (b(), O(ce, { key: 0 }, [
                D("bdi", zw, ee(s.value.email || "—"), 1),
                D("bdi", Ww, ee(s.value.phone || "—"), 1)
              ], 64)) : Q("", !0)
            ], 64)) : f.value === "create" ? (b(), O(ce, { key: 2 }, [
              N(Bt, {
                modelValue: s.value.firstName,
                "onUpdate:modelValue": A[3] || (A[3] = (I) => s.value.firstName = I),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: s.value.lastName,
                "onUpdate:modelValue": A[4] || (A[4] = (I) => s.value.lastName = I),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: s.value.email,
                "onUpdate:modelValue": A[5] || (A[5] = (I) => s.value.email = I),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: s.value.phone,
                "onUpdate:modelValue": A[6] || (A[6] = (I) => s.value.phone = I),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (b(), O(ce, { key: 3 }, [
              D("bdi", null, ee(s.value.name || s.value.email), 1),
              D("small", null, ee(f.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            y.value ? (b(), W(wa, {
              key: 4,
              modelValue: s.value.nextRole,
              "onUpdate:modelValue": A[7] || (A[7] = (I) => s.value.nextRole = I),
              options: p.value.filter(
                (I) => f.value !== "role" || I.value !== s.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : Q("", !0),
            f.value === "password" || f.value === "create" ? (b(), O(ce, { key: 5 }, [
              N(Ms, {
                modelValue: s.value.password,
                "onUpdate:modelValue": A[8] || (A[8] = (I) => s.value.password = I),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              N(Ms, {
                modelValue: s.value.confirmation,
                "onUpdate:modelValue": A[9] || (A[9] = (I) => s.value.confirmation = I),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : Q("", !0),
            f.value === "profile" ? (b(), O(ce, { key: 6 }, [
              N(Bt, {
                modelValue: s.value.name,
                "onUpdate:modelValue": A[10] || (A[10] = (I) => s.value.name = I),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: s.value.phone,
                "onUpdate:modelValue": A[11] || (A[11] = (I) => s.value.phone = I),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: s.value.email,
                "onUpdate:modelValue": A[12] || (A[12] = (I) => s.value.email = I),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              D("div", Gw, [
                (b(), W(Eb, {
                  key: s.value.id + i.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: R
                })),
                T.value ? (b(), W(ze, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: "danger",
                  disabled: u.value || _.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: A[13] || (A[13] = (I) => r.value = !0)
                }, {
                  icon: $(() => [
                    N(Be, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["disabled", "icon-label"])) : Q("", !0)
              ])
            ], 64)) : Q("", !0),
            c.value ? (b(), O("p", Jw, ee(c.value), 1)) : Q("", !0),
            f.value !== "details" ? (b(), O("div", Yw, [
              N(ze, {
                type: "submit",
                disabled: _.value || y.value && !s.value.nextRole,
                tone: f.value === "profile" ? "success" : v[f.value][2],
                variant: f.value === "profile" ? "ghost" : "solid",
                busy: u.value
              }, {
                default: $(() => [
                  xe(ee(f.value === "profile" ? n("ذخیره", "Save") : v[f.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              N(ze, {
                variant: "ghost",
                tone: f.value === "profile" ? "neutral" : "primary",
                disabled: u.value,
                onClick: A[14] || (A[14] = (I) => a.value = !1)
              }, {
                default: $(() => [
                  xe(ee(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : Q("", !0)
          ], 32),
          N(sr, {
            modelValue: r.value,
            "onUpdate:modelValue": A[16] || (A[16] = (I) => r.value = I),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: $(() => [
              D("div", Xw, [
                N(ze, {
                  variant: "ghost",
                  onClick: A[15] || (A[15] = (I) => r.value = !1)
                }, {
                  default: $(() => [
                    xe(ee(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                N(ze, {
                  tone: "danger",
                  busy: u.value,
                  onClick: V
                }, {
                  default: $(() => [
                    xe(ee(n("تأیید حذف", "Confirm removal")), 1)
                  ]),
                  _: 1
                }, 8, ["busy"])
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 64));
  }
}, Qw = /* @__PURE__ */ pd(Zw, [["__scopeId", "data-v-fa0a5fc1"]]), e1 = { class: "between" }, t1 = { class: "row" }, n1 = ["href"], l1 = { class: "row" }, o1 = ["aria-label", "aria-pressed"], r1 = { class: "between catalog-top" }, i1 = { key: 0 }, a1 = ["aria-label", "aria-expanded"], s1 = {
  __name: "Frame",
  props: /* @__PURE__ */ St({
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
  emits: /* @__PURE__ */ St(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = Mt(e, "dark"), n = Mt(e, "rail");
    return (l, o) => (b(), O(ce, null, [
      D("header", null, [
        D("div", e1, [
          D("div", t1, [
            D("a", {
              class: "brand",
              href: e.home
            }, ee(e.brand), 9, n1),
            o[2] || (o[2] = D("span", { class: "divider" }, null, -1)),
            D("strong", null, ee(e.title), 1),
            ae(l.$slots, "version")
          ]),
          D("div", l1, [
            ae(l.$slots, "actions"),
            D("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: o[0] || (o[0] = (r) => t.value = !t.value)
            }, [
              N(Be, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, o1)
          ])
        ])
      ]),
      D("div", {
        class: et(["layout", { rail: n.value }])
      }, [
        D("aside", null, [
          D("div", r1, [
            n.value ? Q("", !0) : (b(), O("b", i1, ee(e.menu), 1)),
            D("button", {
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
            ], 8, a1)
          ]),
          ae(l.$slots, "navigation")
        ]),
        D("main", null, [
          ae(l.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, u1 = {
  key: 0,
  role: "alert"
}, c1 = ["disabled"], d1 = ["aria-current", "aria-label", "title"], f1 = { key: 0 }, p1 = { key: 0 }, v1 = ["href", "aria-current", "title", "aria-label"], h1 = { key: 0 }, m1 = { class: "heading" }, g1 = { class: "between page-path" }, y1 = ["title", "src"], b1 = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (m, _) => t ? m : _, l = n("مستندات توسعه", "Developer documentation"), o = n("پیشخوان", "Dashboard"), r = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": Qw
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: m }) => ({
        ...m,
        component: r["./modules/" + m.module + "/pages/" + m.page + ".vue"]
      })
    ).filter((m) => m.component), a = [...new Set(i.map((m) => m.group))], u = M(location.hash.slice(1)), c = () => {
      u.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", c), $t(() => window.removeEventListener("hashchange", c));
    const s = P(() => u.value.endsWith("/scalar")), d = P(
      () => i.find((m) => m.page === u.value.replace(/\/scalar$/, ""))
    ), p = P(() => {
      var m;
      return ((m = d.value) == null ? void 0 : m.title) ?? o;
    }), f = M(localStorage.getItem("admin-theme") === "dark"), v = M(!1), g = M(!1), C = M(!1);
    Qt(() => {
      document.body.classList.toggle("dark", f.value), localStorage.setItem("admin-theme", f.value ? "dark" : "light");
    });
    async function w() {
      g.value = !0, C.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      C.value = !0, g.value = !1;
    }
    function y() {
      location.hash = d.value.page + (s.value ? "" : "/scalar");
    }
    return (m, _) => (b(), W(s1, {
      dark: f.value,
      "onUpdate:dark": _[0] || (_[0] = (R) => f.value = R),
      rail: v.value,
      "onUpdate:rail": _[1] || (_[1] = (R) => v.value = R),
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
        C.value ? (b(), O("span", u1, ee(n("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Q("", !0),
        D("button", {
          type: "button",
          class: "guide sign-out",
          disabled: g.value,
          onClick: w
        }, [
          N(Be, { name: "log-out" }),
          xe(ee(n("خروج", "Sign out")), 1)
        ], 8, c1)
      ]),
      navigation: $(() => [
        D("nav", {
          class: et(v.value ? "mini-nav" : "catalog-nav")
        }, [
          D("a", {
            href: "/admin",
            "aria-current": d.value ? void 0 : "page",
            "aria-label": h(o),
            title: h(o)
          }, [
            N(Be, {
              name: "layout-dashboard",
              size: 17
            }),
            v.value ? Q("", !0) : (b(), O("span", f1, ee(h(o)), 1))
          ], 8, d1),
          (b(), O(ce, null, Ve(a, (R) => (b(), O(ce, { key: R }, [
            v.value ? Q("", !0) : (b(), O("h3", p1, ee(R), 1)),
            (b(!0), O(ce, null, Ve(h(i).filter((T) => T.group === R), (T) => (b(), O("a", {
              key: T.page,
              href: "#" + T.page,
              "aria-current": d.value === T ? "page" : void 0,
              title: T.title,
              "aria-label": T.title
            }, [
              N(Be, {
                name: T.icon,
                size: 17
              }, null, 8, ["name"]),
              v.value ? Q("", !0) : (b(), O("span", h1, ee(T.title), 1))
            ], 8, v1))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: $(() => [
        D("div", m1, [
          D("h1", null, ee(s.value && d.value ? h(l) : p.value), 1)
        ]),
        D("div", g1, [
          N(h(cd), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ...d.value && s.value ? [{ text: p.value, href: "#" + d.value.page }, { text: h(l) }] : [{ text: p.value }]
            ]
          }, null, 8, ["label", "items"]),
          d.value ? (b(), W(ze, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: y
          }, {
            default: $(() => [
              xe(ee(s.value ? n("بازگشت", "Back") : h(l)), 1),
              N(Be, {
                name: s.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : Q("", !0)
        ]),
        d.value ? (b(), O(ce, { key: 0 }, [
          s.value ? (b(), O("iframe", {
            key: 0,
            title: h(l),
            src: "/admin/docs/" + encodeURIComponent(d.value.module) + "?panel=1&mode=" + (f.value ? "dark" : "light")
          }, null, 8, y1)) : (b(), W(Cr(d.value.component), {
            key: d.value.page
          }))
        ], 64)) : Q("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, w1 = /* @__PURE__ */ pd(b1, [["__scopeId", "data-v-ac49b2a7"]]);
Xp(w1).mount("#lab");
