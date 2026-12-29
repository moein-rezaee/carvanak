var hd = Object.defineProperty;
var xa = (e) => {
  throw TypeError(e);
};
var md = (e, t, n) => t in e ? hd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Tt = (e, t, n) => md(e, typeof t != "symbol" ? t + "" : t, n), gd = (e, t, n) => t.has(e) || xa("Cannot " + n);
var Rl = (e, t, n) => (gd(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Sa = (e, t, n) => t.has(e) ? xa("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Li(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Me = {}, dl = [], Xt = () => {
}, js = () => !1, cr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Bi = (e) => e.startsWith("onUpdate:"), nt = Object.assign, Ni = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, yd = Object.prototype.hasOwnProperty, De = (e, t) => yd.call(e, t), be = Array.isArray, fl = (e) => uo(e) === "[object Map]", Sl = (e) => uo(e) === "[object Set]", ka = (e) => uo(e) === "[object Date]", ke = (e) => typeof e == "function", Je = (e) => typeof e == "string", Ut = (e) => typeof e == "symbol", Be = (e) => e !== null && typeof e == "object", Us = (e) => (Be(e) || ke(e)) && ke(e.then) && ke(e.catch), Hs = Object.prototype.toString, uo = (e) => Hs.call(e), bd = (e) => uo(e).slice(8, -1), Ks = (e) => uo(e) === "[object Object]", ji = (e) => Je(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Nl = /* @__PURE__ */ Li(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), dr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, wd = /-\w/g, xt = dr(
  (e) => e.replace(wd, (t) => t.slice(1).toUpperCase())
), Cd = /\B([A-Z])/g, pn = dr(
  (e) => e.replace(Cd, "-$1").toLowerCase()
), fr = dr((e) => e.charAt(0).toUpperCase() + e.slice(1)), jl = dr(
  (e) => e ? `on${fr(e)}` : ""
), yt = (e, t) => !Object.is(e, t), Io = (e, ...t) => {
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
const pr = () => Ea || (Ea = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Zt(e) {
  if (be(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], o = Je(l) ? Ed(l) : Zt(l);
      if (o)
        for (const r in o)
          t[r] = o[r];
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
  return t && !Je(t) && (e.class = Qe(t)), n && (e.style = Zt(n)), e;
}
const Od = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ad = /* @__PURE__ */ Li(Od);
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
    const o = Object.keys(e).length, r = Object.keys(t).length;
    if (o !== r)
      return !1;
    for (const i in e) {
      const a = e.hasOwnProperty(i), s = t.hasOwnProperty(i);
      if (a && !s || !a && s || !Jn(e[i], t[i]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Ui(e, t) {
  return e.findIndex((n) => Jn(n, t));
}
const Gs = (e) => !!(e && e.__v_isRef === !0), te = (e) => Je(e) ? e : e == null ? "" : be(e) || Be(e) && (e.toString === Hs || !ke(e.toString)) ? Gs(e) ? te(e.value) : JSON.stringify(e, Js, 2) : String(e), Js = (e, t) => Gs(t) ? Js(e, t.value) : fl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, o], r) => (n[Br(l, r) + " =>"] = o, n),
    {}
  )
} : Sl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Br(n))
} : Ut(t) ? Br(t) : Be(t) && !be(t) && !Ks(t) ? String(t) : t, Br = (e, t = "") => {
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
const Nr = /* @__PURE__ */ new WeakSet();
class Zs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, dt && dt.active && dt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Nr.has(this) && (Nr.delete(this), this.trigger()));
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
        zi(t);
      this.deps = this.depsTail = void 0, Oa(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Nr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ci(this) && this.run();
  }
  get dirty() {
    return ci(this);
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
function Hi() {
  Qs++;
}
function Ki() {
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
    l.version === -1 ? (l === n && (n = o), zi(l), $d(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = o;
  }
  e.deps = t, e.depsTail = n;
}
function ci(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (lu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function lu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Xl) || (e.globalVersion = Xl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ci(e))))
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
function zi(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: o } = e;
  if (l && (l.nextSub = o, e.prevSub = void 0), o && (o.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      zi(r, !0);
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
class Td {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class vr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ue || !jt || Ue === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ue)
      n = this.activeLink = new Td(Ue, this), Ue.deps ? (n.prevDep = Ue.depsTail, Ue.depsTail.nextDep = n, Ue.depsTail = n) : Ue.deps = Ue.depsTail = n, ru(n);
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
    Hi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ki();
    }
  }
}
function ru(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        ru(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Uo = /* @__PURE__ */ new WeakMap(), Wn = Symbol(
  ""
), di = Symbol(
  ""
), Zl = Symbol(
  ""
);
function ft(e, t, n) {
  if (jt && Ue) {
    let l = Uo.get(e);
    l || Uo.set(e, l = /* @__PURE__ */ new Map());
    let o = l.get(n);
    o || (l.set(n, o = new vr()), o.map = l, o.key = n), o.track();
  }
}
function ln(e, t, n, l, o, r) {
  const i = Uo.get(e);
  if (!i) {
    Xl++;
    return;
  }
  const a = (s) => {
    s && s.trigger();
  };
  if (Hi(), t === "clear")
    i.forEach(a);
  else {
    const s = be(e), d = s && ji(n);
    if (s && n === "length") {
      const u = Number(l);
      i.forEach((c, v) => {
        (v === "length" || v === Zl || !Ut(v) && v >= u) && a(c);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)), d && a(i.get(Zl)), t) {
        case "add":
          s ? d && a(i.get("length")) : (a(i.get(Wn)), fl(e) && a(i.get(di)));
          break;
        case "delete":
          s || (a(i.get(Wn)), fl(e) && a(i.get(di)));
          break;
        case "set":
          fl(e) && a(i.get(Wn));
          break;
      }
  }
  Ki();
}
function Id(e, t) {
  const n = Uo.get(e);
  return n && n.get(t);
}
function ll(e) {
  const t = Re(e);
  return t === e ? t : (ft(t, "iterate", Zl), Ft(e) ? t : t.map(st));
}
function hr(e) {
  return ft(e = Re(e), "iterate", Zl), e;
}
const Rd = {
  __proto__: null,
  [Symbol.iterator]() {
    return jr(this, Symbol.iterator, st);
  },
  concat(...e) {
    return ll(this).concat(
      ...e.map((t) => be(t) ? ll(t) : t)
    );
  },
  entries() {
    return jr(this, "entries", (e) => (e[1] = st(e[1]), e));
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
    return Ur(this, "includes", e);
  },
  indexOf(...e) {
    return Ur(this, "indexOf", e);
  },
  join(e) {
    return ll(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ur(this, "lastIndexOf", e);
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
    return jr(this, "values", st);
  }
};
function jr(e, t, n) {
  const l = hr(e), o = l[t]();
  return l !== e && !Ft(e) && (o._next = o.next, o.next = () => {
    const r = o._next();
    return r.done || (r.value = n(r.value)), r;
  }), o;
}
const Fd = Array.prototype;
function tn(e, t, n, l, o, r) {
  const i = hr(e), a = i !== e && !Ft(e), s = i[t];
  if (s !== Fd[t]) {
    const c = s.apply(e, r);
    return a ? st(c) : c;
  }
  let d = n;
  i !== e && (a ? d = function(c, v) {
    return n.call(this, st(c), v, e);
  } : n.length > 2 && (d = function(c, v) {
    return n.call(this, c, v, e);
  }));
  const u = s.call(i, d, l);
  return a && o ? o(u) : u;
}
function Aa(e, t, n, l) {
  const o = hr(e);
  let r = n;
  return o !== e && (Ft(e) ? n.length > 3 && (r = function(i, a, s) {
    return n.call(this, i, a, s, e);
  }) : r = function(i, a, s) {
    return n.call(this, i, st(a), s, e);
  }), o[t](r, ...l);
}
function Ur(e, t, n) {
  const l = Re(e);
  ft(l, "iterate", Zl);
  const o = l[t](...n);
  return (o === -1 || o === !1) && Wi(n[0]) ? (n[0] = Re(n[0]), l[t](...n)) : o;
}
function Fl(e, t, n = []) {
  sn(), Hi();
  const l = Re(e)[t].apply(e, n);
  return Ki(), un(), l;
}
const qd = /* @__PURE__ */ Li("__proto__,__v_isRef,__isVue"), iu = new Set(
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
    const o = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !o;
    if (n === "__v_isReadonly")
      return o;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return l === (o ? r ? pu : fu : r ? du : cu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const i = be(t);
    if (!o) {
      let s;
      if (i && (s = Rd[n]))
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
    if ((Ut(n) ? iu.has(n) : qd(n)) || (o || ft(t, "get", n), r))
      return a;
    if (tt(a)) {
      const s = i && ji(n) ? a : a.value;
      return o && Be(s) ? pi(s) : s;
    }
    return Be(a) ? o ? pi(a) : El(a) : a;
  }
}
class su extends au {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, o) {
    let r = t[n];
    if (!this._isShallow) {
      const s = An(r);
      if (!Ft(l) && !An(l) && (r = Re(r), l = Re(l)), !be(t) && tt(r) && !tt(l))
        return s || (r.value = l), !0;
    }
    const i = be(t) && ji(n) ? Number(n) < t.length : De(t, n), a = Reflect.set(
      t,
      n,
      l,
      tt(t) ? t : o
    );
    return t === Re(o) && (i ? yt(l, r) && ln(t, "set", n, l) : ln(t, "add", n, l)), a;
  }
  deleteProperty(t, n) {
    const l = De(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && l && ln(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!Ut(n) || !iu.has(n)) && ft(t, "has", n), l;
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
const Dd = /* @__PURE__ */ new su(), Vd = /* @__PURE__ */ new uu(), Ld = /* @__PURE__ */ new su(!0), Bd = /* @__PURE__ */ new uu(!0), fi = (e) => e, mo = (e) => Reflect.getPrototypeOf(e);
function Nd(e, t, n) {
  return function(...l) {
    const o = this.__v_raw, r = Re(o), i = fl(r), a = e === "entries" || e === Symbol.iterator && i, s = e === "keys" && i, d = o[e](...l), u = n ? fi : t ? Ho : st;
    return !t && ft(
      r,
      "iterate",
      s ? di : Wn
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
      const r = this.__v_raw, i = Re(r), a = Re(o);
      e || (yt(o, a) && ft(i, "get", o), ft(i, "get", a));
      const { has: s } = mo(i), d = t ? fi : e ? Ho : st;
      if (s.call(i, o))
        return d(r.get(o));
      if (s.call(i, a))
        return d(r.get(a));
      r !== i && r.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && ft(Re(o), "iterate", Wn), o.size;
    },
    has(o) {
      const r = this.__v_raw, i = Re(r), a = Re(o);
      return e || (yt(o, a) && ft(i, "has", o), ft(i, "has", a)), o === a ? r.has(o) : r.has(o) || r.has(a);
    },
    forEach(o, r) {
      const i = this, a = i.__v_raw, s = Re(a), d = t ? fi : e ? Ho : st;
      return !e && ft(s, "iterate", Wn), a.forEach((u, c) => o.call(r, d(u), d(c), i));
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
        const r = Re(this);
        return mo(r).has.call(r, o) || (r.add(o), ln(r, "add", o, o)), this;
      },
      set(o, r) {
        !t && !Ft(r) && !An(r) && (r = Re(r));
        const i = Re(this), { has: a, get: s } = mo(i);
        let d = a.call(i, o);
        d || (o = Re(o), d = a.call(i, o));
        const u = s.call(i, o);
        return i.set(o, r), d ? yt(r, u) && ln(i, "set", o, r) : ln(i, "add", o, r), this;
      },
      delete(o) {
        const r = Re(this), { has: i, get: a } = mo(r);
        let s = i.call(r, o);
        s || (o = Re(o), s = i.call(r, o)), a && a.call(r, o);
        const d = r.delete(o);
        return s && ln(r, "delete", o, void 0), d;
      },
      clear() {
        const o = Re(this), r = o.size !== 0, i = o.clear();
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
    n[o] = Nd(o, e, t);
  }), n;
}
function mr(e, t) {
  const n = jd(e, t);
  return (l, o, r) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? l : Reflect.get(
    De(n, o) && o in l ? n : l,
    o,
    r
  );
}
const Ud = {
  get: /* @__PURE__ */ mr(!1, !1)
}, Hd = {
  get: /* @__PURE__ */ mr(!1, !0)
}, Kd = {
  get: /* @__PURE__ */ mr(!0, !1)
}, zd = {
  get: /* @__PURE__ */ mr(!0, !0)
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
  return An(e) ? e : gr(
    e,
    !1,
    Dd,
    Ud,
    cu
  );
}
function Jd(e) {
  return gr(
    e,
    !1,
    Ld,
    Hd,
    du
  );
}
function pi(e) {
  return gr(
    e,
    !0,
    Vd,
    Kd,
    fu
  );
}
function ol(e) {
  return gr(
    e,
    !0,
    Bd,
    zd,
    pu
  );
}
function gr(e, t, n, l, o) {
  if (!Be(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Gd(e);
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
function Wi(e) {
  return e ? !!e.__v_raw : !1;
}
function Re(e) {
  const t = e && e.__v_raw;
  return t ? Re(t) : e;
}
function vi(e) {
  return !De(e, "__v_skip") && Object.isExtensible(e) && zs(e, "__v_skip", !0), e;
}
const st = (e) => Be(e) ? El(e) : e, Ho = (e) => Be(e) ? pi(e) : e;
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
    this.dep = new vr(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Re(t), this._value = n ? t : st(t), this.__v_isShallow = n;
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
    const n = this.dep = new vr(), { get: l, set: o } = t(n.track.bind(n), n.trigger.bind(n));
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
    return Id(Re(this._object), this._key);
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
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new vr(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Xl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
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
  const { immediate: l, deep: o, once: r, scheduler: i, augmentJob: a, call: s } = n, d = (C) => o ? C : Ft(C) || o === !1 || o === 0 ? on(C, 1) : on(C);
  let u, c, v, f, p = !1, m = !1;
  if (tt(e) ? (c = () => e.value, p = Ft(e)) : _n(e) ? (c = () => d(e), p = !0) : be(e) ? (m = !0, p = e.some((C) => _n(C) || Ft(C)), c = () => e.map((C) => {
    if (tt(C))
      return C.value;
    if (_n(C))
      return d(C);
    if (ke(C))
      return s ? s(C, 2) : C();
  })) : ke(e) ? t ? c = s ? () => s(e, 2) : e : c = () => {
    if (v) {
      sn();
      try {
        v();
      } finally {
        un();
      }
    }
    const C = Hn;
    Hn = u;
    try {
      return s ? s(e, 3, [f]) : e(f);
    } finally {
      Hn = C;
    }
  } : c = Xt, t && o) {
    const C = c, T = o === !0 ? 1 / 0 : o;
    c = () => on(C(), T);
  }
  const _ = kl(), y = () => {
    u.stop(), _ && _.active && Ni(_.effects, u);
  };
  if (r && t) {
    const C = t;
    t = (...T) => {
      C(...T), y();
    };
  }
  let b = m ? new Array(e.length).fill(yo) : yo;
  const g = (C) => {
    if (!(!(u.flags & 1) || !u.dirty && !C))
      if (t) {
        const T = u.run();
        if (o || p || (m ? T.some((I, F) => yt(I, b[F])) : yt(T, b))) {
          v && v();
          const I = Hn;
          Hn = u;
          try {
            const F = [
              T,
              // pass undefined as the old value when it's changed for the first time
              b === yo ? void 0 : m && b[0] === yo ? [] : b,
              f
            ];
            b = T, s ? s(t, 3, F) : (
              // @ts-expect-error
              t(...F)
            );
          } finally {
            Hn = I;
          }
        }
      } else
        u.run();
  };
  return a && a(g), u = new Zs(c), u.scheduler = i ? () => i(g, !1) : g, f = (C) => rf(C, !1, u), v = u.onStop = () => {
    const C = Ko.get(u);
    if (C) {
      if (s)
        s(C, 4);
      else
        for (const T of C) T();
      Ko.delete(u);
    }
  }, t ? l ? g(!0) : b = u.run() : i ? i(g.bind(null, !0), !0) : u.run(), y.pause = u.pause.bind(u), y.resume = u.resume.bind(u), y.stop = y, y;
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
    yr(o, t, n);
  }
}
function Ht(e, t, n, l) {
  if (ke(e)) {
    const o = fo(e, t, n, l);
    return o && Us(o) && o.catch((r) => {
      yr(r, t, n);
    }), o;
  }
  if (be(e)) {
    const o = [];
    for (let r = 0; r < e.length; r++)
      o.push(Ht(e[r], t, n, l));
    return o;
  }
}
function yr(e, t, n, l = !0) {
  const o = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: i } = t && t.appContext.config || Me;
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
    if (r) {
      sn(), fo(r, null, 10, [
        e,
        s,
        d
      ]), un();
      return;
    }
  }
  sf(e, n, o, l, i);
}
function sf(e, t, n, l = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const bt = [];
let Jt = -1;
const pl = [];
let bn = null, al = 0;
const yu = /* @__PURE__ */ Promise.resolve();
let zo = null;
function je(e) {
  const t = zo || yu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function uf(e) {
  let t = Jt + 1, n = bt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, o = bt[l], r = Ql(o);
    r < e || r === e && o.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Gi(e) {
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
function Pa(e, t, n = Jt + 1) {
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
    for (Jt = 0; Jt < bt.length; Jt++) {
      const t = bt[Jt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), fo(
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
    Jt = -1, bt.length = 0, wu(), zo = null, (bt.length || pl.length) && Cu();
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
    const r = Wo(t);
    let i;
    try {
      i = e(...o);
    } finally {
      Wo(r), l._d && Yo(1);
    }
    return i;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function wt(e, t) {
  if (ut === null)
    return e;
  const n = Or(ut), l = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [r, i, a, s = Me] = t[o];
    r && (ke(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && on(i), l.push({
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
function Ln(e, t, n, l) {
  const o = e.dirs, r = t && t.dirs;
  for (let i = 0; i < o.length; i++) {
    const a = o[i];
    r && (a.oldValue = r[i].value);
    let s = a.dir[l];
    s && (sn(), Ht(s, n, 8, [
      e.el,
      a,
      e,
      t
    ]), un());
  }
}
const xu = Symbol("_vte"), df = (e) => e.__isTeleport, Kl = (e) => e && (e.disabled || e.disabled === ""), $a = (e) => e && (e.defer || e.defer === ""), Ta = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ia = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, hi = (e, t) => {
  const n = e && e.to;
  return Je(n) ? t ? t(n) : null : n;
}, Su = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, o, r, i, a, s, d) {
    const {
      mc: u,
      pc: c,
      pbc: v,
      o: { insert: f, querySelector: p, createText: m, createComment: _ }
    } = d, y = Kl(t.props);
    let { shapeFlag: b, children: g, dynamicChildren: C } = t;
    if (e == null) {
      const T = t.el = m(""), I = t.anchor = m("");
      f(T, n, l), f(I, n, l);
      const F = (E, ne) => {
        b & 16 && u(
          g,
          E,
          ne,
          o,
          r,
          i,
          a,
          s
        );
      }, z = () => {
        const E = t.target = hi(t.props, p), ne = ku(E, t, m, f);
        E && (i !== "svg" && Ta(E) ? i = "svg" : i !== "mathml" && Ia(E) && (i = "mathml"), o && o.isCE && (o.ce._teleportTargets || (o.ce._teleportTargets = /* @__PURE__ */ new Set())).add(E), y || (F(E, ne), Ro(t, !1)));
      };
      y && (F(n, I), Ro(t, !0)), $a(t.props) ? (t.el.__isMounted = !1, mt(() => {
        z(), delete t.el.__isMounted;
      }, r)) : z();
    } else {
      if ($a(t.props) && e.el.__isMounted === !1) {
        mt(() => {
          Su.process(
            e,
            t,
            n,
            l,
            o,
            r,
            i,
            a,
            s,
            d
          );
        }, r);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const T = t.anchor = e.anchor, I = t.target = e.target, F = t.targetAnchor = e.targetAnchor, z = Kl(e.props), E = z ? n : I, ne = z ? T : F;
      if (i === "svg" || Ta(I) ? i = "svg" : (i === "mathml" || Ia(I)) && (i = "mathml"), C ? (v(
        e.dynamicChildren,
        C,
        E,
        o,
        r,
        i,
        a
      ), Qi(e, t, !0)) : s || c(
        e,
        t,
        E,
        ne,
        o,
        r,
        i,
        a,
        !1
      ), y)
        z ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : bo(
          t,
          n,
          T,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ue = t.target = hi(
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
      } else z && bo(
        t,
        I,
        F,
        d,
        1
      );
      Ro(t, y);
    }
  },
  remove(e, t, n, { um: l, o: { remove: o } }, r) {
    const {
      shapeFlag: i,
      children: a,
      anchor: s,
      targetStart: d,
      targetAnchor: u,
      target: c,
      props: v
    } = e;
    if (c && (o(d), o(u)), r && o(s), i & 16) {
      const f = r || !Kl(v);
      for (let p = 0; p < a.length; p++) {
        const m = a[p];
        l(
          m,
          t,
          n,
          f,
          !!m.dynamicChildren
        );
      }
    }
  },
  move: bo,
  hydrate: ff
};
function bo(e, t, n, { o: { insert: l }, m: o }, r = 2) {
  r === 0 && l(e.targetAnchor, t, n);
  const { el: i, anchor: a, shapeFlag: s, children: d, props: u } = e, c = r === 2;
  if (c && l(i, t, n), (!c || Kl(u)) && s & 16)
    for (let v = 0; v < d.length; v++)
      o(
        d[v],
        t,
        n,
        2
      );
  c && l(a, t, n);
}
function ff(e, t, n, l, o, r, {
  o: { nextSibling: i, parentNode: a, querySelector: s, insert: d, createText: u }
}, c) {
  function v(m, _, y, b) {
    _.anchor = c(
      i(m),
      _,
      a(m),
      n,
      l,
      o,
      r
    ), _.targetStart = y, _.targetAnchor = b;
  }
  const f = t.target = hi(
    t.props,
    s
  ), p = Kl(t.props);
  if (f) {
    const m = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        v(
          e,
          t,
          m,
          m && i(m)
        );
      else {
        t.anchor = i(e);
        let _ = m;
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
        t.targetAnchor || ku(f, t, u, d), c(
          m && i(m),
          t,
          f,
          n,
          l,
          o,
          r
        );
      }
    Ro(t, p);
  } else p && t.shapeFlag & 16 && v(e, t, e, i(e));
  return t.anchor && i(t.anchor);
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
  const o = t.targetStart = n(""), r = t.targetAnchor = n("");
  return o[xu] = r, e && (l(o, e), l(r, e)), r;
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
const It = [Function, Array], hf = {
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
function mf(e, t) {
  const { leavingVNodes: n } = e;
  let l = n.get(t.type);
  return l || (l = /* @__PURE__ */ Object.create(null), n.set(t.type, l)), l;
}
function mi(e, t, n, l, o) {
  const {
    appear: r,
    mode: i,
    persisted: a = !1,
    onBeforeEnter: s,
    onEnter: d,
    onAfterEnter: u,
    onEnterCancelled: c,
    onBeforeLeave: v,
    onLeave: f,
    onAfterLeave: p,
    onLeaveCancelled: m,
    onBeforeAppear: _,
    onAppear: y,
    onAfterAppear: b,
    onAppearCancelled: g
  } = t, C = String(e.key), T = mf(n, e), I = (E, ne) => {
    E && Ht(
      E,
      l,
      9,
      ne
    );
  }, F = (E, ne) => {
    const ue = ne[1];
    I(E, ne), be(E) ? E.every((q) => q.length <= 1) && ue() : E.length <= 1 && ue();
  }, z = {
    mode: i,
    persisted: a,
    beforeEnter(E) {
      let ne = s;
      if (!n.isMounted)
        if (r)
          ne = _ || s;
        else
          return;
      E[Kn] && E[Kn](
        !0
        /* cancelled */
      );
      const ue = T[C];
      ue && sl(e, ue) && ue.el[Kn] && ue.el[Kn](), I(ne, [E]);
    },
    enter(E) {
      let ne = d, ue = u, q = c;
      if (!n.isMounted)
        if (r)
          ne = y || d, ue = b || u, q = g || c;
        else
          return;
      let L = !1;
      const O = E[wo] = (ce) => {
        L || (L = !0, ce ? I(q, [E]) : I(ue, [E]), z.delayedLeave && z.delayedLeave(), E[wo] = void 0);
      };
      ne ? F(ne, [E, O]) : O();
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
      const L = E[Kn] = (O) => {
        q || (q = !0, ne(), O ? I(m, [E]) : I(p, [E]), E[Kn] = void 0, T[ue] === e && delete T[ue]);
      };
      T[ue] = e, f ? F(f, [E, L]) : L();
    },
    clone(E) {
      return mi(
        E,
        t,
        n,
        l
      );
    }
  };
  return z;
}
function eo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, eo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Eu(e, t = !1, n) {
  let l = [], o = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    const a = n == null ? i.key : String(n) + String(i.key != null ? i.key : r);
    i.type === de ? (i.patchFlag & 128 && o++, l = l.concat(
      Eu(i.children, t, a)
    )) : (t || i.type !== Kt) && l.push(a != null ? $n(i, { key: a }) : i);
  }
  if (o > 1)
    for (let r = 0; r < l.length; r++)
      l[r].patchFlag = -2;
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
function br() {
  const e = rt();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ou(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Go = /* @__PURE__ */ new WeakMap();
function zl(e, t, n, l, o = !1) {
  if (be(e)) {
    e.forEach(
      (p, m) => zl(
        p,
        t && (be(t) ? t[m] : t),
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
  const r = l.shapeFlag & 4 ? Or(l.component) : l.el, i = o ? null : r, { i: a, r: s } = e, d = t && t.r, u = a.refs === Me ? a.refs = {} : a.refs, c = a.setupState, v = Re(c), f = c === Me ? js : (p) => De(v, p);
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
    fo(s, a, 12, [i, u]);
  else {
    const p = Je(s), m = tt(s);
    if (p || m) {
      const _ = () => {
        if (e.f) {
          const y = p ? f(s) ? c[s] : u[s] : s.value;
          if (o)
            be(y) && Ni(y, r);
          else if (be(y))
            y.includes(r) || y.push(r);
          else if (p)
            u[s] = [r], f(s) && (c[s] = u[s]);
          else {
            const b = [r];
            s.value = b, e.k && (u[e.k] = b);
          }
        } else p ? (u[s] = i, f(s) && (c[s] = i)) : m && (s.value = i, e.k && (u[e.k] = i));
      };
      if (i) {
        const y = () => {
          _(), Go.delete(e);
        };
        y.id = -1, Go.set(e, y), mt(y, n);
      } else
        Ra(e), _();
    }
  }
}
function Ra(e) {
  const t = Go.get(e);
  t && (t.flags |= 8, Go.delete(e));
}
pr().requestIdleCallback;
pr().cancelIdleCallback;
const vl = (e) => !!e.type.__asyncLoader, Au = (e) => e.type.__isKeepAlive;
function Ji(e, t) {
  Pu(e, "a", t);
}
function Yi(e, t) {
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
  if (wr(t, l, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      Au(o.parent.vnode) && gf(l, t, n, o), o = o.parent;
  }
}
function gf(e, t, n, l) {
  const o = wr(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  $t(() => {
    Ni(l[t], o);
  }, n);
}
function wr(e, t, n = pt, l = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...i) => {
      sn();
      const a = vo(n), s = Ht(t, n, e, i);
      return a(), un(), s;
    });
    return l ? o.unshift(r) : o.push(r), r;
  }
}
const vn = (e) => (t, n = pt) => {
  (!lo || e === "sp") && wr(e, (...l) => t(...l), n);
}, $u = vn("bm"), Ye = vn("m"), Cr = vn(
  "bu"
), Pn = vn("u"), Pt = vn(
  "bum"
), $t = vn("um"), yf = vn(
  "sp"
), bf = vn("rtg"), wf = vn("rtc");
function Cf(e, t = pt) {
  wr("ec", e, t);
}
const _f = "components", Tu = Symbol.for("v-ndc");
function _r(e) {
  return Je(e) ? xf(_f, e, !1) || e : e || Tu;
}
function xf(e, t, n = !0, l = !1) {
  const o = ut || pt;
  if (o) {
    const r = o.type;
    {
      const a = cp(
        r,
        !1
      );
      if (a && (a === t || a === xt(t) || a === fr(xt(t))))
        return r;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      Fa(o[e] || r[e], t) || // global registration
      Fa(o.appContext[e], t)
    );
    return !i && l ? r : i;
  }
}
function Fa(e, t) {
  return e && (e[t] || e[xt(t)] || e[fr(xt(t))]);
}
function Ve(e, t, n, l) {
  let o;
  const r = n, i = be(e);
  if (i || Je(e)) {
    const a = i && _n(e);
    let s = !1, d = !1;
    a && (s = !Ft(e), d = An(e), e = hr(e)), o = new Array(e.length);
    for (let u = 0, c = e.length; u < c; u++)
      o[u] = t(
        s ? d ? Ho(st(e[u])) : st(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let a = 0; a < e; a++)
      o[a] = t(a + 1, a, void 0, r);
  } else if (Be(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (a, s) => t(a, s, void 0, r)
      );
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let s = 0, d = a.length; s < d; s++) {
        const u = a[s];
        o[s] = t(e[u], u, s, r);
      }
    }
  else
    o = [];
  return o;
}
function ie(e, t, n = {}, l, o) {
  if (ut.ce || ut.parent && vl(ut.parent) && ut.parent.ce) {
    const d = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), w(), W(
      de,
      null,
      [j("slot", n, l && l())],
      d ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), w();
  const i = r && Iu(r(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  i && i.key, s = W(
    de,
    {
      key: (a && !Ut(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!i && l ? "_fb" : "")
    },
    i || (l ? l() : []),
    i && e._ === 1 ? 64 : -2
  );
  return s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), r && r._c && (r._d = !0), s;
}
function Iu(e) {
  return e.some((t) => no(t) ? !(t.type === Kt || t.type === de && !Iu(t.children)) : !0) ? e : null;
}
function Sf(e, t) {
  const n = {};
  for (const l in e)
    n[jl(l)] = e[l];
  return n;
}
const gi = (e) => e ? Qu(e) ? Or(e) : gi(e.parent) : null, Wl = (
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
    $parent: (e) => gi(e.parent),
    $root: (e) => gi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => qu(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Gi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = je.bind(e.proxy)),
    $watch: (e) => Wf.bind(e)
  })
), Hr = (e, t) => e !== Me && !e.__isScriptSetup && De(e, t), kf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: o, props: r, accessCache: i, type: a, appContext: s } = e;
    let d;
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
        if (Hr(l, t))
          return i[t] = 1, l[t];
        if (o !== Me && De(o, t))
          return i[t] = 2, o[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && De(d, t)
        )
          return i[t] = 3, r[t];
        if (n !== Me && De(n, t))
          return i[t] = 4, n[t];
        yi && (i[t] = 0);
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
      return i[t] = 4, n[t];
    if (
      // global properties
      v = s.config.globalProperties, De(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: o, ctx: r } = e;
    return Hr(o, t) ? (o[t] = n, !0) : l !== Me && De(l, t) ? (l[t] = n, !0) : De(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: o, propsOptions: r, type: i }
  }, a) {
    let s, d;
    return !!(n[a] || e !== Me && a[0] !== "$" && De(e, a) || Hr(t, a) || (s = r[0]) && De(s, a) || De(l, a) || De(Wl, a) || De(o.config.globalProperties, a) || (d = i.__cssModules) && d[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : De(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ef() {
  return Ru().slots;
}
function xr() {
  return Ru().attrs;
}
function Ru(e) {
  const t = rt();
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
let yi = !0;
function Af(e) {
  const t = qu(e), n = e.proxy, l = e.ctx;
  yi = !1, t.beforeCreate && qa(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: r,
    methods: i,
    watch: a,
    provide: s,
    inject: d,
    // lifecycle
    created: u,
    beforeMount: c,
    mounted: v,
    beforeUpdate: f,
    updated: p,
    activated: m,
    deactivated: _,
    beforeDestroy: y,
    beforeUnmount: b,
    destroyed: g,
    unmounted: C,
    render: T,
    renderTracked: I,
    renderTriggered: F,
    errorCaptured: z,
    serverPrefetch: E,
    // public API
    expose: ne,
    inheritAttrs: ue,
    // assets
    components: q,
    directives: L,
    filters: O
  } = t;
  if (d && Pf(d, l, null), i)
    for (const U in i) {
      const M = i[U];
      ke(M) && (l[U] = M.bind(n));
    }
  if (o) {
    const U = o.call(n, n);
    Be(U) && (e.data = El(U));
  }
  if (yi = !0, r)
    for (const U in r) {
      const M = r[U], X = ke(M) ? M.bind(n, n) : ke(M.get) ? M.get.bind(n, n) : Xt, K = !ke(M) && ke(M.set) ? M.set.bind(n) : Xt, Ce = P({
        get: X,
        set: K
      });
      Object.defineProperty(l, U, {
        enumerable: !0,
        configurable: !0,
        get: () => Ce.value,
        set: (Ae) => Ce.value = Ae
      });
    }
  if (a)
    for (const U in a)
      Fu(a[U], l, n, U);
  if (s) {
    const U = ke(s) ? s.call(n) : s;
    Reflect.ownKeys(U).forEach((M) => {
      Sr(M, U[M]);
    });
  }
  u && qa(u, e, "c");
  function pe(U, M) {
    be(M) ? M.forEach((X) => U(X.bind(n))) : M && U(M.bind(n));
  }
  if (pe($u, c), pe(Ye, v), pe(Cr, f), pe(Pn, p), pe(Ji, m), pe(Yi, _), pe(Cf, z), pe(wf, I), pe(bf, F), pe(Pt, b), pe($t, C), pe(yf, E), be(ne))
    if (ne.length) {
      const U = e.exposed || (e.exposed = {});
      ne.forEach((M) => {
        Object.defineProperty(U, M, {
          get: () => n[M],
          set: (X) => n[M] = X,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  T && e.render === Xt && (e.render = T), ue != null && (e.inheritAttrs = ue), q && (e.components = q), L && (e.directives = L), E && Ou(e);
}
function Pf(e, t, n = Xt) {
  be(e) && (e = bi(e));
  for (const l in e) {
    const o = e[l];
    let r;
    Be(o) ? "default" in o ? r = xn(
      o.from || l,
      o.default,
      !0
    ) : r = xn(o.from || l) : r = xn(o), tt(r) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (i) => r.value = i
    }) : t[l] = r;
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
    const r = t[e];
    ke(r) && fe(o, r);
  } else if (ke(e))
    fe(o, e.bind(n));
  else if (Be(e))
    if (be(e))
      e.forEach((r) => Fu(r, t, n, l));
    else {
      const r = ke(e.handler) ? e.handler.bind(n) : t[e.handler];
      ke(r) && fe(o, r, e);
    }
}
function qu(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: o,
    optionsCache: r,
    config: { optionMergeStrategies: i }
  } = e.appContext, a = r.get(t);
  let s;
  return a ? s = a : !o.length && !n && !l ? s = t : (s = {}, o.length && o.forEach(
    (d) => Jo(s, d, i, !0)
  ), Jo(s, t, i)), Be(t) && r.set(t, s), s;
}
function Jo(e, t, n, l = !1) {
  const { mixins: o, extends: r } = t;
  r && Jo(e, r, n, !0), o && o.forEach(
    (i) => Jo(e, i, n, !0)
  );
  for (const i in t)
    if (!(l && i === "expose")) {
      const a = $f[i] || n && n[i];
      e[i] = a ? a(e[i], t[i]) : t[i];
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
  watch: If,
  // provide / inject
  provide: Ma,
  inject: Tf
};
function Ma(e, t) {
  return t ? e ? function() {
    return nt(
      ke(e) ? e.call(this, this) : e,
      ke(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Tf(e, t) {
  return Ll(bi(e), bi(t));
}
function bi(e) {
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
function If(e, t) {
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
    const r = Mu(), i = /* @__PURE__ */ new WeakSet(), a = [];
    let s = !1;
    const d = r.app = {
      _uid: Rf++,
      _component: l,
      _props: o,
      _container: null,
      _context: r,
      _instance: null,
      version: pp,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...c) {
        return i.has(u) || (u && ke(u.install) ? (i.add(u), u.install(d, ...c)) : ke(u) && (i.add(u), u(d, ...c))), d;
      },
      mixin(u) {
        return r.mixins.includes(u) || r.mixins.push(u), d;
      },
      component(u, c) {
        return c ? (r.components[u] = c, d) : r.components[u];
      },
      directive(u, c) {
        return c ? (r.directives[u] = c, d) : r.directives[u];
      },
      mount(u, c, v) {
        if (!s) {
          const f = d._ceVNode || j(l, o);
          return f.appContext = r, v === !0 ? v = "svg" : v === !1 && (v = void 0), e(f, u, v), s = !0, d._container = u, u.__vue_app__ = d, Or(f.component);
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
        return r.provides[u] = c, d;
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
function Sr(e, t) {
  if (pt) {
    let n = pt.provides;
    const l = pt.parent && pt.parent.provides;
    l === n && (n = pt.provides = Object.create(l)), n[e] = t;
  }
}
function xn(e, t, n = !1) {
  const l = rt();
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
  const o = {}, r = Vu();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Bu(e, t, o, r);
  for (const i in e.propsOptions[0])
    i in o || (o[i] = void 0);
  n ? e.props = l ? o : Jd(o) : e.type.props ? e.props = o : e.props = r, e.attrs = r;
}
function Mf(e, t, n, l) {
  const {
    props: o,
    attrs: r,
    vnode: { patchFlag: i }
  } = e, a = Re(o), [s] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let c = 0; c < u.length; c++) {
        let v = u[c];
        if (kr(e.emitsOptions, v))
          continue;
        const f = t[v];
        if (s)
          if (De(r, v))
            f !== r[v] && (r[v] = f, d = !0);
          else {
            const p = xt(v);
            o[p] = wi(
              s,
              a,
              p,
              f,
              e,
              !1
            );
          }
        else
          f !== r[v] && (r[v] = f, d = !0);
      }
    }
  } else {
    Bu(e, t, o, r) && (d = !0);
    let u;
    for (const c in a)
      (!t || // for camelCase
      !De(t, c) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = pn(c)) === c || !De(t, u))) && (s ? n && // for camelCase
      (n[c] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[c] = wi(
        s,
        a,
        c,
        void 0,
        e,
        !0
      )) : delete o[c]);
    if (r !== a)
      for (const c in r)
        (!t || !De(t, c)) && (delete r[c], d = !0);
  }
  d && ln(e.attrs, "set", "");
}
function Bu(e, t, n, l) {
  const [o, r] = e.propsOptions;
  let i = !1, a;
  if (t)
    for (let s in t) {
      if (Nl(s))
        continue;
      const d = t[s];
      let u;
      o && De(o, u = xt(s)) ? !r || !r.includes(u) ? n[u] = d : (a || (a = {}))[u] = d : kr(e.emitsOptions, s) || (!(s in l) || d !== l[s]) && (l[s] = d, i = !0);
    }
  if (r) {
    const s = Re(n), d = a || Me;
    for (let u = 0; u < r.length; u++) {
      const c = r[u];
      n[c] = wi(
        o,
        s,
        c,
        d[c],
        e,
        !De(d, c)
      );
    }
  }
  return i;
}
function wi(e, t, n, l, o, r) {
  const i = e[n];
  if (i != null) {
    const a = De(i, "default");
    if (a && l === void 0) {
      const s = i.default;
      if (i.type !== Function && !i.skipFactory && ke(s)) {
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
const Df = /* @__PURE__ */ new WeakMap();
function Nu(e, t, n = !1) {
  const l = n ? Df : t.propsCache, o = l.get(e);
  if (o)
    return o;
  const r = e.props, i = {}, a = [];
  let s = !1;
  if (!ke(e)) {
    const u = (c) => {
      s = !0;
      const [v, f] = Nu(c, t, !0);
      nt(i, v), f && a.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!r && !s)
    return Be(e) && l.set(e, dl), dl;
  if (be(r))
    for (let u = 0; u < r.length; u++) {
      const c = xt(r[u]);
      Va(c) && (i[c] = Me);
    }
  else if (r)
    for (const u in r) {
      const c = xt(u);
      if (Va(c)) {
        const v = r[u], f = i[c] = be(v) || ke(v) ? { type: v } : nt({}, v), p = f.type;
        let m = !1, _ = !0;
        if (be(p))
          for (let y = 0; y < p.length; ++y) {
            const b = p[y], g = ke(b) && b.name;
            if (g === "Boolean") {
              m = !0;
              break;
            } else g === "String" && (_ = !1);
          }
        else
          m = ke(p) && p.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = m, f[
          1
          /* shouldCastTrue */
        ] = _, (m || De(f, "default")) && a.push(c);
      }
    }
  const d = [i, a];
  return Be(e) && l.set(e, d), d;
}
function Va(e) {
  return e[0] !== "$" && !Nl(e);
}
const Xi = (e) => e === "_" || e === "_ctx" || e === "$stable", Zi = (e) => be(e) ? e.map(Yt) : [Yt(e)], Vf = (e, t, n) => {
  if (t._n)
    return t;
  const l = $((...o) => Zi(t(...o)), n);
  return l._c = !1, l;
}, ju = (e, t, n) => {
  const l = e._ctx;
  for (const o in e) {
    if (Xi(o)) continue;
    const r = e[o];
    if (ke(r))
      t[o] = Vf(o, r, l);
    else if (r != null) {
      const i = Zi(r);
      t[o] = () => i;
    }
  }
}, Uu = (e, t) => {
  const n = Zi(t);
  e.slots.default = () => n;
}, Hu = (e, t, n) => {
  for (const l in t)
    (n || !Xi(l)) && (e[l] = t[l]);
}, Lf = (e, t, n) => {
  const l = e.slots = Vu();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Hu(l, t, n), n && zs(l, "_", o, !0)) : ju(t, l);
  } else t && Uu(e, t);
}, Bf = (e, t, n) => {
  const { vnode: l, slots: o } = e;
  let r = !0, i = Me;
  if (l.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : Hu(o, t, n) : (r = !t.$stable, ju(t, o)), i = t;
  } else t && (Uu(e, t), i = { default: 1 });
  if (r)
    for (const a in o)
      !Xi(a) && i[a] == null && delete o[a];
}, mt = ep;
function Nf(e) {
  return jf(e);
}
function jf(e, t) {
  const n = pr();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: o,
    patchProp: r,
    createElement: i,
    createText: a,
    createComment: s,
    setText: d,
    setElementText: u,
    parentNode: c,
    nextSibling: v,
    setScopeId: f = Xt,
    insertStaticContent: p
  } = e, m = (x, S, R, Z = null, J = null, G = null, ae = void 0, re = null, le = !!S.dynamicChildren) => {
    if (x === S)
      return;
    x && !sl(x, S) && (Z = Ee(x), Ae(x, J, G, !0), x = null), S.patchFlag === -2 && (le = !1, S.dynamicChildren = null);
    const { type: Y, ref: ge, shapeFlag: se } = S;
    switch (Y) {
      case Er:
        _(x, S, R, Z);
        break;
      case Kt:
        y(x, S, R, Z);
        break;
      case Fo:
        x == null && b(S, R, Z, ae);
        break;
      case de:
        q(
          x,
          S,
          R,
          Z,
          J,
          G,
          ae,
          re,
          le
        );
        break;
      default:
        se & 1 ? T(
          x,
          S,
          R,
          Z,
          J,
          G,
          ae,
          re,
          le
        ) : se & 6 ? L(
          x,
          S,
          R,
          Z,
          J,
          G,
          ae,
          re,
          le
        ) : (se & 64 || se & 128) && Y.process(
          x,
          S,
          R,
          Z,
          J,
          G,
          ae,
          re,
          le,
          Ot
        );
    }
    ge != null && J ? zl(ge, x && x.ref, G, S || x, !S) : ge == null && x && x.ref != null && zl(x.ref, null, G, x, !0);
  }, _ = (x, S, R, Z) => {
    if (x == null)
      l(
        S.el = a(S.children),
        R,
        Z
      );
    else {
      const J = S.el = x.el;
      S.children !== x.children && d(J, S.children);
    }
  }, y = (x, S, R, Z) => {
    x == null ? l(
      S.el = s(S.children || ""),
      R,
      Z
    ) : S.el = x.el;
  }, b = (x, S, R, Z) => {
    [x.el, x.anchor] = p(
      x.children,
      S,
      R,
      Z,
      x.el,
      x.anchor
    );
  }, g = ({ el: x, anchor: S }, R, Z) => {
    let J;
    for (; x && x !== S; )
      J = v(x), l(x, R, Z), x = J;
    l(S, R, Z);
  }, C = ({ el: x, anchor: S }) => {
    let R;
    for (; x && x !== S; )
      R = v(x), o(x), x = R;
    o(S);
  }, T = (x, S, R, Z, J, G, ae, re, le) => {
    S.type === "svg" ? ae = "svg" : S.type === "math" && (ae = "mathml"), x == null ? I(
      S,
      R,
      Z,
      J,
      G,
      ae,
      re,
      le
    ) : E(
      x,
      S,
      J,
      G,
      ae,
      re,
      le
    );
  }, I = (x, S, R, Z, J, G, ae, re) => {
    let le, Y;
    const { props: ge, shapeFlag: se, transition: ye, dirs: me } = x;
    if (le = x.el = i(
      x.type,
      G,
      ge && ge.is,
      ge
    ), se & 8 ? u(le, x.children) : se & 16 && z(
      x.children,
      le,
      null,
      Z,
      J,
      Kr(x, G),
      ae,
      re
    ), me && Ln(x, null, Z, "created"), F(le, x, x.scopeId, ae, Z), ge) {
      for (const ee in ge)
        ee !== "value" && !Nl(ee) && r(le, ee, null, ge[ee], G, Z);
      "value" in ge && r(le, "value", null, ge.value, G), (Y = ge.onVnodeBeforeMount) && Wt(Y, Z, x);
    }
    me && Ln(x, null, Z, "beforeMount");
    const N = Uf(J, ye);
    N && ye.beforeEnter(le), l(le, S, R), ((Y = ge && ge.onVnodeMounted) || N || me) && mt(() => {
      Y && Wt(Y, Z, x), N && ye.enter(le), me && Ln(x, null, Z, "mounted");
    }, J);
  }, F = (x, S, R, Z, J) => {
    if (R && f(x, R), Z)
      for (let G = 0; G < Z.length; G++)
        f(x, Z[G]);
    if (J) {
      let G = J.subTree;
      if (S === G || Yu(G.type) && (G.ssContent === S || G.ssFallback === S)) {
        const ae = J.vnode;
        F(
          x,
          ae,
          ae.scopeId,
          ae.slotScopeIds,
          J.parent
        );
      }
    }
  }, z = (x, S, R, Z, J, G, ae, re, le = 0) => {
    for (let Y = le; Y < x.length; Y++) {
      const ge = x[Y] = re ? wn(x[Y]) : Yt(x[Y]);
      m(
        null,
        ge,
        S,
        R,
        Z,
        J,
        G,
        ae,
        re
      );
    }
  }, E = (x, S, R, Z, J, G, ae) => {
    const re = S.el = x.el;
    let { patchFlag: le, dynamicChildren: Y, dirs: ge } = S;
    le |= x.patchFlag & 16;
    const se = x.props || Me, ye = S.props || Me;
    let me;
    if (R && Bn(R, !1), (me = ye.onVnodeBeforeUpdate) && Wt(me, R, S, x), ge && Ln(S, x, R, "beforeUpdate"), R && Bn(R, !0), (se.innerHTML && ye.innerHTML == null || se.textContent && ye.textContent == null) && u(re, ""), Y ? ne(
      x.dynamicChildren,
      Y,
      re,
      R,
      Z,
      Kr(S, J),
      G
    ) : ae || M(
      x,
      S,
      re,
      null,
      R,
      Z,
      Kr(S, J),
      G,
      !1
    ), le > 0) {
      if (le & 16)
        ue(re, se, ye, R, J);
      else if (le & 2 && se.class !== ye.class && r(re, "class", null, ye.class, J), le & 4 && r(re, "style", se.style, ye.style, J), le & 8) {
        const N = S.dynamicProps;
        for (let ee = 0; ee < N.length; ee++) {
          const oe = N[ee], he = se[oe], Se = ye[oe];
          (Se !== he || oe === "value") && r(re, oe, he, Se, J, R);
        }
      }
      le & 1 && x.children !== S.children && u(re, S.children);
    } else !ae && Y == null && ue(re, se, ye, R, J);
    ((me = ye.onVnodeUpdated) || ge) && mt(() => {
      me && Wt(me, R, S, x), ge && Ln(S, x, R, "updated");
    }, Z);
  }, ne = (x, S, R, Z, J, G, ae) => {
    for (let re = 0; re < S.length; re++) {
      const le = x[re], Y = S[re], ge = (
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
          R
        )
      );
      m(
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
  }, ue = (x, S, R, Z, J) => {
    if (S !== R) {
      if (S !== Me)
        for (const G in S)
          !Nl(G) && !(G in R) && r(
            x,
            G,
            S[G],
            null,
            J,
            Z
          );
      for (const G in R) {
        if (Nl(G)) continue;
        const ae = R[G], re = S[G];
        ae !== re && G !== "value" && r(x, G, re, ae, J, Z);
      }
      "value" in R && r(x, "value", S.value, R.value, J);
    }
  }, q = (x, S, R, Z, J, G, ae, re, le) => {
    const Y = S.el = x ? x.el : a(""), ge = S.anchor = x ? x.anchor : a("");
    let { patchFlag: se, dynamicChildren: ye, slotScopeIds: me } = S;
    me && (re = re ? re.concat(me) : me), x == null ? (l(Y, R, Z), l(ge, R, Z), z(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      S.children || [],
      R,
      ge,
      J,
      G,
      ae,
      re,
      le
    )) : se > 0 && se & 64 && ye && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    x.dynamicChildren ? (ne(
      x.dynamicChildren,
      ye,
      R,
      J,
      G,
      ae,
      re
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (S.key != null || J && S === J.subTree) && Qi(
      x,
      S,
      !0
      /* shallow */
    )) : M(
      x,
      S,
      R,
      ge,
      J,
      G,
      ae,
      re,
      le
    );
  }, L = (x, S, R, Z, J, G, ae, re, le) => {
    S.slotScopeIds = re, x == null ? S.shapeFlag & 512 ? J.ctx.activate(
      S,
      R,
      Z,
      ae,
      le
    ) : O(
      S,
      R,
      Z,
      J,
      G,
      ae,
      le
    ) : ce(x, S, le);
  }, O = (x, S, R, Z, J, G, ae) => {
    const re = x.component = ip(
      x,
      Z,
      J
    );
    if (Au(x) && (re.ctx.renderer = Ot), ap(re, !1, ae), re.asyncDep) {
      if (J && J.registerDep(re, pe, ae), !x.el) {
        const le = re.subTree = j(Kt);
        y(null, le, S, R), x.placeholder = le.el;
      }
    } else
      pe(
        re,
        x,
        S,
        R,
        J,
        G,
        ae
      );
  }, ce = (x, S, R) => {
    const Z = S.component = x.component;
    if (Zf(x, S, R))
      if (Z.asyncDep && !Z.asyncResolved) {
        U(Z, S, R);
        return;
      } else
        Z.next = S, Z.update();
    else
      S.el = x.el, Z.vnode = S;
  }, pe = (x, S, R, Z, J, G, ae) => {
    const re = () => {
      if (x.isMounted) {
        let { next: se, bu: ye, u: me, parent: N, vnode: ee } = x;
        {
          const qe = Ku(x);
          if (qe) {
            se && (se.el = ee.el, U(x, se, ae)), qe.asyncDep.then(() => {
              x.isUnmounted || re();
            });
            return;
          }
        }
        let oe = se, he;
        Bn(x, !1), se ? (se.el = ee.el, U(x, se, ae)) : se = ee, ye && Io(ye), (he = se.props && se.props.onVnodeBeforeUpdate) && Wt(he, N, se, ee), Bn(x, !0);
        const Se = Ba(x), Ie = x.subTree;
        x.subTree = Se, m(
          Ie,
          Se,
          // parent may have changed if it's in a teleport
          c(Ie.el),
          // anchor may have changed if it's in a fragment
          Ee(Ie),
          x,
          J,
          G
        ), se.el = Se.el, oe === null && Qf(x, Se.el), me && mt(me, J), (he = se.props && se.props.onVnodeUpdated) && mt(
          () => Wt(he, N, se, ee),
          J
        );
      } else {
        let se;
        const { el: ye, props: me } = S, { bm: N, m: ee, parent: oe, root: he, type: Se } = x, Ie = vl(S);
        Bn(x, !1), N && Io(N), !Ie && (se = me && me.onVnodeBeforeMount) && Wt(se, oe, S), Bn(x, !0);
        {
          he.ce && // @ts-expect-error _def is private
          he.ce._def.shadowRoot !== !1 && he.ce._injectChildStyle(Se);
          const qe = x.subTree = Ba(x);
          m(
            null,
            qe,
            R,
            Z,
            x,
            J,
            G
          ), S.el = qe.el;
        }
        if (ee && mt(ee, J), !Ie && (se = me && me.onVnodeMounted)) {
          const qe = S;
          mt(
            () => Wt(se, oe, qe),
            J
          );
        }
        (S.shapeFlag & 256 || oe && vl(oe.vnode) && oe.vnode.shapeFlag & 256) && x.a && mt(x.a, J), x.isMounted = !0, S = R = Z = null;
      }
    };
    x.scope.on();
    const le = x.effect = new Zs(re);
    x.scope.off();
    const Y = x.update = le.run.bind(le), ge = x.job = le.runIfDirty.bind(le);
    ge.i = x, ge.id = x.uid, le.scheduler = () => Gi(ge), Bn(x, !0), Y();
  }, U = (x, S, R) => {
    S.component = x;
    const Z = x.vnode.props;
    x.vnode = S, x.next = null, Mf(x, S.props, Z, R), Bf(x, S.children, R), sn(), Pa(x), un();
  }, M = (x, S, R, Z, J, G, ae, re, le = !1) => {
    const Y = x && x.children, ge = x ? x.shapeFlag : 0, se = S.children, { patchFlag: ye, shapeFlag: me } = S;
    if (ye > 0) {
      if (ye & 128) {
        K(
          Y,
          se,
          R,
          Z,
          J,
          G,
          ae,
          re,
          le
        );
        return;
      } else if (ye & 256) {
        X(
          Y,
          se,
          R,
          Z,
          J,
          G,
          ae,
          re,
          le
        );
        return;
      }
    }
    me & 8 ? (ge & 16 && He(Y, J, G), se !== Y && u(R, se)) : ge & 16 ? me & 16 ? K(
      Y,
      se,
      R,
      Z,
      J,
      G,
      ae,
      re,
      le
    ) : He(Y, J, G, !0) : (ge & 8 && u(R, ""), me & 16 && z(
      se,
      R,
      Z,
      J,
      G,
      ae,
      re,
      le
    ));
  }, X = (x, S, R, Z, J, G, ae, re, le) => {
    x = x || dl, S = S || dl;
    const Y = x.length, ge = S.length, se = Math.min(Y, ge);
    let ye;
    for (ye = 0; ye < se; ye++) {
      const me = S[ye] = le ? wn(S[ye]) : Yt(S[ye]);
      m(
        x[ye],
        me,
        R,
        null,
        J,
        G,
        ae,
        re,
        le
      );
    }
    Y > ge ? He(
      x,
      J,
      G,
      !0,
      !1,
      se
    ) : z(
      S,
      R,
      Z,
      J,
      G,
      ae,
      re,
      le,
      se
    );
  }, K = (x, S, R, Z, J, G, ae, re, le) => {
    let Y = 0;
    const ge = S.length;
    let se = x.length - 1, ye = ge - 1;
    for (; Y <= se && Y <= ye; ) {
      const me = x[Y], N = S[Y] = le ? wn(S[Y]) : Yt(S[Y]);
      if (sl(me, N))
        m(
          me,
          N,
          R,
          null,
          J,
          G,
          ae,
          re,
          le
        );
      else
        break;
      Y++;
    }
    for (; Y <= se && Y <= ye; ) {
      const me = x[se], N = S[ye] = le ? wn(S[ye]) : Yt(S[ye]);
      if (sl(me, N))
        m(
          me,
          N,
          R,
          null,
          J,
          G,
          ae,
          re,
          le
        );
      else
        break;
      se--, ye--;
    }
    if (Y > se) {
      if (Y <= ye) {
        const me = ye + 1, N = me < ge ? S[me].el : Z;
        for (; Y <= ye; )
          m(
            null,
            S[Y] = le ? wn(S[Y]) : Yt(S[Y]),
            R,
            N,
            J,
            G,
            ae,
            re,
            le
          ), Y++;
      }
    } else if (Y > ye)
      for (; Y <= se; )
        Ae(x[Y], J, G, !0), Y++;
    else {
      const me = Y, N = Y, ee = /* @__PURE__ */ new Map();
      for (Y = N; Y <= ye; Y++) {
        const Ne = S[Y] = le ? wn(S[Y]) : Yt(S[Y]);
        Ne.key != null && ee.set(Ne.key, Y);
      }
      let oe, he = 0;
      const Se = ye - N + 1;
      let Ie = !1, qe = 0;
      const ze = new Array(Se);
      for (Y = 0; Y < Se; Y++) ze[Y] = 0;
      for (Y = me; Y <= se; Y++) {
        const Ne = x[Y];
        if (he >= Se) {
          Ae(Ne, J, G, !0);
          continue;
        }
        let it;
        if (Ne.key != null)
          it = ee.get(Ne.key);
        else
          for (oe = N; oe <= ye; oe++)
            if (ze[oe - N] === 0 && sl(Ne, S[oe])) {
              it = oe;
              break;
            }
        it === void 0 ? Ae(Ne, J, G, !0) : (ze[it - N] = Y + 1, it >= qe ? qe = it : Ie = !0, m(
          Ne,
          S[it],
          R,
          null,
          J,
          G,
          ae,
          re,
          le
        ), he++);
      }
      const Ze = Ie ? Hf(ze) : dl;
      for (oe = Ze.length - 1, Y = Se - 1; Y >= 0; Y--) {
        const Ne = N + Y, it = S[Ne], Vt = S[Ne + 1], H = Ne + 1 < ge ? (
          // #13559, fallback to el placeholder for unresolved async component
          Vt.el || Vt.placeholder
        ) : Z;
        ze[Y] === 0 ? m(
          null,
          it,
          R,
          H,
          J,
          G,
          ae,
          re,
          le
        ) : Ie && (oe < 0 || Y !== Ze[oe] ? Ce(it, R, H, 2) : oe--);
      }
    }
  }, Ce = (x, S, R, Z, J = null) => {
    const { el: G, type: ae, transition: re, children: le, shapeFlag: Y } = x;
    if (Y & 6) {
      Ce(x.component.subTree, S, R, Z);
      return;
    }
    if (Y & 128) {
      x.suspense.move(S, R, Z);
      return;
    }
    if (Y & 64) {
      ae.move(x, S, R, Ot);
      return;
    }
    if (ae === de) {
      l(G, S, R);
      for (let se = 0; se < le.length; se++)
        Ce(le[se], S, R, Z);
      l(x.anchor, S, R);
      return;
    }
    if (ae === Fo) {
      g(x, S, R);
      return;
    }
    if (Z !== 2 && Y & 1 && re)
      if (Z === 0)
        re.beforeEnter(G), l(G, S, R), mt(() => re.enter(G), J);
      else {
        const { leave: se, delayLeave: ye, afterLeave: me } = re, N = () => {
          x.ctx.isUnmounted ? o(G) : l(G, S, R);
        }, ee = () => {
          G._isLeaving && G[Kn](
            !0
            /* cancelled */
          ), se(G, () => {
            N(), me && me();
          });
        };
        ye ? ye(G, N, ee) : ee();
      }
    else
      l(G, S, R);
  }, Ae = (x, S, R, Z = !1, J = !1) => {
    const {
      type: G,
      props: ae,
      ref: re,
      children: le,
      dynamicChildren: Y,
      shapeFlag: ge,
      patchFlag: se,
      dirs: ye,
      cacheIndex: me
    } = x;
    if (se === -2 && (J = !1), re != null && (sn(), zl(re, null, R, x, !0), un()), me != null && (S.renderCache[me] = void 0), ge & 256) {
      S.ctx.deactivate(x);
      return;
    }
    const N = ge & 1 && ye, ee = !vl(x);
    let oe;
    if (ee && (oe = ae && ae.onVnodeBeforeUnmount) && Wt(oe, S, x), ge & 6)
      Pe(x.component, R, Z);
    else {
      if (ge & 128) {
        x.suspense.unmount(R, Z);
        return;
      }
      N && Ln(x, null, S, "beforeUnmount"), ge & 64 ? x.type.remove(
        x,
        S,
        R,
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
        R,
        !1,
        !0
      ) : (G === de && se & 384 || !J && ge & 16) && He(le, S, R), Z && lt(x);
    }
    (ee && (oe = ae && ae.onVnodeUnmounted) || N) && mt(() => {
      oe && Wt(oe, S, x), N && Ln(x, null, S, "unmounted");
    }, R);
  }, lt = (x) => {
    const { type: S, el: R, anchor: Z, transition: J } = x;
    if (S === de) {
      Ke(R, Z);
      return;
    }
    if (S === Fo) {
      C(x);
      return;
    }
    const G = () => {
      o(R), J && !J.persisted && J.afterLeave && J.afterLeave();
    };
    if (x.shapeFlag & 1 && J && !J.persisted) {
      const { leave: ae, delayLeave: re } = J, le = () => ae(R, G);
      re ? re(x.el, G, le) : le();
    } else
      G();
  }, Ke = (x, S) => {
    let R;
    for (; x !== S; )
      R = v(x), o(x), x = R;
    o(S);
  }, Pe = (x, S, R) => {
    const { bum: Z, scope: J, job: G, subTree: ae, um: re, m: le, a: Y } = x;
    La(le), La(Y), Z && Io(Z), J.stop(), G && (G.flags |= 8, Ae(ae, x, S, R)), re && mt(re, S), mt(() => {
      x.isUnmounted = !0;
    }, S);
  }, He = (x, S, R, Z = !1, J = !1, G = 0) => {
    for (let ae = G; ae < x.length; ae++)
      Ae(x[ae], S, R, Z, J);
  }, Ee = (x) => {
    if (x.shapeFlag & 6)
      return Ee(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const S = v(x.anchor || x.el), R = S && S[xu];
    return R ? v(R) : S;
  };
  let ve = !1;
  const Te = (x, S, R) => {
    x == null ? S._vnode && Ae(S._vnode, null, null, !0) : m(
      S._vnode || null,
      x,
      S,
      null,
      null,
      null,
      R
    ), S._vnode = x, ve || (ve = !0, Pa(), wu(), ve = !1);
  }, Ot = {
    p: m,
    um: Ae,
    m: Ce,
    r: lt,
    mt: O,
    mc: z,
    pc: M,
    pbc: ne,
    n: Ee,
    o: e
  };
  return {
    render: Te,
    hydrate: void 0,
    createApp: Ff(Te)
  };
}
function Kr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Bn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Uf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Qi(e, t, n = !1) {
  const l = e.children, o = t.children;
  if (be(l) && be(o))
    for (let r = 0; r < l.length; r++) {
      const i = l[r];
      let a = o[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = o[r] = wn(o[r]), a.el = i.el), !n && a.patchFlag !== -2 && Qi(i, a)), a.type === Er && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = i.el), a.type === Kt && !a.el && (a.el = i.el);
    }
}
function Hf(e) {
  const t = e.slice(), n = [0];
  let l, o, r, i, a;
  const s = e.length;
  for (l = 0; l < s; l++) {
    const d = e[l];
    if (d !== 0) {
      if (o = n[n.length - 1], e[o] < d) {
        t[l] = o, n.push(l);
        continue;
      }
      for (r = 0, i = n.length - 1; r < i; )
        a = r + i >> 1, e[n[a]] < d ? r = a + 1 : i = a;
      d < e[n[r]] && (r > 0 && (t[l] = n[r - 1]), n[r] = l);
    }
  }
  for (r = n.length, i = n[r - 1]; r-- > 0; )
    n[r] = i, i = t[i];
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
function Qt(e, t) {
  return po(e, null, t);
}
function ea(e, t) {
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
  const { immediate: l, deep: o, flush: r, once: i } = n, a = nt({}, n), s = t && l || !t && r !== "post";
  let d;
  if (lo) {
    if (r === "sync") {
      const f = zf();
      d = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!s) {
      const f = () => {
      };
      return f.stop = Xt, f.resume = Xt, f.pause = Xt, f;
    }
  }
  const u = pt;
  a.call = (f, p, m) => Ht(f, u, p, m);
  let c = !1;
  r === "post" ? a.scheduler = (f) => {
    mt(f, u && u.suspense);
  } : r !== "sync" && (c = !0, a.scheduler = (f, p) => {
    p ? f() : Gi(f);
  }), a.augmentJob = (f) => {
    t && (f.flags |= 4), c && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const v = af(e, t, a);
  return lo && (d ? d.push(v) : s && v()), v;
}
function Wf(e, t, n) {
  const l = this.proxy, o = Je(e) ? e.includes(".") ? Wu(l, e) : () => l[e] : e.bind(l, l);
  let r;
  ke(t) ? r = t : (r = t.handler, n = t);
  const i = vo(this), a = po(o, r.bind(l), n);
  return i(), a;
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
  const l = rt(), o = xt(t), r = pn(t), i = Gu(e, o), a = mu((s, d) => {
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
        const m = l.vnode.props;
        m && // check if parent has passed v-model
        (t in m || o in m || r in m) && (`onUpdate:${t}` in m || `onUpdate:${o}` in m || `onUpdate:${r}` in m) || (u = f, d()), l.emit(`update:${t}`, p), yt(f, p) && yt(f, c) && !yt(p, v) && d(), c = f, v = p;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? i || Me : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Gu = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xt(t)}Modifiers`] || e[`${pn(t)}Modifiers`];
function Gf(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || Me;
  let o = n;
  const r = t.startsWith("update:"), i = r && Gu(l, t.slice(7));
  i && (i.trim && (o = n.map((u) => Je(u) ? u.trim() : u)), i.number && (o = n.map(jo)));
  let a, s = l[a = jl(t)] || // also try camelCase event handler (#2249)
  l[a = jl(xt(t))];
  !s && r && (s = l[a = jl(pn(t))]), s && Ht(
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
  const r = e.emits;
  let i = {}, a = !1;
  if (!ke(e)) {
    const s = (d) => {
      const u = Ju(d, t, !0);
      u && (a = !0, nt(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !r && !a ? (Be(e) && l.set(e, null), null) : (be(r) ? r.forEach((s) => i[s] = null) : nt(i, r), Be(e) && l.set(e, i), i);
}
function kr(e, t) {
  return !e || !cr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), De(e, t[0].toLowerCase() + t.slice(1)) || De(e, pn(t)) || De(e, t));
}
function Ba(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: o,
    propsOptions: [r],
    slots: i,
    attrs: a,
    emit: s,
    render: d,
    renderCache: u,
    props: c,
    data: v,
    setupState: f,
    ctx: p,
    inheritAttrs: m
  } = e, _ = Wo(e);
  let y, b;
  try {
    if (n.shapeFlag & 4) {
      const C = o || l, T = C;
      y = Yt(
        d.call(
          T,
          C,
          u,
          c,
          f,
          v,
          p
        )
      ), b = a;
    } else {
      const C = t;
      y = Yt(
        C.length > 1 ? C(
          c,
          { attrs: a, slots: i, emit: s }
        ) : C(
          c,
          null
        )
      ), b = t.props ? a : Yf(a);
    }
  } catch (C) {
    Gl.length = 0, yr(C, e, 1), y = j(Kt);
  }
  let g = y;
  if (b && m !== !1) {
    const C = Object.keys(b), { shapeFlag: T } = g;
    C.length && T & 7 && (r && C.some(Bi) && (b = Xf(
      b,
      r
    )), g = $n(g, b, !1, !0));
  }
  return n.dirs && (g = $n(g, null, !1, !0), g.dirs = g.dirs ? g.dirs.concat(n.dirs) : n.dirs), n.transition && eo(g, n.transition), y = g, Wo(_), y;
}
const Yf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || cr(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Xf = (e, t) => {
  const n = {};
  for (const l in e)
    (!Bi(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Zf(e, t, n) {
  const { props: l, children: o, component: r } = e, { props: i, children: a, patchFlag: s } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return l ? Na(l, i, d) : !!i;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let c = 0; c < u.length; c++) {
        const v = u[c];
        if (i[v] !== l[v] && !kr(d, v))
          return !0;
      }
    }
  } else
    return (o || a) && (!a || !a.$stable) ? !0 : l === i ? !1 : l ? i ? Na(l, i, d) : !0 : !!i;
  return !1;
}
function Na(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < l.length; o++) {
    const r = l[o];
    if (t[r] !== e[r] && !kr(n, r))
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
const de = Symbol.for("v-fgt"), Er = Symbol.for("v-txt"), Kt = Symbol.for("v-cmt"), Fo = Symbol.for("v-stc"), Gl = [];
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
function A(e, t, n, l, o, r) {
  return Xu(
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
function W(e, t, n, l, o) {
  return Xu(
    j(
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
function V(e, t = null, n = null, l = 0, o = null, r = e === de ? 0 : 1, i = !1, a = !1) {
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
    shapeFlag: r,
    patchFlag: l,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: ut
  };
  return a ? (ta(s, n), r & 128 && e.normalize(s)) : n && (s.shapeFlag |= Je(n) ? 8 : 16), gl > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  Ct && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && Ct.push(s), s;
}
const j = np;
function np(e, t = null, n = null, l = 0, o = null, r = !1) {
  if ((!e || e === Tu) && (e = Kt), no(e)) {
    const a = $n(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ta(a, n), gl > 0 && !r && Ct && (a.shapeFlag & 6 ? Ct[Ct.indexOf(e)] = a : Ct.push(a)), a.patchFlag = -2, a;
  }
  if (dp(e) && (e = e.__vccOpts), t) {
    t = Fn(t);
    let { class: a, style: s } = t;
    a && !Je(a) && (t.class = Qe(a)), Be(s) && (Wi(s) && !be(s) && (s = nt({}, s)), t.style = Zt(s));
  }
  const i = Je(e) ? 1 : Yu(e) ? 128 : df(e) ? 64 : Be(e) ? 4 : ke(e) ? 2 : 0;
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
function Fn(e) {
  return e ? Wi(e) || Lu(e) ? nt({}, e) : e : null;
}
function $n(e, t, n = !1, l = !1) {
  const { props: o, ref: r, patchFlag: i, children: a, transition: s } = e, d = t ? Oe(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Zu(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? be(r) ? r.concat(qo(t)) : [r, qo(t)] : qo(t)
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
  return j(Er, null, e, t);
}
function lp(e, t) {
  const n = j(Fo, null, e);
  return n.staticCount = t, n;
}
function Q(e = "", t = !1) {
  return t ? (w(), W(Kt, null, e)) : j(Kt, null, e);
}
function Yt(e) {
  return e == null || typeof e == "boolean" ? j(Kt) : be(e) ? j(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : no(e) ? wn(e) : j(Er, null, String(e));
}
function wn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : $n(e);
}
function ta(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (be(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), ta(e, o()), o._c && (o._d = !0));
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
        t.style = Zt([t.style, l.style]);
      else if (cr(o)) {
        const r = t[o], i = l[o];
        i && r !== i && !(be(r) && r.includes(i)) && (t[o] = r ? [].concat(r, i) : i);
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
const op = Mu();
let rp = 0;
function ip(e, t, n) {
  const l = e.type, o = (t ? t.appContext : e.appContext) || op, r = {
    uid: rp++,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Gf.bind(null, r), e.ce && e.ce(r), r;
}
let pt = null;
const rt = () => pt || ut;
let Xo, Ci;
{
  const e = pr(), t = (n, l) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(l), (r) => {
      o.length > 1 ? o.forEach((i) => i(r)) : o[0](r);
    };
  };
  Xo = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => pt = n
  ), Ci = t(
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
  t && Ci(t);
  const { props: l, children: o } = e.vnode, r = Qu(e);
  qf(e, l, r, t), Lf(e, o, n || t);
  const i = r ? sp(e, t) : void 0;
  return t && Ci(!1), i;
}
function sp(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, kf);
  const { setup: l } = n;
  if (l) {
    sn();
    const o = e.setupContext = l.length > 1 ? tc(e) : null, r = vo(e), i = fo(
      l,
      e,
      0,
      [
        e.props,
        o
      ]
    ), a = Us(i);
    if (un(), r(), (a || e.sp) && !vl(e) && Ou(e), a) {
      if (i.then(ja, ja), t)
        return i.then((s) => {
          Ua(e, s);
        }).catch((s) => {
          yr(s, e, 0);
        });
      e.asyncDep = i;
    } else
      Ua(e, i);
  } else
    ec(e);
}
function Ua(e, t, n) {
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Be(t) && (e.setupState = hu(t)), ec(e);
}
function ec(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || Xt);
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
function Or(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(hu(vi(e.exposed)), {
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
    return l === 2 ? Be(t) && !be(t) ? no(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && no(n) && (n = [n]), j(e, t, n));
  } finally {
    Yo(1);
  }
}
function na(e, t, n, l) {
  const o = n[l];
  if (o && fp(o, e))
    return o;
  const r = t();
  return r.memo = e.slice(), r.cacheIndex = l, n[l] = r;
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
let _i;
const Ha = typeof window < "u" && window.trustedTypes;
if (Ha)
  try {
    _i = /* @__PURE__ */ Ha.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const nc = _i ? (e) => _i.createHTML(e) : (e) => e, vp = "http://www.w3.org/2000/svg", hp = "http://www.w3.org/1998/Math/MathML", nn = typeof document < "u" ? document : null, Ka = nn && /* @__PURE__ */ nn.createElement("template"), mp = {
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
  insertStaticContent(e, t, n, l, o, r) {
    const i = n ? n.previousSibling : t.lastChild;
    if (o && (o === r || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === r || !(o = o.nextSibling)); )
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
      i ? i.nextSibling : t.firstChild,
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
    enterFromClass: r = `${n}-enter-from`,
    enterActiveClass: i = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: s = r,
    appearActiveClass: d = i,
    appearToClass: u = a,
    leaveFromClass: c = `${n}-leave-from`,
    leaveActiveClass: v = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, p = bp(o), m = p && p[0], _ = p && p[1], {
    onBeforeEnter: y,
    onEnter: b,
    onEnterCancelled: g,
    onLeave: C,
    onLeaveCancelled: T,
    onBeforeAppear: I = y,
    onAppear: F = b,
    onAppearCancelled: z = g
  } = t, E = (q, L, O, ce) => {
    q._enterCancelled = ce, yn(q, L ? u : a), yn(q, L ? d : i), O && O();
  }, ne = (q, L) => {
    q._isLeaving = !1, yn(q, c), yn(q, f), yn(q, v), L && L();
  }, ue = (q) => (L, O) => {
    const ce = q ? F : b, pe = () => E(L, q, O);
    Nn(ce, [L, pe]), Wa(() => {
      yn(L, q ? s : r), Gt(L, q ? u : a), za(ce) || Ga(L, l, m, pe);
    });
  };
  return nt(t, {
    onBeforeEnter(q) {
      Nn(y, [q]), Gt(q, r), Gt(q, i);
    },
    onBeforeAppear(q) {
      Nn(I, [q]), Gt(q, s), Gt(q, d);
    },
    onEnter: ue(!1),
    onAppear: ue(!0),
    onLeave(q, L) {
      q._isLeaving = !0;
      const O = () => ne(q, L);
      Gt(q, c), q._enterCancelled ? (Gt(q, v), xi(q)) : (xi(q), Gt(q, v)), Wa(() => {
        q._isLeaving && (yn(q, c), Gt(q, f), za(C) || Ga(q, l, _, O));
      }), Nn(C, [q, O]);
    },
    onEnterCancelled(q) {
      E(q, !1, void 0, !0), Nn(g, [q]);
    },
    onAppearCancelled(q) {
      E(q, !0, void 0, !0), Nn(z, [q]);
    },
    onLeaveCancelled(q) {
      ne(q), Nn(T, [q]);
    }
  });
}
function bp(e) {
  if (e == null)
    return null;
  if (Be(e))
    return [zr(e.enter), zr(e.leave)];
  {
    const t = zr(e);
    return [t, t];
  }
}
function zr(e) {
  return _d(e);
}
function Gt(e, t) {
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
  const o = e._endId = ++wp, r = () => {
    o === e._endId && l();
  };
  if (n != null)
    return setTimeout(r, n);
  const { type: i, timeout: a, propCount: s } = oc(e, t);
  if (!i)
    return l();
  const d = i + "end";
  let u = 0;
  const c = () => {
    e.removeEventListener(d, v), r();
  }, v = (f) => {
    f.target === e && ++u >= s && c();
  };
  setTimeout(() => {
    u < s && c();
  }, a + 1), e.addEventListener(d, v);
}
function oc(e, t) {
  const n = window.getComputedStyle(e), l = (p) => (n[p] || "").split(", "), o = l(`${mn}Delay`), r = l(`${mn}Duration`), i = Ja(o, r), a = l(`${ql}Delay`), s = l(`${ql}Duration`), d = Ja(a, s);
  let u = null, c = 0, v = 0;
  t === mn ? i > 0 && (u = mn, c = i, v = r.length) : t === ql ? d > 0 && (u = ql, c = d, v = s.length) : (c = Math.max(i, d), u = c > 0 ? i > d ? mn : ql : null, v = u ? u === mn ? r.length : s.length : 0);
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
function xi(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Cp(e, t, n) {
  const l = e[yl];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Zo = Symbol("_vod"), rc = Symbol("_vsh"), Rt = {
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
  e.style.display = t ? e[Zo] : "none", e[rc] = !t;
}
const _p = Symbol(""), xp = /(?:^|;)\s*display\s*:/;
function Sp(e, t, n) {
  const l = e.style, o = Je(n);
  let r = !1;
  if (n && !o) {
    if (t)
      if (Je(t))
        for (const i of t.split(";")) {
          const a = i.slice(0, i.indexOf(":")).trim();
          n[a] == null && Mo(l, a, "");
        }
      else
        for (const i in t)
          n[i] == null && Mo(l, i, "");
    for (const i in n)
      i === "display" && (r = !0), Mo(l, i, n[i]);
  } else if (o) {
    if (t !== n) {
      const i = l[_p];
      i && (n += ";" + i), l.cssText = n, r = xp.test(n);
    }
  } else t && e.removeAttribute("style");
  Zo in e && (e[Zo] = r ? l.display : "", e[rc] && (l.display = "none"));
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
const Za = ["Webkit", "Moz", "ms"], Wr = {};
function kp(e, t) {
  const n = Wr[t];
  if (n)
    return n;
  let l = xt(t);
  if (l !== "filter" && l in e)
    return Wr[t] = l;
  l = fr(l);
  for (let o = 0; o < Za.length; o++) {
    const r = Za[o] + l;
    if (r in e)
      return Wr[t] = r;
  }
  return t;
}
const Qa = "http://www.w3.org/1999/xlink";
function es(e, t, n, l, o, r = Ad(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Qa, t.slice(6, t.length)) : e.setAttributeNS(Qa, t, n) : n == null || r && !Ws(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Ut(n) ? String(n) : n
  );
}
function ts(e, t, n, l, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? nc(n) : n);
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
    a === "boolean" ? n = Ws(n) : n == null && a === "string" ? (n = "", i = !0) : a === "number" && (n = 0, i = !0);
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
function Ep(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const ns = Symbol("_vei");
function Op(e, t, n, l, o = null) {
  const r = e[ns] || (e[ns] = {}), i = r[t];
  if (l && i)
    i.value = l;
  else {
    const [a, s] = Ap(t);
    if (l) {
      const d = r[t] = Tp(
        l,
        o
      );
      rn(e, a, d, s);
    } else i && (Ep(e, a, i, s), r[t] = void 0);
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
let Gr = 0;
const Pp = /* @__PURE__ */ Promise.resolve(), $p = () => Gr || (Pp.then(() => Gr = 0), Gr = Date.now());
function Tp(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    Ht(
      Ip(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = $p(), n;
}
function Ip(e, t) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Rp = (e, t, n, l, o, r) => {
  const i = o === "svg";
  t === "class" ? Cp(e, l, i) : t === "style" ? Sp(e, n, l) : cr(t) ? Bi(t) || Op(e, t, n, l, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Fp(e, t, l, i)) ? (ts(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && es(e, t, l, i, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Je(l)) ? ts(e, xt(t), l, r, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), es(e, t, l, i));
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
const ic = /* @__PURE__ */ new WeakMap(), ac = /* @__PURE__ */ new WeakMap(), Qo = Symbol("_moveCb"), rs = Symbol("_enterCb"), qp = (e) => (delete e.props.mode, e), Mp = /* @__PURE__ */ qp({
  name: "TransitionGroup",
  props: /* @__PURE__ */ nt({}, gp, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = rt(), l = vf();
    let o, r;
    return Pn(() => {
      if (!o.length)
        return;
      const i = e.moveClass || `${e.name || "v"}-move`;
      if (!Np(
        o[0].el,
        n.vnode.el,
        i
      )) {
        o = [];
        return;
      }
      o.forEach(Vp), o.forEach(Lp);
      const a = o.filter(Bp);
      xi(n.vnode.el), a.forEach((s) => {
        const d = s.el, u = d.style;
        Gt(d, i), u.transform = u.webkitTransform = u.transitionDuration = "";
        const c = d[Qo] = (v) => {
          v && v.target !== d || (!v || v.propertyName.endsWith("transform")) && (d.removeEventListener("transitionend", c), d[Qo] = null, yn(d, i));
        };
        d.addEventListener("transitionend", c);
      }), o = [];
    }), () => {
      const i = Re(e), a = yp(i);
      let s = i.tag || de;
      if (o = [], r)
        for (let d = 0; d < r.length; d++) {
          const u = r[d];
          u.el && u.el instanceof Element && (o.push(u), eo(
            u,
            mi(
              u,
              a,
              l,
              n
            )
          ), ic.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      r = t.default ? Eu(t.default()) : [];
      for (let d = 0; d < r.length; d++) {
        const u = r[d];
        u.key != null && eo(
          u,
          mi(u, a, l, n)
        );
      }
      return j(s, null, r);
    };
  }
}), Dp = Mp;
function Vp(e) {
  const t = e.el;
  t[Qo] && t[Qo](), t[rs] && t[rs]();
}
function Lp(e) {
  ac.set(e, e.el.getBoundingClientRect());
}
function Bp(e) {
  const t = ic.get(e), n = ac.get(e), l = t.left - n.left, o = t.top - n.top;
  if (l || o) {
    const r = e.el.style;
    return r.transform = r.webkitTransform = `translate(${l}px,${o}px)`, r.transitionDuration = "0s", e;
  }
}
function Np(e, t, n) {
  const l = e.cloneNode(), o = e[yl];
  o && o.forEach((a) => {
    a.split(/\s+/).forEach((s) => s && l.classList.remove(s));
  }), n.split(/\s+/).forEach((a) => a && l.classList.add(a)), l.style.display = "none";
  const r = t.nodeType === 1 ? t : t.parentNode;
  r.appendChild(l);
  const { hasTransform: i } = oc(l);
  return r.removeChild(l), i;
}
const Tn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return be(t) ? (n) => Io(t, n) : t;
};
function jp(e) {
  e.target.composing = !0;
}
function is(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const qt = Symbol("_assign"), oo = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, o) {
    e[qt] = Tn(o);
    const r = l || o.props && o.props.type === "number";
    rn(e, t ? "change" : "input", (i) => {
      if (i.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = jo(a)), e[qt](a);
    }), n && rn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (rn(e, "compositionstart", jp), rn(e, "compositionend", is), rn(e, "change", is));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: o, number: r } }, i) {
    if (e[qt] = Tn(i), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? jo(e.value) : e.value, s = t ?? "";
    a !== s && (document.activeElement === e && e.type !== "range" && (l && t === n || o && e.value.trim() === s) || (e.value = s));
  }
}, Up = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[qt] = Tn(n), rn(e, "change", () => {
      const l = e._modelValue, o = bl(e), r = e.checked, i = e[qt];
      if (be(l)) {
        const a = Ui(l, o), s = a !== -1;
        if (r && !s)
          i(l.concat(o));
        else if (!r && s) {
          const d = [...l];
          d.splice(a, 1), i(d);
        }
      } else if (Sl(l)) {
        const a = new Set(l);
        r ? a.add(o) : a.delete(o), i(a);
      } else
        i(sc(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: as,
  beforeUpdate(e, t, n) {
    e[qt] = Tn(n), as(e, t, n);
  }
};
function as(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let o;
  if (be(t))
    o = Ui(t, l.props.value) > -1;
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
    e.checked = Jn(t, n.props.value), e[qt] = Tn(n), rn(e, "change", () => {
      e[qt](bl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[qt] = Tn(l), t !== n && (e.checked = Jn(t, l.props.value));
  }
}, Jl = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const o = Sl(t);
    rn(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (i) => i.selected).map(
        (i) => n ? jo(bl(i)) : bl(i)
      );
      e[qt](
        e.multiple ? o ? new Set(r) : r : r[0]
      ), e._assigning = !0, je(() => {
        e._assigning = !1;
      });
    }), e[qt] = Tn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    ss(e, t);
  },
  beforeUpdate(e, t, n) {
    e[qt] = Tn(n);
  },
  updated(e, { value: t }) {
    e._assigning || ss(e, t);
  }
};
function ss(e, t) {
  const n = e.multiple, l = be(t);
  if (!(n && !l && !Sl(t))) {
    for (let o = 0, r = e.options.length; o < r; o++) {
      const i = e.options[o], a = bl(i);
      if (n)
        if (l) {
          const s = typeof a;
          s === "string" || s === "number" ? i.selected = t.some((d) => String(d) === String(a)) : i.selected = Ui(t, a) > -1;
        } else
          i.selected = t.has(a);
      else if (Jn(bl(i), t)) {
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
  const i = zp(
    e.tagName,
    n.props && n.props.type
  )[o];
  i && i(e, t, n, l);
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
  return n[l] || (n[l] = ((o, ...r) => {
    for (let i = 0; i < t.length; i++) {
      const a = Gp[t[i]];
      if (a && a(o, t)) return;
    }
    return e(o, ...r);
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
    const r = pn(o.key);
    if (t.some(
      (i) => i === r || Jp[i] === r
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
    const r = t._component;
    !ke(r) && !r.render && !r.template && (r.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const i = n(o, !1, Qp(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), i;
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
      }, null, 8, nv)) : (w(), A("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, lv))
    ], 8, tv));
  }
};
function Si(e) {
  return typeof e == "string" ? `'${e}'` : new rv().serialize(e);
}
const ov = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", _o = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[ov.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Jr(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let o = 0; o < n; o++) {
    const r = e.charCodeAt(o), i = t.charCodeAt(o);
    if (r === i) continue;
    const a = r < 128 && _o[r] ? _o[r] : r + 128, s = i < 128 && _o[i] ? _o[i] : i + 128;
    if (a !== s) return a < s ? -1 : 1;
    l === 0 && (l = r > i ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const rv = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Sa(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, o) {
      const r = typeof l, i = typeof o;
      return r === "string" && i === "string" ? Jr(l, o) : r === "number" && i === "number" ? l - o : Jr(this.serialize(l, !0), this.serialize(o, !0));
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
        const d = l.toJSON();
        return i + (d !== null && typeof d == "object" ? this.$object(d) : `(${this.serialize(d)})`);
      }
      const a = Object.keys(l).sort(Jr);
      let s = `${i}{`;
      for (let d = 0; d < a.length; d++) {
        const u = a[d];
        s += `${u}:${this.serialize(l[u])}`, d < a.length - 1 && (s += ",");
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
        const [s, d] = r[a];
        i += `${this.serialize(s, !0)}:${this.serialize(d)}`, a < r.length - 1 && (i += ",");
      }
      return i + "}";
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
  return e === t || Si(e) === Si(t);
}
function iv(e, t, n) {
  const l = e.findIndex((a) => Sn(a, t)), o = e.findIndex((a) => Sn(a, n));
  if (l === -1 || o === -1) return [];
  const [r, i] = [l, o].sort((a, s) => a - s);
  return e.slice(r, i + 1);
}
function Yr(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const av = "2.13.1";
function sv(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function uv(e, t) {
  return [(o) => {
    const r = xn(t, o);
    if (r || r === null) return r;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (o) => (Sr(t, o), o)];
}
function cv(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${sv(t, n)}`);
  return uv(t, l);
}
function at(e, t) {
  return cv(av, e, t);
}
function la(e) {
  return typeof e == "string" && !e.includes("-");
}
function qn(e, t, n) {
  return !n && t !== "template" && la(t) ? e || void 0 : e;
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
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && la(e) && e !== "template" && !dv.includes(e) ? "true" : void 0;
}
function et() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function oa(e, t, n) {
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
function Ar(e, t) {
  return kl() ? (co(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Do() {
  const e = /* @__PURE__ */ new Set(), t = (r) => {
    e.delete(r);
  };
  return {
    on: (r) => {
      e.add(r);
      const i = () => t(r);
      return Ar(i), { off: i };
    },
    off: t,
    trigger: (...r) => Promise.all(Array.from(e).map((i) => i(...r))),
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
  return rt();
}
// @__NO_SIDE_EFFECTS__
function bv(e) {
  if (!kt) return e;
  let t = 0, n, l;
  const o = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...r) => (t += 1, l || (l = Xs(!0), n = l.run(() => e(...r))), Ar(o), n));
}
function cc(e, t = 1e4) {
  return mu((n, l) => {
    let o = Xe(e), r;
    const i = () => setTimeout(() => {
      o = Xe(e), l();
    }, Xe(t));
    return Ar(() => {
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
function wv(e, t) {
  yv() && Pt(e, t);
}
function Cv(e, t, n) {
  return fe(e, t, {
    ...n,
    immediate: !0
  });
}
const Pr = kt ? window : void 0;
function el(e) {
  var t;
  const n = Xe(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function ro(...e) {
  const t = (l, o, r, i) => (l.addEventListener(o, r, i), () => l.removeEventListener(o, r, i)), n = P(() => {
    const l = Vo(Xe(e[0])).filter((o) => o != null);
    return l.every((o) => typeof o != "string") ? l : void 0;
  });
  return Cv(() => {
    var l, o;
    return [
      (l = (o = n.value) === null || o === void 0 ? void 0 : o.map((r) => el(r))) !== null && l !== void 0 ? l : [Pr].filter((r) => r != null),
      Vo(Xe(n.value ? e[1] : e[0])),
      Vo(h(n.value ? e[2] : e[1])),
      Xe(n.value ? e[3] : e[2])
    ];
  }, ([l, o, r, i], a, s) => {
    if (!(l != null && l.length) || !(o != null && o.length) || !(r != null && r.length)) return;
    const d = mv(i) ? { ...i } : i, u = l.flatMap((c) => o.flatMap((v) => r.map((f) => t(c, v, f, d))));
    s(() => {
      u.forEach((c) => c());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function dc() {
  const e = At(!1), t = rt();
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
  const { window: l = Pr, ...o } = n;
  let r;
  const i = /* @__PURE__ */ _v(() => l && "MutationObserver" in l), a = () => {
    r && (r.disconnect(), r = void 0);
  }, s = fe(P(() => {
    const c = Vo(Xe(e)).map(el).filter(vv);
    return new Set(c);
  }), (c) => {
    a(), i.value && c.size && (r = new MutationObserver(t), c.forEach((v) => r.observe(v, o)));
  }, {
    immediate: !0,
    flush: "post"
  }), d = () => r == null ? void 0 : r.takeRecords(), u = () => {
    s(), a();
  };
  return Ar(u), {
    isSupported: i,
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
  const { target: o = Pr, eventName: r = "keydown", passive: i = !1, dedupe: a = !1 } = l, s = Sv(t);
  return ro(o, r, (u) => {
    u.repeat && Xe(a) || s(u) && n(u);
  }, i);
}
function Ev(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function cn(e, t, n, l = {}) {
  var o, r;
  const { clone: i = !1, passive: a = !1, eventName: s, deep: d = !1, defaultValue: u, shouldEmit: c } = l, v = rt(), f = n || (v == null ? void 0 : v.emit) || (v == null || (o = v.$emit) === null || o === void 0 ? void 0 : o.bind(v)) || (v == null || (r = v.proxy) === null || r === void 0 || (r = r.$emit) === null || r === void 0 ? void 0 : r.bind(v == null ? void 0 : v.proxy));
  let p = s;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const m = (b) => i ? typeof i == "function" ? i(b) : Ev(b) : b, _ = () => pv(e[t]) ? m(e[t]) : u, y = (b) => {
    c ? c(b) && f(p, b) : f(p, b);
  };
  if (a) {
    const b = D(_());
    let g = !1;
    return fe(() => e[t], (C) => {
      g || (g = !0, b.value = m(C), je(() => g = !1));
    }), fe(b, (C) => {
      !g && (C !== e[t] || d) && y(C);
    }, { deep: d }), b;
  } else return P({
    get() {
      return _();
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
const $v = (e, ...t) => Pv(e, Ov[e], t[0]), [Ol, _1] = /* @__PURE__ */ at("ConfigProvider"), er = /* @__PURE__ */ new WeakMap();
function fc(e, t) {
  let n = er.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, er.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function pc(e, t) {
  const n = er.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (er.delete(e), e.body.style.pointerEvents = n.original);
}
const ds = Symbol("useBodyScrollLock"), Tv = /* @__PURE__ */ bv(() => {
  const e = D(/* @__PURE__ */ new Map()), t = D();
  let n, l, o = 0;
  const r = P(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), i = Ol({ scrollBody: D(!0) });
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
      l = Iv(c), c.overflow = "hidden";
    }
  };
  return fe(r, (u, c) => {
    var m;
    if (!kt) return;
    if (o++, !u) {
      c && s();
      return;
    }
    const v = o;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, p = fs(document.documentElement) || fs(document.body);
    if (f > 0) {
      const { style: _ } = document.body;
      n ?? (n = {
        paddingRight: _.paddingRight,
        marginRight: _.marginRight
      });
      const y = (m = i.scrollBody) == null ? void 0 : m.value;
      if (y) {
        const b = typeof y == "object" ? y : {}, { padding: g = b.margin !== !0, margin: C = !1 } = b, T = getComputedStyle(document.body), I = (E, ne) => E === !0 ? `${(Number.parseFloat(ne) || 0) + f}px` : typeof E == "number" ? `${E}px` : String(E), F = g === !1 ? void 0 : I(g, T.paddingRight), z = C === !1 ? void 0 : I(C, T.marginRight);
        F !== void 0 && (_.paddingRight = F), z !== void 0 && (_.marginRight = z);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), d(p);
    }
    if (cs) {
      let _;
      const y = ro(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (g) => {
        const C = g.touches[0];
        _ = g.type === "touchstart" && g.touches.length === 1 ? {
          identifier: C.identifier,
          x: C.clientX,
          y: C.clientY
        } : void 0;
      }, { passive: !0 }), b = ro(document, "touchmove", (g) => {
        const C = g.touches[0];
        _ && g.touches.length === 1 && C.identifier === _.identifier && Math.hypot(C.clientX - _.x, C.clientY - _.y) <= 0.01 || (_ = void 0, Fv(g));
      }, { passive: !1 });
      a = () => {
        y(), b();
      };
    }
    je(() => {
      !r.value || v !== o || (fc(document, ds), d(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function ia(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Tv();
  n.value.set(t, e ?? !1);
  const l = P({
    get: () => n.value.get(t) ?? !1,
    set: (o) => n.value.set(t, o)
  });
  return wv(() => {
    n.value.delete(t);
  }), l;
}
function Iv(e) {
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
  function r() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function i(s) {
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
    handleCompositionStart: r,
    handleCompositionUpdate: i,
    handleCompositionEnd: a
  };
}
function aa(e) {
  const t = Ol({ dir: D("ltr") });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function $r(e) {
  const t = rt(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((o) => {
    l[jl(xt(o))] = (...r) => e(o, ...r);
  }), l;
}
const ps = /^[\x20-\x7E]*$/, ki = new RegExp("\\p{M}", "gu"), Vv = /[\p{P}\s]/u, Lv = new RegExp("\\p{Decimal_Number}{2}", "u");
function vs(e, t) {
  if (t != null && t.ignorePunctuation && Vv.test(e) || t != null && t.numeric && Lv.test(e)) return !0;
  if (ps.test(e)) return !1;
  const n = e.normalize("NFD").replace(ki, "");
  return n.length !== e.length || !ps.test(n);
}
function Bv(e) {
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
    return (s, d) => {
      const u = r(s, d);
      return u === 0 ? 0 : i(s, d) || u;
    };
  });
  function o(r, i, a) {
    if (i.length === 0) return !0;
    r = r.normalize("NFC"), i = i.normalize("NFC");
    const s = n.value.compare;
    if (r[a](i)) return !0;
    if (!r.length) return !1;
    const d = Math.min(r.length, i.length), u = r.length - d, c = a === "endsWith" ? u : 0, v = a === "startsWith" ? 0 : u;
    for (let b = c; b <= v; b++) if (s(r.slice(b, b + d), i) === 0) return !0;
    const f = t.value;
    if (!vs(r, f) && !vs(i, f)) return !1;
    const p = [0];
    for (const b of r) p.push(p.at(-1) + b.length);
    const m = l.value, _ = a === "startsWith" ? 1 : p.length - 1, y = a !== "startsWith" && r.search(ki) < 0 && i.search(ki) < 0;
    for (let b = 0; b < _; b++) {
      const g = p[b], C = r.slice(g, p[b + 1]);
      if (y && b + 1 < _ && s(C, "") === 0) {
        if (a === "includes" && s(C, i) === 0) return !0;
        continue;
      }
      const T = m(r.slice(g), i);
      if (T === 0) return !0;
      if (a === "endsWith" || b + 2 === p.length) continue;
      const I = m(C, i);
      if (I === 0) return !0;
      if (I > 0 || T < 0) continue;
      let F = b + 2, z = p.length - 2;
      for (; F <= z; ) {
        const E = Math.floor((F + z) / 2), ne = m(r.slice(g, p[E]), i);
        if (ne === 0) return !0;
        ne < 0 ? F = E + 1 : z = E - 1;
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
let Xr = 0;
function Nv(e = !0) {
  Qt((t) => {
    if (!kt || !Xe(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? tr()), document.body.insertAdjacentElement("beforeend", n[1] ?? tr()), Xr++, t(() => {
      Xr === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Xr--;
    });
  });
}
function tr(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function sa(e) {
  return P(() => {
    var t;
    return Xe(e) ? !!((t = el(e)) != null && t.closest("form")) : !0;
  });
}
function mc(e, t) {
  if (!t.default) return null;
  const n = ra(t.default()), l = n.findIndex((s) => s.type !== Kt);
  if (l === -1) return n;
  const o = n[l], r = o.props ? Oe(e, o.props) : e;
  r !== e && delete r.ref;
  const i = $n({
    ...o,
    props: {}
  }, r);
  i.props.disabled === !1 && la(i.type) && (i.props.disabled = void 0);
  const a = uc(i.type, i.props);
  return a && (i.props["aria-disabled"] = a), n.length === 1 ? i : (n[l] = i, n);
}
const hs = /* @__PURE__ */ we({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = rt();
    return () => mc(e, t);
  }
}), jv = [
  "area",
  "img",
  "input"
];
function Ei(e) {
  return !!e && typeof e == "object" && (!!e.template || Ei(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Ei));
}
function Uv(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Ei(t);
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
    const { attrs: t, slots: n } = rt(), l = Re(e);
    return () => {
      const o = l.as;
      if (l.asChild || o === "template") return mc(t, n);
      if (typeof o == "string" && jv.includes(o)) return _t(o, t);
      const i = Gv(o) ? "div" : o, a = uc(i, t);
      return _t(i, a ? {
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
function In() {
  const e = D(), t = P(() => gc(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Fe() {
  const e = rt(), t = D(), n = P(() => i());
  function l() {
    var p;
    r((p = t.value) == null ? void 0 : p.$), n.value !== i() && Xd(t);
  }
  Pn(l);
  let o;
  function r(p) {
    var m;
    for (; p; p = (m = p.subTree) == null ? void 0 : m.component)
      p.type === $e && !p.props.asChild && p.props.as !== "template" || (o ?? (o = /* @__PURE__ */ new WeakSet()), o.has(p) || (o.add(p), Pn(l, p)));
  }
  function i() {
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
    let m = 0;
    for (const _ in p) if (c[m++] !== _) return !1;
    return m === c.length;
  }
  function f(p) {
    if (p && p === d && p.$.exposed === u && p.$.vnode.el && v(u)) {
      t.value = p;
      return;
    }
    const m = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = m ? null : p, d = void 0, u = void 0, c = [], m) {
      e.exposed = s, n.value;
      return;
    }
    if (r(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const _ = p.$.exposed;
      let y = s;
      for (const b in _) {
        c.push(b), y === s && (y = Object.defineProperties({}, Object.getOwnPropertyDescriptors(s)));
        const g = Object.getOwnPropertyDescriptor(s, b);
        Object.defineProperty(y, b, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var I, F;
            const C = t.value, T = C instanceof Element || (I = C == null ? void 0 : C.$) == null ? void 0 : I.exposed;
            return T && b in T ? T[b] : (F = g == null ? void 0 : g.get) == null ? void 0 : F.call(g);
          }
        });
      }
      e.exposed = y, d = p, u = _;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function yc(e) {
  const t = rt(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((i, a) => {
    const s = (t == null ? void 0 : t.type.props[a]).default;
    return s !== void 0 && (i[a] = s), i;
  }, {}), l = [];
  let o;
  if (t) {
    const i = o = At(0);
    Cr(() => {
      let a = 0;
      for (const s in t.vnode.props) if (l[a++] !== s) {
        i.value++;
        return;
      }
      a !== l.length && i.value++;
    });
  }
  const r = nf(e);
  return P(() => {
    o == null || o.value;
    const i = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(a).forEach((s) => {
      l.push(s), i[xt(s)] = a[s];
    }), Object.keys({
      ...n,
      ...i
    }).reduce((s, d) => (r.value[d] !== void 0 && (s[d] = r.value[d]), s), {});
  });
}
function Jv(e, t) {
  const n = yc(e), l = t ? $r(t) : {};
  return P(() => ({
    ...n.value,
    ...l
  }));
}
function bc() {
  var t, n;
  const e = (n = (t = rt()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const Zr = Symbol.for("reka-ui:agent"), an = globalThis[Zr] || (globalThis[Zr] = {});
function Al(e, t, n, l, o) {
  var r;
  (r = an.root) == null || r.call(an, e, t, n, l, o);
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
}, rl = /* @__PURE__ */ new WeakMap(), xo = /* @__PURE__ */ new WeakMap(), So = {}, Qr = 0, Cc = function(e) {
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
  var r = So[n], i = [], a = /* @__PURE__ */ new Set(), s = new Set(o), d = function(c) {
    !c || a.has(c) || (a.add(c), d(c.parentNode));
  };
  o.forEach(d);
  var u = function(c) {
    !c || s.has(c) || Array.prototype.forEach.call(c.children, function(v) {
      if (a.has(v))
        u(v);
      else
        try {
          var f = v.getAttribute(l), p = f !== null && f !== "false", m = (rl.get(v) || 0) + 1, _ = (r.get(v) || 0) + 1;
          rl.set(v, m), r.set(v, _), i.push(v), m === 1 && p && xo.set(v, !0), _ === 1 && v.setAttribute(n, "true"), p || v.setAttribute(l, "true");
        } catch (y) {
          console.error("aria-hidden: cannot operate on ", v, y);
        }
    });
  };
  return u(t), a.clear(), Qr++, function() {
    i.forEach(function(c) {
      var v = rl.get(c) - 1, f = r.get(c) - 1;
      rl.set(c, v), r.set(c, f), v || (xo.has(c) || c.removeAttribute(l), xo.delete(c)), f || c.removeAttribute(n);
    }), Qr--, Qr || (rl = /* @__PURE__ */ new WeakMap(), rl = /* @__PURE__ */ new WeakMap(), xo = /* @__PURE__ */ new WeakMap(), So = {});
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
  fe(() => el(e), async (l, o, r) => {
    var s;
    if (n(), !l) return;
    let i = !1;
    if (r(() => {
      i = !0;
    }), await je(), await je(), i) return;
    let a = !1;
    try {
      a = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    a || ((s = an.hiding) == null || s.call(an), t = Qv(l));
  }, { flush: "sync" }), Pt(n);
}
function dn(e, t = "reka") {
  const n = Ol({ useId: void 0 }), l = n.useId ? n.useId() : br();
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
const Oi = /* @__PURE__ */ new WeakMap();
function nh(e, t, n) {
  let l = Oi.get(e);
  l || Oi.set(e, l = {});
  let o = l[t];
  if (o) return o;
  if (o = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: At()
  }, n) {
    const r = Object.getOwnPropertyDescriptor(e, t);
    let i = r == null ? void 0 : r.value;
    const a = r != null && r.get ? () => r.get.call(e) : () => i, { types: s, id: d } = o;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = rt(), c = a();
        return u && s.has(u.type) ? c : d.value || c;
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
    var r;
    o !== e && !o.isUnmounted && o.update && ((r = o.proxy) == null || r.$forceUpdate());
  }));
}
function xc(e) {
  var l, o;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((o = e.subTree.props) == null ? void 0 : o.id) ? n : void 0;
}
function ys(e, t, n, l, o, r) {
  var c;
  const i = !((c = Oi.get(t)) != null && c[n]), a = nh(t, n, l);
  a.types.add(e.type);
  const s = () => {
    const v = o && xc(e) || _c(e);
    v ? a.claims.set(e, v) : a.claims.delete(e), ms(a);
  };
  s(), i && l && oh(e, t);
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
    r ? Ye(v, e) : v(), Pn(v, e);
  } else Cr(s, e);
  Pt(() => {
    d == null || d.disconnect(), a.claims.delete(e), ms(a);
  }, e);
}
function Sc(e, t, n = !0) {
  const l = rt();
  if (!l) return;
  const o = !!l.props.asChild;
  _c(l) ? ys(l, e, t, n, o, !0) : o && Ye(() => {
    xc(l) && ys(l, e, t, n, !0, !1);
  });
}
function rh(e) {
  const t = D(), n = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.width) ?? 0;
  }), l = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.height) ?? 0;
  });
  let o;
  return Ye(() => {
    const r = el(e);
    r ? (t.value = {
      width: r.offsetWidth,
      height: r.offsetHeight
    }, o = new ResizeObserver((i) => {
      if (!Array.isArray(i) || !i.length) return;
      const a = i[0];
      let s, d;
      if ("borderBoxSize" in a) {
        const u = a.borderBoxSize, c = Array.isArray(u) ? u[0] : u;
        s = c.inlineSize, d = c.blockSize;
      } else
        s = r.offsetWidth, d = r.offsetHeight;
      t.value = {
        width: s,
        height: d
      };
    }), o.observe(r, { box: "border-box" })) : t.value = void 0;
  }), $t(() => {
    o == null || o.disconnect(), o = void 0;
  }), {
    width: n,
    height: l
  };
}
function ih(e, t) {
  const n = D(e);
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
  const l = xr();
  let o = l.id;
  typeof o == "string" && o ? e.triggerId = o : e.triggerId, Cr(() => {
    l.id !== o && (o = l.id, typeof o == "string" && o && (e.triggerId = o));
  });
  const r = () => {
    var a;
    const i = (a = t.value) == null ? void 0 : a.id;
    i && i !== e.triggerId && (e.triggerId = i);
  };
  Ye(r), Pn(r);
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
  const n = kc(e), l = rt();
  let o = !1;
  const r = (v) => {
    v !== o && (o = v, n.value += v ? 1 : -1);
  };
  let i = !1;
  const a = () => {
    const v = t.value;
    return !!v && (i ? v.isConnected : !!v.parentNode);
  };
  let s, d;
  const u = () => {
    var f;
    if (s ?? (s = new MutationObserver(() => {
      var p;
      a() ? !i && t.value.parentNode !== d && u() : (r(!1), i ? s.disconnect() : (p = l.proxy) == null || p.$forceUpdate());
    })), s.disconnect(), i) {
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
    r(a()), u();
  };
  $u(() => {
    for (let v = l.parent; v && !i; v = v.parent) i = !!v.isDeactivated;
    r(!i);
  }), Ye(c), fe(t, c, { flush: "post" }), Ji(() => {
    i = !1, c();
  }), Yi(() => {
    i = !0, c();
  }), Pt(() => {
    s == null || s.disconnect(), r(!1);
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
  const t = cc("", 1e3), n = (r, i, a) => (t.value = t.value + r, fh(i, t.value, a, uh));
  return {
    search: t,
    handleTypeaheadSearch: (r, i) => {
      const a = n(r, i, i.find((s) => s.ref === et()));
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
  const r = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1;
  let a = dh(e, Math.max(i, 0));
  r.length === 1 && (a = a.filter((u) => u !== n));
  const d = a.find((u) => l(u).toLowerCase().startsWith(r.toLowerCase()));
  return d !== n ? d : void 0;
}
function ph(e, t) {
  var b;
  const n = D(), l = D("none"), o = D(e), r = e.value ? "mounted" : "unmounted";
  let i;
  const a = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? Pr, { state: s, dispatch: d } = ih(r, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (g) => {
    var C;
    if (kt) {
      const T = new CustomEvent(g, {
        bubbles: !1,
        cancelable: !1
      });
      (C = t.value) == null || C.dispatchEvent(T);
    }
  };
  let c = !1;
  const v = () => {
    u("enter"), Dl(t.value) === "none" && u("after-enter");
  };
  fe(e, async (g, C) => {
    var I;
    const T = C !== g;
    if (await je(), T) {
      c = !1;
      const F = l.value, z = Dl(t.value);
      g ? (d("MOUNT"), t.value ? v() : c = !0) : z === "none" || z === "undefined" || ((I = n.value) == null ? void 0 : I.display) === "none" ? (d("UNMOUNT"), u("leave"), u("after-leave")) : C && F !== z ? (d("ANIMATION_OUT"), u("leave")) : (d("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (g) => {
    if (g.target !== t.value) return;
    const C = Dl(t.value), T = C.includes(CSS.escape(g.animationName)), I = s.value === "mounted" ? "enter" : "leave";
    if (T && (u(`after-${I}`), d("ANIMATION_END"), !o.value)) {
      const F = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", i = a == null ? void 0 : a.setTimeout(() => {
        var z;
        ((z = t.value) == null ? void 0 : z.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = F);
      });
    }
    C === "none" && d("ANIMATION_END");
  }, p = (g) => {
    g.target === t.value && (l.value = Dl(t.value));
  }, m = fe(t, (g, C, T) => {
    g ? (n.value = getComputedStyle(g), g.addEventListener("animationstart", p), g.addEventListener("animationcancel", f), g.addEventListener("animationend", f), T(() => {
      n.value = void 0, i !== void 0 && (a == null || a.clearTimeout(i)), g.removeEventListener("animationstart", p), g.removeEventListener("animationcancel", f), g.removeEventListener("animationend", f);
    }), c && (c = !1, v())) : d("ANIMATION_END");
  }, { immediate: !0 }), _ = fe(s, (g) => {
    l.value = g === "mounted" ? Dl(t.value) : "none";
  });
  return $t(() => {
    m(), _(), i !== void 0 && (a == null || a.clearTimeout(i));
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
    const { present: l, forceMount: o } = Rn(e), r = D(), { isPresent: i } = ph(l, r);
    n({ present: i });
    let a = t.default({ present: i.value });
    a = ra(a || []);
    const s = rt();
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
    return () => o.value || l.value || i.value ? _t(t.default({ present: i.value })[0], { ref: (u) => {
      const c = el(u);
      return c ? (typeof (c == null ? void 0 : c.hasAttribute) > "u" || (c != null && c.hasAttribute("data-reka-popper-content-wrapper") ? r.value = c.firstElementChild : r.value = c), c) : (r.value = void 0, c);
    } }) : null;
  }
});
function $c(e) {
  const t = Object.keys(e), n = kl(), l = At(0);
  let o = !1;
  function r() {
    if (o = !0, !kt || n && !n.active) return;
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
      let s = !1, d;
      Object.defineProperty(i, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, d = e[a](), o || r()), d;
        }
      });
    }
    return i;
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
    }), r = D(), i = D(), a = D(!1), { modal: s, unmountOnHide: d } = Rn(n), u = hn(null), c = D(0);
    let v;
    if (u) {
      const p = Symbol("nestedDialog");
      fe([o, c], ([m, _]) => u.onNestedOpenChange(p, _ + (m ? 1 : 0)), { immediate: !0 }), Pt(() => u.onNestedOpenChange(p, 0));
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
      triggerElement: r,
      contentElement: i,
      overlayPresent: a,
      nestedOpenDialogCount: c,
      onNestedOpenChange: (p, m) => {
        v ?? (v = /* @__PURE__ */ new Map()), m > 0 ? v.set(p, m) : v.delete(p);
        let _ = 0;
        for (const y of v.values()) _ += y;
        c.value = _;
      }
    }, ["contentId"]));
    return Al("dialog", f, n), (p, m) => ie(p.$slots, "default", {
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
      onClick: o[0] || (o[0] = (r) => h(n).onOpenChange(!1))
    }), {
      default: $(() => [ie(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), yh = gh;
const bh = "kept", il = (e) => e.arg === bh, Tc = (e) => ({
  ...e,
  transition: null
}), ws = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : Tc(e);
}, Ic = {
  name: "show",
  beforeMount(e, t, n, l) {
    il(t) && Rt.beforeMount(e, t, ws(n), l);
  },
  mounted(e, t, n, l) {
    il(t) && Rt.mounted(e, t, ws(n), l);
  },
  updated(e, t, n, l) {
    var r;
    const o = ((r = l.dirs) == null ? void 0 : r.some((i) => i.dir === Ic && il(i))) ?? !1;
    il(t) ? o ? Rt.updated(e, t, n, l) : Rt.beforeMount(e, t, Tc(n), null) : o && Rt.updated(e, {
      ...t,
      value: !0
    }, n, l);
  },
  beforeUnmount(e, t, n, l) {
    il(t) && Rt.beforeUnmount(e, t, n, l);
  },
  getSSRProps(e) {
    return il(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, ei = "focusScope.autoFocusOnMount", ti = "focusScope.autoFocusOnUnmount", Cs = {
  bubbles: !1,
  cancelable: !0
}, Ai = /* @__PURE__ */ new WeakMap();
function wl(e) {
  var o;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Ai.get(e);
  for (let r = n == null ? void 0 : n.parent; r; r = r.parent) if (r.focusLeftAtUnmount !== void 0) return r.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (o = l == null ? void 0 : l.shadowRoot) != null && o.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let r = l; r; r = r.parentElement ?? r.getRootNode().host ?? null) {
    if (r === e) return !1;
    for (let i = Ai.get(r); i; i = i.parent) if (i === n) return !1;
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
function _s(e, t = Pi(e)) {
  const n = Ti(t, e), l = Ti([...t].reverse(), e);
  return [n, l];
}
function Pi(e) {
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
function $i(e, t) {
  return Cl(e) && Cl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function _h(e, t) {
  const n = e.filter((o) => Cl(o) && o.checked && o.name !== "" && !ua(o, { upTo: t }));
  if (!n.length) return e;
  const l = et();
  return e.filter((o) => !Cl(o) || o === l || n.includes(o) || !n.some((r) => $i(r, o)));
}
function xh(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((o) => $i(o, t)));
  const l = Cl(t) ? [t] : [];
  return e.filter((o, r) => !Cl(o) || o.name === "" ? r > n : ua(o, {}) || !o.checked && l.some((i) => $i(i, o)) ? !1 : (l.push(o), r > n));
}
function Ti(e, t) {
  for (const n of e) if (!ua(n, { upTo: t })) return n;
}
function ua(e, { upTo: t }) {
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
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Lt.layersRoot].some((i) => i.contains(t) && !i.contains(e)))
    return !1;
  const o = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || o.indexOf(l) < o.indexOf(n)));
}
function Ah(e, t, n = !0, l = () => !0) {
  const o = D(!1), r = D(() => {
  }), i = /* @__PURE__ */ new WeakMap();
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
  return Qt((v) => {
    var b;
    if (!kt || !Xe(n)) return;
    const f = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, p = () => u(), m = (g) => {
      a && u(), i.set(g, l());
    }, _ = async (g) => {
      const C = g.target;
      if (!(!(t != null && t.value) || !C)) {
        if (!(i.get(g) ?? l())) {
          f.removeEventListener("click", r.value), o.value = !1;
          return;
        }
        if (Rc(t.value, C)) {
          f.removeEventListener("click", r.value), o.value = !1;
          return;
        }
        if (g.target && !o.value) {
          let F = function() {
            oa(kh, e, I);
          };
          var T = F;
          const I = { originalEvent: g };
          if (g.pointerType === "touch") {
            f.removeEventListener("click", r.value), r.value = () => {
              F(), u();
            }, f.addEventListener("click", r.value, { once: !0 }), a = !0, d();
            let z;
            const E = () => {
              window.clearTimeout(z), z = window.setTimeout(u);
            };
            f.addEventListener("click", E, !0), d = () => {
              window.clearTimeout(z), f.removeEventListener("click", E, !0), d = () => {
              };
            };
          } else F();
        } else f.removeEventListener("click", r.value);
        o.value = !1;
      }
    }, y = window.setTimeout(() => {
      f.addEventListener("pointerdown", m, !0), f.addEventListener("pointerdown", _), f.addEventListener("pointercancel", p, !0);
    }, 0);
    v(() => {
      window.clearTimeout(y), f.removeEventListener("pointerdown", m, !0), f.removeEventListener("pointerdown", _), f.removeEventListener("pointercancel", p, !0), f.removeEventListener("click", r.value), a = !1, s = [], d();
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
  return Qt((o) => {
    var a;
    if (!kt || !Xe(n)) return;
    const r = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, i = async (s) => {
      if (!(t != null && t.value)) return;
      await je(), await je();
      const d = s.target;
      !t.value || !d || Rc(t.value, d) || s.target && !l.value && oa(Eh, e, { originalEvent: s });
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
    const n = e, l = t, o = P(() => n.present && !n.exiting), { forwardRef: r, currentElement: i } = Fe(), a = P(() => {
      var f;
      return ((f = i.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), s = P(() => [...Lt.layersRoot].filter((f) => f.ownerDocument === a.value)), d = P(() => [...Lt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === a.value)), u = P(() => {
      let f = -1;
      return s.value.forEach((p, m) => {
        d.value.includes(p) && (f = m);
      }), !!i.value && s.value.indexOf(i.value) >= f;
    }), c = Ah(async (f) => {
      const p = [...Lt.branches].some((m) => m == null ? void 0 : m.contains(f.target));
      !o.value || p || (l("pointerDownOutside", f), l("interactOutside", f), await je(), f.defaultPrevented || l("dismiss"));
    }, i, () => o.value, () => u.value), v = Ph((f) => c.runAfterTouchPress(() => {
      const p = [...Lt.branches].some((m) => m == null ? void 0 : m.contains(f.target));
      !o.value || p || (l("focusOutside", f), l("interactOutside", f), f.defaultPrevented || l("dismiss"));
    }), i);
    return ro(i, "focus", v.onFocusCapture, { capture: !0 }), ro(i, "blur", v.onBlurCapture, { capture: !0 }), kv("Escape", (f) => {
      !o.value || !i.value || s.value.at(-1) !== i.value || (l("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), l("dismiss")));
    }, { target: () => {
      var f;
      return ((f = a.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), fe([
      i,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, p, m], _, y) => {
      if (!(!f || !m) && p) {
        const b = f.ownerDocument;
        fc(b, f), Lt.layersWithOutsidePointerEventsDisabled.add(f), y(() => {
          Lt.layersWithOutsidePointerEventsDisabled.delete(f), pc(b, f);
        });
      }
    }, { immediate: !0 }), fe([i, o], ([f, p], m, _) => {
      !f || !p || (Lt.layersRoot.add(f), _(() => {
        Lt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Qt((f) => {
      f(() => {
        i.value && (Lt.layersRoot.delete(i.value), Lt.layersWithOutsidePointerEventsDisabled.delete(i.value));
      });
    }), (f, p) => (w(), W(h($e), {
      ref: h(r),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Zt({ pointerEvents: d.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: h(c).onPointerDownCapture
    }, {
      default: $(() => [ie(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Fc = $h;
const Th = /* @__PURE__ */ fv(() => D([]));
function Ih() {
  const e = Th();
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
    const n = e, l = t, { currentRef: o, currentElement: r } = Fe(), i = D(null), a = Ih(), s = { parent: xn(Ss, void 0) };
    Sr(Ss, s), fe(r, (p) => {
      p && Ai.set(p, s);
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
      const p = r.value, m = i.value;
      if (!n.trapped || u.paused || !p || m === null) return;
      const _ = et();
      if (_ && Lo(p, _)) {
        i.value = _;
        return;
      }
      p.contains(m) || gt(p);
    }
    Qt((p) => {
      var q, L;
      if (!kt) return;
      const m = r.value;
      if (!n.trapped) return;
      const _ = (m == null ? void 0 : m.ownerDocument) ?? document, y = m ? m.getRootNode() : _;
      let b = [], g;
      function C() {
        b.forEach((O) => O.remove()), b = [];
      }
      function T() {
        const O = et();
        u.paused || !m || b.length || (O == null ? void 0 : O.tagName) !== "IFRAME" || !Lo(m, O) || (i.value ?? (i.value = O), b = [tr("data-reka-focus-scope-guard"), tr("data-reka-focus-scope-guard")], m.before(b[0]), m.after(b[1]));
      }
      d = () => u.paused ? C() : T();
      function I() {
        clearTimeout(g), g = setTimeout(T, 0);
      }
      function F(O) {
        const ce = O.target, pe = b.indexOf(ce);
        if (C(), !(u.paused || !m))
          if (pe !== -1 && n.loop) {
            const [U, M] = _s(m);
            i.value = (pe === 0 ? M : U) ?? i.value, gt(i.value, { select: !0 });
          } else m.contains(ce) ? i.value = ce : gt(i.value, { select: !0 });
      }
      function z(O) {
        if (u.paused || !m) return;
        const ce = O.relatedTarget;
        ce !== null && (m.contains(ce) || gt(i.value, { select: !0 }));
      }
      function E(O) {
        O.some((ce) => ce.removedNodes.length > 0) && c();
      }
      function ne(O) {
        if (u.paused || !m) return;
        const ce = O.composedPath()[0];
        Lo(m, ce) || gt(i.value, { select: !0 });
      }
      y.addEventListener("focusin", F), y.addEventListener("focusout", z), y !== _ && _.addEventListener("focusin", ne), (q = _.defaultView) == null || q.addEventListener("blur", I), ((L = et()) == null ? void 0 : L.tagName) === "IFRAME" && I();
      const ue = new MutationObserver(E);
      m && ue.observe(m, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var O;
        y.removeEventListener("focusin", F), y.removeEventListener("focusout", z), y !== _ && _.removeEventListener("focusin", ne), (O = _.defaultView) == null || O.removeEventListener("blur", I), clearTimeout(g), d = void 0, C(), ue.disconnect();
      });
    });
    function v(p, m) {
      const _ = new CustomEvent(ei, Cs), y = (b) => l("mountAutoFocus", b);
      p.addEventListener(ei, y), p.dispatchEvent(_), p.removeEventListener(ei, y), _.defaultPrevented || (wh(Pi(p), { select: !0 }), et() === m && gt(p));
    }
    Qt(async (p) => {
      const m = r.value;
      let _ = !1;
      if (p(() => {
        _ = !0;
      }), await je(), !m || _) return;
      n.present !== !1 && a.add(u);
      const y = et();
      !m.contains(y) && n.present !== !1 && v(m, y), p(() => {
        const g = new CustomEvent(ti, Cs), C = (T) => {
          l("unmountAutoFocus", T);
        };
        m.addEventListener(ti, C), s.focusLeftAtUnmount = wl(m), m.dispatchEvent(g), m.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !g.defaultPrevented && !wl(m) && gt(y ?? document.body, { select: !0 }), m.removeEventListener(ti, C), a.remove(u), m.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (p, m) => {
      if (!kt) return;
      if (p === !1 && m === !0) {
        a.remove(u);
        return;
      }
      if (p !== !0 || m !== !1) return;
      a.add(u), await je();
      const _ = r.value;
      if (!_) return;
      const y = et();
      _.contains(y) || v(_, y);
    });
    function f(p) {
      if (!n.loop && !n.trapped || u.paused || p.defaultPrevented) return;
      const m = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, _ = et();
      if (m && _) {
        const y = p.currentTarget, b = Pi(y), [g, C] = _s(y, b);
        if (!(g && C))
          _ === y && p.preventDefault();
        else {
          const I = p.shiftKey ? [...b].reverse() : b;
          Ti(xh(I, _), y) || (p.preventDefault(), n.loop && gt(p.shiftKey ? C : g, { select: !0 }));
        }
      }
    }
    return (p, m) => (w(), W(h($e), {
      ref_key: "currentRef",
      ref: o,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: $(() => [ie(p.$slots, "default")]),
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
function nr(e) {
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
    const n = e, l = t, o = hn(), { forwardRef: r, currentElement: i } = Fe();
    return Oc(o, i), Ac(o, i), o.titleId || (o.titleId = dn(void 0, "reka-dialog-title")), o.descriptionId || (o.descriptionId = dn(void 0, "reka-dialog-description")), Ye(() => {
      o.contentElement = i;
    }), fe(o.open, (a) => {
      a && kt && Mh(o, i.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), $t(() => {
      o.contentElement === i && (o.contentElement = At());
    }), (a, s) => (w(), W(h(qc), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (d) => l("openAutoFocus", d)),
      onUnmountAutoFocus: s[6] || (s[6] = (d) => l("closeAutoFocus", d))
    }, {
      default: $(() => [j(h(Fc), Oe({
        id: h(o).contentId,
        ref: h(r),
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
        default: $(() => [ie(a.$slots, "default")]),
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
    const n = e, l = t, o = hn(), r = ia(!1);
    fe([
      () => n.present,
      o.overlayPresent,
      o.open
    ], ([c, v, f]) => {
      c ? v ? r.value = !0 : f && (r.value = !1) : r.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const i = $r(l), { forwardRef: a, currentElement: s } = Fe(), d = P(() => o.open.value && n.present ? s.value : void 0);
    eh(d);
    const u = P(() => {
      const { present: c, ...v } = n;
      return v;
    });
    return fe(() => n.present, (c, v) => {
      !c && v && !wl(o.contentElement.value ?? null) && gt(nr(o));
    }), (c, v) => (w(), W(Vc, Oe({
      ...u.value,
      ...h(i)
    }, {
      ref: h(a),
      present: e.present,
      "trap-focus": h(o).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: v[0] || (v[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), h(wl)(f.target) || h(gt)(h(nr)(h(o))));
      }),
      onPointerDownOutside: v[1] || (v[1] = (f) => {
        const p = f.detail.originalEvent, m = p.button === 0 && p.ctrlKey === !0;
        (p.button === 2 || m) && f.preventDefault();
      }),
      onFocusOutside: v[2] || (v[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: $(() => [ie(c.$slots, "default")]),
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
    const n = e, o = $r(t);
    Fe();
    const r = hn(), i = D(!1), a = D(!1), s = P(() => {
      const { present: d, ...u } = n;
      return u;
    });
    return fe(() => n.present, (d, u) => {
      !d && u && (!i.value && !wl(r.contentElement.value ?? null) && gt(nr(r)), i.value = !1, a.value = !1);
    }), (d, u) => (w(), W(Vc, Oe({
      ...s.value,
      ...h(o)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (c) => {
        c.defaultPrevented || (!i.value && !h(wl)(c.target) && h(gt)(h(nr)(h(r))), c.preventDefault()), i.value = !1, a.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (c) => {
        c.defaultPrevented || (i.value = !0, c.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const v = c.target;
        [h(r).triggerElement.value, h(Dc)(h(r))].some((p) => p == null ? void 0 : p.contains(v)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.value && c.preventDefault();
      })
    }), {
      default: $(() => [ie(d.$slots, "default")]),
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
    const n = e, l = t, o = hn(), r = $r(l), { forwardRef: i } = Fe(), a = P(() => n.forceMount || !o.unmountOnHide.value), s = P(() => !n.forceMount && !o.unmountOnHide.value), d = P(() => s.value ? "kept" : null), u = P(() => o.modal.value ? Lh : Nh);
    return (c, v) => (w(), W(h(ho), {
      present: h(o).open.value,
      "force-mount": a.value
    }, {
      default: $(({ present: f }) => [wt((w(), W(_r(u.value), Oe({
        ref: h(i),
        present: a.value ? f : !0
      }, {
        ...n,
        ...h(r),
        ...c.$attrs
      }), {
        default: $(() => [ie(c.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        h(Ic),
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
    const t = e, n = hn(), l = ia(t.present);
    return fe(() => t.present, (o) => l.value = o), fe(() => t.present || n.open.value, (o) => n.overlayPresent.value = o, { immediate: !0 }), Pt(() => n.overlayPresent.value = !1), Fe(), (o, r) => (w(), W(h($e), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": h(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: r[0] || (r[0] = Ge(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: $(() => [ie(o.$slots, "default")]),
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
    return (r, i) => {
      var a;
      return (a = h(n)) != null && a.modal.value ? (w(), W(h(ho), {
        key: 0,
        present: h(n).open.value,
        "force-mount": o.value
      }, {
        default: $(({ present: s }) => [wt(j(Kh, Oe(r.$attrs, {
          ref: h(l),
          as: e.as,
          "as-child": e.asChild,
          present: o.value ? s : !0
        }), {
          default: $(() => [ie(r.$slots, "default")]),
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
      var r;
      return t.to ?? ((r = n.teleportTo) == null ? void 0 : r.value) ?? "body";
    }), o = /* @__PURE__ */ dc();
    return Al("portal", t, t), (r, i) => h(o) || e.forceMount ? (w(), W(pf, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ie(r.$slots, "default")], 8, [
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
      default: $(() => [ie(n.$slots, "default")]),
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
      default: $(() => [ie(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), ks = Xh;
const Tr = "data-reka-collection-item", Bc = `[${Tr}]`, Ii = "data-disabled";
function Zh(e) {
  return e.getAttribute(Ii) !== "";
}
function Qh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Tr) || n.querySelector(Bc))) return !0;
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
      const r = o.takeRecords();
      o.disconnect(), ko = r.length === 1 && r[0].addedNodes.length === 1;
    } catch {
      ko = !1;
    }
  return ko ? t : void 0;
}
function nm(e, t) {
  let n = null, l = [], o = null, r = !1, i = null, a, s = null;
  function d() {
    n = null, o = null, l = [];
  }
  function u() {
    if (d(), s) {
      try {
        i.disconnect();
      } catch {
      }
      s = null;
    }
  }
  function c(m) {
    for (let _ = 0; _ < m.length; _++) {
      const y = m[_];
      if (y.type === "attributes") {
        if (y.attributeName === Ii) {
          o = null;
          continue;
        }
      } else if (!Qh(y.addedNodes) && !em(y.removedNodes)) continue;
      d();
      return;
    }
  }
  function v(m) {
    const _ = Re(e.value), y = m.querySelectorAll(Bc), b = [];
    for (let g = 0; g < y.length; g++) _.has(y[g]) && b.push(y[g]);
    if (r = b.length === _.size, r) l = b;
    else {
      const g = new Set(b);
      l = [];
      for (const C of _.keys()) g.has(C) || l.push(C);
      for (let C = 0; C < b.length; C++) l.push(b[C]);
    }
    n = l.map((g) => /* @__PURE__ */ El(_.get(g))), o = null;
  }
  function f() {
    const m = [];
    for (let _ = 0; _ < l.length; _++) Zh(l[_]) && m.push(n[_]);
    return m;
  }
  function p(m = !1) {
    const _ = t.value;
    if (!_)
      return s && u(), [];
    const y = e.value.size, b = tm(_);
    if (!b) {
      s && u(), v(_);
      const g = m ? n : f();
      return d(), g;
    }
    if (s !== _ || a !== b)
      u(), a !== b && (i = new b(c), a = b), i.observe(_, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Tr, Ii]
      }), s = _;
    else {
      const g = i.takeRecords();
      g.length && c(g);
    }
    return (!n || n.length !== y) && v(_), m ? n.slice() : r ? (o ?? (o = f())).slice() : f();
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
      const { primitiveElement: v, currentElement: f } = In();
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
  function r(d, u) {
    let c;
    function v() {
      c && (e.value.delete(c), n.invalidate(), c = void 0);
    }
    function f() {
      const p = d.value ?? void 0;
      p !== c && (v(), p && (c = vi(p), e.value.set(c, {
        ref: p,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Ye(f), Pn(f), Pt(v);
  }
  const i = /* @__PURE__ */ we({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: u, attrs: c }) {
      const { primitiveElement: v, currentElement: f } = In();
      return Qt((p) => {
        if (f.value) {
          const m = vi(f.value);
          e.value.set(m, {
            ref: f.value,
            value: d.value
          }), n.invalidate(), p(() => {
            e.value.delete(m), n.invalidate();
          });
        }
      }), () => _t(hs, {
        ...c,
        [Tr]: "",
        ref: v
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
function lm(e) {
  return xn(`${e}CollectionProvider`) ?? Nc();
}
function ca(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let o;
  if (n) {
    o = Nc(), Sr(l, o);
    const { order: c } = o;
    co(c.reset);
  } else o = lm(t);
  const { getItems: r, getItem: i, reactiveItems: a, itemMapSize: s, CollectionSlot: d, CollectionItem: u } = o.api;
  return {
    getItems: r,
    getItem: i,
    reactiveItems: a,
    itemMapSize: s,
    CollectionSlot: d,
    CollectionItem: u
  };
}
const Os = /* @__PURE__ */ new Set();
var jc = class {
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
var Hc = class {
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
function rm(e, t) {
  const n = new Hc(e);
  return kl() && co(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var im = /* @__PURE__ */ we({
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
      default: $(() => [ie(l.$slots, "default")]),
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
}), am = im, sm = /* @__PURE__ */ we({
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
    return fe(o, (r, i) => {
      if (!l.value) return;
      const a = l.value, s = window.HTMLInputElement.prototype, d = t.checked === void 0 ? "value" : "checked", c = Object.getOwnPropertyDescriptor(s, d).set;
      if (c && r !== i) {
        const v = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        c.call(a, r ?? ""), a.dispatchEvent(v), a.dispatchEvent(f);
      }
    }, { flush: "post" }), (r, i) => (w(), W(am, Oe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...r.$attrs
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
    return (o, r) => n.value ? (w(), W(As, Oe({ key: e.name }, {
      ...t,
      ...o.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (w(!0), A(de, { key: 1 }, Ve(l.value, (i) => (w(), W(As, Oe({ key: i.name }, { ref_for: !0 }, {
      ...t,
      ...o.$attrs
    }, {
      name: i.name,
      value: i.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), da = um;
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
    for (const [r, i] of e) if (!No(r, t, n) || !No(i, t, n)) return !1;
    return !0;
  }
  const o = l === "[object Object]" ? Object.values(e) : e;
  for (const r of o) if (!No(r, t, n)) return !1;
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
      return No(e, /* @__PURE__ */ new Set(), n) ? `h:${Si(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var dm = class {
  constructor(e, t) {
    Tt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Tt(this, "keyed");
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
const [Ir, hm] = /* @__PURE__ */ at("ListboxRoot"), [mm, Kc] = /* @__PURE__ */ at("ListboxHighlightScroll");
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
    const l = e, o = n, { multiple: r, max: i, highlightOnHover: a, loop: s, orientation: d, disabled: u, selectionBehavior: c, dir: v } = Rn(l), { getItems: f, getItem: p } = ca({ isProvider: !0 }), { handleTypeaheadSearch: m } = ch(), { primitiveElement: _, currentElement: y } = In(), b = th(), g = aa(v), C = mm(null);
    Kc({
      suppressHighlightScroll: D(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const T = sa(y), I = D(), F = D(!1), z = D(!0), E = /* @__PURE__ */ cn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (r.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), ne = new dm(() => E.value, l.by), ue = $c({ modelValue: () => E.value });
    function q(N) {
      return !r.value || !i.value || N.length <= i.value ? !1 : (o("invalid", N[i.value]), !0);
    }
    function L(N) {
      if (l.multiple) {
        const ee = Array.isArray(E.value) ? [...E.value] : [], oe = ee.findIndex((he) => ul(he, N, l.by));
        if (l.selectionBehavior === "toggle" && oe === -1 && q([...ee, N])) return !1;
        F.value = !0, l.selectionBehavior === "toggle" ? (oe === -1 ? ee.push(N) : ee.splice(oe, 1), E.value = ee) : (E.value = [N], I.value = N);
      } else
        F.value = !0, l.selectionBehavior === "toggle" && ul(E.value, N, l.by) ? E.value = void 0 : E.value = N;
      return setTimeout(() => {
        F.value = !1;
      }, 1), !0;
    }
    const O = D(null), ce = om(() => O.value), pe = D(null), U = D(!1), M = D(!1);
    let X = 0, K;
    const Ce = /* @__PURE__ */ Do(), Ae = /* @__PURE__ */ Do(), lt = /* @__PURE__ */ Do();
    function Ke() {
      return f().map((N) => N.ref);
    }
    function Pe(N, ee = !0, oe) {
      if (!N) return;
      O.value = N;
      const he = (C == null ? void 0 : C.suppressHighlightScroll.value) ?? !1;
      (oe ?? z.value) && (he ? O.value.focus({ preventScroll: !0 }) : O.value.focus()), he ? C == null || C.onHighlightScrollRequest(ee ? () => {
        const Ie = O.value;
        Ie != null && Ie.isConnected && Ie.scrollIntoView({ block: "nearest" });
      } : void 0) : ee && O.value.scrollIntoView({ block: "nearest" });
      const Se = p(N);
      o("highlight", Se);
    }
    function He() {
      X++, K = void 0;
    }
    function Ee(N) {
      var Vt;
      if (X !== N) return;
      const ee = K;
      if (!ee || ee.token !== N) return;
      K = void 0;
      const oe = y.value, he = et(), Se = !he || he === document.body || he === document.documentElement, Ie = !!ee.activeElement && ee.selectedElement.contains(ee.activeElement);
      if (U.value || u.value || !z.value || !(oe != null && oe.isConnected) || !Se || !Ie || ee.selectedElement.isConnected || O.value && O.value !== ee.selectedElement) return;
      const qe = f(), ze = ee.candidates.findIndex((H) => H.ref === ee.selectedElement);
      if (ze === -1) return;
      (pe.value === ee.selectedElement || !((Vt = pe.value) != null && Vt.isConnected)) && (pe.value = null);
      const Ze = (H) => {
        const B = qe.find((k) => ul(k.value, H.value, l.by));
        return B != null && B.ref.isConnected ? B : void 0;
      }, Ne = [...ee.candidates.slice(ze + 1), ...ee.candidates.slice(0, ze).reverse()];
      let it;
      for (const H of Ne) {
        const B = Ze(H);
        if (B) {
          it = B;
          break;
        }
      }
      it && Pe(it.ref);
    }
    function ve(N, ee) {
      const oe = ++X;
      K = void 0;
      const he = et(), Se = !!he && N.contains(he), Ie = Se && !U.value && !u.value && z.value && (N != null && N.isConnected) ? f(!0) : [], qe = Se && Ie.some((Ze) => Ze.ref === N) ? {
        token: oe,
        selectedElement: N,
        candidates: Ie.map((Ze) => ({
          ref: Ze.ref,
          value: Ze.value
        })),
        activeElement: he
      } : void 0;
      if (!ee()) {
        X === oe && (K = void 0, Pe(N));
        return;
      }
      if (X !== oe) return;
      const ze = et() !== he;
      ze || Pe(N), qe && !ze && X === oe && (K = qe, je(() => Ee(oe)));
    }
    function Te(N, ee = {}) {
      const oe = ee.focus === !1 ? !1 : void 0;
      if (U.value) lt.trigger({
        value: N,
        focus: oe
      });
      else {
        const he = f().find((Se) => ul(Se.value, N, l.by));
        he && Pe(he.ref, !0, oe);
      }
    }
    function Ot(N) {
      if (O.value && O.value.isConnected) {
        if (N.ctrlKey || N.metaKey || N.altKey) return;
        N.preventDefault(), N.stopPropagation(), M.value || O.value.click();
      }
    }
    function ot(N) {
      if (z.value) {
        if (F.value = !0, U.value) Ae.trigger(N);
        else {
          const ee = N.altKey || N.ctrlKey || N.metaKey;
          if (ee && N.key === "a" && r.value) {
            const oe = f(), he = oe.map((Ie) => Ie.value);
            N.preventDefault(), q(he) || (E.value = [...he]);
            const Se = oe.at(-1);
            Se && Pe(Se.ref);
          } else if (!ee && N.key.length === 1) {
            const oe = m(N.key, f());
            oe && Pe(oe);
          }
        }
        setTimeout(() => {
          F.value = !1;
        }, 1);
      }
    }
    function x() {
      M.value = !0;
    }
    function S() {
      je(() => {
        M.value = !1;
      });
    }
    function R() {
      je(() => {
        const N = new KeyboardEvent("keydown", { key: "PageUp" });
        re(N);
      });
    }
    function Z(N) {
      He();
      const ee = O.value;
      ee != null && ee.isConnected && (pe.value = ee), O.value = null, o("leave", N);
    }
    async function J(N) {
      const ee = N.relatedTarget || N.target;
      await je();
      const oe = y.value;
      O.value && oe && !oe.contains(ee) && !oe.contains(et()) && Z(N);
    }
    function G(N) {
      var oe, he;
      He();
      const ee = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((oe = N.currentTarget) == null || oe.dispatchEvent(ee), o("entryFocus", ee), !ee.defaultPrevented)
        if (pe.value) Pe(pe.value);
        else {
          const Se = (he = Ke()) == null ? void 0 : he[0];
          Pe(Se);
        }
    }
    function ae(N) {
      const ee = f(!0).map((Ie) => Ie.ref), oe = N === "next" ? ee.at(-1) : ee[0];
      if (!oe) return !1;
      const he = Number(oe.getAttribute("aria-posinset")), Se = Number(oe.getAttribute("aria-setsize"));
      return N === "next" ? he === Se : he === 1;
    }
    function re(N) {
      const ee = vm(N, d.value, g.value);
      if (!ee) return;
      let oe = Ke();
      if (O.value) {
        if (ee === "last") oe.reverse();
        else if (ee === "prev" || ee === "next") {
          ee === "prev" && oe.reverse();
          const he = oe.indexOf(O.value), Se = s.value && he === oe.length - 1;
          if (Se && U.value) {
            if (ae(ee)) {
              const Ie = ee === "next" ? b.HOME : b.END;
              return Ae.trigger(new KeyboardEvent("keydown", {
                key: Ie,
                shiftKey: N.shiftKey
              }));
            }
            oe = [];
          } else oe = Se ? oe.slice(0, 1) : oe.slice(he + 1);
        }
        le(N, oe[0]);
      }
      if (oe.length) {
        const he = !O.value && ee === "prev" ? oe.length - 1 : 0;
        Pe(oe[he]);
      }
      if (U.value) return Ae.trigger(N);
    }
    function le(N, ee) {
      var he, Se, Ie;
      if (!(U.value || l.selectionBehavior !== "replace" || !r.value || !Array.isArray(E.value) || (N.altKey || N.ctrlKey || N.metaKey) && !N.shiftKey) && N.shiftKey) {
        const qe = f().filter((Ne) => Ne.ref.dataset.disabled !== "");
        let ze = (he = qe.find((Ne) => Ne.ref === ee)) == null ? void 0 : he.value;
        if (N.key === b.END ? ze = (Se = qe.at(-1)) == null ? void 0 : Se.value : N.key === b.HOME && (ze = (Ie = qe[0]) == null ? void 0 : Ie.value), ze === void 0 || I.value === void 0) return;
        const Ze = iv(qe.map((Ne) => Ne.value), I.value, ze);
        q(Ze) || (E.value = Ze);
      }
    }
    function Y(N, ee = !0) {
      return ge(N, ee, !1);
    }
    async function ge(N, ee, oe, he) {
      if (kt && (await je(), !(he != null && he())))
        if (U.value) Ce.trigger({
          event: N,
          scroll: ee,
          keepFocus: oe,
          isStale: he
        });
        else {
          const Se = Ke(), Ie = Se.find((ze) => ze.dataset.state === "checked"), qe = ee ? void 0 : !1;
          Ie ? Pe(Ie, ee, qe) : Se.length && Pe(Se[0], ee, qe);
        }
    }
    let se = !1, ye = 0;
    fe(E, () => {
      var N;
      if (!F.value) {
        const ee = se;
        se = !0;
        const oe = ee && !!l.keepFocusOnValueChange && !((N = y.value) != null && N.contains(et())), he = l.keepFocusOnValueChange ? ++ye : void 0, Se = he === void 0 ? void 0 : () => he !== ye;
        je(() => {
          Se != null && Se() || ge(void 0, ee && !oe, oe, Se);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: O,
      highlightItem: Te,
      highlightFirstItem: R,
      highlightSelected: Y,
      getItems: f
    });
    const me = hm({
      modelValue: E,
      onValueChange: L,
      onSelection: ve,
      multiple: r,
      max: i,
      exceedsMax: q,
      orientation: d,
      dir: g,
      disabled: u,
      highlightOnHover: a,
      loop: s,
      highlightedElement: O,
      highlight: ce,
      selection: ne,
      isVirtual: U,
      virtualFocusHook: Ce,
      virtualKeydownHook: Ae,
      virtualHighlightHook: lt,
      by: l.by,
      firstValue: I,
      selectionBehavior: c,
      focusable: z,
      onLeave: Z,
      onEnter: G,
      changeHighlight: Pe,
      onKeydownEnter: Ot,
      onKeydownNavigation: re,
      onKeydownTypeAhead: ot,
      onCompositionStart: x,
      onCompositionEnd: S,
      highlightFirstItem: R
    });
    return Al("listbox", me, l, y), (N, ee) => (w(), W(h($e), {
      ref_key: "primitiveElement",
      ref: _,
      as: e.as,
      "as-child": e.asChild,
      dir: h(g),
      "data-disabled": h(u) ? "" : void 0,
      onPointerleave: Z,
      onFocusout: J
    }, {
      default: $(() => [ie(N.$slots, "default", Qn(Fn(h(ue)()))), h(T) && e.name ? (w(), W(h(da), {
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
    const { CollectionSlot: t } = ca(), n = Ir(), l = cc(!1, 10), o = P(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (r, i) => (w(), W(h(t), null, {
      default: $(() => [j(h($e), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: o.value,
        "aria-orientation": h(n).orientation.value,
        "aria-multiselectable": !!h(n).multiple.value,
        "data-orientation": h(n).orientation.value,
        onMousedown: i[0] || (i[0] = Ge((a) => l.value = !0, ["left"])),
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
        default: $(() => [ie(r.$slots, "default")]),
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
    }), r = Ir(), { primitiveElement: i, currentElement: a } = In(), s = P(() => n.disabled || r.disabled.value || !1), d = D();
    zu(() => {
      var g;
      return d.value = (g = r.highlightedElement.value) == null ? void 0 : g.id;
    }), Ye(() => {
      r.focusable.value = !1, setTimeout(() => {
        var g;
        n.autoFocus && ((g = a.value) == null || g.focus());
      }, 1);
    }), $t(() => {
      r.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: c, handleCompositionStart: v, handleCompositionUpdate: f, handleCompositionEnd: p } = hc((g) => {
      o.value = g.target.value, r.onCompositionEnd(), r.highlightFirstItem();
    });
    function m() {
      r.onCompositionStart(), v();
    }
    function _(g) {
      c.value || (o.value = g.target.value, r.highlightFirstItem());
    }
    function y(g) {
      u.value || (g.preventDefault(), r.onKeydownNavigation(g));
    }
    function b(g) {
      u.value || r.onKeydownEnter(g);
    }
    return (g, C) => (w(), W(h($e), {
      ref_key: "primitiveElement",
      ref: i,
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
      onInput: _,
      onCompositionstart: m,
      onCompositionupdate: h(f),
      onCompositionend: h(p)
    }, {
      default: $(() => [ie(g.$slots, "default", { modelValue: h(o) })]),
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
const [x1, xm] = /* @__PURE__ */ at("ListboxGroup");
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
      default: $(() => [ie(l.$slots, "default")]),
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
    const n = e, l = t, o = dn(void 0, "reka-listbox-item"), { CollectionItem: r } = ca(), { forwardRef: i, currentElement: a } = Fe(), s = Ir();
    wc(s, n, a);
    const d = P(s.highlight ? rm(s.highlight, () => a.value) : () => a.value != null && a.value === s.highlightedElement.value), u = s.selection, c = u == null ? void 0 : u.createHold();
    c && co(() => c.release());
    const v = P(() => u ? u.isSelected(n.value, c) : Bo(s.modelValue.value, n.value, s.by)), f = P(() => s.disabled.value || n.disabled);
    Pt(() => {
      !s.isVirtual.value && s.highlightedElement.value === a.value && (s.highlightedElement.value = null);
    });
    async function p(_) {
      if (l("select", _), _ != null && _.defaultPrevented) return;
      const y = a.value;
      y && !f.value && _ && s.onSelection(y, () => s.onValueChange(n.value));
    }
    function m(_) {
      const y = {
        originalEvent: _,
        value: n.value
      };
      oa(Em, p, y);
    }
    return Am({ isSelected: v }), (_, y) => (w(), W(h(r), { value: e.value }, {
      default: $(() => [na([
        d.value,
        v.value,
        f.value,
        h(s).focusable.value,
        ...Object.entries(_.$attrs).flat()
      ], () => j(h($e), Oe({ id: h(o) }, _.$attrs, {
        ref: h(i),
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
        onClick: m,
        onKeydown: vt(Ge(m, ["prevent"]), ["space"]),
        onPointermove: y[0] || (y[0] = () => {
          h(s).highlightedElement.value !== h(a) && h(s).highlightOnHover.value && h(s).changeHighlight(h(a), !1, !1);
        })
      }), {
        default: $(() => [ie(_.$slots, "default", { selected: v.value })]),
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
}), $m = Pm, Tm = /* @__PURE__ */ we({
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
      default: $(() => [j(h($e), {
        ref: h(t),
        "aria-hidden": "true",
        "data-state": h(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: $(() => [ie(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Im = Tm;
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
    return ea(() => {
      o.onAnchorChange(t.reference ?? l.value);
    }), (r, i) => (w(), W(h($e), {
      ref: h(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: $(() => [ie(r.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), qm = Fm;
const [S1, Mm] = /* @__PURE__ */ at("PopperContent");
function Dm(e) {
  return e !== null;
}
function Vm(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var y, b, g;
      const { placement: n, rects: l, middlewareData: o } = t, i = ((y = o.arrow) == null ? void 0 : y.centerOffset) !== 0, a = i ? 0 : e.arrowWidth, s = i ? 0 : e.arrowHeight, [d, u] = Ri(n), c = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], v = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((b = o.arrow) == null ? void 0 : b.x) ?? 0) + a / 2, p = (((g = o.arrow) == null ? void 0 : g.y) ?? 0) + s / 2;
      let m = "", _ = "";
      return d === "bottom" ? (m = i ? c : `${f}px`, _ = `${-s}px`) : d === "top" ? (m = i ? c : `${f}px`, _ = `${l.floating.height + s}px`) : d === "right" ? (m = `${-s}px`, _ = i ? v : `${p}px`) : d === "left" && (m = `${l.floating.width + s}px`, _ = i ? v : `${p}px`), { data: {
        x: m,
        y: _
      } };
    }
  };
}
function Ri(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Lm = ["top", "right", "bottom", "left"], Yn = Math.min, kn = Math.max, lr = Math.round, Eo = Math.floor, En = (e) => ({
  x: e,
  y: e
}), Bm = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function fa(e, t, n) {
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
function pa(e) {
  return e === "x" ? "y" : "x";
}
function or(e) {
  return e === "y" ? "height" : "width";
}
function Nt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function va(e) {
  return pa(Nt(e));
}
function Nm(e, t, n) {
  n === void 0 && (n = !1);
  const l = Pl(e), o = va(e), r = or(o);
  let i = o === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[r] > t.floating[r] && (i = rr(i)), [i, rr(i)];
}
function jm(e) {
  const t = rr(e);
  return [Fi(e), t, Fi(t)];
}
function Fi(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Um(e, t, n) {
  return Nt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Hm(e, t, n, l) {
  const o = Pl(e);
  let r = Um(e, n === "start", l);
  return o && (r = r.map((i) => i + "-" + o), t && (r = r.concat(r.map(Fi)))), r;
}
function rr(e) {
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
function ir(e) {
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
function Ts(e, t, n) {
  let {
    reference: l,
    floating: o
  } = e;
  const r = Nt(t), i = va(t), a = or(r), s = or(i), d = Xn(t), u = Pl(t), c = l[s] / 2 - o[s] / 2;
  return {
    [r]: d === "top" || d === "left" ? l[r] - o[a] : l[r] + l[a],
    [i]: l[i] + l[s] / 2 - o[s] / 2 + (u ? c * (u === "end" ? 1 : -1) * (n && r === "y" ? -1 : 1) : 0)
  };
}
async function zm(e, t) {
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
    boundary: d = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: c = "floating",
    altBoundary: v = !1,
    padding: f = 0
  } = fn(t, e), p = Jc(f), _ = a[v ? c === "floating" ? "reference" : "floating" : c], y = ir(await r.getClippingRect({
    element: (n = await (r.isElement == null ? void 0 : r.isElement(_))) == null || n ? _ : _.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(a.floating)),
    boundary: d,
    rootBoundary: u,
    strategy: s
  })), b = c === "floating" ? {
    x: l,
    y: o,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, g = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(a.floating)), C = ir(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: b,
    offsetParent: g,
    strategy: s
  }) : b), T = b.width ? C.width / b.width : 0, I = b.height ? C.height / b.height : 0, F = await (r.isElement == null ? void 0 : r.isElement(g)) && await (r.getScale == null ? void 0 : r.getScale(g)) || {
    x: T || I || 1,
    y: I || T || 1
  };
  return {
    top: (y.top - C.top + p.top) / F.y,
    bottom: (C.bottom - y.bottom + p.bottom) / F.y,
    left: (y.left - C.left + p.left) / F.x,
    right: (C.right - y.right + p.right) / F.x
  };
}
const Wm = 50, Gm = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: zm
  }, s = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let d = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: c
  } = Ts(d, l, s), v = l, f = 0;
  const p = {};
  for (let m = 0; m < r.length; m++) {
    const _ = r[m];
    if (!_)
      continue;
    const {
      name: y,
      fn: b
    } = _, {
      x: g,
      y: C,
      data: T,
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
    u = g ?? u, c = C ?? c, p[y] = {
      ...p[y],
      ...T
    }, I && f < Wm && (f++, typeof I == "object" && (I.placement && (v = I.placement), I.rects && (d = I.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : I.rects), {
      x: u,
      y: c
    } = Ts(d, v, s)), m = -1);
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
      elements: r,
      middlewareData: i
    } = t, {
      element: a,
      padding: s = 0
    } = fn(e, t) || {};
    if (a == null)
      return {};
    const d = Jc(s), u = va(n), c = or(u), v = await o.getDimensions(a), f = u === "y", p = f ? "top" : "left", m = f ? "bottom" : "right", _ = f ? "clientHeight" : "clientWidth", y = l.reference[c] + l.reference[u] - t[u] - l.floating[c], b = t[u] - l.reference[u], g = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a));
    let C = g ? g[_] : 0;
    (!C || !await (o.isElement == null ? void 0 : o.isElement(g))) && (C = r.floating[_] || l.floating[c]);
    const T = y / 2 - b / 2, I = C / 2 - v[c] / 2 - 1, F = Yn(d[p], I), z = Yn(d[m], I), E = C - v[c] - z, ne = C / 2 - v[c] / 2 + T, ue = fa(F, ne, E), q = !i.arrow && Pl(n) != null && ne !== ue && l.reference[c] / 2 - (ne < F ? F : z) - v[c] / 2 < 0, L = q ? ne < F ? ne - F : ne - E : 0;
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
        middlewareData: r,
        rects: i,
        initialPlacement: a,
        platform: s,
        elements: d
      } = t, {
        mainAxis: u = !0,
        crossAxis: c = !0,
        fallbackPlacements: v,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: p = "none",
        flipAlignment: m = !0,
        ..._
      } = fn(e, t);
      if ((n = r.arrow) != null && n.alignmentOffset)
        return {};
      const y = Xn(o), b = Nt(a), g = Xn(a) === a, C = await (s.isRTL == null ? void 0 : s.isRTL(d.floating)), T = v || (g || !m ? [rr(a)] : jm(a)), I = p !== "none";
      !v && I && T.push(...Hm(a, m, p, C));
      const F = [a, ...T], z = await s.detectOverflow(t, _), E = [];
      let ne = ((l = r.flip) == null ? void 0 : l.overflows) || [];
      if (u && E.push(z[y]), c) {
        const O = Nm(o, i, C);
        E.push(z[O[0]], z[O[1]]);
      }
      if (ne = [...ne, {
        placement: o,
        overflows: E
      }], !E.every((O) => O <= 0)) {
        var ue, q;
        const O = (((ue = r.flip) == null ? void 0 : ue.index) || 0) + 1, ce = F[O];
        if (ce && (!(c === "alignment" ? b !== Nt(ce) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        ne.every((M) => Nt(M.placement) === b ? M.overflows[0] > 0 : !0)))
          return {
            data: {
              index: O,
              overflows: ne
            },
            reset: {
              placement: ce
            }
          };
        let pe = (q = ne.filter((U) => U.overflows[0] <= 0).sort((U, M) => U.overflows[1] - M.overflows[1])[0]) == null ? void 0 : q.placement;
        if (!pe)
          if (f === "bestFit") {
            var L;
            pe = (L = ne.filter((U) => {
              const M = Nt(U.placement);
              return !I || M === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              M === "y";
            }).map((U) => [U.placement, U.overflows.reduce((M, X) => M + (X > 0 ? X : 0), 0)]).sort((U, M) => U[1] - M[1])[0]) == null ? void 0 : L[0];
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
        ...r
      } = fn(e, t), i = o === "escaped", a = await l.detectOverflow(t, {
        ...r,
        ...i ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = Xm(a, i ? n.floating : n.reference);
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
  } = e, r = await (l.isRTL == null ? void 0 : l.isRTL(o.floating)), i = Xn(n), a = Pl(n), s = Nt(n) === "y", d = Yc.has(i) ? -1 : 1, u = r && s ? -1 : 1, c = fn(t, e);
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
        y: r,
        placement: i,
        middlewareData: a
      } = t, s = await eg(t, e);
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
}, ng = function(e) {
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
          fn: (y) => {
            let {
              x: b,
              y: g
            } = y;
            return {
              x: b,
              y: g
            };
          }
        },
        ...d
      } = fn(e, t), u = await r.detectOverflow(t, d), c = Nt(o), v = pa(c);
      let f = t[v], p = t[c];
      const m = (y, b) => fa(b + u[y === "y" ? "top" : "left"], b, b - u[y === "y" ? "bottom" : "right"]);
      i && (f = m(v, f)), a && (p = m(c, p));
      const _ = s.fn({
        ...t,
        [v]: f,
        [c]: p
      });
      return {
        ..._,
        data: {
          x: _.x - n,
          y: _.y - l,
          enabled: {
            [v]: i,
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
        offset: r = 0,
        mainAxis: i = !0,
        crossAxis: a = !0
      } = fn(e, t), s = Nt(n), d = pa(s);
      let u = t[d], c = t[s];
      const v = fn(r, t), {
        mainAxis: f = 0,
        crossAxis: p = 0
      } = typeof v == "number" ? {
        mainAxis: v
      } : v;
      if (i) {
        const _ = d === "y" ? "height" : "width", y = l.reference[d] - l.floating[_] + f, b = l.reference[d] + l.reference[_] - f;
        u < y ? u = y : u > b && (u = b);
      }
      if (a) {
        var m;
        const _ = d === "y" ? "width" : "height", y = Yc.has(Xn(n)), b = ((m = o.offset) == null ? void 0 : m[s]) || 0, g = l.reference[s] - l.floating[_] + (y ? b : p), C = l.reference[s] + l.reference[_] + (y ? -p : b);
        c < g ? c = g : c > C && (c = C);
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
        elements: r
      } = t, {
        apply: i = () => {
        },
        ...a
      } = fn(e, t), s = await o.detectOverflow(t, a), d = Xn(n), u = Pl(n), c = Nt(n) === "y", {
        width: v,
        height: f
      } = l.floating;
      let p, m;
      c ? (p = d, m = u === (await (o.isRTL == null ? void 0 : o.isRTL(r.floating)) ? "start" : "end") ? "left" : "right") : (m = d, p = u === "end" ? "top" : "bottom");
      const _ = f - s.top - s.bottom, y = v - s.left - s.right, b = Yn(f - s[p], _), g = Yn(v - s[m], y), C = t.middlewareData.shift, T = !C;
      let I = b, F = g;
      C != null && C.enabled.x && (F = y), C != null && C.enabled.y && (I = _), T && !u && (c ? F = v - 2 * kn(s.left, s.right) : I = f - 2 * kn(s.top, s.bottom)), await i({
        ...t,
        availableWidth: F,
        availableHeight: I
      });
      const z = await o.getDimensions(r.floating);
      return v !== z.width || f !== z.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Rr() {
  return typeof window < "u";
}
function $l(e) {
  return ha(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Et(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function en(e) {
  var t;
  return (t = (ha(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ha(e) {
  return Rr() ? e instanceof Node || e instanceof Et(e).Node : !1;
}
function Dt(e) {
  return Rr() ? e instanceof Element || e instanceof Et(e).Element : !1;
}
function Mn(e) {
  return Rr() ? e instanceof HTMLElement || e instanceof Et(e).HTMLElement : !1;
}
function Is(e) {
  return !Rr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Et(e).ShadowRoot;
}
function Fr(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: o
  } = zt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && o !== "inline" && o !== "contents";
}
function rg(e) {
  return /^(table|td|th)$/.test($l(e));
}
const ni = [":popover-open", ":modal"];
function qr(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < ni.length; )
    try {
      if (e.matches(ni[t]))
        return !0;
      t++;
    } catch {
      ni.splice(t, 1);
    }
  return !1;
}
const ig = /transform|translate|scale|rotate|perspective|filter/, ag = /paint|layout|strict|content/, Un = (e) => !!e && e !== "none";
let li;
function ma(e) {
  const t = Dt(e) ? zt(e) : e;
  return Un(t.transform) || Un(t.translate) || Un(t.scale) || Un(t.rotate) || Un(t.perspective) || !ga() && (Un(t.backdropFilter) || Un(t.filter)) || ig.test(t.willChange || "") || ag.test(t.contain || "");
}
function sg(e) {
  let t = Zn(e);
  for (; Mn(t) && !_l(t); ) {
    if (ma(t))
      return t;
    if (qr(t))
      return null;
    t = Zn(t);
  }
  return null;
}
function ga() {
  return li == null && (li = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), li;
}
function _l(e) {
  return /^(html|body|#document)$/.test($l(e));
}
function zt(e) {
  return Et(e).getComputedStyle(e);
}
function ya(e) {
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
    Is(e) && e.host || // Fallback.
    en(e)
  );
  return Is(t) ? t.host : t;
}
function Xc(e) {
  const t = Zn(e);
  return _l(t) ? (e.ownerDocument || e).body || en(e) : Mn(t) && Fr(t) ? t : Xc(t);
}
function xl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Xc(e), r = o === ((l = e.ownerDocument) == null ? void 0 : l.body) || o === en(e), i = Et(o);
  if (r) {
    const a = qi(i);
    return t.concat(
      i,
      i.visualViewport || [],
      // A template content document has neither a body nor a document element.
      o && Fr(o) ? o : [],
      a && n ? xl(a) : []
    );
  } else
    return t.concat(o, xl(o, [], n));
}
function qi(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Zc(e) {
  const t = zt(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const o = Mn(e), r = o ? e.offsetWidth : n, i = o ? e.offsetHeight : l, a = lr(n) !== r || lr(l) !== i;
  return a && (n = r, l = i), {
    width: n,
    height: l,
    $: a
  };
}
function ba(e) {
  return Dt(e) ? e : e.contextElement;
}
function io(e) {
  const t = ba(e);
  if (!Mn(t))
    return En(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: o,
    $: r
  } = Zc(t), i = (r ? lr(n.width) : n.width) / l, a = (r ? lr(n.height) : n.height) / o;
  return {
    x: i && Number.isFinite(i) ? i : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const ug = /* @__PURE__ */ En(0);
function Qc(e) {
  const t = Et(e);
  return !ga() || !t.visualViewport ? ug : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function cg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Et(e);
}
function ao(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), r = ba(e), i = t && (!l || Dt(l)) ? io(l || e) : En(1), a = cg(r, n, l) ? Qc(r) : En(0);
  let s = (o.left + a.x) / i.x, d = (o.top + a.y) / i.y, u = o.width / i.x, c = o.height / i.y;
  if (r && l) {
    const v = Et(r), f = Dt(l) ? Et(l) : l;
    let p = v, m = qi(p);
    for (; m && f !== p; ) {
      const _ = io(m), y = m.getBoundingClientRect(), b = zt(m), g = y.left + (m.clientLeft + parseFloat(b.paddingLeft)) * _.x, C = y.top + (m.clientTop + parseFloat(b.paddingTop)) * _.y;
      s *= _.x, d *= _.y, u *= _.x, c *= _.y, s += g, d += C, p = Et(m), m = qi(p);
    }
  }
  return ir({
    width: u,
    height: c,
    x: s,
    y: d
  });
}
function ar(e) {
  return e.currentCSSZoom || 1;
}
function Mr(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ed(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - Mr(e, n), o = n.top + t.scrollTop;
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
  const r = o === "fixed", i = en(l);
  if (l === i)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = En(1), d = 0, u = 0;
  const c = Mn(l);
  if ((c || !r) && (($l(l) !== "body" || Fr(i)) && (a = ya(l)), c)) {
    const f = ao(l);
    s = io(l), d = f.x + l.clientLeft * s.x, u = f.y + l.clientTop * s.y;
  }
  const v = !c && !r ? ed(i, a) : En(0);
  return !Dt(l) && t && (s = En(ar(t.floating))), {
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
  const t = ya(e), n = e.ownerDocument.body || e, l = kn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = kn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let r = -t.scrollLeft + Mr(e);
  const i = -t.scrollTop;
  return zt(n).direction === "rtl" && (r += kn(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: o,
    x: r,
    y: i
  };
}
const vg = 25;
function hg(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", o = Et(e), r = en(e), i = o.visualViewport;
  let a = r.clientWidth, s = r.clientHeight, d = 0, u = 0;
  if (i) {
    const p = !ga() || t === "fixed";
    l ? p || (d = -i.offsetLeft, u = -i.offsetTop) : (a = i.width, s = i.height, p && (d = i.offsetLeft, u = i.offsetTop));
  }
  const c = r.getBoundingClientRect(), v = Mr(r, c), f = o.document.compatMode === "BackCompat" ? a - r.clientWidth : r.clientWidth - r.offsetWidth * ar(r);
  if (v <= 0 && f > 0 && f / ar(r.ownerDocument.body || r) <= vg) {
    const p = zt(r).scrollbarGutter;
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
  const n = ao(e, !0, t === "fixed"), l = n.top + e.clientTop, o = n.left + e.clientLeft, r = io(e), i = e.clientWidth * r.x, a = e.clientHeight * r.y, s = o * r.x, d = l * r.y;
  return {
    width: i,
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
  return ir(l);
}
function gg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = xl(e, [], !1).filter((a) => Dt(a) && !_l(a)), o = null;
  const r = zt(e).position === "fixed";
  let i = r ? Zn(e) : e;
  for (; Dt(i) && !_l(i); ) {
    const a = zt(i), s = ma(i), d = o ? o.position : r ? "fixed" : "";
    if (!s && (d === "fixed" || d === "absolute" && a.position === "static") ? l = l.filter((c) => c !== i) : o = a, qr(i)) {
      const c = xl(i, [], !1);
      l = l.filter((v) => !c.includes(v));
      break;
    }
    i = Zn(i);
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
  const i = [...n === "clippingAncestors" ? qr(t) ? [] : gg(t, this._c) : [].concat(n), l], a = Rs(t, i[0], o);
  let s = a.top, d = a.right, u = a.bottom, c = a.left;
  for (let v = 1; v < i.length; v++) {
    const f = Rs(t, i[v], o);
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
  const o = Mn(t), r = en(t), i = n === "fixed", a = ao(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = 0, u = 0;
  if ((o || !i) && (($l(t) !== "body" || Fr(r)) && (s = ya(t)), o)) {
    const f = ao(t, !0, i, t);
    d = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  o || (d = Mr(r));
  const c = !o && !i ? ed(r, s) : En(0), v = Dt(t) ? 1 : ar(l);
  return {
    x: (a.left + s.scrollLeft - d - c.x) / v,
    y: (a.top + s.scrollTop - u - c.y) / v,
    width: a.width / v,
    height: a.height / v
  };
}
function oi(e) {
  return zt(e).position === "static";
}
function Fs(e, t) {
  if (!Mn(e) || zt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return en(e) === n && (n = n.ownerDocument.body), n;
}
function td(e, t) {
  const n = Et(e);
  if (qr(e))
    return n;
  if (!Mn(e)) {
    let o = Zn(e);
    for (; o && !_l(o); ) {
      if (Dt(o) && !oi(o))
        return o;
      o = Zn(o);
    }
    return n;
  }
  let l = Fs(e, t);
  for (; l && rg(l) && oi(l); )
    l = Fs(l, t);
  return l && _l(l) && oi(l) && !ma(l) ? n : l || sg(e) || n;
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
  return zt(e).direction === "rtl";
}
const xg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: dg,
  getDocumentElement: en,
  getClippingRect: yg,
  getOffsetParent: td,
  getElementRects: Cg,
  getClientRects: fg,
  getDimensions: bg,
  getScale: io,
  isElement: Dt,
  isRTL: _g
};
function nd(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Sg(e, t, n) {
  let l = null, o;
  const r = en(e);
  function i() {
    var u;
    clearTimeout(o), (u = l) == null || u.disconnect(), l = null;
  }
  function a(u, c) {
    u === void 0 && (u = !1), c === void 0 && (c = 1), i();
    const v = e.getBoundingClientRect(), {
      left: f,
      top: p,
      width: m,
      height: _
    } = v;
    if (u || t(), !m || !_)
      return;
    const y = Eo(p), b = Eo(r.clientWidth - (f + m)), g = Eo(r.clientHeight - (p + _)), C = Eo(f), I = {
      rootMargin: -y + "px " + -b + "px " + -g + "px " + -C + "px",
      threshold: fa(0, c, 1) || 1
    };
    let F = !0;
    function z(E) {
      const ne = E[0].intersectionRatio;
      if (!nd(v, e.getBoundingClientRect()))
        return a();
      if (ne !== c) {
        if (!F)
          return a();
        ne ? a(!1, ne) : o = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      F = !1;
    }
    try {
      l = new IntersectionObserver(z, {
        ...I,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(z, I);
    }
    l.observe(e);
  }
  const s = Et(e), d = () => a(n);
  return s.addEventListener("resize", d), a(!0), () => {
    s.removeEventListener("resize", d), i();
  };
}
function kg(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: r = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = l, d = ba(e), u = o || r ? [...d ? xl(d) : [], ...t ? xl(t) : []] : [];
  u.forEach((T) => {
    o && T.addEventListener("scroll", n), r && T.addEventListener("resize", n);
  });
  const c = d && a ? Sg(d, n, r) : null;
  let v = -1, f = null, p = -1, m = -1, _ = !1;
  i && (f = new ResizeObserver((T) => {
    let I = !1, F = !1;
    T.forEach((z) => {
      let {
        target: E,
        contentRect: ne
      } = z;
      if (E !== t) {
        I = !0, F = !0;
        return;
      }
      _ && (_ = !1, I = !0);
      const {
        width: ue,
        height: q
      } = ne;
      (ue !== p || q !== m) && (I = !0), p = ue, m = q;
    }), I && (f && t && (f.unobserve(t), cancelAnimationFrame(v), v = requestAnimationFrame(() => {
      var z;
      (z = f) == null || z.observe(t);
    }), _ = F), n());
  }), d && !s && f.observe(d), t && f.observe(t));
  let y, b = null, g = !1;
  s && C();
  function C() {
    const T = ao(e);
    b && !nd(b, T) && n(), b = T, g || (y = requestAnimationFrame(C));
  }
  return n(), () => {
    var T;
    u.forEach((I) => {
      o && I.removeEventListener("scroll", n), r && I.removeEventListener("resize", n);
    }), c == null || c(), (T = f) == null || T.disconnect(), f = null, s && (g = !0, cancelAnimationFrame(y));
  };
}
const Eg = tg, Og = ng, qs = Ym, Ag = og, Pg = Qm, $g = Jm, Tg = lg, Ig = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), o = n ?? {}, r = {
    ...xg,
    ...o.platform,
    _c: l
  };
  return Gm(e, t, {
    ...o,
    platform: r
  });
};
function Rg(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Mi(e) {
  if (Rg(e)) {
    const t = e.$el;
    return ha(t) && $l(t) === "#comment" ? null : t;
  }
  return e;
}
function Fg(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Mi(Xe(e.element));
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
    var F;
    return (F = Xe(n.open)) != null ? F : !0;
  }), r = P(() => Xe(n.middleware)), i = P(() => {
    var F;
    return (F = Xe(n.placement)) != null ? F : "bottom";
  }), a = P(() => {
    var F;
    return (F = Xe(n.strategy)) != null ? F : "absolute";
  }), s = P(() => {
    var F;
    return (F = Xe(n.transform)) != null ? F : !0;
  }), d = P(() => Mi(e.value)), u = P(() => Mi(t.value)), c = D(0), v = D(0), f = D(a.value), p = D(i.value), m = At({}), _ = D(!1), y = P(() => {
    const F = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return F;
    const z = Ms(u.value, c.value), E = Ms(u.value, v.value);
    return s.value ? {
      ...F,
      transform: "translate(" + z + "px, " + E + "px)",
      ...ld(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: z + "px",
      top: E + "px"
    };
  });
  let b;
  function g() {
    if (d.value == null || u.value == null)
      return;
    const F = o.value;
    Ig(d.value, u.value, {
      middleware: r.value,
      placement: i.value,
      strategy: a.value
    }).then((z) => {
      c.value = z.x, v.value = z.y, f.value = z.strategy, p.value = z.placement, m.value = z.middlewareData, _.value = F !== !1;
    });
  }
  function C() {
    typeof b == "function" && (b(), b = void 0);
  }
  function T() {
    if (C(), l === void 0) {
      g();
      return;
    }
    if (d.value != null && u.value != null) {
      b = l(d.value, u.value, g);
      return;
    }
  }
  function I() {
    o.value || (_.value = !1);
  }
  return fe([r, i, a, o], g, {
    flush: "sync"
  }), fe([d, u], T, {
    flush: "sync"
  }), fe(o, I, {
    flush: "sync"
  }), kl() && co(C), {
    x: ol(c),
    y: ol(v),
    strategy: ol(f),
    placement: ol(p),
    middlewareData: ol(m),
    isPositioned: ol(_),
    floatingStyles: y,
    update: g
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
    const n = e, l = t, o = Gc(n.scope), { forwardRef: r, currentElement: i } = Fe(), a = aa(P(() => n.dir)), s = D(), d = D(), { width: u, height: c } = rh(d), v = P(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = P(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = P(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), m = P(() => ({
      padding: f.value,
      boundary: p.value.filter(Dm),
      altBoundary: p.value.length > 0
    })), _ = P(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), y = P(() => [
      Eg({
        mainAxis: n.sideOffset + c.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && qs({
        ...m.value,
        ..._.value
      }),
      n.avoidCollisions && Og({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Tg() : void 0,
        ...m.value
      }),
      !n.prioritizePosition && n.avoidCollisions && qs({
        ...m.value,
        ..._.value
      }),
      Ag({
        ...m.value,
        apply: ({ elements: K, rects: Ce, availableWidth: Ae, availableHeight: lt }) => {
          const { width: Ke, height: Pe } = Ce.reference, He = K.floating.style;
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
        ...m.value
      })
    ]), b = D(!1);
    Yi(() => b.value = !0), Ji(() => b.value = !1);
    const g = P(() => n.present && !b.value ? n.reference ?? o.anchor.value : void 0), { floatingStyles: C, placement: T, isPositioned: I, middlewareData: F } = qg(g, s, {
      strategy: n.positionStrategy,
      placement: v,
      whileElementsMounted: (...K) => kg(...K, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: y
    }), z = P(() => Ri(T.value)[0]), E = P(() => Ri(T.value)[1]);
    ea(() => {
      I.value && l("placed");
    });
    const ne = P(() => {
      var Ce;
      const K = ((Ce = F.value.arrow) == null ? void 0 : Ce.centerOffset) !== 0;
      return n.hideShiftedArrow && K;
    });
    Qt(() => {
      i.value && s.value && (s.value.style.zIndex = window.getComputedStyle(i.value).zIndex);
    });
    const ue = P(() => C.value.position), q = P(() => C.value.left), L = P(() => C.value.top), O = P(() => I.value ? C.value.transform : "translate(0, -200%)"), ce = P(() => C.value.willChange), pe = P(() => {
      var K, Ce;
      return [(K = F.value.transformOrigin) == null ? void 0 : K.x, (Ce = F.value.transformOrigin) == null ? void 0 : Ce.y].join(" ");
    }), U = P(() => {
      var K;
      return !!((K = F.value.hide) != null && K.referenceHidden);
    }), M = P(() => {
      var K;
      return ((K = F.value.arrow) == null ? void 0 : K.x) ?? 0;
    }), X = P(() => {
      var K;
      return ((K = F.value.arrow) == null ? void 0 : K.y) ?? 0;
    });
    return Mm({
      placedSide: z,
      onArrowChange: (K) => d.value = K,
      arrowX: M,
      arrowY: X,
      shouldHideArrow: ne
    }), (K, Ce) => (w(), A("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: h(a),
      style: Zt({
        position: ue.value,
        left: q.value,
        top: L.value,
        transform: O.value,
        ...ce.value && { willChange: ce.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": pe.value,
        ...U.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? na([
      n.asChild,
      n.as,
      z.value,
      E.value,
      h(a),
      h(I),
      ...Object.values(K.$attrs),
      ...n.memoDependencies
    ], () => (w(), W(h($e), Oe({
      key: 0,
      ref: h(r)
    }, K.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": z.value,
      "data-align": E.value,
      dir: h(a),
      style: { animation: h(I) ? void 0 : "none" }
    }), {
      default: $(() => [ie(K.$slots, "default")]),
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
      ref: h(r)
    }, K.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": z.value,
      "data-align": E.value,
      dir: h(a),
      style: { animation: h(I) ? void 0 : "none" }
    }), {
      default: $(() => [ie(K.$slots, "default")]),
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
    }, t.scope), (l, o) => ie(l.$slots, "default");
  }
}), Ng = Bg;
function jg(e) {
  const t = D("inline"), n = D(!1), l = D(), o = P(() => t.value === "popper" && !n.value);
  let r;
  Kc({
    suppressHighlightScroll: o,
    onHighlightScrollRequest(d) {
      r = d;
    }
  });
  function i(d, u) {
    (l.value !== d || t.value !== u) && (n.value = !1, r = void 0), l.value = d, t.value = u;
  }
  function a(d) {
    if (l.value !== d || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = r;
    r = void 0, e.value && (u == null || u());
  }
  function s(d) {
    l.value === d && (l.value = void 0, t.value = "inline", n.value = !1, r = void 0);
  }
  return {
    onContentPositionChange: i,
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
    const l = e, o = n, { primitiveElement: r, currentElement: i } = In(), { multiple: a, disabled: s, ignoreFilter: d, resetSearchTermOnSelect: u, openOnFocus: c, openOnClick: v, dir: f, resetModelValueOnClear: p, highlightOnHover: m, loop: _, unmountOnHide: y } = Rn(l), b = aa(f), g = /* @__PURE__ */ cn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (a.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), C = /* @__PURE__ */ cn(l, "open", o, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), T = $c({
      open: () => C.value,
      modelValue: () => g.value
    });
    let I = !1;
    async function F(Ee) {
      var ve, Te;
      I = Ee, C.value = Ee, X.value = "", Ee ? (await je(), I = !1, (ve = r.value) == null || ve.highlightSelected(), E.value = !0, q.value && ((Te = ue.value) == null || Te.focus())) : (E.value = !1, setTimeout(() => {
        !Ee && l.resetSearchTermOnBlur && z.trigger();
      }, 1));
    }
    const z = /* @__PURE__ */ Do(), E = D(!1), ne = D(!1), ue = D(), q = D(!0), L = D(), O = P(() => {
      var Ee;
      return ((Ee = r.value) == null ? void 0 : Ee.highlightedElement) ?? void 0;
    }), ce = jg(C);
    fe([C, O], ([Ee], [ve]) => {
      const Te = r.value;
      Te && (Ee ? !ve && !I && !O.value && Te.getItems().length && Te.highlightSelected() : O.value && (Te.highlightedElement = null));
    });
    const pe = D(/* @__PURE__ */ new Map()), U = D(/* @__PURE__ */ new Map()), { contains: M } = Bv({ sensitivity: "base" }), X = D(""), K = P((Ee) => {
      if (!X.value || l.ignoreFilter || ne.value) return {
        count: pe.value.size,
        items: (Ee == null ? void 0 : Ee.items) ?? /* @__PURE__ */ new Map(),
        groups: (Ee == null ? void 0 : Ee.groups) ?? new Set(U.value.keys())
      };
      let ve = 0;
      const Te = /* @__PURE__ */ new Map(), Ot = /* @__PURE__ */ new Set();
      for (const [ot, x] of pe.value) {
        const S = M(x, X.value);
        Te.set(ot, S ? 1 : 0), S && ve++;
      }
      for (const [ot, x] of U.value) for (const S of x) if (Te.get(S) > 0) {
        Ot.add(ot);
        break;
      }
      return {
        count: ve,
        items: Te,
        groups: Ot
      };
    });
    function Ce() {
      const Ee = l.clearValue ? l.clearValue() : null;
      return a.value ? Array.isArray(Ee) ? Ee : [] : Ee;
    }
    const Ae = rt();
    Ye(() => {
      var Ee, ve, Te;
      Ae != null && Ae.exposed && (Ae.exposed.highlightItem = (Ee = r.value) == null ? void 0 : Ee.highlightItem, Ae.exposed.highlightFirstItem = (ve = r.value) == null ? void 0 : ve.highlightFirstItem, Ae.exposed.highlightSelected = (Te = r.value) == null ? void 0 : Te.highlightSelected);
    }), t({
      filtered: K,
      highlightedElement: O,
      highlightItem: (Ke = r.value) == null ? void 0 : Ke.highlightItem,
      highlightFirstItem: (Pe = r.value) == null ? void 0 : Pe.highlightFirstItem,
      highlightSelected: (He = r.value) == null ? void 0 : He.highlightSelected
    });
    const lt = Ug(Ec({
      modelValue: g,
      multiple: a,
      disabled: s,
      open: C,
      onOpenChange: F,
      ...ce,
      contentId: "",
      isUserInputted: E,
      isVirtual: ne,
      inputElement: ue,
      highlightedElement: O,
      onInputElementChange: (Ee) => ue.value = Ee,
      focusInputOnOpen: q,
      triggerElement: L,
      onTriggerElementChange: (Ee) => L.value = Ee,
      parentElement: i,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: z.on,
      allItems: pe,
      allGroups: U,
      filterSearch: X,
      filterState: K,
      ignoreFilter: d,
      openOnFocus: c,
      openOnClick: v,
      resetModelValueOnClear: p,
      getClearValue: Ce,
      unmountOnHide: y
    }, ["contentId"]));
    return Al("combobox", lt, l, i), (Ee, ve) => (w(), W(h(Ng), { scope: "combobox" }, {
      default: $(() => [j(h(ym), Oe({
        ref_key: "primitiveElement",
        ref: r
      }, Ee.$attrs, {
        modelValue: h(g),
        "onUpdate:modelValue": ve[0] || (ve[0] = (Te) => tt(g) ? g.value = Te : null),
        style: { pointerEvents: h(C) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: h(b),
        multiple: h(a),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: h(s),
        "highlight-on-hover": h(m),
        loop: h(_),
        by: l.by,
        onInvalid: ve[1] || (ve[1] = (Te) => o("invalid", Te)),
        onHighlight: ve[2] || (ve[2] = (Te) => o("highlight", Te))
      }), {
        default: $(() => [ie(Ee.$slots, "default", Qn(Fn(h(T)())))]),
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
      default: $(() => [j(h($e), Oe({
        ref: h(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: $(() => [ie(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), Wg = zg;
const [k1, Gg] = /* @__PURE__ */ at("ComboboxContent");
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
    const n = e, l = t, { position: o } = Rn(n), r = nl(), i = Symbol("ComboboxContent");
    fe(o, (b) => r.onContentPositionChange(i, b), { immediate: !0 });
    const a = P(() => r.ignoreFilter.value ? r.allItems.value.size === 0 : r.filterState.value.count === 0), { forwardRef: s, currentElement: d } = Fe();
    Oc(r, d), Ac(r, d);
    const u = ia(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([b, g]) => u.value = b && g), Nv();
    const c = P(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: g, ...C } = n;
        return C;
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
      r.inputElement.value && (p.value = ((b = d.value) == null ? void 0 : b.contains(r.inputElement.value)) ?? !1, n.present && p.value && r.focusInputOnOpen.value && r.inputElement.value.focus());
    }), fe(() => n.present, async (b, g) => {
      var T, I;
      if (b) {
        !g && p.value && (await je(), n.present && r.focusInputOnOpen.value && ((T = r.inputElement.value) == null || T.focus()));
        return;
      }
      if (!g) return;
      const C = et();
      !C || !((I = d.value) != null && I.contains(C)) || (await je(), gt(r.triggerElement.value));
    }), $t(() => {
      r.onContentUnmount(i);
      const b = et();
      p.value && (!b || b === document.body) && gt(r.triggerElement.value);
    });
    function m(b) {
      var T, I;
      if ((T = r.parentElement.value) != null && T.contains(b)) return !0;
      const g = b instanceof Element ? b.closest("label") : null, C = g == null ? void 0 : g.control;
      return !!C && !!((I = r.parentElement.value) != null && I.contains(C));
    }
    const _ = [], y = { placed: () => r.onContentPlaced(i) };
    return (b, g) => (w(), W(h(wm), { "as-child": "" }, {
      default: $(() => [j(h(qc), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: g[5] || (g[5] = Ge(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: g[6] || (g[6] = Ge(() => {
        }, ["prevent"]))
      }, {
        default: $(() => [j(h(Fc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: g[0] || (g[0] = (C) => h(r).onOpenChange(!1)),
          onFocusOutside: g[1] || (g[1] = (C) => {
            m(C.target) && C.preventDefault(), l("focusOutside", C);
          }),
          onInteractOutside: g[2] || (g[2] = (C) => l("interactOutside", C)),
          onEscapeKeyDown: g[3] || (g[3] = (C) => l("escapeKeyDown", C)),
          onPointerDownOutside: g[4] || (g[4] = (C) => {
            m(C.target) && C.preventDefault(), l("pointerDownOutside", C);
          })
        }, {
          default: $(() => [(w(), W(_r(h(o) === "popper" ? h(Lg) : h($e)), Oe({
            ...b.$attrs,
            ...h(v)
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
          }, Sf(h(o) === "popper" ? y : {})), {
            default: $(() => [ie(b.$slots, "default")]),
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
    const n = e, o = Jv(n, t), { forwardRef: r } = Fe(), i = nl();
    wc(i, xr(), void 0, "content"), i.contentId || (i.contentId = dn(void 0, "reka-combobox-content"));
    const a = P(() => i.open.value || !!n.forceMount);
    return (s, d) => (w(), W(h(ho), {
      present: e.forceMount || h(i).open.value,
      "force-mount": e.forceMount || !h(i).unmountOnHide.value
    }, {
      default: $(({ present: u }) => [wt(j(Yg, Oe({
        ...h(o),
        ...s.$attrs
      }, {
        ref: h(r),
        present: h(i).unmountOnHide.value || u,
        "layer-present": (h(i).unmountOnHide.value || u) && a.value
      }), {
        default: $(() => [ie(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Rt, h(i).unmountOnHide.value || u]])]),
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
    const t = e, n = dn(void 0, "reka-combobox-group"), l = nl(), o = P(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), r = Qg({
      id: n,
      labelId: ""
    });
    return Ye(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), $t(() => {
      l.allGroups.value.delete(n);
    }), (i, a) => (w(), W(h(km), Oe({
      id: h(n),
      "aria-labelledby": h(r).labelId
    }, t, { hidden: o.value ? void 0 : !0 }), {
      default: $(() => [ie(i.$slots, "default")]),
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
    const n = e, l = t, o = nl(), r = Pc(o), i = Ir(), { primitiveElement: a, currentElement: s } = In(), d = /* @__PURE__ */ cn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (E) => o.focusInputOnOpen.value = E, { immediate: !0 }), Ye(() => {
      s.value && o.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: c, shouldDeferInput: v, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: m } = hc((E) => {
      const ne = E.target;
      ne && (E.data !== "" || ne.value !== u) && y(ne.value);
    });
    function _(E) {
      c.value || (E.preventDefault(), o.open.value || o.onOpenChange(!0));
    }
    function y(E) {
      u = void 0, o.open.value ? o.filterSearch.value = E : (o.onOpenChange(!0), je(() => {
        E && (o.filterSearch.value = E, i.highlightFirstItem());
      }));
    }
    function b(E) {
      v.value || y(E.target.value);
    }
    function g() {
      o.openOnFocus.value && !o.open.value && o.onOpenChange(!0);
    }
    function C(E) {
      var L, O;
      if (!o.open.value) return;
      const ne = E.relatedTarget;
      if (!ne) return;
      const ue = (L = o.parentElement.value) == null ? void 0 : L.contains(ne), q = (O = document.getElementById(o.contentId)) == null ? void 0 : O.contains(ne);
      !ue && !q && requestAnimationFrame(() => {
        var U, M;
        if (!o.open.value) return;
        const ce = document.activeElement;
        !((U = o.parentElement.value) != null && U.contains(ce)) && !((M = document.getElementById(o.contentId)) != null && M.contains(ce)) && o.onOpenChange(!1);
      });
    }
    function T() {
      o.openOnClick.value && !o.open.value && o.onOpenChange(!0);
    }
    function I() {
      const E = o.modelValue.value;
      return n.displayValue ? n.displayValue(E) : !o.multiple.value && E != null && typeof E != "object" ? E.toString() : "";
    }
    const F = P(() => {
      if (o.resetSearchTermOnSelect.value && !o.isUserInputted.value) return I();
    });
    function z(E = I()) {
      u = E, d.value = E, je(() => {
        d.value = d.value;
      });
    }
    return o.onResetSearchTerm(() => {
      z();
    }), fe(o.modelValue, () => {
      !c.value && F.value !== void 0 && z(F.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([F, c], ([E, ne]) => {
      ne || E === void 0 || u === void 0 || E !== u && d.value === u && z(E);
    }), fe(o.filterState, (E, ne) => {
      !o.isVirtual.value && ne.count === 0 && i.highlightFirstItem();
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
        "aria-controls": h(o).open.value ? h(r) : void 0,
        "aria-activedescendant": h(o).open.value ? (ue = h(i).highlightedElement.value) == null ? void 0 : ue.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: T,
        onInput: b,
        onKeydown: vt(_, ["down", "up"]),
        onFocus: g,
        onBlur: C,
        onCompositionstart: h(f),
        onCompositionupdate: h(p),
        onCompositionend: h(m)
      }, {
        default: $(() => [ie(E.$slots, "default")]),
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
    const n = e, l = t, o = dn(void 0, "reka-combobox-item"), r = nl(), i = od(null), { primitiveElement: a, currentElement: s } = In();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const d = P(() => {
      if (r.isVirtual.value || r.ignoreFilter.value || !r.filterSearch.value) return !0;
      {
        const u = r.filterState.value.items.get(o);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Ye(() => {
      var c, v, f;
      r.allItems.value.set(o, n.textValue || ((c = s.value) == null ? void 0 : c.textContent) || ((v = s.value) == null ? void 0 : v.innerText));
      const u = i == null ? void 0 : i.id;
      u && (r.allGroups.value.has(u) ? (f = r.allGroups.value.get(u)) == null || f.add(o) : r.allGroups.value.set(u, /* @__PURE__ */ new Set([o])));
    }), $t(() => {
      var u;
      r.allItems.value.delete(o), i != null && i.id && ((u = r.allGroups.value.get(i.id)) == null || u.delete(o));
    }), (u, c) => d.value ? na([
      d.value,
      h(r).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (w(), W(h($m), Oe({ key: 0 }, n, {
      id: h(o),
      ref_key: "primitiveElement",
      ref: a,
      disabled: h(r).disabled.value || e.disabled,
      onSelect: c[0] || (c[0] = (v) => {
        var f;
        l("select", v), !v.defaultPrevented && (!h(r).multiple.value && !e.disabled && !h(r).disabled.value ? (v.preventDefault(), h(r).onOpenChange(!1), h(r).modelValue.value = n.value) : h(r).multiple.value && ((f = h(r).inputElement.value) == null || f.focus()));
      })
    }), {
      default: $((v) => [ie(u.$slots, "default", Qn(Fn(v)), () => [xe(te(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), c, 1) : Q("v-if", !0);
  }
}), ry = oy, iy = /* @__PURE__ */ we({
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
    return (n, l) => (w(), W(h(Im), Qn(Fn(t)), {
      default: $(() => [ie(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ay = iy, sy = /* @__PURE__ */ we({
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
      default: $(() => [ie(l.$slots, "default")]),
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
      default: $(() => [ie(n.$slots, "default")]),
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
    const t = e, n = tl(), { forwardRef: l, currentElement: o } = Fe(), r = nl(), i = Pc(r), a = P(() => t.disabled || r.disabled.value || !1);
    Ye(() => {
      o.value && r.onTriggerElementChange(o.value);
    });
    function s(d) {
      !r.open.value || r.focusInputOnOpen.value || !r.inputElement.value || (d.preventDefault(), r.inputElement.value.focus());
    }
    return (d, u) => (w(), W(h($e), Oe(t, {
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
      onClick: u[0] || (u[0] = (c) => h(r).onOpenChange(!h(r).open.value)),
      onKeydown: vt(s, ["down", "up"])
    }), {
      default: $(() => [ie(d.$slots, "default")]),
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
    const t = e, { forwardRef: n } = Fe(), { nonce: l } = Rn(t), o = vy(l), r = nl();
    return (i, a) => (w(), A(de, null, [j(h($e), Oe({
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
      default: $(() => [ie(i.$slots, "default")]),
      _: 3
    }, 16, ["style"]), j(h($e), {
      as: "style",
      nonce: h(o)
    }, {
      default: $(() => [...a[0] || (a[0] = [xe(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), my = hy;
const [gy, E1] = /* @__PURE__ */ at("CheckboxGroupRoot"), [yy, O1] = /* @__PURE__ */ at("FieldRoot");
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
      default: $(() => [ie(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), wy = by;
function wa(e) {
  return e === "indeterminate";
}
function rd(e) {
  return wa(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function id(e, t) {
  let n = 0;
  for (const l of e) Cn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Cy(e, t, n, l) {
  const o = e.filter((i) => !n(i)), r = t.filter((i) => !Cn(o, i));
  if (id(e, t) !== !0) {
    const i = [...t];
    for (const a of o) {
      if (!Gn(l) && i.length >= l) break;
      Cn(i, a) || i.push(a);
    }
    if (i.length !== t.length) return i;
  }
  return r;
}
function ad(e, t, n) {
  const l = e.modelValue !== void 0;
  let o = !1;
  const r = /* @__PURE__ */ cn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !o
  });
  return l ? r : (fe(r, (i) => {
    o = !1, e.modelValue !== void 0 && Re(i) !== Re(e.modelValue) && (o = !0, r.value = e.modelValue);
  }, { flush: "post" }), P({
    get: () => e.modelValue !== void 0 ? e.modelValue : r.value,
    set: (i) => r.value = i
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
    const n = e, l = t, { forwardRef: o, currentElement: r } = Fe(), i = gy(null), a = P(() => !!(i && n.parent)), s = () => !!(i != null && i.allValues.value && !n.parent), d = At(s() ? dn(void 0, "reka-checkbox") : void 0), u = yy(null), c = ad(n, l, n.defaultValue ?? n.falseValue), v = P(() => {
      const U = i == null ? void 0 : i.max.value;
      if (Gn(U) || a.value) return !1;
      const M = i.modelValue.value ?? [];
      return !Cn(M, n.value) && M.length >= U;
    }), f = P(() => !!(i != null && i.disabled.value || n.disabled || u != null && u.disabled.value)), p = P(() => f.value || v.value), m = { value: !!u && !i }, _ = P(() => n.id ?? (m.value ? u == null ? void 0 : u.fieldId.value : d.value)), y = P(() => n.name ?? (u == null ? void 0 : u.name.value)), b = P(() => u ? n.required || u.required.value : n.required), g = P(() => Sn(c.value, n.trueValue)), C = P(() => Gn(i == null ? void 0 : i.modelValue.value) ? c.value === "indeterminate" ? "indeterminate" : g.value : a.value ? id(i.allValues.value ?? [], i.modelValue.value) : Cn(i.modelValue.value, n.value));
    function T(U) {
      if (p.value) return;
      const M = typeof U == "boolean" ? U : void 0;
      if (M !== void 0 && C.value === M) return;
      const X = M ?? C.value !== !0;
      if (Gn(i == null ? void 0 : i.modelValue.value))
        c.value === "indeterminate" ? c.value = M === !1 ? n.falseValue : n.trueValue : c.value = g.value ? n.falseValue : n.trueValue;
      else {
        let K = [...i.modelValue.value || []];
        if (a.value) {
          const Ce = O().filter((Pe) => Pe.disabled()), Ae = (Pe) => Ce.some((He) => Sn(He.value(), Pe)), lt = i.allValues.value ?? [], Ke = Cy(lt, K, Ae, i.max.value);
          if (M === !0 && Ke.length <= K.length) return;
          K = M === !1 && C.value !== !0 ? K.filter((Pe) => Ae(Pe) || !Cn(lt, Pe)) : Ke;
        } else if (Cn(K, n.value)) {
          const Ce = K.findIndex((Ae) => Sn(Ae, n.value));
          K.splice(Ce, 1);
        } else K.push(n.value);
        i.modelValue.value = K;
      }
      m.value && (u == null || u.handleControlInput({ value: X }));
    }
    m.value && fe(C, (U) => {
      u == null || u.reportControlState({ filled: U === !0 });
    });
    const I = sa(r), F = bc(), z = xr(), E = P(() => {
      var U;
      if (!z["aria-label"])
        return _.value && r.value ? (U = document.querySelector(`[for="${_.value}"]`)) == null ? void 0 : U.innerText : void 0;
    });
    function ne() {
      const U = (M, X) => [M, X].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": U(z["aria-labelledby"], m.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": U(z["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": z["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function ue() {
      u == null || u.handleControlFocus();
    }
    function q() {
      m.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let L;
    Ye(() => {
      m.value && (L = u == null ? void 0 : u.registerControl({
        id: () => _.value,
        element: () => r.value,
        getValue: () => C.value,
        required: () => n.required,
        isFilled: (U) => U === !0
      }));
    }), Pt(() => L == null ? void 0 : L());
    function O() {
      const U = i.allValues.value ?? [];
      return [...i.items].filter((M) => Cn(U, M.value()));
    }
    const ce = P(() => a.value && O().map((U) => U.id()).filter(Boolean).join(" ") || void 0);
    if (i) {
      const U = i.items, M = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => _.value
      };
      let X = d.value;
      Ye(() => {
        s() && U.add(M);
      }), fe(s, (K) => {
        K ? (X ?? (X = `reka-checkbox-late-${++Sy}`), d.value = X, U.add(M)) : (d.value = void 0, U.delete(M));
      }), Pt(() => U.delete(M));
    }
    const pe = xy({
      disabled: f,
      state: C
    });
    return Al("checkbox", pe, n, r, T), (U, M) => {
      var X, K, Ce;
      return w(), A(de, null, [(w(), W(_r((X = h(i)) != null && X.rovingFocus.value ? h(i).RovingFocusItem : h($e)), Oe({
        ...(K = h(u)) == null ? void 0 : K.dataAttributes.value,
        "aria-controls": ce.value,
        ...U.$attrs,
        ...h(F),
        ...ne()
      }, {
        id: _.value,
        ref: h(o),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": h(wa)(C.value) ? "mixed" : C.value,
        "aria-required": b.value,
        "aria-label": U.$attrs["aria-label"] || E.value,
        "data-state": h(rd)(C.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: h(qn)(f.value, n.as, n.asChild),
        focusable: (Ce = h(i)) != null && Ce.rovingFocus.value ? !f.value : void 0,
        onKeydown: vt(Ge(() => {
        }, ["prevent"]), ["enter"]),
        onClick: T,
        onFocus: ue,
        onBlur: q
      }), {
        default: $(() => [ie(U.$slots, "default", {
          modelValue: h(c),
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
      ])), !h(i) && y.value && h(I) ? (w(), W(h(da), Oe({
        key: 0,
        type: "checkbox",
        checked: !!C.value,
        name: y.value,
        value: e.value,
        disabled: f.value,
        required: b.value
      }, h(F)), null, 16, [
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
    return (l, o) => (w(), W(h(ho), { present: e.forceMount || h(wa)(h(n).state.value) || h(n).state.value === !0 }, {
      default: $(() => [j(h($e), Oe({
        ref: h(t),
        "data-state": h(rd)(h(n).state.value),
        "data-disabled": h(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: $(() => [ie(l.$slots, "default")]),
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
    const t = e, { forwardRef: n, currentElement: l } = Fe(), o = D(!1), r = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', i = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function a() {
      var v;
      const s = l.value;
      if (!s || typeof s.matches != "function") {
        o.value = !1;
        return;
      }
      const d = ((v = s.textContent) == null ? void 0 : v.trim()) ?? "", u = s.matches(i) || !!s.querySelector(i), c = s.matches(r) || !!s.querySelector(r);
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
      default: $(() => [ie(s.$slots, "default", {}, () => [d[0] || (d[0] = xe("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Ay = Oy;
const [Tl, Py] = /* @__PURE__ */ at("PaginationRoot");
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
    const n = e, l = t, o = tl(), r = xr(), i = P(() => n.as === "nav" && !n.asChild && !r["aria-labelledby"] ? o("paginationLabel") : void 0), { siblingCount: a, disabled: s, showEdges: d } = Rn(n);
    Fe();
    let u;
    const c = /* @__PURE__ */ cn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (p) => p !== u
    }), v = P(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = P({
      get: () => n.clampPage ? Yr(c.value, 1, v.value) : c.value,
      set(p) {
        c.value = Yr(p, 1, v.value);
      }
    });
    return fe([
      () => n.clampPage,
      c,
      v
    ], ([p, m, _]) => {
      const y = Yr(m, 1, _);
      !p || m === y || (u = y, l("update:page", y), c.value = y, je(() => u = void 0));
    }, { immediate: !0 }), Py({
      page: f,
      onPageChange(p) {
        f.value = p;
      },
      pageCount: v,
      siblingCount: a,
      disabled: s,
      showEdges: d
    }), (p, m) => (w(), W(h($e), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": i.value
    }, {
      default: $(() => [ie(p.$slots, "default", {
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
}), Ty = $y, Iy = /* @__PURE__ */ we({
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
    const t = e, n = tl(), l = Tl();
    Fe();
    const o = P(() => l.page.value === 1 || l.disabled.value);
    return (r, i) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(1))
    }), {
      default: $(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Ry = Iy, Fy = /* @__PURE__ */ we({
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
    const t = e, n = tl(), l = Tl();
    Fe();
    const o = P(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (r, i) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(h(l).pageCount.value))
    }), {
      default: $(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("Last page", -1))])]),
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
  const r = t, i = Math.max(e - n, 1), a = Math.min(e + n, r);
  if (l) {
    const d = Math.min(2 * n + 5, t) - 2, u = i > 3 && Math.abs(r - d - 1 + 1) > 2 && Math.abs(i - 1) > 2, c = a < r - 2 && Math.abs(r - d) > 2 && Math.abs(r - a) > 2;
    if (!u && c)
      return [
        ...gn(1, d),
        Oo,
        r
      ];
    if (u && !c) {
      const f = gn(r - d + 1, r);
      return [
        1,
        Oo,
        ...f
      ];
    }
    if (u && c) {
      const f = gn(i, a);
      return [
        1,
        Oo,
        ...f,
        Oo,
        r
      ];
    }
    return gn(1, r);
  } else {
    const s = n * 2 + 1;
    return t < s ? gn(1, r) : e <= n + 1 ? gn(1, s) : t - e <= n ? gn(t - s + 1, r) : gn(i, a);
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
    const n = Tl(), l = P(() => My(Dy(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (o, r) => (w(), W(h($e), Qn(Fn(t)), {
      default: $(() => [ie(o.$slots, "default", { items: l.value })]),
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
    const l = Tl(), o = P(() => l.page.value === t.value), r = P(() => l.disabled.value);
    return (i, a) => (w(), W(h($e), Oe(t, {
      "data-type": "page",
      "aria-label": h(n)("paginationPage", { page: e.value }),
      "aria-current": o.value ? "page" : void 0,
      "data-selected": o.value ? "true" : void 0,
      disabled: h(qn)(r.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (s) => !r.value && h(l).onPageChange(e.value))
    }), {
      default: $(() => [ie(i.$slots, "default", {}, () => [xe(te(e.value), 1)])]),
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
    const l = Tl(), o = P(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (r, i) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value + 1))
    }), {
      default: $(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("Next page", -1))])]),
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
    const l = Tl(), o = P(() => l.page.value <= 1 || l.disabled.value);
    return (r, i) => (w(), W(h($e), Oe(t, {
      "aria-label": h(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(qn)(o.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value - 1))
    }), {
      default: $(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = xe("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Ky = Hy;
const so = 100, [zy, Wy] = /* @__PURE__ */ at("ProgressRoot"), sr = (e) => typeof e == "number";
function Gy(e, t) {
  return Gn(e) || sr(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${so} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function Jy(e) {
  return sr(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${so}\`.`), so);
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
      default: (e, t) => sr(e) ? `${Math.round(e / t * so)}%` : void 0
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
    const o = /* @__PURE__ */ cn(n, "modelValue", l), r = P(() => Jy(n.max)), i = P(() => Gy(o.value, r.value));
    Qt(() => {
      r.value !== n.max && l("update:max", r.value);
    }), ea(() => {
      i.value !== o.value && (o.value = i.value);
    });
    const a = P(() => Gn(i.value) ? "indeterminate" : i.value === r.value ? "complete" : "loading");
    return Wy({
      modelValue: i,
      max: r,
      progressState: a
    }), (s, d) => {
      var u;
      return w(), W(h($e), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": r.value,
        "aria-valuemin": 0,
        "aria-valuenow": sr(i.value) ? i.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, i.value, r.value),
        "aria-label": e.getValueLabel(i.value, r.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": i.value ?? void 0,
        "data-max": r.value
      }, {
        default: $(() => [ie(s.$slots, "default", { modelValue: i.value })]),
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
      var r;
      return w(), W(h($e), Oe(t, {
        "data-state": h(n).progressState.value,
        "data-value": ((r = h(n).modelValue) == null ? void 0 : r.value) ?? void 0,
        "data-max": h(n).max.value
      }), {
        default: $(() => [ie(l.$slots, "default")]),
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
    const n = e, l = t, { disabled: o } = Rn(n), r = ad(n, l, n.defaultValue ?? n.falseValue), i = P(() => r.value === n.trueValue);
    function a() {
      o.value || (r.value = i.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: d } = Fe(), u = sa(d), c = bc(), v = P(() => {
      var p;
      return n.id && d.value ? (p = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : p.innerText : void 0;
    }), f = tb({
      checked: i,
      toggleCheck: a,
      disabled: o
    });
    return Al("switch", f, n, d), (p, m) => (w(), A(de, null, [j(h($e), Oe({
      id: e.id,
      ref: h(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": p.$attrs["aria-label"] || v.value,
      "aria-checked": i.value,
      "aria-required": e.required,
      "data-state": i.value ? "checked" : "unchecked",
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
      default: $(() => [ie(p.$slots, "default", {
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
    ]), h(u) && e.name ? (w(), W(h(da), Oe({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: h(o),
      required: e.required,
      value: e.value,
      checked: i.value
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
      default: $(() => [ie(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), rb = ob;
const ib = { class: "lab-choice" }, ab = { key: 0 }, Ca = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ St({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue");
    return (n, l) => (w(), A("label", ib, [
      e.kind === "switch" ? (w(), W(h(lb), Oe({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (o) => t.value = o)
      }, n.$attrs), {
        default: $(() => [
          j(h(rb))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (w(), W(h(sd), Oe({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (o) => t.value = o)
      }), {
        default: $(() => [
          j(h(ud), null, {
            default: $(() => [
              e.mixed ? (w(), A("span", ab, "−")) : (w(), W(Le, {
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
      ie(n.$slots, "default")
    ]));
  }
}), ri = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), ii = Object.freeze({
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
    tone: { default: ii.tone },
    variant: { default: ii.variant },
    size: { default: ii.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (w(), A("button", {
      type: e.type,
      class: Qe(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (w(), A("span", ub)) : ie(t.$slots, "icon", { key: 1 }),
      ie(t.$slots, "default")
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
    return (t, n) => (w(), A("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ie(t.$slots, "icon", {}, () => [
        (w(), A("svg", db, [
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
            e.error ? (w(), A("path", pb)) : (w(), A("path", vb))
          ], 8, fb)
        ]))
      ]),
      V("strong", null, te(e.title), 1),
      ie(t.$slots, "default")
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
    automatic: { type: Boolean, default: ri.automatic },
    maxFiles: { type: Number, default: ri.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: ri.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = D([]), r = D(), i = D(!1), a = D(!1), s = D([]);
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
      if (i.value = !1, s.value = [], n.single && y.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], r.value.value = "";
        return;
      }
      for (const b of y) {
        const g = b.name.lastIndexOf("."), T = (n.extensions ? g > 0 && n.extensions.split(",").includes(b.name.slice(g).toLowerCase()) : c.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : o.value.some(
          (I) => I.file.name === b.name && I.file.size === b.size && I.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && o.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (T) {
          s.value.push(b.name + " · " + T);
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
        }), n.automatic && m(o.value.at(-1));
      }
      r.value.value = "";
    }
    function f(y) {
      URL.revokeObjectURL(y.url), y.url = null;
    }
    function p(y) {
      var b;
      (b = y.controller) == null || b.abort(), y.url && URL.revokeObjectURL(y.url), o.value = o.value.filter((g) => g.id !== y.id);
    }
    async function m(y) {
      if (y.state === "cancelled" && (y.percent = 0), y.state = "sending", n.preview) return;
      const b = new AbortController();
      y.controller = b;
      try {
        if (n.upload && await n.upload(y.file, {
          signal: b.signal,
          destination: y.destination,
          progress: (g) => {
            b.signal.aborted || (y.percent = Math.max(0, Math.min(100, g)));
          }
        }), b.signal.aborted) return;
        y.percent = 100, y.state = "done", l("complete", y.file, y.destination);
      } catch {
        b.signal.aborted || (y.state = "failed");
      }
    }
    const _ = n.preview && setInterval(() => {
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
      clearInterval(_), o.value.forEach((y) => {
        var b;
        (b = y.controller) == null || b.abort(), y.url && URL.revokeObjectURL(y.url);
      });
    }), (y, b) => (w(), A("div", {
      class: Qe(["upload-demo", { single: e.single }])
    }, [
      V("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: r,
        accept: e.extensions || c.join(","),
        onChange: b[0] || (b[0] = (g) => v(g.target.files))
      }, null, 40, hb),
      V("button", {
        type: "button",
        class: Qe(["upload-zone", { over: i.value }]),
        onClick: b[1] || (b[1] = (g) => r.value.click()),
        onDragover: b[2] || (b[2] = Ge((g) => i.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (g) => i.value = !1),
        onDrop: b[4] || (b[4] = Ge((g) => v(g.dataTransfer.files), ["prevent"]))
      }, [
        j(cd, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (w(), A("small", mb, "هر فایل تا " + te(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (w(), A("small", gb, "تا " + te(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + te(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (w(), A("div", yb, [
        (w(!0), A(de, null, Ve(s.value, (g, C) => (w(), A("p", { key: C }, [
          V("bdi", null, te(g), 1)
        ]))), 128))
      ])) : Q("", !0),
      (w(!0), A(de, null, Ve(o.value, (g) => (w(), A("article", {
        key: g.id,
        "data-state": g.state
      }, [
        g.url ? (w(), A("img", {
          key: 0,
          src: g.url,
          alt: "",
          onError: (C) => f(g)
        }, null, 40, wb)) : (w(), W(Le, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        V("div", null, [
          V("bdi", null, te(g.file.name), 1),
          j(h(Xy), {
            "model-value": g.percent,
            "aria-label": g.file.name
          }, {
            default: $(() => [
              j(h(Qy), {
                style: Zt({ width: g.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          V("div", Cb, [
            V("small", _b, te(u[g.state]) + " · " + te(g.percent.toLocaleString("fa")) + "٪", 1),
            V("small", xb, te(g.file.size >= 1048576 ? (g.file.size / 1048576).toFixed(1) + "M" : Math.ceil(g.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? Q("", !0) : (w(), A("div", Sb, [
          g.state === "sending" ? (w(), W(We, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (C) => {
              var T;
              (T = g.controller) == null || T.abort(), g.state = "paused";
            }
          }, {
            default: $(() => [...b[6] || (b[6] = [
              xe("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : g.state !== "done" ? (w(), W(We, {
            key: 1,
            size: "sm",
            onClick: (C) => m(g)
          }, {
            default: $(() => [
              xe(te({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[g.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : Q("", !0),
          ["paused", "sending"].includes(g.state) ? (w(), W(We, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (C) => {
              var T;
              (T = g.controller) == null || T.abort(), g.state = "cancelled", g.percent = 0;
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
            "icon-label": "حذف " + g.file.name,
            onClick: (C) => p(g)
          }, {
            icon: $(() => [
              j(Le, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, bb))), 128)),
      e.preview && !e.automatic ? (w(), W(Ca, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": b[5] || (b[5] = (g) => a.value = g)
      }, {
        default: $(() => [...b[8] || (b[8] = [
          xe("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : Q("", !0),
      e.automatic && o.value.some((g) => g.state === "sending") ? (w(), A("small", kb, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : Q("", !0),
      e.preview && !e.automatic ? (w(), A("small", Eb, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : Q("", !0)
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
}, Pb = ["disabled", "onClick"], $b = ["disabled"], Tb = { key: 0 }, Ib = { key: 1 }, Rb = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, _a = {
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
    const n = e, l = D(), o = D(document.documentElement.dir || "rtl"), r = D(!1), i = D(!1);
    Ye(() => {
      var y, b, g, C;
      o.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, r.value = !!((b = (y = l.value) == null ? void 0 : y.$el) != null && b.closest(".page-size")), i.value = !!((C = (g = l.value) == null ? void 0 : g.$el) != null && C.closest("dialog"));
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
        const g = n.grouped ? b.group || "سایر" : "";
        y.has(g) || y.set(g, []), y.get(g).push(b);
      }
      return Array.from(y);
    });
    function f(y) {
      var b;
      return ((b = u.value.find((g) => g.value === y)) == null ? void 0 : b.label) ?? "";
    }
    function p(y) {
      n.navigation ? s("navigate", y) : a.value = y, d.value = "";
    }
    function m(y) {
      d.value = y, s("search", y);
    }
    function _() {
      n.multiple && !d.value && p(c.value.slice(0, -1));
    }
    return (y, b) => (w(), A(de, null, [
      e.showLabel ? (w(), A("span", Ab, te(e.label), 1)) : Q("", !0),
      j(h(Kg), {
        class: "lab-combo",
        dir: o.value,
        multiple: e.multiple,
        "model-value": a.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": p,
        "onUpdate:open": b[2] || (b[2] = (g) => !g && m(""))
      }, {
        default: $(() => [
          j(h(Wg), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: $(() => [
              e.multiple ? (w(!0), A(de, { key: 0 }, Ve(c.value, (g) => (w(), A("button", {
                key: g,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ge((C) => p(c.value.filter((T) => T !== g)), ["stop"])
              }, te(f(g)) + " × ", 9, Pb))), 128)) : Q("", !0),
              j(h(ly), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && c.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (g) => m(g.target.value)),
                onKeydown: vt(_, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && c.value.some((g) => g != null) ? (w(), A("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = Ge((g) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, $b)) : Q("", !0),
              j(h(py), { "aria-label": "گزینه‌ها" }, {
                default: $(() => [
                  j(Le, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          j(h(dy), { disabled: i.value }, {
            default: $(() => [
              j(h(Zg), {
                class: Qe(["lab-popup lab-options", { "lab-page-options": r.value }]),
                dir: o.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: $(() => [
                  j(h(my), null, {
                    default: $(() => [
                      e.loading ? (w(), A("p", Tb, "در حال بارگذاری…")) : v.value.length ? (w(!0), A(de, { key: 2 }, Ve(v.value, ([g, C]) => (w(), W(h(ty), { key: g }, {
                        default: $(() => [
                          g ? (w(), W(h(uy), { key: 0 }, {
                            default: $(() => [
                              xe(te(g), 1)
                            ]),
                            _: 2
                          }, 1024)) : Q("", !0),
                          (w(!0), A(de, null, Ve(C, (T) => (w(), W(h(ry), {
                            key: T.value,
                            value: T.value,
                            disabled: T.disabled || !!(e.multiple && e.max && c.value.length >= e.max && !c.value.includes(T.value))
                          }, {
                            default: $(() => [
                              e.multiple ? (w(), A("span", Rb, [
                                j(h(sd), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": c.value.includes(T.value)
                                }, {
                                  default: $(() => [
                                    j(h(ud), null, {
                                      default: $(() => [
                                        j(Le, {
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
                              xe(" " + te(T.label), 1),
                              !r.value && !e.multiple ? (w(), W(h(ay), { key: 1 }, {
                                default: $(() => [
                                  j(Le, {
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
                      }, 1024))), 128)) : (w(), A("p", Ib, "نتیجه‌ای پیدا نشد"))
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
    const t = D(), n = At([]), l = D(), o = D(""), r = D(!1), i = D(!1);
    let a = "";
    function s() {
      var p, m, _;
      const u = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!u) return;
      const c = Array.from(u.options, (y, b) => ({ label: y.label, value: b, disabled: y.disabled })), v = JSON.stringify(c);
      v !== a && (n.value = c, a = v), l.value = u.selectedIndex < 0 ? null : u.selectedIndex, r.value = u.disabled, i.value = u.required && !u.value;
      const f = u.closest("label");
      o.value = u.getAttribute("aria-label") || ((_ = (m = f == null ? void 0 : f.firstChild) == null ? void 0 : m.textContent) == null ? void 0 : _.trim()) || u.name || "انتخاب";
    }
    function d(u) {
      const c = t.value.querySelector("select");
      c.selectedIndex = u, c.dispatchEvent(new Event("change", { bubbles: !0 })), je(s);
    }
    return Ye(s), Pn(s), (u, c) => (w(), A("span", {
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
        ie(u.$slots, "default")
      ], 32),
      j(_a, {
        label: o.value,
        options: n.value,
        disabled: r.value,
        required: i.value,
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
    const t = Mt(e, "modelValue"), n = br();
    return (l, o) => (w(), A("div", Fb, [
      j(h(wy), { for: h(n) }, {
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
            "onUpdate:modelValue": o[0] || (o[0] = (r) => t.value = r),
            "aria-describedby": h(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (w(!0), A(de, null, Ve(e.options, (r) => (w(), A("option", {
              key: r,
              value: r
            }, te(r), 9, Mb))), 128))
          ], 16, qb), [
            [Jl, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? wt((w(), A("textarea", Oe({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[1] || (o[1] = (r) => t.value = r),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Db)), [
        [oo, t.value]
      ]) : wt((w(), A("input", Oe({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[2] || (o[2] = (r) => t.value = r),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Vb)), [
        [Kp, t.value]
      ]),
      ie(l.$slots, "action", { id: h(n) }),
      wt(V("small", {
        id: h(n) + "-hint",
        class: Qe({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ie(l.$slots, "hintIcon", { key: 0 }) : Q("", !0),
        xe(te(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (w(), A("span", Bb, te(String(t.value ?? "").length) + " از " + te(l.$attrs.maxlength) + " نویسه", 1)) : Q("", !0)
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
      "onUpdate:modelValue": o[1] || (o[1] = (r) => t.value = r)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: $(({ id: r }) => [
        j(We, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": r,
          "aria-pressed": n.value,
          onClick: o[0] || (o[0] = (i) => n.value = !n.value)
        }, {
          default: $(() => [
            j(Le, {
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
}, ur = {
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
    function o(r) {
      n != null && n.isConnected && (r.preventDefault(), n.focus());
    }
    return (r, i) => (w(), W(h(mh), {
      open: t.value,
      "onUpdate:open": i[0] || (i[0] = (a) => t.value = a)
    }, {
      default: $(() => [
        j(h(Yh), null, {
          default: $(() => [
            j(h(Wh), { class: "lab-mask" }),
            j(h(Uh), {
              class: Qe(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: o
            }, {
              default: $(() => [
                e.header && (e.title || e.close) ? (w(), A("div", Nb, [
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
                    default: $(() => [...i[1] || (i[1] = [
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
                  ie(r.$slots, "default")
                ]),
                e.footer && r.$slots.footer ? (w(), A("div", Ub, [
                  ie(r.$slots, "footer")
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
    ), (l, o) => (w(), A("span", Kb, [
      e.src && !n.value ? (w(), A("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: o[0] || (o[0] = (r) => n.value = !0)
      }, null, 40, zb)) : (w(), W(Le, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Wb(e, t, { search: n = "", filters: l = {}, sort: o = [], locale: r = "fa" }) {
  const i = zn(n), a = t.filter((c) => c.searchable !== !1), s = [];
  for (const { key: c, type: v } of t) {
    const f = l[c];
    if (f != null) {
      if (v === "number" || v === "date") {
        const p = v === "number" ? (m) => Number(
          String(m).replace(/[۰-۹٠-٩]/g, (_) => _.charCodeAt(0) & 15)
        ) : String;
        for (const m of ["min", "max"]) {
          if (f[m] == null || f[m] === "") continue;
          const _ = p(f[m]);
          s.push(
            (y) => y[c] != null && y[c] !== "" && (m === "min" ? p(y[c]) >= _ : p(y[c]) <= _)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const p = new Set(f);
          s.push((m) => p.has(m[c]));
        }
      } else if (zn(f)) {
        const p = zn(f);
        s.push((m) => zn(m[c]).includes(p));
      }
    }
  }
  const d = i || s.length ? e.filter(
    (c) => s.every((v) => v(c)) && (!i || a.some((v) => zn(c[v.key]).includes(i)))
  ) : e;
  if (!o.length) return d;
  const u = new Intl.Collator(r, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return d.slice().sort((c, v) => {
    for (const { key: f, desc: p } of o) {
      const m = c[f], _ = v[f];
      if (m == null && _ == null) continue;
      if (m == null || _ == null) return m == null ? 1 : -1;
      const y = typeof m == "number" && typeof _ == "number" ? m - _ : u(m, _);
      if (y) return p ? -y : y;
    }
    return 0;
  });
}
function Gb(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function Jb(e, t, n) {
  const l = e.find((r) => r.key === t), o = n ? e.slice() : [];
  return l ? l.desc ? o.filter((r) => r.key !== t) : n ? o.map((r) => r.key === t ? { key: t, desc: !0 } : r) : [{ key: t, desc: !0 }] : [...o, { key: t, desc: !1 }];
}
function Yb(e, t) {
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
function Po(e, t = {}) {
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
const Dr = ({ tone: e = "info", toast: t, dismissible: n }, { slots: l, emit: o }) => {
  var r;
  return _t(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (r = l.default) == null ? void 0 : r.call(l),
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
Dr.props = { tone: String, toast: Boolean, dismissible: Boolean };
Dr.emits = ["dismiss"];
const Di = ({ skeleton: e, label: t = "در حال بارگذاری" }) => _t("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  _t("span", { class: e ? "ck-hidden" : "ck-spin" }),
  _t("span", { class: e ? "ck-hidden" : "" }, t)
]);
Di.props = { skeleton: Boolean, label: String };
const dd = ({ items: e, label: t = "مسیر صفحه" }) => _t(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: l }, o) => o === e.length - 1 ? _t("span", { "aria-current": "page" }, n) : _t("a", { href: l }, n)
  )
);
dd.props = ["items", "label"];
const ai = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), Xb = {
  __name: "Pagination",
  props: /* @__PURE__ */ St({
    total: Number,
    edges: { type: Boolean, default: ai.edges },
    siblings: { type: Number, default: ai.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: ai.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Mt(e, "modelValue");
    return (n, l) => (w(), W(h(Ty), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (o) => t.value = o),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: $(() => [
        j(h(Ly), { class: "ck-pages lab-pages" }, {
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
            j(h(Ky), { "aria-label": "قبلی" }, {
              default: $(() => [
                j(Le, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (w(!0), A(de, null, Ve(o, (r, i) => (w(), A(de, { key: i }, [
              r.type === "page" ? (w(), W(h(Ny), {
                key: 0,
                value: r.value,
                "aria-label": "صفحهٔ " + r.value.toLocaleString(e.locale)
              }, {
                default: $(() => [
                  xe(te(r.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (w(), W(h(Ay), {
                key: 1,
                index: i
              }, {
                default: $(() => [...l[2] || (l[2] = [
                  xe("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            j(h(Uy), { "aria-label": "بعدی" }, {
              default: $(() => [
                j(Le, { name: "chevron-left" })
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
    let r;
    fe(n, (d) => {
      clearTimeout(r), l.value = d;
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
    return $t(() => clearTimeout(r)), (d, u) => (w(), A("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (c) => o.value.focus())
    }, [
      ie(d.$slots, "default"),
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
          vt(Ge(i, ["prevent"]), ["enter"]),
          vt(Ge(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, Zb), [
        [oo, l.value]
      ]),
      e.clearLabel && l.value ? (w(), A("button", {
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
function Vr(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    n0.formatToParts(e * On).map((o) => [o.type, Number(o.value)])
  );
  return { year: l, month: t, date: n };
}
const Vi = (e) => new Date(e * On).toISOString().slice(0, 10), $o = (e) => Date.parse(e + "T00:00:00Z") / On;
function si() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / On;
}
function o0(e) {
  const { year: t, month: n, date: l } = Vr(e);
  return cl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function Lr(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / On;
  return n - Vr(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ls = Lr(1200), Bs = Lr(1600) - 1, ui = (e) => (e % 7 + 12) % 7;
function fd(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function r0(e) {
  const t = fd(e);
  if (!t) return null;
  const [n, l, o] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || o < 1 || o > 31) return null;
  const r = Lr(n, l) + o - 1;
  return Vr(r).month === l ? r : null;
}
const i0 = { months: l0, parts: Vr, start: Lr, display: o0, parse: r0 }, pd = {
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
    return cl(Vi(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = fd(e);
    if (!t) return null;
    const [n, l, o] = t;
    if (n < 1e3 || l < 1 || l > 12 || o < 1 || o > 31) return null;
    const r = Date.UTC(n, l - 1, o) / On;
    return pd.parts(r).month === l ? r : null;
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
      () => t.calendar === "gregory" ? pd : i0
    ), l = (M) => n.value.parts(M), o = (M, X) => n.value.start(M, X), r = (M) => n.value.display(M), i = (M) => n.value.parse(M), a = P(() => n.value.months), s = Mt(e, "modelValue"), d = br(), u = D(), c = D(), v = D(""), f = D(""), p = D(si()), m = D(si()), _ = P(
      () => t.min ? Math.max(Ls, $o(t.min)) : Ls
    ), y = P(
      () => t.max ? Math.min(Bs, $o(t.max)) : Bs
    ), b = P(() => s.value ? $o(s.value) : null), g = P(() => l(p.value)), C = P(() => o(g.value.year, g.value.month)), T = P(
      () => g.value.month === 12 ? o(g.value.year + 1) : o(g.value.year, g.value.month + 1)
    ), I = P(
      () => Array.from(
        { length: Math.max(0, l(y.value).year - l(_.value).year + 1) },
        (M, X) => l(_.value).year + X
      )
    );
    function F(M) {
      return M >= _.value && M <= y.value;
    }
    function z(M = "") {
      var X;
      f.value = M, (X = c.value) == null || X.setCustomValidity(M);
    }
    function E(M) {
      z(
        M == null ? v.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : F(M) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [s, c, n],
      ([M]) => {
        const X = M ? $o(M) : null;
        v.value = X === null ? "" : Number.isFinite(X) ? r(X) : M, M ? E(X) : z();
      },
      { immediate: !0 }
    ), fe([_, y], () => E(i(v.value)));
    function ne() {
      const M = i(v.value);
      E(M), f.value || (s.value = M === null ? "" : Vi(M), M !== null && (v.value = r(M)));
    }
    function ue(M) {
      F(M) && (s.value = Vi(M), v.value = r(M), z(), u.value.close());
    }
    function q() {
      v.value = "", s.value = "", z(), u.value.close(), c.value.focus();
    }
    function L(M, X = !0) {
      p.value = Math.max(_.value, Math.min(y.value, M)), X && je(() => {
        var K;
        return (K = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : K.focus();
      });
    }
    function O() {
      m.value = si(), u.value.showModal(), L(Number.isFinite(b.value) ? b.value : m.value);
    }
    function ce(M, X, K = !1) {
      const Ce = X === 12 ? o(M + 1) : o(M, X + 1);
      L(Math.min(o(M, X) + g.value.date - 1, Ce - 1), K);
    }
    function pe(M, X = !1) {
      const { year: K, month: Ce } = l(M > 0 ? T.value : C.value - 1);
      ce(K, Ce, X);
    }
    function U(M) {
      const X = p.value, K = getComputedStyle(u.value).direction === "rtl", Ce = {
        ArrowLeft: K ? 1 : -1,
        ArrowRight: K ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -ui(X),
        End: 6 - ui(X)
      }[M.key];
      if (Ce !== void 0) L(X + Ce);
      else if (["PageUp", "PageDown"].includes(M.key)) {
        const Ae = M.key === "PageUp" ? -1 : 1;
        M.shiftKey ? ce(g.value.year + Ae, g.value.month, !0) : pe(Ae, !0);
      } else return;
      M.preventDefault();
    }
    return (M, X) => (w(), A("div", a0, [
      V("label", { for: h(d) }, te(e.label), 9, s0),
      V("div", u0, [
        wt(V("input", {
          ref_key: "input",
          ref: c,
          id: h(d),
          "onUpdate:modelValue": X[0] || (X[0] = (K) => v.value = K),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": h(d) + "hint",
          onInput: X[1] || (X[1] = (K) => z()),
          onInvalid: X[2] || (X[2] = (K) => E(i(v.value))),
          onBlur: ne,
          onKeydown: [
            vt(Ge(ne, ["prevent"]), ["enter"]),
            vt(Ge(O, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, c0), [
          [oo, v.value]
        ]),
        V("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > y.value,
          onClick: O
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
        onClick: X[9] || (X[9] = Ge((K) => u.value.close(), ["self"]))
      }, [
        V("div", null, [
          V("div", v0, [
            V("strong", null, te(e.label), 1),
            V("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: X[3] || (X[3] = (K) => u.value.close())
            }, " × ")
          ]),
          V("div", h0, [
            V("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= _.value,
              onClick: X[4] || (X[4] = (K) => pe(-1))
            }, " ‹ ", 8, m0),
            j(ml, null, {
              default: $(() => [
                V("select", {
                  "aria-label": "ماه",
                  value: g.value.month,
                  onChange: X[5] || (X[5] = (K) => ce(g.value.year, +K.target.value))
                }, [
                  (w(!0), A(de, null, Ve(a.value, (K, Ce) => (w(), A("option", {
                    key: K,
                    value: Ce + 1,
                    disabled: Ce + 1 < (g.value.year === l(_.value).year ? l(_.value).month : 1) || Ce + 1 > (g.value.year === l(y.value).year ? l(y.value).month : 12)
                  }, te(K), 9, y0))), 128))
                ], 40, g0)
              ]),
              _: 1
            }),
            j(ml, null, {
              default: $(() => [
                V("select", {
                  "aria-label": "سال",
                  value: g.value.year,
                  onChange: X[6] || (X[6] = (K) => ce(+K.target.value, g.value.month))
                }, [
                  (w(!0), A(de, null, Ve(I.value, (K) => (w(), A("option", {
                    key: K,
                    value: K
                  }, te(h(cl)(K)), 9, w0))), 128))
                ], 40, b0)
              ]),
              _: 1
            }),
            V("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: T.value > y.value,
              onClick: X[7] || (X[7] = (K) => pe(1))
            }, " › ", 8, C0)
          ]),
          V("div", {
            class: "ck-grid",
            onKeydown: U
          }, [
            (w(), A(de, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (K) => V("small", { key: K }, te(K), 1)), 64)),
            (w(!0), A(de, null, Ve(h(ui)(C.value), (K) => (w(), A("span", {
              key: "pad" + K
            }))), 128)),
            (w(!0), A(de, null, Ve(T.value - C.value, (K) => (w(), A("button", {
              type: "button",
              key: K,
              "aria-label": h(cl)(K) + " " + a.value[g.value.month - 1] + " " + h(cl)(g.value.year),
              tabindex: C.value + K - 1 === p.value ? 0 : -1,
              disabled: !F(C.value + K - 1),
              "aria-current": C.value + K - 1 === m.value ? "date" : void 0,
              "aria-pressed": C.value + K - 1 === b.value,
              onClick: (Ce) => ue(C.value + K - 1)
            }, te(h(cl)(K)), 9, _0))), 128))
          ], 32),
          V("div", x0, [
            V("button", {
              type: "button",
              disabled: !F(m.value),
              onClick: X[8] || (X[8] = (K) => ue(m.value))
            }, " امروز", 8, S0),
            e.required ? Q("", !0) : (w(), A("button", {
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
    const n = e, l = Mt(e, "modelValue"), o = t, r = D({});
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
      for (const [s, d] of Object.entries(r.value))
        d != null && (typeof d == "object" ? Object.values(d).some((u) => u != null && u !== "") : String(d).trim()) && (a[s] = d);
      o("apply", a), l.value = !1;
    }
    return (a, s) => (w(), W(ur, {
      modelValue: l.value,
      "onUpdate:modelValue": s[1] || (s[1] = (d) => l.value = d),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: $(() => [
        l.value ? (w(), A("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Ge(i, ["prevent"])
        }, [
          (w(!0), A(de, null, Ve(e.columns, (d) => (w(), A(de, {
            key: d.key
          }, [
            d.options ? (w(), A("div", k0, [
              j(_a, {
                "show-label": "",
                modelValue: r.value[d.key],
                "onUpdate:modelValue": (u) => r.value[d.key] = u,
                label: d.label,
                options: d.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : d.type === "date" || d.type === "number" ? (w(), A("fieldset", E0, [
              V("legend", null, te(d.label), 1),
              d.type === "date" ? (w(), A(de, { key: 0 }, [
                j(Ns, {
                  label: "از تاریخ",
                  modelValue: r.value[d.key].min,
                  "onUpdate:modelValue": (u) => r.value[d.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(Ns, {
                  label: "تا تاریخ",
                  min: r.value[d.key].min,
                  modelValue: r.value[d.key].max,
                  "onUpdate:modelValue": (u) => r.value[d.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (w(), A(de, { key: 1 }, [
                j(Bt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: r.value[d.key].min,
                  "onUpdate:modelValue": (u) => r.value[d.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(Bt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: r.value[d.key].min,
                  modelValue: r.value[d.key].max,
                  "onUpdate:modelValue": (u) => r.value[d.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (w(), W(Bt, {
              key: 2,
              label: d.label,
              modelValue: r.value[d.key],
              "onUpdate:modelValue": (u) => r.value[d.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          V("div", O0, [
            j(We, { type: "submit" }, {
              default: $(() => [...s[2] || (s[2] = [
                xe("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            j(We, {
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
}, P0 = ["data-view", "data-density"], $0 = { class: "dt-head" }, T0 = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, I0 = ["title", "aria-label", "aria-pressed", "onClick"], R0 = {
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
}, ew = ["onClick"], tw = { class: "dt-record-top" }, nw = ["type", "name", "aria-label", "checked", "onChange"], lw = { class: "dt-record-title" }, ow = ["aria-expanded", "onClick"], rw = {
  key: 1,
  class: "dt-description"
}, iw = ["aria-label", "aria-busy"], aw = ["aria-label"], sw = {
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
}, Tw = {
  key: 11,
  class: "dt-foot"
}, Iw = {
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
    function r(H, B) {
      var k;
      !H.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((k = window.getSelection()) != null && k.toString()) && o("open", B);
    }
    const i = Mt(e, "selected"), a = P(() => ({
      ...Hb,
      ...l.features
    })), s = D(!1), d = br(), u = D(1), c = D(l.sizes[0]), v = D(""), f = D({}), p = D([]), m = D(/* @__PURE__ */ new Set()), _ = D(!1), y = D(!1), b = At({ rows: [], total: 0 }), g = D(!1), C = D(!1), T = D(0), I = P(() => l.loading || g.value), F = P(
      () => l.error || (C.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), z = (H) => H.toLocaleString(l.locale), E = (H) => H[l.rowKey], ne = P(
      () => l.columns.filter((H) => H.filterable !== !1)
    ), ue = P((H) => {
      const B = {
        locale: l.locale,
        search: a.value.search ? v.value : "",
        sort: a.value.sort ? p.value : [],
        filters: a.value.filters ? { ...f.value } : {}
      };
      return H && H.search === B.search && H.locale === B.locale && JSON.stringify(H.sort) === JSON.stringify(B.sort) && JSON.stringify(H.filters) === JSON.stringify(B.filters) ? H : B;
    }), q = P(() => [...l.sizes].sort((H, B) => H - B)), L = P(() => a.value.pagination ? c.value : 0);
    fe(
      [ue, L],
      () => {
        u.value = 1, m.value.clear();
      },
      { flush: "sync" }
    ), fe(
      () => l.sizes,
      (H) => {
        H.includes(c.value) || (c.value = H[0]);
      }
    ), fe(
      () => a.value.selection,
      () => i.value = []
    ), fe(
      () => a.value.multiSort,
      (H) => {
        H || (p.value = p.value.slice(0, 1));
      }
    );
    const O = P(
      () => l.loadPage ? b.value.rows : Wb(l.rows, l.columns, ue.value)
    ), ce = P(
      () => l.loadPage ? b.value.total : O.value.length
    ), pe = P(
      () => L.value ? Math.max(1, Math.ceil(ce.value / L.value)) : 1
    );
    fe([u], () => m.value.clear()), fe(pe, (H) => {
      u.value > H && (u.value = H);
    });
    const U = P(
      () => l.loadPage ? O.value : Gb(O.value, u.value, L.value)
    );
    fe(U, (H) => o("visible", H), { immediate: !0 }), fe(
      [() => l.loadPage, ue, u, L, T],
      async ([H, B, k, _e], ct, Il) => {
        if (g.value = !1, C.value = !1, !H) return;
        const Dn = new AbortController();
        Il(() => Dn.abort()), g.value = !0;
        try {
          const Vn = await H(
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
          Dn.signal.aborted || (C.value = !0, o("load-error", Vn));
        } finally {
          Dn.signal.aborted || (g.value = !1);
        }
      },
      { immediate: !0 }
    );
    function M() {
      T.value++, o("retry");
    }
    const X = P(() => new Set(i.value)), K = P(
      () => U.value.filter((H) => X.value.has(E(H))).length
    );
    function Ce(H) {
      const B = new Set(i.value);
      for (const k of U.value)
        H ? B.add(E(k)) : B.delete(E(k));
      i.value = [...B];
    }
    function Ae(H, B) {
      const k = E(H);
      i.value = a.value.selection === "single" ? [k] : B ? [...i.value, k] : i.value.filter((_e) => _e !== k);
    }
    function lt(H) {
      m.value.has(H) ? m.value.delete(H) : m.value.add(H);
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
      const H = He();
      ve.value = Po(l.columns, H), c.value = l.sizes.includes(H == null ? void 0 : H.size) ? H.size : l.sizes[0];
    }), fe(
      () => l.columns,
      (H) => ve.value = Po(H, ve.value)
    );
    const Te = D(!1);
    fe(
      [ve, c, Te],
      ([H, B, k]) => {
        if (Ke.value && !k)
          try {
            localStorage.setItem(Ke.value, JSON.stringify({ ...H, size: B })), Pe.value = !0;
          } catch {
            Pe.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ot = P(
      () => ["density", "hide", "reorder", "pin"].some((H) => a.value[H])
    ), ot = P(() => new Map(l.columns.map((H) => [H.key, H]))), x = P(() => a.value.pin ? ve.value.pin : null), S = P(() => (a.value.reorder ? ve.value.order : [...ot.value.keys()]).filter((B) => !a.value.hide || !ve.value.hidden.includes(B)).map((B) => ot.value.get(B)).sort((B, k) => +(k.key === x.value) - +(B.key === x.value))), R = P(() => S.value.map((H) => H.key)), Z = P(() => a.value.csv || a.value.sort && a.value.multiSort && !n.sortTools), J = P(
      () => +!!a.value.selection + +!!a.value.details + +!!a.value.actions
    ), G = P(() => {
      const H = a.value.reorder ? ve.value.order : [...ot.value.keys()];
      return x.value ? [x.value, ...H.filter((B) => B !== x.value)] : H;
    });
    function ae(H, B) {
      const k = [...G.value];
      !k[H + B] || k[H] === x.value || k[H + B] === x.value || (k.splice(H + B, 0, ...k.splice(H, 1)), ve.value.order = k);
    }
    function re(H) {
      H.some((B) => ot.value.has(B)) && (ve.value.hidden = ve.value.order.filter((B) => !H.includes(B)), ve.value.hidden.includes(x.value) && (ve.value.pin = null));
    }
    function le() {
      ve.value = Po(l.columns), c.value = l.sizes[0];
    }
    function Y(H) {
      return a.value.resize ? ve.value.widths[H.key] : H.width || 150;
    }
    function ge(H, B) {
      ve.value.widths[H.key] = Math.max(100, Math.min(600, B));
    }
    function se(H) {
      return getComputedStyle(H).direction === "rtl";
    }
    function ye(H, B) {
      const k = H.currentTarget, _e = se(k) ? -1 : 1, ct = Y(B), Il = H.clientX;
      k.setPointerCapture(H.pointerId), Te.value = !0, k.onpointermove = (Dn) => ge(B, ct + _e * (Dn.clientX - Il)), k.onlostpointercapture = () => {
        k.onpointermove = null, Te.value = !1;
      };
    }
    function me(H) {
      return ue.value.sort.find((B) => B.key === H.key);
    }
    function N() {
      p.value = [];
    }
    function ee(H, B) {
      p.value = Jb(
        p.value,
        H.key,
        a.value.multiSort && (B.shiftKey || s.value)
      );
    }
    function oe() {
      const H = Yb(
        l.loadPage ? U.value : O.value,
        S.value.filter((k) => k.exportable !== !1)
      ), B = document.createElement("a");
      B.href = URL.createObjectURL(
        new Blob([H], { type: "text/csv;charset=utf-8" })
      ), B.download = l.title + ".csv", B.click(), setTimeout(() => URL.revokeObjectURL(B.href), 1e3);
    }
    const he = D(), Se = D(!1), Ie = D(""), qe = D(!1), ze = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ze = P(
      () => l.views.includes(Ie.value) ? Ie.value : Se.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Ne;
    Ye(() => {
      l.views.length > 1 && (Ne = new ResizeObserver(
        ([H]) => Se.value = H.contentRect.width < 580
      ), Ne.observe(he.value));
    }), $t(() => Ne == null ? void 0 : Ne.disconnect());
    const it = P(() => l.imageKey && a.value.images !== !1), Vt = D("");
    return (H, B) => (w(), A("section", {
      ref_key: "host",
      ref: he,
      class: Qe(["dt", { "dt-more": qe.value }]),
      "data-view": Ze.value,
      "data-density": a.value.density ? ve.value.density : "normal"
    }, [
      V("div", $0, [
        V("h2", null, te(e.title), 1),
        e.views.length > 1 ? (w(), A("div", T0, [
          (w(!0), A(de, null, Ve(e.views, (k) => (w(), A("button", {
            type: "button",
            key: k,
            title: ze[k][0],
            "aria-label": ze[k][0],
            "aria-pressed": Ze.value === k,
            onClick: (_e) => Ie.value = k
          }, [
            j(Le, {
              name: ze[k][1],
              size: 17
            }, null, 8, ["name"]),
            V("span", null, te(ze[k][0]), 1)
          ], 8, I0))), 128))
        ])) : Q("", !0),
        a.value.sort && a.value.multiSort && Ze.value === "table" ? ie(H.$slots, "sortTools", {
          key: 1,
          clear: N,
          orders: ue.value.sort
        }) : Q("", !0),
        ie(H.$slots, "toolbar")
      ]),
      a.value.search || a.value.filters || Ot.value || a.value.csv || a.value.multiSort && a.value.sort ? (w(), A("div", R0, [
        a.value.search ? (w(), W(e0, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: v.value,
          "onUpdate:modelValue": B[0] || (B[0] = (k) => v.value = k),
          label: "جست‌وجو در " + e.title
        }, {
          default: $(() => [
            j(Le, {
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
            y.value = !y.value, _.value = !1, qe.value = !1;
          })
        }, {
          default: $(() => [
            j(Le, {
              name: "funnel",
              size: 16
            }),
            B[19] || (B[19] = xe("فیلتر ", -1)),
            Object.keys(f.value).length ? (w(), A("span", F0, te(z(Object.keys(f.value).length)), 1)) : Q("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : Q("", !0),
        Z.value ? (w(), A("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": qe.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: B[2] || (B[2] = (k) => {
            qe.value = !qe.value, _.value = !1, y.value = !1;
          })
        }, [
          j(Le, { name: "ellipsis" })
        ], 8, q0)) : Q("", !0),
        a.value.sort && a.value.multiSort && !H.$slots.sortTools ? wt((w(), W(We, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: B[3] || (B[3] = (k) => s.value = !s.value)
        }, {
          default: $(() => [
            j(Le, {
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
          "aria-expanded": _.value,
          onClick: B[4] || (B[4] = (k) => {
            _.value = !_.value, y.value = !1;
          })
        }, {
          default: $(() => [
            j(Le, {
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
          disabled: I.value || !!F.value || !U.value.length,
          onClick: oe
        }, {
          default: $(() => [
            j(Le, {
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
      _.value ? ie(H.$slots, "displaySettings", {
        key: 2,
        pinned: x.value,
        ordered: G.value,
        shown: R.value,
        choose: re,
        prefs: ve.value,
        features: a.value,
        move: ae,
        reset: le,
        saved: Pe.value,
        close: () => _.value = !1
      }, () => [
        j(ur, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": B[9] || (B[9] = (k) => _.value = !1)
        }, {
          default: $(() => [
            V("div", M0, [
              a.value.density ? (w(), A("label", D0, [
                B[23] || (B[23] = xe("تراکم ردیف‌ها ", -1)),
                j(ml, null, {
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
              a.value.hide || a.value.reorder || a.value.pin ? (w(), A("strong", V0, "چیدمان ستون‌ها")) : Q("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (w(), W(Dp, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: $(() => [
                  (w(!0), A(de, null, Ve(G.value, (k, _e) => (w(), A("div", {
                    key: k,
                    class: "lab-position"
                  }, [
                    a.value.hide ? (w(), W(Ca, {
                      key: 0,
                      "model-value": R.value.includes(k),
                      disabled: R.value.length === 1 && R.value.includes(k),
                      "onUpdate:modelValue": (ct) => re(ct ? [...R.value, k] : R.value.filter((Il) => Il !== k))
                    }, {
                      default: $(() => [
                        xe(te(ot.value.get(k).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (w(), A("span", L0, te(ot.value.get(k).label), 1)),
                    a.value.pin ? (w(), A("button", {
                      key: 2,
                      disabled: a.value.hide && ve.value.hidden.includes(k),
                      "aria-pressed": ve.value.pin === k,
                      onClick: (ct) => ve.value.pin = ve.value.pin === k ? null : k
                    }, te(ve.value.pin === k ? "آزاد کردن" : "ثابت"), 9, B0)) : Q("", !0),
                    a.value.reorder ? (w(), A(de, { key: 3 }, [
                      V("button", {
                        disabled: !_e || G.value[_e - 1] === x.value,
                        "aria-label": "بالا بردن " + ot.value.get(k).label,
                        onClick: (ct) => ae(_e, -1)
                      }, "↑", 8, N0),
                      V("button", {
                        disabled: k === x.value || _e === G.value.length - 1,
                        "aria-label": "پایین بردن " + ot.value.get(k).label,
                        onClick: (ct) => ae(_e, 1)
                      }, "↓", 8, j0)
                    ], 64)) : Q("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : Q("", !0),
              Pe.value ? Q("", !0) : (w(), A("p", U0, "ذخیرهٔ محلی در دسترس نیست.")),
              V("div", H0, [
                j(We, {
                  variant: "ghost",
                  onClick: le
                }, {
                  default: $(() => [...B[24] || (B[24] = [
                    xe("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                j(We, {
                  onClick: B[8] || (B[8] = (k) => _.value = !1)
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
      Object.keys(ue.value.filters).length ? (w(), A("div", K0, [
        (w(!0), A(de, null, Ve(Object.keys(ue.value.filters), (k) => {
          var _e;
          return w(), A("button", {
            type: "button",
            class: "pill",
            key: k,
            onClick: (ct) => delete f.value[k]
          }, te((_e = ot.value.get(k)) == null ? void 0 : _e.label) + " × ", 9, z0);
        }), 128))
      ])) : Q("", !0),
      i.value.length && a.value.selection ? (w(), A("div", W0, [
        V("strong", null, te(z(i.value.length)) + " انتخاب", 1),
        a.value.bulk && !I.value && !F.value ? ie(H.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : Q("", !0),
        V("button", {
          type: "button",
          onClick: B[10] || (B[10] = (k) => i.value = [])
        }, "لغو انتخاب")
      ])) : Q("", !0),
      Ze.value !== "table" ? (w(), A("div", G0, [
        a.value.selection === "multiple" ? (w(), A("label", J0, [
          V("input", {
            type: "checkbox",
            disabled: I.value || !!F.value || !U.value.length,
            checked: !!U.value.length && K.value === U.value.length,
            indeterminate: K.value > 0 && K.value < U.value.length,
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
              (w(!0), A(de, null, Ve(S.value.filter((k) => k.sortable !== !1), (k) => (w(), A("option", {
                key: k.key,
                value: k.key
              }, te(k.label) + " " + te(me(k) ? me(k).desc ? "↓" : "↑" : ""), 9, X0))), 128))
            ], 544), [
              [Jl, Vt.value]
            ])
          ]),
          _: 1
        })) : Q("", !0),
        (w(!0), A(de, null, Ve(ue.value.sort, (k) => (w(), A("button", {
          key: k.key,
          type: "button",
          class: "pill",
          onClick: (_e) => ee(ot.value.get(k.key), _e)
        }, te(ot.value.get(k.key).label) + " " + te(k.desc ? "↓" : "↑"), 9, Z0))), 128)),
        ue.value.sort.length ? (w(), A("button", {
          key: 2,
          type: "button",
          onClick: B[14] || (B[14] = (k) => p.value = [])
        }, " پاک کردن ترتیب ")) : Q("", !0)
      ])) : Q("", !0),
      Ze.value !== "table" && !I.value && !F.value && U.value.length ? (w(), A("div", Q0, [
        (w(!0), A(de, null, Ve(U.value, (k) => (w(), A("article", {
          onClick: (_e) => r(_e, k),
          key: E(k),
          class: Qe({ "dt-chosen": X.value.has(E(k)) })
        }, [
          V("div", tw, [
            a.value.selection ? (w(), A("input", {
              key: 0,
              type: a.value.selection === "single" ? "radio" : "checkbox",
              name: h(d),
              "aria-label": "انتخاب " + E(k),
              checked: X.value.has(E(k)),
              onChange: (_e) => Ae(k, _e.target.checked)
            }, null, 40, nw)) : Q("", !0),
            it.value ? (w(), W(Vs, {
              key: 1,
              src: k[e.imageKey],
              alt: k[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : Q("", !0),
            V("div", lw, [
              ie(H.$slots, "heading", { row: k }, () => [
                V("bdi", null, te(k[S.value[0].key]), 1)
              ])
            ]),
            a.value.actions ? ie(H.$slots, "actions", {
              key: 2,
              row: k
            }) : Q("", !0)
          ]),
          V("dl", null, [
            (w(!0), A(de, null, Ve(S.value.slice(1), (_e) => (w(), A("div", {
              key: _e.key
            }, [
              V("dt", null, te(_e.label), 1),
              V("dd", null, [
                ie(H.$slots, "cell-" + _e.key, {
                  row: k,
                  value: k[_e.key]
                }, () => [
                  V("bdi", null, te(_e.format ? _e.format(k[_e.key]) : k[_e.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          a.value.details ? (w(), A("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": m.value.has(E(k)),
            onClick: (_e) => lt(E(k))
          }, [
            xe(te(m.value.has(E(k)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(Le, {
              name: "chevron-down",
              size: 15
            })
          ], 8, ow)) : Q("", !0),
          a.value.details && m.value.has(E(k)) ? (w(), A("div", rw, [
            ie(H.$slots, "details", { row: k })
          ])) : Q("", !0)
        ], 10, ew))), 128))
      ])) : Q("", !0),
      Ze.value === "table" ? (w(), A("div", {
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
          style: Zt({
            width: S.value.reduce((k, _e) => k + Y(_e), J.value * 48 + (a.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          V("colgroup", null, [
            a.value.selection ? (w(), A("col", sw)) : Q("", !0),
            a.value.details ? (w(), A("col", uw)) : Q("", !0),
            (w(!0), A(de, null, Ve(S.value, (k) => (w(), A("col", {
              key: k.key,
              style: Zt({ width: Y(k) + "px" })
            }, null, 4))), 128)),
            a.value.actions ? (w(), A("col", {
              key: 2,
              style: Zt({ width: e.actionWidth + "px" })
            }, null, 4)) : Q("", !0)
          ]),
          V("thead", null, [
            V("tr", null, [
              a.value.selection ? (w(), A("th", cw, [
                a.value.selection === "multiple" ? (w(), A("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: I.value || !!F.value || !U.value.length,
                  checked: !!U.value.length && K.value === U.value.length,
                  indeterminate: K.value > 0 && K.value < U.value.length,
                  onChange: B[15] || (B[15] = (k) => Ce(k.target.checked))
                }, null, 40, dw)) : (w(), A("span", fw, "انتخاب"))
              ])) : Q("", !0),
              a.value.details ? (w(), A("th", pw, [...B[28] || (B[28] = [
                V("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : Q("", !0),
              (w(!0), A(de, null, Ve(S.value, (k) => {
                var _e;
                return w(), A("th", {
                  key: k.key,
                  scope: "col",
                  class: Qe({ "dt-pin": x.value === k.key }),
                  "aria-sort": me(k) && ((_e = ue.value.sort[0]) == null ? void 0 : _e.key) === k.key ? me(k).desc ? "descending" : "ascending" : void 0
                }, [
                  a.value.sort && k.sortable !== !1 ? (w(), A("button", {
                    key: 0,
                    type: "button",
                    onClick: (ct) => ee(k, ct),
                    title: a.value.multiSort ? "با Shift چند ستون را مرتب کنید" : k.label
                  }, [
                    ie(H.$slots, "sortLabel", {
                      column: k,
                      order: me(k),
                      rank: ue.value.sort.indexOf(me(k)) + 1,
                      multi: s.value && a.value.multiSort
                    }, () => [
                      xe(te(k.label) + " ", 1),
                      V("span", null, te(me(k) ? me(k).desc ? "↓" : "↑" : "") + te(me(k) && p.value.length > 1 ? z(p.value.indexOf(me(k)) + 1) : ""), 1)
                    ])
                  ], 8, hw)) : (w(), A(de, { key: 1 }, [
                    xe(te(k.label), 1)
                  ], 64)),
                  a.value.resize && k.resizable !== !1 ? (w(), A("span", {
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
              a.value.actions ? (w(), A("th", gw, [
                V("span", null, te(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : Q("", !0)
            ])
          ]),
          !I.value && !F.value ? (w(), A("tbody", yw, [
            (w(!0), A(de, null, Ve(U.value, (k) => (w(), A(de, {
              key: E(k)
            }, [
              V("tr", {
                onClick: (_e) => r(_e, k),
                class: Qe({ "dt-chosen": X.value.has(E(k)) })
              }, [
                a.value.selection ? (w(), A("td", ww, [
                  V("input", {
                    type: a.value.selection === "single" ? "radio" : "checkbox",
                    name: h(d),
                    "aria-label": "انتخاب " + E(k),
                    checked: X.value.has(E(k)),
                    onChange: (_e) => Ae(k, _e.target.checked)
                  }, null, 40, Cw)
                ])) : Q("", !0),
                a.value.details ? (w(), A("td", _w, [
                  V("button", {
                    type: "button",
                    "aria-label": "جزئیات " + E(k),
                    "aria-expanded": m.value.has(E(k)),
                    onClick: (_e) => lt(E(k))
                  }, [
                    j(Le, {
                      name: m.value.has(E(k)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, xw)
                ])) : Q("", !0),
                (w(!0), A(de, null, Ve(S.value, (_e) => (w(), A("td", {
                  key: _e.key,
                  class: Qe({ "dt-pin": x.value === _e.key })
                }, [
                  it.value && _e.key === S.value[0].key ? (w(), W(Vs, {
                    key: 0,
                    src: k[e.imageKey],
                    alt: k[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : Q("", !0),
                  ie(H.$slots, "cell-" + _e.key, {
                    row: k,
                    value: k[_e.key]
                  }, () => [
                    V("bdi", null, te(_e.format ? _e.format(k[_e.key]) : k[_e.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                a.value.actions ? (w(), A("td", Sw, [
                  V("div", kw, [
                    ie(H.$slots, "actions", { row: k })
                  ])
                ])) : Q("", !0)
              ], 10, bw),
              a.value.details && m.value.has(E(k)) ? (w(), A("tr", Ew, [
                V("td", {
                  colspan: S.value.length + J.value
                }, [
                  ie(H.$slots, "details", { row: k })
                ], 8, Ow)
              ])) : Q("", !0)
            ], 64))), 128))
          ])) : Q("", !0),
          I.value ? ie(H.$slots, "loadingRows", {
            key: 1,
            columns: S.value,
            features: a.value,
            size: c.value
          }) : Q("", !0)
        ], 14, aw)
      ], 8, iw)) : Q("", !0),
      I.value ? ie(H.$slots, "loading", {
        key: 8,
        view: Ze.value,
        columns: S.value,
        features: a.value,
        photo: it.value,
        size: c.value
      }, () => [
        V("div", Aw, [
          j(h(Di), { skeleton: "" }),
          j(h(Di))
        ])
      ]) : F.value ? (w(), A("div", Pw, [
        ie(H.$slots, "failure", {
          error: F.value,
          retry: M
        }, () => [
          j(h(Dr), { tone: "danger" }, {
            default: $(() => [
              xe(te(F.value), 1)
            ]),
            _: 1
          }),
          j(We, {
            size: "sm",
            onClick: M
          }, {
            default: $(() => [...B[29] || (B[29] = [
              xe("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : U.value.length ? Q("", !0) : (w(), A("div", $w, [
        j(h(cd), { title: "نتیجه‌ای پیدا نشد" }, {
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
      a.value.pagination ? (w(), A("div", Tw, [
        a.value.size ? (w(), A("label", Iw, [
          B[30] || (B[30] = xe("ردیف ", -1)),
          j(ml, null, {
            default: $(() => [
              wt(V("select", {
                "onUpdate:modelValue": B[17] || (B[17] = (k) => c.value = k),
                "aria-label": "تعداد ردیف"
              }, [
                (w(!0), A(de, null, Ve(q.value, (k) => (w(), A("option", {
                  key: k,
                  value: k
                }, te(z(k)), 9, Rw))), 128))
              ], 512), [
                [Jl, c.value]
              ])
            ]),
            _: 1
          })
        ])) : Q("", !0),
        V("span", Fw, te(z(ce.value ? (u.value - 1) * c.value + 1 : 0)) + " تا " + te(z(Math.min(u.value * c.value, ce.value))) + " از " + te(z(ce.value)), 1),
        j(h(Xb), {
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
}, Xw = { class: "remove-actions" }, To = "/admin/api/modules/users/members", Zw = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (q, L) => t ? q : L, l = {
      pending: { label: n("در انتظار تأیید", "Pending"), tone: "warning" },
      active: { label: n("فعال", "Active"), tone: "success" },
      disabled: { label: n("غیرفعال", "Disabled"), tone: "danger" }
    }, o = D(!0), r = D([]), i = D(!1), a = D(0), s = D(!1), d = D(!1), u = D(""), c = D({});
    fe(s, (q) => {
      q || (i.value = !1, c.value.password = "", c.value.confirmation = "", delete c.value.portrait);
    });
    const v = D(ue), f = D([]), p = D("profile"), m = {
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
    function _(q) {
      const L = ["profile"];
      return q.id === "owner" || (q.status !== "pending" && L.push("password"), f.value.length && (q.status !== "active" && L.push(q.status === "pending" ? "approve" : "activate"), q.status !== "pending" && f.value.some((O) => O.value !== q.roleId) && L.push("role")), q.status === "active" && L.push("suspend")), L;
    }
    async function y(q, L = "details") {
      if (!(d.value || !["create", "details"].includes(L) && !_(q).includes(L))) {
        if (L === "details")
          try {
            const O = await fetch(To + "/" + encodeURIComponent(q.id));
            if (!O.ok) throw Error();
            q = await O.json();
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
          nextRole: L === "activate" && f.value.some((O) => O.value === q.roleId) ? q.roleId : null,
          password: "",
          confirmation: ""
        }, u.value = "", s.value = !0;
      }
    }
    const b = P(() => c.value.id === "owner"), g = P(
      () => ["create", "approve", "activate", "role"].includes(p.value)
    ), C = P(
      () => !b.value && (c.value.status === "active" || c.value.status === "disabled" && f.value.some((q) => q.value === c.value.roleId))
    ), T = D(!1);
    async function I(q) {
      if (T.value) throw Error();
      const L = c.value;
      u.value = "", T.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(q.type))
          throw Error();
        const O = await createImageBitmap(q);
        try {
          const ce = document.createElement("canvas");
          ce.width = ce.height = 256;
          const pe = ce.getContext("2d"), U = Math.min(O.width, O.height);
          pe.drawImage(
            O,
            (O.width - U) / 2,
            (O.height - U) / 2,
            U,
            U,
            0,
            0,
            256,
            256
          ), L.portrait = ce.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          O.close();
        }
      } catch {
        throw u.value = n("تصویر قابل خواندن نیست.", "Cannot decode image."), Error();
      } finally {
        T.value = !1;
      }
    }
    const F = P(() => c.value.portrait ?? c.value.thumbnail);
    async function z() {
      const q = c.value;
      if (!(d.value || T.value)) {
        d.value = !0, u.value = "";
        try {
          if (q.thumbnail) {
            if (!(await fetch(To + "/" + encodeURIComponent(q.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                q.id === "owner" ? { portrait: "" } : { portrait: "", roleId: q.roleId, status: q.status }
              )
            })).ok) throw Error();
            v.value = (...O) => ue(...O);
          }
          q.thumbnail = "", delete q.portrait, a.value++;
        } catch {
          u.value = n("حذف تصویر انجام نشد.", "Could not remove photo.");
        } finally {
          d.value = !1, i.value = !1;
        }
      }
    }
    async function E() {
      if (d.value || T.value || p.value === "details") return;
      const { id: q, roleId: L, status: O, nextRole: ce, password: pe, confirmation: U, portrait: M } = c.value, X = p.value === "create", K = c.value.name.trim(), Ce = c.value.firstName.trim(), Ae = c.value.lastName.trim(), lt = c.value.email.trim().toLowerCase(), Ke = c.value.phone.trim().replace(/[۰-۹٠-٩]/g, (ve) => String(ve.charCodeAt(0) % 16)), Pe = (ve, Te) => {
        u.value = n(ve, Te);
      };
      if (X || p.value === "profile") {
        const ve = X ? [Ce, Ae] : [K];
        if (ve.some((Te) => !/[\p{L}]/u.test(Te) || /[\p{Cc}]/u.test(Te)) || X && new TextEncoder().encode(ve.join(" ")).length > 150)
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
        if (pe !== U)
          return Pe("رمز و تکرار آن یکسان نیستند.", "Passwords must match.");
      }
      if (g.value && !ce) return;
      const He = p.value === "profile", Ee = X ? { firstName: Ce, lastName: Ae, email: lt, phone: Ke, password: pe, confirmation: U, nextRole: ce } : {
        ...b.value ? {} : { roleId: L, status: O },
        ...He ? {
          name: K,
          phone: Ke,
          portrait: M,
          ...C.value && c.value.enabled !== (O === "active") ? { nextStatus: c.value.enabled ? "active" : "disabled" } : {}
        } : g.value ? { nextRole: ce } : p.value === "password" ? { password: pe, confirmation: U } : {}
      };
      d.value = !0, u.value = "";
      try {
        const ve = await fetch(
          X ? To : To + "/" + encodeURIComponent(q) + (He ? "" : "/" + p.value),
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
        v.value = (...Te) => ue(...Te), s.value = !1;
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
      { key: "role", label: n("نقش", "Role"), options: r.value, width: 100 },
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
    async function ue({ page: q, size: L, search: O, sort: ce, filters: pe }, U) {
      const M = new URLSearchParams({ page: q, size: L, search: O });
      for (const { key: Ce, desc: Ae } of ce)
        M.append("sort", (Ae ? "-" : "") + Ce);
      for (const Ce of ["status", "role"])
        for (const Ae of pe[Ce] ?? []) M.append(Ce, Ae);
      const X = await fetch("/admin/api/modules/users/members?" + M, {
        signal: U
      });
      if (!X.ok) throw Error(String(X.status));
      const K = await X.json();
      return U.aborted || (r.value = K.roles, f.value = K.assignable || []), K;
    }
    return (q, L) => (w(), A(de, null, [
      j(qw, {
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
        onOpen: L[1] || (L[1] = (O) => y(O))
      }, {
        toolbar: $(() => [
          j(We, {
            variant: "soft",
            tone: h(jn).create.tone,
            onClick: L[0] || (L[0] = (O) => y({}, "create"))
          }, {
            default: $(() => [
              xe(te(m.create[0]), 1),
              j(Le, { name: "plus" })
            ]),
            _: 1
          }, 8, ["tone"])
        ]),
        actions: $(({ row: O }) => [
          (w(!0), A(de, null, Ve(_(O), (ce) => (w(), W(We, {
            key: ce,
            size: "sm",
            variant: "soft",
            tone: m[ce][2],
            "icon-label": O.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : m[ce][0],
            title: m[ce][0],
            onClick: Ge((pe) => y(O, ce), ["stop"])
          }, {
            icon: $(() => [
              j(Le, {
                name: m[ce][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": $(({ row: O }) => [
          V("span", Mw, [
            O.thumbnail ? (w(), A("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + O.thumbnail
            }, null, 8, Dw)) : (w(), A("span", Vw, te(Array.from(O.name || O.email)[0]), 1)),
            j(We, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": m.details[0] + " " + O.email,
              onClick: Ge((ce) => y(O, "details"), ["stop"])
            }, {
              default: $(() => [
                V("bdi", null, te(O.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": $(({ value: O }) => [
          V("bdi", Lw, te(O), 1)
        ]),
        "cell-phone": $(({ value: O }) => [
          V("bdi", Bw, te(O || "—"), 1)
        ]),
        "cell-role": $(({ row: O }) => [
          O.id === "owner" ? (w(), W(h(Yl), {
            key: 0,
            tone: "info"
          }, {
            default: $(() => [
              xe(te(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (w(), A("bdi", Nw, te(O.role || "—"), 1))
        ]),
        "cell-status": $(({ value: O }) => [
          j(h(Yl), {
            tone: l[O].tone
          }, {
            default: $(() => [
              xe(te(l[O].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["title", "locale", "columns", "load-page"]),
      j(ur, {
        modelValue: s.value,
        "onUpdate:modelValue": L[18] || (L[18] = (O) => s.value = O),
        title: ["profile", "details"].includes(p.value) ? n("نمایه کاربر", "User profile") : m[p.value][0],
        drawer: ""
      }, {
        default: $(() => [
          V("form", {
            class: "owner-profile",
            onSubmit: Ge(E, ["prevent"])
          }, [
            p.value === "create" && !f.value.length && o.value ? (w(), W(h(Dr), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: L[2] || (L[2] = (O) => o.value = !1)
            }, {
              default: $(() => [
                j(Le, {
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
            p.value === "profile" || p.value === "details" ? (w(), A(de, { key: 1 }, [
              V("div", jw, [
                F.value ? (w(), A("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + F.value,
                  alt: ""
                }, null, 8, Uw)) : (w(), A("span", Hw, te((c.value.name || c.value.email || "—")[0]), 1)),
                V("div", Kw, [
                  V("strong", null, [
                    V("bdi", null, te(c.value.name || "—"), 1)
                  ]),
                  V("small", null, te(c.value.role || "—"), 1)
                ]),
                p.value === "profile" ? (w(), W(Ca, {
                  key: 2,
                  kind: "switch",
                  modelValue: c.value.enabled,
                  "onUpdate:modelValue": L[3] || (L[3] = (O) => c.value.enabled = O),
                  disabled: d.value || !C.value,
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
              p.value === "details" ? (w(), A(de, { key: 0 }, [
                V("bdi", zw, te(c.value.email || "—"), 1),
                V("bdi", Ww, te(c.value.phone || "—"), 1)
              ], 64)) : Q("", !0)
            ], 64)) : p.value === "create" ? (w(), A(de, { key: 2 }, [
              j(Bt, {
                modelValue: c.value.firstName,
                "onUpdate:modelValue": L[4] || (L[4] = (O) => c.value.firstName = O),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              j(Bt, {
                modelValue: c.value.lastName,
                "onUpdate:modelValue": L[5] || (L[5] = (O) => c.value.lastName = O),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              j(Bt, {
                modelValue: c.value.email,
                "onUpdate:modelValue": L[6] || (L[6] = (O) => c.value.email = O),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              j(Bt, {
                modelValue: c.value.phone,
                "onUpdate:modelValue": L[7] || (L[7] = (O) => c.value.phone = O),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (w(), A(de, { key: 3 }, [
              V("bdi", null, te(c.value.name || c.value.email), 1),
              V("small", null, te(p.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            g.value ? (w(), W(_a, {
              key: 4,
              modelValue: c.value.nextRole,
              "onUpdate:modelValue": L[8] || (L[8] = (O) => c.value.nextRole = O),
              options: f.value.filter(
                (O) => p.value !== "role" || O.value !== c.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : Q("", !0),
            p.value === "password" || p.value === "create" ? (w(), A(de, { key: 5 }, [
              j(Ds, {
                modelValue: c.value.password,
                "onUpdate:modelValue": L[9] || (L[9] = (O) => c.value.password = O),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              j(Ds, {
                modelValue: c.value.confirmation,
                "onUpdate:modelValue": L[10] || (L[10] = (O) => c.value.confirmation = O),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : Q("", !0),
            p.value === "profile" ? (w(), A(de, { key: 6 }, [
              j(Bt, {
                modelValue: c.value.name,
                "onUpdate:modelValue": L[11] || (L[11] = (O) => c.value.name = O),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              j(Bt, {
                modelValue: c.value.phone,
                "onUpdate:modelValue": L[12] || (L[12] = (O) => c.value.phone = O),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              j(Bt, {
                modelValue: c.value.email,
                "onUpdate:modelValue": L[13] || (L[13] = (O) => c.value.email = O),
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
                F.value ? (w(), W(We, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: h(jn).delete.tone,
                  disabled: d.value || T.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: L[14] || (L[14] = (O) => i.value = !0)
                }, {
                  icon: $(() => [
                    j(Le, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : Q("", !0)
              ])
            ], 64)) : Q("", !0),
            u.value ? (w(), A("p", Jw, te(u.value), 1)) : Q("", !0),
            p.value !== "details" ? (w(), A("div", Yw, [
              j(We, {
                type: "submit",
                disabled: T.value || g.value && !c.value.nextRole,
                tone: p.value === "profile" ? "success" : m[p.value][2],
                variant: p.value === "profile" ? "ghost" : "solid",
                busy: d.value
              }, {
                default: $(() => [
                  xe(te(p.value === "profile" ? n("ذخیره", "Save") : m[p.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              j(We, {
                variant: "ghost",
                tone: p.value === "profile" ? "neutral" : "primary",
                disabled: d.value,
                onClick: L[15] || (L[15] = (O) => s.value = !1)
              }, {
                default: $(() => [
                  xe(te(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : Q("", !0)
          ], 32),
          j(ur, {
            modelValue: i.value,
            "onUpdate:modelValue": L[17] || (L[17] = (O) => i.value = O),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: $(() => [
              V("div", Xw, [
                j(We, {
                  variant: "ghost",
                  onClick: L[16] || (L[16] = (O) => i.value = !1)
                }, {
                  default: $(() => [
                    xe(te(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                j(We, {
                  tone: h(jn).delete.tone,
                  busy: d.value,
                  onClick: z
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
}, Qw = /* @__PURE__ */ vd(Zw, [["__scopeId", "data-v-3a865123"]]), e1 = { class: "between" }, t1 = { class: "row" }, n1 = ["href"], l1 = { class: "row" }, o1 = ["aria-label", "aria-pressed"], r1 = { class: "between catalog-top" }, i1 = { key: 0 }, a1 = ["aria-label", "aria-expanded"], s1 = {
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
    return (l, o) => (w(), A(de, null, [
      V("header", null, [
        V("div", e1, [
          V("div", t1, [
            V("a", {
              class: "brand",
              href: e.home
            }, te(e.brand), 9, n1),
            o[2] || (o[2] = V("span", { class: "divider" }, null, -1)),
            V("strong", null, te(e.title), 1),
            ie(l.$slots, "version")
          ]),
          V("div", l1, [
            ie(l.$slots, "actions"),
            V("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: o[0] || (o[0] = (r) => t.value = !t.value)
            }, [
              j(Le, {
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
          V("div", r1, [
            n.value ? Q("", !0) : (w(), A("b", i1, te(e.menu), 1)),
            V("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: o[1] || (o[1] = (r) => {
                n.value = !n.value, l.$emit("toggle");
              })
            }, [
              j(Le, {
                name: "panel-right",
                size: 18
              })
            ], 8, a1)
          ]),
          ie(l.$slots, "navigation")
        ]),
        V("main", null, [
          ie(l.$slots, "default")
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
    const t = document.documentElement.lang === "fa", n = (C, T) => t ? C : T, l = n("مستندات توسعه", "Developer documentation"), o = n("پیشخوان", "Dashboard"), r = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": Qw
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: C }) => ({
        ...C,
        component: r["./modules/" + C.module + "/pages/" + C.page + ".vue"]
      })
    ).filter((C) => C.component), a = [...new Set(i.map((C) => C.group))], s = D(location.hash.slice(1)), d = () => {
      s.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", d), $t(() => window.removeEventListener("hashchange", d));
    const u = P(() => s.value.endsWith("/scalar")), c = P(
      () => i.find((C) => C.page === s.value.replace(/\/scalar$/, ""))
    ), v = P(() => {
      var T;
      const C = (T = c.value) == null ? void 0 : T.moduleTitle;
      return C ? n("ماژول " + C, C + " module") : o;
    }), f = P(() => {
      var C;
      return ((C = c.value) == null ? void 0 : C.title) ?? o;
    }), p = D(localStorage.getItem("admin-theme") === "dark"), m = D(!1), _ = D(!1), y = D(!1);
    Qt(() => {
      document.body.classList.toggle("dark", p.value), localStorage.setItem("admin-theme", p.value ? "dark" : "light");
    });
    async function b() {
      _.value = !0, y.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      y.value = !0, _.value = !1;
    }
    function g() {
      location.hash = c.value.page + (u.value ? "" : "/scalar");
    }
    return (C, T) => (w(), W(s1, {
      dark: p.value,
      "onUpdate:dark": T[0] || (T[0] = (I) => p.value = I),
      rail: m.value,
      "onUpdate:rail": T[1] || (T[1] = (I) => m.value = I),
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
        y.value ? (w(), A("span", u1, te(n("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Q("", !0),
        V("button", {
          type: "button",
          class: "guide sign-out",
          disabled: _.value,
          onClick: b
        }, [
          j(Le, { name: "log-out" }),
          xe(te(n("خروج", "Sign out")), 1)
        ], 8, c1)
      ]),
      navigation: $(() => [
        V("nav", {
          class: Qe(m.value ? "mini-nav" : "catalog-nav")
        }, [
          V("a", {
            href: "/admin",
            "aria-current": c.value ? void 0 : "page",
            "aria-label": h(o),
            title: h(o)
          }, [
            j(Le, {
              name: "layout-dashboard",
              size: 17
            }),
            m.value ? Q("", !0) : (w(), A("span", f1, te(h(o)), 1))
          ], 8, d1),
          (w(), A(de, null, Ve(a, (I) => (w(), A(de, { key: I }, [
            m.value ? Q("", !0) : (w(), A("h3", p1, te(I), 1)),
            (w(!0), A(de, null, Ve(h(i).filter((F) => F.group === I), (F) => (w(), A("a", {
              key: F.page,
              href: "#" + F.page,
              "aria-current": c.value === F ? "page" : void 0,
              title: F.title,
              "aria-label": F.title
            }, [
              j(Le, {
                name: F.icon,
                size: 17
              }, null, 8, ["name"]),
              m.value ? Q("", !0) : (w(), A("span", h1, te(F.title), 1))
            ], 8, v1))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: $(() => [
        V("div", m1, [
          V("h1", null, te(v.value), 1)
        ]),
        V("div", g1, [
          j(h(dd), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ...c.value && u.value ? [{ text: f.value, href: "#" + c.value.page }, { text: h(l) }] : [{ text: f.value }]
            ]
          }, null, 8, ["label", "items"]),
          c.value ? (w(), W(We, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: g
          }, {
            default: $(() => [
              xe(te(u.value ? n("بازگشت", "Back") : h(l)), 1),
              j(Le, {
                name: u.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : Q("", !0)
        ]),
        c.value ? (w(), A(de, { key: 0 }, [
          u.value ? (w(), A("iframe", {
            key: 0,
            title: h(l),
            src: "/admin/docs/" + encodeURIComponent(c.value.module) + "?panel=1&mode=" + (p.value ? "dark" : "light")
          }, null, 8, y1)) : (w(), W(_r(c.value.component), {
            key: c.value.page
          }))
        ], 64)) : Q("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, w1 = /* @__PURE__ */ vd(b1, [["__scopeId", "data-v-c3f37f37"]]);
Zp(w1).mount("#lab");
