var hd = Object.defineProperty;
var xa = (e) => {
  throw TypeError(e);
};
var md = (e, t, n) => t in e ? hd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var It = (e, t, n) => md(e, typeof t != "symbol" ? t + "" : t, n), gd = (e, t, n) => t.has(e) || xa("Cannot " + n);
var Rl = (e, t, n) => (gd(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Sa = (e, t, n) => t.has(e) ? xa("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Br(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Me = {}, dl = [], Zt = () => {
}, js = () => !1, ci = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Nr = (e) => e.startsWith("onUpdate:"), nt = Object.assign, jr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, yd = Object.prototype.hasOwnProperty, De = (e, t) => yd.call(e, t), be = Array.isArray, fl = (e) => uo(e) === "[object Map]", Sl = (e) => uo(e) === "[object Set]", ka = (e) => uo(e) === "[object Date]", ke = (e) => typeof e == "function", Je = (e) => typeof e == "string", Ut = (e) => typeof e == "symbol", Be = (e) => e !== null && typeof e == "object", Us = (e) => (Be(e) || ke(e)) && ke(e.then) && ke(e.catch), Hs = Object.prototype.toString, uo = (e) => Hs.call(e), bd = (e) => uo(e).slice(8, -1), Ks = (e) => uo(e) === "[object Object]", Ur = (e) => Je(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Nl = /* @__PURE__ */ Br(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), di = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, wd = /-\w/g, xt = di(
  (e) => e.replace(wd, (t) => t.slice(1).toUpperCase())
), Cd = /\B([A-Z])/g, pn = di(
  (e) => e.replace(Cd, "-$1").toLowerCase()
), fi = di((e) => e.charAt(0).toUpperCase() + e.slice(1)), jl = di(
  (e) => e ? `on${fi(e)}` : ""
), yt = (e, t) => !Object.is(e, t), To = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, zs = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, jo = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, _d = (e) => {
  const t = Je(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Ea;
const pi = () => Ea || (Ea = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Qt(e) {
  if (be(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], o = Je(l) ? Ed(l) : Qt(l);
      if (o)
        for (const i in o)
          t[i] = o[i];
    }
    return t;
  } else if (Je(e) || Be(e))
    return e;
}
const xd = /;(?![^(]*\))/g, Sd = /:([^]+)/, kd = /\/\*[^]*?\*\//g;
function Ed(e) {
  const t = {};
  return e.replace(kd, "").split(xd).forEach((n) => {
    if (n) {
      const l = n.split(Sd);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function Qe(e) {
  let t = "";
  if (Je(e))
    t = e;
  else if (be(e))
    for (let n = 0; n < e.length; n++) {
      const l = Qe(e[n]);
      l && (t += l + " ");
    }
  else if (Be(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Qn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Je(t) && (e.class = Qe(t)), n && (e.style = Qt(n)), e;
}
const Od = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ad = /* @__PURE__ */ Br(Od);
function Ws(e) {
  return !!e || e === "";
}
function Pd(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Jn(e[l], t[l]);
  return n;
}
function Jn(e, t) {
  if (e === t) return !0;
  let n = ka(e), l = ka(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = Ut(e), l = Ut(t), n || l)
    return e === t;
  if (n = be(e), l = be(t), n || l)
    return n && l ? Pd(e, t) : !1;
  if (n = Be(e), l = Be(t), n || l) {
    if (!n || !l)
      return !1;
    const o = Object.keys(e).length, i = Object.keys(t).length;
    if (o !== i)
      return !1;
    for (const r in e) {
      const a = e.hasOwnProperty(r), s = t.hasOwnProperty(r);
      if (a && !s || !a && s || !Jn(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Hr(e, t) {
  return e.findIndex((n) => Jn(n, t));
}
const Gs = (e) => !!(e && e.__v_isRef === !0), te = (e) => Je(e) ? e : e == null ? "" : be(e) || Be(e) && (e.toString === Hs || !ke(e.toString)) ? Gs(e) ? te(e.value) : JSON.stringify(e, Js, 2) : String(e), Js = (e, t) => Gs(t) ? Js(e, t.value) : fl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, o], i) => (n[Ni(l, i) + " =>"] = o, n),
    {}
  )
} : Sl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ni(n))
} : Ut(t) ? Ni(t) : Be(t) && !be(t) && !Ks(t) ? String(t) : t, Ni = (e, t = "") => {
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
class Ys {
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
function Xs(e) {
  return new Ys(e);
}
function kl() {
  return dt;
}
function co(e, t = !1) {
  dt && dt.cleanups.push(e);
}
let Ue;
const ji = /* @__PURE__ */ new WeakSet();
class Zs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, dt && dt.active && dt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ji.has(this) && (ji.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || eu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Oa(this), tu(this);
    const t = Ue, n = jt;
    Ue = this, jt = !0;
    try {
      return this.fn();
    } finally {
      nu(this), Ue = t, jt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Wr(t);
      this.deps = this.depsTail = void 0, Oa(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ji.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    dr(this) && this.run();
  }
  get dirty() {
    return dr(this);
  }
}
let Qs = 0, Ul, Hl;
function eu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Hl, Hl = e;
    return;
  }
  e.next = Ul, Ul = e;
}
function Kr() {
  Qs++;
}
function zr() {
  if (--Qs > 0)
    return;
  if (Hl) {
    let t = Hl;
    for (Hl = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Ul; ) {
    let t = Ul;
    for (Ul = void 0; t; ) {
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
function tu(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function nu(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const o = l.prevDep;
    l.version === -1 ? (l === n && (n = o), Wr(l), $d(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = o;
  }
  e.deps = t, e.depsTail = n;
}
function dr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (lu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function lu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Xl) || (e.globalVersion = Xl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !dr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ue, l = jt;
  Ue = e, jt = !0;
  try {
    tu(e);
    const o = e.fn(e._value);
    (t.version === 0 || yt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    Ue = n, jt = l, nu(e), e.flags &= -3;
  }
}
function Wr(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: o } = e;
  if (l && (l.nextSub = o, e.prevSub = void 0), o && (o.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Wr(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function $d(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let jt = !0;
const ou = [];
function sn() {
  ou.push(jt), jt = !1;
}
function un() {
  const e = ou.pop();
  jt = e === void 0 ? !0 : e;
}
function Oa(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ue;
    Ue = void 0;
    try {
      t();
    } finally {
      Ue = n;
    }
  }
}
let Xl = 0;
class Id {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class vi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ue || !jt || Ue === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ue)
      n = this.activeLink = new Id(Ue, this), Ue.deps ? (n.prevDep = Ue.depsTail, Ue.depsTail.nextDep = n, Ue.depsTail = n) : Ue.deps = Ue.depsTail = n, iu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = Ue.depsTail, n.nextDep = void 0, Ue.depsTail.nextDep = n, Ue.depsTail = n, Ue.deps === n && (Ue.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, Xl++, this.notify(t);
  }
  notify(t) {
    Kr();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      zr();
    }
  }
}
function iu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        iu(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Uo = /* @__PURE__ */ new WeakMap(), Wn = Symbol(
  ""
), fr = Symbol(
  ""
), Zl = Symbol(
  ""
);
function ft(e, t, n) {
  if (jt && Ue) {
    let l = Uo.get(e);
    l || Uo.set(e, l = /* @__PURE__ */ new Map());
    let o = l.get(n);
    o || (l.set(n, o = new vi()), o.map = l, o.key = n), o.track();
  }
}
function ln(e, t, n, l, o, i) {
  const r = Uo.get(e);
  if (!r) {
    Xl++;
    return;
  }
  const a = (s) => {
    s && s.trigger();
  };
  if (Kr(), t === "clear")
    r.forEach(a);
  else {
    const s = be(e), d = s && Ur(n);
    if (s && n === "length") {
      const u = Number(l);
      r.forEach((c, v) => {
        (v === "length" || v === Zl || !Ut(v) && v >= u) && a(c);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && a(r.get(n)), d && a(r.get(Zl)), t) {
        case "add":
          s ? d && a(r.get("length")) : (a(r.get(Wn)), fl(e) && a(r.get(fr)));
          break;
        case "delete":
          s || (a(r.get(Wn)), fl(e) && a(r.get(fr)));
          break;
        case "set":
          fl(e) && a(r.get(Wn));
          break;
      }
  }
  zr();
}
function Td(e, t) {
  const n = Uo.get(e);
  return n && n.get(t);
}
function ll(e) {
  const t = Re(e);
  return t === e ? t : (ft(t, "iterate", Zl), Ft(e) ? t : t.map(st));
}
function hi(e) {
  return ft(e = Re(e), "iterate", Zl), e;
}
const Rd = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ui(this, Symbol.iterator, st);
  },
  concat(...e) {
    return ll(this).concat(
      ...e.map((t) => be(t) ? ll(t) : t)
    );
  },
  entries() {
    return Ui(this, "entries", (e) => (e[1] = st(e[1]), e));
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
    return Hi(this, "includes", e);
  },
  indexOf(...e) {
    return Hi(this, "indexOf", e);
  },
  join(e) {
    return ll(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Hi(this, "lastIndexOf", e);
  },
  map(e, t) {
    return tn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Fl(this, "pop");
  },
  push(...e) {
    return Fl(this, "push", e);
  },
  reduce(e, ...t) {
    return Aa(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Aa(this, "reduceRight", e, t);
  },
  shift() {
    return Fl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return tn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Fl(this, "splice", e);
  },
  toReversed() {
    return ll(this).toReversed();
  },
  toSorted(e) {
    return ll(this).toSorted(e);
  },
  toSpliced(...e) {
    return ll(this).toSpliced(...e);
  },
  unshift(...e) {
    return Fl(this, "unshift", e);
  },
  values() {
    return Ui(this, "values", st);
  }
};
function Ui(e, t, n) {
  const l = hi(e), o = l[t]();
  return l !== e && !Ft(e) && (o._next = o.next, o.next = () => {
    const i = o._next();
    return i.done || (i.value = n(i.value)), i;
  }), o;
}
const Fd = Array.prototype;
function tn(e, t, n, l, o, i) {
  const r = hi(e), a = r !== e && !Ft(e), s = r[t];
  if (s !== Fd[t]) {
    const c = s.apply(e, i);
    return a ? st(c) : c;
  }
  let d = n;
  r !== e && (a ? d = function(c, v) {
    return n.call(this, st(c), v, e);
  } : n.length > 2 && (d = function(c, v) {
    return n.call(this, c, v, e);
  }));
  const u = s.call(r, d, l);
  return a && o ? o(u) : u;
}
function Aa(e, t, n, l) {
  const o = hi(e);
  let i = n;
  return o !== e && (Ft(e) ? n.length > 3 && (i = function(r, a, s) {
    return n.call(this, r, a, s, e);
  }) : i = function(r, a, s) {
    return n.call(this, r, st(a), s, e);
  }), o[t](i, ...l);
}
function Hi(e, t, n) {
  const l = Re(e);
  ft(l, "iterate", Zl);
  const o = l[t](...n);
  return (o === -1 || o === !1) && Gr(n[0]) ? (n[0] = Re(n[0]), l[t](...n)) : o;
}
function Fl(e, t, n = []) {
  sn(), Kr();
  const l = Re(e)[t].apply(e, n);
  return zr(), un(), l;
}
const qd = /* @__PURE__ */ Br("__proto__,__v_isRef,__isVue"), ru = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ut)
);
function Md(e) {
  Ut(e) || (e = String(e));
  const t = Re(this);
  return ft(t, "has", e), t.hasOwnProperty(e);
}
class au {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, l) {
    if (n === "__v_skip") return t.__v_skip;
    const o = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !o;
    if (n === "__v_isReadonly")
      return o;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return l === (o ? i ? pu : fu : i ? du : cu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const r = be(t);
    if (!o) {
      let s;
      if (r && (s = Rd[n]))
        return s;
      if (n === "hasOwnProperty")
        return Md;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      tt(t) ? t : l
    );
    if ((Ut(n) ? ru.has(n) : qd(n)) || (o || ft(t, "get", n), i))
      return a;
    if (tt(a)) {
      const s = r && Ur(n) ? a : a.value;
      return o && Be(s) ? vr(s) : s;
    }
    return Be(a) ? o ? vr(a) : El(a) : a;
  }
}
class su extends au {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, o) {
    let i = t[n];
    if (!this._isShallow) {
      const s = An(i);
      if (!Ft(l) && !An(l) && (i = Re(i), l = Re(l)), !be(t) && tt(i) && !tt(l))
        return s || (i.value = l), !0;
    }
    const r = be(t) && Ur(n) ? Number(n) < t.length : De(t, n), a = Reflect.set(
      t,
      n,
      l,
      tt(t) ? t : o
    );
    return t === Re(o) && (r ? yt(l, i) && ln(t, "set", n, l) : ln(t, "add", n, l)), a;
  }
  deleteProperty(t, n) {
    const l = De(t, n);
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
      be(t) ? "length" : Wn
    ), Reflect.ownKeys(t);
  }
}
class uu extends au {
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
const Dd = /* @__PURE__ */ new su(), Vd = /* @__PURE__ */ new uu(), Ld = /* @__PURE__ */ new su(!0), Bd = /* @__PURE__ */ new uu(!0), pr = (e) => e, mo = (e) => Reflect.getPrototypeOf(e);
function Nd(e, t, n) {
  return function(...l) {
    const o = this.__v_raw, i = Re(o), r = fl(i), a = e === "entries" || e === Symbol.iterator && r, s = e === "keys" && r, d = o[e](...l), u = n ? pr : t ? Ho : st;
    return !t && ft(
      i,
      "iterate",
      s ? fr : Wn
    ), {
      // iterator protocol
      next() {
        const { value: c, done: v } = d.next();
        return v ? { value: c, done: v } : {
          value: a ? [u(c[0]), u(c[1])] : u(c),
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
function go(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function jd(e, t) {
  const n = {
    get(o) {
      const i = this.__v_raw, r = Re(i), a = Re(o);
      e || (yt(o, a) && ft(r, "get", o), ft(r, "get", a));
      const { has: s } = mo(r), d = t ? pr : e ? Ho : st;
      if (s.call(r, o))
        return d(i.get(o));
      if (s.call(r, a))
        return d(i.get(a));
      i !== r && i.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && ft(Re(o), "iterate", Wn), o.size;
    },
    has(o) {
      const i = this.__v_raw, r = Re(i), a = Re(o);
      return e || (yt(o, a) && ft(r, "has", o), ft(r, "has", a)), o === a ? i.has(o) : i.has(o) || i.has(a);
    },
    forEach(o, i) {
      const r = this, a = r.__v_raw, s = Re(a), d = t ? pr : e ? Ho : st;
      return !e && ft(s, "iterate", Wn), a.forEach((u, c) => o.call(i, d(u), d(c), r));
    }
  };
  return nt(
    n,
    e ? {
      add: go("add"),
      set: go("set"),
      delete: go("delete"),
      clear: go("clear")
    } : {
      add(o) {
        !t && !Ft(o) && !An(o) && (o = Re(o));
        const i = Re(this);
        return mo(i).has.call(i, o) || (i.add(o), ln(i, "add", o, o)), this;
      },
      set(o, i) {
        !t && !Ft(i) && !An(i) && (i = Re(i));
        const r = Re(this), { has: a, get: s } = mo(r);
        let d = a.call(r, o);
        d || (o = Re(o), d = a.call(r, o));
        const u = s.call(r, o);
        return r.set(o, i), d ? yt(i, u) && ln(r, "set", o, i) : ln(r, "add", o, i), this;
      },
      delete(o) {
        const i = Re(this), { has: r, get: a } = mo(i);
        let s = r.call(i, o);
        s || (o = Re(o), s = r.call(i, o)), a && a.call(i, o);
        const d = i.delete(o);
        return s && ln(i, "delete", o, void 0), d;
      },
      clear() {
        const o = Re(this), i = o.size !== 0, r = o.clear();
        return i && ln(
          o,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((o) => {
    n[o] = Nd(o, e, t);
  }), n;
}
function mi(e, t) {
  const n = jd(e, t);
  return (l, o, i) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? l : Reflect.get(
    De(n, o) && o in l ? n : l,
    o,
    i
  );
}
const Ud = {
  get: /* @__PURE__ */ mi(!1, !1)
}, Hd = {
  get: /* @__PURE__ */ mi(!1, !0)
}, Kd = {
  get: /* @__PURE__ */ mi(!0, !1)
}, zd = {
  get: /* @__PURE__ */ mi(!0, !0)
}, cu = /* @__PURE__ */ new WeakMap(), du = /* @__PURE__ */ new WeakMap(), fu = /* @__PURE__ */ new WeakMap(), pu = /* @__PURE__ */ new WeakMap();
function Wd(e) {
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
function Gd(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Wd(bd(e));
}
function El(e) {
  return An(e) ? e : gi(
    e,
    !1,
    Dd,
    Ud,
    cu
  );
}
function Jd(e) {
  return gi(
    e,
    !1,
    Ld,
    Hd,
    du
  );
}
function vr(e) {
  return gi(
    e,
    !0,
    Vd,
    Kd,
    fu
  );
}
function ol(e) {
  return gi(
    e,
    !0,
    Bd,
    zd,
    pu
  );
}
function gi(e, t, n, l, o) {
  if (!Be(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Gd(e);
  if (i === 0)
    return e;
  const r = o.get(e);
  if (r)
    return r;
  const a = new Proxy(
    e,
    i === 2 ? l : n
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
function Gr(e) {
  return e ? !!e.__v_raw : !1;
}
function Re(e) {
  const t = e && e.__v_raw;
  return t ? Re(t) : e;
}
function hr(e) {
  return !De(e, "__v_skip") && Object.isExtensible(e) && zs(e, "__v_skip", !0), e;
}
const st = (e) => Be(e) ? El(e) : e, Ho = (e) => Be(e) ? vr(e) : e;
function tt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function D(e) {
  return vu(e, !1);
}
function At(e) {
  return vu(e, !0);
}
function vu(e, t) {
  return tt(e) ? e : new Yd(e, t);
}
class Yd {
  constructor(t, n) {
    this.dep = new vi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Re(t), this._value = n ? t : st(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || Ft(t) || An(t);
    t = l ? t : Re(t), yt(t, n) && (this._rawValue = t, this._value = l ? t : st(t), this.dep.trigger());
  }
}
function Xd(e) {
  e.dep && e.dep.trigger();
}
function h(e) {
  return tt(e) ? e.value : e;
}
function Xe(e) {
  return ke(e) ? e() : h(e);
}
const Zd = {
  get: (e, t, n) => t === "__v_raw" ? e : h(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const o = e[t];
    return tt(o) && !tt(n) ? (o.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function hu(e) {
  return _n(e) ? e : new Proxy(e, Zd);
}
class Qd {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new vi(), { get: l, set: o } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = o;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function mu(e) {
  return new Qd(e);
}
function Rn(e) {
  const t = be(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = gu(e, n);
  return t;
}
class ef {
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
    return Td(Re(this._object), this._key);
  }
}
class tf {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function nf(e, t, n) {
  return tt(e) ? e : ke(e) ? new tf(e) : Be(e) && arguments.length > 1 ? gu(e, t, n) : D(e);
}
function gu(e, t, n) {
  const l = e[t];
  return tt(l) ? l : new ef(e, t, n);
}
class lf {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new vi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Xl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ue !== this)
      return eu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return lu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function of(e, t, n = !1) {
  let l, o;
  return ke(e) ? l = e : (l = e.get, o = e.set), new lf(l, o, n);
}
const yo = {}, Ko = /* @__PURE__ */ new WeakMap();
let Hn;
function rf(e, t = !1, n = Hn) {
  if (n) {
    let l = Ko.get(n);
    l || Ko.set(n, l = []), l.push(e);
  }
}
function af(e, t, n = Me) {
  const { immediate: l, deep: o, once: i, scheduler: r, augmentJob: a, call: s } = n, d = (x) => o ? x : Ft(x) || o === !1 || o === 0 ? on(x, 1) : on(x);
  let u, c, v, f, p = !1, g = !1;
  if (tt(e) ? (c = () => e.value, p = Ft(e)) : _n(e) ? (c = () => d(e), p = !0) : be(e) ? (g = !0, p = e.some((x) => _n(x) || Ft(x)), c = () => e.map((x) => {
    if (tt(x))
      return x.value;
    if (_n(x))
      return d(x);
    if (ke(x))
      return s ? s(x, 2) : x();
  })) : ke(e) ? t ? c = s ? () => s(e, 2) : e : c = () => {
    if (v) {
      sn();
      try {
        v();
      } finally {
        un();
      }
    }
    const x = Hn;
    Hn = u;
    try {
      return s ? s(e, 3, [f]) : e(f);
    } finally {
      Hn = x;
    }
  } : c = Zt, t && o) {
    const x = c, R = o === !0 ? 1 / 0 : o;
    c = () => on(x(), R);
  }
  const C = kl(), y = () => {
    u.stop(), C && C.active && jr(C.effects, u);
  };
  if (i && t) {
    const x = t;
    t = (...R) => {
      x(...R), y();
    };
  }
  let b = g ? new Array(e.length).fill(yo) : yo;
  const m = (x) => {
    if (!(!(u.flags & 1) || !u.dirty && !x))
      if (t) {
        const R = u.run();
        if (o || p || (g ? R.some((I, T) => yt(I, b[T])) : yt(R, b))) {
          v && v();
          const I = Hn;
          Hn = u;
          try {
            const T = [
              R,
              // pass undefined as the old value when it's changed for the first time
              b === yo ? void 0 : g && b[0] === yo ? [] : b,
              f
            ];
            b = R, s ? s(t, 3, T) : (
              // @ts-expect-error
              t(...T)
            );
          } finally {
            Hn = I;
          }
        }
      } else
        u.run();
  };
  return a && a(m), u = new Zs(c), u.scheduler = r ? () => r(m, !1) : m, f = (x) => rf(x, !1, u), v = u.onStop = () => {
    const x = Ko.get(u);
    if (x) {
      if (s)
        s(x, 4);
      else
        for (const R of x) R();
      Ko.delete(u);
    }
  }, t ? l ? m(!0) : b = u.run() : r ? r(m.bind(null, !0), !0) : u.run(), y.pause = u.pause.bind(u), y.resume = u.resume.bind(u), y.stop = y, y;
}
function on(e, t = 1 / 0, n) {
  if (t <= 0 || !Be(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, tt(e))
    on(e.value, t, n);
  else if (be(e))
    for (let l = 0; l < e.length; l++)
      on(e[l], t, n);
  else if (Sl(e) || fl(e))
    e.forEach((l) => {
      on(l, t, n);
    });
  else if (Ks(e)) {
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
function fo(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (o) {
    yi(o, t, n);
  }
}
function Ht(e, t, n, l) {
  if (ke(e)) {
    const o = fo(e, t, n, l);
    return o && Us(o) && o.catch((i) => {
      yi(i, t, n);
    }), o;
  }
  if (be(e)) {
    const o = [];
    for (let i = 0; i < e.length; i++)
      o.push(Ht(e[i], t, n, l));
    return o;
  }
}
function yi(e, t, n, l = !0) {
  const o = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: r } = t && t.appContext.config || Me;
  if (t) {
    let a = t.parent;
    const s = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const u = a.ec;
      if (u) {
        for (let c = 0; c < u.length; c++)
          if (u[c](e, s, d) === !1)
            return;
      }
      a = a.parent;
    }
    if (i) {
      sn(), fo(i, null, 10, [
        e,
        s,
        d
      ]), un();
      return;
    }
  }
  sf(e, n, o, l, r);
}
function sf(e, t, n, l = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const bt = [];
let Yt = -1;
const pl = [];
let bn = null, al = 0;
const yu = /* @__PURE__ */ Promise.resolve();
let zo = null;
function je(e) {
  const t = zo || yu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function uf(e) {
  let t = Yt + 1, n = bt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, o = bt[l], i = Ql(o);
    i < e || i === e && o.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Jr(e) {
  if (!(e.flags & 1)) {
    const t = Ql(e), n = bt[bt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Ql(n) ? bt.push(e) : bt.splice(uf(t), 0, e), e.flags |= 1, bu();
  }
}
function bu() {
  zo || (zo = yu.then(Cu));
}
function cf(e) {
  be(e) ? pl.push(...e) : bn && e.id === -1 ? bn.splice(al + 1, 0, e) : e.flags & 1 || (pl.push(e), e.flags |= 1), bu();
}
function Pa(e, t, n = Yt + 1) {
  for (; n < bt.length; n++) {
    const l = bt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      bt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function wu(e) {
  if (pl.length) {
    const t = [...new Set(pl)].sort(
      (n, l) => Ql(n) - Ql(l)
    );
    if (pl.length = 0, bn) {
      bn.push(...t);
      return;
    }
    for (bn = t, al = 0; al < bn.length; al++) {
      const n = bn[al];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    bn = null, al = 0;
  }
}
const Ql = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Cu(e) {
  try {
    for (Yt = 0; Yt < bt.length; Yt++) {
      const t = bt[Yt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), fo(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Yt < bt.length; Yt++) {
      const t = bt[Yt];
      t && (t.flags &= -2);
    }
    Yt = -1, bt.length = 0, wu(), zo = null, (bt.length || pl.length) && Cu();
  }
}
let ut = null, _u = null;
function Wo(e) {
  const t = ut;
  return ut = e, _u = e && e.type.__scopeId || null, t;
}
function $(e, t = ut, n) {
  if (!t || e._n)
    return e;
  const l = (...o) => {
    l._d && Yo(-1);
    const i = Wo(t);
    let r;
    try {
      r = e(...o);
    } finally {
      Wo(i), l._d && Yo(1);
    }
    return r;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function wt(e, t) {
  if (ut === null)
    return e;
  const n = Oi(ut), l = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [i, r, a, s = Me] = t[o];
    i && (ke(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && on(r), l.push({
      dir: i,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: s
    }));
  }
  return e;
}
function Ln(e, t, n, l) {
  const o = e.dirs, i = t && t.dirs;
  for (let r = 0; r < o.length; r++) {
    const a = o[r];
    i && (a.oldValue = i[r].value);
    let s = a.dir[l];
    s && (sn(), Ht(s, n, 8, [
      e.el,
      a,
      e,
      t
    ]), un());
  }
}
const xu = Symbol("_vte"), df = (e) => e.__isTeleport, Kl = (e) => e && (e.disabled || e.disabled === ""), $a = (e) => e && (e.defer || e.defer === ""), Ia = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ta = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, mr = (e, t) => {
  const n = e && e.to;
  return Je(n) ? t ? t(n) : null : n;
}, Su = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, o, i, r, a, s, d) {
    const {
      mc: u,
      pc: c,
      pbc: v,
      o: { insert: f, querySelector: p, createText: g, createComment: C }
    } = d, y = Kl(t.props);
    let { shapeFlag: b, children: m, dynamicChildren: x } = t;
    if (e == null) {
      const R = t.el = g(""), I = t.anchor = g("");
      f(R, n, l), f(I, n, l);
      const T = (E, ne) => {
        b & 16 && u(
          m,
          E,
          ne,
          o,
          i,
          r,
          a,
          s
        );
      }, j = () => {
        const E = t.target = mr(t.props, p), ne = ku(E, t, g, f);
        E && (r !== "svg" && Ia(E) ? r = "svg" : r !== "mathml" && Ta(E) && (r = "mathml"), o && o.isCE && (o.ce._teleportTargets || (o.ce._teleportTargets = /* @__PURE__ */ new Set())).add(E), y || (T(E, ne), Ro(t, !1)));
      };
      y && (T(n, I), Ro(t, !0)), $a(t.props) ? (t.el.__isMounted = !1, mt(() => {
        j(), delete t.el.__isMounted;
      }, i)) : j();
    } else {
      if ($a(t.props) && e.el.__isMounted === !1) {
        mt(() => {
          Su.process(
            e,
            t,
            n,
            l,
            o,
            i,
            r,
            a,
            s,
            d
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const R = t.anchor = e.anchor, I = t.target = e.target, T = t.targetAnchor = e.targetAnchor, j = Kl(e.props), E = j ? n : I, ne = j ? R : T;
      if (r === "svg" || Ia(I) ? r = "svg" : (r === "mathml" || Ta(I)) && (r = "mathml"), x ? (v(
        e.dynamicChildren,
        x,
        E,
        o,
        i,
        r,
        a
      ), ea(e, t, !0)) : s || c(
        e,
        t,
        E,
        ne,
        o,
        i,
        r,
        a,
        !1
      ), y)
        j ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : bo(
          t,
          n,
          R,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ue = t.target = mr(
          t.props,
          p
        );
        ue && bo(
          t,
          ue,
          null,
          d,
          0
        );
      } else j && bo(
        t,
        I,
        T,
        d,
        1
      );
      Ro(t, y);
    }
  },
  remove(e, t, n, { um: l, o: { remove: o } }, i) {
    const {
      shapeFlag: r,
      children: a,
      anchor: s,
      targetStart: d,
      targetAnchor: u,
      target: c,
      props: v
    } = e;
    if (c && (o(d), o(u)), i && o(s), r & 16) {
      const f = i || !Kl(v);
      for (let p = 0; p < a.length; p++) {
        const g = a[p];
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
  move: bo,
  hydrate: ff
};
function bo(e, t, n, { o: { insert: l }, m: o }, i = 2) {
  i === 0 && l(e.targetAnchor, t, n);
  const { el: r, anchor: a, shapeFlag: s, children: d, props: u } = e, c = i === 2;
  if (c && l(r, t, n), (!c || Kl(u)) && s & 16)
    for (let v = 0; v < d.length; v++)
      o(
        d[v],
        t,
        n,
        2
      );
  c && l(a, t, n);
}
function ff(e, t, n, l, o, i, {
  o: { nextSibling: r, parentNode: a, querySelector: s, insert: d, createText: u }
}, c) {
  function v(g, C, y, b) {
    C.anchor = c(
      r(g),
      C,
      a(g),
      n,
      l,
      o,
      i
    ), C.targetStart = y, C.targetAnchor = b;
  }
  const f = t.target = mr(
    t.props,
    s
  ), p = Kl(t.props);
  if (f) {
    const g = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        v(
          e,
          t,
          g,
          g && r(g)
        );
      else {
        t.anchor = r(e);
        let C = g;
        for (; C; ) {
          if (C && C.nodeType === 8) {
            if (C.data === "teleport start anchor")
              t.targetStart = C;
            else if (C.data === "teleport anchor") {
              t.targetAnchor = C, f._lpa = t.targetAnchor && r(t.targetAnchor);
              break;
            }
          }
          C = r(C);
        }
        t.targetAnchor || ku(f, t, u, d), c(
          g && r(g),
          t,
          f,
          n,
          l,
          o,
          i
        );
      }
    Ro(t, p);
  } else p && t.shapeFlag & 16 && v(e, t, e, r(e));
  return t.anchor && r(t.anchor);
}
const pf = Su;
function Ro(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, o;
    for (t ? (l = e.el, o = e.anchor) : (l = e.targetStart, o = e.targetAnchor); l && l !== o; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function ku(e, t, n, l) {
  const o = t.targetStart = n(""), i = t.targetAnchor = n("");
  return o[xu] = i, e && (l(o, e), l(i, e)), i;
}
const Kn = Symbol("_leaveCb"), wo = Symbol("_enterCb");
function vf() {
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
const Tt = [Function, Array], hf = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Tt,
  onEnter: Tt,
  onAfterEnter: Tt,
  onEnterCancelled: Tt,
  // leave
  onBeforeLeave: Tt,
  onLeave: Tt,
  onAfterLeave: Tt,
  onLeaveCancelled: Tt,
  // appear
  onBeforeAppear: Tt,
  onAppear: Tt,
  onAfterAppear: Tt,
  onAppearCancelled: Tt
};
function mf(e, t) {
  const { leavingVNodes: n } = e;
  let l = n.get(t.type);
  return l || (l = /* @__PURE__ */ Object.create(null), n.set(t.type, l)), l;
}
function gr(e, t, n, l, o) {
  const {
    appear: i,
    mode: r,
    persisted: a = !1,
    onBeforeEnter: s,
    onEnter: d,
    onAfterEnter: u,
    onEnterCancelled: c,
    onBeforeLeave: v,
    onLeave: f,
    onAfterLeave: p,
    onLeaveCancelled: g,
    onBeforeAppear: C,
    onAppear: y,
    onAfterAppear: b,
    onAppearCancelled: m
  } = t, x = String(e.key), R = mf(n, e), I = (E, ne) => {
    E && Ht(
      E,
      l,
      9,
      ne
    );
  }, T = (E, ne) => {
    const ue = ne[1];
    I(E, ne), be(E) ? E.every((q) => q.length <= 1) && ue() : E.length <= 1 && ue();
  }, j = {
    mode: r,
    persisted: a,
    beforeEnter(E) {
      let ne = s;
      if (!n.isMounted)
        if (i)
          ne = C || s;
        else
          return;
      E[Kn] && E[Kn](
        !0
        /* cancelled */
      );
      const ue = R[x];
      ue && sl(e, ue) && ue.el[Kn] && ue.el[Kn](), I(ne, [E]);
    },
    enter(E) {
      let ne = d, ue = u, q = c;
      if (!n.isMounted)
        if (i)
          ne = y || d, ue = b || u, q = m || c;
        else
          return;
      let L = !1;
      const A = E[wo] = (ce) => {
        L || (L = !0, ce ? I(q, [E]) : I(ue, [E]), j.delayedLeave && j.delayedLeave(), E[wo] = void 0);
      };
      ne ? T(ne, [E, A]) : A();
    },
    leave(E, ne) {
      const ue = String(e.key);
      if (E[wo] && E[wo](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return ne();
      I(v, [E]);
      let q = !1;
      const L = E[Kn] = (A) => {
        q || (q = !0, ne(), A ? I(g, [E]) : I(p, [E]), E[Kn] = void 0, R[ue] === e && delete R[ue]);
      };
      R[ue] = e, f ? T(f, [E, L]) : L();
    },
    clone(E) {
      return gr(
        E,
        t,
        n,
        l
      );
    }
  };
  return j;
}
function eo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, eo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Eu(e, t = !1, n) {
  let l = [], o = 0;
  for (let i = 0; i < e.length; i++) {
    let r = e[i];
    const a = n == null ? r.key : String(n) + String(r.key != null ? r.key : i);
    r.type === de ? (r.patchFlag & 128 && o++, l = l.concat(
      Eu(r.children, t, a)
    )) : (t || r.type !== zt) && l.push(a != null ? $n(r, { key: a }) : r);
  }
  if (o > 1)
    for (let i = 0; i < l.length; i++)
      l[i].patchFlag = -2;
  return l;
}
// @__NO_SIDE_EFFECTS__
function we(e, t) {
  return ke(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    nt({ name: e.name }, t, { setup: e })
  ) : e;
}
function bi() {
  const e = it();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ou(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Go = /* @__PURE__ */ new WeakMap();
function zl(e, t, n, l, o = !1) {
  if (be(e)) {
    e.forEach(
      (p, g) => zl(
        p,
        t && (be(t) ? t[g] : t),
        n,
        l,
        o
      )
    );
    return;
  }
  if (vl(l) && !o) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && zl(e, t, n, l.component.subTree);
    return;
  }
  const i = l.shapeFlag & 4 ? Oi(l.component) : l.el, r = o ? null : i, { i: a, r: s } = e, d = t && t.r, u = a.refs === Me ? a.refs = {} : a.refs, c = a.setupState, v = Re(c), f = c === Me ? js : (p) => De(v, p);
  if (d != null && d !== s) {
    if (Ra(t), Je(d))
      u[d] = null, f(d) && (c[d] = null);
    else if (tt(d)) {
      d.value = null;
      const p = t;
      p.k && (u[p.k] = null);
    }
  }
  if (ke(s))
    fo(s, a, 12, [r, u]);
  else {
    const p = Je(s), g = tt(s);
    if (p || g) {
      const C = () => {
        if (e.f) {
          const y = p ? f(s) ? c[s] : u[s] : s.value;
          if (o)
            be(y) && jr(y, i);
          else if (be(y))
            y.includes(i) || y.push(i);
          else if (p)
            u[s] = [i], f(s) && (c[s] = u[s]);
          else {
            const b = [i];
            s.value = b, e.k && (u[e.k] = b);
          }
        } else p ? (u[s] = r, f(s) && (c[s] = r)) : g && (s.value = r, e.k && (u[e.k] = r));
      };
      if (r) {
        const y = () => {
          C(), Go.delete(e);
        };
        y.id = -1, Go.set(e, y), mt(y, n);
      } else
        Ra(e), C();
    }
  }
}
function Ra(e) {
  const t = Go.get(e);
  t && (t.flags |= 8, Go.delete(e));
}
pi().requestIdleCallback;
pi().cancelIdleCallback;
const vl = (e) => !!e.type.__asyncLoader, Au = (e) => e.type.__isKeepAlive;
function Yr(e, t) {
  Pu(e, "a", t);
}
function Xr(e, t) {
  Pu(e, "da", t);
}
function Pu(e, t, n = pt) {
  const l = e.__wdc || (e.__wdc = () => {
    let o = n;
    for (; o; ) {
      if (o.isDeactivated)
        return;
      o = o.parent;
    }
    return e();
  });
  if (wi(t, l, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      Au(o.parent.vnode) && gf(l, t, n, o), o = o.parent;
  }
}
function gf(e, t, n, l) {
  const o = wi(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  $t(() => {
    jr(l[t], o);
  }, n);
}
function wi(e, t, n = pt, l = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...r) => {
      sn();
      const a = vo(n), s = Ht(t, n, e, r);
      return a(), un(), s;
    });
    return l ? o.unshift(i) : o.push(i), i;
  }
}
const vn = (e) => (t, n = pt) => {
  (!lo || e === "sp") && wi(e, (...l) => t(...l), n);
}, $u = vn("bm"), Ye = vn("m"), Ci = vn(
  "bu"
), Pn = vn("u"), Pt = vn(
  "bum"
), $t = vn("um"), yf = vn(
  "sp"
), bf = vn("rtg"), wf = vn("rtc");
function Cf(e, t = pt) {
  wi("ec", e, t);
}
const _f = "components", Iu = Symbol.for("v-ndc");
function _i(e) {
  return Je(e) ? xf(_f, e, !1) || e : e || Iu;
}
function xf(e, t, n = !0, l = !1) {
  const o = ut || pt;
  if (o) {
    const i = o.type;
    {
      const a = cp(
        i,
        !1
      );
      if (a && (a === t || a === xt(t) || a === fi(xt(t))))
        return i;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      Fa(o[e] || i[e], t) || // global registration
      Fa(o.appContext[e], t)
    );
    return !r && l ? i : r;
  }
}
function Fa(e, t) {
  return e && (e[t] || e[xt(t)] || e[fi(xt(t))]);
}
function Ve(e, t, n, l) {
  let o;
  const i = n, r = be(e);
  if (r || Je(e)) {
    const a = r && _n(e);
    let s = !1, d = !1;
    a && (s = !Ft(e), d = An(e), e = hi(e)), o = new Array(e.length);
    for (let u = 0, c = e.length; u < c; u++)
      o[u] = t(
        s ? d ? Ho(st(e[u])) : st(e[u]) : e[u],
        u,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let a = 0; a < e; a++)
      o[a] = t(a + 1, a, void 0, i);
  } else if (Be(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (a, s) => t(a, s, void 0, i)
      );
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let s = 0, d = a.length; s < d; s++) {
        const u = a[s];
        o[s] = t(e[u], u, s, i);
      }
    }
  else
    o = [];
  return o;
}
function re(e, t, n = {}, l, o) {
  if (ut.ce || ut.parent && vl(ut.parent) && ut.parent.ce) {
    const d = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), w(), W(
      de,
      null,
      [N("slot", n, l && l())],
      d ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), w();
  const r = i && Tu(i(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  r && r.key, s = W(
    de,
    {
      key: (a && !Ut(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!r && l ? "_fb" : "")
    },
    r || (l ? l() : []),
    r && e._ === 1 ? 64 : -2
  );
  return s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), i && i._c && (i._d = !0), s;
}
function Tu(e) {
  return e.some((t) => no(t) ? !(t.type === zt || t.type === de && !Tu(t.children)) : !0) ? e : null;
}
function Sf(e, t) {
  const n = {};
  for (const l in e)
    n[jl(l)] = e[l];
  return n;
}
const yr = (e) => e ? Qu(e) ? Oi(e) : yr(e.parent) : null, Wl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ nt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => yr(e.parent),
    $root: (e) => yr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => qu(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Jr(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = je.bind(e.proxy)),
    $watch: (e) => Wf.bind(e)
  })
), Ki = (e, t) => e !== Me && !e.__isScriptSetup && De(e, t), kf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: o, props: i, accessCache: r, type: a, appContext: s } = e;
    let d;
    if (t[0] !== "$") {
      const f = r[t];
      if (f !== void 0)
        switch (f) {
          case 1:
            return l[t];
          case 2:
            return o[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (Ki(l, t))
          return r[t] = 1, l[t];
        if (o !== Me && De(o, t))
          return r[t] = 2, o[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && De(d, t)
        )
          return r[t] = 3, i[t];
        if (n !== Me && De(n, t))
          return r[t] = 4, n[t];
        br && (r[t] = 0);
      }
    }
    const u = Wl[t];
    let c, v;
    if (u)
      return t === "$attrs" && ft(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (c = a.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== Me && De(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      v = s.config.globalProperties, De(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: o, ctx: i } = e;
    return Ki(o, t) ? (o[t] = n, !0) : l !== Me && De(l, t) ? (l[t] = n, !0) : De(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: o, propsOptions: i, type: r }
  }, a) {
    let s, d;
    return !!(n[a] || e !== Me && a[0] !== "$" && De(e, a) || Ki(t, a) || (s = i[0]) && De(s, a) || De(l, a) || De(Wl, a) || De(o.config.globalProperties, a) || (d = r.__cssModules) && d[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : De(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ef() {
  return Ru().slots;
}
function xi() {
  return Ru().attrs;
}
function Ru(e) {
  const t = it();
  return t.setupContext || (t.setupContext = tc(t));
}
function to(e) {
  return be(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Of(e, t) {
  const n = to(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let o = n[l];
    o ? be(o) || ke(o) ? o = n[l] = { type: o, default: t[l] } : o.default = t[l] : o === null && (o = n[l] = { default: t[l] }), o && t[`__skip_${l}`] && (o.skipFactory = !0);
  }
  return n;
}
function St(e, t) {
  return !e || !t ? e || t : be(e) && be(t) ? e.concat(t) : nt({}, to(e), to(t));
}
let br = !0;
function Af(e) {
  const t = qu(e), n = e.proxy, l = e.ctx;
  br = !1, t.beforeCreate && qa(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: i,
    methods: r,
    watch: a,
    provide: s,
    inject: d,
    // lifecycle
    created: u,
    beforeMount: c,
    mounted: v,
    beforeUpdate: f,
    updated: p,
    activated: g,
    deactivated: C,
    beforeDestroy: y,
    beforeUnmount: b,
    destroyed: m,
    unmounted: x,
    render: R,
    renderTracked: I,
    renderTriggered: T,
    errorCaptured: j,
    serverPrefetch: E,
    // public API
    expose: ne,
    inheritAttrs: ue,
    // assets
    components: q,
    directives: L,
    filters: A
  } = t;
  if (d && Pf(d, l, null), r)
    for (const H in r) {
      const M = r[H];
      ke(M) && (l[H] = M.bind(n));
    }
  if (o) {
    const H = o.call(n, n);
    Be(H) && (e.data = El(H));
  }
  if (br = !0, i)
    for (const H in i) {
      const M = i[H], X = ke(M) ? M.bind(n, n) : ke(M.get) ? M.get.bind(n, n) : Zt, z = !ke(M) && ke(M.set) ? M.set.bind(n) : Zt, Ce = P({
        get: X,
        set: z
      });
      Object.defineProperty(l, H, {
        enumerable: !0,
        configurable: !0,
        get: () => Ce.value,
        set: (Ae) => Ce.value = Ae
      });
    }
  if (a)
    for (const H in a)
      Fu(a[H], l, n, H);
  if (s) {
    const H = ke(s) ? s.call(n) : s;
    Reflect.ownKeys(H).forEach((M) => {
      Si(M, H[M]);
    });
  }
  u && qa(u, e, "c");
  function pe(H, M) {
    be(M) ? M.forEach((X) => H(X.bind(n))) : M && H(M.bind(n));
  }
  if (pe($u, c), pe(Ye, v), pe(Ci, f), pe(Pn, p), pe(Yr, g), pe(Xr, C), pe(Cf, j), pe(wf, I), pe(bf, T), pe(Pt, b), pe($t, x), pe(yf, E), be(ne))
    if (ne.length) {
      const H = e.exposed || (e.exposed = {});
      ne.forEach((M) => {
        Object.defineProperty(H, M, {
          get: () => n[M],
          set: (X) => n[M] = X,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === Zt && (e.render = R), ue != null && (e.inheritAttrs = ue), q && (e.components = q), L && (e.directives = L), E && Ou(e);
}
function Pf(e, t, n = Zt) {
  be(e) && (e = wr(e));
  for (const l in e) {
    const o = e[l];
    let i;
    Be(o) ? "default" in o ? i = xn(
      o.from || l,
      o.default,
      !0
    ) : i = xn(o.from || l) : i = xn(o), tt(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (r) => i.value = r
    }) : t[l] = i;
  }
}
function qa(e, t, n) {
  Ht(
    be(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Fu(e, t, n, l) {
  let o = l.includes(".") ? Wu(n, l) : () => n[l];
  if (Je(e)) {
    const i = t[e];
    ke(i) && fe(o, i);
  } else if (ke(e))
    fe(o, e.bind(n));
  else if (Be(e))
    if (be(e))
      e.forEach((i) => Fu(i, t, n, l));
    else {
      const i = ke(e.handler) ? e.handler.bind(n) : t[e.handler];
      ke(i) && fe(o, i, e);
    }
}
function qu(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: o,
    optionsCache: i,
    config: { optionMergeStrategies: r }
  } = e.appContext, a = i.get(t);
  let s;
  return a ? s = a : !o.length && !n && !l ? s = t : (s = {}, o.length && o.forEach(
    (d) => Jo(s, d, r, !0)
  ), Jo(s, t, r)), Be(t) && i.set(t, s), s;
}
function Jo(e, t, n, l = !1) {
  const { mixins: o, extends: i } = t;
  i && Jo(e, i, n, !0), o && o.forEach(
    (r) => Jo(e, r, n, !0)
  );
  for (const r in t)
    if (!(l && r === "expose")) {
      const a = $f[r] || n && n[r];
      e[r] = a ? a(e[r], t[r]) : t[r];
    }
  return e;
}
const $f = {
  data: Ma,
  props: Da,
  emits: Da,
  // objects
  methods: Ll,
  computed: Ll,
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
  components: Ll,
  directives: Ll,
  // watch
  watch: Tf,
  // provide / inject
  provide: Ma,
  inject: If
};
function Ma(e, t) {
  return t ? e ? function() {
    return nt(
      ke(e) ? e.call(this, this) : e,
      ke(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function If(e, t) {
  return Ll(wr(e), wr(t));
}
function wr(e) {
  if (be(e)) {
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
function Ll(e, t) {
  return e ? nt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Da(e, t) {
  return e ? be(e) && be(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : nt(
    /* @__PURE__ */ Object.create(null),
    to(e),
    to(t ?? {})
  ) : t;
}
function Tf(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = nt(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = ht(e[l], t[l]);
  return n;
}
function Mu() {
  return {
    app: null,
    config: {
      isNativeTag: js,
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
let Rf = 0;
function Ff(e, t) {
  return function(l, o = null) {
    ke(l) || (l = nt({}, l)), o != null && !Be(o) && (o = null);
    const i = Mu(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let s = !1;
    const d = i.app = {
      _uid: Rf++,
      _component: l,
      _props: o,
      _container: null,
      _context: i,
      _instance: null,
      version: pp,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...c) {
        return r.has(u) || (u && ke(u.install) ? (r.add(u), u.install(d, ...c)) : ke(u) && (r.add(u), u(d, ...c))), d;
      },
      mixin(u) {
        return i.mixins.includes(u) || i.mixins.push(u), d;
      },
      component(u, c) {
        return c ? (i.components[u] = c, d) : i.components[u];
      },
      directive(u, c) {
        return c ? (i.directives[u] = c, d) : i.directives[u];
      },
      mount(u, c, v) {
        if (!s) {
          const f = d._ceVNode || N(l, o);
          return f.appContext = i, v === !0 ? v = "svg" : v === !1 && (v = void 0), e(f, u, v), s = !0, d._container = u, u.__vue_app__ = d, Oi(f.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        s && (Ht(
          a,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(u, c) {
        return i.provides[u] = c, d;
      },
      runWithContext(u) {
        const c = hl;
        hl = d;
        try {
          return u();
        } finally {
          hl = c;
        }
      }
    };
    return d;
  };
}
let hl = null;
function Si(e, t) {
  if (pt) {
    let n = pt.provides;
    const l = pt.parent && pt.parent.provides;
    l === n && (n = pt.provides = Object.create(l)), n[e] = t;
  }
}
function xn(e, t, n = !1) {
  const l = it();
  if (l || hl) {
    let o = hl ? hl._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && ke(t) ? t.call(l && l.proxy) : t;
  }
}
const Du = {}, Vu = () => Object.create(Du), Lu = (e) => Object.getPrototypeOf(e) === Du;
function qf(e, t, n, l = !1) {
  const o = {}, i = Vu();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Bu(e, t, o, i);
  for (const r in e.propsOptions[0])
    r in o || (o[r] = void 0);
  n ? e.props = l ? o : Jd(o) : e.type.props ? e.props = o : e.props = i, e.attrs = i;
}
function Mf(e, t, n, l) {
  const {
    props: o,
    attrs: i,
    vnode: { patchFlag: r }
  } = e, a = Re(o), [s] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const u = e.vnode.dynamicProps;
      for (let c = 0; c < u.length; c++) {
        let v = u[c];
        if (ki(e.emitsOptions, v))
          continue;
        const f = t[v];
        if (s)
          if (De(i, v))
            f !== i[v] && (i[v] = f, d = !0);
          else {
            const p = xt(v);
            o[p] = Cr(
              s,
              a,
              p,
              f,
              e,
              !1
            );
          }
        else
          f !== i[v] && (i[v] = f, d = !0);
      }
    }
  } else {
    Bu(e, t, o, i) && (d = !0);
    let u;
    for (const c in a)
      (!t || // for camelCase
      !De(t, c) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = pn(c)) === c || !De(t, u))) && (s ? n && // for camelCase
      (n[c] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[c] = Cr(
        s,
        a,
        c,
        void 0,
        e,
        !0
      )) : delete o[c]);
    if (i !== a)
      for (const c in i)
        (!t || !De(t, c)) && (delete i[c], d = !0);
  }
  d && ln(e.attrs, "set", "");
}
function Bu(e, t, n, l) {
  const [o, i] = e.propsOptions;
  let r = !1, a;
  if (t)
    for (let s in t) {
      if (Nl(s))
        continue;
      const d = t[s];
      let u;
      o && De(o, u = xt(s)) ? !i || !i.includes(u) ? n[u] = d : (a || (a = {}))[u] = d : ki(e.emitsOptions, s) || (!(s in l) || d !== l[s]) && (l[s] = d, r = !0);
    }
  if (i) {
    const s = Re(n), d = a || Me;
    for (let u = 0; u < i.length; u++) {
      const c = i[u];
      n[c] = Cr(
        o,
        s,
        c,
        d[c],
        e,
        !De(d, c)
      );
    }
  }
  return r;
}
function Cr(e, t, n, l, o, i) {
  const r = e[n];
  if (r != null) {
    const a = De(r, "default");
    if (a && l === void 0) {
      const s = r.default;
      if (r.type !== Function && !r.skipFactory && ke(s)) {
        const { propsDefaults: d } = o;
        if (n in d)
          l = d[n];
        else {
          const u = vo(o);
          l = d[n] = s.call(
            null,
            t
          ), u();
        }
      } else
        l = s;
      o.ce && o.ce._setProp(n, l);
    }
    r[
      0
      /* shouldCast */
    ] && (i && !a ? l = !1 : r[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === pn(n)) && (l = !0));
  }
  return l;
}
const Df = /* @__PURE__ */ new WeakMap();
function Nu(e, t, n = !1) {
  const l = n ? Df : t.propsCache, o = l.get(e);
  if (o)
    return o;
  const i = e.props, r = {}, a = [];
  let s = !1;
  if (!ke(e)) {
    const u = (c) => {
      s = !0;
      const [v, f] = Nu(c, t, !0);
      nt(r, v), f && a.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !s)
    return Be(e) && l.set(e, dl), dl;
  if (be(i))
    for (let u = 0; u < i.length; u++) {
      const c = xt(i[u]);
      Va(c) && (r[c] = Me);
    }
  else if (i)
    for (const u in i) {
      const c = xt(u);
      if (Va(c)) {
        const v = i[u], f = r[c] = be(v) || ke(v) ? { type: v } : nt({}, v), p = f.type;
        let g = !1, C = !0;
        if (be(p))
          for (let y = 0; y < p.length; ++y) {
            const b = p[y], m = ke(b) && b.name;
            if (m === "Boolean") {
              g = !0;
              break;
            } else m === "String" && (C = !1);
          }
        else
          g = ke(p) && p.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = g, f[
          1
          /* shouldCastTrue */
        ] = C, (g || De(f, "default")) && a.push(c);
      }
    }
  const d = [r, a];
  return Be(e) && l.set(e, d), d;
}
function Va(e) {
  return e[0] !== "$" && !Nl(e);
}
const Zr = (e) => e === "_" || e === "_ctx" || e === "$stable", Qr = (e) => be(e) ? e.map(Xt) : [Xt(e)], Vf = (e, t, n) => {
  if (t._n)
    return t;
  const l = $((...o) => Qr(t(...o)), n);
  return l._c = !1, l;
}, ju = (e, t, n) => {
  const l = e._ctx;
  for (const o in e) {
    if (Zr(o)) continue;
    const i = e[o];
    if (ke(i))
      t[o] = Vf(o, i, l);
    else if (i != null) {
      const r = Qr(i);
      t[o] = () => r;
    }
  }
}, Uu = (e, t) => {
  const n = Qr(t);
  e.slots.default = () => n;
}, Hu = (e, t, n) => {
  for (const l in t)
    (n || !Zr(l)) && (e[l] = t[l]);
}, Lf = (e, t, n) => {
  const l = e.slots = Vu();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Hu(l, t, n), n && zs(l, "_", o, !0)) : ju(t, l);
  } else t && Uu(e, t);
}, Bf = (e, t, n) => {
  const { vnode: l, slots: o } = e;
  let i = !0, r = Me;
  if (l.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? i = !1 : Hu(o, t, n) : (i = !t.$stable, ju(t, o)), r = t;
  } else t && (Uu(e, t), r = { default: 1 });
  if (i)
    for (const a in o)
      !Zr(a) && r[a] == null && delete o[a];
}, mt = ep;
function Nf(e) {
  return jf(e);
}
function jf(e, t) {
  const n = pi();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: o,
    patchProp: i,
    createElement: r,
    createText: a,
    createComment: s,
    setText: d,
    setElementText: u,
    parentNode: c,
    nextSibling: v,
    setScopeId: f = Zt,
    insertStaticContent: p
  } = e, g = (_, S, F, Z = null, J = null, G = null, ae = void 0, ie = null, le = !!S.dynamicChildren) => {
    if (_ === S)
      return;
    _ && !sl(_, S) && (Z = Ee(_), Ae(_, J, G, !0), _ = null), S.patchFlag === -2 && (le = !1, S.dynamicChildren = null);
    const { type: Y, ref: ge, shapeFlag: se } = S;
    switch (Y) {
      case Ei:
        C(_, S, F, Z);
        break;
      case zt:
        y(_, S, F, Z);
        break;
      case Fo:
        _ == null && b(S, F, Z, ae);
        break;
      case de:
        q(
          _,
          S,
          F,
          Z,
          J,
          G,
          ae,
          ie,
          le
        );
        break;
      default:
        se & 1 ? R(
          _,
          S,
          F,
          Z,
          J,
          G,
          ae,
          ie,
          le
        ) : se & 6 ? L(
          _,
          S,
          F,
          Z,
          J,
          G,
          ae,
          ie,
          le
        ) : (se & 64 || se & 128) && Y.process(
          _,
          S,
          F,
          Z,
          J,
          G,
          ae,
          ie,
          le,
          Ot
        );
    }
    ge != null && J ? zl(ge, _ && _.ref, G, S || _, !S) : ge == null && _ && _.ref != null && zl(_.ref, null, G, _, !0);
  }, C = (_, S, F, Z) => {
    if (_ == null)
      l(
        S.el = a(S.children),
        F,
        Z
      );
    else {
      const J = S.el = _.el;
      S.children !== _.children && d(J, S.children);
    }
  }, y = (_, S, F, Z) => {
    _ == null ? l(
      S.el = s(S.children || ""),
      F,
      Z
    ) : S.el = _.el;
  }, b = (_, S, F, Z) => {
    [_.el, _.anchor] = p(
      _.children,
      S,
      F,
      Z,
      _.el,
      _.anchor
    );
  }, m = ({ el: _, anchor: S }, F, Z) => {
    let J;
    for (; _ && _ !== S; )
      J = v(_), l(_, F, Z), _ = J;
    l(S, F, Z);
  }, x = ({ el: _, anchor: S }) => {
    let F;
    for (; _ && _ !== S; )
      F = v(_), o(_), _ = F;
    o(S);
  }, R = (_, S, F, Z, J, G, ae, ie, le) => {
    S.type === "svg" ? ae = "svg" : S.type === "math" && (ae = "mathml"), _ == null ? I(
      S,
      F,
      Z,
      J,
      G,
      ae,
      ie,
      le
    ) : E(
      _,
      S,
      J,
      G,
      ae,
      ie,
      le
    );
  }, I = (_, S, F, Z, J, G, ae, ie) => {
    let le, Y;
    const { props: ge, shapeFlag: se, transition: ye, dirs: me } = _;
    if (le = _.el = r(
      _.type,
      G,
      ge && ge.is,
      ge
    ), se & 8 ? u(le, _.children) : se & 16 && j(
      _.children,
      le,
      null,
      Z,
      J,
      zi(_, G),
      ae,
      ie
    ), me && Ln(_, null, Z, "created"), T(le, _, _.scopeId, ae, Z), ge) {
      for (const ee in ge)
        ee !== "value" && !Nl(ee) && i(le, ee, null, ge[ee], G, Z);
      "value" in ge && i(le, "value", null, ge.value, G), (Y = ge.onVnodeBeforeMount) && Gt(Y, Z, _);
    }
    me && Ln(_, null, Z, "beforeMount");
    const U = Uf(J, ye);
    U && ye.beforeEnter(le), l(le, S, F), ((Y = ge && ge.onVnodeMounted) || U || me) && mt(() => {
      Y && Gt(Y, Z, _), U && ye.enter(le), me && Ln(_, null, Z, "mounted");
    }, J);
  }, T = (_, S, F, Z, J) => {
    if (F && f(_, F), Z)
      for (let G = 0; G < Z.length; G++)
        f(_, Z[G]);
    if (J) {
      let G = J.subTree;
      if (S === G || Yu(G.type) && (G.ssContent === S || G.ssFallback === S)) {
        const ae = J.vnode;
        T(
          _,
          ae,
          ae.scopeId,
          ae.slotScopeIds,
          J.parent
        );
      }
    }
  }, j = (_, S, F, Z, J, G, ae, ie, le = 0) => {
    for (let Y = le; Y < _.length; Y++) {
      const ge = _[Y] = ie ? wn(_[Y]) : Xt(_[Y]);
      g(
        null,
        ge,
        S,
        F,
        Z,
        J,
        G,
        ae,
        ie
      );
    }
  }, E = (_, S, F, Z, J, G, ae) => {
    const ie = S.el = _.el;
    let { patchFlag: le, dynamicChildren: Y, dirs: ge } = S;
    le |= _.patchFlag & 16;
    const se = _.props || Me, ye = S.props || Me;
    let me;
    if (F && Bn(F, !1), (me = ye.onVnodeBeforeUpdate) && Gt(me, F, S, _), ge && Ln(S, _, F, "beforeUpdate"), F && Bn(F, !0), (se.innerHTML && ye.innerHTML == null || se.textContent && ye.textContent == null) && u(ie, ""), Y ? ne(
      _.dynamicChildren,
      Y,
      ie,
      F,
      Z,
      zi(S, J),
      G
    ) : ae || M(
      _,
      S,
      ie,
      null,
      F,
      Z,
      zi(S, J),
      G,
      !1
    ), le > 0) {
      if (le & 16)
        ue(ie, se, ye, F, J);
      else if (le & 2 && se.class !== ye.class && i(ie, "class", null, ye.class, J), le & 4 && i(ie, "style", se.style, ye.style, J), le & 8) {
        const U = S.dynamicProps;
        for (let ee = 0; ee < U.length; ee++) {
          const oe = U[ee], he = se[oe], Se = ye[oe];
          (Se !== he || oe === "value") && i(ie, oe, he, Se, J, F);
        }
      }
      le & 1 && _.children !== S.children && u(ie, S.children);
    } else !ae && Y == null && ue(ie, se, ye, F, J);
    ((me = ye.onVnodeUpdated) || ge) && mt(() => {
      me && Gt(me, F, S, _), ge && Ln(S, _, F, "updated");
    }, Z);
  }, ne = (_, S, F, Z, J, G, ae) => {
    for (let ie = 0; ie < S.length; ie++) {
      const le = _[ie], Y = S[ie], ge = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        le.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (le.type === de || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !sl(le, Y) || // - In the case of a component, it could contain anything.
        le.shapeFlag & 198) ? c(le.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          F
        )
      );
      g(
        le,
        Y,
        ge,
        null,
        Z,
        J,
        G,
        ae,
        !0
      );
    }
  }, ue = (_, S, F, Z, J) => {
    if (S !== F) {
      if (S !== Me)
        for (const G in S)
          !Nl(G) && !(G in F) && i(
            _,
            G,
            S[G],
            null,
            J,
            Z
          );
      for (const G in F) {
        if (Nl(G)) continue;
        const ae = F[G], ie = S[G];
        ae !== ie && G !== "value" && i(_, G, ie, ae, J, Z);
      }
      "value" in F && i(_, "value", S.value, F.value, J);
    }
  }, q = (_, S, F, Z, J, G, ae, ie, le) => {
    const Y = S.el = _ ? _.el : a(""), ge = S.anchor = _ ? _.anchor : a("");
    let { patchFlag: se, dynamicChildren: ye, slotScopeIds: me } = S;
    me && (ie = ie ? ie.concat(me) : me), _ == null ? (l(Y, F, Z), l(ge, F, Z), j(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      S.children || [],
      F,
      ge,
      J,
      G,
      ae,
      ie,
      le
    )) : se > 0 && se & 64 && ye && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    _.dynamicChildren ? (ne(
      _.dynamicChildren,
      ye,
      F,
      J,
      G,
      ae,
      ie
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (S.key != null || J && S === J.subTree) && ea(
      _,
      S,
      !0
      /* shallow */
    )) : M(
      _,
      S,
      F,
      ge,
      J,
      G,
      ae,
      ie,
      le
    );
  }, L = (_, S, F, Z, J, G, ae, ie, le) => {
    S.slotScopeIds = ie, _ == null ? S.shapeFlag & 512 ? J.ctx.activate(
      S,
      F,
      Z,
      ae,
      le
    ) : A(
      S,
      F,
      Z,
      J,
      G,
      ae,
      le
    ) : ce(_, S, le);
  }, A = (_, S, F, Z, J, G, ae) => {
    const ie = _.component = rp(
      _,
      Z,
      J
    );
    if (Au(_) && (ie.ctx.renderer = Ot), ap(ie, !1, ae), ie.asyncDep) {
      if (J && J.registerDep(ie, pe, ae), !_.el) {
        const le = ie.subTree = N(zt);
        y(null, le, S, F), _.placeholder = le.el;
      }
    } else
      pe(
        ie,
        _,
        S,
        F,
        J,
        G,
        ae
      );
  }, ce = (_, S, F) => {
    const Z = S.component = _.component;
    if (Zf(_, S, F))
      if (Z.asyncDep && !Z.asyncResolved) {
        H(Z, S, F);
        return;
      } else
        Z.next = S, Z.update();
    else
      S.el = _.el, Z.vnode = S;
  }, pe = (_, S, F, Z, J, G, ae) => {
    const ie = () => {
      if (_.isMounted) {
        let { next: se, bu: ye, u: me, parent: U, vnode: ee } = _;
        {
          const qe = Ku(_);
          if (qe) {
            se && (se.el = ee.el, H(_, se, ae)), qe.asyncDep.then(() => {
              _.isUnmounted || ie();
            });
            return;
          }
        }
        let oe = se, he;
        Bn(_, !1), se ? (se.el = ee.el, H(_, se, ae)) : se = ee, ye && To(ye), (he = se.props && se.props.onVnodeBeforeUpdate) && Gt(he, U, se, ee), Bn(_, !0);
        const Se = Ba(_), Te = _.subTree;
        _.subTree = Se, g(
          Te,
          Se,
          // parent may have changed if it's in a teleport
          c(Te.el),
          // anchor may have changed if it's in a fragment
          Ee(Te),
          _,
          J,
          G
        ), se.el = Se.el, oe === null && Qf(_, Se.el), me && mt(me, J), (he = se.props && se.props.onVnodeUpdated) && mt(
          () => Gt(he, U, se, ee),
          J
        );
      } else {
        let se;
        const { el: ye, props: me } = S, { bm: U, m: ee, parent: oe, root: he, type: Se } = _, Te = vl(S);
        Bn(_, !1), U && To(U), !Te && (se = me && me.onVnodeBeforeMount) && Gt(se, oe, S), Bn(_, !0);
        {
          he.ce && // @ts-expect-error _def is private
          he.ce._def.shadowRoot !== !1 && he.ce._injectChildStyle(Se);
          const qe = _.subTree = Ba(_);
          g(
            null,
            qe,
            F,
            Z,
            _,
            J,
            G
          ), S.el = qe.el;
        }
        if (ee && mt(ee, J), !Te && (se = me && me.onVnodeMounted)) {
          const qe = S;
          mt(
            () => Gt(se, oe, qe),
            J
          );
        }
        (S.shapeFlag & 256 || oe && vl(oe.vnode) && oe.vnode.shapeFlag & 256) && _.a && mt(_.a, J), _.isMounted = !0, S = F = Z = null;
      }
    };
    _.scope.on();
    const le = _.effect = new Zs(ie);
    _.scope.off();
    const Y = _.update = le.run.bind(le), ge = _.job = le.runIfDirty.bind(le);
    ge.i = _, ge.id = _.uid, le.scheduler = () => Jr(ge), Bn(_, !0), Y();
  }, H = (_, S, F) => {
    S.component = _;
    const Z = _.vnode.props;
    _.vnode = S, _.next = null, Mf(_, S.props, Z, F), Bf(_, S.children, F), sn(), Pa(_), un();
  }, M = (_, S, F, Z, J, G, ae, ie, le = !1) => {
    const Y = _ && _.children, ge = _ ? _.shapeFlag : 0, se = S.children, { patchFlag: ye, shapeFlag: me } = S;
    if (ye > 0) {
      if (ye & 128) {
        z(
          Y,
          se,
          F,
          Z,
          J,
          G,
          ae,
          ie,
          le
        );
        return;
      } else if (ye & 256) {
        X(
          Y,
          se,
          F,
          Z,
          J,
          G,
          ae,
          ie,
          le
        );
        return;
      }
    }
    me & 8 ? (ge & 16 && He(Y, J, G), se !== Y && u(F, se)) : ge & 16 ? me & 16 ? z(
      Y,
      se,
      F,
      Z,
      J,
      G,
      ae,
      ie,
      le
    ) : He(Y, J, G, !0) : (ge & 8 && u(F, ""), me & 16 && j(
      se,
      F,
      Z,
      J,
      G,
      ae,
      ie,
      le
    ));
  }, X = (_, S, F, Z, J, G, ae, ie, le) => {
    _ = _ || dl, S = S || dl;
    const Y = _.length, ge = S.length, se = Math.min(Y, ge);
    let ye;
    for (ye = 0; ye < se; ye++) {
      const me = S[ye] = le ? wn(S[ye]) : Xt(S[ye]);
      g(
        _[ye],
        me,
        F,
        null,
        J,
        G,
        ae,
        ie,
        le
      );
    }
    Y > ge ? He(
      _,
      J,
      G,
      !0,
      !1,
      se
    ) : j(
      S,
      F,
      Z,
      J,
      G,
      ae,
      ie,
      le,
      se
    );
  }, z = (_, S, F, Z, J, G, ae, ie, le) => {
    let Y = 0;
    const ge = S.length;
    let se = _.length - 1, ye = ge - 1;
    for (; Y <= se && Y <= ye; ) {
      const me = _[Y], U = S[Y] = le ? wn(S[Y]) : Xt(S[Y]);
      if (sl(me, U))
        g(
          me,
          U,
          F,
          null,
          J,
          G,
          ae,
          ie,
          le
        );
      else
        break;
      Y++;
    }
    for (; Y <= se && Y <= ye; ) {
      const me = _[se], U = S[ye] = le ? wn(S[ye]) : Xt(S[ye]);
      if (sl(me, U))
        g(
          me,
          U,
          F,
          null,
          J,
          G,
          ae,
          ie,
          le
        );
      else
        break;
      se--, ye--;
    }
    if (Y > se) {
      if (Y <= ye) {
        const me = ye + 1, U = me < ge ? S[me].el : Z;
        for (; Y <= ye; )
          g(
            null,
            S[Y] = le ? wn(S[Y]) : Xt(S[Y]),
            F,
            U,
            J,
            G,
            ae,
            ie,
            le
          ), Y++;
      }
    } else if (Y > ye)
      for (; Y <= se; )
        Ae(_[Y], J, G, !0), Y++;
    else {
      const me = Y, U = Y, ee = /* @__PURE__ */ new Map();
      for (Y = U; Y <= ye; Y++) {
        const Ne = S[Y] = le ? wn(S[Y]) : Xt(S[Y]);
        Ne.key != null && ee.set(Ne.key, Y);
      }
      let oe, he = 0;
      const Se = ye - U + 1;
      let Te = !1, qe = 0;
      const ze = new Array(Se);
      for (Y = 0; Y < Se; Y++) ze[Y] = 0;
      for (Y = me; Y <= se; Y++) {
        const Ne = _[Y];
        if (he >= Se) {
          Ae(Ne, J, G, !0);
          continue;
        }
        let rt;
        if (Ne.key != null)
          rt = ee.get(Ne.key);
        else
          for (oe = U; oe <= ye; oe++)
            if (ze[oe - U] === 0 && sl(Ne, S[oe])) {
              rt = oe;
              break;
            }
        rt === void 0 ? Ae(Ne, J, G, !0) : (ze[rt - U] = Y + 1, rt >= qe ? qe = rt : Te = !0, g(
          Ne,
          S[rt],
          F,
          null,
          J,
          G,
          ae,
          ie,
          le
        ), he++);
      }
      const Ze = Te ? Hf(ze) : dl;
      for (oe = Ze.length - 1, Y = Se - 1; Y >= 0; Y--) {
        const Ne = U + Y, rt = S[Ne], Vt = S[Ne + 1], K = Ne + 1 < ge ? (
          // #13559, fallback to el placeholder for unresolved async component
          Vt.el || Vt.placeholder
        ) : Z;
        ze[Y] === 0 ? g(
          null,
          rt,
          F,
          K,
          J,
          G,
          ae,
          ie,
          le
        ) : Te && (oe < 0 || Y !== Ze[oe] ? Ce(rt, F, K, 2) : oe--);
      }
    }
  }, Ce = (_, S, F, Z, J = null) => {
    const { el: G, type: ae, transition: ie, children: le, shapeFlag: Y } = _;
    if (Y & 6) {
      Ce(_.component.subTree, S, F, Z);
      return;
    }
    if (Y & 128) {
      _.suspense.move(S, F, Z);
      return;
    }
    if (Y & 64) {
      ae.move(_, S, F, Ot);
      return;
    }
    if (ae === de) {
      l(G, S, F);
      for (let se = 0; se < le.length; se++)
        Ce(le[se], S, F, Z);
      l(_.anchor, S, F);
      return;
    }
    if (ae === Fo) {
      m(_, S, F);
      return;
    }
    if (Z !== 2 && Y & 1 && ie)
      if (Z === 0)
        ie.beforeEnter(G), l(G, S, F), mt(() => ie.enter(G), J);
      else {
        const { leave: se, delayLeave: ye, afterLeave: me } = ie, U = () => {
          _.ctx.isUnmounted ? o(G) : l(G, S, F);
        }, ee = () => {
          G._isLeaving && G[Kn](
            !0
            /* cancelled */
          ), se(G, () => {
            U(), me && me();
          });
        };
        ye ? ye(G, U, ee) : ee();
      }
    else
      l(G, S, F);
  }, Ae = (_, S, F, Z = !1, J = !1) => {
    const {
      type: G,
      props: ae,
      ref: ie,
      children: le,
      dynamicChildren: Y,
      shapeFlag: ge,
      patchFlag: se,
      dirs: ye,
      cacheIndex: me
    } = _;
    if (se === -2 && (J = !1), ie != null && (sn(), zl(ie, null, F, _, !0), un()), me != null && (S.renderCache[me] = void 0), ge & 256) {
      S.ctx.deactivate(_);
      return;
    }
    const U = ge & 1 && ye, ee = !vl(_);
    let oe;
    if (ee && (oe = ae && ae.onVnodeBeforeUnmount) && Gt(oe, S, _), ge & 6)
      Pe(_.component, F, Z);
    else {
      if (ge & 128) {
        _.suspense.unmount(F, Z);
        return;
      }
      U && Ln(_, null, S, "beforeUnmount"), ge & 64 ? _.type.remove(
        _,
        S,
        F,
        Ot,
        Z
      ) : Y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !Y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (G !== de || se > 0 && se & 64) ? He(
        Y,
        S,
        F,
        !1,
        !0
      ) : (G === de && se & 384 || !J && ge & 16) && He(le, S, F), Z && lt(_);
    }
    (ee && (oe = ae && ae.onVnodeUnmounted) || U) && mt(() => {
      oe && Gt(oe, S, _), U && Ln(_, null, S, "unmounted");
    }, F);
  }, lt = (_) => {
    const { type: S, el: F, anchor: Z, transition: J } = _;
    if (S === de) {
      Ke(F, Z);
      return;
    }
    if (S === Fo) {
      x(_);
      return;
    }
    const G = () => {
      o(F), J && !J.persisted && J.afterLeave && J.afterLeave();
    };
    if (_.shapeFlag & 1 && J && !J.persisted) {
      const { leave: ae, delayLeave: ie } = J, le = () => ae(F, G);
      ie ? ie(_.el, G, le) : le();
    } else
      G();
  }, Ke = (_, S) => {
    let F;
    for (; _ !== S; )
      F = v(_), o(_), _ = F;
    o(S);
  }, Pe = (_, S, F) => {
    const { bum: Z, scope: J, job: G, subTree: ae, um: ie, m: le, a: Y } = _;
    La(le), La(Y), Z && To(Z), J.stop(), G && (G.flags |= 8, Ae(ae, _, S, F)), ie && mt(ie, S), mt(() => {
      _.isUnmounted = !0;
    }, S);
  }, He = (_, S, F, Z = !1, J = !1, G = 0) => {
    for (let ae = G; ae < _.length; ae++)
      Ae(_[ae], S, F, Z, J);
  }, Ee = (_) => {
    if (_.shapeFlag & 6)
      return Ee(_.component.subTree);
    if (_.shapeFlag & 128)
      return _.suspense.next();
    const S = v(_.anchor || _.el), F = S && S[xu];
    return F ? v(F) : S;
  };
  let ve = !1;
  const Ie = (_, S, F) => {
    _ == null ? S._vnode && Ae(S._vnode, null, null, !0) : g(
      S._vnode || null,
      _,
      S,
      null,
      null,
      null,
      F
    ), S._vnode = _, ve || (ve = !0, Pa(), wu(), ve = !1);
  }, Ot = {
    p: g,
    um: Ae,
    m: Ce,
    r: lt,
    mt: A,
    mc: j,
    pc: M,
    pbc: ne,
    n: Ee,
    o: e
  };
  return {
    render: Ie,
    hydrate: void 0,
    createApp: Ff(Ie)
  };
}
function zi({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Bn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Uf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ea(e, t, n = !1) {
  const l = e.children, o = t.children;
  if (be(l) && be(o))
    for (let i = 0; i < l.length; i++) {
      const r = l[i];
      let a = o[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = o[i] = wn(o[i]), a.el = r.el), !n && a.patchFlag !== -2 && ea(r, a)), a.type === Ei && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = r.el), a.type === zt && !a.el && (a.el = r.el);
    }
}
function Hf(e) {
  const t = e.slice(), n = [0];
  let l, o, i, r, a;
  const s = e.length;
  for (l = 0; l < s; l++) {
    const d = e[l];
    if (d !== 0) {
      if (o = n[n.length - 1], e[o] < d) {
        t[l] = o, n.push(l);
        continue;
      }
      for (i = 0, r = n.length - 1; i < r; )
        a = i + r >> 1, e[n[a]] < d ? i = a + 1 : r = a;
      d < e[n[i]] && (i > 0 && (t[l] = n[i - 1]), n[i] = l);
    }
  }
  for (i = n.length, r = n[i - 1]; i-- > 0; )
    n[i] = r, r = t[r];
  return n;
}
function Ku(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ku(t);
}
function La(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Kf = Symbol.for("v-scx"), zf = () => xn(Kf);
function Kt(e, t) {
  return po(e, null, t);
}
function ta(e, t) {
  return po(
    e,
    null,
    { flush: "post" }
  );
}
function zu(e, t) {
  return po(
    e,
    null,
    { flush: "sync" }
  );
}
function fe(e, t, n) {
  return po(e, t, n);
}
function po(e, t, n = Me) {
  const { immediate: l, deep: o, flush: i, once: r } = n, a = nt({}, n), s = t && l || !t && i !== "post";
  let d;
  if (lo) {
    if (i === "sync") {
      const f = zf();
      d = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!s) {
      const f = () => {
      };
      return f.stop = Zt, f.resume = Zt, f.pause = Zt, f;
    }
  }
  const u = pt;
  a.call = (f, p, g) => Ht(f, u, p, g);
  let c = !1;
  i === "post" ? a.scheduler = (f) => {
    mt(f, u && u.suspense);
  } : i !== "sync" && (c = !0, a.scheduler = (f, p) => {
    p ? f() : Jr(f);
  }), a.augmentJob = (f) => {
    t && (f.flags |= 4), c && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const v = af(e, t, a);
  return lo && (d ? d.push(v) : s && v()), v;
}
function Wf(e, t, n) {
  const l = this.proxy, o = Je(e) ? e.includes(".") ? Wu(l, e) : () => l[e] : e.bind(l, l);
  let i;
  ke(t) ? i = t : (i = t.handler, n = t);
  const r = vo(this), a = po(o, i.bind(l), n);
  return r(), a;
}
function Wu(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let o = 0; o < n.length && l; o++)
      l = l[n[o]];
    return l;
  };
}
function Mt(e, t, n = Me) {
  const l = it(), o = xt(t), i = pn(t), r = Gu(e, o), a = mu((s, d) => {
    let u, c = Me, v;
    return zu(() => {
      const f = e[o];
      yt(u, f) && (u = f, d());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(f) {
        const p = n.set ? n.set(f) : f;
        if (!yt(p, u) && !(c !== Me && yt(f, c)))
          return;
        const g = l.vnode.props;
        g && // check if parent has passed v-model
        (t in g || o in g || i in g) && (`onUpdate:${t}` in g || `onUpdate:${o}` in g || `onUpdate:${i}` in g) || (u = f, d()), l.emit(`update:${t}`, p), yt(f, p) && yt(f, c) && !yt(p, v) && d(), c = f, v = p;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? r || Me : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Gu = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xt(t)}Modifiers`] || e[`${pn(t)}Modifiers`];
function Gf(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || Me;
  let o = n;
  const i = t.startsWith("update:"), r = i && Gu(l, t.slice(7));
  r && (r.trim && (o = n.map((u) => Je(u) ? u.trim() : u)), r.number && (o = n.map(jo)));
  let a, s = l[a = jl(t)] || // also try camelCase event handler (#2249)
  l[a = jl(xt(t))];
  !s && i && (s = l[a = jl(pn(t))]), s && Ht(
    s,
    e,
    6,
    o
  );
  const d = l[a + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, Ht(
      d,
      e,
      6,
      o
    );
  }
}
const Jf = /* @__PURE__ */ new WeakMap();
function Ju(e, t, n = !1) {
  const l = n ? Jf : t.emitsCache, o = l.get(e);
  if (o !== void 0)
    return o;
  const i = e.emits;
  let r = {}, a = !1;
  if (!ke(e)) {
    const s = (d) => {
      const u = Ju(d, t, !0);
      u && (a = !0, nt(r, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !i && !a ? (Be(e) && l.set(e, null), null) : (be(i) ? i.forEach((s) => r[s] = null) : nt(r, i), Be(e) && l.set(e, r), r);
}
function ki(e, t) {
  return !e || !ci(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), De(e, t[0].toLowerCase() + t.slice(1)) || De(e, pn(t)) || De(e, t));
}
function Ba(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: o,
    propsOptions: [i],
    slots: r,
    attrs: a,
    emit: s,
    render: d,
    renderCache: u,
    props: c,
    data: v,
    setupState: f,
    ctx: p,
    inheritAttrs: g
  } = e, C = Wo(e);
  let y, b;
  try {
    if (n.shapeFlag & 4) {
      const x = o || l, R = x;
      y = Xt(
        d.call(
          R,
          x,
          u,
          c,
          f,
          v,
          p
        )
      ), b = a;
    } else {
      const x = t;
      y = Xt(
        x.length > 1 ? x(
          c,
          { attrs: a, slots: r, emit: s }
        ) : x(
          c,
          null
        )
      ), b = t.props ? a : Yf(a);
    }
  } catch (x) {
    Gl.length = 0, yi(x, e, 1), y = N(zt);
  }
  let m = y;
  if (b && g !== !1) {
    const x = Object.keys(b), { shapeFlag: R } = m;
    x.length && R & 7 && (i && x.some(Nr) && (b = Xf(
      b,
      i
    )), m = $n(m, b, !1, !0));
  }
  return n.dirs && (m = $n(m, null, !1, !0), m.dirs = m.dirs ? m.dirs.concat(n.dirs) : n.dirs), n.transition && eo(m, n.transition), y = m, Wo(C), y;
}
const Yf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ci(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Xf = (e, t) => {
  const n = {};
  for (const l in e)
    (!Nr(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Zf(e, t, n) {
  const { props: l, children: o, component: i } = e, { props: r, children: a, patchFlag: s } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return l ? Na(l, r, d) : !!r;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let c = 0; c < u.length; c++) {
        const v = u[c];
        if (r[v] !== l[v] && !ki(d, v))
          return !0;
      }
    }
  } else
    return (o || a) && (!a || !a.$stable) ? !0 : l === r ? !1 : l ? r ? Na(l, r, d) : !0 : !!r;
  return !1;
}
function Na(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < l.length; o++) {
    const i = l[o];
    if (t[i] !== e[i] && !ki(n, i))
      return !0;
  }
  return !1;
}
function Qf({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Yu = (e) => e.__isSuspense;
function ep(e, t) {
  t && t.pendingBranch ? be(e) ? t.effects.push(...e) : t.effects.push(e) : cf(e);
}
const de = Symbol.for("v-fgt"), Ei = Symbol.for("v-txt"), zt = Symbol.for("v-cmt"), Fo = Symbol.for("v-stc"), Gl = [];
let Ct = null;
function w(e = !1) {
  Gl.push(Ct = e ? null : []);
}
function tp() {
  Gl.pop(), Ct = Gl[Gl.length - 1] || null;
}
let gl = 1;
function Yo(e, t = !1) {
  gl += e, e < 0 && Ct && t && (Ct.hasOnce = !0);
}
function Xu(e) {
  return e.dynamicChildren = gl > 0 ? Ct || dl : null, tp(), gl > 0 && Ct && Ct.push(e), e;
}
function O(e, t, n, l, o, i) {
  return Xu(
    V(
      e,
      t,
      n,
      l,
      o,
      i,
      !0
    )
  );
}
function W(e, t, n, l, o) {
  return Xu(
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
function no(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function sl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Zu = ({ key: e }) => e ?? null, qo = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Je(e) || tt(e) || ke(e) ? { i: ut, r: e, k: t, f: !!n } : e : null);
function V(e, t = null, n = null, l = 0, o = null, i = e === de ? 0 : 1, r = !1, a = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Zu(t),
    ref: t && qo(t),
    scopeId: _u,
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
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: ut
  };
  return a ? (na(s, n), i & 128 && e.normalize(s)) : n && (s.shapeFlag |= Je(n) ? 8 : 16), gl > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  Ct && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && Ct.push(s), s;
}
const N = np;
function np(e, t = null, n = null, l = 0, o = null, i = !1) {
  if ((!e || e === Iu) && (e = zt), no(e)) {
    const a = $n(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && na(a, n), gl > 0 && !i && Ct && (a.shapeFlag & 6 ? Ct[Ct.indexOf(e)] = a : Ct.push(a)), a.patchFlag = -2, a;
  }
  if (dp(e) && (e = e.__vccOpts), t) {
    t = Fn(t);
    let { class: a, style: s } = t;
    a && !Je(a) && (t.class = Qe(a)), Be(s) && (Gr(s) && !be(s) && (s = nt({}, s)), t.style = Qt(s));
  }
  const r = Je(e) ? 1 : Yu(e) ? 128 : df(e) ? 64 : Be(e) ? 4 : ke(e) ? 2 : 0;
  return V(
    e,
    t,
    n,
    l,
    o,
    r,
    i,
    !0
  );
}
function Fn(e) {
  return e ? Gr(e) || Lu(e) ? nt({}, e) : e : null;
}
function $n(e, t, n = !1, l = !1) {
  const { props: o, ref: i, patchFlag: r, children: a, transition: s } = e, d = t ? Oe(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Zu(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? be(i) ? i.concat(qo(t)) : [i, qo(t)] : qo(t)
    ) : i,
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
    patchFlag: t && e.type !== de ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && $n(e.ssContent),
    ssFallback: e.ssFallback && $n(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return s && l && eo(
    u,
    s.clone(u)
  ), u;
}
function xe(e = " ", t = 0) {
  return N(Ei, null, e, t);
}
function lp(e, t) {
  const n = N(Fo, null, e);
  return n.staticCount = t, n;
}
function Q(e = "", t = !1) {
  return t ? (w(), W(zt, null, e)) : N(zt, null, e);
}
function Xt(e) {
  return e == null || typeof e == "boolean" ? N(zt) : be(e) ? N(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : no(e) ? wn(e) : N(Ei, null, String(e));
}
function wn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : $n(e);
}
function na(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (be(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), na(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Lu(t) ? t._ctx = ut : o === 3 && ut && (ut.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ke(t) ? (t = { default: t, _ctx: ut }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [xe(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Oe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const o in l)
      if (o === "class")
        t.class !== l.class && (t.class = Qe([t.class, l.class]));
      else if (o === "style")
        t.style = Qt([t.style, l.style]);
      else if (ci(o)) {
        const i = t[o], r = l[o];
        r && i !== r && !(be(i) && i.includes(r)) && (t[o] = i ? [].concat(i, r) : r);
      } else o !== "" && (t[o] = l[o]);
  }
  return t;
}
function Gt(e, t, n, l = null) {
  Ht(e, t, 7, [
    n,
    l
  ]);
}
const op = Mu();
let ip = 0;
function rp(e, t, n) {
  const l = e.type, o = (t ? t.appContext : e.appContext) || op, i = {
    uid: ip++,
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
    scope: new Ys(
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
    propsOptions: Nu(l, o),
    emitsOptions: Ju(l, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Me,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: Me,
    data: Me,
    props: Me,
    attrs: Me,
    slots: Me,
    refs: Me,
    setupState: Me,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Gf.bind(null, i), e.ce && e.ce(i), i;
}
let pt = null;
const it = () => pt || ut;
let Xo, _r;
{
  const e = pi(), t = (n, l) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(l), (i) => {
      o.length > 1 ? o.forEach((r) => r(i)) : o[0](i);
    };
  };
  Xo = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => pt = n
  ), _r = t(
    "__VUE_SSR_SETTERS__",
    (n) => lo = n
  );
}
const vo = (e) => {
  const t = pt;
  return Xo(e), e.scope.on(), () => {
    e.scope.off(), Xo(t);
  };
}, ja = () => {
  pt && pt.scope.off(), Xo(null);
};
function Qu(e) {
  return e.vnode.shapeFlag & 4;
}
let lo = !1;
function ap(e, t = !1, n = !1) {
  t && _r(t);
  const { props: l, children: o } = e.vnode, i = Qu(e);
  qf(e, l, i, t), Lf(e, o, n || t);
  const r = i ? sp(e, t) : void 0;
  return t && _r(!1), r;
}
function sp(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, kf);
  const { setup: l } = n;
  if (l) {
    sn();
    const o = e.setupContext = l.length > 1 ? tc(e) : null, i = vo(e), r = fo(
      l,
      e,
      0,
      [
        e.props,
        o
      ]
    ), a = Us(r);
    if (un(), i(), (a || e.sp) && !vl(e) && Ou(e), a) {
      if (r.then(ja, ja), t)
        return r.then((s) => {
          Ua(e, s);
        }).catch((s) => {
          yi(s, e, 0);
        });
      e.asyncDep = r;
    } else
      Ua(e, r);
  } else
    ec(e);
}
function Ua(e, t, n) {
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Be(t) && (e.setupState = hu(t)), ec(e);
}
function ec(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || Zt);
  {
    const o = vo(e);
    sn();
    try {
      Af(e);
    } finally {
      un(), o();
    }
  }
}
const up = {
  get(e, t) {
    return ft(e, "get", ""), e[t];
  }
};
function tc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, up),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Oi(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(hu(hr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Wl)
        return Wl[n](e);
    },
    has(t, n) {
      return n in t || n in Wl;
    }
  })) : e.proxy;
}
function cp(e, t = !0) {
  return ke(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function dp(e) {
  return ke(e) && "__vccOpts" in e;
}
const P = (e, t) => of(e, t, lo);
function _t(e, t, n) {
  try {
    Yo(-1);
    const l = arguments.length;
    return l === 2 ? Be(t) && !be(t) ? no(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && no(n) && (n = [n]), N(e, t, n));
  } finally {
    Yo(1);
  }
}
function la(e, t, n, l) {
  const o = n[l];
  if (o && fp(o, e))
    return o;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = l, n[l] = i;
}
function fp(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (yt(n[l], t[l]))
      return !1;
  return gl > 0 && Ct && Ct.push(e), !0;
}
const pp = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let xr;
const Ha = typeof window < "u" && window.trustedTypes;
if (Ha)
  try {
    xr = /* @__PURE__ */ Ha.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const nc = xr ? (e) => xr.createHTML(e) : (e) => e, vp = "http://www.w3.org/2000/svg", hp = "http://www.w3.org/1998/Math/MathML", nn = typeof document < "u" ? document : null, Ka = nn && /* @__PURE__ */ nn.createElement("template"), mp = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const o = t === "svg" ? nn.createElementNS(vp, e) : t === "mathml" ? nn.createElementNS(hp, e) : n ? nn.createElement(e, { is: n }) : nn.createElement(e);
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
  insertStaticContent(e, t, n, l, o, i) {
    const r = n ? n.previousSibling : t.lastChild;
    if (o && (o === i || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === i || !(o = o.nextSibling)); )
        ;
    else {
      Ka.innerHTML = nc(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Ka.content;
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
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, mn = "transition", ql = "animation", yl = Symbol("_vtc"), lc = {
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
}, gp = /* @__PURE__ */ nt(
  {},
  hf,
  lc
), Nn = (e, t = []) => {
  be(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, za = (e) => e ? be(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function yp(e) {
  const t = {};
  for (const q in e)
    q in lc || (t[q] = e[q]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: l,
    duration: o,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: r = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: s = i,
    appearActiveClass: d = r,
    appearToClass: u = a,
    leaveFromClass: c = `${n}-leave-from`,
    leaveActiveClass: v = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, p = bp(o), g = p && p[0], C = p && p[1], {
    onBeforeEnter: y,
    onEnter: b,
    onEnterCancelled: m,
    onLeave: x,
    onLeaveCancelled: R,
    onBeforeAppear: I = y,
    onAppear: T = b,
    onAppearCancelled: j = m
  } = t, E = (q, L, A, ce) => {
    q._enterCancelled = ce, yn(q, L ? u : a), yn(q, L ? d : r), A && A();
  }, ne = (q, L) => {
    q._isLeaving = !1, yn(q, c), yn(q, f), yn(q, v), L && L();
  }, ue = (q) => (L, A) => {
    const ce = q ? T : b, pe = () => E(L, q, A);
    Nn(ce, [L, pe]), Wa(() => {
      yn(L, q ? s : i), Jt(L, q ? u : a), za(ce) || Ga(L, l, g, pe);
    });
  };
  return nt(t, {
    onBeforeEnter(q) {
      Nn(y, [q]), Jt(q, i), Jt(q, r);
    },
    onBeforeAppear(q) {
      Nn(I, [q]), Jt(q, s), Jt(q, d);
    },
    onEnter: ue(!1),
    onAppear: ue(!0),
    onLeave(q, L) {
      q._isLeaving = !0;
      const A = () => ne(q, L);
      Jt(q, c), q._enterCancelled ? (Jt(q, v), Sr(q)) : (Sr(q), Jt(q, v)), Wa(() => {
        q._isLeaving && (yn(q, c), Jt(q, f), za(x) || Ga(q, l, C, A));
      }), Nn(x, [q, A]);
    },
    onEnterCancelled(q) {
      E(q, !1, void 0, !0), Nn(m, [q]);
    },
    onAppearCancelled(q) {
      E(q, !0, void 0, !0), Nn(j, [q]);
    },
    onLeaveCancelled(q) {
      ne(q), Nn(R, [q]);
    }
  });
}
function bp(e) {
  if (e == null)
    return null;
  if (Be(e))
    return [Wi(e.enter), Wi(e.leave)];
  {
    const t = Wi(e);
    return [t, t];
  }
}
function Wi(e) {
  return _d(e);
}
function Jt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[yl] || (e[yl] = /* @__PURE__ */ new Set())).add(t);
}
function yn(e, t) {
  t.split(/\s+/).forEach((l) => l && e.classList.remove(l));
  const n = e[yl];
  n && (n.delete(t), n.size || (e[yl] = void 0));
}
function Wa(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let wp = 0;
function Ga(e, t, n, l) {
  const o = e._endId = ++wp, i = () => {
    o === e._endId && l();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: r, timeout: a, propCount: s } = oc(e, t);
  if (!r)
    return l();
  const d = r + "end";
  let u = 0;
  const c = () => {
    e.removeEventListener(d, v), i();
  }, v = (f) => {
    f.target === e && ++u >= s && c();
  };
  setTimeout(() => {
    u < s && c();
  }, a + 1), e.addEventListener(d, v);
}
function oc(e, t) {
  const n = window.getComputedStyle(e), l = (p) => (n[p] || "").split(", "), o = l(`${mn}Delay`), i = l(`${mn}Duration`), r = Ja(o, i), a = l(`${ql}Delay`), s = l(`${ql}Duration`), d = Ja(a, s);
  let u = null, c = 0, v = 0;
  t === mn ? r > 0 && (u = mn, c = r, v = i.length) : t === ql ? d > 0 && (u = ql, c = d, v = s.length) : (c = Math.max(r, d), u = c > 0 ? r > d ? mn : ql : null, v = u ? u === mn ? i.length : s.length : 0);
  const f = u === mn && /\b(?:transform|all)(?:,|$)/.test(
    l(`${mn}Property`).toString()
  );
  return {
    type: u,
    timeout: c,
    propCount: v,
    hasTransform: f
  };
}
function Ja(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, l) => Ya(n) + Ya(e[l])));
}
function Ya(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Sr(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Cp(e, t, n) {
  const l = e[yl];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Zo = Symbol("_vod"), ic = Symbol("_vsh"), Rt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Zo] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ml(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), Ml(e, !0), l.enter(e)) : l.leave(e, () => {
      Ml(e, !1);
    }) : Ml(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ml(e, t);
  }
};
function Ml(e, t) {
  e.style.display = t ? e[Zo] : "none", e[ic] = !t;
}
const _p = Symbol(""), xp = /(?:^|;)\s*display\s*:/;
function Sp(e, t, n) {
  const l = e.style, o = Je(n);
  let i = !1;
  if (n && !o) {
    if (t)
      if (Je(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && Mo(l, a, "");
        }
      else
        for (const r in t)
          n[r] == null && Mo(l, r, "");
    for (const r in n)
      r === "display" && (i = !0), Mo(l, r, n[r]);
  } else if (o) {
    if (t !== n) {
      const r = l[_p];
      r && (n += ";" + r), l.cssText = n, i = xp.test(n);
    }
  } else t && e.removeAttribute("style");
  Zo in e && (e[Zo] = i ? l.display : "", e[ic] && (l.display = "none"));
}
const Xa = /\s*!important$/;
function Mo(e, t, n) {
  if (be(n))
    n.forEach((l) => Mo(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = kp(e, t);
    Xa.test(n) ? e.setProperty(
      pn(l),
      n.replace(Xa, ""),
      "important"
    ) : e[l] = n;
  }
}
const Za = ["Webkit", "Moz", "ms"], Gi = {};
function kp(e, t) {
  const n = Gi[t];
  if (n)
    return n;
  let l = xt(t);
  if (l !== "filter" && l in e)
    return Gi[t] = l;
  l = fi(l);
  for (let o = 0; o < Za.length; o++) {
    const i = Za[o] + l;
    if (i in e)
      return Gi[t] = i;
  }
  return t;
}
const Qa = "http://www.w3.org/1999/xlink";
function es(e, t, n, l, o, i = Ad(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Qa, t.slice(6, t.length)) : e.setAttributeNS(Qa, t, n) : n == null || i && !Ws(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Ut(n) ? String(n) : n
  );
}
function ts(e, t, n, l, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? nc(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const a = i === "OPTION" ? e.getAttribute("value") || "" : e.value, s = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== s || !("_value" in e)) && (e.value = s), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = Ws(n) : n == null && a === "string" ? (n = "", r = !0) : a === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(o || t);
}
function rn(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function Ep(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const ns = Symbol("_vei");
function Op(e, t, n, l, o = null) {
  const i = e[ns] || (e[ns] = {}), r = i[t];
  if (l && r)
    r.value = l;
  else {
    const [a, s] = Ap(t);
    if (l) {
      const d = i[t] = Ip(
        l,
        o
      );
      rn(e, a, d, s);
    } else r && (Ep(e, a, r, s), i[t] = void 0);
  }
}
const ls = /(?:Once|Passive|Capture)$/;
function Ap(e) {
  let t;
  if (ls.test(e)) {
    t = {};
    let l;
    for (; l = e.match(ls); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : pn(e.slice(2)), t];
}
let Ji = 0;
const Pp = /* @__PURE__ */ Promise.resolve(), $p = () => Ji || (Pp.then(() => Ji = 0), Ji = Date.now());
function Ip(e, t) {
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
  return n.value = e, n.attached = $p(), n;
}
function Tp(e, t) {
  if (be(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (o) => !o._stopped && l && l(o)
    );
  } else
    return t;
}
const os = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Rp = (e, t, n, l, o, i) => {
  const r = o === "svg";
  t === "class" ? Cp(e, l, r) : t === "style" ? Sp(e, n, l) : ci(t) ? Nr(t) || Op(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Fp(e, t, l, r)) ? (ts(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && es(e, t, l, r, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Je(l)) ? ts(e, xt(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), es(e, t, l, r));
};
function Fp(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && os(t) && ke(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return os(t) && Je(n) ? !1 : t in e;
}
const rc = /* @__PURE__ */ new WeakMap(), ac = /* @__PURE__ */ new WeakMap(), Qo = Symbol("_moveCb"), is = Symbol("_enterCb"), qp = (e) => (delete e.props.mode, e), Mp = /* @__PURE__ */ qp({
  name: "TransitionGroup",
  props: /* @__PURE__ */ nt({}, gp, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = it(), l = vf();
    let o, i;
    return Pn(() => {
      if (!o.length)
        return;
      const r = e.moveClass || `${e.name || "v"}-move`;
      if (!Np(
        o[0].el,
        n.vnode.el,
        r
      )) {
        o = [];
        return;
      }
      o.forEach(Vp), o.forEach(Lp);
      const a = o.filter(Bp);
      Sr(n.vnode.el), a.forEach((s) => {
        const d = s.el, u = d.style;
        Jt(d, r), u.transform = u.webkitTransform = u.transitionDuration = "";
        const c = d[Qo] = (v) => {
          v && v.target !== d || (!v || v.propertyName.endsWith("transform")) && (d.removeEventListener("transitionend", c), d[Qo] = null, yn(d, r));
        };
        d.addEventListener("transitionend", c);
      }), o = [];
    }), () => {
      const r = Re(e), a = yp(r);
      let s = r.tag || de;
      if (o = [], i)
        for (let d = 0; d < i.length; d++) {
          const u = i[d];
          u.el && u.el instanceof Element && (o.push(u), eo(
            u,
            gr(
              u,
              a,
              l,
              n
            )
          ), rc.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      i = t.default ? Eu(t.default()) : [];
      for (let d = 0; d < i.length; d++) {
        const u = i[d];
        u.key != null && eo(
          u,
          gr(u, a, l, n)
        );
      }
      return N(s, null, i);
    };
  }
}), Dp = Mp;
function Vp(e) {
  const t = e.el;
  t[Qo] && t[Qo](), t[is] && t[is]();
}
function Lp(e) {
  ac.set(e, e.el.getBoundingClientRect());
}
function Bp(e) {
  const t = rc.get(e), n = ac.get(e), l = t.left - n.left, o = t.top - n.top;
  if (l || o) {
    const i = e.el.style;
    return i.transform = i.webkitTransform = `translate(${l}px,${o}px)`, i.transitionDuration = "0s", e;
  }
}
function Np(e, t, n) {
  const l = e.cloneNode(), o = e[yl];
  o && o.forEach((a) => {
    a.split(/\s+/).forEach((s) => s && l.classList.remove(s));
  }), n.split(/\s+/).forEach((a) => a && l.classList.add(a)), l.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(l);
  const { hasTransform: r } = oc(l);
  return i.removeChild(l), r;
}
const In = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return be(t) ? (n) => To(t, n) : t;
};
function jp(e) {
  e.target.composing = !0;
}
function rs(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const qt = Symbol("_assign"), oo = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, o) {
    e[qt] = In(o);
    const i = l || o.props && o.props.type === "number";
    rn(e, t ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), i && (a = jo(a)), e[qt](a);
    }), n && rn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (rn(e, "compositionstart", jp), rn(e, "compositionend", rs), rn(e, "change", rs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: o, number: i } }, r) {
    if (e[qt] = In(r), e.composing) return;
    const a = (i || e.type === "number") && !/^0\d/.test(e.value) ? jo(e.value) : e.value, s = t ?? "";
    a !== s && (document.activeElement === e && e.type !== "range" && (l && t === n || o && e.value.trim() === s) || (e.value = s));
  }
}, Up = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[qt] = In(n), rn(e, "change", () => {
      const l = e._modelValue, o = bl(e), i = e.checked, r = e[qt];
      if (be(l)) {
        const a = Hr(l, o), s = a !== -1;
        if (i && !s)
          r(l.concat(o));
        else if (!i && s) {
          const d = [...l];
          d.splice(a, 1), r(d);
        }
      } else if (Sl(l)) {
        const a = new Set(l);
        i ? a.add(o) : a.delete(o), r(a);
      } else
        r(sc(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: as,
  beforeUpdate(e, t, n) {
    e[qt] = In(n), as(e, t, n);
  }
};
function as(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let o;
  if (be(t))
    o = Hr(t, l.props.value) > -1;
  else if (Sl(t))
    o = t.has(l.props.value);
  else {
    if (t === n) return;
    o = Jn(t, sc(e, !0));
  }
  e.checked !== o && (e.checked = o);
}
const Hp = {
  created(e, { value: t }, n) {
    e.checked = Jn(t, n.props.value), e[qt] = In(n), rn(e, "change", () => {
      e[qt](bl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[qt] = In(l), t !== n && (e.checked = Jn(t, l.props.value));
  }
}, Jl = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const o = Sl(t);
    rn(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (r) => r.selected).map(
        (r) => n ? jo(bl(r)) : bl(r)
      );
      e[qt](
        e.multiple ? o ? new Set(i) : i : i[0]
      ), e._assigning = !0, je(() => {
        e._assigning = !1;
      });
    }), e[qt] = In(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    ss(e, t);
  },
  beforeUpdate(e, t, n) {
    e[qt] = In(n);
  },
  updated(e, { value: t }) {
    e._assigning || ss(e, t);
  }
};
function ss(e, t) {
  const n = e.multiple, l = be(t);
  if (!(n && !l && !Sl(t))) {
    for (let o = 0, i = e.options.length; o < i; o++) {
      const r = e.options[o], a = bl(r);
      if (n)
        if (l) {
          const s = typeof a;
          s === "string" || s === "number" ? r.selected = t.some((d) => String(d) === String(a)) : r.selected = Hr(t, a) > -1;
        } else
          r.selected = t.has(a);
      else if (Jn(bl(r), t)) {
        e.selectedIndex !== o && (e.selectedIndex = o);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function bl(e) {
  return "_value" in e ? e._value : e.value;
}
function sc(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Kp = {
  created(e, t, n) {
    Co(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Co(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    Co(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    Co(e, t, n, l, "updated");
  }
};
function zp(e, t) {
  switch (e) {
    case "SELECT":
      return Jl;
    case "TEXTAREA":
      return oo;
    default:
      switch (t) {
        case "checkbox":
          return Up;
        case "radio":
          return Hp;
        default:
          return oo;
      }
  }
}
function Co(e, t, n, l, o) {
  const r = zp(
    e.tagName,
    n.props && n.props.type
  )[o];
  r && r(e, t, n, l);
}
const Wp = ["ctrl", "shift", "alt", "meta"], Gp = {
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
  exact: (e, t) => Wp.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ge = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((o, ...i) => {
    for (let r = 0; r < t.length; r++) {
      const a = Gp[t[r]];
      if (a && a(o, t)) return;
    }
    return e(o, ...i);
  }));
}, Jp = {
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
    const i = pn(o.key);
    if (t.some(
      (r) => r === i || Jp[r] === i
    ))
      return e(o);
  }));
}, Yp = /* @__PURE__ */ nt({ patchProp: Rp }, mp);
let us;
function Xp() {
  return us || (us = Nf(Yp));
}
const Zp = ((...e) => {
  const t = Xp().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const o = ev(l);
    if (!o) return;
    const i = t._component;
    !ke(i) && !i.render && !i.template && (i.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const r = n(o, !1, Qp(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), r;
  }, t;
});
function Qp(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ev(e) {
  return Je(e) ? document.querySelector(e) : e;
}
const jn = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, tv = ["width", "height"], nv = ["innerHTML"], lv = ["href"], Le = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = xn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, l) => (w(), O("svg", {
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
      h(t) ? (w(), O("g", {
        key: 0,
        innerHTML: Object.hasOwn(h(t), e.name) ? h(t)[e.name] : null
      }, null, 8, nv)) : (w(), O("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, lv))
    ], 8, tv));
  }
};
function kr(e) {
  return typeof e == "string" ? `'${e}'` : new iv().serialize(e);
}
const ov = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", _o = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[ov.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Yi(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let o = 0; o < n; o++) {
    const i = e.charCodeAt(o), r = t.charCodeAt(o);
    if (i === r) continue;
    const a = i < 128 && _o[i] ? _o[i] : i + 128, s = r < 128 && _o[r] ? _o[r] : r + 128;
    if (a !== s) return a < s ? -1 : 1;
    l === 0 && (l = i > r ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const iv = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Sa(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, o) {
      const i = typeof l, r = typeof o;
      return i === "string" && r === "string" ? Yi(l, o) : i === "number" && r === "number" ? l - o : Yi(this.serialize(l, !0), this.serialize(o, !0));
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
      const i = l.constructor, r = i === Object || i === void 0 ? "" : i.name;
      if (r !== "" && globalThis[r] === i) return this.serializeBuiltInType(r, l);
      if ("toJSON" in l && typeof l.toJSON == "function") {
        const d = l.toJSON();
        return r + (d !== null && typeof d == "object" ? this.$object(d) : `(${this.serialize(d)})`);
      }
      const a = Object.keys(l).sort(Yi);
      let s = `${r}{`;
      for (let d = 0; d < a.length; d++) {
        const u = a[d];
        s += `${u}:${this.serialize(l[u])}`, d < a.length - 1 && (s += ",");
      }
      return s + "}";
    }
    serializeBuiltInType(l, o) {
      const i = this["$" + l];
      if (i) return i.call(this, o);
      if (typeof o.entries == "function") return this.serializeObjectEntries(l, o.entries());
      throw new Error(`Cannot serialize ${l}`);
    }
    serializeObjectEntries(l, o) {
      const i = Array.from(o).sort((a, s) => this.compare(a[0], s[0]));
      let r = `${l}{`;
      for (let a = 0; a < i.length; a++) {
        const [s, d] = i[a];
        r += `${this.serialize(s, !0)}:${this.serialize(d)}`, a < i.length - 1 && (r += ",");
      }
      return r + "}";
    }
    $object(l) {
      let o = Rl(this, t).get(l);
      return o === void 0 && (Rl(this, t).set(l, `#${Rl(this, t).size}`), o = this.serializeObject(l), Rl(this, t).set(l, o)), o;
    }
    $function(l) {
      const o = Function.prototype.toString.call(l);
      return o.slice(-15) === "[native code] }" ? `${l.name || ""}()[native]` : `${l.name}(${l.length})${o.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(l) {
      let o = "[";
      for (let i = 0; i < l.length; i++)
        o += this.serialize(l[i]), i < l.length - 1 && (o += ",");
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
      return `Set${this.$Array(Array.from(l).sort((o, i) => this.compare(o, i)))}`;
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
  return e === t || kr(e) === kr(t);
}
function rv(e, t, n) {
  const l = e.findIndex((a) => Sn(a, t)), o = e.findIndex((a) => Sn(a, n));
  if (l === -1 || o === -1) return [];
  const [i, r] = [l, o].sort((a, s) => a - s);
  return e.slice(i, r + 1);
}
function Xi(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const av = "2.13.1";
function sv(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function uv(e, t) {
  return [(o) => {
    const i = xn(t, o);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (o) => (Si(t, o), o)];
}
function cv(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${sv(t, n)}`);
  return uv(t, l);
}
function at(e, t) {
  return cv(av, e, t);
}
function oa(e) {
  return typeof e == "string" && !e.includes("-");
}
function qn(e, t, n) {
  return !n && t !== "template" && oa(t) ? e || void 0 : e;
}
const dv = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function uc(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && oa(e) && e !== "template" && !dv.includes(e) ? "true" : void 0;
}
function et() {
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
function Gn(e) {
  return e == null;
}
function Cn(e, t) {
  return Gn(e) ? !1 : Array.isArray(e) ? e.some((n) => Sn(n, t)) : Sn(e, t);
}
function Ai(e, t) {
  return kl() ? (co(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Do() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const r = () => t(i);
      return Ai(r), { off: r };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((r) => r(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function fv(e) {
  let t = !1, n;
  const l = Xs(!0);
  return ((...o) => (t || (n = l.run(() => e(...o)), t = !0), n));
}
const kt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const pv = (e) => typeof e < "u", vv = (e) => e != null, hv = Object.prototype.toString, mv = (e) => hv.call(e) === "[object Object]", cs = /* @__PURE__ */ gv();
function gv() {
  var e, t, n;
  return kt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Vo(e) {
  return Array.isArray(e) ? e : [e];
}
function yv(e) {
  return it();
}
// @__NO_SIDE_EFFECTS__
function bv(e) {
  if (!kt) return e;
  let t = 0, n, l;
  const o = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...i) => (t += 1, l || (l = Xs(!0), n = l.run(() => e(...i))), Ai(o), n));
}
function cc(e, t = 1e4) {
  return mu((n, l) => {
    let o = Xe(e), i;
    const r = () => setTimeout(() => {
      o = Xe(e), l();
    }, Xe(t));
    return Ai(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), o;
      },
      set(a) {
        o = a, l(), clearTimeout(i), i = r();
      }
    };
  });
}
function wv(e, t) {
  yv() && Pt(e, t);
}
function Cv(e, t, n) {
  return fe(e, t, {
    ...n,
    immediate: !0
  });
}
const Pi = kt ? window : void 0;
function el(e) {
  var t;
  const n = Xe(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function io(...e) {
  const t = (l, o, i, r) => (l.addEventListener(o, i, r), () => l.removeEventListener(o, i, r)), n = P(() => {
    const l = Vo(Xe(e[0])).filter((o) => o != null);
    return l.every((o) => typeof o != "string") ? l : void 0;
  });
  return Cv(() => {
    var l, o;
    return [
      (l = (o = n.value) === null || o === void 0 ? void 0 : o.map((i) => el(i))) !== null && l !== void 0 ? l : [Pi].filter((i) => i != null),
      Vo(Xe(n.value ? e[1] : e[0])),
      Vo(h(n.value ? e[2] : e[1])),
      Xe(n.value ? e[3] : e[2])
    ];
  }, ([l, o, i, r], a, s) => {
    if (!(l != null && l.length) || !(o != null && o.length) || !(i != null && i.length)) return;
    const d = mv(r) ? { ...r } : r, u = l.flatMap((c) => o.flatMap((v) => i.map((f) => t(c, v, f, d))));
    s(() => {
      u.forEach((c) => c());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function dc() {
  const e = At(!1), t = it();
  return t && Ye(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function _v(e) {
  const t = /* @__PURE__ */ dc();
  return P(() => (t.value, !!e()));
}
function xv(e, t, n = {}) {
  const { window: l = Pi, ...o } = n;
  let i;
  const r = /* @__PURE__ */ _v(() => l && "MutationObserver" in l), a = () => {
    i && (i.disconnect(), i = void 0);
  }, s = fe(P(() => {
    const c = Vo(Xe(e)).map(el).filter(vv);
    return new Set(c);
  }), (c) => {
    a(), r.value && c.size && (i = new MutationObserver(t), c.forEach((v) => i.observe(v, o)));
  }, {
    immediate: !0,
    flush: "post"
  }), d = () => i == null ? void 0 : i.takeRecords(), u = () => {
    s(), a();
  };
  return Ai(u), {
    isSupported: r,
    stop: u,
    takeRecords: d
  };
}
function Sv(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function kv(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: o = Pi, eventName: i = "keydown", passive: r = !1, dedupe: a = !1 } = l, s = Sv(t);
  return io(o, i, (u) => {
    u.repeat && Xe(a) || s(u) && n(u);
  }, r);
}
function Ev(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function cn(e, t, n, l = {}) {
  var o, i;
  const { clone: r = !1, passive: a = !1, eventName: s, deep: d = !1, defaultValue: u, shouldEmit: c } = l, v = it(), f = n || (v == null ? void 0 : v.emit) || (v == null || (o = v.$emit) === null || o === void 0 ? void 0 : o.bind(v)) || (v == null || (i = v.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(v == null ? void 0 : v.proxy));
  let p = s;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const g = (b) => r ? typeof r == "function" ? r(b) : Ev(b) : b, C = () => pv(e[t]) ? g(e[t]) : u, y = (b) => {
    c ? c(b) && f(p, b) : f(p, b);
  };
  if (a) {
    const b = D(C());
    let m = !1;
    return fe(() => e[t], (x) => {
      m || (m = !0, b.value = g(x), je(() => m = !1));
    }), fe(b, (x) => {
      !m && (x !== e[t] || d) && y(x);
    }, { deep: d }), b;
  } else return P({
    get() {
      return C();
    },
    set(b) {
      y(b);
    }
  });
}
function ra(e) {
  return e ? e.flatMap((t) => t.type === de ? ra(t.children) : [t]) : [];
}
const Ov = /* @__PURE__ */ Object.freeze({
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
}), Av = /\{(\w+)\}/g;
function Pv(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Av, (l, o) => o in n ? String(n[o]) : l);
}
const $v = (e, ...t) => Pv(e, Ov[e], t[0]), [Ol, S1] = /* @__PURE__ */ at("ConfigProvider"), ei = /* @__PURE__ */ new WeakMap();
function fc(e, t) {
  let n = ei.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, ei.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function pc(e, t) {
  const n = ei.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (ei.delete(e), e.body.style.pointerEvents = n.original);
}
const ds = Symbol("useBodyScrollLock"), Iv = /* @__PURE__ */ bv(() => {
  const e = D(/* @__PURE__ */ new Map()), t = D();
  let n, l, o = 0;
  const i = P(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), r = Ol({ scrollBody: D(!0) });
  let a = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), pc(document, ds), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: c, value: v, priority: f } of l) u.setProperty(c, v, f);
      l = void 0;
    }
    cs && (a == null || a()), t.value = void 0;
  }, d = (u) => {
    if (document.body.style.overflow = "hidden", u && l === void 0) {
      const { style: c } = document.documentElement;
      l = Tv(c), c.overflow = "hidden";
    }
  };
  return fe(i, (u, c) => {
    var g;
    if (!kt) return;
    if (o++, !u) {
      c && s();
      return;
    }
    const v = o;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, p = fs(document.documentElement) || fs(document.body);
    if (f > 0) {
      const { style: C } = document.body;
      n ?? (n = {
        paddingRight: C.paddingRight,
        marginRight: C.marginRight
      });
      const y = (g = r.scrollBody) == null ? void 0 : g.value;
      if (y) {
        const b = typeof y == "object" ? y : {}, { padding: m = b.margin !== !0, margin: x = !1 } = b, R = getComputedStyle(document.body), I = (E, ne) => E === !0 ? `${(Number.parseFloat(ne) || 0) + f}px` : typeof E == "number" ? `${E}px` : String(E), T = m === !1 ? void 0 : I(m, R.paddingRight), j = x === !1 ? void 0 : I(x, R.marginRight);
        T !== void 0 && (C.paddingRight = T), j !== void 0 && (C.marginRight = j);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), d(p);
    }
    if (cs) {
      let C;
      const y = io(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (m) => {
        const x = m.touches[0];
        C = m.type === "touchstart" && m.touches.length === 1 ? {
          identifier: x.identifier,
          x: x.clientX,
          y: x.clientY
        } : void 0;
      }, { passive: !0 }), b = io(document, "touchmove", (m) => {
        const x = m.touches[0];
        C && m.touches.length === 1 && x.identifier === C.identifier && Math.hypot(x.clientX - C.x, x.clientY - C.y) <= 0.01 || (C = void 0, Fv(m));
      }, { passive: !1 });
      a = () => {
        y(), b();
      };
    }
    je(() => {
      !i.value || v !== o || (fc(document, ds), d(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function aa(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Iv();
  n.value.set(t, e ?? !1);
  const l = P({
    get: () => n.value.get(t) ?? !1,
    set: (o) => n.value.set(t, o)
  });
  return wv(() => {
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
const Rv = /\bsize\b/;
function fs(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || Rv.test(n ?? "") || !!l && l !== "visible";
}
function vc(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : vc(n);
  }
}
function Fv(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && vc(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const qv = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Mv = /android/i;
function Dv() {
  return typeof navigator < "u" && Mv.test(navigator.userAgent);
}
function hc(e) {
  const t = D(!1), n = D(!0), l = D(!1), o = P(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function r(s) {
    s.data && (qv.test(s.data) ? (n.value = !0, l.value = !0) : Dv() && !l.value && (n.value = !1));
  }
  function a(s) {
    je(() => {
      t.value = !1, e == null || e(s);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: o,
    handleCompositionStart: i,
    handleCompositionUpdate: r,
    handleCompositionEnd: a
  };
}
function sa(e) {
  const t = Ol({ dir: D("ltr") });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function $i(e) {
  const t = it(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((o) => {
    l[jl(xt(o))] = (...i) => e(o, ...i);
  }), l;
}
const ps = /^[\x20-\x7E]*$/, Er = new RegExp("\\p{M}", "gu"), Vv = /[\p{P}\s]/u, Lv = new RegExp("\\p{Decimal_Number}{2}", "u");
function vs(e, t) {
  if (t != null && t.ignorePunctuation && Vv.test(e) || t != null && t.numeric && Lv.test(e)) return !0;
  if (ps.test(e)) return !1;
  const n = e.normalize("NFD").replace(Er, "");
  return n.length !== e.length || !ps.test(n);
}
function Bv(e) {
  const t = P(() => h(e)), n = P(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), l = P(() => {
    var a;
    const i = n.value.compare;
    if (((a = t.value) == null ? void 0 : a.usage) !== "sort") return i;
    const r = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (s, d) => {
      const u = i(s, d);
      return u === 0 ? 0 : r(s, d) || u;
    };
  });
  function o(i, r, a) {
    if (r.length === 0) return !0;
    i = i.normalize("NFC"), r = r.normalize("NFC");
    const s = n.value.compare;
    if (i[a](r)) return !0;
    if (!i.length) return !1;
    const d = Math.min(i.length, r.length), u = i.length - d, c = a === "endsWith" ? u : 0, v = a === "startsWith" ? 0 : u;
    for (let b = c; b <= v; b++) if (s(i.slice(b, b + d), r) === 0) return !0;
    const f = t.value;
    if (!vs(i, f) && !vs(r, f)) return !1;
    const p = [0];
    for (const b of i) p.push(p.at(-1) + b.length);
    const g = l.value, C = a === "startsWith" ? 1 : p.length - 1, y = a !== "startsWith" && i.search(Er) < 0 && r.search(Er) < 0;
    for (let b = 0; b < C; b++) {
      const m = p[b], x = i.slice(m, p[b + 1]);
      if (y && b + 1 < C && s(x, "") === 0) {
        if (a === "includes" && s(x, r) === 0) return !0;
        continue;
      }
      const R = g(i.slice(m), r);
      if (R === 0) return !0;
      if (a === "endsWith" || b + 2 === p.length) continue;
      const I = g(x, r);
      if (I === 0) return !0;
      if (I > 0 || R < 0) continue;
      let T = b + 2, j = p.length - 2;
      for (; T <= j; ) {
        const E = Math.floor((T + j) / 2), ne = g(i.slice(m, p[E]), r);
        if (ne === 0) return !0;
        ne < 0 ? T = E + 1 : j = E - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (i, r) => o(i, r, "startsWith"),
    endsWith: (i, r) => o(i, r, "endsWith"),
    contains: (i, r) => o(i, r, "includes")
  };
}
let Zi = 0;
function Nv(e = !0) {
  Kt((t) => {
    if (!kt || !Xe(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? ti()), document.body.insertAdjacentElement("beforeend", n[1] ?? ti()), Zi++, t(() => {
      Zi === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Zi--;
    });
  });
}
function ti(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function ua(e) {
  return P(() => {
    var t;
    return Xe(e) ? !!((t = el(e)) != null && t.closest("form")) : !0;
  });
}
function mc(e, t) {
  if (!t.default) return null;
  const n = ra(t.default()), l = n.findIndex((s) => s.type !== zt);
  if (l === -1) return n;
  const o = n[l], i = o.props ? Oe(e, o.props) : e;
  i !== e && delete i.ref;
  const r = $n({
    ...o,
    props: {}
  }, i);
  r.props.disabled === !1 && oa(r.type) && (r.props.disabled = void 0);
  const a = uc(r.type, r.props);
  return a && (r.props["aria-disabled"] = a), n.length === 1 ? r : (n[l] = r, n);
}
const hs = /* @__PURE__ */ we({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = it();
    return () => mc(e, t);
  }
}), jv = [
  "area",
  "img",
  "input"
];
function Or(e) {
  return !!e && typeof e == "object" && (!!e.template || Or(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Or));
}
function Uv(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Or(t);
}
const Hv = /^[a-z][\w.-]*$/i, Kv = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, zv = /[_.]/;
function Wv(e) {
  return !Hv.test(e) || Kv.test(e) ? !1 : e.includes("-") || !zv.test(e);
}
function Gv(e) {
  return typeof e == "string" ? !Wv(e) : Uv(e);
}
const $e = /* @__PURE__ */ we({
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
    const { attrs: t, slots: n } = it(), l = Re(e);
    return () => {
      const o = l.as;
      if (l.asChild || o === "template") return mc(t, n);
      if (typeof o == "string" && jv.includes(o)) return _t(o, t);
      const r = Gv(o) ? "div" : o, a = uc(r, t);
      return _t(r, a ? {
        ...t,
        "aria-disabled": a
      } : t, { default: n.default });
    };
  }
});
function gc(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return el(e);
}
function Tn() {
  const e = D(), t = P(() => gc(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Fe() {
  const e = it(), t = D(), n = P(() => r());
  function l() {
    var p;
    i((p = t.value) == null ? void 0 : p.$), n.value !== r() && Xd(t);
  }
  Pn(l);
  let o;
  function i(p) {
    var g;
    for (; p; p = (g = p.subTree) == null ? void 0 : g.component)
      p.type === $e && !p.props.asChild && p.props.as !== "template" || (o ?? (o = /* @__PURE__ */ new WeakSet()), o.has(p) || (o.add(p), Pn(l, p)));
  }
  function r() {
    return gc(t.value);
  }
  if (!kt) return {
    forwardRef: (p) => {
      t.value = p;
    },
    currentRef: t,
    currentElement: n
  };
  const a = Object.assign({}, e.exposed), s = {};
  for (const p in e.props) Object.defineProperty(s, p, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[p]
  });
  if (Object.keys(a).length > 0) for (const p in a) Object.defineProperty(s, p, {
    enumerable: !0,
    configurable: !0,
    get: () => a[p]
  });
  Object.defineProperty(s, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const p = t.value;
      return p ? p instanceof Element ? p : p.$el : e.vnode.el;
    }
  }), e.exposed = s;
  let d, u, c = [];
  function v(p) {
    let g = 0;
    for (const C in p) if (c[g++] !== C) return !1;
    return g === c.length;
  }
  function f(p) {
    if (p && p === d && p.$.exposed === u && p.$.vnode.el && v(u)) {
      t.value = p;
      return;
    }
    const g = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = g ? null : p, d = void 0, u = void 0, c = [], g) {
      e.exposed = s, n.value;
      return;
    }
    if (i(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const C = p.$.exposed;
      let y = s;
      for (const b in C) {
        c.push(b), y === s && (y = Object.defineProperties({}, Object.getOwnPropertyDescriptors(s)));
        const m = Object.getOwnPropertyDescriptor(s, b);
        Object.defineProperty(y, b, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var I, T;
            const x = t.value, R = x instanceof Element || (I = x == null ? void 0 : x.$) == null ? void 0 : I.exposed;
            return R && b in R ? R[b] : (T = m == null ? void 0 : m.get) == null ? void 0 : T.call(m);
          }
        });
      }
      e.exposed = y, d = p, u = C;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function yc(e) {
  const t = it(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((r, a) => {
    const s = (t == null ? void 0 : t.type.props[a]).default;
    return s !== void 0 && (r[a] = s), r;
  }, {}), l = [];
  let o;
  if (t) {
    const r = o = At(0);
    Ci(() => {
      let a = 0;
      for (const s in t.vnode.props) if (l[a++] !== s) {
        r.value++;
        return;
      }
      a !== l.length && r.value++;
    });
  }
  const i = nf(e);
  return P(() => {
    o == null || o.value;
    const r = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(a).forEach((s) => {
      l.push(s), r[xt(s)] = a[s];
    }), Object.keys({
      ...n,
      ...r
    }).reduce((s, d) => (i.value[d] !== void 0 && (s[d] = i.value[d]), s), {});
  });
}
function Jv(e, t) {
  const n = yc(e), l = t ? $i(t) : {};
  return P(() => ({
    ...n.value,
    ...l
  }));
}
function bc() {
  var t, n;
  const e = (n = (t = it()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const Qi = Symbol.for("reka-ui:agent"), an = globalThis[Qi] || (globalThis[Qi] = {});
function Al(e, t, n, l, o) {
  var i;
  (i = an.root) == null || i.call(an, e, t, n, l, o);
}
function wc(e, t, n, l) {
  var o;
  (o = an.item) == null || o.call(an, e, t, n, l);
}
var Yv = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, il = /* @__PURE__ */ new WeakMap(), xo = /* @__PURE__ */ new WeakMap(), So = {}, er = 0, Cc = function(e) {
  return e && (e.host || Cc(e.parentNode));
}, Xv = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = Cc(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, Zv = function(e, t, n, l) {
  var o = Xv(t, Array.isArray(e) ? e : [e]);
  So[n] || (So[n] = /* @__PURE__ */ new WeakMap());
  var i = So[n], r = [], a = /* @__PURE__ */ new Set(), s = new Set(o), d = function(c) {
    !c || a.has(c) || (a.add(c), d(c.parentNode));
  };
  o.forEach(d);
  var u = function(c) {
    !c || s.has(c) || Array.prototype.forEach.call(c.children, function(v) {
      if (a.has(v))
        u(v);
      else
        try {
          var f = v.getAttribute(l), p = f !== null && f !== "false", g = (il.get(v) || 0) + 1, C = (i.get(v) || 0) + 1;
          il.set(v, g), i.set(v, C), r.push(v), g === 1 && p && xo.set(v, !0), C === 1 && v.setAttribute(n, "true"), p || v.setAttribute(l, "true");
        } catch (y) {
          console.error("aria-hidden: cannot operate on ", v, y);
        }
    });
  };
  return u(t), a.clear(), er++, function() {
    r.forEach(function(c) {
      var v = il.get(c) - 1, f = i.get(c) - 1;
      il.set(c, v), i.set(c, f), v || (xo.has(c) || c.removeAttribute(l), xo.delete(c)), f || c.removeAttribute(n);
    }), er--, er || (il = /* @__PURE__ */ new WeakMap(), il = /* @__PURE__ */ new WeakMap(), xo = /* @__PURE__ */ new WeakMap(), So = {});
  };
}, Qv = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var l = Array.from(Array.isArray(e) ? e : [e]), o = Yv(e);
  return o ? (l.push.apply(l, Array.from(o.querySelectorAll("[aria-live], script"))), Zv(l, o, n, "aria-hidden")) : function() {
    return null;
  };
};
function eh(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  fe(() => el(e), async (l, o, i) => {
    var s;
    if (n(), !l) return;
    let r = !1;
    if (i(() => {
      r = !0;
    }), await je(), await je(), r) return;
    let a = !1;
    try {
      a = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    a || ((s = an.hiding) == null || s.call(an), t = Qv(l));
  }, { flush: "sync" }), Pt(n);
}
function dn(e, t = "reka") {
  const n = Ol({ useId: void 0 }), l = n.useId ? n.useId() : bi();
  return t ? `${t}-${l}` : l;
}
function th() {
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
const Ar = /* @__PURE__ */ new WeakMap();
function nh(e, t, n) {
  let l = Ar.get(e);
  l || Ar.set(e, l = {});
  let o = l[t];
  if (o) return o;
  if (o = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: At()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let r = i == null ? void 0 : i.value;
    const a = i != null && i.get ? () => i.get.call(e) : () => r, { types: s, id: d } = o;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = it(), c = a();
        return u && s.has(u.type) ? c : d.value || c;
      },
      set: i != null && i.set ? (u) => {
        i.set.call(e, u);
      } : (u) => {
        r = u;
      }
    });
  }
  return o;
}
function ms(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function _c(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function gs(e) {
  return e.provides;
}
function lh(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = gs(n);
    if (!(n.parent && l === gs(n.parent)) && Object.getOwnPropertySymbols(l).some((o) => l[o] === t))
      return n;
  }
}
function Bl(e, t) {
  if (e) {
    if (e.component)
      t(e.component), Bl(e.component.subTree, t);
    else if (e.suspense)
      Bl(e.suspense.activeBranch, t), Bl(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) Bl(n, t);
  }
}
function oh(e, t) {
  var l;
  const n = lh(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), Bl(n.subTree, (o) => {
    var i;
    o !== e && !o.isUnmounted && o.update && ((i = o.proxy) == null || i.$forceUpdate());
  }));
}
function xc(e) {
  var l, o;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((o = e.subTree.props) == null ? void 0 : o.id) ? n : void 0;
}
function ys(e, t, n, l, o, i) {
  var c;
  const r = !((c = Ar.get(t)) != null && c[n]), a = nh(t, n, l);
  a.types.add(e.type);
  const s = () => {
    const v = o && xc(e) || _c(e);
    v ? a.claims.set(e, v) : a.claims.delete(e), ms(a);
  };
  s(), r && l && oh(e, t);
  let d, u;
  if (o) {
    const v = () => {
      var p;
      s();
      const f = (p = e.subTree) == null ? void 0 : p.el;
      f === u || typeof MutationObserver > "u" || (u = f ?? void 0, d ?? (d = new MutationObserver(s)), d.disconnect(), f instanceof Element && d.observe(f, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    i ? Ye(v, e) : v(), Pn(v, e);
  } else Ci(s, e);
  Pt(() => {
    d == null || d.disconnect(), a.claims.delete(e), ms(a);
  }, e);
}
function Sc(e, t, n = !0) {
  const l = it();
  if (!l) return;
  const o = !!l.props.asChild;
  _c(l) ? ys(l, e, t, n, o, !0) : o && Ye(() => {
    xc(l) && ys(l, e, t, n, !0, !1);
  });
}
function ih(e) {
  const t = D(), n = P(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), l = P(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let o;
  return Ye(() => {
    const i = el(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, o = new ResizeObserver((r) => {
      if (!Array.isArray(r) || !r.length) return;
      const a = r[0];
      let s, d;
      if ("borderBoxSize" in a) {
        const u = a.borderBoxSize, c = Array.isArray(u) ? u[0] : u;
        s = c.inlineSize, d = c.blockSize;
      } else
        s = i.offsetWidth, d = i.offsetHeight;
      t.value = {
        width: s,
        height: d
      };
    }), o.observe(i, { box: "border-box" })) : t.value = void 0;
  }), $t(() => {
    o == null || o.disconnect(), o = void 0;
  }), {
    width: n,
    height: l
  };
}
function rh(e, t) {
  const n = D(e);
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
function tl() {
  var e;
  return ((e = Ol(null)) == null ? void 0 : e.translate) ?? $v;
}
const bs = /* @__PURE__ */ new WeakMap();
function kc(e) {
  let t = bs.get(e);
  return t || (t = D(0), bs.set(e, t)), t;
}
function Ec(e, t) {
  for (const n of t) {
    const l = D(e[n]);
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
function ah(e, t, n) {
  const l = xi();
  let o = l.id;
  typeof o == "string" && o ? e.triggerId = o : e.triggerId, Ci(() => {
    l.id !== o && (o = l.id, typeof o == "string" && o && (e.triggerId = o));
  });
  const i = () => {
    var a;
    const r = (a = t.value) == null ? void 0 : a.id;
    r && r !== e.triggerId && (e.triggerId = r);
  };
  Ye(i), Pn(i);
}
function Oc(e, t) {
  ah({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), sh(e, t);
}
function sh(e, t) {
  fe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Ac(e, t) {
  const n = kc(e), l = it();
  let o = !1;
  const i = (v) => {
    v !== o && (o = v, n.value += v ? 1 : -1);
  };
  let r = !1;
  const a = () => {
    const v = t.value;
    return !!v && (r ? v.isConnected : !!v.parentNode);
  };
  let s, d;
  const u = () => {
    var f;
    if (s ?? (s = new MutationObserver(() => {
      var p;
      a() ? !r && t.value.parentNode !== d && u() : (i(!1), r ? s.disconnect() : (p = l.proxy) == null || p.$forceUpdate());
    })), s.disconnect(), r) {
      o && s.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    d = (f = t.value) == null ? void 0 : f.parentNode;
    const v = l.vnode.el;
    for (const p of d ? [d] : [v, v == null ? void 0 : v.parentNode]) p && s.observe(p, { childList: !0 });
  }, c = () => {
    i(a()), u();
  };
  $u(() => {
    for (let v = l.parent; v && !r; v = v.parent) r = !!v.isDeactivated;
    i(!r);
  }), Ye(c), fe(t, c, { flush: "post" }), Yr(() => {
    r = !1, c();
  }), Xr(() => {
    r = !0, c();
  }), Pt(() => {
    s == null || s.disconnect(), i(!1);
  });
}
function Pc(e, t = e) {
  const n = kc(t);
  return P(() => n.value > 0 && e.contentId || void 0);
}
function uh(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function ch(e) {
  const t = cc("", 1e3), n = (i, r, a) => (t.value = t.value + i, fh(r, t.value, a, uh));
  return {
    search: t,
    handleTypeaheadSearch: (i, r) => {
      const a = n(i, r, r.find((s) => s.ref === et()));
      return a && a.ref.focus(), a == null ? void 0 : a.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function dh(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function fh(e, t, n, l = String) {
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, r = n ? e.indexOf(n) : -1;
  let a = dh(e, Math.max(r, 0));
  i.length === 1 && (a = a.filter((u) => u !== n));
  const d = a.find((u) => l(u).toLowerCase().startsWith(i.toLowerCase()));
  return d !== n ? d : void 0;
}
function ph(e, t) {
  var b;
  const n = D(), l = D("none"), o = D(e), i = e.value ? "mounted" : "unmounted";
  let r;
  const a = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? Pi, { state: s, dispatch: d } = rh(i, {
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
    var x;
    if (kt) {
      const R = new CustomEvent(m, {
        bubbles: !1,
        cancelable: !1
      });
      (x = t.value) == null || x.dispatchEvent(R);
    }
  };
  let c = !1;
  const v = () => {
    u("enter"), Dl(t.value) === "none" && u("after-enter");
  };
  fe(e, async (m, x) => {
    var I;
    const R = x !== m;
    if (await je(), R) {
      c = !1;
      const T = l.value, j = Dl(t.value);
      m ? (d("MOUNT"), t.value ? v() : c = !0) : j === "none" || j === "undefined" || ((I = n.value) == null ? void 0 : I.display) === "none" ? (d("UNMOUNT"), u("leave"), u("after-leave")) : x && T !== j ? (d("ANIMATION_OUT"), u("leave")) : (d("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (m) => {
    if (m.target !== t.value) return;
    const x = Dl(t.value), R = x.includes(CSS.escape(m.animationName)), I = s.value === "mounted" ? "enter" : "leave";
    if (R && (u(`after-${I}`), d("ANIMATION_END"), !o.value)) {
      const T = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", r = a == null ? void 0 : a.setTimeout(() => {
        var j;
        ((j = t.value) == null ? void 0 : j.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = T);
      });
    }
    x === "none" && d("ANIMATION_END");
  }, p = (m) => {
    m.target === t.value && (l.value = Dl(t.value));
  }, g = fe(t, (m, x, R) => {
    m ? (n.value = getComputedStyle(m), m.addEventListener("animationstart", p), m.addEventListener("animationcancel", f), m.addEventListener("animationend", f), R(() => {
      n.value = void 0, r !== void 0 && (a == null || a.clearTimeout(r)), m.removeEventListener("animationstart", p), m.removeEventListener("animationcancel", f), m.removeEventListener("animationend", f);
    }), c && (c = !1, v())) : d("ANIMATION_END");
  }, { immediate: !0 }), C = fe(s, (m) => {
    l.value = m === "mounted" ? Dl(t.value) : "none";
  });
  return $t(() => {
    g(), C(), r !== void 0 && (a == null || a.clearTimeout(r));
  }), { isPresent: P(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function Dl(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var ho = /* @__PURE__ */ we({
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
    const { present: l, forceMount: o } = Rn(e), i = D(), { isPresent: r } = ph(l, i);
    n({ present: r });
    let a = t.default({ present: r.value });
    a = ra(a || []);
    const s = it();
    if (a && (a == null ? void 0 : a.length) > 1) {
      const u = (d = s == null ? void 0 : s.parent) != null && d.type.name ? `<${s.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${u}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((c) => `  - ${c}`).join(`
`)
      ].join(`
`));
    }
    return () => o.value || l.value || r.value ? _t(t.default({ present: r.value })[0], { ref: (u) => {
      const c = el(u);
      return c ? (typeof (c == null ? void 0 : c.hasAttribute) > "u" || (c != null && c.hasAttribute("data-reka-popper-content-wrapper") ? i.value = c.firstElementChild : i.value = c), c) : (i.value = void 0, c);
    } }) : null;
  }
});
function $c(e) {
  const t = Object.keys(e), n = kl(), l = At(0);
  let o = !1;
  function i() {
    if (o = !0, !kt || n && !n.active) return;
    const r = () => fe(t.map((a) => e[a]), () => {
      l.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(r) : r();
  }
  return () => {
    const r = {};
    if (o) {
      for (const a of t) r[a] = e[a]();
      return r;
    }
    l.value;
    for (const a of t) {
      let s = !1, d;
      Object.defineProperty(r, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, d = e[a](), o || i()), d;
        }
      });
    }
    return r;
  };
}
const [hn, vh] = /* @__PURE__ */ at("DialogRoot");
var hh = /* @__PURE__ */ we({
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
    }), i = D(), r = D(), a = D(!1), { modal: s, unmountOnHide: d } = Rn(n), u = hn(null), c = D(0);
    let v;
    if (u) {
      const p = Symbol("nestedDialog");
      fe([o, c], ([g, C]) => u.onNestedOpenChange(p, C + (g ? 1 : 0)), { immediate: !0 }), Pt(() => u.onNestedOpenChange(p, 0));
    }
    const f = vh(Ec({
      open: o,
      modal: s,
      unmountOnHide: d,
      openModal: () => {
        o.value = !0;
      },
      onOpenChange: (p) => {
        o.value = p;
      },
      onOpenToggle: () => {
        o.value = !o.value;
      },
      contentId: "",
      titleId: "",
      descriptionId: "",
      triggerElement: i,
      contentElement: r,
      overlayPresent: a,
      nestedOpenDialogCount: c,
      onNestedOpenChange: (p, g) => {
        v ?? (v = /* @__PURE__ */ new Map()), g > 0 ? v.set(p, g) : v.delete(p);
        let C = 0;
        for (const y of v.values()) C += y;
        c.value = C;
      }
    }, ["contentId"]));
    return Al("dialog", f, n), (p, g) => re(p.$slots, "default", {
      open: h(o),
      close: () => o.value = !1
    });
  }
}), mh = hh, gh = /* @__PURE__ */ we({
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
    Fe();
    const n = hn();
    return (l, o) => (w(), W(h($e), Oe(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: o[0] || (o[0] = (i) => h(n).onOpenChange(!1))
    }), {
      default: $(() => [re(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), yh = gh;
const bh = "kept", rl = (e) => e.arg === bh, Ic = (e) => ({
  ...e,
  transition: null
}), ws = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : Ic(e);
}, Tc = {
  name: "show",
  beforeMount(e, t, n, l) {
    rl(t) && Rt.beforeMount(e, t, ws(n), l);
  },
  mounted(e, t, n, l) {
    rl(t) && Rt.mounted(e, t, ws(n), l);
  },
  updated(e, t, n, l) {
    var i;
    const o = ((i = l.dirs) == null ? void 0 : i.some((r) => r.dir === Tc && rl(r))) ?? !1;
    rl(t) ? o ? Rt.updated(e, t, n, l) : Rt.beforeMount(e, t, Ic(n), null) : o && Rt.updated(e, {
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
}, tr = "focusScope.autoFocusOnMount", nr = "focusScope.autoFocusOnUnmount", Cs = {
  bubbles: !1,
  cancelable: !0
}, Pr = /* @__PURE__ */ new WeakMap();
function wl(e) {
  var o;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Pr.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (o = l == null ? void 0 : l.shadowRoot) != null && o.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let i = l; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let r = Pr.get(i); r; r = r.parent) if (r === n) return !1;
  }
  return !0;
}
function Lo(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function wh(e, { select: t = !1 } = {}) {
  const n = et();
  for (const l of e)
    if (gt(l, { select: t }), et() !== n) return !0;
}
function _s(e, t = $r(e)) {
  const n = Tr(t, e), l = Tr([...t].reverse(), e);
  return [n, l];
}
function $r(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const o = l.tagName === "INPUT" && l.type === "hidden";
    return Ch(l) || l.hidden || o ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return _h(t, e).sort((l, o) => l.tabIndex === o.tabIndex ? 0 : l.tabIndex === 0 ? 1 : o.tabIndex === 0 ? -1 : l.tabIndex - o.tabIndex);
}
function Ch(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Cl(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Ir(e, t) {
  return Cl(e) && Cl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function _h(e, t) {
  const n = e.filter((o) => Cl(o) && o.checked && o.name !== "" && !ca(o, { upTo: t }));
  if (!n.length) return e;
  const l = et();
  return e.filter((o) => !Cl(o) || o === l || n.includes(o) || !n.some((i) => Ir(i, o)));
}
function xh(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((o) => Ir(o, t)));
  const l = Cl(t) ? [t] : [];
  return e.filter((o, i) => !Cl(o) || o.name === "" ? i > n : ca(o, {}) || !o.checked && l.some((r) => Ir(r, o)) ? !1 : (l.push(o), i > n));
}
function Tr(e, t) {
  for (const n of e) if (!ca(n, { upTo: t })) return n;
}
function ca(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Sh(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function gt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = et();
    e.focus({ preventScroll: !0 }), e !== n && Sh(e) && t && e.select();
  }
}
const Lt = /* @__PURE__ */ El({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), kh = "dismissableLayer.pointerDownOutside", Eh = "dismissableLayer.focusOutside";
function Oh(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Rc(e, t) {
  if (!Oh(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Lt.layersRoot].some((r) => r.contains(t) && !r.contains(e)))
    return !1;
  const o = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || o.indexOf(l) < o.indexOf(n)));
}
function Ah(e, t, n = !0, l = () => !0) {
  const o = D(!1), i = D(() => {
  }), r = /* @__PURE__ */ new WeakMap();
  let a = !1, s = [], d = () => {
  };
  function u() {
    a = !1, d();
    const v = s;
    s = [], v.forEach((f) => f());
  }
  function c(v) {
    a ? s.push(v) : v();
  }
  return Kt((v) => {
    var b;
    if (!kt || !Xe(n)) return;
    const f = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, p = () => u(), g = (m) => {
      a && u(), r.set(m, l());
    }, C = async (m) => {
      const x = m.target;
      if (!(!(t != null && t.value) || !x)) {
        if (!(r.get(m) ?? l())) {
          f.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (Rc(t.value, x)) {
          f.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (m.target && !o.value) {
          let T = function() {
            ia(kh, e, I);
          };
          var R = T;
          const I = { originalEvent: m };
          if (m.pointerType === "touch") {
            f.removeEventListener("click", i.value), i.value = () => {
              T(), u();
            }, f.addEventListener("click", i.value, { once: !0 }), a = !0, d();
            let j;
            const E = () => {
              window.clearTimeout(j), j = window.setTimeout(u);
            };
            f.addEventListener("click", E, !0), d = () => {
              window.clearTimeout(j), f.removeEventListener("click", E, !0), d = () => {
              };
            };
          } else T();
        } else f.removeEventListener("click", i.value);
        o.value = !1;
      }
    }, y = window.setTimeout(() => {
      f.addEventListener("pointerdown", g, !0), f.addEventListener("pointerdown", C), f.addEventListener("pointercancel", p, !0);
    }, 0);
    v(() => {
      window.clearTimeout(y), f.removeEventListener("pointerdown", g, !0), f.removeEventListener("pointerdown", C), f.removeEventListener("pointercancel", p, !0), f.removeEventListener("click", i.value), a = !1, s = [], d();
    });
  }), {
    onPointerDownCapture: () => {
      Xe(n) && (o.value = !0);
    },
    runAfterTouchPress: c
  };
}
function Ph(e, t, n = !0) {
  const l = D(!1);
  return Kt((o) => {
    var a;
    if (!kt || !Xe(n)) return;
    const i = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, r = async (s) => {
      if (!(t != null && t.value)) return;
      await je(), await je();
      const d = s.target;
      !t.value || !d || Rc(t.value, d) || s.target && !l.value && ia(Eh, e, { originalEvent: s });
    };
    i.addEventListener("focusin", r), o(() => i.removeEventListener("focusin", r));
  }), {
    onFocusCapture: () => {
      Xe(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      Xe(n) && (l.value = !1);
    }
  };
}
var $h = /* @__PURE__ */ we({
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
    const n = e, l = t, o = P(() => n.present && !n.exiting), { forwardRef: i, currentElement: r } = Fe(), a = P(() => {
      var f;
      return ((f = r.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), s = P(() => [...Lt.layersRoot].filter((f) => f.ownerDocument === a.value)), d = P(() => [...Lt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === a.value)), u = P(() => {
      let f = -1;
      return s.value.forEach((p, g) => {
        d.value.includes(p) && (f = g);
      }), !!r.value && s.value.indexOf(r.value) >= f;
    }), c = Ah(async (f) => {
      const p = [...Lt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || p || (l("pointerDownOutside", f), l("interactOutside", f), await je(), f.defaultPrevented || l("dismiss"));
    }, r, () => o.value, () => u.value), v = Ph((f) => c.runAfterTouchPress(() => {
      const p = [...Lt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || p || (l("focusOutside", f), l("interactOutside", f), f.defaultPrevented || l("dismiss"));
    }), r);
    return io(r, "focus", v.onFocusCapture, { capture: !0 }), io(r, "blur", v.onBlurCapture, { capture: !0 }), kv("Escape", (f) => {
      !o.value || !r.value || s.value.at(-1) !== r.value || (l("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), l("dismiss")));
    }, { target: () => {
      var f;
      return ((f = a.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), fe([
      r,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, p, g], C, y) => {
      if (!(!f || !g) && p) {
        const b = f.ownerDocument;
        fc(b, f), Lt.layersWithOutsidePointerEventsDisabled.add(f), y(() => {
          Lt.layersWithOutsidePointerEventsDisabled.delete(f), pc(b, f);
        });
      }
    }, { immediate: !0 }), fe([r, o], ([f, p], g, C) => {
      !f || !p || (Lt.layersRoot.add(f), C(() => {
        Lt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Kt((f) => {
      f(() => {
        r.value && (Lt.layersRoot.delete(r.value), Lt.layersWithOutsidePointerEventsDisabled.delete(r.value));
      });
    }), (f, p) => (w(), W(h($e), {
      ref: h(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Qt({ pointerEvents: d.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: h(c).onPointerDownCapture
    }, {
      default: $(() => [re(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Fc = $h;
const Ih = /* @__PURE__ */ fv(() => D([]));
function Th() {
  const e = Ih();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = xs(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = xs(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function xs(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const Ss = Symbol("FocusScopeNode");
var Rh = /* @__PURE__ */ we({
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
    const n = e, l = t, { currentRef: o, currentElement: i } = Fe(), r = D(null), a = Th(), s = { parent: xn(Ss, void 0) };
    Si(Ss, s), fe(i, (p) => {
      p && Pr.set(p, s);
    }, { immediate: !0 });
    let d;
    const u = /* @__PURE__ */ El({
      paused: !1,
      pause() {
        this.paused = !0, d == null || d();
      },
      resume() {
        this.paused = !1, d == null || d(), c();
      }
    });
    function c() {
      const p = i.value, g = r.value;
      if (!n.trapped || u.paused || !p || g === null) return;
      const C = et();
      if (C && Lo(p, C)) {
        r.value = C;
        return;
      }
      p.contains(g) || gt(p);
    }
    Kt((p) => {
      var q, L;
      if (!kt) return;
      const g = i.value;
      if (!n.trapped) return;
      const C = (g == null ? void 0 : g.ownerDocument) ?? document, y = g ? g.getRootNode() : C;
      let b = [], m;
      function x() {
        b.forEach((A) => A.remove()), b = [];
      }
      function R() {
        const A = et();
        u.paused || !g || b.length || (A == null ? void 0 : A.tagName) !== "IFRAME" || !Lo(g, A) || (r.value ?? (r.value = A), b = [ti("data-reka-focus-scope-guard"), ti("data-reka-focus-scope-guard")], g.before(b[0]), g.after(b[1]));
      }
      d = () => u.paused ? x() : R();
      function I() {
        clearTimeout(m), m = setTimeout(R, 0);
      }
      function T(A) {
        const ce = A.target, pe = b.indexOf(ce);
        if (x(), !(u.paused || !g))
          if (pe !== -1 && n.loop) {
            const [H, M] = _s(g);
            r.value = (pe === 0 ? M : H) ?? r.value, gt(r.value, { select: !0 });
          } else g.contains(ce) ? r.value = ce : gt(r.value, { select: !0 });
      }
      function j(A) {
        if (u.paused || !g) return;
        const ce = A.relatedTarget;
        ce !== null && (g.contains(ce) || gt(r.value, { select: !0 }));
      }
      function E(A) {
        A.some((ce) => ce.removedNodes.length > 0) && c();
      }
      function ne(A) {
        if (u.paused || !g) return;
        const ce = A.composedPath()[0];
        Lo(g, ce) || gt(r.value, { select: !0 });
      }
      y.addEventListener("focusin", T), y.addEventListener("focusout", j), y !== C && C.addEventListener("focusin", ne), (q = C.defaultView) == null || q.addEventListener("blur", I), ((L = et()) == null ? void 0 : L.tagName) === "IFRAME" && I();
      const ue = new MutationObserver(E);
      g && ue.observe(g, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var A;
        y.removeEventListener("focusin", T), y.removeEventListener("focusout", j), y !== C && C.removeEventListener("focusin", ne), (A = C.defaultView) == null || A.removeEventListener("blur", I), clearTimeout(m), d = void 0, x(), ue.disconnect();
      });
    });
    function v(p, g) {
      const C = new CustomEvent(tr, Cs), y = (b) => l("mountAutoFocus", b);
      p.addEventListener(tr, y), p.dispatchEvent(C), p.removeEventListener(tr, y), C.defaultPrevented || (wh($r(p), { select: !0 }), et() === g && gt(p));
    }
    Kt(async (p) => {
      const g = i.value;
      let C = !1;
      if (p(() => {
        C = !0;
      }), await je(), !g || C) return;
      n.present !== !1 && a.add(u);
      const y = et();
      !g.contains(y) && n.present !== !1 && v(g, y), p(() => {
        const m = new CustomEvent(nr, Cs), x = (R) => {
          l("unmountAutoFocus", R);
        };
        g.addEventListener(nr, x), s.focusLeftAtUnmount = wl(g), g.dispatchEvent(m), g.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !m.defaultPrevented && !wl(g) && gt(y ?? document.body, { select: !0 }), g.removeEventListener(nr, x), a.remove(u), g.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (p, g) => {
      if (!kt) return;
      if (p === !1 && g === !0) {
        a.remove(u);
        return;
      }
      if (p !== !0 || g !== !1) return;
      a.add(u), await je();
      const C = i.value;
      if (!C) return;
      const y = et();
      C.contains(y) || v(C, y);
    });
    function f(p) {
      if (!n.loop && !n.trapped || u.paused || p.defaultPrevented) return;
      const g = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, C = et();
      if (g && C) {
        const y = p.currentTarget, b = $r(y), [m, x] = _s(y, b);
        if (!(m && x))
          C === y && p.preventDefault();
        else {
          const I = p.shiftKey ? [...b].reverse() : b;
          Tr(xh(I, C), y) || (p.preventDefault(), n.loop && gt(p.shiftKey ? x : m, { select: !0 }));
        }
      }
    }
    return (p, g) => (w(), W(h($e), {
      ref_key: "currentRef",
      ref: o,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: $(() => [re(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), qc = Rh;
function Fh(e) {
  return e ? "open" : "closed";
}
const Mc = /* @__PURE__ */ new WeakMap(), qh = /* @__PURE__ */ new WeakSet();
function Mh(e, t) {
  if (qh.delete(e)) return;
  const n = et();
  n && t && Lo(t, n) || Mc.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function Dc(e) {
  return Mc.get(e) ?? void 0;
}
function ni(e) {
  return [Dc(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var Dh = /* @__PURE__ */ we({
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
    const n = e, l = t, o = hn(), { forwardRef: i, currentElement: r } = Fe();
    return Oc(o, r), Ac(o, r), o.titleId || (o.titleId = dn(void 0, "reka-dialog-title")), o.descriptionId || (o.descriptionId = dn(void 0, "reka-dialog-description")), Ye(() => {
      o.contentElement = r;
    }), fe(o.open, (a) => {
      a && kt && Mh(o, r.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), $t(() => {
      o.contentElement === r && (o.contentElement = At());
    }), (a, s) => (w(), W(h(qc), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (d) => l("openAutoFocus", d)),
      onUnmountAutoFocus: s[6] || (s[6] = (d) => l("closeAutoFocus", d))
    }, {
      default: $(() => [N(h(Fc), Oe({
        id: h(o).contentId,
        ref: h(i),
        as: e.as,
        "as-child": e.asChild,
        present: h(o).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": h(o).descriptionId,
        "aria-labelledby": h(o).titleId,
        "data-state": h(Fh)(h(o).open.value),
        "data-nested-dialog-open": h(o).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": h(o).nestedOpenDialogCount.value }
      }, a.$attrs, {
        onDismiss: s[0] || (s[0] = (d) => h(o).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (d) => l("escapeKeyDown", d)),
        onFocusOutside: s[2] || (s[2] = (d) => l("focusOutside", d)),
        onInteractOutside: s[3] || (s[3] = (d) => l("interactOutside", d)),
        onPointerDownOutside: s[4] || (s[4] = (d) => l("pointerDownOutside", d))
      }), {
        default: $(() => [re(a.$slots, "default")]),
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
}), Vc = Dh, Vh = /* @__PURE__ */ we({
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
    const n = e, l = t, o = hn(), i = aa(!1);
    fe([
      () => n.present,
      o.overlayPresent,
      o.open
    ], ([c, v, f]) => {
      c ? v ? i.value = !0 : f && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const r = $i(l), { forwardRef: a, currentElement: s } = Fe(), d = P(() => o.open.value && n.present ? s.value : void 0);
    eh(d);
    const u = P(() => {
      const { present: c, ...v } = n;
      return v;
    });
    return fe(() => n.present, (c, v) => {
      !c && v && !wl(o.contentElement.value ?? null) && gt(ni(o));
    }), (c, v) => (w(), W(Vc, Oe({
      ...u.value,
      ...h(r)
    }, {
      ref: h(a),
      present: e.present,
      "trap-focus": h(o).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: v[0] || (v[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), h(wl)(f.target) || h(gt)(h(ni)(h(o))));
      }),
      onPointerDownOutside: v[1] || (v[1] = (f) => {
        const p = f.detail.originalEvent, g = p.button === 0 && p.ctrlKey === !0;
        (p.button === 2 || g) && f.preventDefault();
      }),
      onFocusOutside: v[2] || (v[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: $(() => [re(c.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), Lh = Vh, Bh = /* @__PURE__ */ we({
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
    const n = e, o = $i(t);
    Fe();
    const i = hn(), r = D(!1), a = D(!1), s = P(() => {
      const { present: d, ...u } = n;
      return u;
    });
    return fe(() => n.present, (d, u) => {
      !d && u && (!r.value && !wl(i.contentElement.value ?? null) && gt(ni(i)), r.value = !1, a.value = !1);
    }), (d, u) => (w(), W(Vc, Oe({
      ...s.value,
      ...h(o)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (c) => {
        c.defaultPrevented || (!r.value && !h(wl)(c.target) && h(gt)(h(ni)(h(i))), c.preventDefault()), r.value = !1, a.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (c) => {
        c.defaultPrevented || (r.value = !0, c.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const v = c.target;
        [h(i).triggerElement.value, h(Dc)(h(i))].some((p) => p == null ? void 0 : p.contains(v)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.value && c.preventDefault();
      })
    }), {
      default: $(() => [re(d.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Nh = Bh, jh = /* @__PURE__ */ we({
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
    const n = e, l = t, o = hn(), i = $i(l), { forwardRef: r } = Fe(), a = P(() => n.forceMount || !o.unmountOnHide.value), s = P(() => !n.forceMount && !o.unmountOnHide.value), d = P(() => s.value ? "kept" : null), u = P(() => o.modal.value ? Lh : Nh);
    return (c, v) => (w(), W(h(ho), {
      present: h(o).open.value,
      "force-mount": a.value
    }, {
      default: $(({ present: f }) => [wt((w(), W(_i(u.value), Oe({
        ref: h(r),
        present: a.value ? f : !0
      }, {
        ...n,
        ...h(i),
        ...c.$attrs
      }), {
        default: $(() => [re(c.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        h(Tc),
        s.value ? f : !0,
        d.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Uh = jh, Hh = /* @__PURE__ */ we({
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
    const t = e, n = hn(), l = aa(t.present);
    return fe(() => t.present, (o) => l.value = o), fe(() => t.present || n.open.value, (o) => n.overlayPresent.value = o, { immediate: !0 }), Pt(() => n.overlayPresent.value = !1), Fe(), (o, i) => (w(), W(h($e), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": h(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = Ge(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: $(() => [re(o.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), Kh = Hh, zh = /* @__PURE__ */ we({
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
    const t = e, n = hn(), { forwardRef: l } = Fe(), o = P(() => t.forceMount || !n.unmountOnHide.value);
    return (i, r) => {
      var a;
      return (a = h(n)) != null && a.modal.value ? (w(), W(h(ho), {
        key: 0,
        present: h(n).open.value,
        "force-mount": o.value
      }, {
        default: $(({ present: s }) => [wt(N(Kh, Oe(i.$attrs, {
          ref: h(l),
          as: e.as,
          "as-child": e.asChild,
          present: o.value ? s : !0
        }), {
          default: $(() => [re(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Rt, e.forceMount || h(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : Q("v-if", !0);
    };
  }
}), Wh = zh, Gh = /* @__PURE__ */ we({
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
    const t = e, n = Ol({}), l = P(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), o = /* @__PURE__ */ dc();
    return Al("portal", t, t), (i, r) => h(o) || e.forceMount ? (w(), W(pf, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [re(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Q("v-if", !0);
  }
}), Lc = Gh, Jh = /* @__PURE__ */ we({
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
    return (n, l) => (w(), W(h(Lc), Qn(Fn(t)), {
      default: $(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Yh = Jh, Xh = /* @__PURE__ */ we({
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
    return Sc(n, "titleId"), Fe(), (l, o) => (w(), W(h($e), Oe(t, { id: h(n).titleId }), {
      default: $(() => [re(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), ks = Xh;
const Ii = "data-reka-collection-item", Bc = `[${Ii}]`, Rr = "data-disabled";
function Zh(e) {
  return e.getAttribute(Rr) !== "";
}
function Qh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Ii) || n.querySelector(Bc))) return !0;
  }
  return !1;
}
function em(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Es, ko = !1;
function tm(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Es && (Es = t, ko = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), o = new t(() => {
      });
      o.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const i = o.takeRecords();
      o.disconnect(), ko = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      ko = !1;
    }
  return ko ? t : void 0;
}
function nm(e, t) {
  let n = null, l = [], o = null, i = !1, r = null, a, s = null;
  function d() {
    n = null, o = null, l = [];
  }
  function u() {
    if (d(), s) {
      try {
        r.disconnect();
      } catch {
      }
      s = null;
    }
  }
  function c(g) {
    for (let C = 0; C < g.length; C++) {
      const y = g[C];
      if (y.type === "attributes") {
        if (y.attributeName === Rr) {
          o = null;
          continue;
        }
      } else if (!Qh(y.addedNodes) && !em(y.removedNodes)) continue;
      d();
      return;
    }
  }
  function v(g) {
    const C = Re(e.value), y = g.querySelectorAll(Bc), b = [];
    for (let m = 0; m < y.length; m++) C.has(y[m]) && b.push(y[m]);
    if (i = b.length === C.size, i) l = b;
    else {
      const m = new Set(b);
      l = [];
      for (const x of C.keys()) m.has(x) || l.push(x);
      for (let x = 0; x < b.length; x++) l.push(b[x]);
    }
    n = l.map((m) => /* @__PURE__ */ El(C.get(m))), o = null;
  }
  function f() {
    const g = [];
    for (let C = 0; C < l.length; C++) Zh(l[C]) && g.push(n[C]);
    return g;
  }
  function p(g = !1) {
    const C = t.value;
    if (!C)
      return s && u(), [];
    const y = e.value.size, b = tm(C);
    if (!b) {
      s && u(), v(C);
      const m = g ? n : f();
      return d(), m;
    }
    if (s !== C || a !== b)
      u(), a !== b && (r = new b(c), a = b), r.observe(C, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Ii, Rr]
      }), s = C;
    else {
      const m = r.takeRecords();
      m.length && c(m);
    }
    return (!n || n.length !== y) && v(C), g ? n.slice() : i ? (o ?? (o = f())).slice() : f();
  }
  return {
    getItems: p,
    invalidate: d,
    reset: u
  };
}
function Nc() {
  const e = D(/* @__PURE__ */ new Map()), t = D(), n = nm(e, t), l = (d, u = !1) => {
    if (!t.value) return;
    const c = e.value.get(d);
    return c && (u || c.ref.dataset.disabled !== "") ? c : void 0;
  }, o = /* @__PURE__ */ we({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(d, { slots: u, attrs: c }) {
      const { primitiveElement: v, currentElement: f } = Tn();
      return fe(f, () => {
        t.value = f.value, n.reset();
      }), Pt(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => _t(hs, {
        ref: v,
        ...c
      }, u);
    }
  });
  function i(d, u) {
    let c;
    function v() {
      c && (e.value.delete(c), n.invalidate(), c = void 0);
    }
    function f() {
      const p = d.value ?? void 0;
      p !== c && (v(), p && (c = hr(p), e.value.set(c, {
        ref: p,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Ye(f), Pn(f), Pt(v);
  }
  const r = /* @__PURE__ */ we({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: u, attrs: c }) {
      const { primitiveElement: v, currentElement: f } = Tn();
      return Kt((p) => {
        if (f.value) {
          const g = hr(f.value);
          e.value.set(g, {
            ref: f.value,
            value: d.value
          }), n.invalidate(), p(() => {
            e.value.delete(g), n.invalidate();
          });
        }
      }), () => _t(hs, {
        ...c,
        [Ii]: "",
        ref: v
      }, u);
    }
  }), a = P(() => Array.from(e.value.values())), s = P(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: l,
      reactiveItems: a,
      itemMapSize: s,
      CollectionSlot: o,
      CollectionItem: r
    }
  };
}
function lm(e) {
  return xn(`${e}CollectionProvider`) ?? Nc();
}
function da(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let o;
  if (n) {
    o = Nc(), Si(l, o);
    const { order: c } = o;
    co(c.reset);
  } else o = lm(t);
  const { getItems: i, getItem: r, reactiveItems: a, itemMapSize: s, CollectionSlot: d, CollectionItem: u } = o.api;
  return {
    getItems: i,
    getItem: r,
    reactiveItems: a,
    itemMapSize: s,
    CollectionSlot: d,
    CollectionItem: u
  };
}
const Os = /* @__PURE__ */ new Set();
var jc = class {
  constructor(e, t) {
    It(this, "strong");
    It(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    It(this, "current");
    /** Tracked by readers that hold no cell. */
    It(this, "currentRef");
    It(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    It(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    It(this, "updating", !1);
    It(this, "queued");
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
      const n = t ?? Os, l = e ?? Os;
      for (const o of n) l.has(o) || this.flip(o, !1);
      for (const o of l) n.has(o) || this.flip(o, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function om(e) {
  return Uc(new jc(!1), e);
}
function Uc(e, t, n) {
  const l = kl();
  return e.pending = () => {
    let o = !1;
    const i = () => fe(t, (r) => {
      if (!o) {
        o = !0, e.start(r);
        return;
      }
      e.update(r), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    l ? l.run(i) : i();
  }, e;
}
var Hc = class {
  constructor(e) {
    It(this, "key");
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
function im(e, t) {
  const n = new Hc(e);
  return kl() && co(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var rm = /* @__PURE__ */ we({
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
    return (l, o) => (w(), W(h($e), {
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
      default: $(() => [re(l.$slots, "default")]),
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
}), am = rm, sm = /* @__PURE__ */ we({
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
    const t = e, { primitiveElement: n, currentElement: l } = Tn(), o = P(() => t.checked ?? t.value);
    return fe(o, (i, r) => {
      if (!l.value) return;
      const a = l.value, s = window.HTMLInputElement.prototype, d = t.checked === void 0 ? "value" : "checked", c = Object.getOwnPropertyDescriptor(s, d).set;
      if (c && i !== r) {
        const v = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        c.call(a, i ?? ""), a.dispatchEvent(v), a.dispatchEvent(f);
      }
    }, { flush: "post" }), (i, r) => (w(), W(am, Oe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), As = sm, um = /* @__PURE__ */ we({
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
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((o, i) => o !== null && typeof o == "object" ? Object.entries(o).map(([r, a]) => ({
      name: `${t.name}[${i}][${r}]`,
      value: a
    })) : {
      name: `${t.name}[${i}]`,
      value: o
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([o, i]) => ({
      name: `${t.name}[${o}]`,
      value: i
    })) : []);
    return (o, i) => n.value ? (w(), W(As, Oe({ key: e.name }, {
      ...t,
      ...o.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (w(!0), O(de, { key: 1 }, Ve(l.value, (r) => (w(), W(As, Oe({ key: r.name }, { ref_for: !0 }, {
      ...t,
      ...o.$attrs
    }, {
      name: r.name,
      value: r.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), fa = um;
function Bo(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => ul(l, t, n)) : ul(e, t, n);
}
function ul(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Sn(e, t);
}
const cm = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function No(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!cm.has(l) || n && !_n(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [i, r] of e) if (!No(i, t, n) || !No(r, t, n)) return !1;
    return !0;
  }
  const o = l === "[object Object]" ? Object.values(e) : e;
  for (const i of o) if (!No(i, t, n)) return !1;
  return !0;
}
function Ps(e, t, n) {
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
      return No(e, /* @__PURE__ */ new Set(), n) ? `h:${kr(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var dm = class {
  constructor(e, t) {
    It(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    It(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !kt) return;
    const n = this.selector = new jc(!0);
    Uc(n, () => this.modelKeys(), (o) => {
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
      const l = Ps(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new Hc(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Bo(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Bo(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = Ps(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), Bo(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const fm = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function pm(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function vm(e, t, n) {
  const l = pm(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return fm[l];
}
const [Ti, hm] = /* @__PURE__ */ at("ListboxRoot"), [mm, Kc] = /* @__PURE__ */ at("ListboxHighlightScroll");
var gm = /* @__PURE__ */ we({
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
    const l = e, o = n, { multiple: i, max: r, highlightOnHover: a, loop: s, orientation: d, disabled: u, selectionBehavior: c, dir: v } = Rn(l), { getItems: f, getItem: p } = da({ isProvider: !0 }), { handleTypeaheadSearch: g } = ch(), { primitiveElement: C, currentElement: y } = Tn(), b = th(), m = sa(v), x = mm(null);
    Kc({
      suppressHighlightScroll: D(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const R = ua(y), I = D(), T = D(!1), j = D(!0), E = /* @__PURE__ */ cn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (i.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), ne = new dm(() => E.value, l.by), ue = $c({ modelValue: () => E.value });
    function q(U) {
      return !i.value || !r.value || U.length <= r.value ? !1 : (o("invalid", U[r.value]), !0);
    }
    function L(U) {
      if (l.multiple) {
        const ee = Array.isArray(E.value) ? [...E.value] : [], oe = ee.findIndex((he) => ul(he, U, l.by));
        if (l.selectionBehavior === "toggle" && oe === -1 && q([...ee, U])) return !1;
        T.value = !0, l.selectionBehavior === "toggle" ? (oe === -1 ? ee.push(U) : ee.splice(oe, 1), E.value = ee) : (E.value = [U], I.value = U);
      } else
        T.value = !0, l.selectionBehavior === "toggle" && ul(E.value, U, l.by) ? E.value = void 0 : E.value = U;
      return setTimeout(() => {
        T.value = !1;
      }, 1), !0;
    }
    const A = D(null), ce = om(() => A.value), pe = D(null), H = D(!1), M = D(!1);
    let X = 0, z;
    const Ce = /* @__PURE__ */ Do(), Ae = /* @__PURE__ */ Do(), lt = /* @__PURE__ */ Do();
    function Ke() {
      return f().map((U) => U.ref);
    }
    function Pe(U, ee = !0, oe) {
      if (!U) return;
      A.value = U;
      const he = (x == null ? void 0 : x.suppressHighlightScroll.value) ?? !1;
      (oe ?? j.value) && (he ? A.value.focus({ preventScroll: !0 }) : A.value.focus()), he ? x == null || x.onHighlightScrollRequest(ee ? () => {
        const Te = A.value;
        Te != null && Te.isConnected && Te.scrollIntoView({ block: "nearest" });
      } : void 0) : ee && A.value.scrollIntoView({ block: "nearest" });
      const Se = p(U);
      o("highlight", Se);
    }
    function He() {
      X++, z = void 0;
    }
    function Ee(U) {
      var Vt;
      if (X !== U) return;
      const ee = z;
      if (!ee || ee.token !== U) return;
      z = void 0;
      const oe = y.value, he = et(), Se = !he || he === document.body || he === document.documentElement, Te = !!ee.activeElement && ee.selectedElement.contains(ee.activeElement);
      if (H.value || u.value || !j.value || !(oe != null && oe.isConnected) || !Se || !Te || ee.selectedElement.isConnected || A.value && A.value !== ee.selectedElement) return;
      const qe = f(), ze = ee.candidates.findIndex((K) => K.ref === ee.selectedElement);
      if (ze === -1) return;
      (pe.value === ee.selectedElement || !((Vt = pe.value) != null && Vt.isConnected)) && (pe.value = null);
      const Ze = (K) => {
        const B = qe.find((k) => ul(k.value, K.value, l.by));
        return B != null && B.ref.isConnected ? B : void 0;
      }, Ne = [...ee.candidates.slice(ze + 1), ...ee.candidates.slice(0, ze).reverse()];
      let rt;
      for (const K of Ne) {
        const B = Ze(K);
        if (B) {
          rt = B;
          break;
        }
      }
      rt && Pe(rt.ref);
    }
    function ve(U, ee) {
      const oe = ++X;
      z = void 0;
      const he = et(), Se = !!he && U.contains(he), Te = Se && !H.value && !u.value && j.value && (U != null && U.isConnected) ? f(!0) : [], qe = Se && Te.some((Ze) => Ze.ref === U) ? {
        token: oe,
        selectedElement: U,
        candidates: Te.map((Ze) => ({
          ref: Ze.ref,
          value: Ze.value
        })),
        activeElement: he
      } : void 0;
      if (!ee()) {
        X === oe && (z = void 0, Pe(U));
        return;
      }
      if (X !== oe) return;
      const ze = et() !== he;
      ze || Pe(U), qe && !ze && X === oe && (z = qe, je(() => Ee(oe)));
    }
    function Ie(U, ee = {}) {
      const oe = ee.focus === !1 ? !1 : void 0;
      if (H.value) lt.trigger({
        value: U,
        focus: oe
      });
      else {
        const he = f().find((Se) => ul(Se.value, U, l.by));
        he && Pe(he.ref, !0, oe);
      }
    }
    function Ot(U) {
      if (A.value && A.value.isConnected) {
        if (U.ctrlKey || U.metaKey || U.altKey) return;
        U.preventDefault(), U.stopPropagation(), M.value || A.value.click();
      }
    }
    function ot(U) {
      if (j.value) {
        if (T.value = !0, H.value) Ae.trigger(U);
        else {
          const ee = U.altKey || U.ctrlKey || U.metaKey;
          if (ee && U.key === "a" && i.value) {
            const oe = f(), he = oe.map((Te) => Te.value);
            U.preventDefault(), q(he) || (E.value = [...he]);
            const Se = oe.at(-1);
            Se && Pe(Se.ref);
          } else if (!ee && U.key.length === 1) {
            const oe = g(U.key, f());
            oe && Pe(oe);
          }
        }
        setTimeout(() => {
          T.value = !1;
        }, 1);
      }
    }
    function _() {
      M.value = !0;
    }
    function S() {
      je(() => {
        M.value = !1;
      });
    }
    function F() {
      je(() => {
        const U = new KeyboardEvent("keydown", { key: "PageUp" });
        ie(U);
      });
    }
    function Z(U) {
      He();
      const ee = A.value;
      ee != null && ee.isConnected && (pe.value = ee), A.value = null, o("leave", U);
    }
    async function J(U) {
      const ee = U.relatedTarget || U.target;
      await je();
      const oe = y.value;
      A.value && oe && !oe.contains(ee) && !oe.contains(et()) && Z(U);
    }
    function G(U) {
      var oe, he;
      He();
      const ee = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((oe = U.currentTarget) == null || oe.dispatchEvent(ee), o("entryFocus", ee), !ee.defaultPrevented)
        if (pe.value) Pe(pe.value);
        else {
          const Se = (he = Ke()) == null ? void 0 : he[0];
          Pe(Se);
        }
    }
    function ae(U) {
      const ee = f(!0).map((Te) => Te.ref), oe = U === "next" ? ee.at(-1) : ee[0];
      if (!oe) return !1;
      const he = Number(oe.getAttribute("aria-posinset")), Se = Number(oe.getAttribute("aria-setsize"));
      return U === "next" ? he === Se : he === 1;
    }
    function ie(U) {
      const ee = vm(U, d.value, m.value);
      if (!ee) return;
      let oe = Ke();
      if (A.value) {
        if (ee === "last") oe.reverse();
        else if (ee === "prev" || ee === "next") {
          ee === "prev" && oe.reverse();
          const he = oe.indexOf(A.value), Se = s.value && he === oe.length - 1;
          if (Se && H.value) {
            if (ae(ee)) {
              const Te = ee === "next" ? b.HOME : b.END;
              return Ae.trigger(new KeyboardEvent("keydown", {
                key: Te,
                shiftKey: U.shiftKey
              }));
            }
            oe = [];
          } else oe = Se ? oe.slice(0, 1) : oe.slice(he + 1);
        }
        le(U, oe[0]);
      }
      if (oe.length) {
        const he = !A.value && ee === "prev" ? oe.length - 1 : 0;
        Pe(oe[he]);
      }
      if (H.value) return Ae.trigger(U);
    }
    function le(U, ee) {
      var he, Se, Te;
      if (!(H.value || l.selectionBehavior !== "replace" || !i.value || !Array.isArray(E.value) || (U.altKey || U.ctrlKey || U.metaKey) && !U.shiftKey) && U.shiftKey) {
        const qe = f().filter((Ne) => Ne.ref.dataset.disabled !== "");
        let ze = (he = qe.find((Ne) => Ne.ref === ee)) == null ? void 0 : he.value;
        if (U.key === b.END ? ze = (Se = qe.at(-1)) == null ? void 0 : Se.value : U.key === b.HOME && (ze = (Te = qe[0]) == null ? void 0 : Te.value), ze === void 0 || I.value === void 0) return;
        const Ze = rv(qe.map((Ne) => Ne.value), I.value, ze);
        q(Ze) || (E.value = Ze);
      }
    }
    function Y(U, ee = !0) {
      return ge(U, ee, !1);
    }
    async function ge(U, ee, oe, he) {
      if (kt && (await je(), !(he != null && he())))
        if (H.value) Ce.trigger({
          event: U,
          scroll: ee,
          keepFocus: oe,
          isStale: he
        });
        else {
          const Se = Ke(), Te = Se.find((ze) => ze.dataset.state === "checked"), qe = ee ? void 0 : !1;
          Te ? Pe(Te, ee, qe) : Se.length && Pe(Se[0], ee, qe);
        }
    }
    let se = !1, ye = 0;
    fe(E, () => {
      var U;
      if (!T.value) {
        const ee = se;
        se = !0;
        const oe = ee && !!l.keepFocusOnValueChange && !((U = y.value) != null && U.contains(et())), he = l.keepFocusOnValueChange ? ++ye : void 0, Se = he === void 0 ? void 0 : () => he !== ye;
        je(() => {
          Se != null && Se() || ge(void 0, ee && !oe, oe, Se);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: A,
      highlightItem: Ie,
      highlightFirstItem: F,
      highlightSelected: Y,
      getItems: f
    });
    const me = hm({
      modelValue: E,
      onValueChange: L,
      onSelection: ve,
      multiple: i,
      max: r,
      exceedsMax: q,
      orientation: d,
      dir: m,
      disabled: u,
      highlightOnHover: a,
      loop: s,
      highlightedElement: A,
      highlight: ce,
      selection: ne,
      isVirtual: H,
      virtualFocusHook: Ce,
      virtualKeydownHook: Ae,
      virtualHighlightHook: lt,
      by: l.by,
      firstValue: I,
      selectionBehavior: c,
      focusable: j,
      onLeave: Z,
      onEnter: G,
      changeHighlight: Pe,
      onKeydownEnter: Ot,
      onKeydownNavigation: ie,
      onKeydownTypeAhead: ot,
      onCompositionStart: _,
      onCompositionEnd: S,
      highlightFirstItem: F
    });
    return Al("listbox", me, l, y), (U, ee) => (w(), W(h($e), {
      ref_key: "primitiveElement",
      ref: C,
      as: e.as,
      "as-child": e.asChild,
      dir: h(m),
      "data-disabled": h(u) ? "" : void 0,
      onPointerleave: Z,
      onFocusout: J
    }, {
      default: $(() => [re(U.$slots, "default", Qn(Fn(h(ue)()))), h(R) && e.name ? (w(), W(h(fa), {
        key: 0,
        name: e.name,
        value: h(E),
        disabled: h(u),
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
}), ym = gm, bm = /* @__PURE__ */ we({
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
    const { CollectionSlot: t } = da(), n = Ti(), l = cc(!1, 10), o = P(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, r) => (w(), W(h(t), null, {
      default: $(() => [N(h($e), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: o.value,
        "aria-orientation": h(n).orientation.value,
        "aria-multiselectable": !!h(n).multiple.value,
        "data-orientation": h(n).orientation.value,
        onMousedown: r[0] || (r[0] = Ge((a) => l.value = !0, ["left"])),
        onFocus: r[1] || (r[1] = (a) => {
          h(l) || h(n).onEnter(a);
        }),
        onKeydown: [
          r[2] || (r[2] = vt((a) => {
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
        default: $(() => [re(i.$slots, "default")]),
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
}), wm = bm, Cm = /* @__PURE__ */ we({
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
    }), i = Ti(), { primitiveElement: r, currentElement: a } = Tn(), s = P(() => n.disabled || i.disabled.value || !1), d = D();
    zu(() => {
      var m;
      return d.value = (m = i.highlightedElement.value) == null ? void 0 : m.id;
    }), Ye(() => {
      i.focusable.value = !1, setTimeout(() => {
        var m;
        n.autoFocus && ((m = a.value) == null || m.focus());
      }, 1);
    }), $t(() => {
      i.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: c, handleCompositionStart: v, handleCompositionUpdate: f, handleCompositionEnd: p } = hc((m) => {
      o.value = m.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function g() {
      i.onCompositionStart(), v();
    }
    function C(m) {
      c.value || (o.value = m.target.value, i.highlightFirstItem());
    }
    function y(m) {
      u.value || (m.preventDefault(), i.onKeydownNavigation(m));
    }
    function b(m) {
      u.value || i.onKeydownEnter(m);
    }
    return (m, x) => (w(), W(h($e), {
      ref_key: "primitiveElement",
      ref: r,
      as: e.as,
      "as-child": e.asChild,
      value: h(o),
      disabled: s.value ? "" : void 0,
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      "aria-activedescendant": d.value,
      type: "text",
      onKeydown: [vt(y, [
        "down",
        "up",
        "home",
        "end"
      ]), vt(b, ["enter"])],
      onInput: C,
      onCompositionstart: g,
      onCompositionupdate: h(f),
      onCompositionend: h(p)
    }, {
      default: $(() => [re(m.$slots, "default", { modelValue: h(o) })]),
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
}), _m = Cm;
const [k1, xm] = /* @__PURE__ */ at("ListboxGroup");
var Sm = /* @__PURE__ */ we({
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
    const t = e, n = xm({ id: dn(void 0, "reka-listbox-group") });
    return (l, o) => (w(), W(h($e), Oe({ role: "group" }, t, { "aria-labelledby": h(n).id }), {
      default: $(() => [re(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), km = Sm;
const Em = "listbox.select", [Om, Am] = /* @__PURE__ */ at("ListboxItem");
var Pm = /* @__PURE__ */ we({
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
    const n = e, l = t, o = dn(void 0, "reka-listbox-item"), { CollectionItem: i } = da(), { forwardRef: r, currentElement: a } = Fe(), s = Ti();
    wc(s, n, a);
    const d = P(s.highlight ? im(s.highlight, () => a.value) : () => a.value != null && a.value === s.highlightedElement.value), u = s.selection, c = u == null ? void 0 : u.createHold();
    c && co(() => c.release());
    const v = P(() => u ? u.isSelected(n.value, c) : Bo(s.modelValue.value, n.value, s.by)), f = P(() => s.disabled.value || n.disabled);
    Pt(() => {
      !s.isVirtual.value && s.highlightedElement.value === a.value && (s.highlightedElement.value = null);
    });
    async function p(C) {
      if (l("select", C), C != null && C.defaultPrevented) return;
      const y = a.value;
      y && !f.value && C && s.onSelection(y, () => s.onValueChange(n.value));
    }
    function g(C) {
      const y = {
        originalEvent: C,
        value: n.value
      };
      ia(Em, p, y);
    }
    return Am({ isSelected: v }), (C, y) => (w(), W(h(i), { value: e.value }, {
      default: $(() => [la([
        d.value,
        v.value,
        f.value,
        h(s).focusable.value,
        ...Object.entries(C.$attrs).flat()
      ], () => N(h($e), Oe({ id: h(o) }, C.$attrs, {
        ref: h(r),
        role: "option",
        tabindex: h(s).focusable.value ? d.value ? "0" : "-1" : -1,
        "aria-selected": v.value,
        "aria-disabled": f.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: f.value ? "" : void 0,
        "data-disabled": f.value ? "" : void 0,
        "data-highlighted": d.value ? "" : void 0,
        "data-state": v.value ? "checked" : "unchecked",
        onClick: g,
        onKeydown: vt(Ge(g, ["prevent"]), ["space"]),
        onPointermove: y[0] || (y[0] = () => {
          h(s).highlightedElement.value !== h(a) && h(s).highlightOnHover.value && h(s).changeHighlight(h(a), !1, !1);
        })
      }), {
        default: $(() => [re(C.$slots, "default", { selected: v.value })]),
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
      ]), y, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), $m = Pm, Im = /* @__PURE__ */ we({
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
    const { forwardRef: t } = Fe(), n = Om();
    return (l, o) => (w(), W(h(ho), { present: e.forceMount || h(n).isSelected.value }, {
      default: $(() => [N(h($e), {
        ref: h(t),
        "aria-hidden": "true",
        "data-state": h(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: $(() => [re(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Tm = Im;
const zc = /* @__PURE__ */ at("PopperRoot"), $s = /* @__PURE__ */ new Map();
function Wc(e) {
  let t = $s.get(e);
  return t || (t = /* @__PURE__ */ at(`PopperRoot (${e})`), $s.set(e, t)), t;
}
function Gc(e) {
  return (e ? Wc(e) : zc)[0]();
}
function Rm(e, t) {
  zc[1](e), t && Wc(t)[1](e);
}
var Fm = /* @__PURE__ */ we({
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
    const t = e, { forwardRef: n, currentElement: l } = Fe(), o = Gc(t.scope);
    return ta(() => {
      o.onAnchorChange(t.reference ?? l.value);
    }), (i, r) => (w(), W(h($e), {
      ref: h(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: $(() => [re(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), qm = Fm;
const [E1, Mm] = /* @__PURE__ */ at("PopperContent");
function Dm(e) {
  return e !== null;
}
function Vm(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var y, b, m;
      const { placement: n, rects: l, middlewareData: o } = t, r = ((y = o.arrow) == null ? void 0 : y.centerOffset) !== 0, a = r ? 0 : e.arrowWidth, s = r ? 0 : e.arrowHeight, [d, u] = Fr(n), c = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], v = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((b = o.arrow) == null ? void 0 : b.x) ?? 0) + a / 2, p = (((m = o.arrow) == null ? void 0 : m.y) ?? 0) + s / 2;
      let g = "", C = "";
      return d === "bottom" ? (g = r ? c : `${f}px`, C = `${-s}px`) : d === "top" ? (g = r ? c : `${f}px`, C = `${l.floating.height + s}px`) : d === "right" ? (g = `${-s}px`, C = r ? v : `${p}px`) : d === "left" && (g = `${l.floating.width + s}px`, C = r ? v : `${p}px`), { data: {
        x: g,
        y: C
      } };
    }
  };
}
function Fr(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Lm = ["top", "right", "bottom", "left"], Yn = Math.min, kn = Math.max, li = Math.round, Eo = Math.floor, En = (e) => ({
  x: e,
  y: e
}), Bm = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function pa(e, t, n) {
  return kn(e, Yn(t, n));
}
function fn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Xn(e) {
  return e.split("-")[0];
}
function Pl(e) {
  return e.split("-")[1];
}
function va(e) {
  return e === "x" ? "y" : "x";
}
function oi(e) {
  return e === "y" ? "height" : "width";
}
function Nt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function ha(e) {
  return va(Nt(e));
}
function Nm(e, t, n) {
  n === void 0 && (n = !1);
  const l = Pl(e), o = ha(e), i = oi(o);
  let r = o === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (r = ii(r)), [r, ii(r)];
}
function jm(e) {
  const t = ii(e);
  return [qr(e), t, qr(t)];
}
function qr(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Um(e, t, n) {
  return Nt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Hm(e, t, n, l) {
  const o = Pl(e);
  let i = Um(e, n === "start", l);
  return o && (i = i.map((r) => r + "-" + o), t && (i = i.concat(i.map(qr)))), i;
}
function ii(e) {
  const t = Xn(e);
  return Bm[t] + e.slice(t.length);
}
function Km(e) {
  var t, n, l, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function Jc(e) {
  return typeof e != "number" ? Km(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ri(e) {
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
function Is(e, t, n) {
  let {
    reference: l,
    floating: o
  } = e;
  const i = Nt(t), r = ha(t), a = oi(i), s = oi(r), d = Xn(t), u = Pl(t), c = l[s] / 2 - o[s] / 2;
  return {
    [i]: d === "top" || d === "left" ? l[i] - o[a] : l[i] + l[a],
    [r]: l[r] + l[s] / 2 - o[s] / 2 + (u ? c * (u === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function zm(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: l,
    y: o,
    platform: i,
    rects: r,
    elements: a,
    strategy: s
  } = e, {
    boundary: d = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: c = "floating",
    altBoundary: v = !1,
    padding: f = 0
  } = fn(t, e), p = Jc(f), C = a[v ? c === "floating" ? "reference" : "floating" : c], y = ri(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(C))) == null || n ? C : C.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(a.floating)),
    boundary: d,
    rootBoundary: u,
    strategy: s
  })), b = c === "floating" ? {
    x: l,
    y: o,
    width: r.floating.width,
    height: r.floating.height
  } : r.reference, m = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(a.floating)), x = ri(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: b,
    offsetParent: m,
    strategy: s
  }) : b), R = b.width ? x.width / b.width : 0, I = b.height ? x.height / b.height : 0, T = await (i.isElement == null ? void 0 : i.isElement(m)) && await (i.getScale == null ? void 0 : i.getScale(m)) || {
    x: R || I || 1,
    y: I || R || 1
  };
  return {
    top: (y.top - x.top + p.top) / T.y,
    bottom: (x.bottom - y.bottom + p.bottom) / T.y,
    left: (y.left - x.left + p.left) / T.x,
    right: (x.right - y.right + p.right) / T.x
  };
}
const Wm = 50, Gm = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: r
  } = n, a = r.detectOverflow ? r : {
    ...r,
    detectOverflow: zm
  }, s = await (r.isRTL == null ? void 0 : r.isRTL(t));
  let d = await r.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: c
  } = Is(d, l, s), v = l, f = 0;
  const p = {};
  for (let g = 0; g < i.length; g++) {
    const C = i[g];
    if (!C)
      continue;
    const {
      name: y,
      fn: b
    } = C, {
      x: m,
      y: x,
      data: R,
      reset: I
    } = await b({
      x: u,
      y: c,
      initialPlacement: l,
      placement: v,
      strategy: o,
      middlewareData: p,
      rects: d,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = m ?? u, c = x ?? c, p[y] = {
      ...p[y],
      ...R
    }, I && f < Wm && (f++, typeof I == "object" && (I.placement && (v = I.placement), I.rects && (d = I.rects === !0 ? await r.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : I.rects), {
      x: u,
      y: c
    } = Is(d, v, s)), g = -1);
  }
  return {
    x: u,
    y: c,
    placement: v,
    strategy: o,
    middlewareData: p
  };
}, Jm = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: l,
      platform: o,
      elements: i,
      middlewareData: r
    } = t, {
      element: a,
      padding: s = 0
    } = fn(e, t) || {};
    if (a == null)
      return {};
    const d = Jc(s), u = ha(n), c = oi(u), v = await o.getDimensions(a), f = u === "y", p = f ? "top" : "left", g = f ? "bottom" : "right", C = f ? "clientHeight" : "clientWidth", y = l.reference[c] + l.reference[u] - t[u] - l.floating[c], b = t[u] - l.reference[u], m = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a));
    let x = m ? m[C] : 0;
    (!x || !await (o.isElement == null ? void 0 : o.isElement(m))) && (x = i.floating[C] || l.floating[c]);
    const R = y / 2 - b / 2, I = x / 2 - v[c] / 2 - 1, T = Yn(d[p], I), j = Yn(d[g], I), E = x - v[c] - j, ne = x / 2 - v[c] / 2 + R, ue = pa(T, ne, E), q = !r.arrow && Pl(n) != null && ne !== ue && l.reference[c] / 2 - (ne < T ? T : j) - v[c] / 2 < 0, L = q ? ne < T ? ne - T : ne - E : 0;
    return {
      [u]: t[u] + L,
      data: {
        [u]: ue,
        centerOffset: ne - ue - L,
        ...q && {
          alignmentOffset: L
        }
      },
      reset: q
    };
  }
}), Ym = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, l;
      const {
        placement: o,
        middlewareData: i,
        rects: r,
        initialPlacement: a,
        platform: s,
        elements: d
      } = t, {
        mainAxis: u = !0,
        crossAxis: c = !0,
        fallbackPlacements: v,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: p = "none",
        flipAlignment: g = !0,
        ...C
      } = fn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const y = Xn(o), b = Nt(a), m = Xn(a) === a, x = await (s.isRTL == null ? void 0 : s.isRTL(d.floating)), R = v || (m || !g ? [ii(a)] : jm(a)), I = p !== "none";
      !v && I && R.push(...Hm(a, g, p, x));
      const T = [a, ...R], j = await s.detectOverflow(t, C), E = [];
      let ne = ((l = i.flip) == null ? void 0 : l.overflows) || [];
      if (u && E.push(j[y]), c) {
        const A = Nm(o, r, x);
        E.push(j[A[0]], j[A[1]]);
      }
      if (ne = [...ne, {
        placement: o,
        overflows: E
      }], !E.every((A) => A <= 0)) {
        var ue, q;
        const A = (((ue = i.flip) == null ? void 0 : ue.index) || 0) + 1, ce = T[A];
        if (ce && (!(c === "alignment" ? b !== Nt(ce) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        ne.every((M) => Nt(M.placement) === b ? M.overflows[0] > 0 : !0)))
          return {
            data: {
              index: A,
              overflows: ne
            },
            reset: {
              placement: ce
            }
          };
        let pe = (q = ne.filter((H) => H.overflows[0] <= 0).sort((H, M) => H.overflows[1] - M.overflows[1])[0]) == null ? void 0 : q.placement;
        if (!pe)
          if (f === "bestFit") {
            var L;
            pe = (L = ne.filter((H) => {
              const M = Nt(H.placement);
              return !I || M === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              M === "y";
            }).map((H) => [H.placement, H.overflows.reduce((M, X) => M + (X > 0 ? X : 0), 0)]).sort((H, M) => H[1] - M[1])[0]) == null ? void 0 : L[0];
          } else f === "initialPlacement" && (pe = a);
        if (o !== pe)
          return {
            reset: {
              placement: pe
            }
          };
      }
      return {};
    }
  };
};
function Xm(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Zm(e) {
  return Lm.some((t) => e[t] >= 0);
}
const Qm = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: l
      } = t, {
        strategy: o = "referenceHidden",
        ...i
      } = fn(e, t), r = o === "escaped", a = await l.detectOverflow(t, {
        ...i,
        ...r ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = Xm(a, r ? n.floating : n.reference);
      return {
        data: {
          [o + "Offsets"]: s,
          [o]: Zm(s)
        }
      };
    }
  };
}, Yc = /* @__PURE__ */ new Set(["left", "top"]);
async function eg(e, t) {
  const {
    placement: n,
    platform: l,
    elements: o
  } = e, i = await (l.isRTL == null ? void 0 : l.isRTL(o.floating)), r = Xn(n), a = Pl(n), s = Nt(n) === "y", d = Yc.has(r) ? -1 : 1, u = i && s ? -1 : 1, c = fn(t, e);
  let v, f = 0, p;
  return typeof c == "number" ? v = c : (v = c.mainAxis || 0, f = c.crossAxis || 0, p = c.alignmentAxis), a && typeof p == "number" && (f = a === "end" ? p * -1 : p), s ? {
    x: f * u,
    y: v * d
  } : {
    x: v * d,
    y: f * u
  };
}
const tg = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, l;
      const {
        x: o,
        y: i,
        placement: r,
        middlewareData: a
      } = t, s = await eg(t, e);
      return r === ((n = a.offset) == null ? void 0 : n.placement) && (l = a.arrow) != null && l.alignmentOffset ? {} : {
        x: o + s.x,
        y: i + s.y,
        data: {
          ...s,
          placement: r
        }
      };
    }
  };
}, ng = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: l,
        placement: o,
        platform: i
      } = t, {
        mainAxis: r = !0,
        crossAxis: a = !1,
        limiter: s = {
          fn: (y) => {
            let {
              x: b,
              y: m
            } = y;
            return {
              x: b,
              y: m
            };
          }
        },
        ...d
      } = fn(e, t), u = await i.detectOverflow(t, d), c = Nt(o), v = va(c);
      let f = t[v], p = t[c];
      const g = (y, b) => pa(b + u[y === "y" ? "top" : "left"], b, b - u[y === "y" ? "bottom" : "right"]);
      r && (f = g(v, f)), a && (p = g(c, p));
      const C = s.fn({
        ...t,
        [v]: f,
        [c]: p
      });
      return {
        ...C,
        data: {
          x: C.x - n,
          y: C.y - l,
          enabled: {
            [v]: r,
            [c]: a
          }
        }
      };
    }
  };
}, lg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: l,
        middlewareData: o
      } = t, {
        offset: i = 0,
        mainAxis: r = !0,
        crossAxis: a = !0
      } = fn(e, t), s = Nt(n), d = va(s);
      let u = t[d], c = t[s];
      const v = fn(i, t), {
        mainAxis: f = 0,
        crossAxis: p = 0
      } = typeof v == "number" ? {
        mainAxis: v
      } : v;
      if (r) {
        const C = d === "y" ? "height" : "width", y = l.reference[d] - l.floating[C] + f, b = l.reference[d] + l.reference[C] - f;
        u < y ? u = y : u > b && (u = b);
      }
      if (a) {
        var g;
        const C = d === "y" ? "width" : "height", y = Yc.has(Xn(n)), b = ((g = o.offset) == null ? void 0 : g[s]) || 0, m = l.reference[s] - l.floating[C] + (y ? b : p), x = l.reference[s] + l.reference[C] + (y ? -p : b);
        c < m ? c = m : c > x && (c = x);
      }
      return {
        [d]: u,
        [s]: c
      };
    }
  };
}, og = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: l,
        platform: o,
        elements: i
      } = t, {
        apply: r = () => {
        },
        ...a
      } = fn(e, t), s = await o.detectOverflow(t, a), d = Xn(n), u = Pl(n), c = Nt(n) === "y", {
        width: v,
        height: f
      } = l.floating;
      let p, g;
      c ? (p = d, g = u === (await (o.isRTL == null ? void 0 : o.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (g = d, p = u === "end" ? "top" : "bottom");
      const C = f - s.top - s.bottom, y = v - s.left - s.right, b = Yn(f - s[p], C), m = Yn(v - s[g], y), x = t.middlewareData.shift, R = !x;
      let I = b, T = m;
      x != null && x.enabled.x && (T = y), x != null && x.enabled.y && (I = C), R && !u && (c ? T = v - 2 * kn(s.left, s.right) : I = f - 2 * kn(s.top, s.bottom)), await r({
        ...t,
        availableWidth: T,
        availableHeight: I
      });
      const j = await o.getDimensions(i.floating);
      return v !== j.width || f !== j.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ri() {
  return typeof window < "u";
}
function $l(e) {
  return ma(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Et(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function en(e) {
  var t;
  return (t = (ma(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ma(e) {
  return Ri() ? e instanceof Node || e instanceof Et(e).Node : !1;
}
function Dt(e) {
  return Ri() ? e instanceof Element || e instanceof Et(e).Element : !1;
}
function Mn(e) {
  return Ri() ? e instanceof HTMLElement || e instanceof Et(e).HTMLElement : !1;
}
function Ts(e) {
  return !Ri() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Et(e).ShadowRoot;
}
function Fi(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: o
  } = Wt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && o !== "inline" && o !== "contents";
}
function ig(e) {
  return /^(table|td|th)$/.test($l(e));
}
const lr = [":popover-open", ":modal"];
function qi(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < lr.length; )
    try {
      if (e.matches(lr[t]))
        return !0;
      t++;
    } catch {
      lr.splice(t, 1);
    }
  return !1;
}
const rg = /transform|translate|scale|rotate|perspective|filter/, ag = /paint|layout|strict|content/, Un = (e) => !!e && e !== "none";
let or;
function ga(e) {
  const t = Dt(e) ? Wt(e) : e;
  return Un(t.transform) || Un(t.translate) || Un(t.scale) || Un(t.rotate) || Un(t.perspective) || !ya() && (Un(t.backdropFilter) || Un(t.filter)) || rg.test(t.willChange || "") || ag.test(t.contain || "");
}
function sg(e) {
  let t = Zn(e);
  for (; Mn(t) && !_l(t); ) {
    if (ga(t))
      return t;
    if (qi(t))
      return null;
    t = Zn(t);
  }
  return null;
}
function ya() {
  return or == null && (or = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), or;
}
function _l(e) {
  return /^(html|body|#document)$/.test($l(e));
}
function Wt(e) {
  return Et(e).getComputedStyle(e);
}
function ba(e) {
  return Dt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Zn(e) {
  if ($l(e) === "html")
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
function Xc(e) {
  const t = Zn(e);
  return _l(t) ? (e.ownerDocument || e).body || en(e) : Mn(t) && Fi(t) ? t : Xc(t);
}
function xl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Xc(e), i = o === ((l = e.ownerDocument) == null ? void 0 : l.body) || o === en(e), r = Et(o);
  if (i) {
    const a = Mr(r);
    return t.concat(
      r,
      r.visualViewport || [],
      // A template content document has neither a body nor a document element.
      o && Fi(o) ? o : [],
      a && n ? xl(a) : []
    );
  } else
    return t.concat(o, xl(o, [], n));
}
function Mr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Zc(e) {
  const t = Wt(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const o = Mn(e), i = o ? e.offsetWidth : n, r = o ? e.offsetHeight : l, a = li(n) !== i || li(l) !== r;
  return a && (n = i, l = r), {
    width: n,
    height: l,
    $: a
  };
}
function wa(e) {
  return Dt(e) ? e : e.contextElement;
}
function ro(e) {
  const t = wa(e);
  if (!Mn(t))
    return En(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: o,
    $: i
  } = Zc(t), r = (i ? li(n.width) : n.width) / l, a = (i ? li(n.height) : n.height) / o;
  return {
    x: r && Number.isFinite(r) ? r : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const ug = /* @__PURE__ */ En(0);
function Qc(e) {
  const t = Et(e);
  return !ya() || !t.visualViewport ? ug : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function cg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Et(e);
}
function ao(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = wa(e), r = t && (!l || Dt(l)) ? ro(l || e) : En(1), a = cg(i, n, l) ? Qc(i) : En(0);
  let s = (o.left + a.x) / r.x, d = (o.top + a.y) / r.y, u = o.width / r.x, c = o.height / r.y;
  if (i && l) {
    const v = Et(i), f = Dt(l) ? Et(l) : l;
    let p = v, g = Mr(p);
    for (; g && f !== p; ) {
      const C = ro(g), y = g.getBoundingClientRect(), b = Wt(g), m = y.left + (g.clientLeft + parseFloat(b.paddingLeft)) * C.x, x = y.top + (g.clientTop + parseFloat(b.paddingTop)) * C.y;
      s *= C.x, d *= C.y, u *= C.x, c *= C.y, s += m, d += x, p = Et(g), g = Mr(p);
    }
  }
  return ri({
    width: u,
    height: c,
    x: s,
    y: d
  });
}
function ai(e) {
  return e.currentCSSZoom || 1;
}
function Mi(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ed(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - Mi(e, n), o = n.top + t.scrollTop;
  return {
    x: l,
    y: o
  };
}
function dg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: o
  } = e;
  const i = o === "fixed", r = en(l);
  if (l === r)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = En(1), d = 0, u = 0;
  const c = Mn(l);
  if ((c || !i) && (($l(l) !== "body" || Fi(r)) && (a = ba(l)), c)) {
    const f = ao(l);
    s = ro(l), d = f.x + l.clientLeft * s.x, u = f.y + l.clientTop * s.y;
  }
  const v = !c && !i ? ed(r, a) : En(0);
  return !Dt(l) && t && (s = En(ai(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - a.scrollLeft * (c ? s.x : 1) + d + v.x,
    y: n.y * s.y - a.scrollTop * (c ? s.y : 1) + u + v.y
  };
}
function fg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function pg(e) {
  const t = ba(e), n = e.ownerDocument.body || e, l = kn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = kn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + Mi(e);
  const r = -t.scrollTop;
  return Wt(n).direction === "rtl" && (i += kn(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: o,
    x: i,
    y: r
  };
}
const vg = 25;
function hg(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", o = Et(e), i = en(e), r = o.visualViewport;
  let a = i.clientWidth, s = i.clientHeight, d = 0, u = 0;
  if (r) {
    const p = !ya() || t === "fixed";
    l ? p || (d = -r.offsetLeft, u = -r.offsetTop) : (a = r.width, s = r.height, p && (d = r.offsetLeft, u = r.offsetTop));
  }
  const c = i.getBoundingClientRect(), v = Mi(i, c), f = o.document.compatMode === "BackCompat" ? a - i.clientWidth : i.clientWidth - i.offsetWidth * ai(i);
  if (v <= 0 && f > 0 && f / ai(i.ownerDocument.body || i) <= vg) {
    const p = Wt(i).scrollbarGutter;
    p && p !== "auto" && (a -= f);
  }
  return {
    width: a,
    height: s,
    x: d,
    y: u
  };
}
function mg(e, t) {
  const n = ao(e, !0, t === "fixed"), l = n.top + e.clientTop, o = n.left + e.clientLeft, i = ro(e), r = e.clientWidth * i.x, a = e.clientHeight * i.y, s = o * i.x, d = l * i.y;
  return {
    width: r,
    height: a,
    x: s,
    y: d
  };
}
function Rs(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = hg(e, n, t);
  else if (t === "document")
    l = pg(en(e));
  else if (Dt(t))
    l = mg(t, n);
  else {
    const o = Qc(e);
    l = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return ri(l);
}
function gg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = xl(e, [], !1).filter((a) => Dt(a) && !_l(a)), o = null;
  const i = Wt(e).position === "fixed";
  let r = i ? Zn(e) : e;
  for (; Dt(r) && !_l(r); ) {
    const a = Wt(r), s = ga(r), d = o ? o.position : i ? "fixed" : "";
    if (!s && (d === "fixed" || d === "absolute" && a.position === "static") ? l = l.filter((c) => c !== r) : o = a, qi(r)) {
      const c = xl(r, [], !1);
      l = l.filter((v) => !c.includes(v));
      break;
    }
    r = Zn(r);
  }
  return t.set(e, l), l;
}
function yg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: o
  } = e;
  const r = [...n === "clippingAncestors" ? qi(t) ? [] : gg(t, this._c) : [].concat(n), l], a = Rs(t, r[0], o);
  let s = a.top, d = a.right, u = a.bottom, c = a.left;
  for (let v = 1; v < r.length; v++) {
    const f = Rs(t, r[v], o);
    s = kn(f.top, s), d = Yn(f.right, d), u = Yn(f.bottom, u), c = kn(f.left, c);
  }
  return {
    width: d - c,
    height: u - s,
    x: c,
    y: s
  };
}
function bg(e) {
  const {
    width: t,
    height: n
  } = Zc(e);
  return {
    width: t,
    height: n
  };
}
function wg(e, t, n, l) {
  const o = Mn(t), i = en(t), r = n === "fixed", a = ao(e, !0, r, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = 0, u = 0;
  if ((o || !r) && (($l(t) !== "body" || Fi(i)) && (s = ba(t)), o)) {
    const f = ao(t, !0, r, t);
    d = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  o || (d = Mi(i));
  const c = !o && !r ? ed(i, s) : En(0), v = Dt(t) ? 1 : ai(l);
  return {
    x: (a.left + s.scrollLeft - d - c.x) / v,
    y: (a.top + s.scrollTop - u - c.y) / v,
    width: a.width / v,
    height: a.height / v
  };
}
function ir(e) {
  return Wt(e).position === "static";
}
function Fs(e, t) {
  if (!Mn(e) || Wt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return en(e) === n && (n = n.ownerDocument.body), n;
}
function td(e, t) {
  const n = Et(e);
  if (qi(e))
    return n;
  if (!Mn(e)) {
    let o = Zn(e);
    for (; o && !_l(o); ) {
      if (Dt(o) && !ir(o))
        return o;
      o = Zn(o);
    }
    return n;
  }
  let l = Fs(e, t);
  for (; l && ig(l) && ir(l); )
    l = Fs(l, t);
  return l && _l(l) && ir(l) && !ga(l) ? n : l || sg(e) || n;
}
const Cg = async function(e) {
  const t = this.getOffsetParent || td, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: wg(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function _g(e) {
  return Wt(e).direction === "rtl";
}
const xg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: dg,
  getDocumentElement: en,
  getClippingRect: yg,
  getOffsetParent: td,
  getElementRects: Cg,
  getClientRects: fg,
  getDimensions: bg,
  getScale: ro,
  isElement: Dt,
  isRTL: _g
};
function nd(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Sg(e, t, n) {
  let l = null, o;
  const i = en(e);
  function r() {
    var u;
    clearTimeout(o), (u = l) == null || u.disconnect(), l = null;
  }
  function a(u, c) {
    u === void 0 && (u = !1), c === void 0 && (c = 1), r();
    const v = e.getBoundingClientRect(), {
      left: f,
      top: p,
      width: g,
      height: C
    } = v;
    if (u || t(), !g || !C)
      return;
    const y = Eo(p), b = Eo(i.clientWidth - (f + g)), m = Eo(i.clientHeight - (p + C)), x = Eo(f), I = {
      rootMargin: -y + "px " + -b + "px " + -m + "px " + -x + "px",
      threshold: pa(0, c, 1) || 1
    };
    let T = !0;
    function j(E) {
      const ne = E[0].intersectionRatio;
      if (!nd(v, e.getBoundingClientRect()))
        return a();
      if (ne !== c) {
        if (!T)
          return a();
        ne ? a(!1, ne) : o = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      T = !1;
    }
    try {
      l = new IntersectionObserver(j, {
        ...I,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(j, I);
    }
    l.observe(e);
  }
  const s = Et(e), d = () => a(n);
  return s.addEventListener("resize", d), a(!0), () => {
    s.removeEventListener("resize", d), r();
  };
}
function kg(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: r = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = l, d = wa(e), u = o || i ? [...d ? xl(d) : [], ...t ? xl(t) : []] : [];
  u.forEach((R) => {
    o && R.addEventListener("scroll", n), i && R.addEventListener("resize", n);
  });
  const c = d && a ? Sg(d, n, i) : null;
  let v = -1, f = null, p = -1, g = -1, C = !1;
  r && (f = new ResizeObserver((R) => {
    let I = !1, T = !1;
    R.forEach((j) => {
      let {
        target: E,
        contentRect: ne
      } = j;
      if (E !== t) {
        I = !0, T = !0;
        return;
      }
      C && (C = !1, I = !0);
      const {
        width: ue,
        height: q
      } = ne;
      (ue !== p || q !== g) && (I = !0), p = ue, g = q;
    }), I && (f && t && (f.unobserve(t), cancelAnimationFrame(v), v = requestAnimationFrame(() => {
      var j;
      (j = f) == null || j.observe(t);
    }), C = T), n());
  }), d && !s && f.observe(d), t && f.observe(t));
  let y, b = null, m = !1;
  s && x();
  function x() {
    const R = ao(e);
    b && !nd(b, R) && n(), b = R, m || (y = requestAnimationFrame(x));
  }
  return n(), () => {
    var R;
    u.forEach((I) => {
      o && I.removeEventListener("scroll", n), i && I.removeEventListener("resize", n);
    }), c == null || c(), (R = f) == null || R.disconnect(), f = null, s && (m = !0, cancelAnimationFrame(y));
  };
}
const Eg = tg, Og = ng, qs = Ym, Ag = og, Pg = Qm, $g = Jm, Ig = lg, Tg = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), o = n ?? {}, i = {
    ...xg,
    ...o.platform,
    _c: l
  };
  return Gm(e, t, {
    ...o,
    platform: i
  });
};
function Rg(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Dr(e) {
  if (Rg(e)) {
    const t = e.$el;
    return ma(t) && $l(t) === "#comment" ? null : t;
  }
  return e;
}
function Fg(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Dr(Xe(e.element));
      return n == null ? {} : $g({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function ld(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ms(e, t) {
  const n = ld(e);
  return Math.round(t * n) / n;
}
function qg(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, o = P(() => {
    var T;
    return (T = Xe(n.open)) != null ? T : !0;
  }), i = P(() => Xe(n.middleware)), r = P(() => {
    var T;
    return (T = Xe(n.placement)) != null ? T : "bottom";
  }), a = P(() => {
    var T;
    return (T = Xe(n.strategy)) != null ? T : "absolute";
  }), s = P(() => {
    var T;
    return (T = Xe(n.transform)) != null ? T : !0;
  }), d = P(() => Dr(e.value)), u = P(() => Dr(t.value)), c = D(0), v = D(0), f = D(a.value), p = D(r.value), g = At({}), C = D(!1), y = P(() => {
    const T = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return T;
    const j = Ms(u.value, c.value), E = Ms(u.value, v.value);
    return s.value ? {
      ...T,
      transform: "translate(" + j + "px, " + E + "px)",
      ...ld(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: j + "px",
      top: E + "px"
    };
  });
  let b;
  function m() {
    if (d.value == null || u.value == null)
      return;
    const T = o.value;
    Tg(d.value, u.value, {
      middleware: i.value,
      placement: r.value,
      strategy: a.value
    }).then((j) => {
      c.value = j.x, v.value = j.y, f.value = j.strategy, p.value = j.placement, g.value = j.middlewareData, C.value = T !== !1;
    });
  }
  function x() {
    typeof b == "function" && (b(), b = void 0);
  }
  function R() {
    if (x(), l === void 0) {
      m();
      return;
    }
    if (d.value != null && u.value != null) {
      b = l(d.value, u.value, m);
      return;
    }
  }
  function I() {
    o.value || (C.value = !1);
  }
  return fe([i, r, a, o], m, {
    flush: "sync"
  }), fe([d, u], R, {
    flush: "sync"
  }), fe(o, I, {
    flush: "sync"
  }), kl() && co(x), {
    x: ol(c),
    y: ol(v),
    strategy: ol(f),
    placement: ol(p),
    middlewareData: ol(g),
    isPositioned: ol(C),
    floatingStyles: y,
    update: m
  };
}
const Mg = ["dir"], Dg = {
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
var Vg = /* @__PURE__ */ we({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Of({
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
    ...Dg
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = Gc(n.scope), { forwardRef: i, currentElement: r } = Fe(), a = sa(P(() => n.dir)), s = D(), d = D(), { width: u, height: c } = ih(d), v = P(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = P(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = P(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), g = P(() => ({
      padding: f.value,
      boundary: p.value.filter(Dm),
      altBoundary: p.value.length > 0
    })), C = P(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), y = P(() => [
      Eg({
        mainAxis: n.sideOffset + c.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && qs({
        ...g.value,
        ...C.value
      }),
      n.avoidCollisions && Og({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Ig() : void 0,
        ...g.value
      }),
      !n.prioritizePosition && n.avoidCollisions && qs({
        ...g.value,
        ...C.value
      }),
      Ag({
        ...g.value,
        apply: ({ elements: z, rects: Ce, availableWidth: Ae, availableHeight: lt }) => {
          const { width: Ke, height: Pe } = Ce.reference, He = z.floating.style;
          He.setProperty("--reka-popper-available-width", `${Ae}px`), He.setProperty("--reka-popper-available-height", `${lt}px`), He.setProperty("--reka-popper-anchor-width", `${Ke}px`), He.setProperty("--reka-popper-anchor-height", `${Pe}px`);
        }
      }),
      d.value && Fg({
        element: d.value,
        padding: n.arrowPadding
      }),
      Vm({
        arrowWidth: u.value,
        arrowHeight: c.value,
        dir: a.value
      }),
      n.hideWhenDetached && Pg({
        strategy: "referenceHidden",
        ...g.value
      })
    ]), b = D(!1);
    Xr(() => b.value = !0), Yr(() => b.value = !1);
    const m = P(() => n.present && !b.value ? n.reference ?? o.anchor.value : void 0), { floatingStyles: x, placement: R, isPositioned: I, middlewareData: T } = qg(m, s, {
      strategy: n.positionStrategy,
      placement: v,
      whileElementsMounted: (...z) => kg(...z, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: y
    }), j = P(() => Fr(R.value)[0]), E = P(() => Fr(R.value)[1]);
    ta(() => {
      I.value && l("placed");
    });
    const ne = P(() => {
      var Ce;
      const z = ((Ce = T.value.arrow) == null ? void 0 : Ce.centerOffset) !== 0;
      return n.hideShiftedArrow && z;
    });
    Kt(() => {
      r.value && s.value && (s.value.style.zIndex = window.getComputedStyle(r.value).zIndex);
    });
    const ue = P(() => x.value.position), q = P(() => x.value.left), L = P(() => x.value.top), A = P(() => I.value ? x.value.transform : "translate(0, -200%)"), ce = P(() => x.value.willChange), pe = P(() => {
      var z, Ce;
      return [(z = T.value.transformOrigin) == null ? void 0 : z.x, (Ce = T.value.transformOrigin) == null ? void 0 : Ce.y].join(" ");
    }), H = P(() => {
      var z;
      return !!((z = T.value.hide) != null && z.referenceHidden);
    }), M = P(() => {
      var z;
      return ((z = T.value.arrow) == null ? void 0 : z.x) ?? 0;
    }), X = P(() => {
      var z;
      return ((z = T.value.arrow) == null ? void 0 : z.y) ?? 0;
    });
    return Mm({
      placedSide: j,
      onArrowChange: (z) => d.value = z,
      arrowX: M,
      arrowY: X,
      shouldHideArrow: ne
    }), (z, Ce) => (w(), O("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: h(a),
      style: Qt({
        position: ue.value,
        left: q.value,
        top: L.value,
        transform: A.value,
        ...ce.value && { willChange: ce.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": pe.value,
        ...H.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? la([
      n.asChild,
      n.as,
      j.value,
      E.value,
      h(a),
      h(I),
      ...Object.values(z.$attrs),
      ...n.memoDependencies
    ], () => (w(), W(h($e), Oe({
      key: 0,
      ref: h(i)
    }, z.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": j.value,
      "data-align": E.value,
      dir: h(a),
      style: { animation: h(I) ? void 0 : "none" }
    }), {
      default: $(() => [re(z.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), Ce, 0) : (w(), W(h($e), Oe({
      key: 1,
      ref: h(i)
    }, z.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": j.value,
      "data-align": E.value,
      dir: h(a),
      style: { animation: h(I) ? void 0 : "none" }
    }), {
      default: $(() => [re(z.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, Mg));
  }
}), Lg = Vg, Bg = /* @__PURE__ */ we({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = D();
    return Rm({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, o) => re(l.$slots, "default");
  }
}), Ng = Bg;
function jg(e) {
  const t = D("inline"), n = D(!1), l = D(), o = P(() => t.value === "popper" && !n.value);
  let i;
  Kc({
    suppressHighlightScroll: o,
    onHighlightScrollRequest(d) {
      i = d;
    }
  });
  function r(d, u) {
    (l.value !== d || t.value !== u) && (n.value = !1, i = void 0), l.value = d, t.value = u;
  }
  function a(d) {
    if (l.value !== d || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = i;
    i = void 0, e.value && (u == null || u());
  }
  function s(d) {
    l.value === d && (l.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: r,
    onContentPlaced: a,
    onContentUnmount: s
  };
}
const [nl, Ug] = /* @__PURE__ */ at("ComboboxRoot");
var Hg = /* @__PURE__ */ we({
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
    var Ke, Pe, He;
    const l = e, o = n, { primitiveElement: i, currentElement: r } = Tn(), { multiple: a, disabled: s, ignoreFilter: d, resetSearchTermOnSelect: u, openOnFocus: c, openOnClick: v, dir: f, resetModelValueOnClear: p, highlightOnHover: g, loop: C, unmountOnHide: y } = Rn(l), b = sa(f), m = /* @__PURE__ */ cn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (a.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), x = /* @__PURE__ */ cn(l, "open", o, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), R = $c({
      open: () => x.value,
      modelValue: () => m.value
    });
    let I = !1;
    async function T(Ee) {
      var ve, Ie;
      I = Ee, x.value = Ee, X.value = "", Ee ? (await je(), I = !1, (ve = i.value) == null || ve.highlightSelected(), E.value = !0, q.value && ((Ie = ue.value) == null || Ie.focus())) : (E.value = !1, setTimeout(() => {
        !Ee && l.resetSearchTermOnBlur && j.trigger();
      }, 1));
    }
    const j = /* @__PURE__ */ Do(), E = D(!1), ne = D(!1), ue = D(), q = D(!0), L = D(), A = P(() => {
      var Ee;
      return ((Ee = i.value) == null ? void 0 : Ee.highlightedElement) ?? void 0;
    }), ce = jg(x);
    fe([x, A], ([Ee], [ve]) => {
      const Ie = i.value;
      Ie && (Ee ? !ve && !I && !A.value && Ie.getItems().length && Ie.highlightSelected() : A.value && (Ie.highlightedElement = null));
    });
    const pe = D(/* @__PURE__ */ new Map()), H = D(/* @__PURE__ */ new Map()), { contains: M } = Bv({ sensitivity: "base" }), X = D(""), z = P((Ee) => {
      if (!X.value || l.ignoreFilter || ne.value) return {
        count: pe.value.size,
        items: (Ee == null ? void 0 : Ee.items) ?? /* @__PURE__ */ new Map(),
        groups: (Ee == null ? void 0 : Ee.groups) ?? new Set(H.value.keys())
      };
      let ve = 0;
      const Ie = /* @__PURE__ */ new Map(), Ot = /* @__PURE__ */ new Set();
      for (const [ot, _] of pe.value) {
        const S = M(_, X.value);
        Ie.set(ot, S ? 1 : 0), S && ve++;
      }
      for (const [ot, _] of H.value) for (const S of _) if (Ie.get(S) > 0) {
        Ot.add(ot);
        break;
      }
      return {
        count: ve,
        items: Ie,
        groups: Ot
      };
    });
    function Ce() {
      const Ee = l.clearValue ? l.clearValue() : null;
      return a.value ? Array.isArray(Ee) ? Ee : [] : Ee;
    }
    const Ae = it();
    Ye(() => {
      var Ee, ve, Ie;
      Ae != null && Ae.exposed && (Ae.exposed.highlightItem = (Ee = i.value) == null ? void 0 : Ee.highlightItem, Ae.exposed.highlightFirstItem = (ve = i.value) == null ? void 0 : ve.highlightFirstItem, Ae.exposed.highlightSelected = (Ie = i.value) == null ? void 0 : Ie.highlightSelected);
    }), t({
      filtered: z,
      highlightedElement: A,
      highlightItem: (Ke = i.value) == null ? void 0 : Ke.highlightItem,
      highlightFirstItem: (Pe = i.value) == null ? void 0 : Pe.highlightFirstItem,
      highlightSelected: (He = i.value) == null ? void 0 : He.highlightSelected
    });
    const lt = Ug(Ec({
      modelValue: m,
      multiple: a,
      disabled: s,
      open: x,
      onOpenChange: T,
      ...ce,
      contentId: "",
      isUserInputted: E,
      isVirtual: ne,
      inputElement: ue,
      highlightedElement: A,
      onInputElementChange: (Ee) => ue.value = Ee,
      focusInputOnOpen: q,
      triggerElement: L,
      onTriggerElementChange: (Ee) => L.value = Ee,
      parentElement: r,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: j.on,
      allItems: pe,
      allGroups: H,
      filterSearch: X,
      filterState: z,
      ignoreFilter: d,
      openOnFocus: c,
      openOnClick: v,
      resetModelValueOnClear: p,
      getClearValue: Ce,
      unmountOnHide: y
    }, ["contentId"]));
    return Al("combobox", lt, l, r), (Ee, ve) => (w(), W(h(Ng), { scope: "combobox" }, {
      default: $(() => [N(h(ym), Oe({
        ref_key: "primitiveElement",
        ref: i
      }, Ee.$attrs, {
        modelValue: h(m),
        "onUpdate:modelValue": ve[0] || (ve[0] = (Ie) => tt(m) ? m.value = Ie : null),
        style: { pointerEvents: h(x) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: h(b),
        multiple: h(a),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: h(s),
        "highlight-on-hover": h(g),
        loop: h(C),
        by: l.by,
        onInvalid: ve[1] || (ve[1] = (Ie) => o("invalid", Ie)),
        onHighlight: ve[2] || (ve[2] = (Ie) => o("highlight", Ie))
      }), {
        default: $(() => [re(Ee.$slots, "default", Qn(Fn(h(R)())))]),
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
}), Kg = Hg, zg = /* @__PURE__ */ we({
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
    const { forwardRef: t } = Fe();
    return (n, l) => (w(), W(h(qm), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: $(() => [N(h($e), Oe({
        ref: h(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: $(() => [re(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), Wg = zg;
const [O1, Gg] = /* @__PURE__ */ at("ComboboxContent");
var Jg = /* @__PURE__ */ we({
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
    const n = e, l = t, { position: o } = Rn(n), i = nl(), r = Symbol("ComboboxContent");
    fe(o, (b) => i.onContentPositionChange(r, b), { immediate: !0 });
    const a = P(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: s, currentElement: d } = Fe();
    Oc(i, d), Ac(i, d);
    const u = aa(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([b, m]) => u.value = b && m), Nv();
    const c = P(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: m, ...x } = n;
        return x;
      } else return {};
    }), v = yc(c), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    Gg({ position: o });
    const p = D(!1);
    Ye(() => {
      var b;
      i.inputElement.value && (p.value = ((b = d.value) == null ? void 0 : b.contains(i.inputElement.value)) ?? !1, n.present && p.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), fe(() => n.present, async (b, m) => {
      var R, I;
      if (b) {
        !m && p.value && (await je(), n.present && i.focusInputOnOpen.value && ((R = i.inputElement.value) == null || R.focus()));
        return;
      }
      if (!m) return;
      const x = et();
      !x || !((I = d.value) != null && I.contains(x)) || (await je(), gt(i.triggerElement.value));
    }), $t(() => {
      i.onContentUnmount(r);
      const b = et();
      p.value && (!b || b === document.body) && gt(i.triggerElement.value);
    });
    function g(b) {
      var R, I;
      if ((R = i.parentElement.value) != null && R.contains(b)) return !0;
      const m = b instanceof Element ? b.closest("label") : null, x = m == null ? void 0 : m.control;
      return !!x && !!((I = i.parentElement.value) != null && I.contains(x));
    }
    const C = [], y = { placed: () => i.onContentPlaced(r) };
    return (b, m) => (w(), W(h(wm), { "as-child": "" }, {
      default: $(() => [N(h(qc), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: m[5] || (m[5] = Ge(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: m[6] || (m[6] = Ge(() => {
        }, ["prevent"]))
      }, {
        default: $(() => [N(h(Fc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: m[0] || (m[0] = (x) => h(i).onOpenChange(!1)),
          onFocusOutside: m[1] || (m[1] = (x) => {
            g(x.target) && x.preventDefault(), l("focusOutside", x);
          }),
          onInteractOutside: m[2] || (m[2] = (x) => l("interactOutside", x)),
          onEscapeKeyDown: m[3] || (m[3] = (x) => l("escapeKeyDown", x)),
          onPointerDownOutside: m[4] || (m[4] = (x) => {
            g(x.target) && x.preventDefault(), l("pointerDownOutside", x);
          })
        }, {
          default: $(() => [(w(), W(_i(h(o) === "popper" ? h(Lg) : h($e)), Oe({
            ...b.$attrs,
            ...h(v)
          }, {
            id: h(i).contentId,
            ref: h(s),
            scope: h(o) === "popper" ? "combobox" : void 0,
            "memo-dependencies": h(o) === "popper" ? C : void 0,
            "data-state": h(i).open.value ? "open" : "closed",
            "data-empty": a.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && a.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...h(o) === "popper" ? f : {}
            }
          }, Sf(h(o) === "popper" ? y : {})), {
            default: $(() => [re(b.$slots, "default")]),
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
}), Yg = Jg, Xg = /* @__PURE__ */ we({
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
    const n = e, o = Jv(n, t), { forwardRef: i } = Fe(), r = nl();
    wc(r, xi(), void 0, "content"), r.contentId || (r.contentId = dn(void 0, "reka-combobox-content"));
    const a = P(() => r.open.value || !!n.forceMount);
    return (s, d) => (w(), W(h(ho), {
      present: e.forceMount || h(r).open.value,
      "force-mount": e.forceMount || !h(r).unmountOnHide.value
    }, {
      default: $(({ present: u }) => [wt(N(Yg, Oe({
        ...h(o),
        ...s.$attrs
      }, {
        ref: h(i),
        present: h(r).unmountOnHide.value || u,
        "layer-present": (h(r).unmountOnHide.value || u) && a.value
      }), {
        default: $(() => [re(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Rt, h(r).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Zg = Xg;
const [od, Qg] = /* @__PURE__ */ at("ComboboxGroup");
var ey = /* @__PURE__ */ we({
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
    const t = e, n = dn(void 0, "reka-combobox-group"), l = nl(), o = P(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), i = Qg({
      id: n,
      labelId: ""
    });
    return Ye(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), $t(() => {
      l.allGroups.value.delete(n);
    }), (r, a) => (w(), W(h(km), Oe({
      id: h(n),
      "aria-labelledby": h(i).labelId
    }, t, { hidden: o.value ? void 0 : !0 }), {
      default: $(() => [re(r.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), ty = ey, ny = /* @__PURE__ */ we({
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
    const n = e, l = t, o = nl(), i = Pc(o), r = Ti(), { primitiveElement: a, currentElement: s } = Tn(), d = /* @__PURE__ */ cn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (E) => o.focusInputOnOpen.value = E, { immediate: !0 }), Ye(() => {
      s.value && o.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: c, shouldDeferInput: v, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: g } = hc((E) => {
      const ne = E.target;
      ne && (E.data !== "" || ne.value !== u) && y(ne.value);
    });
    function C(E) {
      c.value || (E.preventDefault(), o.open.value || o.onOpenChange(!0));
    }
    function y(E) {
      u = void 0, o.open.value ? o.filterSearch.value = E : (o.onOpenChange(!0), je(() => {
        E && (o.filterSearch.value = E, r.highlightFirstItem());
      }));
    }
    function b(E) {
      v.value || y(E.target.value);
    }
    function m() {
      o.openOnFocus.value && !o.open.value && o.onOpenChange(!0);
    }
    function x(E) {
      var L, A;
      if (!o.open.value) return;
      const ne = E.relatedTarget;
      if (!ne) return;
      const ue = (L = o.parentElement.value) == null ? void 0 : L.contains(ne), q = (A = document.getElementById(o.contentId)) == null ? void 0 : A.contains(ne);
      !ue && !q && requestAnimationFrame(() => {
        var H, M;
        if (!o.open.value) return;
        const ce = document.activeElement;
        !((H = o.parentElement.value) != null && H.contains(ce)) && !((M = document.getElementById(o.contentId)) != null && M.contains(ce)) && o.onOpenChange(!1);
      });
    }
    function R() {
      o.openOnClick.value && !o.open.value && o.onOpenChange(!0);
    }
    function I() {
      const E = o.modelValue.value;
      return n.displayValue ? n.displayValue(E) : !o.multiple.value && E != null && typeof E != "object" ? E.toString() : "";
    }
    const T = P(() => {
      if (o.resetSearchTermOnSelect.value && !o.isUserInputted.value) return I();
    });
    function j(E = I()) {
      u = E, d.value = E, je(() => {
        d.value = d.value;
      });
    }
    return o.onResetSearchTerm(() => {
      j();
    }), fe(o.modelValue, () => {
      !c.value && T.value !== void 0 && j(T.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([T, c], ([E, ne]) => {
      ne || E === void 0 || u === void 0 || E !== u && d.value === u && j(E);
    }), fe(o.filterState, (E, ne) => {
      !o.isVirtual.value && ne.count === 0 && r.highlightFirstItem();
    }), (E, ne) => {
      var ue;
      return w(), W(h(_m), {
        ref_key: "primitiveElement",
        ref: a,
        modelValue: h(d),
        "onUpdate:modelValue": ne[0] || (ne[0] = (q) => tt(d) ? d.value = q : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": h(o).open.value,
        "aria-controls": h(o).open.value ? h(i) : void 0,
        "aria-activedescendant": h(o).open.value ? (ue = h(r).highlightedElement.value) == null ? void 0 : ue.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: R,
        onInput: b,
        onKeydown: vt(C, ["down", "up"]),
        onFocus: m,
        onBlur: x,
        onCompositionstart: h(f),
        onCompositionupdate: h(p),
        onCompositionend: h(g)
      }, {
        default: $(() => [re(E.$slots, "default")]),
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
}), ly = ny, oy = /* @__PURE__ */ we({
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
    const n = e, l = t, o = dn(void 0, "reka-combobox-item"), i = nl(), r = od(null), { primitiveElement: a, currentElement: s } = Tn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const d = P(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const u = i.filterState.value.items.get(o);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Ye(() => {
      var c, v, f;
      i.allItems.value.set(o, n.textValue || ((c = s.value) == null ? void 0 : c.textContent) || ((v = s.value) == null ? void 0 : v.innerText));
      const u = r == null ? void 0 : r.id;
      u && (i.allGroups.value.has(u) ? (f = i.allGroups.value.get(u)) == null || f.add(o) : i.allGroups.value.set(u, /* @__PURE__ */ new Set([o])));
    }), $t(() => {
      var u;
      i.allItems.value.delete(o), r != null && r.id && ((u = i.allGroups.value.get(r.id)) == null || u.delete(o));
    }), (u, c) => d.value ? la([
      d.value,
      h(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (w(), W(h($m), Oe({ key: 0 }, n, {
      id: h(o),
      ref_key: "primitiveElement",
      ref: a,
      disabled: h(i).disabled.value || e.disabled,
      onSelect: c[0] || (c[0] = (v) => {
        var f;
        l("select", v), !v.defaultPrevented && (!h(i).multiple.value && !e.disabled && !h(i).disabled.value ? (v.preventDefault(), h(i).onOpenChange(!1), h(i).modelValue.value = n.value) : h(i).multiple.value && ((f = h(i).inputElement.value) == null || f.focus()));
      })
    }), {
      default: $((v) => [re(u.$slots, "default", Qn(Fn(v)), () => [xe(te(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), c, 1) : Q("v-if", !0);
  }
}), iy = oy, ry = /* @__PURE__ */ we({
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
    return (n, l) => (w(), W(h(Tm), Qn(Fn(t)), {
      default: $(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ay = ry, sy = /* @__PURE__ */ we({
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
    Fe();
    const n = od({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = dn(void 0, "reka-combobox-group-label")), Sc(n, "labelId"), (l, o) => (w(), W(h($e), Oe(t, { id: h(n).labelId }), {
      default: $(() => [re(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), uy = sy, cy = /* @__PURE__ */ we({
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
    return (n, l) => (w(), W(h(Lc), Qn(Fn(t)), {
      default: $(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), dy = cy, fy = /* @__PURE__ */ we({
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
    const t = e, n = tl(), { forwardRef: l, currentElement: o } = Fe(), i = nl(), r = Pc(i), a = P(() => t.disabled || i.disabled.value || !1);
    Ye(() => {
      o.value && i.onTriggerElementChange(o.value);
    });
    function s(d) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (d.preventDefault(), i.inputElement.value.focus());
    }
    return (d, u) => (w(), W(h($e), Oe(t, {
      ref: h(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": h(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": h(i).open.value,
      "aria-controls": h(i).open.value ? h(r) : void 0,
      "data-state": h(i).open.value ? "open" : "closed",
      disabled: h(qn)(a.value, t.as, t.asChild),
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      onClick: u[0] || (u[0] = (c) => h(i).onOpenChange(!h(i).open.value)),
      onKeydown: vt(s, ["down", "up"])
    }), {
      default: $(() => [re(d.$slots, "default")]),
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
}), py = fy;
function vy(e) {
  const t = Ol({ nonce: D() });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var hy = /* @__PURE__ */ we({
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
    const t = e, { forwardRef: n } = Fe(), { nonce: l } = Rn(t), o = vy(l), i = nl();
    return (r, a) => (w(), O(de, null, [N(h($e), Oe({
      ...r.$attrs,
      ...t
    }, {
      ref: h(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: h(i).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: $(() => [re(r.$slots, "default")]),
      _: 3
    }, 16, ["style"]), N(h($e), {
      as: "style",
      nonce: h(o)
    }, {
      default: $(() => [...a[0] || (a[0] = [xe(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), my = hy;
const [gy, A1] = /* @__PURE__ */ at("CheckboxGroupRoot"), [yy, P1] = /* @__PURE__ */ at("FieldRoot");
var by = /* @__PURE__ */ we({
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
    return Fe(), (n, l) => (w(), W(h($e), Oe(t, { onMousedown: l[0] || (l[0] = (o) => {
      !o.defaultPrevented && o.detail > 1 && o.preventDefault();
    }) }), {
      default: $(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), wy = by;
function Ca(e) {
  return e === "indeterminate";
}
function id(e) {
  return Ca(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function rd(e, t) {
  let n = 0;
  for (const l of e) Cn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Cy(e, t, n, l) {
  const o = e.filter((r) => !n(r)), i = t.filter((r) => !Cn(o, r));
  if (rd(e, t) !== !0) {
    const r = [...t];
    for (const a of o) {
      if (!Gn(l) && r.length >= l) break;
      Cn(r, a) || r.push(a);
    }
    if (r.length !== t.length) return r;
  }
  return i;
}
function ad(e, t, n) {
  const l = e.modelValue !== void 0;
  let o = !1;
  const i = /* @__PURE__ */ cn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !o
  });
  return l ? i : (fe(i, (r) => {
    o = !1, e.modelValue !== void 0 && Re(r) !== Re(e.modelValue) && (o = !0, i.value = e.modelValue);
  }, { flush: "post" }), P({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (r) => i.value = r
  }));
}
const [_y, xy] = /* @__PURE__ */ at("CheckboxRoot");
let Sy = 0;
var ky = /* @__PURE__ */ we({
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
    const n = e, l = t, { forwardRef: o, currentElement: i } = Fe(), r = gy(null), a = P(() => !!(r && n.parent)), s = () => !!(r != null && r.allValues.value && !n.parent), d = At(s() ? dn(void 0, "reka-checkbox") : void 0), u = yy(null), c = ad(n, l, n.defaultValue ?? n.falseValue), v = P(() => {
      const H = r == null ? void 0 : r.max.value;
      if (Gn(H) || a.value) return !1;
      const M = r.modelValue.value ?? [];
      return !Cn(M, n.value) && M.length >= H;
    }), f = P(() => !!(r != null && r.disabled.value || n.disabled || u != null && u.disabled.value)), p = P(() => f.value || v.value), g = { value: !!u && !r }, C = P(() => n.id ?? (g.value ? u == null ? void 0 : u.fieldId.value : d.value)), y = P(() => n.name ?? (u == null ? void 0 : u.name.value)), b = P(() => u ? n.required || u.required.value : n.required), m = P(() => Sn(c.value, n.trueValue)), x = P(() => Gn(r == null ? void 0 : r.modelValue.value) ? c.value === "indeterminate" ? "indeterminate" : m.value : a.value ? rd(r.allValues.value ?? [], r.modelValue.value) : Cn(r.modelValue.value, n.value));
    function R(H) {
      if (p.value) return;
      const M = typeof H == "boolean" ? H : void 0;
      if (M !== void 0 && x.value === M) return;
      const X = M ?? x.value !== !0;
      if (Gn(r == null ? void 0 : r.modelValue.value))
        c.value === "indeterminate" ? c.value = M === !1 ? n.falseValue : n.trueValue : c.value = m.value ? n.falseValue : n.trueValue;
      else {
        let z = [...r.modelValue.value || []];
        if (a.value) {
          const Ce = A().filter((Pe) => Pe.disabled()), Ae = (Pe) => Ce.some((He) => Sn(He.value(), Pe)), lt = r.allValues.value ?? [], Ke = Cy(lt, z, Ae, r.max.value);
          if (M === !0 && Ke.length <= z.length) return;
          z = M === !1 && x.value !== !0 ? z.filter((Pe) => Ae(Pe) || !Cn(lt, Pe)) : Ke;
        } else if (Cn(z, n.value)) {
          const Ce = z.findIndex((Ae) => Sn(Ae, n.value));
          z.splice(Ce, 1);
        } else z.push(n.value);
        r.modelValue.value = z;
      }
      g.value && (u == null || u.handleControlInput({ value: X }));
    }
    g.value && fe(x, (H) => {
      u == null || u.reportControlState({ filled: H === !0 });
    });
    const I = ua(i), T = bc(), j = xi(), E = P(() => {
      var H;
      if (!j["aria-label"])
        return C.value && i.value ? (H = document.querySelector(`[for="${C.value}"]`)) == null ? void 0 : H.innerText : void 0;
    });
    function ne() {
      const H = (M, X) => [M, X].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": H(j["aria-labelledby"], g.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": H(j["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": j["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function ue() {
      u == null || u.handleControlFocus();
    }
    function q() {
      g.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let L;
    Ye(() => {
      g.value && (L = u == null ? void 0 : u.registerControl({
        id: () => C.value,
        element: () => i.value,
        getValue: () => x.value,
        required: () => n.required,
        isFilled: (H) => H === !0
      }));
    }), Pt(() => L == null ? void 0 : L());
    function A() {
      const H = r.allValues.value ?? [];
      return [...r.items].filter((M) => Cn(H, M.value()));
    }
    const ce = P(() => a.value && A().map((H) => H.id()).filter(Boolean).join(" ") || void 0);
    if (r) {
      const H = r.items, M = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => C.value
      };
      let X = d.value;
      Ye(() => {
        s() && H.add(M);
      }), fe(s, (z) => {
        z ? (X ?? (X = `reka-checkbox-late-${++Sy}`), d.value = X, H.add(M)) : (d.value = void 0, H.delete(M));
      }), Pt(() => H.delete(M));
    }
    const pe = xy({
      disabled: f,
      state: x
    });
    return Al("checkbox", pe, n, i, R), (H, M) => {
      var X, z, Ce;
      return w(), O(de, null, [(w(), W(_i((X = h(r)) != null && X.rovingFocus.value ? h(r).RovingFocusItem : h($e)), Oe({
        ...(z = h(u)) == null ? void 0 : z.dataAttributes.value,
        "aria-controls": ce.value,
        ...H.$attrs,
        ...h(T),
        ...ne()
      }, {
        id: C.value,
        ref: h(o),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": h(Ca)(x.value) ? "mixed" : x.value,
        "aria-required": b.value,
        "aria-label": H.$attrs["aria-label"] || E.value,
        "data-state": h(id)(x.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: h(qn)(f.value, n.as, n.asChild),
        focusable: (Ce = h(r)) != null && Ce.rovingFocus.value ? !f.value : void 0,
        onKeydown: vt(Ge(() => {
        }, ["prevent"]), ["enter"]),
        onClick: R,
        onFocus: ue,
        onBlur: q
      }), {
        default: $(() => [re(H.$slots, "default", {
          modelValue: h(c),
          state: x.value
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
      ])), !h(r) && y.value && h(I) ? (w(), W(h(fa), Oe({
        key: 0,
        type: "checkbox",
        checked: !!x.value,
        name: y.value,
        value: e.value,
        disabled: f.value,
        required: b.value
      }, h(T)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Q("v-if", !0)], 64);
    };
  }
}), sd = ky, Ey = /* @__PURE__ */ we({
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
    const { forwardRef: t } = Fe(), n = _y();
    return (l, o) => (w(), W(h(ho), { present: e.forceMount || h(Ca)(h(n).state.value) || h(n).state.value === !0 }, {
      default: $(() => [N(h($e), Oe({
        ref: h(t),
        "data-state": h(id)(h(n).state.value),
        "data-disabled": h(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: $(() => [re(l.$slots, "default")]),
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
}), ud = Ey, Oy = /* @__PURE__ */ we({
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
    const t = e, { forwardRef: n, currentElement: l } = Fe(), o = D(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', r = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function a() {
      var v;
      const s = l.value;
      if (!s || typeof s.matches != "function") {
        o.value = !1;
        return;
      }
      const d = ((v = s.textContent) == null ? void 0 : v.trim()) ?? "", u = s.matches(r) || !!s.querySelector(r), c = s.matches(i) || !!s.querySelector(i);
      o.value = !u && !c && (d === "" || d === "…" || d === "...");
    }
    return Ye(a), xv(l, a, {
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
    }), (s, d) => (w(), W(h($e), Oe(t, {
      ref: h(n),
      "data-type": "ellipsis",
      "aria-hidden": o.value ? !0 : void 0
    }), {
      default: $(() => [re(s.$slots, "default", {}, () => [d[0] || (d[0] = xe("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Ay = Oy;
const [Il, Py] = /* @__PURE__ */ at("PaginationRoot");
var $y = /* @__PURE__ */ we({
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
    const n = e, l = t, o = tl(), i = xi(), r = P(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? o("paginationLabel") : void 0), { siblingCount: a, disabled: s, showEdges: d } = Rn(n);
    Fe();
    let u;
    const c = /* @__PURE__ */ cn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (p) => p !== u
    }), v = P(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = P({
      get: () => n.clampPage ? Xi(c.value, 1, v.value) : c.value,
      set(p) {
        c.value = Xi(p, 1, v.value);
      }
    });
    return fe([
      () => n.clampPage,
      c,
      v
    ], ([p, g, C]) => {
      const y = Xi(g, 1, C);
      !p || g === y || (u = y, l("update:page", y), c.value = y, je(() => u = void 0));
    }, { immediate: !0 }), Py({
      page: f,
      onPageChange(p) {
        f.value = p;
      },
      pageCount: v,
      siblingCount: a,
      disabled: s,
      showEdges: d
    }), (p, g) => (w(), W(h($e), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": r.value
    }, {
      default: $(() => [re(p.$slots, "default", {
        page: f.value,
        pageCount: v.value
      })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label"
    ]));
  }
}), Iy = $y, Ty = /* @__PURE__ */ we({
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
    const t = e, n = tl(), l = Il();
    Fe();
    const o = P(() => l.page.value === 1 || l.disabled.value);
    return (i, r) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(1))
    }), {
      default: $(() => [re(i.$slots, "default", {}, () => [r[1] || (r[1] = xe("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Ry = Ty, Fy = /* @__PURE__ */ we({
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
    const t = e, n = tl(), l = Il();
    Fe();
    const o = P(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (i, r) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).pageCount.value))
    }), {
      default: $(() => [re(i.$slots, "default", {}, () => [r[1] || (r[1] = xe("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), qy = Fy;
function gn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (l, o) => o + e);
}
function My(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const Oo = "ellipsis";
function Dy(e, t, n, l) {
  const i = t, r = Math.max(e - n, 1), a = Math.min(e + n, i);
  if (l) {
    const d = Math.min(2 * n + 5, t) - 2, u = r > 3 && Math.abs(i - d - 1 + 1) > 2 && Math.abs(r - 1) > 2, c = a < i - 2 && Math.abs(i - d) > 2 && Math.abs(i - a) > 2;
    if (!u && c)
      return [
        ...gn(1, d),
        Oo,
        i
      ];
    if (u && !c) {
      const f = gn(i - d + 1, i);
      return [
        1,
        Oo,
        ...f
      ];
    }
    if (u && c) {
      const f = gn(r, a);
      return [
        1,
        Oo,
        ...f,
        Oo,
        i
      ];
    }
    return gn(1, i);
  } else {
    const s = n * 2 + 1;
    return t < s ? gn(1, i) : e <= n + 1 ? gn(1, s) : t - e <= n ? gn(t - s + 1, i) : gn(r, a);
  }
}
var Vy = /* @__PURE__ */ we({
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
    Fe();
    const n = Il(), l = P(() => My(Dy(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (o, i) => (w(), W(h($e), Qn(Fn(t)), {
      default: $(() => [re(o.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), Ly = Vy, By = /* @__PURE__ */ we({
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
    const t = e, n = tl();
    Fe();
    const l = Il(), o = P(() => l.page.value === t.value), i = P(() => l.disabled.value);
    return (r, a) => (w(), W(h($e), Oe(t, {
      "data-type": "page",
      "aria-label": h(n)("paginationPage", { page: e.value }),
      "aria-current": o.value ? "page" : void 0,
      "data-selected": o.value ? "true" : void 0,
      disabled: h(qn)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (s) => !i.value && h(l).onPageChange(e.value))
    }), {
      default: $(() => [re(r.$slots, "default", {}, () => [xe(te(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Ny = By, jy = /* @__PURE__ */ we({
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
    const t = e, n = tl();
    Fe();
    const l = Il(), o = P(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (i, r) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value + 1))
    }), {
      default: $(() => [re(i.$slots, "default", {}, () => [r[1] || (r[1] = xe("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Uy = jy, Hy = /* @__PURE__ */ we({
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
    const t = e, n = tl();
    Fe();
    const l = Il(), o = P(() => l.page.value <= 1 || l.disabled.value);
    return (i, r) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value - 1))
    }), {
      default: $(() => [re(i.$slots, "default", {}, () => [r[1] || (r[1] = xe("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Ky = Hy;
const so = 100, [zy, Wy] = /* @__PURE__ */ at("ProgressRoot"), si = (e) => typeof e == "number";
function Gy(e, t) {
  return Gn(e) || si(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${so} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function Jy(e) {
  return si(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${so}\`.`), so);
}
var Yy = /* @__PURE__ */ we({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: so
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => si(e) ? `${Math.round(e / t * so)}%` : void 0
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
    Fe();
    const o = /* @__PURE__ */ cn(n, "modelValue", l), i = P(() => Jy(n.max)), r = P(() => Gy(o.value, i.value));
    Kt(() => {
      i.value !== n.max && l("update:max", i.value);
    }), ta(() => {
      r.value !== o.value && (o.value = r.value);
    });
    const a = P(() => Gn(r.value) ? "indeterminate" : r.value === i.value ? "complete" : "loading");
    return Wy({
      modelValue: r,
      max: i,
      progressState: a
    }), (s, d) => {
      var u;
      return w(), W(h($e), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": i.value,
        "aria-valuemin": 0,
        "aria-valuenow": si(r.value) ? r.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, r.value, i.value),
        "aria-label": e.getValueLabel(r.value, i.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": r.value ?? void 0,
        "data-max": i.value
      }, {
        default: $(() => [re(s.$slots, "default", { modelValue: r.value })]),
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
}), Xy = Yy, Zy = /* @__PURE__ */ we({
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
    const t = e, n = zy();
    return Fe(), (l, o) => {
      var i;
      return w(), W(h($e), Oe(t, {
        "data-state": h(n).progressState.value,
        "data-value": ((i = h(n).modelValue) == null ? void 0 : i.value) ?? void 0,
        "data-max": h(n).max.value
      }), {
        default: $(() => [re(l.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), Qy = Zy;
const [eb, tb] = /* @__PURE__ */ at("SwitchRoot");
var nb = /* @__PURE__ */ we({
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
    const n = e, l = t, { disabled: o } = Rn(n), i = ad(n, l, n.defaultValue ?? n.falseValue), r = P(() => i.value === n.trueValue);
    function a() {
      o.value || (i.value = r.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: d } = Fe(), u = ua(d), c = bc(), v = P(() => {
      var p;
      return n.id && d.value ? (p = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : p.innerText : void 0;
    }), f = tb({
      checked: r,
      toggleCheck: a,
      disabled: o
    });
    return Al("switch", f, n, d), (p, g) => (w(), O(de, null, [N(h($e), Oe({
      id: e.id,
      ref: h(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": p.$attrs["aria-label"] || v.value,
      "aria-checked": r.value,
      "aria-required": e.required,
      "data-state": r.value ? "checked" : "unchecked",
      "data-disabled": h(o) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: h(qn)(h(o), n.as, n.asChild)
    }, {
      ...h(c),
      ...p.$attrs
    }, {
      onClick: a,
      onKeydown: vt(Ge(a, ["prevent"]), ["enter"])
    }), {
      default: $(() => [re(p.$slots, "default", {
        modelValue: h(i),
        checked: r.value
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
    ]), h(u) && e.name ? (w(), W(h(fa), Oe({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: h(o),
      required: e.required,
      value: e.value,
      checked: r.value
    }, h(c)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : Q("v-if", !0)], 64));
  }
}), lb = nb, ob = /* @__PURE__ */ we({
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
    const t = eb();
    return Fe(), (n, l) => (w(), W(h($e), {
      "data-state": h(t).checked.value ? "checked" : "unchecked",
      "data-disabled": h(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: $(() => [re(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), ib = ob;
const rb = { class: "lab-choice" }, ab = { key: 0 }, _a = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ St({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue");
    return (n, l) => (w(), O("label", rb, [
      e.kind === "switch" ? (w(), W(h(lb), Oe({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (o) => t.value = o)
      }, n.$attrs), {
        default: $(() => [
          N(h(ib))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (w(), W(h(sd), Oe({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (o) => t.value = o)
      }), {
        default: $(() => [
          N(h(ud), null, {
            default: $(() => [
              e.mixed ? (w(), O("span", ab, "−")) : (w(), W(Le, {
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
      re(n.$slots, "default")
    ]));
  }
}), rr = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), ar = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), sb = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], ub = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, We = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: ar.tone },
    variant: { default: ar.variant },
    size: { default: ar.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (w(), O("button", {
      type: e.type,
      class: Qe(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (w(), O("span", ub)) : re(t.$slots, "icon", { key: 1 }),
      re(t.$slots, "default")
    ], 10, sb));
  }
}, cb = ["role"], db = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, fb = ["stroke"], pb = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, vb = {
  key: 1,
  d: "m79 56 10 10"
}, cd = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (w(), O("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      re(t.$slots, "icon", {}, () => [
        (w(), O("svg", db, [
          n[1] || (n[1] = lp('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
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
            e.error ? (w(), O("path", pb)) : (w(), O("path", vb))
          ], 8, fb)
        ]))
      ]),
      V("strong", null, te(e.title), 1),
      re(t.$slots, "default")
    ], 8, cb));
  }
}, hb = ["multiple", "accept"], mb = { key: 0 }, gb = { key: 1 }, yb = {
  key: 0,
  role: "alert"
}, bb = ["data-state"], wb = ["src", "onError"], Cb = { class: "between" }, _b = { role: "status" }, xb = { dir: "ltr" }, Sb = {
  key: 2,
  class: "row"
}, kb = {
  key: 2,
  role: "status"
}, Eb = { key: 3 }, Ob = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: rr.automatic },
    maxFiles: { type: Number, default: rr.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: rr.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = D([]), i = D(), r = D(!1), a = D(!1), s = D([]);
    let d = 0;
    const u = {
      ready: "آماده",
      sending: "در حال ارسال",
      paused: "متوقف",
      failed: "ارتباط قطع شد",
      done: "تکمیل شد",
      cancelled: "لغو شد"
    }, c = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    function v(y) {
      if (r.value = !1, s.value = [], n.single && y.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], i.value.value = "";
        return;
      }
      for (const b of y) {
        const m = b.name.lastIndexOf("."), R = (n.extensions ? m > 0 && n.extensions.split(",").includes(b.name.slice(m).toLowerCase()) : c.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : o.value.some(
          (I) => I.file.name === b.name && I.file.size === b.size && I.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && o.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (R) {
          s.value.push(b.name + " · " + R);
          continue;
        }
        if (n.single) for (const I of o.value) p(I);
        o.value.push({
          id: ++d,
          file: b,
          url: !n.single && b.type.startsWith("image/") ? URL.createObjectURL(b) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && g(o.value.at(-1));
      }
      i.value.value = "";
    }
    function f(y) {
      URL.revokeObjectURL(y.url), y.url = null;
    }
    function p(y) {
      var b;
      (b = y.controller) == null || b.abort(), y.url && URL.revokeObjectURL(y.url), o.value = o.value.filter((m) => m.id !== y.id);
    }
    async function g(y) {
      if (y.state === "cancelled" && (y.percent = 0), y.state = "sending", n.preview) return;
      const b = new AbortController();
      y.controller = b;
      try {
        if (n.upload && await n.upload(y.file, {
          signal: b.signal,
          destination: y.destination,
          progress: (m) => {
            b.signal.aborted || (y.percent = Math.max(0, Math.min(100, m)));
          }
        }), b.signal.aborted) return;
        y.percent = 100, y.state = "done", l("complete", y.file, y.destination);
      } catch {
        b.signal.aborted || (y.state = "failed");
      }
    }
    const C = n.preview && setInterval(() => {
      for (const y of o.value)
        if (y.state === "sending") {
          if (a.value && y.percent >= 30) {
            y.state = "failed", a.value = !1;
            continue;
          }
          y.percent = Math.min(y.percent + 5, 100), y.percent === 100 && (y.state = "done", l("complete", y.file, y.destination));
        }
    }, 180);
    return $t(() => {
      clearInterval(C), o.value.forEach((y) => {
        var b;
        (b = y.controller) == null || b.abort(), y.url && URL.revokeObjectURL(y.url);
      });
    }), (y, b) => (w(), O("div", {
      class: Qe(["upload-demo", { single: e.single }])
    }, [
      V("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: i,
        accept: e.extensions || c.join(","),
        onChange: b[0] || (b[0] = (m) => v(m.target.files))
      }, null, 40, hb),
      V("button", {
        type: "button",
        class: Qe(["upload-zone", { over: r.value }]),
        onClick: b[1] || (b[1] = (m) => i.value.click()),
        onDragover: b[2] || (b[2] = Ge((m) => r.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (m) => r.value = !1),
        onDrop: b[4] || (b[4] = Ge((m) => v(m.dataTransfer.files), ["prevent"]))
      }, [
        N(cd, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (w(), O("small", mb, "هر فایل تا " + te(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (w(), O("small", gb, "تا " + te(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + te(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (w(), O("div", yb, [
        (w(!0), O(de, null, Ve(s.value, (m, x) => (w(), O("p", { key: x }, [
          V("bdi", null, te(m), 1)
        ]))), 128))
      ])) : Q("", !0),
      (w(!0), O(de, null, Ve(o.value, (m) => (w(), O("article", {
        key: m.id,
        "data-state": m.state
      }, [
        m.url ? (w(), O("img", {
          key: 0,
          src: m.url,
          alt: "",
          onError: (x) => f(m)
        }, null, 40, wb)) : (w(), W(Le, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        V("div", null, [
          V("bdi", null, te(m.file.name), 1),
          N(h(Xy), {
            "model-value": m.percent,
            "aria-label": m.file.name
          }, {
            default: $(() => [
              N(h(Qy), {
                style: Qt({ width: m.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          V("div", Cb, [
            V("small", _b, te(u[m.state]) + " · " + te(m.percent.toLocaleString("fa")) + "٪", 1),
            V("small", xb, te(m.file.size >= 1048576 ? (m.file.size / 1048576).toFixed(1) + "M" : Math.ceil(m.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? Q("", !0) : (w(), O("div", Sb, [
          m.state === "sending" ? (w(), W(We, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (x) => {
              var R;
              (R = m.controller) == null || R.abort(), m.state = "paused";
            }
          }, {
            default: $(() => [...b[6] || (b[6] = [
              xe("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : m.state !== "done" ? (w(), W(We, {
            key: 1,
            size: "sm",
            onClick: (x) => g(m)
          }, {
            default: $(() => [
              xe(te({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[m.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : Q("", !0),
          ["paused", "sending"].includes(m.state) ? (w(), W(We, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (x) => {
              var R;
              (R = m.controller) == null || R.abort(), m.state = "cancelled", m.percent = 0;
            }
          }, {
            default: $(() => [...b[7] || (b[7] = [
              xe("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (w(), W(We, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + m.file.name,
            onClick: (x) => p(m)
          }, {
            icon: $(() => [
              N(Le, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, bb))), 128)),
      e.preview && !e.automatic ? (w(), W(_a, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": b[5] || (b[5] = (m) => a.value = m)
      }, {
        default: $(() => [...b[8] || (b[8] = [
          xe("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : Q("", !0),
      e.automatic && o.value.some((m) => m.state === "sending") ? (w(), O("small", kb, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : Q("", !0),
      e.preview && !e.automatic ? (w(), O("small", Eb, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : Q("", !0)
    ], 2));
  }
}, Vl = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
});
function zn(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Ab = {
  key: 0,
  class: "lab-caption"
}, Pb = ["disabled", "onClick"], $b = ["disabled"], Ib = { key: 0 }, Tb = { key: 1 }, Rb = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Di = {
  __name: "ComboBox",
  props: /* @__PURE__ */ St({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: Vl.searchable },
    multiple: { type: Boolean, default: Vl.multiple },
    grouped: { type: Boolean, default: Vl.grouped },
    clearable: { type: Boolean, default: Vl.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: Vl.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ St(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = D(), o = D(document.documentElement.dir || "rtl"), i = D(!1), r = D(!1);
    Ye(() => {
      var y, b, m, x;
      o.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!((b = (y = l.value) == null ? void 0 : y.$el) != null && b.closest(".page-size")), r.value = !!((x = (m = l.value) == null ? void 0 : m.$el) != null && x.closest("dialog"));
    });
    const a = Mt(e, "modelValue"), s = t, d = D(""), u = P(
      () => n.options.map(
        (y) => typeof y == "string" ? { label: y, value: y } : y
      )
    ), c = P(
      () => n.multiple ? a.value ?? [] : [a.value]
    ), v = P(() => {
      const y = /* @__PURE__ */ new Map();
      for (const b of u.value) {
        if (!zn(b.label).includes(zn(d.value))) continue;
        const m = n.grouped ? b.group || "سایر" : "";
        y.has(m) || y.set(m, []), y.get(m).push(b);
      }
      return Array.from(y);
    });
    function f(y) {
      var b;
      return ((b = u.value.find((m) => m.value === y)) == null ? void 0 : b.label) ?? "";
    }
    function p(y) {
      n.navigation ? s("navigate", y) : a.value = y, d.value = "";
    }
    function g(y) {
      d.value = y, s("search", y);
    }
    function C() {
      n.multiple && !d.value && p(c.value.slice(0, -1));
    }
    return (y, b) => (w(), O(de, null, [
      e.showLabel ? (w(), O("span", Ab, te(e.label), 1)) : Q("", !0),
      N(h(Kg), {
        class: "lab-combo",
        dir: o.value,
        multiple: e.multiple,
        "model-value": a.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": p,
        "onUpdate:open": b[2] || (b[2] = (m) => !m && g(""))
      }, {
        default: $(() => [
          N(h(Wg), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: $(() => [
              e.multiple ? (w(!0), O(de, { key: 0 }, Ve(c.value, (m) => (w(), O("button", {
                key: m,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ge((x) => p(c.value.filter((R) => R !== m)), ["stop"])
              }, te(f(m)) + " × ", 9, Pb))), 128)) : Q("", !0),
              N(h(ly), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && c.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (m) => g(m.target.value)),
                onKeydown: vt(C, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && c.value.some((m) => m != null) ? (w(), O("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = Ge((m) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, $b)) : Q("", !0),
              N(h(py), { "aria-label": "گزینه‌ها" }, {
                default: $(() => [
                  N(Le, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          N(h(dy), { disabled: r.value }, {
            default: $(() => [
              N(h(Zg), {
                class: Qe(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: o.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: $(() => [
                  N(h(my), null, {
                    default: $(() => [
                      e.loading ? (w(), O("p", Ib, "در حال بارگذاری…")) : v.value.length ? (w(!0), O(de, { key: 2 }, Ve(v.value, ([m, x]) => (w(), W(h(ty), { key: m }, {
                        default: $(() => [
                          m ? (w(), W(h(uy), { key: 0 }, {
                            default: $(() => [
                              xe(te(m), 1)
                            ]),
                            _: 2
                          }, 1024)) : Q("", !0),
                          (w(!0), O(de, null, Ve(x, (R) => (w(), W(h(iy), {
                            key: R.value,
                            value: R.value,
                            disabled: R.disabled || !!(e.multiple && e.max && c.value.length >= e.max && !c.value.includes(R.value))
                          }, {
                            default: $(() => [
                              e.multiple ? (w(), O("span", Rb, [
                                N(h(sd), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": c.value.includes(R.value)
                                }, {
                                  default: $(() => [
                                    N(h(ud), null, {
                                      default: $(() => [
                                        N(Le, {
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
                              xe(" " + te(R.label), 1),
                              !i.value && !e.multiple ? (w(), W(h(ay), { key: 1 }, {
                                default: $(() => [
                                  N(Le, {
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
                      }, 1024))), 128)) : (w(), O("p", Tb, "نتیجه‌ای پیدا نشد"))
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
}, ml = {
  __name: "SelectBox",
  setup(e) {
    const t = D(), n = At([]), l = D(), o = D(""), i = D(!1), r = D(!1);
    let a = "";
    function s() {
      var p, g, C;
      const u = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!u) return;
      const c = Array.from(u.options, (y, b) => ({ label: y.label, value: b, disabled: y.disabled })), v = JSON.stringify(c);
      v !== a && (n.value = c, a = v), l.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, r.value = u.required && !u.value;
      const f = u.closest("label");
      o.value = u.getAttribute("aria-label") || ((C = (g = f == null ? void 0 : f.firstChild) == null ? void 0 : g.textContent) == null ? void 0 : C.trim()) || u.name || "انتخاب";
    }
    function d(u) {
      const c = t.value.querySelector("select");
      c.selectedIndex = u, c.dispatchEvent(new Event("change", { bubbles: !0 })), je(s);
    }
    return Ye(s), Pn(s), (u, c) => (w(), O("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      V("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: c[0] || (c[0] = Ge((v) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        re(u.$slots, "default")
      ], 32),
      N(Di, {
        label: o.value,
        options: n.value,
        disabled: i.value,
        required: r.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": l.value,
        "onUpdate:modelValue": d
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, Fb = { class: "ck-field" }, qb = ["aria-required", "id", "aria-describedby", "aria-invalid"], Mb = ["value"], Db = ["aria-required", "id", "aria-describedby", "aria-invalid"], Vb = ["aria-required", "id", "aria-describedby", "aria-invalid"], Lb = ["id", "role"], Bb = { key: 1 }, Bt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = Mt(e, "modelValue"), n = bi();
    return (l, o) => (w(), O("div", Fb, [
      N(h(wy), { for: h(n) }, {
        default: $(() => [
          xe(te(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (w(), W(ml, { key: 0 }, {
        default: $(() => [
          wt(V("select", Oe(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: h(n),
            "onUpdate:modelValue": o[0] || (o[0] = (i) => t.value = i),
            "aria-describedby": h(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (w(!0), O(de, null, Ve(e.options, (i) => (w(), O("option", {
              key: i,
              value: i
            }, te(i), 9, Mb))), 128))
          ], 16, qb), [
            [Jl, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? wt((w(), O("textarea", Oe({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Db)), [
        [oo, t.value]
      ]) : wt((w(), O("input", Oe({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[2] || (o[2] = (i) => t.value = i),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Vb)), [
        [Kp, t.value]
      ]),
      re(l.$slots, "action", { id: h(n) }),
      wt(V("small", {
        id: h(n) + "-hint",
        class: Qe({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? re(l.$slots, "hintIcon", { key: 0 }) : Q("", !0),
        xe(te(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (w(), O("span", Bb, te(String(t.value ?? "").length) + " از " + te(l.$attrs.maxlength) + " نویسه", 1)) : Q("", !0)
      ], 10, Lb), [
        [Rt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Ds = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ St({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue"), n = D(!1);
    return fe(t, (l) => {
      l || (n.value = !1);
    }), (l, o) => (w(), W(Bt, Oe({
      modelValue: t.value,
      "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: $(({ id: i }) => [
        N(We, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: o[0] || (o[0] = (r) => n.value = !n.value)
        }, {
          default: $(() => [
            N(Le, {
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
}), Ao = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), Nb = {
  key: 0,
  class: "dialog-head"
}, jb = { class: "dialog-body" }, Ub = {
  key: 2,
  class: "dialog-actions"
}, ui = {
  __name: "Overlay",
  props: /* @__PURE__ */ St({
    title: String,
    drawer: { type: Boolean, default: Ao.drawer },
    header: { type: Boolean, default: Ao.header },
    close: { type: Boolean, default: Ao.close },
    footer: { type: Boolean, default: Ao.footer },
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
    function o(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, r) => (w(), W(h(mh), {
      open: t.value,
      "onUpdate:open": r[0] || (r[0] = (a) => t.value = a)
    }, {
      default: $(() => [
        N(h(Yh), null, {
          default: $(() => [
            N(h(Wh), { class: "lab-mask" }),
            N(h(Uh), {
              class: Qe(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: o
            }, {
              default: $(() => [
                e.header && (e.title || e.close) ? (w(), O("div", Nb, [
                  e.title ? (w(), W(h(ks), { key: 0 }, {
                    default: $(() => [
                      xe(te(e.title), 1)
                    ]),
                    _: 1
                  })) : Q("", !0),
                  e.close ? (w(), W(h(yh), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: $(() => [...r[1] || (r[1] = [
                      xe("×", -1)
                    ])]),
                    _: 1
                  })) : Q("", !0)
                ])) : Q("", !0),
                !e.header || !e.title ? (w(), W(h(ks), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: $(() => [
                    xe(te(e.label), 1)
                  ]),
                  _: 1
                })) : Q("", !0),
                V("div", jb, [
                  re(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (w(), O("div", Ub, [
                  re(i.$slots, "footer")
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
}, Hb = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, Kb = { class: "dt-photo" }, zb = ["src", "alt"], Vs = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = D(!1);
    return fe(
      () => t.src,
      () => n.value = !1
    ), (l, o) => (w(), O("span", Kb, [
      e.src && !n.value ? (w(), O("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: o[0] || (o[0] = (i) => n.value = !0)
      }, null, 40, zb)) : (w(), W(Le, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Wb(e, t, { search: n = "", filters: l = {}, sort: o = [], locale: i = "fa" }) {
  const r = zn(n), a = t.filter((c) => c.searchable !== !1), s = [];
  for (const { key: c, type: v } of t) {
    const f = l[c];
    if (f != null) {
      if (v === "number" || v === "date") {
        const p = v === "number" ? (g) => Number(
          String(g).replace(/[۰-۹٠-٩]/g, (C) => C.charCodeAt(0) & 15)
        ) : String;
        for (const g of ["min", "max"]) {
          if (f[g] == null || f[g] === "") continue;
          const C = p(f[g]);
          s.push(
            (y) => y[c] != null && y[c] !== "" && (g === "min" ? p(y[c]) >= C : p(y[c]) <= C)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const p = new Set(f);
          s.push((g) => p.has(g[c]));
        }
      } else if (zn(f)) {
        const p = zn(f);
        s.push((g) => zn(g[c]).includes(p));
      }
    }
  }
  const d = r || s.length ? e.filter(
    (c) => s.every((v) => v(c)) && (!r || a.some((v) => zn(c[v.key]).includes(r)))
  ) : e;
  if (!o.length) return d;
  const u = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return d.slice().sort((c, v) => {
    for (const { key: f, desc: p } of o) {
      const g = c[f], C = v[f];
      if (g == null && C == null) continue;
      if (g == null || C == null) return g == null ? 1 : -1;
      const y = typeof g == "number" && typeof C == "number" ? g - C : u(g, C);
      if (y) return p ? -y : y;
    }
    return 0;
  });
}
function Gb(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function Jb(e, t, n) {
  const l = e.find((i) => i.key === t), o = n ? e.slice() : [];
  return l ? l.desc ? o.filter((i) => i.key !== t) : n ? o.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...o, { key: t, desc: !1 }];
}
function Yb(e, t) {
  const n = (o) => {
    let i = String(o ?? "");
    return typeof o != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, l = (o) => o.map(n).join(",");
  return "\uFEFF" + [
    l(t.map((o) => o.label)),
    ...e.map((o) => l(t.map((i) => o[i.key])))
  ].join(`\r
`);
}
function Po(e, t = {}) {
  const n = e.map((i) => i.key), l = (i) => Array.isArray(i) ? [...new Set(i.filter((r) => n.includes(r)))] : [], o = l(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...l(t == null ? void 0 : t.order), ...n])],
    hidden: o.length === n.length ? [] : o,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((i) => {
        var r;
        return [
          i.key,
          Math.min(
            600,
            Math.max(100, Number((r = t == null ? void 0 : t.widths) == null ? void 0 : r[i.key]) || i.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const Yl = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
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
Yl.props = ["tone", "removeLabel"];
Yl.emits = ["remove"];
const Vi = ({ tone: e = "info", toast: t, dismissible: n }, { slots: l, emit: o }) => {
  var i;
  return _t(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (i = l.default) == null ? void 0 : i.call(l),
      (t || n) && _t(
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
Vi.props = { tone: String, toast: Boolean, dismissible: Boolean };
Vi.emits = ["dismiss"];
const Vr = ({ skeleton: e, label: t = "در حال بارگذاری" }) => _t("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  _t("span", { class: e ? "ck-hidden" : "ck-spin" }),
  _t("span", { class: e ? "ck-hidden" : "" }, t)
]);
Vr.props = { skeleton: Boolean, label: String };
const dd = ({ items: e, label: t = "مسیر صفحه" }) => _t(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: l }, o) => o === e.length - 1 ? _t("span", { "aria-current": "page" }, n) : _t("a", { href: l }, n)
  )
);
dd.props = ["items", "label"];
const sr = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), Xb = {
  __name: "Pagination",
  props: /* @__PURE__ */ St({
    total: Number,
    edges: { type: Boolean, default: sr.edges },
    siblings: { type: Number, default: sr.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: sr.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue");
    return (n, l) => (w(), W(h(Iy), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (o) => t.value = o),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: $(() => [
        N(h(Ly), { class: "ck-pages lab-pages" }, {
          default: $(({ items: o }) => [
            e.edges ? (w(), W(h(Ry), {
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
            })) : Q("", !0),
            N(h(Ky), { "aria-label": "قبلی" }, {
              default: $(() => [
                N(Le, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (w(!0), O(de, null, Ve(o, (i, r) => (w(), O(de, { key: r }, [
              i.type === "page" ? (w(), W(h(Ny), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: $(() => [
                  xe(te(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (w(), W(h(Ay), {
                key: 1,
                index: r
              }, {
                default: $(() => [...l[2] || (l[2] = [
                  xe("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            N(h(Uy), { "aria-label": "بعدی" }, {
              default: $(() => [
                N(Le, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (w(), W(h(qy), {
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
            })) : Q("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, Zb = ["aria-label", "placeholder", "onKeydown"], Qb = ["aria-label"], e0 = {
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
    const t = e, n = Mt(e, "modelValue"), l = D(n.value), o = D();
    let i;
    fe(n, (d) => {
      clearTimeout(i), l.value = d;
    });
    function r() {
      clearTimeout(i), n.value = l.value;
    }
    function a() {
      l.value = "", r();
    }
    function s() {
      clearTimeout(i), i = setTimeout(r, t.delay);
    }
    return $t(() => clearTimeout(i)), (d, u) => (w(), O("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (c) => o.value.focus())
    }, [
      re(d.$slots, "default"),
      wt(V("input", {
        ref_key: "field",
        ref: o,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (c) => l.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: s,
        onKeydown: [
          vt(Ge(r, ["prevent"]), ["enter"]),
          vt(Ge(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, Zb), [
        [oo, l.value]
      ]),
      e.clearLabel && l.value ? (w(), O("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (c) => {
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
      ])], 8, Qb)) : Q("", !0)
    ]));
  }
}, t0 = Object.freeze({ calendar: "persian" }), On = 864e5, n0 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), l0 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), cl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Li(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    n0.formatToParts(e * On).map((o) => [o.type, Number(o.value)])
  );
  return { year: l, month: t, date: n };
}
const Lr = (e) => new Date(e * On).toISOString().slice(0, 10), $o = (e) => Date.parse(e + "T00:00:00Z") / On;
function ur() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / On;
}
function o0(e) {
  const { year: t, month: n, date: l } = Li(e);
  return cl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function Bi(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / On;
  return n - Li(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ls = Bi(1200), Bs = Bi(1600) - 1, cr = (e) => (e % 7 + 12) % 7;
function fd(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function i0(e) {
  const t = fd(e);
  if (!t) return null;
  const [n, l, o] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || o < 1 || o > 31) return null;
  const i = Bi(n, l) + o - 1;
  return Li(i).month === l ? i : null;
}
const r0 = { months: l0, parts: Li, start: Bi, display: o0, parse: i0 }, pd = {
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
    return cl(Lr(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = fd(e);
    if (!t) return null;
    const [n, l, o] = t;
    if (n < 1e3 || l < 1 || l > 12 || o < 1 || o > 31) return null;
    const i = Date.UTC(n, l - 1, o) / On;
    return pd.parts(i).month === l ? i : null;
  }
}, a0 = { class: "ck-field" }, s0 = ["for"], u0 = { class: "ck-date" }, c0 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], d0 = ["aria-label", "disabled"], f0 = ["id"], p0 = ["aria-label"], v0 = { class: "between" }, h0 = { class: "ck-month" }, m0 = ["disabled"], g0 = ["value"], y0 = ["value", "disabled"], b0 = ["value"], w0 = ["value"], C0 = ["disabled"], _0 = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], x0 = { class: "ck-actions" }, S0 = ["disabled"], Ns = {
  __name: "DatePicker",
  props: /* @__PURE__ */ St({
    label: { default: "تاریخ" },
    calendar: { default: t0.calendar },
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
      () => t.calendar === "gregory" ? pd : r0
    ), l = (M) => n.value.parts(M), o = (M, X) => n.value.start(M, X), i = (M) => n.value.display(M), r = (M) => n.value.parse(M), a = P(() => n.value.months), s = Mt(e, "modelValue"), d = bi(), u = D(), c = D(), v = D(""), f = D(""), p = D(ur()), g = D(ur()), C = P(
      () => t.min ? Math.max(Ls, $o(t.min)) : Ls
    ), y = P(
      () => t.max ? Math.min(Bs, $o(t.max)) : Bs
    ), b = P(() => s.value ? $o(s.value) : null), m = P(() => l(p.value)), x = P(() => o(m.value.year, m.value.month)), R = P(
      () => m.value.month === 12 ? o(m.value.year + 1) : o(m.value.year, m.value.month + 1)
    ), I = P(
      () => Array.from(
        { length: Math.max(0, l(y.value).year - l(C.value).year + 1) },
        (M, X) => l(C.value).year + X
      )
    );
    function T(M) {
      return M >= C.value && M <= y.value;
    }
    function j(M = "") {
      var X;
      f.value = M, (X = c.value) == null || X.setCustomValidity(M);
    }
    function E(M) {
      j(
        M == null ? v.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : T(M) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [s, c, n],
      ([M]) => {
        const X = M ? $o(M) : null;
        v.value = X === null ? "" : Number.isFinite(X) ? i(X) : M, M ? E(X) : j();
      },
      { immediate: !0 }
    ), fe([C, y], () => E(r(v.value)));
    function ne() {
      const M = r(v.value);
      E(M), f.value || (s.value = M === null ? "" : Lr(M), M !== null && (v.value = i(M)));
    }
    function ue(M) {
      T(M) && (s.value = Lr(M), v.value = i(M), j(), u.value.close());
    }
    function q() {
      v.value = "", s.value = "", j(), u.value.close(), c.value.focus();
    }
    function L(M, X = !0) {
      p.value = Math.max(C.value, Math.min(y.value, M)), X && je(() => {
        var z;
        return (z = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : z.focus();
      });
    }
    function A() {
      g.value = ur(), u.value.showModal(), L(Number.isFinite(b.value) ? b.value : g.value);
    }
    function ce(M, X, z = !1) {
      const Ce = X === 12 ? o(M + 1) : o(M, X + 1);
      L(Math.min(o(M, X) + m.value.date - 1, Ce - 1), z);
    }
    function pe(M, X = !1) {
      const { year: z, month: Ce } = l(M > 0 ? R.value : x.value - 1);
      ce(z, Ce, X);
    }
    function H(M) {
      const X = p.value, z = getComputedStyle(u.value).direction === "rtl", Ce = {
        ArrowLeft: z ? 1 : -1,
        ArrowRight: z ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -cr(X),
        End: 6 - cr(X)
      }[M.key];
      if (Ce !== void 0) L(X + Ce);
      else if (["PageUp", "PageDown"].includes(M.key)) {
        const Ae = M.key === "PageUp" ? -1 : 1;
        M.shiftKey ? ce(m.value.year + Ae, m.value.month, !0) : pe(Ae, !0);
      } else return;
      M.preventDefault();
    }
    return (M, X) => (w(), O("div", a0, [
      V("label", { for: h(d) }, te(e.label), 9, s0),
      V("div", u0, [
        wt(V("input", {
          ref_key: "input",
          ref: c,
          id: h(d),
          "onUpdate:modelValue": X[0] || (X[0] = (z) => v.value = z),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": h(d) + "hint",
          onInput: X[1] || (X[1] = (z) => j()),
          onInvalid: X[2] || (X[2] = (z) => E(r(v.value))),
          onBlur: ne,
          onKeydown: [
            vt(Ge(ne, ["prevent"]), ["enter"]),
            vt(Ge(A, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, c0), [
          [oo, v.value]
        ]),
        V("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || C.value > y.value,
          onClick: A
        }, [...X[10] || (X[10] = [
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
        ])], 8, d0)
      ]),
      V("small", {
        id: h(d) + "hint",
        "aria-live": "polite",
        class: Qe({ "ck-error": f.value })
      }, te(f.value || "سال / ماه / روز"), 11, f0),
      V("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: X[9] || (X[9] = Ge((z) => u.value.close(), ["self"]))
      }, [
        V("div", null, [
          V("div", v0, [
            V("strong", null, te(e.label), 1),
            V("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: X[3] || (X[3] = (z) => u.value.close())
            }, " × ")
          ]),
          V("div", h0, [
            V("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: x.value <= C.value,
              onClick: X[4] || (X[4] = (z) => pe(-1))
            }, " ‹ ", 8, m0),
            N(ml, null, {
              default: $(() => [
                V("select", {
                  "aria-label": "ماه",
                  value: m.value.month,
                  onChange: X[5] || (X[5] = (z) => ce(m.value.year, +z.target.value))
                }, [
                  (w(!0), O(de, null, Ve(a.value, (z, Ce) => (w(), O("option", {
                    key: z,
                    value: Ce + 1,
                    disabled: Ce + 1 < (m.value.year === l(C.value).year ? l(C.value).month : 1) || Ce + 1 > (m.value.year === l(y.value).year ? l(y.value).month : 12)
                  }, te(z), 9, y0))), 128))
                ], 40, g0)
              ]),
              _: 1
            }),
            N(ml, null, {
              default: $(() => [
                V("select", {
                  "aria-label": "سال",
                  value: m.value.year,
                  onChange: X[6] || (X[6] = (z) => ce(+z.target.value, m.value.month))
                }, [
                  (w(!0), O(de, null, Ve(I.value, (z) => (w(), O("option", {
                    key: z,
                    value: z
                  }, te(h(cl)(z)), 9, w0))), 128))
                ], 40, b0)
              ]),
              _: 1
            }),
            V("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: R.value > y.value,
              onClick: X[7] || (X[7] = (z) => pe(1))
            }, " › ", 8, C0)
          ]),
          V("div", {
            class: "ck-grid",
            onKeydown: H
          }, [
            (w(), O(de, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (z) => V("small", { key: z }, te(z), 1)), 64)),
            (w(!0), O(de, null, Ve(h(cr)(x.value), (z) => (w(), O("span", {
              key: "pad" + z
            }))), 128)),
            (w(!0), O(de, null, Ve(R.value - x.value, (z) => (w(), O("button", {
              type: "button",
              key: z,
              "aria-label": h(cl)(z) + " " + a.value[m.value.month - 1] + " " + h(cl)(m.value.year),
              tabindex: x.value + z - 1 === p.value ? 0 : -1,
              disabled: !T(x.value + z - 1),
              "aria-current": x.value + z - 1 === g.value ? "date" : void 0,
              "aria-pressed": x.value + z - 1 === b.value,
              onClick: (Ce) => ue(x.value + z - 1)
            }, te(h(cl)(z)), 9, _0))), 128))
          ], 32),
          V("div", x0, [
            V("button", {
              type: "button",
              disabled: !T(g.value),
              onClick: X[8] || (X[8] = (z) => ue(g.value))
            }, " امروز", 8, S0),
            e.required ? Q("", !0) : (w(), O("button", {
              key: 0,
              type: "button",
              onClick: q
            }, " پاک کردن "))
          ])
        ])
      ], 8, p0)
    ]));
  }
}, k0 = { key: 0 }, E0 = { key: 1 }, O0 = { class: "row" }, A0 = {
  __name: "TableFilters",
  props: /* @__PURE__ */ St({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ St(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = Mt(e, "modelValue"), o = t, i = D({});
    fe(l, (a) => {
      a && (i.value = Object.fromEntries(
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
    function r() {
      const a = {};
      for (const [s, d] of Object.entries(i.value))
        d != null && (typeof d == "object" ? Object.values(d).some((u) => u != null && u !== "") : String(d).trim()) && (a[s] = d);
      o("apply", a), l.value = !1;
    }
    return (a, s) => (w(), W(ui, {
      modelValue: l.value,
      "onUpdate:modelValue": s[1] || (s[1] = (d) => l.value = d),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: $(() => [
        l.value ? (w(), O("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Ge(r, ["prevent"])
        }, [
          (w(!0), O(de, null, Ve(e.columns, (d) => (w(), O(de, {
            key: d.key
          }, [
            d.options ? (w(), O("div", k0, [
              N(Di, {
                "show-label": "",
                modelValue: i.value[d.key],
                "onUpdate:modelValue": (u) => i.value[d.key] = u,
                label: d.label,
                options: d.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : d.type === "date" || d.type === "number" ? (w(), O("fieldset", E0, [
              V("legend", null, te(d.label), 1),
              d.type === "date" ? (w(), O(de, { key: 0 }, [
                N(Ns, {
                  label: "از تاریخ",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (u) => i.value[d.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Ns, {
                  label: "تا تاریخ",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (u) => i.value[d.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (w(), O(de, { key: 1 }, [
                N(Bt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (u) => i.value[d.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Bt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (u) => i.value[d.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (w(), W(Bt, {
              key: 2,
              label: d.label,
              modelValue: i.value[d.key],
              "onUpdate:modelValue": (u) => i.value[d.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          V("div", O0, [
            N(We, { type: "submit" }, {
              default: $(() => [...s[2] || (s[2] = [
                xe("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            N(We, {
              variant: "ghost",
              onClick: s[0] || (s[0] = (d) => {
                o("apply", {}), l.value = !1;
              })
            }, {
              default: $(() => [...s[3] || (s[3] = [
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
}, P0 = ["data-view", "data-density"], $0 = { class: "dt-head" }, I0 = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, T0 = ["title", "aria-label", "aria-pressed", "onClick"], R0 = {
  key: 0,
  class: "dt-tools dt-primary"
}, F0 = { key: 0 }, q0 = ["aria-expanded"], M0 = { class: "lab-layout" }, D0 = { key: 0 }, V0 = { key: 1 }, L0 = { key: 1 }, B0 = ["disabled", "aria-pressed", "onClick"], N0 = ["disabled", "aria-label", "onClick"], j0 = ["disabled", "aria-label", "onClick"], U0 = { key: 3 }, H0 = { class: "layout-actions" }, K0 = {
  key: 3,
  class: "dt-tools"
}, z0 = ["onClick"], W0 = {
  key: 4,
  class: "dt-tools dt-selection"
}, G0 = {
  key: 5,
  class: "dt-cardtools"
}, J0 = { key: 0 }, Y0 = ["disabled", "checked", "indeterminate"], X0 = ["value"], Z0 = ["onClick"], Q0 = {
  key: 6,
  class: "dt-records"
}, ew = ["onClick"], tw = { class: "dt-record-top" }, nw = ["type", "name", "aria-label", "checked", "onChange"], lw = { class: "dt-record-title" }, ow = ["aria-expanded", "onClick"], iw = {
  key: 1,
  class: "dt-description"
}, rw = ["aria-label", "aria-busy"], aw = ["aria-label"], sw = {
  key: 0,
  style: { width: "48px" }
}, uw = {
  key: 1,
  style: { width: "48px" }
}, cw = {
  key: 0,
  scope: "col"
}, dw = ["disabled", "checked", "indeterminate"], fw = {
  key: 1,
  class: "ck-hidden"
}, pw = {
  key: 1,
  scope: "col"
}, vw = ["aria-sort"], hw = ["onClick", "title"], mw = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], gw = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, yw = { key: 0 }, bw = ["onClick"], ww = { key: 0 }, Cw = ["type", "name", "aria-label", "checked", "onChange"], _w = { key: 1 }, xw = ["aria-label", "aria-expanded", "onClick"], Sw = {
  key: 2,
  class: "dt-actions"
}, kw = { class: "record-actions" }, Ew = { key: 0 }, Ow = ["colspan"], Aw = { class: "dt-message" }, Pw = {
  key: 9,
  class: "dt-message"
}, $w = {
  key: 10,
  class: "dt-message"
}, Iw = {
  key: 11,
  class: "dt-foot"
}, Tw = {
  key: 0,
  class: "page-size"
}, Rw = ["value"], Fw = { "aria-live": "polite" }, qw = {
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
    const n = Ef(), l = e, o = t;
    function i(K, B) {
      var k;
      !K.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((k = window.getSelection()) != null && k.toString()) && o("open", B);
    }
    const r = Mt(e, "selected"), a = P(() => ({
      ...Hb,
      ...l.features
    })), s = D(!1), d = bi(), u = D(1), c = D(l.sizes[0]), v = D(""), f = D({}), p = D([]), g = D(/* @__PURE__ */ new Set()), C = D(!1), y = D(!1), b = At({ rows: [], total: 0 }), m = D(!1), x = D(!1), R = D(0), I = P(() => l.loading || m.value), T = P(
      () => l.error || (x.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), j = (K) => K.toLocaleString(l.locale), E = (K) => K[l.rowKey], ne = P(
      () => l.columns.filter((K) => K.filterable !== !1)
    ), ue = P((K) => {
      const B = {
        locale: l.locale,
        search: a.value.search ? v.value : "",
        sort: a.value.sort ? p.value : [],
        filters: a.value.filters ? { ...f.value } : {}
      };
      return K && K.search === B.search && K.locale === B.locale && JSON.stringify(K.sort) === JSON.stringify(B.sort) && JSON.stringify(K.filters) === JSON.stringify(B.filters) ? K : B;
    }), q = P(() => [...l.sizes].sort((K, B) => K - B)), L = P(() => a.value.pagination ? c.value : 0);
    fe(
      [ue, L],
      () => {
        u.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), fe(
      () => l.sizes,
      (K) => {
        K.includes(c.value) || (c.value = K[0]);
      }
    ), fe(
      () => a.value.selection,
      () => r.value = []
    ), fe(
      () => a.value.multiSort,
      (K) => {
        K || (p.value = p.value.slice(0, 1));
      }
    );
    const A = P(
      () => l.loadPage ? b.value.rows : Wb(l.rows, l.columns, ue.value)
    ), ce = P(
      () => l.loadPage ? b.value.total : A.value.length
    ), pe = P(
      () => L.value ? Math.max(1, Math.ceil(ce.value / L.value)) : 1
    );
    fe([u], () => g.value.clear()), fe(pe, (K) => {
      u.value > K && (u.value = K);
    });
    const H = P(
      () => l.loadPage ? A.value : Gb(A.value, u.value, L.value)
    );
    fe(H, (K) => o("visible", K), { immediate: !0 }), fe(
      [() => l.loadPage, ue, u, L, R],
      async ([K, B, k, _e], ct, Tl) => {
        if (m.value = !1, x.value = !1, !K) return;
        const Dn = new AbortController();
        Tl(() => Dn.abort()), m.value = !0;
        try {
          const Vn = await K(
            {
              ...B,
              sort: JSON.parse(JSON.stringify(B.sort)),
              filters: JSON.parse(JSON.stringify(B.filters)),
              page: k,
              size: _e
            },
            Dn.signal
          );
          if (Dn.signal.aborted) return;
          if (!Array.isArray(Vn.rows) || !Number.isSafeInteger(Vn.total) || Vn.total < 0)
            throw Error("Invalid page");
          b.value = Vn, o("loaded", Vn.total);
        } catch (Vn) {
          Dn.signal.aborted || (x.value = !0, o("load-error", Vn));
        } finally {
          Dn.signal.aborted || (m.value = !1);
        }
      },
      { immediate: !0 }
    );
    function M() {
      R.value++, o("retry");
    }
    const X = P(() => new Set(r.value)), z = P(
      () => H.value.filter((K) => X.value.has(E(K))).length
    );
    function Ce(K) {
      const B = new Set(r.value);
      for (const k of H.value)
        K ? B.add(E(k)) : B.delete(E(k));
      r.value = [...B];
    }
    function Ae(K, B) {
      const k = E(K);
      r.value = a.value.selection === "single" ? [k] : B ? [...r.value, k] : r.value.filter((_e) => _e !== k);
    }
    function lt(K) {
      g.value.has(K) ? g.value.delete(K) : g.value.add(K);
    }
    const Ke = P(
      () => l.storageKey && a.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Pe = D(!0);
    function He() {
      try {
        return Ke.value ? JSON.parse(localStorage.getItem(Ke.value)) : null;
      } catch {
        return Pe.value = !1, null;
      }
    }
    const Ee = He();
    l.sizes.includes(Ee == null ? void 0 : Ee.size) && (c.value = Ee.size);
    const ve = D(Po(l.columns, Ee));
    fe(Ke, () => {
      Pe.value = !0;
      const K = He();
      ve.value = Po(l.columns, K), c.value = l.sizes.includes(K == null ? void 0 : K.size) ? K.size : l.sizes[0];
    }), fe(
      () => l.columns,
      (K) => ve.value = Po(K, ve.value)
    );
    const Ie = D(!1);
    fe(
      [ve, c, Ie],
      ([K, B, k]) => {
        if (Ke.value && !k)
          try {
            localStorage.setItem(Ke.value, JSON.stringify({ ...K, size: B })), Pe.value = !0;
          } catch {
            Pe.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ot = P(
      () => ["density", "hide", "reorder", "pin"].some((K) => a.value[K])
    ), ot = P(() => new Map(l.columns.map((K) => [K.key, K]))), _ = P(() => a.value.pin ? ve.value.pin : null), S = P(() => (a.value.reorder ? ve.value.order : [...ot.value.keys()]).filter((B) => !a.value.hide || !ve.value.hidden.includes(B)).map((B) => ot.value.get(B)).sort((B, k) => +(k.key === _.value) - +(B.key === _.value))), F = P(() => S.value.map((K) => K.key)), Z = P(() => a.value.csv || a.value.sort && a.value.multiSort && !n.sortTools), J = P(
      () => +!!a.value.selection + +!!a.value.details + +!!a.value.actions
    ), G = P(() => {
      const K = a.value.reorder ? ve.value.order : [...ot.value.keys()];
      return _.value ? [_.value, ...K.filter((B) => B !== _.value)] : K;
    });
    function ae(K, B) {
      const k = [...G.value];
      !k[K + B] || k[K] === _.value || k[K + B] === _.value || (k.splice(K + B, 0, ...k.splice(K, 1)), ve.value.order = k);
    }
    function ie(K) {
      K.some((B) => ot.value.has(B)) && (ve.value.hidden = ve.value.order.filter((B) => !K.includes(B)), ve.value.hidden.includes(_.value) && (ve.value.pin = null));
    }
    function le() {
      ve.value = Po(l.columns), c.value = l.sizes[0];
    }
    function Y(K) {
      return a.value.resize ? ve.value.widths[K.key] : K.width || 150;
    }
    function ge(K, B) {
      ve.value.widths[K.key] = Math.max(100, Math.min(600, B));
    }
    function se(K) {
      return getComputedStyle(K).direction === "rtl";
    }
    function ye(K, B) {
      const k = K.currentTarget, _e = se(k) ? -1 : 1, ct = Y(B), Tl = K.clientX;
      k.setPointerCapture(K.pointerId), Ie.value = !0, k.onpointermove = (Dn) => ge(B, ct + _e * (Dn.clientX - Tl)), k.onlostpointercapture = () => {
        k.onpointermove = null, Ie.value = !1;
      };
    }
    function me(K) {
      return ue.value.sort.find((B) => B.key === K.key);
    }
    function U() {
      p.value = [];
    }
    function ee(K, B) {
      p.value = Jb(
        p.value,
        K.key,
        a.value.multiSort && (B.shiftKey || s.value)
      );
    }
    function oe() {
      const K = Yb(
        l.loadPage ? H.value : A.value,
        S.value.filter((k) => k.exportable !== !1)
      ), B = document.createElement("a");
      B.href = URL.createObjectURL(
        new Blob([K], { type: "text/csv;charset=utf-8" })
      ), B.download = l.title + ".csv", B.click(), setTimeout(() => URL.revokeObjectURL(B.href), 1e3);
    }
    const he = D(), Se = D(!1), Te = D(""), qe = D(!1), ze = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ze = P(
      () => l.views.includes(Te.value) ? Te.value : Se.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Ne;
    Ye(() => {
      l.views.length > 1 && (Ne = new ResizeObserver(
        ([K]) => Se.value = K.contentRect.width < 580
      ), Ne.observe(he.value));
    }), $t(() => Ne == null ? void 0 : Ne.disconnect());
    const rt = P(() => l.imageKey && a.value.images !== !1), Vt = D("");
    return (K, B) => (w(), O("section", {
      ref_key: "host",
      ref: he,
      class: Qe(["dt", { "dt-more": qe.value }]),
      "data-view": Ze.value,
      "data-density": a.value.density ? ve.value.density : "normal"
    }, [
      V("div", $0, [
        V("h2", null, te(e.title), 1),
        e.views.length > 1 ? (w(), O("div", I0, [
          (w(!0), O(de, null, Ve(e.views, (k) => (w(), O("button", {
            type: "button",
            key: k,
            title: ze[k][0],
            "aria-label": ze[k][0],
            "aria-pressed": Ze.value === k,
            onClick: (_e) => Te.value = k
          }, [
            N(Le, {
              name: ze[k][1],
              size: 17
            }, null, 8, ["name"]),
            V("span", null, te(ze[k][0]), 1)
          ], 8, T0))), 128))
        ])) : Q("", !0),
        a.value.sort && a.value.multiSort && Ze.value === "table" ? re(K.$slots, "sortTools", {
          key: 1,
          clear: U,
          orders: ue.value.sort
        }) : Q("", !0),
        re(K.$slots, "toolbar")
      ]),
      a.value.search || a.value.filters || Ot.value || a.value.csv || a.value.multiSort && a.value.sort ? (w(), O("div", R0, [
        a.value.search ? (w(), W(e0, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: v.value,
          "onUpdate:modelValue": B[0] || (B[0] = (k) => v.value = k),
          label: "جست‌وجو در " + e.title
        }, {
          default: $(() => [
            N(Le, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : Q("", !0),
        a.value.filters ? (w(), W(We, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": y.value,
          onClick: B[1] || (B[1] = (k) => {
            y.value = !y.value, C.value = !1, qe.value = !1;
          })
        }, {
          default: $(() => [
            N(Le, {
              name: "funnel",
              size: 16
            }),
            B[19] || (B[19] = xe("فیلتر ", -1)),
            Object.keys(f.value).length ? (w(), O("span", F0, te(j(Object.keys(f.value).length)), 1)) : Q("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : Q("", !0),
        Z.value ? (w(), O("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": qe.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: B[2] || (B[2] = (k) => {
            qe.value = !qe.value, C.value = !1, y.value = !1;
          })
        }, [
          N(Le, { name: "ellipsis" })
        ], 8, q0)) : Q("", !0),
        a.value.sort && a.value.multiSort && !K.$slots.sortTools ? wt((w(), W(We, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: B[3] || (B[3] = (k) => s.value = !s.value)
        }, {
          default: $(() => [
            N(Le, {
              name: "list-filter",
              size: 16
            }),
            B[20] || (B[20] = xe("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Rt, qe.value]
        ]) : Q("", !0),
        Ot.value ? wt((w(), W(We, {
          key: 4,
          class: Qe({ "dt-extra": Z.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: B[4] || (B[4] = (k) => {
            C.value = !C.value, y.value = !1;
          })
        }, {
          default: $(() => [
            N(Le, {
              name: "sliders-horizontal",
              size: 16
            }),
            B[21] || (B[21] = xe("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [Rt, qe.value || !Z.value]
        ]) : Q("", !0),
        a.value.csv ? wt((w(), W(We, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: I.value || !!T.value || !H.value.length,
          onClick: oe
        }, {
          default: $(() => [
            N(Le, {
              name: "download",
              size: 16
            }),
            xe(te(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Rt, qe.value]
        ]) : Q("", !0)
      ])) : Q("", !0),
      a.value.filters ? (w(), W(A0, {
        key: 1,
        modelValue: y.value,
        "onUpdate:modelValue": B[5] || (B[5] = (k) => y.value = k),
        columns: ne.value,
        filters: f.value,
        onApply: B[6] || (B[6] = (k) => f.value = k)
      }, null, 8, ["modelValue", "columns", "filters"])) : Q("", !0),
      C.value ? re(K.$slots, "displaySettings", {
        key: 2,
        pinned: _.value,
        ordered: G.value,
        shown: F.value,
        choose: ie,
        prefs: ve.value,
        features: a.value,
        move: ae,
        reset: le,
        saved: Pe.value,
        close: () => C.value = !1
      }, () => [
        N(ui, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": B[9] || (B[9] = (k) => C.value = !1)
        }, {
          default: $(() => [
            V("div", M0, [
              a.value.density ? (w(), O("label", D0, [
                B[23] || (B[23] = xe("تراکم ردیف‌ها ", -1)),
                N(ml, null, {
                  default: $(() => [
                    wt(V("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": B[7] || (B[7] = (k) => ve.value.density = k)
                    }, [...B[22] || (B[22] = [
                      V("option", { value: "compact" }, "فشرده", -1),
                      V("option", { value: "normal" }, "معمولی", -1),
                      V("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Jl, ve.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : Q("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (w(), O("strong", V0, "چیدمان ستون‌ها")) : Q("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (w(), W(Dp, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: $(() => [
                  (w(!0), O(de, null, Ve(G.value, (k, _e) => (w(), O("div", {
                    key: k,
                    class: "lab-position"
                  }, [
                    a.value.hide ? (w(), W(_a, {
                      key: 0,
                      "model-value": F.value.includes(k),
                      disabled: F.value.length === 1 && F.value.includes(k),
                      "onUpdate:modelValue": (ct) => ie(ct ? [...F.value, k] : F.value.filter((Tl) => Tl !== k))
                    }, {
                      default: $(() => [
                        xe(te(ot.value.get(k).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (w(), O("span", L0, te(ot.value.get(k).label), 1)),
                    a.value.pin ? (w(), O("button", {
                      key: 2,
                      disabled: a.value.hide && ve.value.hidden.includes(k),
                      "aria-pressed": ve.value.pin === k,
                      onClick: (ct) => ve.value.pin = ve.value.pin === k ? null : k
                    }, te(ve.value.pin === k ? "آزاد کردن" : "ثابت"), 9, B0)) : Q("", !0),
                    a.value.reorder ? (w(), O(de, { key: 3 }, [
                      V("button", {
                        disabled: !_e || G.value[_e - 1] === _.value,
                        "aria-label": "بالا بردن " + ot.value.get(k).label,
                        onClick: (ct) => ae(_e, -1)
                      }, "↑", 8, N0),
                      V("button", {
                        disabled: k === _.value || _e === G.value.length - 1,
                        "aria-label": "پایین بردن " + ot.value.get(k).label,
                        onClick: (ct) => ae(_e, 1)
                      }, "↓", 8, j0)
                    ], 64)) : Q("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : Q("", !0),
              Pe.value ? Q("", !0) : (w(), O("p", U0, "ذخیرهٔ محلی در دسترس نیست.")),
              V("div", H0, [
                N(We, {
                  variant: "ghost",
                  onClick: le
                }, {
                  default: $(() => [...B[24] || (B[24] = [
                    xe("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                N(We, {
                  onClick: B[8] || (B[8] = (k) => C.value = !1)
                }, {
                  default: $(() => [...B[25] || (B[25] = [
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
      Object.keys(ue.value.filters).length ? (w(), O("div", K0, [
        (w(!0), O(de, null, Ve(Object.keys(ue.value.filters), (k) => {
          var _e;
          return w(), O("button", {
            type: "button",
            class: "pill",
            key: k,
            onClick: (ct) => delete f.value[k]
          }, te((_e = ot.value.get(k)) == null ? void 0 : _e.label) + " × ", 9, z0);
        }), 128))
      ])) : Q("", !0),
      r.value.length && a.value.selection ? (w(), O("div", W0, [
        V("strong", null, te(j(r.value.length)) + " انتخاب", 1),
        a.value.bulk && !I.value && !T.value ? re(K.$slots, "bulk", {
          key: 0,
          ids: r.value
        }) : Q("", !0),
        V("button", {
          type: "button",
          onClick: B[10] || (B[10] = (k) => r.value = [])
        }, "لغو انتخاب")
      ])) : Q("", !0),
      Ze.value !== "table" ? (w(), O("div", G0, [
        a.value.selection === "multiple" ? (w(), O("label", J0, [
          V("input", {
            type: "checkbox",
            disabled: I.value || !!T.value || !H.value.length,
            checked: !!H.value.length && z.value === H.value.length,
            indeterminate: z.value > 0 && z.value < H.value.length,
            onChange: B[11] || (B[11] = (k) => Ce(k.target.checked))
          }, null, 40, Y0),
          B[26] || (B[26] = xe(" انتخاب صفحه", -1))
        ])) : Q("", !0),
        a.value.sort ? (w(), W(ml, { key: 1 }, {
          default: $(() => [
            wt(V("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": B[12] || (B[12] = (k) => Vt.value = k),
              onChange: B[13] || (B[13] = (k) => {
                Vt.value ? ee(ot.value.get(Vt.value), k) : p.value = [], Vt.value = "";
              })
            }, [
              B[27] || (B[27] = V("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (w(!0), O(de, null, Ve(S.value.filter((k) => k.sortable !== !1), (k) => (w(), O("option", {
                key: k.key,
                value: k.key
              }, te(k.label) + " " + te(me(k) ? me(k).desc ? "↓" : "↑" : ""), 9, X0))), 128))
            ], 544), [
              [Jl, Vt.value]
            ])
          ]),
          _: 1
        })) : Q("", !0),
        (w(!0), O(de, null, Ve(ue.value.sort, (k) => (w(), O("button", {
          key: k.key,
          type: "button",
          class: "pill",
          onClick: (_e) => ee(ot.value.get(k.key), _e)
        }, te(ot.value.get(k.key).label) + " " + te(k.desc ? "↓" : "↑"), 9, Z0))), 128)),
        ue.value.sort.length ? (w(), O("button", {
          key: 2,
          type: "button",
          onClick: B[14] || (B[14] = (k) => p.value = [])
        }, " پاک کردن ترتیب ")) : Q("", !0)
      ])) : Q("", !0),
      Ze.value !== "table" && !I.value && !T.value && H.value.length ? (w(), O("div", Q0, [
        (w(!0), O(de, null, Ve(H.value, (k) => (w(), O("article", {
          onClick: (_e) => i(_e, k),
          key: E(k),
          class: Qe({ "dt-chosen": X.value.has(E(k)) })
        }, [
          V("div", tw, [
            a.value.selection ? (w(), O("input", {
              key: 0,
              type: a.value.selection === "single" ? "radio" : "checkbox",
              name: h(d),
              "aria-label": "انتخاب " + E(k),
              checked: X.value.has(E(k)),
              onChange: (_e) => Ae(k, _e.target.checked)
            }, null, 40, nw)) : Q("", !0),
            rt.value ? (w(), W(Vs, {
              key: 1,
              src: k[e.imageKey],
              alt: k[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : Q("", !0),
            V("div", lw, [
              re(K.$slots, "heading", { row: k }, () => [
                V("bdi", null, te(k[S.value[0].key]), 1)
              ])
            ]),
            a.value.actions ? re(K.$slots, "actions", {
              key: 2,
              row: k
            }) : Q("", !0)
          ]),
          V("dl", null, [
            (w(!0), O(de, null, Ve(S.value.slice(1), (_e) => (w(), O("div", {
              key: _e.key
            }, [
              V("dt", null, te(_e.label), 1),
              V("dd", null, [
                re(K.$slots, "cell-" + _e.key, {
                  row: k,
                  value: k[_e.key]
                }, () => [
                  V("bdi", null, te(_e.format ? _e.format(k[_e.key]) : k[_e.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          a.value.details ? (w(), O("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(E(k)),
            onClick: (_e) => lt(E(k))
          }, [
            xe(te(g.value.has(E(k)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Le, {
              name: "chevron-down",
              size: 15
            })
          ], 8, ow)) : Q("", !0),
          a.value.details && g.value.has(E(k)) ? (w(), O("div", iw, [
            re(K.$slots, "details", { row: k })
          ])) : Q("", !0)
        ], 10, ew))), 128))
      ])) : Q("", !0),
      Ze.value === "table" ? (w(), O("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": I.value
      }, [
        V("table", {
          "aria-label": e.title,
          class: Qe({ "dt-sticky": a.value.sticky }),
          style: Qt({
            width: S.value.reduce((k, _e) => k + Y(_e), J.value * 48 + (a.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          V("colgroup", null, [
            a.value.selection ? (w(), O("col", sw)) : Q("", !0),
            a.value.details ? (w(), O("col", uw)) : Q("", !0),
            (w(!0), O(de, null, Ve(S.value, (k) => (w(), O("col", {
              key: k.key,
              style: Qt({ width: Y(k) + "px" })
            }, null, 4))), 128)),
            a.value.actions ? (w(), O("col", {
              key: 2,
              style: Qt({ width: e.actionWidth + "px" })
            }, null, 4)) : Q("", !0)
          ]),
          V("thead", null, [
            V("tr", null, [
              a.value.selection ? (w(), O("th", cw, [
                a.value.selection === "multiple" ? (w(), O("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: I.value || !!T.value || !H.value.length,
                  checked: !!H.value.length && z.value === H.value.length,
                  indeterminate: z.value > 0 && z.value < H.value.length,
                  onChange: B[15] || (B[15] = (k) => Ce(k.target.checked))
                }, null, 40, dw)) : (w(), O("span", fw, "انتخاب"))
              ])) : Q("", !0),
              a.value.details ? (w(), O("th", pw, [...B[28] || (B[28] = [
                V("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : Q("", !0),
              (w(!0), O(de, null, Ve(S.value, (k) => {
                var _e;
                return w(), O("th", {
                  key: k.key,
                  scope: "col",
                  class: Qe({ "dt-pin": _.value === k.key }),
                  "aria-sort": me(k) && ((_e = ue.value.sort[0]) == null ? void 0 : _e.key) === k.key ? me(k).desc ? "descending" : "ascending" : void 0
                }, [
                  a.value.sort && k.sortable !== !1 ? (w(), O("button", {
                    key: 0,
                    type: "button",
                    onClick: (ct) => ee(k, ct),
                    title: a.value.multiSort ? "با Shift چند ستون را مرتب کنید" : k.label
                  }, [
                    re(K.$slots, "sortLabel", {
                      column: k,
                      order: me(k),
                      rank: ue.value.sort.indexOf(me(k)) + 1,
                      multi: s.value && a.value.multiSort
                    }, () => [
                      xe(te(k.label) + " ", 1),
                      V("span", null, te(me(k) ? me(k).desc ? "↓" : "↑" : "") + te(me(k) && p.value.length > 1 ? j(p.value.indexOf(me(k)) + 1) : ""), 1)
                    ])
                  ], 8, hw)) : (w(), O(de, { key: 1 }, [
                    xe(te(k.label), 1)
                  ], 64)),
                  a.value.resize && k.resizable !== !1 ? (w(), O("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + k.label,
                    "aria-valuenow": Y(k),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ge((ct) => ye(ct, k), ["prevent"]),
                    onKeydown: [
                      vt(Ge((ct) => ge(k, Y(k) + (se(ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      vt(Ge((ct) => ge(k, Y(k) + (se(ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, mw)) : Q("", !0)
                ], 10, vw);
              }), 128)),
              a.value.actions ? (w(), O("th", gw, [
                V("span", null, te(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : Q("", !0)
            ])
          ]),
          !I.value && !T.value ? (w(), O("tbody", yw, [
            (w(!0), O(de, null, Ve(H.value, (k) => (w(), O(de, {
              key: E(k)
            }, [
              V("tr", {
                onClick: (_e) => i(_e, k),
                class: Qe({ "dt-chosen": X.value.has(E(k)) })
              }, [
                a.value.selection ? (w(), O("td", ww, [
                  V("input", {
                    type: a.value.selection === "single" ? "radio" : "checkbox",
                    name: h(d),
                    "aria-label": "انتخاب " + E(k),
                    checked: X.value.has(E(k)),
                    onChange: (_e) => Ae(k, _e.target.checked)
                  }, null, 40, Cw)
                ])) : Q("", !0),
                a.value.details ? (w(), O("td", _w, [
                  V("button", {
                    type: "button",
                    "aria-label": "جزئیات " + E(k),
                    "aria-expanded": g.value.has(E(k)),
                    onClick: (_e) => lt(E(k))
                  }, [
                    N(Le, {
                      name: g.value.has(E(k)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, xw)
                ])) : Q("", !0),
                (w(!0), O(de, null, Ve(S.value, (_e) => (w(), O("td", {
                  key: _e.key,
                  class: Qe({ "dt-pin": _.value === _e.key })
                }, [
                  rt.value && _e.key === S.value[0].key ? (w(), W(Vs, {
                    key: 0,
                    src: k[e.imageKey],
                    alt: k[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : Q("", !0),
                  re(K.$slots, "cell-" + _e.key, {
                    row: k,
                    value: k[_e.key]
                  }, () => [
                    V("bdi", null, te(_e.format ? _e.format(k[_e.key]) : k[_e.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                a.value.actions ? (w(), O("td", Sw, [
                  V("div", kw, [
                    re(K.$slots, "actions", { row: k })
                  ])
                ])) : Q("", !0)
              ], 10, bw),
              a.value.details && g.value.has(E(k)) ? (w(), O("tr", Ew, [
                V("td", {
                  colspan: S.value.length + J.value
                }, [
                  re(K.$slots, "details", { row: k })
                ], 8, Ow)
              ])) : Q("", !0)
            ], 64))), 128))
          ])) : Q("", !0),
          I.value ? re(K.$slots, "loadingRows", {
            key: 1,
            columns: S.value,
            features: a.value,
            size: c.value
          }) : Q("", !0)
        ], 14, aw)
      ], 8, rw)) : Q("", !0),
      I.value ? re(K.$slots, "loading", {
        key: 8,
        view: Ze.value,
        columns: S.value,
        features: a.value,
        photo: rt.value,
        size: c.value
      }, () => [
        V("div", Aw, [
          N(h(Vr), { skeleton: "" }),
          N(h(Vr))
        ])
      ]) : T.value ? (w(), O("div", Pw, [
        re(K.$slots, "failure", {
          error: T.value,
          retry: M
        }, () => [
          N(h(Vi), { tone: "danger" }, {
            default: $(() => [
              xe(te(T.value), 1)
            ]),
            _: 1
          }),
          N(We, {
            size: "sm",
            onClick: M
          }, {
            default: $(() => [...B[29] || (B[29] = [
              xe("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : H.value.length ? Q("", !0) : (w(), O("div", $w, [
        N(h(cd), { title: "نتیجه‌ای پیدا نشد" }, {
          default: $(() => [
            v.value || Object.keys(ue.value.filters).length ? (w(), W(We, {
              key: 0,
              variant: "soft",
              onClick: B[16] || (B[16] = (k) => {
                f.value = {}, v.value = "";
              })
            }, {
              default: $(() => [
                xe(te(v.value && !Object.keys(ue.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : Q("", !0)
          ]),
          _: 1
        })
      ])),
      a.value.pagination ? (w(), O("div", Iw, [
        a.value.size ? (w(), O("label", Tw, [
          B[30] || (B[30] = xe("ردیف ", -1)),
          N(ml, null, {
            default: $(() => [
              wt(V("select", {
                "onUpdate:modelValue": B[17] || (B[17] = (k) => c.value = k),
                "aria-label": "تعداد ردیف"
              }, [
                (w(!0), O(de, null, Ve(q.value, (k) => (w(), O("option", {
                  key: k,
                  value: k
                }, te(j(k)), 9, Rw))), 128))
              ], 512), [
                [Jl, c.value]
              ])
            ]),
            _: 1
          })
        ])) : Q("", !0),
        V("span", Fw, te(j(ce.value ? (u.value - 1) * c.value + 1 : 0)) + " تا " + te(j(Math.min(u.value * c.value, ce.value))) + " از " + te(j(ce.value)), 1),
        N(h(Xb), {
          total: pe.value,
          modelValue: u.value,
          "onUpdate:modelValue": B[18] || (B[18] = (k) => u.value = k),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : Q("", !0)
    ], 10, P0));
  }
}, vd = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, o] of t)
    n[l] = o;
  return n;
}, Mw = { class: "member-name" }, Dw = ["src"], Vw = {
  key: 1,
  "aria-hidden": "true"
}, Lw = { dir: "ltr" }, Bw = { dir: "ltr" }, Nw = { key: 1 }, jw = { class: "member-name profile-summary" }, Uw = ["src"], Hw = {
  key: 1,
  "aria-hidden": "true"
}, Kw = { class: "profile-identity" }, zw = { dir: "ltr" }, Ww = { dir: "ltr" }, Gw = { class: "portrait-upload" }, Jw = {
  key: 7,
  role: "alert"
}, Yw = {
  key: 8,
  class: "profile-actions"
}, Xw = { class: "remove-actions" }, Io = "/admin/api/modules/users/members", Zw = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (q, L) => t ? q : L, l = {
      pending: { label: n("در انتظار تأیید", "Pending"), tone: "warning" },
      active: { label: n("فعال", "Active"), tone: "success" },
      disabled: { label: n("غیرفعال", "Disabled"), tone: "danger" }
    }, o = D(!0), i = D([]), r = D(!1), a = D(0), s = D(!1), d = D(!1), u = D(""), c = D({});
    fe(s, (q) => {
      q || (r.value = !1, c.value.password = "", c.value.confirmation = "", delete c.value.portrait);
    });
    const v = D(ue), f = D([]), p = D("profile"), g = {
      create: [
        n("افزودن کاربر", "Add user"),
        jn.create.icon,
        jn.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        jn.edit.icon,
        jn.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function C(q) {
      const L = ["profile"];
      return q.id === "owner" || (q.status !== "pending" && L.push("password"), f.value.length && (q.status !== "active" && L.push(q.status === "pending" ? "approve" : "activate"), q.status !== "pending" && f.value.some((A) => A.value !== q.roleId) && L.push("role")), q.status === "active" && L.push("suspend")), L;
    }
    async function y(q, L = "details") {
      if (!(d.value || !["create", "details"].includes(L) && !C(q).includes(L))) {
        if (L === "details")
          try {
            const A = await fetch(Io + "/" + encodeURIComponent(q.id));
            if (!A.ok) throw Error();
            q = await A.json();
          } catch {
            u.value = n("خواندن نمایه ممکن نشد.", "Could not load profile."), p.value = "details", c.value = {}, s.value = !0;
            return;
          }
        o.value = !0, p.value = L, c.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...q,
          enabled: q.status === "active",
          nextRole: L === "activate" && f.value.some((A) => A.value === q.roleId) ? q.roleId : null,
          password: "",
          confirmation: ""
        }, u.value = "", s.value = !0;
      }
    }
    const b = P(() => c.value.id === "owner"), m = P(
      () => ["create", "approve", "activate", "role"].includes(p.value)
    ), x = P(
      () => !b.value && (c.value.status === "active" || c.value.status === "disabled" && f.value.some((q) => q.value === c.value.roleId))
    ), R = D(!1);
    async function I(q) {
      if (R.value) throw Error();
      const L = c.value;
      u.value = "", R.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(q.type))
          throw Error();
        const A = await createImageBitmap(q);
        try {
          const ce = document.createElement("canvas");
          ce.width = ce.height = 256;
          const pe = ce.getContext("2d"), H = Math.min(A.width, A.height);
          pe.drawImage(
            A,
            (A.width - H) / 2,
            (A.height - H) / 2,
            H,
            H,
            0,
            0,
            256,
            256
          ), L.portrait = ce.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          A.close();
        }
      } catch {
        throw u.value = n("تصویر قابل خواندن نیست.", "Cannot decode image."), Error();
      } finally {
        R.value = !1;
      }
    }
    const T = P(() => c.value.portrait ?? c.value.thumbnail);
    async function j() {
      const q = c.value;
      if (!(d.value || R.value)) {
        d.value = !0, u.value = "";
        try {
          if (q.thumbnail) {
            if (!(await fetch(Io + "/" + encodeURIComponent(q.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                q.id === "owner" ? { portrait: "" } : { portrait: "", roleId: q.roleId, status: q.status }
              )
            })).ok) throw Error();
            v.value = (...A) => ue(...A);
          }
          q.thumbnail = "", delete q.portrait, a.value++;
        } catch {
          u.value = n("حذف تصویر انجام نشد.", "Could not remove photo.");
        } finally {
          d.value = !1, r.value = !1;
        }
      }
    }
    async function E() {
      if (d.value || R.value || p.value === "details") return;
      const { id: q, roleId: L, status: A, nextRole: ce, password: pe, confirmation: H, portrait: M } = c.value, X = p.value === "create", z = c.value.name.trim(), Ce = c.value.firstName.trim(), Ae = c.value.lastName.trim(), lt = c.value.email.trim().toLowerCase(), Ke = c.value.phone.trim().replace(/[۰-۹٠-٩]/g, (ve) => String(ve.charCodeAt(0) % 16)), Pe = (ve, Ie) => {
        u.value = n(ve, Ie);
      };
      if (X || p.value === "profile") {
        const ve = X ? [Ce, Ae] : [z];
        if (ve.some((Ie) => !/[\p{L}]/u.test(Ie) || /[\p{Cc}]/u.test(Ie)) || X && new TextEncoder().encode(ve.join(" ")).length > 150)
          return Pe("نام معتبر وارد کنید.", "Enter a valid name.");
        if ((X || Ke) && !/^09[0-9]{9}$/.test(Ke))
          return Pe(
            "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.",
            "Enter 11 digits starting with 09."
          );
        if (X && (!/^[^@\s]+@[^@\s]+$/.test(lt) || lt.length > 254))
          return Pe("ایمیل معتبر وارد کنید.", "Enter a valid email.");
      }
      if (X || p.value === "password") {
        if ([...pe].length < 12 || new TextEncoder().encode(pe).length > 256)
          return Pe(
            "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.",
            "Use at least 12 characters and at most 256 bytes."
          );
        if (pe !== H)
          return Pe("رمز و تکرار آن یکسان نیستند.", "Passwords must match.");
      }
      if (m.value && !ce) return;
      const He = p.value === "profile", Ee = X ? { firstName: Ce, lastName: Ae, email: lt, phone: Ke, password: pe, confirmation: H, nextRole: ce } : {
        ...b.value ? {} : { roleId: L, status: A },
        ...He ? {
          name: z,
          phone: Ke,
          portrait: M,
          ...x.value && c.value.enabled !== (A === "active") ? { nextStatus: c.value.enabled ? "active" : "disabled" } : {}
        } : m.value ? { nextRole: ce } : p.value === "password" ? { password: pe, confirmation: H } : {}
      };
      d.value = !0, u.value = "";
      try {
        const ve = await fetch(
          X ? Io : Io + "/" + encodeURIComponent(q) + (He ? "" : "/" + p.value),
          {
            method: He ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(Ee)
          }
        );
        if (ve.status === 409)
          return Pe(
            "اطلاعات تغییر کرده است. فهرست را بازخوانی کنید.",
            "Refresh the directory and retry."
          );
        if (ve.status === 400)
          return Pe(
            "اطلاعات، ایمیل و نقش را بررسی کنید.",
            "Check profile, email and role."
          );
        if (!ve.ok) throw Error();
        v.value = (...Ie) => ue(...Ie), s.value = !1;
      } catch {
        u.value = n(
          "ذخیره انجام نشد. دوباره تلاش کنید.",
          "Could not save. Try again."
        );
      } finally {
        d.value = !1;
      }
    }
    const ne = P(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 142
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 160 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 108 },
      { key: "role", label: n("نقش", "Role"), options: i.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([q, { label: L }]) => ({
          value: q,
          label: L
        })),
        width: 110
      }
    ]);
    async function ue({ page: q, size: L, search: A, sort: ce, filters: pe }, H) {
      const M = new URLSearchParams({ page: q, size: L, search: A });
      for (const { key: Ce, desc: Ae } of ce)
        M.append("sort", (Ae ? "-" : "") + Ce);
      for (const Ce of ["status", "role"])
        for (const Ae of pe[Ce] ?? []) M.append(Ce, Ae);
      const X = await fetch("/admin/api/modules/users/members?" + M, {
        signal: H
      });
      if (!X.ok) throw Error(String(X.status));
      const z = await X.json();
      return H.aborted || (i.value = z.roles, f.value = z.assignable || []), z;
    }
    return (q, L) => (w(), O(de, null, [
      N(qw, {
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: ne.value,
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
        "load-page": v.value,
        onOpen: L[1] || (L[1] = (A) => y(A))
      }, {
        toolbar: $(() => [
          N(We, {
            variant: "soft",
            tone: h(jn).create.tone,
            onClick: L[0] || (L[0] = (A) => y({}, "create"))
          }, {
            default: $(() => [
              xe(te(g.create[0]), 1),
              N(Le, { name: "plus" })
            ]),
            _: 1
          }, 8, ["tone"])
        ]),
        actions: $(({ row: A }) => [
          (w(!0), O(de, null, Ve(C(A), (ce) => (w(), W(We, {
            key: ce,
            size: "sm",
            variant: "soft",
            tone: g[ce][2],
            "icon-label": A.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : g[ce][0],
            title: g[ce][0],
            onClick: Ge((pe) => y(A, ce), ["stop"])
          }, {
            icon: $(() => [
              N(Le, {
                name: g[ce][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": $(({ row: A }) => [
          V("span", Mw, [
            A.thumbnail ? (w(), O("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + A.thumbnail
            }, null, 8, Dw)) : (w(), O("span", Vw, te(Array.from(A.name || A.email)[0]), 1)),
            N(We, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": g.details[0] + " " + A.email,
              onClick: Ge((ce) => y(A, "details"), ["stop"])
            }, {
              default: $(() => [
                V("bdi", null, te(A.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": $(({ value: A }) => [
          V("bdi", Lw, te(A), 1)
        ]),
        "cell-phone": $(({ value: A }) => [
          V("bdi", Bw, te(A || "—"), 1)
        ]),
        "cell-role": $(({ row: A }) => [
          A.id === "owner" ? (w(), W(h(Yl), {
            key: 0,
            tone: "info"
          }, {
            default: $(() => [
              xe(te(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (w(), O("bdi", Nw, te(A.role || "—"), 1))
        ]),
        "cell-status": $(({ value: A }) => [
          N(h(Yl), {
            tone: l[A].tone
          }, {
            default: $(() => [
              xe(te(l[A].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["title", "locale", "columns", "load-page"]),
      N(ui, {
        modelValue: s.value,
        "onUpdate:modelValue": L[18] || (L[18] = (A) => s.value = A),
        title: ["profile", "details"].includes(p.value) ? n("نمایه کاربر", "User profile") : g[p.value][0],
        drawer: ""
      }, {
        default: $(() => [
          V("form", {
            class: "owner-profile",
            onSubmit: Ge(E, ["prevent"])
          }, [
            p.value === "create" && !f.value.length && o.value ? (w(), W(h(Vi), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: L[2] || (L[2] = (A) => o.value = !1)
            }, {
              default: $(() => [
                N(Le, {
                  name: "info",
                  size: 18
                }),
                V("span", null, te(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : Q("", !0),
            p.value === "profile" || p.value === "details" ? (w(), O(de, { key: 1 }, [
              V("div", jw, [
                T.value ? (w(), O("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + T.value,
                  alt: ""
                }, null, 8, Uw)) : (w(), O("span", Hw, te((c.value.name || c.value.email || "—")[0]), 1)),
                V("div", Kw, [
                  V("strong", null, [
                    V("bdi", null, te(c.value.name || "—"), 1)
                  ]),
                  V("small", null, te(c.value.role || "—"), 1)
                ]),
                p.value === "profile" ? (w(), W(_a, {
                  key: 2,
                  kind: "switch",
                  modelValue: c.value.enabled,
                  "onUpdate:modelValue": L[3] || (L[3] = (A) => c.value.enabled = A),
                  disabled: d.value || !x.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: $(() => [
                    xe(te(l[c.value.status === "pending" ? "pending" : c.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : c.value.status ? (w(), W(h(Yl), {
                  key: 3,
                  tone: l[c.value.status].tone
                }, {
                  default: $(() => [
                    xe(te(l[c.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : Q("", !0)
              ]),
              p.value === "details" ? (w(), O(de, { key: 0 }, [
                V("bdi", zw, te(c.value.email || "—"), 1),
                V("bdi", Ww, te(c.value.phone || "—"), 1)
              ], 64)) : Q("", !0)
            ], 64)) : p.value === "create" ? (w(), O(de, { key: 2 }, [
              N(Bt, {
                modelValue: c.value.firstName,
                "onUpdate:modelValue": L[4] || (L[4] = (A) => c.value.firstName = A),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: c.value.lastName,
                "onUpdate:modelValue": L[5] || (L[5] = (A) => c.value.lastName = A),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: c.value.email,
                "onUpdate:modelValue": L[6] || (L[6] = (A) => c.value.email = A),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: c.value.phone,
                "onUpdate:modelValue": L[7] || (L[7] = (A) => c.value.phone = A),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (w(), O(de, { key: 3 }, [
              V("bdi", null, te(c.value.name || c.value.email), 1),
              V("small", null, te(p.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            m.value ? (w(), W(Di, {
              key: 4,
              modelValue: c.value.nextRole,
              "onUpdate:modelValue": L[8] || (L[8] = (A) => c.value.nextRole = A),
              options: f.value.filter(
                (A) => p.value !== "role" || A.value !== c.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : Q("", !0),
            p.value === "password" || p.value === "create" ? (w(), O(de, { key: 5 }, [
              N(Ds, {
                modelValue: c.value.password,
                "onUpdate:modelValue": L[9] || (L[9] = (A) => c.value.password = A),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              N(Ds, {
                modelValue: c.value.confirmation,
                "onUpdate:modelValue": L[10] || (L[10] = (A) => c.value.confirmation = A),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : Q("", !0),
            p.value === "profile" ? (w(), O(de, { key: 6 }, [
              N(Bt, {
                modelValue: c.value.name,
                "onUpdate:modelValue": L[11] || (L[11] = (A) => c.value.name = A),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: c.value.phone,
                "onUpdate:modelValue": L[12] || (L[12] = (A) => c.value.phone = A),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              N(Bt, {
                modelValue: c.value.email,
                "onUpdate:modelValue": L[13] || (L[13] = (A) => c.value.email = A),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              V("div", Gw, [
                (w(), W(Ob, {
                  key: c.value.id + a.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: I
                })),
                T.value ? (w(), W(We, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: h(jn).delete.tone,
                  disabled: d.value || R.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: L[14] || (L[14] = (A) => r.value = !0)
                }, {
                  icon: $(() => [
                    N(Le, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : Q("", !0)
              ])
            ], 64)) : Q("", !0),
            u.value ? (w(), O("p", Jw, te(u.value), 1)) : Q("", !0),
            p.value !== "details" ? (w(), O("div", Yw, [
              N(We, {
                type: "submit",
                disabled: R.value || m.value && !c.value.nextRole,
                tone: p.value === "profile" ? "success" : g[p.value][2],
                variant: p.value === "profile" ? "ghost" : "solid",
                busy: d.value
              }, {
                default: $(() => [
                  xe(te(p.value === "profile" ? n("ذخیره", "Save") : g[p.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              N(We, {
                variant: "ghost",
                tone: p.value === "profile" ? "neutral" : "primary",
                disabled: d.value,
                onClick: L[15] || (L[15] = (A) => s.value = !1)
              }, {
                default: $(() => [
                  xe(te(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : Q("", !0)
          ], 32),
          N(ui, {
            modelValue: r.value,
            "onUpdate:modelValue": L[17] || (L[17] = (A) => r.value = A),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: $(() => [
              V("div", Xw, [
                N(We, {
                  variant: "ghost",
                  onClick: L[16] || (L[16] = (A) => r.value = !1)
                }, {
                  default: $(() => [
                    xe(te(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                N(We, {
                  tone: h(jn).delete.tone,
                  busy: d.value,
                  onClick: j
                }, {
                  default: $(() => [
                    xe(te(n("تأیید حذف", "Confirm removal")), 1)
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
}, Qw = /* @__PURE__ */ vd(Zw, [["__scopeId", "data-v-94cf18c6"]]), e1 = { class: "between" }, t1 = { class: "row" }, n1 = ["href"], l1 = { class: "row" }, o1 = ["aria-label", "aria-pressed"], i1 = { class: "between catalog-top" }, r1 = { key: 0 }, a1 = ["aria-label", "aria-expanded"], s1 = {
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
    return (l, o) => (w(), O(de, null, [
      V("header", null, [
        V("div", e1, [
          V("div", t1, [
            V("a", {
              class: "brand",
              href: e.home
            }, te(e.brand), 9, n1),
            o[2] || (o[2] = V("span", { class: "divider" }, null, -1)),
            V("strong", null, te(e.title), 1),
            re(l.$slots, "version")
          ]),
          V("div", l1, [
            re(l.$slots, "actions"),
            V("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: o[0] || (o[0] = (i) => t.value = !t.value)
            }, [
              N(Le, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, o1)
          ])
        ])
      ]),
      V("div", {
        class: Qe(["layout", { rail: n.value }])
      }, [
        V("aside", null, [
          V("div", i1, [
            n.value ? Q("", !0) : (w(), O("b", r1, te(e.menu), 1)),
            V("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: o[1] || (o[1] = (i) => {
                n.value = !n.value, l.$emit("toggle");
              })
            }, [
              N(Le, {
                name: "panel-right",
                size: 18
              })
            ], 8, a1)
          ]),
          re(l.$slots, "navigation")
        ]),
        V("main", null, [
          re(l.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, u1 = {
  key: 0,
  role: "alert"
}, c1 = ["disabled"], d1 = ["aria-current", "aria-label", "title"], f1 = { key: 0 }, p1 = { key: 0 }, v1 = ["href", "aria-current", "title", "aria-label"], h1 = { key: 0 }, m1 = { class: "heading" }, g1 = { class: "between page-path" }, y1 = {
  key: 0,
  class: "docs-actions"
}, b1 = {
  key: 0,
  class: "docs-view"
}, w1 = ["title", "src"], C1 = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (I, T) => t ? I : T, l = n("مستندات توسعه", "Developer documentation"), o = n("پیشخوان", "Dashboard"), i = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": Qw
    }), r = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: I }) => ({
        ...I,
        component: i["./modules/" + I.module + "/pages/" + I.page + ".vue"]
      })
    ).filter((I) => I.component), a = [...new Set(r.map((I) => I.group))], s = D(location.hash.slice(1)), d = () => {
      s.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", d), $t(() => window.removeEventListener("hashchange", d));
    const u = P(() => s.value.endsWith("/scalar")), c = P(
      () => r.find((I) => I.page === s.value.replace(/\/scalar$/, ""))
    ), v = [
      { value: "panel", label: n("API پنل مدیریت", "Panel API") },
      { value: "service", label: n("سرویس مستقل", "Standalone service") },
      { value: "iam", label: n("ارتباط بین سرویس‌ها", "Service to service") }
    ], f = D("panel");
    Kt(() => {
      s.value && (f.value = "panel");
    });
    const p = P(() => {
      var T;
      const I = (T = c.value) == null ? void 0 : T.moduleTitle;
      return I ? n("ماژول " + I, I + " module") : o;
    }), g = P(() => {
      var I;
      return ((I = c.value) == null ? void 0 : I.title) ?? o;
    }), C = D(localStorage.getItem("admin-theme") === "dark"), y = D(!1), b = D(!1), m = D(!1);
    Kt(() => {
      document.body.classList.toggle("dark", C.value), localStorage.setItem("admin-theme", C.value ? "dark" : "light");
    });
    async function x() {
      b.value = !0, m.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      m.value = !0, b.value = !1;
    }
    function R() {
      location.hash = c.value.page + (u.value ? "" : "/scalar");
    }
    return (I, T) => (w(), W(s1, {
      dark: C.value,
      "onUpdate:dark": T[1] || (T[1] = (j) => C.value = j),
      rail: y.value,
      "onUpdate:rail": T[2] || (T[2] = (j) => y.value = j),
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
        m.value ? (w(), O("span", u1, te(n("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Q("", !0),
        V("button", {
          type: "button",
          class: "guide sign-out",
          disabled: b.value,
          onClick: x
        }, [
          N(Le, { name: "log-out" }),
          xe(te(n("خروج", "Sign out")), 1)
        ], 8, c1)
      ]),
      navigation: $(() => [
        V("nav", {
          class: Qe(y.value ? "mini-nav" : "catalog-nav")
        }, [
          V("a", {
            href: "/admin",
            "aria-current": c.value ? void 0 : "page",
            "aria-label": h(o),
            title: h(o)
          }, [
            N(Le, {
              name: "layout-dashboard",
              size: 17
            }),
            y.value ? Q("", !0) : (w(), O("span", f1, te(h(o)), 1))
          ], 8, d1),
          (w(), O(de, null, Ve(a, (j) => (w(), O(de, { key: j }, [
            y.value ? Q("", !0) : (w(), O("h3", p1, te(j), 1)),
            (w(!0), O(de, null, Ve(h(r).filter((E) => E.group === j), (E) => (w(), O("a", {
              key: E.page,
              href: "#" + E.page,
              "aria-current": c.value === E ? "page" : void 0,
              title: E.title,
              "aria-label": E.title
            }, [
              N(Le, {
                name: E.icon,
                size: 17
              }, null, 8, ["name"]),
              y.value ? Q("", !0) : (w(), O("span", h1, te(E.title), 1))
            ], 8, v1))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: $(() => [
        V("div", m1, [
          V("h1", null, te(p.value), 1)
        ]),
        V("div", g1, [
          N(h(dd), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ...c.value && u.value ? [{ text: g.value, href: "#" + c.value.page }, { text: h(l) }] : [{ text: g.value }]
            ]
          }, null, 8, ["label", "items"]),
          c.value ? (w(), O("div", y1, [
            u.value && c.value.serviceDocs ? (w(), O("div", b1, [
              N(Di, {
                modelValue: f.value,
                "onUpdate:modelValue": T[0] || (T[0] = (j) => f.value = j),
                label: n("نوع API", "API type"),
                options: v,
                searchable: !1,
                clearable: !1,
                grouped: !1
              }, null, 8, ["modelValue", "label"])
            ])) : Q("", !0),
            N(We, {
              size: "sm",
              tone: "info",
              variant: "soft",
              onClick: R
            }, {
              default: $(() => [
                xe(te(u.value ? n("بازگشت", "Back") : h(l)), 1),
                N(Le, {
                  name: u.value ? "chevron-left" : "clipboard-list"
                }, null, 8, ["name"])
              ]),
              _: 1
            })
          ])) : Q("", !0)
        ]),
        c.value ? (w(), O(de, { key: 0 }, [
          u.value ? (w(), O("iframe", {
            key: 0,
            title: h(l),
            src: "/admin/docs/" + encodeURIComponent(c.value.module) + "?panel=1&mode=" + (C.value ? "dark" : "light") + (c.value.serviceDocs && f.value !== "panel" ? "&view=" + f.value : "")
          }, null, 8, w1)) : (w(), W(_i(c.value.component), {
            key: c.value.page
          }))
        ], 64)) : Q("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, _1 = /* @__PURE__ */ vd(C1, [["__scopeId", "data-v-991b808f"]]);
Zp(_1).mount("#lab");
