var Bc = Object.defineProperty;
var ia = (e) => {
  throw TypeError(e);
};
var Nc = (e, t, n) => t in e ? Bc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var $t = (e, t, n) => Nc(e, typeof t != "symbol" ? t + "" : t, n), jc = (e, t, n) => t.has(e) || ia("Cannot " + n);
var Cl = (e, t, n) => (jc(e, t, "read from private field"), n ? n.call(e) : t.get(e)), ra = (e, t, n) => t.has(e) ? ia("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function wr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Fe = {}, nl = [], zt = () => {
}, ys = () => !1, Go = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), _r = (e) => e.startsWith("onUpdate:"), st = Object.assign, Cr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Uc = Object.prototype.hasOwnProperty, Me = (e, t) => Uc.call(e, t), ye = Array.isArray, ll = (e) => Zl(e) === "[object Map]", vl = (e) => Zl(e) === "[object Set]", aa = (e) => Zl(e) === "[object Date]", ke = (e) => typeof e == "function", Ge = (e) => typeof e == "string", Nt = (e) => typeof e == "symbol", Le = (e) => e !== null && typeof e == "object", bs = (e) => (Le(e) || ke(e)) && ke(e.then) && ke(e.catch), ws = Object.prototype.toString, Zl = (e) => ws.call(e), Hc = (e) => Zl(e).slice(8, -1), _s = (e) => Zl(e) === "[object Object]", xr = (e) => Ge(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Il = /* @__PURE__ */ wr(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Yo = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Kc = /-\w/g, xt = Yo(
  (e) => e.replace(Kc, (t) => t.slice(1).toUpperCase())
), zc = /\B([A-Z])/g, dn = Yo(
  (e) => e.replace(zc, "-$1").toLowerCase()
), Jo = Yo((e) => e.charAt(0).toUpperCase() + e.slice(1)), Tl = Yo(
  (e) => e ? `on${Jo(e)}` : ""
), yt = (e, t) => !Object.is(e, t), yo = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Cs = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, Ao = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let sa;
const Xo = () => sa || (sa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Wt(e) {
  if (ye(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], o = Ge(l) ? Jc(l) : Wt(l);
      if (o)
        for (const i in o)
          t[i] = o[i];
    }
    return t;
  } else if (Ge(e) || Le(e))
    return e;
}
const Wc = /;(?![^(]*\))/g, Gc = /:([^]+)/, Yc = /\/\*[^]*?\*\//g;
function Jc(e) {
  const t = {};
  return e.replace(Yc, "").split(Wc).forEach((n) => {
    if (n) {
      const l = n.split(Gc);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function nt(e) {
  let t = "";
  if (Ge(e))
    t = e;
  else if (ye(e))
    for (let n = 0; n < e.length; n++) {
      const l = nt(e[n]);
      l && (t += l + " ");
    }
  else if (Le(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Hn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Ge(t) && (e.class = nt(t)), n && (e.style = Wt(n)), e;
}
const Xc = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Zc = /* @__PURE__ */ wr(Xc);
function xs(e) {
  return !!e || e === "";
}
function Qc(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Vn(e[l], t[l]);
  return n;
}
function Vn(e, t) {
  if (e === t) return !0;
  let n = aa(e), l = aa(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = Nt(e), l = Nt(t), n || l)
    return e === t;
  if (n = ye(e), l = ye(t), n || l)
    return n && l ? Qc(e, t) : !1;
  if (n = Le(e), l = Le(t), n || l) {
    if (!n || !l)
      return !1;
    const o = Object.keys(e).length, i = Object.keys(t).length;
    if (o !== i)
      return !1;
    for (const r in e) {
      const a = e.hasOwnProperty(r), s = t.hasOwnProperty(r);
      if (a && !s || !a && s || !Vn(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Sr(e, t) {
  return e.findIndex((n) => Vn(n, t));
}
const Ss = (e) => !!(e && e.__v_isRef === !0), Q = (e) => Ge(e) ? e : e == null ? "" : ye(e) || Le(e) && (e.toString === ws || !ke(e.toString)) ? Ss(e) ? Q(e.value) : JSON.stringify(e, ks, 2) : String(e), ks = (e, t) => Ss(t) ? ks(e, t.value) : ll(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, o], i) => (n[xi(l, i) + " =>"] = o, n),
    {}
  )
} : vl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => xi(n))
} : Nt(t) ? xi(t) : Le(t) && !ye(t) && !_s(t) ? String(t) : t, xi = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Nt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let dt;
class Os {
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
function Es(e) {
  return new Os(e);
}
function hl() {
  return dt;
}
function Ql(e, t = !1) {
  dt && dt.cleanups.push(e);
}
let He;
const Si = /* @__PURE__ */ new WeakSet();
class As {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, dt && dt.active && dt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Si.has(this) && (Si.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || $s(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ua(this), Is(this);
    const t = He, n = Bt;
    He = this, Bt = !0;
    try {
      return this.fn();
    } finally {
      Ts(this), He = t, Bt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Er(t);
      this.deps = this.depsTail = void 0, ua(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Si.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Wi(this) && this.run();
  }
  get dirty() {
    return Wi(this);
  }
}
let Ps = 0, Rl, ql;
function $s(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ql, ql = e;
    return;
  }
  e.next = Rl, Rl = e;
}
function kr() {
  Ps++;
}
function Or() {
  if (--Ps > 0)
    return;
  if (ql) {
    let t = ql;
    for (ql = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Rl; ) {
    let t = Rl;
    for (Rl = void 0; t; ) {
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
function Is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ts(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const o = l.prevDep;
    l.version === -1 ? (l === n && (n = o), Er(l), ed(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = o;
  }
  e.deps = t, e.depsTail = n;
}
function Wi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Rs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Rs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Nl) || (e.globalVersion = Nl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Wi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = He, l = Bt;
  He = e, Bt = !0;
  try {
    Is(e);
    const o = e.fn(e._value);
    (t.version === 0 || yt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    He = n, Bt = l, Ts(e), e.flags &= -3;
  }
}
function Er(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: o } = e;
  if (l && (l.nextSub = o, e.prevSub = void 0), o && (o.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Er(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ed(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Bt = !0;
const qs = [];
function rn() {
  qs.push(Bt), Bt = !1;
}
function an() {
  const e = qs.pop();
  Bt = e === void 0 ? !0 : e;
}
function ua(e) {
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
let Nl = 0;
class td {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Zo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!He || !Bt || He === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== He)
      n = this.activeLink = new td(He, this), He.deps ? (n.prevDep = He.depsTail, He.depsTail.nextDep = n, He.depsTail = n) : He.deps = He.depsTail = n, Fs(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = He.depsTail, n.nextDep = void 0, He.depsTail.nextDep = n, He.depsTail = n, He.deps === n && (He.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, Nl++, this.notify(t);
  }
  notify(t) {
    kr();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Or();
    }
  }
}
function Fs(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        Fs(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Po = /* @__PURE__ */ new WeakMap(), Mn = Symbol(
  ""
), Gi = Symbol(
  ""
), jl = Symbol(
  ""
);
function ft(e, t, n) {
  if (Bt && He) {
    let l = Po.get(e);
    l || Po.set(e, l = /* @__PURE__ */ new Map());
    let o = l.get(n);
    o || (l.set(n, o = new Zo()), o.map = l, o.key = n), o.track();
  }
}
function tn(e, t, n, l, o, i) {
  const r = Po.get(e);
  if (!r) {
    Nl++;
    return;
  }
  const a = (s) => {
    s && s.trigger();
  };
  if (kr(), t === "clear")
    r.forEach(a);
  else {
    const s = ye(e), c = s && xr(n);
    if (s && n === "length") {
      const u = Number(l);
      r.forEach((d, p) => {
        (p === "length" || p === jl || !Nt(p) && p >= u) && a(d);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && a(r.get(n)), c && a(r.get(jl)), t) {
        case "add":
          s ? c && a(r.get("length")) : (a(r.get(Mn)), ll(e) && a(r.get(Gi)));
          break;
        case "delete":
          s || (a(r.get(Mn)), ll(e) && a(r.get(Gi)));
          break;
        case "set":
          ll(e) && a(r.get(Mn));
          break;
      }
  }
  Or();
}
function nd(e, t) {
  const n = Po.get(e);
  return n && n.get(t);
}
function Yn(e) {
  const t = Ie(e);
  return t === e ? t : (ft(t, "iterate", jl), Tt(e) ? t : t.map(rt));
}
function Qo(e) {
  return ft(e = Ie(e), "iterate", jl), e;
}
const ld = {
  __proto__: null,
  [Symbol.iterator]() {
    return ki(this, Symbol.iterator, rt);
  },
  concat(...e) {
    return Yn(this).concat(
      ...e.map((t) => ye(t) ? Yn(t) : t)
    );
  },
  entries() {
    return ki(this, "entries", (e) => (e[1] = rt(e[1]), e));
  },
  every(e, t) {
    return Qt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Qt(this, "filter", e, t, (n) => n.map(rt), arguments);
  },
  find(e, t) {
    return Qt(this, "find", e, t, rt, arguments);
  },
  findIndex(e, t) {
    return Qt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Qt(this, "findLast", e, t, rt, arguments);
  },
  findLastIndex(e, t) {
    return Qt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Qt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Oi(this, "includes", e);
  },
  indexOf(...e) {
    return Oi(this, "indexOf", e);
  },
  join(e) {
    return Yn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Oi(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Qt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return xl(this, "pop");
  },
  push(...e) {
    return xl(this, "push", e);
  },
  reduce(e, ...t) {
    return ca(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ca(this, "reduceRight", e, t);
  },
  shift() {
    return xl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Qt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return xl(this, "splice", e);
  },
  toReversed() {
    return Yn(this).toReversed();
  },
  toSorted(e) {
    return Yn(this).toSorted(e);
  },
  toSpliced(...e) {
    return Yn(this).toSpliced(...e);
  },
  unshift(...e) {
    return xl(this, "unshift", e);
  },
  values() {
    return ki(this, "values", rt);
  }
};
function ki(e, t, n) {
  const l = Qo(e), o = l[t]();
  return l !== e && !Tt(e) && (o._next = o.next, o.next = () => {
    const i = o._next();
    return i.done || (i.value = n(i.value)), i;
  }), o;
}
const od = Array.prototype;
function Qt(e, t, n, l, o, i) {
  const r = Qo(e), a = r !== e && !Tt(e), s = r[t];
  if (s !== od[t]) {
    const d = s.apply(e, i);
    return a ? rt(d) : d;
  }
  let c = n;
  r !== e && (a ? c = function(d, p) {
    return n.call(this, rt(d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const u = s.call(r, c, l);
  return a && o ? o(u) : u;
}
function ca(e, t, n, l) {
  const o = Qo(e);
  let i = n;
  return o !== e && (Tt(e) ? n.length > 3 && (i = function(r, a, s) {
    return n.call(this, r, a, s, e);
  }) : i = function(r, a, s) {
    return n.call(this, r, rt(a), s, e);
  }), o[t](i, ...l);
}
function Oi(e, t, n) {
  const l = Ie(e);
  ft(l, "iterate", jl);
  const o = l[t](...n);
  return (o === -1 || o === !1) && Ar(n[0]) ? (n[0] = Ie(n[0]), l[t](...n)) : o;
}
function xl(e, t, n = []) {
  rn(), kr();
  const l = Ie(e)[t].apply(e, n);
  return Or(), an(), l;
}
const id = /* @__PURE__ */ wr("__proto__,__v_isRef,__isVue"), Ms = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Nt)
);
function rd(e) {
  Nt(e) || (e = String(e));
  const t = Ie(this);
  return ft(t, "has", e), t.hasOwnProperty(e);
}
class Ds {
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
      return l === (o ? i ? Us : js : i ? Ns : Bs).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const r = ye(t);
    if (!o) {
      let s;
      if (r && (s = ld[n]))
        return s;
      if (n === "hasOwnProperty")
        return rd;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      tt(t) ? t : l
    );
    if ((Nt(n) ? Ms.has(n) : id(n)) || (o || ft(t, "get", n), i))
      return a;
    if (tt(a)) {
      const s = r && xr(n) ? a : a.value;
      return o && Le(s) ? Ji(s) : s;
    }
    return Le(a) ? o ? Ji(a) : ml(a) : a;
  }
}
class Vs extends Ds {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, o) {
    let i = t[n];
    if (!this._isShallow) {
      const s = Sn(i);
      if (!Tt(l) && !Sn(l) && (i = Ie(i), l = Ie(l)), !ye(t) && tt(i) && !tt(l))
        return s || (i.value = l), !0;
    }
    const r = ye(t) && xr(n) ? Number(n) < t.length : Me(t, n), a = Reflect.set(
      t,
      n,
      l,
      tt(t) ? t : o
    );
    return t === Ie(o) && (r ? yt(l, i) && tn(t, "set", n, l) : tn(t, "add", n, l)), a;
  }
  deleteProperty(t, n) {
    const l = Me(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && l && tn(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!Nt(n) || !Ms.has(n)) && ft(t, "has", n), l;
  }
  ownKeys(t) {
    return ft(
      t,
      "iterate",
      ye(t) ? "length" : Mn
    ), Reflect.ownKeys(t);
  }
}
class Ls extends Ds {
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
const ad = /* @__PURE__ */ new Vs(), sd = /* @__PURE__ */ new Ls(), ud = /* @__PURE__ */ new Vs(!0), cd = /* @__PURE__ */ new Ls(!0), Yi = (e) => e, oo = (e) => Reflect.getPrototypeOf(e);
function dd(e, t, n) {
  return function(...l) {
    const o = this.__v_raw, i = Ie(o), r = ll(i), a = e === "entries" || e === Symbol.iterator && r, s = e === "keys" && r, c = o[e](...l), u = n ? Yi : t ? $o : rt;
    return !t && ft(
      i,
      "iterate",
      s ? Gi : Mn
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
function io(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function fd(e, t) {
  const n = {
    get(o) {
      const i = this.__v_raw, r = Ie(i), a = Ie(o);
      e || (yt(o, a) && ft(r, "get", o), ft(r, "get", a));
      const { has: s } = oo(r), c = t ? Yi : e ? $o : rt;
      if (s.call(r, o))
        return c(i.get(o));
      if (s.call(r, a))
        return c(i.get(a));
      i !== r && i.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && ft(Ie(o), "iterate", Mn), o.size;
    },
    has(o) {
      const i = this.__v_raw, r = Ie(i), a = Ie(o);
      return e || (yt(o, a) && ft(r, "has", o), ft(r, "has", a)), o === a ? i.has(o) : i.has(o) || i.has(a);
    },
    forEach(o, i) {
      const r = this, a = r.__v_raw, s = Ie(a), c = t ? Yi : e ? $o : rt;
      return !e && ft(s, "iterate", Mn), a.forEach((u, d) => o.call(i, c(u), c(d), r));
    }
  };
  return st(
    n,
    e ? {
      add: io("add"),
      set: io("set"),
      delete: io("delete"),
      clear: io("clear")
    } : {
      add(o) {
        !t && !Tt(o) && !Sn(o) && (o = Ie(o));
        const i = Ie(this);
        return oo(i).has.call(i, o) || (i.add(o), tn(i, "add", o, o)), this;
      },
      set(o, i) {
        !t && !Tt(i) && !Sn(i) && (i = Ie(i));
        const r = Ie(this), { has: a, get: s } = oo(r);
        let c = a.call(r, o);
        c || (o = Ie(o), c = a.call(r, o));
        const u = s.call(r, o);
        return r.set(o, i), c ? yt(i, u) && tn(r, "set", o, i) : tn(r, "add", o, i), this;
      },
      delete(o) {
        const i = Ie(this), { has: r, get: a } = oo(i);
        let s = r.call(i, o);
        s || (o = Ie(o), s = r.call(i, o)), a && a.call(i, o);
        const c = i.delete(o);
        return s && tn(i, "delete", o, void 0), c;
      },
      clear() {
        const o = Ie(this), i = o.size !== 0, r = o.clear();
        return i && tn(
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
    n[o] = dd(o, e, t);
  }), n;
}
function ei(e, t) {
  const n = fd(e, t);
  return (l, o, i) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? l : Reflect.get(
    Me(n, o) && o in l ? n : l,
    o,
    i
  );
}
const pd = {
  get: /* @__PURE__ */ ei(!1, !1)
}, vd = {
  get: /* @__PURE__ */ ei(!1, !0)
}, hd = {
  get: /* @__PURE__ */ ei(!0, !1)
}, md = {
  get: /* @__PURE__ */ ei(!0, !0)
}, Bs = /* @__PURE__ */ new WeakMap(), Ns = /* @__PURE__ */ new WeakMap(), js = /* @__PURE__ */ new WeakMap(), Us = /* @__PURE__ */ new WeakMap();
function gd(e) {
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
function yd(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : gd(Hc(e));
}
function ml(e) {
  return Sn(e) ? e : ti(
    e,
    !1,
    ad,
    pd,
    Bs
  );
}
function bd(e) {
  return ti(
    e,
    !1,
    ud,
    vd,
    Ns
  );
}
function Ji(e) {
  return ti(
    e,
    !0,
    sd,
    hd,
    js
  );
}
function Jn(e) {
  return ti(
    e,
    !0,
    cd,
    md,
    Us
  );
}
function ti(e, t, n, l, o) {
  if (!Le(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = yd(e);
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
function yn(e) {
  return Sn(e) ? yn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Sn(e) {
  return !!(e && e.__v_isReadonly);
}
function Tt(e) {
  return !!(e && e.__v_isShallow);
}
function Ar(e) {
  return e ? !!e.__v_raw : !1;
}
function Ie(e) {
  const t = e && e.__v_raw;
  return t ? Ie(t) : e;
}
function Xi(e) {
  return !Me(e, "__v_skip") && Object.isExtensible(e) && Cs(e, "__v_skip", !0), e;
}
const rt = (e) => Le(e) ? ml(e) : e, $o = (e) => Le(e) ? Ji(e) : e;
function tt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function q(e) {
  return Hs(e, !1);
}
function Et(e) {
  return Hs(e, !0);
}
function Hs(e, t) {
  return tt(e) ? e : new wd(e, t);
}
class wd {
  constructor(t, n) {
    this.dep = new Zo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ie(t), this._value = n ? t : rt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || Tt(t) || Sn(t);
    t = l ? t : Ie(t), yt(t, n) && (this._rawValue = t, this._value = l ? t : rt(t), this.dep.trigger());
  }
}
function _d(e) {
  e.dep && e.dep.trigger();
}
function h(e) {
  return tt(e) ? e.value : e;
}
function Je(e) {
  return ke(e) ? e() : h(e);
}
const Cd = {
  get: (e, t, n) => t === "__v_raw" ? e : h(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const o = e[t];
    return tt(o) && !tt(n) ? (o.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function Ks(e) {
  return yn(e) ? e : new Proxy(e, Cd);
}
class xd {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Zo(), { get: l, set: o } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = o;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function zs(e) {
  return new xd(e);
}
function En(e) {
  const t = ye(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Ws(e, n);
  return t;
}
class Sd {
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
    return nd(Ie(this._object), this._key);
  }
}
class kd {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Od(e, t, n) {
  return tt(e) ? e : ke(e) ? new kd(e) : Le(e) && arguments.length > 1 ? Ws(e, t, n) : q(e);
}
function Ws(e, t, n) {
  const l = e[t];
  return tt(l) ? l : new Sd(e, t, n);
}
class Ed {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Zo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Nl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    He !== this)
      return $s(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Rs(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ad(e, t, n = !1) {
  let l, o;
  return ke(e) ? l = e : (l = e.get, o = e.set), new Ed(l, o, n);
}
const ro = {}, Io = /* @__PURE__ */ new WeakMap();
let qn;
function Pd(e, t = !1, n = qn) {
  if (n) {
    let l = Io.get(n);
    l || Io.set(n, l = []), l.push(e);
  }
}
function $d(e, t, n = Fe) {
  const { immediate: l, deep: o, once: i, scheduler: r, augmentJob: a, call: s } = n, c = (C) => o ? C : Tt(C) || o === !1 || o === 0 ? nn(C, 1) : nn(C);
  let u, d, p, f, v = !1, g = !1;
  if (tt(e) ? (d = () => e.value, v = Tt(e)) : yn(e) ? (d = () => c(e), v = !0) : ye(e) ? (g = !0, v = e.some((C) => yn(C) || Tt(C)), d = () => e.map((C) => {
    if (tt(C))
      return C.value;
    if (yn(C))
      return c(C);
    if (ke(C))
      return s ? s(C, 2) : C();
  })) : ke(e) ? t ? d = s ? () => s(e, 2) : e : d = () => {
    if (p) {
      rn();
      try {
        p();
      } finally {
        an();
      }
    }
    const C = qn;
    qn = u;
    try {
      return s ? s(e, 3, [f]) : e(f);
    } finally {
      qn = C;
    }
  } : d = zt, t && o) {
    const C = d, L = o === !0 ? 1 / 0 : o;
    d = () => nn(C(), L);
  }
  const _ = hl(), b = () => {
    u.stop(), _ && _.active && Cr(_.effects, u);
  };
  if (i && t) {
    const C = t;
    t = (...L) => {
      C(...L), b();
    };
  }
  let m = g ? new Array(e.length).fill(ro) : ro;
  const y = (C) => {
    if (!(!(u.flags & 1) || !u.dirty && !C))
      if (t) {
        const L = u.run();
        if (o || v || (g ? L.some((B, N) => yt(B, m[N])) : yt(L, m))) {
          p && p();
          const B = qn;
          qn = u;
          try {
            const N = [
              L,
              // pass undefined as the old value when it's changed for the first time
              m === ro ? void 0 : g && m[0] === ro ? [] : m,
              f
            ];
            m = L, s ? s(t, 3, N) : (
              // @ts-expect-error
              t(...N)
            );
          } finally {
            qn = B;
          }
        }
      } else
        u.run();
  };
  return a && a(y), u = new As(d), u.scheduler = r ? () => r(y, !1) : y, f = (C) => Pd(C, !1, u), p = u.onStop = () => {
    const C = Io.get(u);
    if (C) {
      if (s)
        s(C, 4);
      else
        for (const L of C) L();
      Io.delete(u);
    }
  }, t ? l ? y(!0) : m = u.run() : r ? r(y.bind(null, !0), !0) : u.run(), b.pause = u.pause.bind(u), b.resume = u.resume.bind(u), b.stop = b, b;
}
function nn(e, t = 1 / 0, n) {
  if (t <= 0 || !Le(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, tt(e))
    nn(e.value, t, n);
  else if (ye(e))
    for (let l = 0; l < e.length; l++)
      nn(e[l], t, n);
  else if (vl(e) || ll(e))
    e.forEach((l) => {
      nn(l, t, n);
    });
  else if (_s(e)) {
    for (const l in e)
      nn(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && nn(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function eo(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (o) {
    ni(o, t, n);
  }
}
function Gt(e, t, n, l) {
  if (ke(e)) {
    const o = eo(e, t, n, l);
    return o && bs(o) && o.catch((i) => {
      ni(i, t, n);
    }), o;
  }
  if (ye(e)) {
    const o = [];
    for (let i = 0; i < e.length; i++)
      o.push(Gt(e[i], t, n, l));
    return o;
  }
}
function ni(e, t, n, l = !0) {
  const o = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: r } = t && t.appContext.config || Fe;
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
    if (i) {
      rn(), eo(i, null, 10, [
        e,
        s,
        c
      ]), an();
      return;
    }
  }
  Id(e, n, o, l, r);
}
function Id(e, t, n, l = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const bt = [];
let Ht = -1;
const ol = [];
let hn = null, Qn = 0;
const Gs = /* @__PURE__ */ Promise.resolve();
let To = null;
function Ue(e) {
  const t = To || Gs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Td(e) {
  let t = Ht + 1, n = bt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, o = bt[l], i = Ul(o);
    i < e || i === e && o.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Pr(e) {
  if (!(e.flags & 1)) {
    const t = Ul(e), n = bt[bt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Ul(n) ? bt.push(e) : bt.splice(Td(t), 0, e), e.flags |= 1, Ys();
  }
}
function Ys() {
  To || (To = Gs.then(Xs));
}
function Rd(e) {
  ye(e) ? ol.push(...e) : hn && e.id === -1 ? hn.splice(Qn + 1, 0, e) : e.flags & 1 || (ol.push(e), e.flags |= 1), Ys();
}
function da(e, t, n = Ht + 1) {
  for (; n < bt.length; n++) {
    const l = bt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      bt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Js(e) {
  if (ol.length) {
    const t = [...new Set(ol)].sort(
      (n, l) => Ul(n) - Ul(l)
    );
    if (ol.length = 0, hn) {
      hn.push(...t);
      return;
    }
    for (hn = t, Qn = 0; Qn < hn.length; Qn++) {
      const n = hn[Qn];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    hn = null, Qn = 0;
  }
}
const Ul = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Xs(e) {
  try {
    for (Ht = 0; Ht < bt.length; Ht++) {
      const t = bt[Ht];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), eo(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ht < bt.length; Ht++) {
      const t = bt[Ht];
      t && (t.flags &= -2);
    }
    Ht = -1, bt.length = 0, Js(), To = null, (bt.length || ol.length) && Xs();
  }
}
let at = null, Zs = null;
function Ro(e) {
  const t = at;
  return at = e, Zs = e && e.type.__scopeId || null, t;
}
function I(e, t = at, n) {
  if (!t || e._n)
    return e;
  const l = (...o) => {
    l._d && Mo(-1);
    const i = Ro(t);
    let r;
    try {
      r = e(...o);
    } finally {
      Ro(i), l._d && Mo(1);
    }
    return r;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function wt(e, t) {
  if (at === null)
    return e;
  const n = di(at), l = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [i, r, a, s = Fe] = t[o];
    i && (ke(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && nn(r), l.push({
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
function In(e, t, n, l) {
  const o = e.dirs, i = t && t.dirs;
  for (let r = 0; r < o.length; r++) {
    const a = o[r];
    i && (a.oldValue = i[r].value);
    let s = a.dir[l];
    s && (rn(), Gt(s, n, 8, [
      e.el,
      a,
      e,
      t
    ]), an());
  }
}
const Qs = Symbol("_vte"), qd = (e) => e.__isTeleport, Fl = (e) => e && (e.disabled || e.disabled === ""), fa = (e) => e && (e.defer || e.defer === ""), pa = (e) => typeof SVGElement < "u" && e instanceof SVGElement, va = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Zi = (e, t) => {
  const n = e && e.to;
  return Ge(n) ? t ? t(n) : null : n;
}, eu = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, o, i, r, a, s, c) {
    const {
      mc: u,
      pc: d,
      pbc: p,
      o: { insert: f, querySelector: v, createText: g, createComment: _ }
    } = c, b = Fl(t.props);
    let { shapeFlag: m, children: y, dynamicChildren: C } = t;
    if (e == null) {
      const L = t.el = g(""), B = t.anchor = g("");
      f(L, n, l), f(B, n, l);
      const N = (O, A) => {
        m & 16 && u(
          y,
          O,
          A,
          o,
          i,
          r,
          a,
          s
        );
      }, $ = () => {
        const O = t.target = Zi(t.props, v), A = tu(O, t, g, f);
        O && (r !== "svg" && pa(O) ? r = "svg" : r !== "mathml" && va(O) && (r = "mathml"), o && o.isCE && (o.ce._teleportTargets || (o.ce._teleportTargets = /* @__PURE__ */ new Set())).add(O), b || (N(O, A), bo(t, !1)));
      };
      b && (N(n, B), bo(t, !0)), fa(t.props) ? (t.el.__isMounted = !1, mt(() => {
        $(), delete t.el.__isMounted;
      }, i)) : $();
    } else {
      if (fa(t.props) && e.el.__isMounted === !1) {
        mt(() => {
          eu.process(
            e,
            t,
            n,
            l,
            o,
            i,
            r,
            a,
            s,
            c
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const L = t.anchor = e.anchor, B = t.target = e.target, N = t.targetAnchor = e.targetAnchor, $ = Fl(e.props), O = $ ? n : B, A = $ ? L : N;
      if (r === "svg" || pa(B) ? r = "svg" : (r === "mathml" || va(B)) && (r = "mathml"), C ? (p(
        e.dynamicChildren,
        C,
        O,
        o,
        i,
        r,
        a
      ), Fr(e, t, !0)) : s || d(
        e,
        t,
        O,
        A,
        o,
        i,
        r,
        a,
        !1
      ), b)
        $ ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ao(
          t,
          n,
          L,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const de = t.target = Zi(
          t.props,
          v
        );
        de && ao(
          t,
          de,
          null,
          c,
          0
        );
      } else $ && ao(
        t,
        B,
        N,
        c,
        1
      );
      bo(t, b);
    }
  },
  remove(e, t, n, { um: l, o: { remove: o } }, i) {
    const {
      shapeFlag: r,
      children: a,
      anchor: s,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: p
    } = e;
    if (d && (o(c), o(u)), i && o(s), r & 16) {
      const f = i || !Fl(p);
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
  move: ao,
  hydrate: Fd
};
function ao(e, t, n, { o: { insert: l }, m: o }, i = 2) {
  i === 0 && l(e.targetAnchor, t, n);
  const { el: r, anchor: a, shapeFlag: s, children: c, props: u } = e, d = i === 2;
  if (d && l(r, t, n), (!d || Fl(u)) && s & 16)
    for (let p = 0; p < c.length; p++)
      o(
        c[p],
        t,
        n,
        2
      );
  d && l(a, t, n);
}
function Fd(e, t, n, l, o, i, {
  o: { nextSibling: r, parentNode: a, querySelector: s, insert: c, createText: u }
}, d) {
  function p(g, _, b, m) {
    _.anchor = d(
      r(g),
      _,
      a(g),
      n,
      l,
      o,
      i
    ), _.targetStart = b, _.targetAnchor = m;
  }
  const f = t.target = Zi(
    t.props,
    s
  ), v = Fl(t.props);
  if (f) {
    const g = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (v)
        p(
          e,
          t,
          g,
          g && r(g)
        );
      else {
        t.anchor = r(e);
        let _ = g;
        for (; _; ) {
          if (_ && _.nodeType === 8) {
            if (_.data === "teleport start anchor")
              t.targetStart = _;
            else if (_.data === "teleport anchor") {
              t.targetAnchor = _, f._lpa = t.targetAnchor && r(t.targetAnchor);
              break;
            }
          }
          _ = r(_);
        }
        t.targetAnchor || tu(f, t, u, c), d(
          g && r(g),
          t,
          f,
          n,
          l,
          o,
          i
        );
      }
    bo(t, v);
  } else v && t.shapeFlag & 16 && p(e, t, e, r(e));
  return t.anchor && r(t.anchor);
}
const Md = eu;
function bo(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, o;
    for (t ? (l = e.el, o = e.anchor) : (l = e.targetStart, o = e.targetAnchor); l && l !== o; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function tu(e, t, n, l) {
  const o = t.targetStart = n(""), i = t.targetAnchor = n("");
  return o[Qs] = i, e && (l(o, e), l(i, e)), i;
}
const Dd = Symbol("_leaveCb");
function $r(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, $r(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function he(e, t) {
  return ke(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    st({ name: e.name }, t, { setup: e })
  ) : e;
}
function li() {
  const e = ot();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function nu(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const qo = /* @__PURE__ */ new WeakMap();
function Ml(e, t, n, l, o = !1) {
  if (ye(e)) {
    e.forEach(
      (v, g) => Ml(
        v,
        t && (ye(t) ? t[g] : t),
        n,
        l,
        o
      )
    );
    return;
  }
  if (il(l) && !o) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && Ml(e, t, n, l.component.subTree);
    return;
  }
  const i = l.shapeFlag & 4 ? di(l.component) : l.el, r = o ? null : i, { i: a, r: s } = e, c = t && t.r, u = a.refs === Fe ? a.refs = {} : a.refs, d = a.setupState, p = Ie(d), f = d === Fe ? ys : (v) => Me(p, v);
  if (c != null && c !== s) {
    if (ha(t), Ge(c))
      u[c] = null, f(c) && (d[c] = null);
    else if (tt(c)) {
      c.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (ke(s))
    eo(s, a, 12, [r, u]);
  else {
    const v = Ge(s), g = tt(s);
    if (v || g) {
      const _ = () => {
        if (e.f) {
          const b = v ? f(s) ? d[s] : u[s] : s.value;
          if (o)
            ye(b) && Cr(b, i);
          else if (ye(b))
            b.includes(i) || b.push(i);
          else if (v)
            u[s] = [i], f(s) && (d[s] = u[s]);
          else {
            const m = [i];
            s.value = m, e.k && (u[e.k] = m);
          }
        } else v ? (u[s] = r, f(s) && (d[s] = r)) : g && (s.value = r, e.k && (u[e.k] = r));
      };
      if (r) {
        const b = () => {
          _(), qo.delete(e);
        };
        b.id = -1, qo.set(e, b), mt(b, n);
      } else
        ha(e), _();
    }
  }
}
function ha(e) {
  const t = qo.get(e);
  t && (t.flags |= 8, qo.delete(e));
}
Xo().requestIdleCallback;
Xo().cancelIdleCallback;
const il = (e) => !!e.type.__asyncLoader, lu = (e) => e.type.__isKeepAlive;
function Ir(e, t) {
  ou(e, "a", t);
}
function Tr(e, t) {
  ou(e, "da", t);
}
function ou(e, t, n = pt) {
  const l = e.__wdc || (e.__wdc = () => {
    let o = n;
    for (; o; ) {
      if (o.isDeactivated)
        return;
      o = o.parent;
    }
    return e();
  });
  if (oi(t, l, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      lu(o.parent.vnode) && Vd(l, t, n, o), o = o.parent;
  }
}
function Vd(e, t, n, l) {
  const o = oi(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  At(() => {
    Cr(l[t], o);
  }, n);
}
function oi(e, t, n = pt, l = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...r) => {
      rn();
      const a = no(n), s = Gt(t, n, e, r);
      return a(), an(), s;
    });
    return l ? o.unshift(i) : o.push(i), i;
  }
}
const fn = (e) => (t, n = pt) => {
  (!zl || e === "sp") && oi(e, (...l) => t(...l), n);
}, iu = fn("bm"), Xe = fn("m"), ii = fn(
  "bu"
), Ln = fn("u"), qt = fn(
  "bum"
), At = fn("um"), Ld = fn(
  "sp"
), Bd = fn("rtg"), Nd = fn("rtc");
function jd(e, t = pt) {
  oi("ec", e, t);
}
const Ud = "components", ru = Symbol.for("v-ndc");
function ri(e) {
  return Ge(e) ? Hd(Ud, e, !1) || e : e || ru;
}
function Hd(e, t, n = !0, l = !1) {
  const o = at || pt;
  if (o) {
    const i = o.type;
    {
      const a = Tf(
        i,
        !1
      );
      if (a && (a === t || a === xt(t) || a === Jo(xt(t))))
        return i;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      ma(o[e] || i[e], t) || // global registration
      ma(o.appContext[e], t)
    );
    return !r && l ? i : r;
  }
}
function ma(e, t) {
  return e && (e[t] || e[xt(t)] || e[Jo(xt(t))]);
}
function Ve(e, t, n, l) {
  let o;
  const i = n, r = ye(e);
  if (r || Ge(e)) {
    const a = r && yn(e);
    let s = !1, c = !1;
    a && (s = !Tt(e), c = Sn(e), e = Qo(e)), o = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      o[u] = t(
        s ? c ? $o(rt(e[u])) : rt(e[u]) : e[u],
        u,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let a = 0; a < e; a++)
      o[a] = t(a + 1, a, void 0, i);
  } else if (Le(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (a, s) => t(a, s, void 0, i)
      );
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let s = 0, c = a.length; s < c; s++) {
        const u = a[s];
        o[s] = t(e[u], u, s, i);
      }
    }
  else
    o = [];
  return o;
}
function oe(e, t, n = {}, l, o) {
  if (at.ce || at.parent && il(at.parent) && at.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), w(), H(
      ce,
      null,
      [j("slot", n, l && l())],
      c ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), w();
  const r = i && au(i(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  r && r.key, s = H(
    ce,
    {
      key: (a && !Nt(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!r && l ? "_fb" : "")
    },
    r || (l ? l() : []),
    r && e._ === 1 ? 64 : -2
  );
  return s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), i && i._c && (i._d = !0), s;
}
function au(e) {
  return e.some((t) => Kl(t) ? !(t.type === Jt || t.type === ce && !au(t.children)) : !0) ? e : null;
}
function Kd(e, t) {
  const n = {};
  for (const l in e)
    n[Tl(l)] = e[l];
  return n;
}
const Qi = (e) => e ? Eu(e) ? di(e) : Qi(e.parent) : null, Dl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ st(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Qi(e.parent),
    $root: (e) => Qi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => uu(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Pr(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ue.bind(e.proxy)),
    $watch: (e) => hf.bind(e)
  })
), Ei = (e, t) => e !== Fe && !e.__isScriptSetup && Me(e, t), zd = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: o, props: i, accessCache: r, type: a, appContext: s } = e;
    let c;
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
        if (Ei(l, t))
          return r[t] = 1, l[t];
        if (o !== Fe && Me(o, t))
          return r[t] = 2, o[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Me(c, t)
        )
          return r[t] = 3, i[t];
        if (n !== Fe && Me(n, t))
          return r[t] = 4, n[t];
        er && (r[t] = 0);
      }
    }
    const u = Dl[t];
    let d, p;
    if (u)
      return t === "$attrs" && ft(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Fe && Me(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      p = s.config.globalProperties, Me(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: o, ctx: i } = e;
    return Ei(o, t) ? (o[t] = n, !0) : l !== Fe && Me(l, t) ? (l[t] = n, !0) : Me(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: o, propsOptions: i, type: r }
  }, a) {
    let s, c;
    return !!(n[a] || e !== Fe && a[0] !== "$" && Me(e, a) || Ei(t, a) || (s = i[0]) && Me(s, a) || Me(l, a) || Me(Dl, a) || Me(o.config.globalProperties, a) || (c = r.__cssModules) && c[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Me(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function ai() {
  return Wd().attrs;
}
function Wd(e) {
  const t = ot();
  return t.setupContext || (t.setupContext = Pu(t));
}
function Hl(e) {
  return ye(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Gd(e, t) {
  const n = Hl(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let o = n[l];
    o ? ye(o) || ke(o) ? o = n[l] = { type: o, default: t[l] } : o.default = t[l] : o === null && (o = n[l] = { default: t[l] }), o && t[`__skip_${l}`] && (o.skipFactory = !0);
  }
  return n;
}
function St(e, t) {
  return !e || !t ? e || t : ye(e) && ye(t) ? e.concat(t) : st({}, Hl(e), Hl(t));
}
let er = !0;
function Yd(e) {
  const t = uu(e), n = e.proxy, l = e.ctx;
  er = !1, t.beforeCreate && ga(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: i,
    methods: r,
    watch: a,
    provide: s,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: p,
    beforeUpdate: f,
    updated: v,
    activated: g,
    deactivated: _,
    beforeDestroy: b,
    beforeUnmount: m,
    destroyed: y,
    unmounted: C,
    render: L,
    renderTracked: B,
    renderTriggered: N,
    errorCaptured: $,
    serverPrefetch: O,
    // public API
    expose: A,
    inheritAttrs: de,
    // assets
    components: we,
    directives: xe,
    filters: ie
  } = t;
  if (c && Jd(c, l, null), r)
    for (const W in r) {
      const T = r[W];
      ke(T) && (l[W] = T.bind(n));
    }
  if (o) {
    const W = o.call(n, n);
    Le(W) && (e.data = ml(W));
  }
  if (er = !0, i)
    for (const W in i) {
      const T = i[W], Z = ke(T) ? T.bind(n, n) : ke(T.get) ? T.get.bind(n, n) : zt, U = !ke(T) && ke(T.set) ? T.set.bind(n) : zt, be = P({
        get: Z,
        set: U
      });
      Object.defineProperty(l, W, {
        enumerable: !0,
        configurable: !0,
        get: () => be.value,
        set: (Ee) => be.value = Ee
      });
    }
  if (a)
    for (const W in a)
      su(a[W], l, n, W);
  if (s) {
    const W = ke(s) ? s.call(n) : s;
    Reflect.ownKeys(W).forEach((T) => {
      si(T, W[T]);
    });
  }
  u && ga(u, e, "c");
  function se(W, T) {
    ye(T) ? T.forEach((Z) => W(Z.bind(n))) : T && W(T.bind(n));
  }
  if (se(iu, d), se(Xe, p), se(ii, f), se(Ln, v), se(Ir, g), se(Tr, _), se(jd, $), se(Nd, B), se(Bd, N), se(qt, m), se(At, C), se(Ld, O), ye(A))
    if (A.length) {
      const W = e.exposed || (e.exposed = {});
      A.forEach((T) => {
        Object.defineProperty(W, T, {
          get: () => n[T],
          set: (Z) => n[T] = Z,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  L && e.render === zt && (e.render = L), de != null && (e.inheritAttrs = de), we && (e.components = we), xe && (e.directives = xe), O && nu(e);
}
function Jd(e, t, n = zt) {
  ye(e) && (e = tr(e));
  for (const l in e) {
    const o = e[l];
    let i;
    Le(o) ? "default" in o ? i = bn(
      o.from || l,
      o.default,
      !0
    ) : i = bn(o.from || l) : i = bn(o), tt(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (r) => i.value = r
    }) : t[l] = i;
  }
}
function ga(e, t, n) {
  Gt(
    ye(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function su(e, t, n, l) {
  let o = l.includes(".") ? _u(n, l) : () => n[l];
  if (Ge(e)) {
    const i = t[e];
    ke(i) && ue(o, i);
  } else if (ke(e))
    ue(o, e.bind(n));
  else if (Le(e))
    if (ye(e))
      e.forEach((i) => su(i, t, n, l));
    else {
      const i = ke(e.handler) ? e.handler.bind(n) : t[e.handler];
      ke(i) && ue(o, i, e);
    }
}
function uu(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: o,
    optionsCache: i,
    config: { optionMergeStrategies: r }
  } = e.appContext, a = i.get(t);
  let s;
  return a ? s = a : !o.length && !n && !l ? s = t : (s = {}, o.length && o.forEach(
    (c) => Fo(s, c, r, !0)
  ), Fo(s, t, r)), Le(t) && i.set(t, s), s;
}
function Fo(e, t, n, l = !1) {
  const { mixins: o, extends: i } = t;
  i && Fo(e, i, n, !0), o && o.forEach(
    (r) => Fo(e, r, n, !0)
  );
  for (const r in t)
    if (!(l && r === "expose")) {
      const a = Xd[r] || n && n[r];
      e[r] = a ? a(e[r], t[r]) : t[r];
    }
  return e;
}
const Xd = {
  data: ya,
  props: ba,
  emits: ba,
  // objects
  methods: Pl,
  computed: Pl,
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
  components: Pl,
  directives: Pl,
  // watch
  watch: Qd,
  // provide / inject
  provide: ya,
  inject: Zd
};
function ya(e, t) {
  return t ? e ? function() {
    return st(
      ke(e) ? e.call(this, this) : e,
      ke(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Zd(e, t) {
  return Pl(tr(e), tr(t));
}
function tr(e) {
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
function Pl(e, t) {
  return e ? st(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ba(e, t) {
  return e ? ye(e) && ye(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : st(
    /* @__PURE__ */ Object.create(null),
    Hl(e),
    Hl(t ?? {})
  ) : t;
}
function Qd(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = st(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = ht(e[l], t[l]);
  return n;
}
function cu() {
  return {
    app: null,
    config: {
      isNativeTag: ys,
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
let ef = 0;
function tf(e, t) {
  return function(l, o = null) {
    ke(l) || (l = st({}, l)), o != null && !Le(o) && (o = null);
    const i = cu(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let s = !1;
    const c = i.app = {
      _uid: ef++,
      _component: l,
      _props: o,
      _container: null,
      _context: i,
      _instance: null,
      version: Ff,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return r.has(u) || (u && ke(u.install) ? (r.add(u), u.install(c, ...d)) : ke(u) && (r.add(u), u(c, ...d))), c;
      },
      mixin(u) {
        return i.mixins.includes(u) || i.mixins.push(u), c;
      },
      component(u, d) {
        return d ? (i.components[u] = d, c) : i.components[u];
      },
      directive(u, d) {
        return d ? (i.directives[u] = d, c) : i.directives[u];
      },
      mount(u, d, p) {
        if (!s) {
          const f = c._ceVNode || j(l, o);
          return f.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(f, u, p), s = !0, c._container = u, u.__vue_app__ = c, di(f.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        s && (Gt(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return i.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = rl;
        rl = c;
        try {
          return u();
        } finally {
          rl = d;
        }
      }
    };
    return c;
  };
}
let rl = null;
function si(e, t) {
  if (pt) {
    let n = pt.provides;
    const l = pt.parent && pt.parent.provides;
    l === n && (n = pt.provides = Object.create(l)), n[e] = t;
  }
}
function bn(e, t, n = !1) {
  const l = ot();
  if (l || rl) {
    let o = rl ? rl._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && ke(t) ? t.call(l && l.proxy) : t;
  }
}
const du = {}, fu = () => Object.create(du), pu = (e) => Object.getPrototypeOf(e) === du;
function nf(e, t, n, l = !1) {
  const o = {}, i = fu();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), vu(e, t, o, i);
  for (const r in e.propsOptions[0])
    r in o || (o[r] = void 0);
  n ? e.props = l ? o : bd(o) : e.type.props ? e.props = o : e.props = i, e.attrs = i;
}
function lf(e, t, n, l) {
  const {
    props: o,
    attrs: i,
    vnode: { patchFlag: r }
  } = e, a = Ie(o), [s] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let p = u[d];
        if (ui(e.emitsOptions, p))
          continue;
        const f = t[p];
        if (s)
          if (Me(i, p))
            f !== i[p] && (i[p] = f, c = !0);
          else {
            const v = xt(p);
            o[v] = nr(
              s,
              a,
              v,
              f,
              e,
              !1
            );
          }
        else
          f !== i[p] && (i[p] = f, c = !0);
      }
    }
  } else {
    vu(e, t, o, i) && (c = !0);
    let u;
    for (const d in a)
      (!t || // for camelCase
      !Me(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = dn(d)) === d || !Me(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[d] = nr(
        s,
        a,
        d,
        void 0,
        e,
        !0
      )) : delete o[d]);
    if (i !== a)
      for (const d in i)
        (!t || !Me(t, d)) && (delete i[d], c = !0);
  }
  c && tn(e.attrs, "set", "");
}
function vu(e, t, n, l) {
  const [o, i] = e.propsOptions;
  let r = !1, a;
  if (t)
    for (let s in t) {
      if (Il(s))
        continue;
      const c = t[s];
      let u;
      o && Me(o, u = xt(s)) ? !i || !i.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : ui(e.emitsOptions, s) || (!(s in l) || c !== l[s]) && (l[s] = c, r = !0);
    }
  if (i) {
    const s = Ie(n), c = a || Fe;
    for (let u = 0; u < i.length; u++) {
      const d = i[u];
      n[d] = nr(
        o,
        s,
        d,
        c[d],
        e,
        !Me(c, d)
      );
    }
  }
  return r;
}
function nr(e, t, n, l, o, i) {
  const r = e[n];
  if (r != null) {
    const a = Me(r, "default");
    if (a && l === void 0) {
      const s = r.default;
      if (r.type !== Function && !r.skipFactory && ke(s)) {
        const { propsDefaults: c } = o;
        if (n in c)
          l = c[n];
        else {
          const u = no(o);
          l = c[n] = s.call(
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
    ] && (l === "" || l === dn(n)) && (l = !0));
  }
  return l;
}
const of = /* @__PURE__ */ new WeakMap();
function hu(e, t, n = !1) {
  const l = n ? of : t.propsCache, o = l.get(e);
  if (o)
    return o;
  const i = e.props, r = {}, a = [];
  let s = !1;
  if (!ke(e)) {
    const u = (d) => {
      s = !0;
      const [p, f] = hu(d, t, !0);
      st(r, p), f && a.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !s)
    return Le(e) && l.set(e, nl), nl;
  if (ye(i))
    for (let u = 0; u < i.length; u++) {
      const d = xt(i[u]);
      wa(d) && (r[d] = Fe);
    }
  else if (i)
    for (const u in i) {
      const d = xt(u);
      if (wa(d)) {
        const p = i[u], f = r[d] = ye(p) || ke(p) ? { type: p } : st({}, p), v = f.type;
        let g = !1, _ = !0;
        if (ye(v))
          for (let b = 0; b < v.length; ++b) {
            const m = v[b], y = ke(m) && m.name;
            if (y === "Boolean") {
              g = !0;
              break;
            } else y === "String" && (_ = !1);
          }
        else
          g = ke(v) && v.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = g, f[
          1
          /* shouldCastTrue */
        ] = _, (g || Me(f, "default")) && a.push(d);
      }
    }
  const c = [r, a];
  return Le(e) && l.set(e, c), c;
}
function wa(e) {
  return e[0] !== "$" && !Il(e);
}
const Rr = (e) => e === "_" || e === "_ctx" || e === "$stable", qr = (e) => ye(e) ? e.map(Kt) : [Kt(e)], rf = (e, t, n) => {
  if (t._n)
    return t;
  const l = I((...o) => qr(t(...o)), n);
  return l._c = !1, l;
}, mu = (e, t, n) => {
  const l = e._ctx;
  for (const o in e) {
    if (Rr(o)) continue;
    const i = e[o];
    if (ke(i))
      t[o] = rf(o, i, l);
    else if (i != null) {
      const r = qr(i);
      t[o] = () => r;
    }
  }
}, gu = (e, t) => {
  const n = qr(t);
  e.slots.default = () => n;
}, yu = (e, t, n) => {
  for (const l in t)
    (n || !Rr(l)) && (e[l] = t[l]);
}, af = (e, t, n) => {
  const l = e.slots = fu();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (yu(l, t, n), n && Cs(l, "_", o, !0)) : mu(t, l);
  } else t && gu(e, t);
}, sf = (e, t, n) => {
  const { vnode: l, slots: o } = e;
  let i = !0, r = Fe;
  if (l.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? i = !1 : yu(o, t, n) : (i = !t.$stable, mu(t, o)), r = t;
  } else t && (gu(e, t), r = { default: 1 });
  if (i)
    for (const a in o)
      !Rr(a) && r[a] == null && delete o[a];
}, mt = Cf;
function uf(e) {
  return cf(e);
}
function cf(e, t) {
  const n = Xo();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: o,
    patchProp: i,
    createElement: r,
    createText: a,
    createComment: s,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: p,
    setScopeId: f = zt,
    insertStaticContent: v
  } = e, g = (x, S, R, G = null, K = null, z = null, re = void 0, ee = null, te = !!S.dynamicChildren) => {
    if (x === S)
      return;
    x && !Sl(x, S) && (G = ae(x), Ee(x, K, z, !0), x = null), S.patchFlag === -2 && (te = !1, S.dynamicChildren = null);
    const { type: Y, ref: me, shapeFlag: le } = S;
    switch (Y) {
      case ci:
        _(x, S, R, G);
        break;
      case Jt:
        b(x, S, R, G);
        break;
      case wo:
        x == null && m(S, R, G, re);
        break;
      case ce:
        we(
          x,
          S,
          R,
          G,
          K,
          z,
          re,
          ee,
          te
        );
        break;
      default:
        le & 1 ? L(
          x,
          S,
          R,
          G,
          K,
          z,
          re,
          ee,
          te
        ) : le & 6 ? xe(
          x,
          S,
          R,
          G,
          K,
          z,
          re,
          ee,
          te
        ) : (le & 64 || le & 128) && Y.process(
          x,
          S,
          R,
          G,
          K,
          z,
          re,
          ee,
          te,
          Ze
        );
    }
    me != null && K ? Ml(me, x && x.ref, z, S || x, !S) : me == null && x && x.ref != null && Ml(x.ref, null, z, x, !0);
  }, _ = (x, S, R, G) => {
    if (x == null)
      l(
        S.el = a(S.children),
        R,
        G
      );
    else {
      const K = S.el = x.el;
      S.children !== x.children && c(K, S.children);
    }
  }, b = (x, S, R, G) => {
    x == null ? l(
      S.el = s(S.children || ""),
      R,
      G
    ) : S.el = x.el;
  }, m = (x, S, R, G) => {
    [x.el, x.anchor] = v(
      x.children,
      S,
      R,
      G,
      x.el,
      x.anchor
    );
  }, y = ({ el: x, anchor: S }, R, G) => {
    let K;
    for (; x && x !== S; )
      K = p(x), l(x, R, G), x = K;
    l(S, R, G);
  }, C = ({ el: x, anchor: S }) => {
    let R;
    for (; x && x !== S; )
      R = p(x), o(x), x = R;
    o(S);
  }, L = (x, S, R, G, K, z, re, ee, te) => {
    S.type === "svg" ? re = "svg" : S.type === "math" && (re = "mathml"), x == null ? B(
      S,
      R,
      G,
      K,
      z,
      re,
      ee,
      te
    ) : O(
      x,
      S,
      K,
      z,
      re,
      ee,
      te
    );
  }, B = (x, S, R, G, K, z, re, ee) => {
    let te, Y;
    const { props: me, shapeFlag: le, transition: ve, dirs: Ce } = x;
    if (te = x.el = r(
      x.type,
      z,
      me && me.is,
      me
    ), le & 8 ? u(te, x.children) : le & 16 && $(
      x.children,
      te,
      null,
      G,
      K,
      Ai(x, z),
      re,
      ee
    ), Ce && In(x, null, G, "created"), N(te, x, x.scopeId, re, G), me) {
      for (const X in me)
        X !== "value" && !Il(X) && i(te, X, null, me[X], z, G);
      "value" in me && i(te, "value", null, me.value, z), (Y = me.onVnodeBeforeMount) && Ut(Y, G, x);
    }
    Ce && In(x, null, G, "beforeMount");
    const V = df(K, ve);
    V && ve.beforeEnter(te), l(te, S, R), ((Y = me && me.onVnodeMounted) || V || Ce) && mt(() => {
      Y && Ut(Y, G, x), V && ve.enter(te), Ce && In(x, null, G, "mounted");
    }, K);
  }, N = (x, S, R, G, K) => {
    if (R && f(x, R), G)
      for (let z = 0; z < G.length; z++)
        f(x, G[z]);
    if (K) {
      let z = K.subTree;
      if (S === z || Su(z.type) && (z.ssContent === S || z.ssFallback === S)) {
        const re = K.vnode;
        N(
          x,
          re,
          re.scopeId,
          re.slotScopeIds,
          K.parent
        );
      }
    }
  }, $ = (x, S, R, G, K, z, re, ee, te = 0) => {
    for (let Y = te; Y < x.length; Y++) {
      const me = x[Y] = ee ? mn(x[Y]) : Kt(x[Y]);
      g(
        null,
        me,
        S,
        R,
        G,
        K,
        z,
        re,
        ee
      );
    }
  }, O = (x, S, R, G, K, z, re) => {
    const ee = S.el = x.el;
    let { patchFlag: te, dynamicChildren: Y, dirs: me } = S;
    te |= x.patchFlag & 16;
    const le = x.props || Fe, ve = S.props || Fe;
    let Ce;
    if (R && Tn(R, !1), (Ce = ve.onVnodeBeforeUpdate) && Ut(Ce, R, S, x), me && In(S, x, R, "beforeUpdate"), R && Tn(R, !0), (le.innerHTML && ve.innerHTML == null || le.textContent && ve.textContent == null) && u(ee, ""), Y ? A(
      x.dynamicChildren,
      Y,
      ee,
      R,
      G,
      Ai(S, K),
      z
    ) : re || T(
      x,
      S,
      ee,
      null,
      R,
      G,
      Ai(S, K),
      z,
      !1
    ), te > 0) {
      if (te & 16)
        de(ee, le, ve, R, K);
      else if (te & 2 && le.class !== ve.class && i(ee, "class", null, ve.class, K), te & 4 && i(ee, "style", le.style, ve.style, K), te & 8) {
        const V = S.dynamicProps;
        for (let X = 0; X < V.length; X++) {
          const ne = V[X], fe = le[ne], ge = ve[ne];
          (ge !== fe || ne === "value") && i(ee, ne, fe, ge, K, R);
        }
      }
      te & 1 && x.children !== S.children && u(ee, S.children);
    } else !re && Y == null && de(ee, le, ve, R, K);
    ((Ce = ve.onVnodeUpdated) || me) && mt(() => {
      Ce && Ut(Ce, R, S, x), me && In(S, x, R, "updated");
    }, G);
  }, A = (x, S, R, G, K, z, re) => {
    for (let ee = 0; ee < S.length; ee++) {
      const te = x[ee], Y = S[ee], me = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        te.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (te.type === ce || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Sl(te, Y) || // - In the case of a component, it could contain anything.
        te.shapeFlag & 198) ? d(te.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          R
        )
      );
      g(
        te,
        Y,
        me,
        null,
        G,
        K,
        z,
        re,
        !0
      );
    }
  }, de = (x, S, R, G, K) => {
    if (S !== R) {
      if (S !== Fe)
        for (const z in S)
          !Il(z) && !(z in R) && i(
            x,
            z,
            S[z],
            null,
            K,
            G
          );
      for (const z in R) {
        if (Il(z)) continue;
        const re = R[z], ee = S[z];
        re !== ee && z !== "value" && i(x, z, ee, re, K, G);
      }
      "value" in R && i(x, "value", S.value, R.value, K);
    }
  }, we = (x, S, R, G, K, z, re, ee, te) => {
    const Y = S.el = x ? x.el : a(""), me = S.anchor = x ? x.anchor : a("");
    let { patchFlag: le, dynamicChildren: ve, slotScopeIds: Ce } = S;
    Ce && (ee = ee ? ee.concat(Ce) : Ce), x == null ? (l(Y, R, G), l(me, R, G), $(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      S.children || [],
      R,
      me,
      K,
      z,
      re,
      ee,
      te
    )) : le > 0 && le & 64 && ve && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    x.dynamicChildren ? (A(
      x.dynamicChildren,
      ve,
      R,
      K,
      z,
      re,
      ee
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (S.key != null || K && S === K.subTree) && Fr(
      x,
      S,
      !0
      /* shallow */
    )) : T(
      x,
      S,
      R,
      me,
      K,
      z,
      re,
      ee,
      te
    );
  }, xe = (x, S, R, G, K, z, re, ee, te) => {
    S.slotScopeIds = ee, x == null ? S.shapeFlag & 512 ? K.ctx.activate(
      S,
      R,
      G,
      re,
      te
    ) : ie(
      S,
      R,
      G,
      K,
      z,
      re,
      te
    ) : _e(x, S, te);
  }, ie = (x, S, R, G, K, z, re) => {
    const ee = x.component = Af(
      x,
      G,
      K
    );
    if (lu(x) && (ee.ctx.renderer = Ze), Pf(ee, !1, re), ee.asyncDep) {
      if (K && K.registerDep(ee, se, re), !x.el) {
        const te = ee.subTree = j(Jt);
        b(null, te, S, R), x.placeholder = te.el;
      }
    } else
      se(
        ee,
        x,
        S,
        R,
        K,
        z,
        re
      );
  }, _e = (x, S, R) => {
    const G = S.component = x.component;
    if (wf(x, S, R))
      if (G.asyncDep && !G.asyncResolved) {
        W(G, S, R);
        return;
      } else
        G.next = S, G.update();
    else
      S.el = x.el, G.vnode = S;
  }, se = (x, S, R, G, K, z, re) => {
    const ee = () => {
      if (x.isMounted) {
        let { next: le, bu: ve, u: Ce, parent: V, vnode: X } = x;
        {
          const qe = bu(x);
          if (qe) {
            le && (le.el = X.el, W(x, le, re)), qe.asyncDep.then(() => {
              x.isUnmounted || ee();
            });
            return;
          }
        }
        let ne = le, fe;
        Tn(x, !1), le ? (le.el = X.el, W(x, le, re)) : le = X, ve && yo(ve), (fe = le.props && le.props.onVnodeBeforeUpdate) && Ut(fe, V, le, X), Tn(x, !0);
        const ge = Ca(x), Ae = x.subTree;
        x.subTree = ge, g(
          Ae,
          ge,
          // parent may have changed if it's in a teleport
          d(Ae.el),
          // anchor may have changed if it's in a fragment
          ae(Ae),
          x,
          K,
          z
        ), le.el = ge.el, ne === null && _f(x, ge.el), Ce && mt(Ce, K), (fe = le.props && le.props.onVnodeUpdated) && mt(
          () => Ut(fe, V, le, X),
          K
        );
      } else {
        let le;
        const { el: ve, props: Ce } = S, { bm: V, m: X, parent: ne, root: fe, type: ge } = x, Ae = il(S);
        Tn(x, !1), V && yo(V), !Ae && (le = Ce && Ce.onVnodeBeforeMount) && Ut(le, ne, S), Tn(x, !0);
        {
          fe.ce && // @ts-expect-error _def is private
          fe.ce._def.shadowRoot !== !1 && fe.ce._injectChildStyle(ge);
          const qe = x.subTree = Ca(x);
          g(
            null,
            qe,
            R,
            G,
            x,
            K,
            z
          ), S.el = qe.el;
        }
        if (X && mt(X, K), !Ae && (le = Ce && Ce.onVnodeMounted)) {
          const qe = S;
          mt(
            () => Ut(le, ne, qe),
            K
          );
        }
        (S.shapeFlag & 256 || ne && il(ne.vnode) && ne.vnode.shapeFlag & 256) && x.a && mt(x.a, K), x.isMounted = !0, S = R = G = null;
      }
    };
    x.scope.on();
    const te = x.effect = new As(ee);
    x.scope.off();
    const Y = x.update = te.run.bind(te), me = x.job = te.runIfDirty.bind(te);
    me.i = x, me.id = x.uid, te.scheduler = () => Pr(me), Tn(x, !0), Y();
  }, W = (x, S, R) => {
    S.component = x;
    const G = x.vnode.props;
    x.vnode = S, x.next = null, lf(x, S.props, G, R), sf(x, S.children, R), rn(), da(x), an();
  }, T = (x, S, R, G, K, z, re, ee, te = !1) => {
    const Y = x && x.children, me = x ? x.shapeFlag : 0, le = S.children, { patchFlag: ve, shapeFlag: Ce } = S;
    if (ve > 0) {
      if (ve & 128) {
        U(
          Y,
          le,
          R,
          G,
          K,
          z,
          re,
          ee,
          te
        );
        return;
      } else if (ve & 256) {
        Z(
          Y,
          le,
          R,
          G,
          K,
          z,
          re,
          ee,
          te
        );
        return;
      }
    }
    Ce & 8 ? (me & 16 && ze(Y, K, z), le !== Y && u(R, le)) : me & 16 ? Ce & 16 ? U(
      Y,
      le,
      R,
      G,
      K,
      z,
      re,
      ee,
      te
    ) : ze(Y, K, z, !0) : (me & 8 && u(R, ""), Ce & 16 && $(
      le,
      R,
      G,
      K,
      z,
      re,
      ee,
      te
    ));
  }, Z = (x, S, R, G, K, z, re, ee, te) => {
    x = x || nl, S = S || nl;
    const Y = x.length, me = S.length, le = Math.min(Y, me);
    let ve;
    for (ve = 0; ve < le; ve++) {
      const Ce = S[ve] = te ? mn(S[ve]) : Kt(S[ve]);
      g(
        x[ve],
        Ce,
        R,
        null,
        K,
        z,
        re,
        ee,
        te
      );
    }
    Y > me ? ze(
      x,
      K,
      z,
      !0,
      !1,
      le
    ) : $(
      S,
      R,
      G,
      K,
      z,
      re,
      ee,
      te,
      le
    );
  }, U = (x, S, R, G, K, z, re, ee, te) => {
    let Y = 0;
    const me = S.length;
    let le = x.length - 1, ve = me - 1;
    for (; Y <= le && Y <= ve; ) {
      const Ce = x[Y], V = S[Y] = te ? mn(S[Y]) : Kt(S[Y]);
      if (Sl(Ce, V))
        g(
          Ce,
          V,
          R,
          null,
          K,
          z,
          re,
          ee,
          te
        );
      else
        break;
      Y++;
    }
    for (; Y <= le && Y <= ve; ) {
      const Ce = x[le], V = S[ve] = te ? mn(S[ve]) : Kt(S[ve]);
      if (Sl(Ce, V))
        g(
          Ce,
          V,
          R,
          null,
          K,
          z,
          re,
          ee,
          te
        );
      else
        break;
      le--, ve--;
    }
    if (Y > le) {
      if (Y <= ve) {
        const Ce = ve + 1, V = Ce < me ? S[Ce].el : G;
        for (; Y <= ve; )
          g(
            null,
            S[Y] = te ? mn(S[Y]) : Kt(S[Y]),
            R,
            V,
            K,
            z,
            re,
            ee,
            te
          ), Y++;
      }
    } else if (Y > ve)
      for (; Y <= le; )
        Ee(x[Y], K, z, !0), Y++;
    else {
      const Ce = Y, V = Y, X = /* @__PURE__ */ new Map();
      for (Y = V; Y <= ve; Y++) {
        const Ne = S[Y] = te ? mn(S[Y]) : Kt(S[Y]);
        Ne.key != null && X.set(Ne.key, Y);
      }
      let ne, fe = 0;
      const ge = ve - V + 1;
      let Ae = !1, qe = 0;
      const Ke = new Array(ge);
      for (Y = 0; Y < ge; Y++) Ke[Y] = 0;
      for (Y = Ce; Y <= le; Y++) {
        const Ne = x[Y];
        if (fe >= ge) {
          Ee(Ne, K, z, !0);
          continue;
        }
        let M;
        if (Ne.key != null)
          M = X.get(Ne.key);
        else
          for (ne = V; ne <= ve; ne++)
            if (Ke[ne - V] === 0 && Sl(Ne, S[ne])) {
              M = ne;
              break;
            }
        M === void 0 ? Ee(Ne, K, z, !0) : (Ke[M - V] = Y + 1, M >= qe ? qe = M : Ae = !0, g(
          Ne,
          S[M],
          R,
          null,
          K,
          z,
          re,
          ee,
          te
        ), fe++);
      }
      const ut = Ae ? ff(Ke) : nl;
      for (ne = ut.length - 1, Y = ge - 1; Y >= 0; Y--) {
        const Ne = V + Y, M = S[Ne], F = S[Ne + 1], k = Ne + 1 < me ? (
          // #13559, fallback to el placeholder for unresolved async component
          F.el || F.placeholder
        ) : G;
        Ke[Y] === 0 ? g(
          null,
          M,
          R,
          k,
          K,
          z,
          re,
          ee,
          te
        ) : Ae && (ne < 0 || Y !== ut[ne] ? be(M, R, k, 2) : ne--);
      }
    }
  }, be = (x, S, R, G, K = null) => {
    const { el: z, type: re, transition: ee, children: te, shapeFlag: Y } = x;
    if (Y & 6) {
      be(x.component.subTree, S, R, G);
      return;
    }
    if (Y & 128) {
      x.suspense.move(S, R, G);
      return;
    }
    if (Y & 64) {
      re.move(x, S, R, Ze);
      return;
    }
    if (re === ce) {
      l(z, S, R);
      for (let le = 0; le < te.length; le++)
        be(te[le], S, R, G);
      l(x.anchor, S, R);
      return;
    }
    if (re === wo) {
      y(x, S, R);
      return;
    }
    if (G !== 2 && Y & 1 && ee)
      if (G === 0)
        ee.beforeEnter(z), l(z, S, R), mt(() => ee.enter(z), K);
      else {
        const { leave: le, delayLeave: ve, afterLeave: Ce } = ee, V = () => {
          x.ctx.isUnmounted ? o(z) : l(z, S, R);
        }, X = () => {
          z._isLeaving && z[Dd](
            !0
            /* cancelled */
          ), le(z, () => {
            V(), Ce && Ce();
          });
        };
        ve ? ve(z, V, X) : X();
      }
    else
      l(z, S, R);
  }, Ee = (x, S, R, G = !1, K = !1) => {
    const {
      type: z,
      props: re,
      ref: ee,
      children: te,
      dynamicChildren: Y,
      shapeFlag: me,
      patchFlag: le,
      dirs: ve,
      cacheIndex: Ce
    } = x;
    if (le === -2 && (K = !1), ee != null && (rn(), Ml(ee, null, R, x, !0), an()), Ce != null && (S.renderCache[Ce] = void 0), me & 256) {
      S.ctx.deactivate(x);
      return;
    }
    const V = me & 1 && ve, X = !il(x);
    let ne;
    if (X && (ne = re && re.onVnodeBeforeUnmount) && Ut(ne, S, x), me & 6)
      $e(x.component, R, G);
    else {
      if (me & 128) {
        x.suspense.unmount(R, G);
        return;
      }
      V && In(x, null, S, "beforeUnmount"), me & 64 ? x.type.remove(
        x,
        S,
        R,
        Ze,
        G
      ) : Y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !Y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (z !== ce || le > 0 && le & 64) ? ze(
        Y,
        S,
        R,
        !1,
        !0
      ) : (z === ce && le & 384 || !K && me & 16) && ze(te, S, R), G && Qe(x);
    }
    (X && (ne = re && re.onVnodeUnmounted) || V) && mt(() => {
      ne && Ut(ne, S, x), V && In(x, null, S, "unmounted");
    }, R);
  }, Qe = (x) => {
    const { type: S, el: R, anchor: G, transition: K } = x;
    if (S === ce) {
      Re(R, G);
      return;
    }
    if (S === wo) {
      C(x);
      return;
    }
    const z = () => {
      o(R), K && !K.persisted && K.afterLeave && K.afterLeave();
    };
    if (x.shapeFlag & 1 && K && !K.persisted) {
      const { leave: re, delayLeave: ee } = K, te = () => re(R, z);
      ee ? ee(x.el, z, te) : te();
    } else
      z();
  }, Re = (x, S) => {
    let R;
    for (; x !== S; )
      R = p(x), o(x), x = R;
    o(S);
  }, $e = (x, S, R) => {
    const { bum: G, scope: K, job: z, subTree: re, um: ee, m: te, a: Y } = x;
    _a(te), _a(Y), G && yo(G), K.stop(), z && (z.flags |= 8, Ee(re, x, S, R)), ee && mt(ee, S), mt(() => {
      x.isUnmounted = !0;
    }, S);
  }, ze = (x, S, R, G = !1, K = !1, z = 0) => {
    for (let re = z; re < x.length; re++)
      Ee(x[re], S, R, G, K);
  }, ae = (x) => {
    if (x.shapeFlag & 6)
      return ae(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const S = p(x.anchor || x.el), R = S && S[Qs];
    return R ? p(R) : S;
  };
  let Be = !1;
  const De = (x, S, R) => {
    x == null ? S._vnode && Ee(S._vnode, null, null, !0) : g(
      S._vnode || null,
      x,
      S,
      null,
      null,
      null,
      R
    ), S._vnode = x, Be || (Be = !0, da(), Js(), Be = !1);
  }, Ze = {
    p: g,
    um: Ee,
    m: be,
    r: Qe,
    mt: ie,
    mc: $,
    pc: T,
    pbc: A,
    n: ae,
    o: e
  };
  return {
    render: De,
    hydrate: void 0,
    createApp: tf(De)
  };
}
function Ai({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Tn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function df(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fr(e, t, n = !1) {
  const l = e.children, o = t.children;
  if (ye(l) && ye(o))
    for (let i = 0; i < l.length; i++) {
      const r = l[i];
      let a = o[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = o[i] = mn(o[i]), a.el = r.el), !n && a.patchFlag !== -2 && Fr(r, a)), a.type === ci && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = r.el), a.type === Jt && !a.el && (a.el = r.el);
    }
}
function ff(e) {
  const t = e.slice(), n = [0];
  let l, o, i, r, a;
  const s = e.length;
  for (l = 0; l < s; l++) {
    const c = e[l];
    if (c !== 0) {
      if (o = n[n.length - 1], e[o] < c) {
        t[l] = o, n.push(l);
        continue;
      }
      for (i = 0, r = n.length - 1; i < r; )
        a = i + r >> 1, e[n[a]] < c ? i = a + 1 : r = a;
      c < e[n[i]] && (i > 0 && (t[l] = n[i - 1]), n[i] = l);
    }
  }
  for (i = n.length, r = n[i - 1]; i-- > 0; )
    n[i] = r, r = t[r];
  return n;
}
function bu(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : bu(t);
}
function _a(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const pf = Symbol.for("v-scx"), vf = () => bn(pf);
function Yt(e, t) {
  return to(e, null, t);
}
function Mr(e, t) {
  return to(
    e,
    null,
    { flush: "post" }
  );
}
function wu(e, t) {
  return to(
    e,
    null,
    { flush: "sync" }
  );
}
function ue(e, t, n) {
  return to(e, t, n);
}
function to(e, t, n = Fe) {
  const { immediate: l, deep: o, flush: i, once: r } = n, a = st({}, n), s = t && l || !t && i !== "post";
  let c;
  if (zl) {
    if (i === "sync") {
      const f = vf();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!s) {
      const f = () => {
      };
      return f.stop = zt, f.resume = zt, f.pause = zt, f;
    }
  }
  const u = pt;
  a.call = (f, v, g) => Gt(f, u, v, g);
  let d = !1;
  i === "post" ? a.scheduler = (f) => {
    mt(f, u && u.suspense);
  } : i !== "sync" && (d = !0, a.scheduler = (f, v) => {
    v ? f() : Pr(f);
  }), a.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const p = $d(e, t, a);
  return zl && (c ? c.push(p) : s && p()), p;
}
function hf(e, t, n) {
  const l = this.proxy, o = Ge(e) ? e.includes(".") ? _u(l, e) : () => l[e] : e.bind(l, l);
  let i;
  ke(t) ? i = t : (i = t.handler, n = t);
  const r = no(this), a = to(o, i.bind(l), n);
  return r(), a;
}
function _u(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let o = 0; o < n.length && l; o++)
      l = l[n[o]];
    return l;
  };
}
function Ft(e, t, n = Fe) {
  const l = ot(), o = xt(t), i = dn(t), r = Cu(e, o), a = zs((s, c) => {
    let u, d = Fe, p;
    return wu(() => {
      const f = e[o];
      yt(u, f) && (u = f, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(f) {
        const v = n.set ? n.set(f) : f;
        if (!yt(v, u) && !(d !== Fe && yt(f, d)))
          return;
        const g = l.vnode.props;
        g && // check if parent has passed v-model
        (t in g || o in g || i in g) && (`onUpdate:${t}` in g || `onUpdate:${o}` in g || `onUpdate:${i}` in g) || (u = f, c()), l.emit(`update:${t}`, v), yt(f, v) && yt(f, d) && !yt(v, p) && c(), d = f, p = v;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? r || Fe : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Cu = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xt(t)}Modifiers`] || e[`${dn(t)}Modifiers`];
function mf(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || Fe;
  let o = n;
  const i = t.startsWith("update:"), r = i && Cu(l, t.slice(7));
  r && (r.trim && (o = n.map((u) => Ge(u) ? u.trim() : u)), r.number && (o = n.map(Ao)));
  let a, s = l[a = Tl(t)] || // also try camelCase event handler (#2249)
  l[a = Tl(xt(t))];
  !s && i && (s = l[a = Tl(dn(t))]), s && Gt(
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
    e.emitted[a] = !0, Gt(
      c,
      e,
      6,
      o
    );
  }
}
const gf = /* @__PURE__ */ new WeakMap();
function xu(e, t, n = !1) {
  const l = n ? gf : t.emitsCache, o = l.get(e);
  if (o !== void 0)
    return o;
  const i = e.emits;
  let r = {}, a = !1;
  if (!ke(e)) {
    const s = (c) => {
      const u = xu(c, t, !0);
      u && (a = !0, st(r, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !i && !a ? (Le(e) && l.set(e, null), null) : (ye(i) ? i.forEach((s) => r[s] = null) : st(r, i), Le(e) && l.set(e, r), r);
}
function ui(e, t) {
  return !e || !Go(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Me(e, t[0].toLowerCase() + t.slice(1)) || Me(e, dn(t)) || Me(e, t));
}
function Ca(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: o,
    propsOptions: [i],
    slots: r,
    attrs: a,
    emit: s,
    render: c,
    renderCache: u,
    props: d,
    data: p,
    setupState: f,
    ctx: v,
    inheritAttrs: g
  } = e, _ = Ro(e);
  let b, m;
  try {
    if (n.shapeFlag & 4) {
      const C = o || l, L = C;
      b = Kt(
        c.call(
          L,
          C,
          u,
          d,
          f,
          p,
          v
        )
      ), m = a;
    } else {
      const C = t;
      b = Kt(
        C.length > 1 ? C(
          d,
          { attrs: a, slots: r, emit: s }
        ) : C(
          d,
          null
        )
      ), m = t.props ? a : yf(a);
    }
  } catch (C) {
    Vl.length = 0, ni(C, e, 1), b = j(Jt);
  }
  let y = b;
  if (m && g !== !1) {
    const C = Object.keys(m), { shapeFlag: L } = y;
    C.length && L & 7 && (i && C.some(_r) && (m = bf(
      m,
      i
    )), y = Bn(y, m, !1, !0));
  }
  return n.dirs && (y = Bn(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && $r(y, n.transition), b = y, Ro(_), b;
}
const yf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Go(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, bf = (e, t) => {
  const n = {};
  for (const l in e)
    (!_r(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function wf(e, t, n) {
  const { props: l, children: o, component: i } = e, { props: r, children: a, patchFlag: s } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return l ? xa(l, r, c) : !!r;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const p = u[d];
        if (r[p] !== l[p] && !ui(c, p))
          return !0;
      }
    }
  } else
    return (o || a) && (!a || !a.$stable) ? !0 : l === r ? !1 : l ? r ? xa(l, r, c) : !0 : !!r;
  return !1;
}
function xa(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < l.length; o++) {
    const i = l[o];
    if (t[i] !== e[i] && !ui(n, i))
      return !0;
  }
  return !1;
}
function _f({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Su = (e) => e.__isSuspense;
function Cf(e, t) {
  t && t.pendingBranch ? ye(e) ? t.effects.push(...e) : t.effects.push(e) : Rd(e);
}
const ce = Symbol.for("v-fgt"), ci = Symbol.for("v-txt"), Jt = Symbol.for("v-cmt"), wo = Symbol.for("v-stc"), Vl = [];
let _t = null;
function w(e = !1) {
  Vl.push(_t = e ? null : []);
}
function xf() {
  Vl.pop(), _t = Vl[Vl.length - 1] || null;
}
let sl = 1;
function Mo(e, t = !1) {
  sl += e, e < 0 && _t && t && (_t.hasOnce = !0);
}
function ku(e) {
  return e.dynamicChildren = sl > 0 ? _t || nl : null, xf(), sl > 0 && _t && _t.push(e), e;
}
function E(e, t, n, l, o, i) {
  return ku(
    D(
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
function H(e, t, n, l, o) {
  return ku(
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
function Kl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Sl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ou = ({ key: e }) => e ?? null, _o = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ge(e) || tt(e) || ke(e) ? { i: at, r: e, k: t, f: !!n } : e : null);
function D(e, t = null, n = null, l = 0, o = null, i = e === ce ? 0 : 1, r = !1, a = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ou(t),
    ref: t && _o(t),
    scopeId: Zs,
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
    ctx: at
  };
  return a ? (Dr(s, n), i & 128 && e.normalize(s)) : n && (s.shapeFlag |= Ge(n) ? 8 : 16), sl > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  _t && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && _t.push(s), s;
}
const j = Sf;
function Sf(e, t = null, n = null, l = 0, o = null, i = !1) {
  if ((!e || e === ru) && (e = Jt), Kl(e)) {
    const a = Bn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Dr(a, n), sl > 0 && !i && _t && (a.shapeFlag & 6 ? _t[_t.indexOf(e)] = a : _t.push(a)), a.patchFlag = -2, a;
  }
  if (Rf(e) && (e = e.__vccOpts), t) {
    t = An(t);
    let { class: a, style: s } = t;
    a && !Ge(a) && (t.class = nt(a)), Le(s) && (Ar(s) && !ye(s) && (s = st({}, s)), t.style = Wt(s));
  }
  const r = Ge(e) ? 1 : Su(e) ? 128 : qd(e) ? 64 : Le(e) ? 4 : ke(e) ? 2 : 0;
  return D(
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
function An(e) {
  return e ? Ar(e) || pu(e) ? st({}, e) : e : null;
}
function Bn(e, t, n = !1, l = !1) {
  const { props: o, ref: i, patchFlag: r, children: a, transition: s } = e, c = t ? Oe(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Ou(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? ye(i) ? i.concat(_o(t)) : [i, _o(t)] : _o(t)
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
    patchFlag: t && e.type !== ce ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && Bn(e.ssContent),
    ssFallback: e.ssFallback && Bn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return s && l && $r(
    u,
    s.clone(u)
  ), u;
}
function Se(e = " ", t = 0) {
  return j(ci, null, e, t);
}
function kf(e, t) {
  const n = j(wo, null, e);
  return n.staticCount = t, n;
}
function J(e = "", t = !1) {
  return t ? (w(), H(Jt, null, e)) : j(Jt, null, e);
}
function Kt(e) {
  return e == null || typeof e == "boolean" ? j(Jt) : ye(e) ? j(
    ce,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Kl(e) ? mn(e) : j(ci, null, String(e));
}
function mn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Bn(e);
}
function Dr(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (ye(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), Dr(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !pu(t) ? t._ctx = at : o === 3 && at && (at.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ke(t) ? (t = { default: t, _ctx: at }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [Se(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Oe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const o in l)
      if (o === "class")
        t.class !== l.class && (t.class = nt([t.class, l.class]));
      else if (o === "style")
        t.style = Wt([t.style, l.style]);
      else if (Go(o)) {
        const i = t[o], r = l[o];
        r && i !== r && !(ye(i) && i.includes(r)) && (t[o] = i ? [].concat(i, r) : r);
      } else o !== "" && (t[o] = l[o]);
  }
  return t;
}
function Ut(e, t, n, l = null) {
  Gt(e, t, 7, [
    n,
    l
  ]);
}
const Of = cu();
let Ef = 0;
function Af(e, t, n) {
  const l = e.type, o = (t ? t.appContext : e.appContext) || Of, i = {
    uid: Ef++,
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
    scope: new Os(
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
    propsOptions: hu(l, o),
    emitsOptions: xu(l, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Fe,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: Fe,
    data: Fe,
    props: Fe,
    attrs: Fe,
    slots: Fe,
    refs: Fe,
    setupState: Fe,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = mf.bind(null, i), e.ce && e.ce(i), i;
}
let pt = null;
const ot = () => pt || at;
let Do, lr;
{
  const e = Xo(), t = (n, l) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(l), (i) => {
      o.length > 1 ? o.forEach((r) => r(i)) : o[0](i);
    };
  };
  Do = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => pt = n
  ), lr = t(
    "__VUE_SSR_SETTERS__",
    (n) => zl = n
  );
}
const no = (e) => {
  const t = pt;
  return Do(e), e.scope.on(), () => {
    e.scope.off(), Do(t);
  };
}, Sa = () => {
  pt && pt.scope.off(), Do(null);
};
function Eu(e) {
  return e.vnode.shapeFlag & 4;
}
let zl = !1;
function Pf(e, t = !1, n = !1) {
  t && lr(t);
  const { props: l, children: o } = e.vnode, i = Eu(e);
  nf(e, l, i, t), af(e, o, n || t);
  const r = i ? $f(e, t) : void 0;
  return t && lr(!1), r;
}
function $f(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, zd);
  const { setup: l } = n;
  if (l) {
    rn();
    const o = e.setupContext = l.length > 1 ? Pu(e) : null, i = no(e), r = eo(
      l,
      e,
      0,
      [
        e.props,
        o
      ]
    ), a = bs(r);
    if (an(), i(), (a || e.sp) && !il(e) && nu(e), a) {
      if (r.then(Sa, Sa), t)
        return r.then((s) => {
          ka(e, s);
        }).catch((s) => {
          ni(s, e, 0);
        });
      e.asyncDep = r;
    } else
      ka(e, r);
  } else
    Au(e);
}
function ka(e, t, n) {
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Le(t) && (e.setupState = Ks(t)), Au(e);
}
function Au(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || zt);
  {
    const o = no(e);
    rn();
    try {
      Yd(e);
    } finally {
      an(), o();
    }
  }
}
const If = {
  get(e, t) {
    return ft(e, "get", ""), e[t];
  }
};
function Pu(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, If),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function di(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ks(Xi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Dl)
        return Dl[n](e);
    },
    has(t, n) {
      return n in t || n in Dl;
    }
  })) : e.proxy;
}
function Tf(e, t = !0) {
  return ke(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Rf(e) {
  return ke(e) && "__vccOpts" in e;
}
const P = (e, t) => Ad(e, t, zl);
function Ct(e, t, n) {
  try {
    Mo(-1);
    const l = arguments.length;
    return l === 2 ? Le(t) && !ye(t) ? Kl(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && Kl(n) && (n = [n]), j(e, t, n));
  } finally {
    Mo(1);
  }
}
function Vr(e, t, n, l) {
  const o = n[l];
  if (o && qf(o, e))
    return o;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = l, n[l] = i;
}
function qf(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (yt(n[l], t[l]))
      return !1;
  return sl > 0 && _t && _t.push(e), !0;
}
const Ff = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let or;
const Oa = typeof window < "u" && window.trustedTypes;
if (Oa)
  try {
    or = /* @__PURE__ */ Oa.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const $u = or ? (e) => or.createHTML(e) : (e) => e, Mf = "http://www.w3.org/2000/svg", Df = "http://www.w3.org/1998/Math/MathML", en = typeof document < "u" ? document : null, Ea = en && /* @__PURE__ */ en.createElement("template"), Vf = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const o = t === "svg" ? en.createElementNS(Mf, e) : t === "mathml" ? en.createElementNS(Df, e) : n ? en.createElement(e, { is: n }) : en.createElement(e);
    return e === "select" && l && l.multiple != null && o.setAttribute("multiple", l.multiple), o;
  },
  createText: (e) => en.createTextNode(e),
  createComment: (e) => en.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => en.querySelector(e),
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
      Ea.innerHTML = $u(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Ea.content;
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
}, Lf = Symbol("_vtc");
function Bf(e, t, n) {
  const l = e[Lf];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Vo = Symbol("_vod"), Iu = Symbol("_vsh"), It = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Vo] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : kl(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), kl(e, !0), l.enter(e)) : l.leave(e, () => {
      kl(e, !1);
    }) : kl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    kl(e, t);
  }
};
function kl(e, t) {
  e.style.display = t ? e[Vo] : "none", e[Iu] = !t;
}
const Nf = Symbol(""), jf = /(?:^|;)\s*display\s*:/;
function Uf(e, t, n) {
  const l = e.style, o = Ge(n);
  let i = !1;
  if (n && !o) {
    if (t)
      if (Ge(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && Co(l, a, "");
        }
      else
        for (const r in t)
          n[r] == null && Co(l, r, "");
    for (const r in n)
      r === "display" && (i = !0), Co(l, r, n[r]);
  } else if (o) {
    if (t !== n) {
      const r = l[Nf];
      r && (n += ";" + r), l.cssText = n, i = jf.test(n);
    }
  } else t && e.removeAttribute("style");
  Vo in e && (e[Vo] = i ? l.display : "", e[Iu] && (l.display = "none"));
}
const Aa = /\s*!important$/;
function Co(e, t, n) {
  if (ye(n))
    n.forEach((l) => Co(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = Hf(e, t);
    Aa.test(n) ? e.setProperty(
      dn(l),
      n.replace(Aa, ""),
      "important"
    ) : e[l] = n;
  }
}
const Pa = ["Webkit", "Moz", "ms"], Pi = {};
function Hf(e, t) {
  const n = Pi[t];
  if (n)
    return n;
  let l = xt(t);
  if (l !== "filter" && l in e)
    return Pi[t] = l;
  l = Jo(l);
  for (let o = 0; o < Pa.length; o++) {
    const i = Pa[o] + l;
    if (i in e)
      return Pi[t] = i;
  }
  return t;
}
const $a = "http://www.w3.org/1999/xlink";
function Ia(e, t, n, l, o, i = Zc(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS($a, t.slice(6, t.length)) : e.setAttributeNS($a, t, n) : n == null || i && !xs(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Nt(n) ? String(n) : n
  );
}
function Ta(e, t, n, l, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? $u(n) : n);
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
    a === "boolean" ? n = xs(n) : n == null && a === "string" ? (n = "", r = !0) : a === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(o || t);
}
function ln(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function Kf(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Ra = Symbol("_vei");
function zf(e, t, n, l, o = null) {
  const i = e[Ra] || (e[Ra] = {}), r = i[t];
  if (l && r)
    r.value = l;
  else {
    const [a, s] = Wf(t);
    if (l) {
      const c = i[t] = Jf(
        l,
        o
      );
      ln(e, a, c, s);
    } else r && (Kf(e, a, r, s), i[t] = void 0);
  }
}
const qa = /(?:Once|Passive|Capture)$/;
function Wf(e) {
  let t;
  if (qa.test(e)) {
    t = {};
    let l;
    for (; l = e.match(qa); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : dn(e.slice(2)), t];
}
let $i = 0;
const Gf = /* @__PURE__ */ Promise.resolve(), Yf = () => $i || (Gf.then(() => $i = 0), $i = Date.now());
function Jf(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    Gt(
      Xf(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Yf(), n;
}
function Xf(e, t) {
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
const Fa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Zf = (e, t, n, l, o, i) => {
  const r = o === "svg";
  t === "class" ? Bf(e, l, r) : t === "style" ? Uf(e, n, l) : Go(t) ? _r(t) || zf(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Qf(e, t, l, r)) ? (Ta(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ia(e, t, l, r, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ge(l)) ? Ta(e, xt(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Ia(e, t, l, r));
};
function Qf(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Fa(t) && ke(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Fa(t) && Ge(n) ? !1 : t in e;
}
const kn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ye(t) ? (n) => yo(t, n) : t;
};
function ep(e) {
  e.target.composing = !0;
}
function Ma(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Rt = Symbol("_assign"), Wl = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, o) {
    e[Rt] = kn(o);
    const i = l || o.props && o.props.type === "number";
    ln(e, t ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), i && (a = Ao(a)), e[Rt](a);
    }), n && ln(e, "change", () => {
      e.value = e.value.trim();
    }), t || (ln(e, "compositionstart", ep), ln(e, "compositionend", Ma), ln(e, "change", Ma));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: o, number: i } }, r) {
    if (e[Rt] = kn(r), e.composing) return;
    const a = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ao(e.value) : e.value, s = t ?? "";
    a !== s && (document.activeElement === e && e.type !== "range" && (l && t === n || o && e.value.trim() === s) || (e.value = s));
  }
}, tp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Rt] = kn(n), ln(e, "change", () => {
      const l = e._modelValue, o = ul(e), i = e.checked, r = e[Rt];
      if (ye(l)) {
        const a = Sr(l, o), s = a !== -1;
        if (i && !s)
          r(l.concat(o));
        else if (!i && s) {
          const c = [...l];
          c.splice(a, 1), r(c);
        }
      } else if (vl(l)) {
        const a = new Set(l);
        i ? a.add(o) : a.delete(o), r(a);
      } else
        r(Tu(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Da,
  beforeUpdate(e, t, n) {
    e[Rt] = kn(n), Da(e, t, n);
  }
};
function Da(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let o;
  if (ye(t))
    o = Sr(t, l.props.value) > -1;
  else if (vl(t))
    o = t.has(l.props.value);
  else {
    if (t === n) return;
    o = Vn(t, Tu(e, !0));
  }
  e.checked !== o && (e.checked = o);
}
const np = {
  created(e, { value: t }, n) {
    e.checked = Vn(t, n.props.value), e[Rt] = kn(n), ln(e, "change", () => {
      e[Rt](ul(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Rt] = kn(l), t !== n && (e.checked = Vn(t, l.props.value));
  }
}, Ll = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const o = vl(t);
    ln(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (r) => r.selected).map(
        (r) => n ? Ao(ul(r)) : ul(r)
      );
      e[Rt](
        e.multiple ? o ? new Set(i) : i : i[0]
      ), e._assigning = !0, Ue(() => {
        e._assigning = !1;
      });
    }), e[Rt] = kn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Va(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Rt] = kn(n);
  },
  updated(e, { value: t }) {
    e._assigning || Va(e, t);
  }
};
function Va(e, t) {
  const n = e.multiple, l = ye(t);
  if (!(n && !l && !vl(t))) {
    for (let o = 0, i = e.options.length; o < i; o++) {
      const r = e.options[o], a = ul(r);
      if (n)
        if (l) {
          const s = typeof a;
          s === "string" || s === "number" ? r.selected = t.some((c) => String(c) === String(a)) : r.selected = Sr(t, a) > -1;
        } else
          r.selected = t.has(a);
      else if (Vn(ul(r), t)) {
        e.selectedIndex !== o && (e.selectedIndex = o);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function ul(e) {
  return "_value" in e ? e._value : e.value;
}
function Tu(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const lp = {
  created(e, t, n) {
    so(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    so(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    so(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    so(e, t, n, l, "updated");
  }
};
function op(e, t) {
  switch (e) {
    case "SELECT":
      return Ll;
    case "TEXTAREA":
      return Wl;
    default:
      switch (t) {
        case "checkbox":
          return tp;
        case "radio":
          return np;
        default:
          return Wl;
      }
  }
}
function so(e, t, n, l, o) {
  const r = op(
    e.tagName,
    n.props && n.props.type
  )[o];
  r && r(e, t, n, l);
}
const ip = ["ctrl", "shift", "alt", "meta"], rp = {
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
  exact: (e, t) => ip.some((n) => e[`${n}Key`] && !t.includes(n))
}, We = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((o, ...i) => {
    for (let r = 0; r < t.length; r++) {
      const a = rp[t[r]];
      if (a && a(o, t)) return;
    }
    return e(o, ...i);
  }));
}, ap = {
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
    const i = dn(o.key);
    if (t.some(
      (r) => r === i || ap[r] === i
    ))
      return e(o);
  }));
}, sp = /* @__PURE__ */ st({ patchProp: Zf }, Vf);
let La;
function up() {
  return La || (La = uf(sp));
}
const cp = ((...e) => {
  const t = up().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const o = fp(l);
    if (!o) return;
    const i = t._component;
    !ke(i) && !i.render && !i.template && (i.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const r = n(o, !1, dp(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), r;
  }, t;
});
function dp(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function fp(e) {
  return Ge(e) ? document.querySelector(e) : e;
}
const Ii = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
});
function ir(e) {
  return typeof e == "string" ? `'${e}'` : new vp().serialize(e);
}
const pp = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", uo = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[pp.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Ti(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let o = 0; o < n; o++) {
    const i = e.charCodeAt(o), r = t.charCodeAt(o);
    if (i === r) continue;
    const a = i < 128 && uo[i] ? uo[i] : i + 128, s = r < 128 && uo[r] ? uo[r] : r + 128;
    if (a !== s) return a < s ? -1 : 1;
    l === 0 && (l = i > r ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const vp = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      ra(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, o) {
      const i = typeof l, r = typeof o;
      return i === "string" && r === "string" ? Ti(l, o) : i === "number" && r === "number" ? l - o : Ti(this.serialize(l, !0), this.serialize(o, !0));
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
        const c = l.toJSON();
        return r + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const a = Object.keys(l).sort(Ti);
      let s = `${r}{`;
      for (let c = 0; c < a.length; c++) {
        const u = a[c];
        s += `${u}:${this.serialize(l[u])}`, c < a.length - 1 && (s += ",");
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
        const [s, c] = i[a];
        r += `${this.serialize(s, !0)}:${this.serialize(c)}`, a < i.length - 1 && (r += ",");
      }
      return r + "}";
    }
    $object(l) {
      let o = Cl(this, t).get(l);
      return o === void 0 && (Cl(this, t).set(l, `#${Cl(this, t).size}`), o = this.serializeObject(l), Cl(this, t).set(l, o)), o;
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
function wn(e, t) {
  return e === t || ir(e) === ir(t);
}
function hp(e, t, n) {
  const l = e.findIndex((a) => wn(a, t)), o = e.findIndex((a) => wn(a, n));
  if (l === -1 || o === -1) return [];
  const [i, r] = [l, o].sort((a, s) => a - s);
  return e.slice(i, r + 1);
}
function Ri(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const mp = "2.13.1";
function gp(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function yp(e, t) {
  return [(o) => {
    const i = bn(t, o);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (o) => (si(t, o), o)];
}
function bp(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${gp(t, n)}`);
  return yp(t, l);
}
function it(e, t) {
  return bp(mp, e, t);
}
function Lr(e) {
  return typeof e == "string" && !e.includes("-");
}
function Pn(e, t, n) {
  return !n && t !== "template" && Lr(t) ? e || void 0 : e;
}
const wp = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function Ru(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && Lr(e) && e !== "template" && !wp.includes(e) ? "true" : void 0;
}
function et() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Br(e, t, n) {
  const l = n.originalEvent.target, o = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && l.addEventListener(e, t, { once: !0 }), l.dispatchEvent(o);
}
function Dn(e) {
  return e == null;
}
function gn(e, t) {
  return Dn(e) ? !1 : Array.isArray(e) ? e.some((n) => wn(n, t)) : wn(e, t);
}
function fi(e, t) {
  return hl() ? (Ql(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function xo() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const r = () => t(i);
      return fi(r), { off: r };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((r) => r(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function _p(e) {
  let t = !1, n;
  const l = Es(!0);
  return ((...o) => (t || (n = l.run(() => e(...o)), t = !0), n));
}
const kt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Cp = (e) => typeof e < "u", xp = (e) => e != null, Sp = Object.prototype.toString, kp = (e) => Sp.call(e) === "[object Object]", Ba = /* @__PURE__ */ Op();
function Op() {
  var e, t, n;
  return kt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function So(e) {
  return Array.isArray(e) ? e : [e];
}
function Ep(e) {
  return ot();
}
// @__NO_SIDE_EFFECTS__
function Ap(e) {
  if (!kt) return e;
  let t = 0, n, l;
  const o = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...i) => (t += 1, l || (l = Es(!0), n = l.run(() => e(...i))), fi(o), n));
}
function qu(e, t = 1e4) {
  return zs((n, l) => {
    let o = Je(e), i;
    const r = () => setTimeout(() => {
      o = Je(e), l();
    }, Je(t));
    return fi(() => {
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
function Pp(e, t) {
  Ep() && qt(e, t);
}
function $p(e, t, n) {
  return ue(e, t, {
    ...n,
    immediate: !0
  });
}
const pi = kt ? window : void 0;
function Kn(e) {
  var t;
  const n = Je(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function Gl(...e) {
  const t = (l, o, i, r) => (l.addEventListener(o, i, r), () => l.removeEventListener(o, i, r)), n = P(() => {
    const l = So(Je(e[0])).filter((o) => o != null);
    return l.every((o) => typeof o != "string") ? l : void 0;
  });
  return $p(() => {
    var l, o;
    return [
      (l = (o = n.value) === null || o === void 0 ? void 0 : o.map((i) => Kn(i))) !== null && l !== void 0 ? l : [pi].filter((i) => i != null),
      So(Je(n.value ? e[1] : e[0])),
      So(h(n.value ? e[2] : e[1])),
      Je(n.value ? e[3] : e[2])
    ];
  }, ([l, o, i, r], a, s) => {
    if (!(l != null && l.length) || !(o != null && o.length) || !(i != null && i.length)) return;
    const c = kp(r) ? { ...r } : r, u = l.flatMap((d) => o.flatMap((p) => i.map((f) => t(d, p, f, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Fu() {
  const e = Et(!1), t = ot();
  return t && Xe(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Ip(e) {
  const t = /* @__PURE__ */ Fu();
  return P(() => (t.value, !!e()));
}
function Tp(e, t, n = {}) {
  const { window: l = pi, ...o } = n;
  let i;
  const r = /* @__PURE__ */ Ip(() => l && "MutationObserver" in l), a = () => {
    i && (i.disconnect(), i = void 0);
  }, s = ue(P(() => {
    const d = So(Je(e)).map(Kn).filter(xp);
    return new Set(d);
  }), (d) => {
    a(), r.value && d.size && (i = new MutationObserver(t), d.forEach((p) => i.observe(p, o)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => i == null ? void 0 : i.takeRecords(), u = () => {
    s(), a();
  };
  return fi(u), {
    isSupported: r,
    stop: u,
    takeRecords: c
  };
}
function Rp(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function qp(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: o = pi, eventName: i = "keydown", passive: r = !1, dedupe: a = !1 } = l, s = Rp(t);
  return Gl(o, i, (u) => {
    u.repeat && Je(a) || s(u) && n(u);
  }, r);
}
function Fp(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function sn(e, t, n, l = {}) {
  var o, i;
  const { clone: r = !1, passive: a = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = l, p = ot(), f = n || (p == null ? void 0 : p.emit) || (p == null || (o = p.$emit) === null || o === void 0 ? void 0 : o.bind(p)) || (p == null || (i = p.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(p == null ? void 0 : p.proxy));
  let v = s;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const g = (m) => r ? typeof r == "function" ? r(m) : Fp(m) : m, _ = () => Cp(e[t]) ? g(e[t]) : u, b = (m) => {
    d ? d(m) && f(v, m) : f(v, m);
  };
  if (a) {
    const m = q(_());
    let y = !1;
    return ue(() => e[t], (C) => {
      y || (y = !0, m.value = g(C), Ue(() => y = !1));
    }), ue(m, (C) => {
      !y && (C !== e[t] || c) && b(C);
    }, { deep: c }), m;
  } else return P({
    get() {
      return _();
    },
    set(m) {
      b(m);
    }
  });
}
function Nr(e) {
  return e ? e.flatMap((t) => t.type === ce ? Nr(t.children) : [t]) : [];
}
const Mp = /* @__PURE__ */ Object.freeze({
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
}), Dp = /\{(\w+)\}/g;
function Vp(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Dp, (l, o) => o in n ? String(n[o]) : l);
}
const Lp = (e, ...t) => Vp(e, Mp[e], t[0]), [gl, Iw] = /* @__PURE__ */ it("ConfigProvider"), Lo = /* @__PURE__ */ new WeakMap();
function Mu(e, t) {
  let n = Lo.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Lo.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Du(e, t) {
  const n = Lo.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Lo.delete(e), e.body.style.pointerEvents = n.original);
}
const Na = Symbol("useBodyScrollLock"), Bp = /* @__PURE__ */ Ap(() => {
  const e = q(/* @__PURE__ */ new Map()), t = q();
  let n, l, o = 0;
  const i = P(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), r = gl({ scrollBody: q(!0) });
  let a = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Du(document, Na), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: p, priority: f } of l) u.setProperty(d, p, f);
      l = void 0;
    }
    Ba && (a == null || a()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && l === void 0) {
      const { style: d } = document.documentElement;
      l = Np(d), d.overflow = "hidden";
    }
  };
  return ue(i, (u, d) => {
    var g;
    if (!kt) return;
    if (o++, !u) {
      d && s();
      return;
    }
    const p = o;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, v = ja(document.documentElement) || ja(document.body);
    if (f > 0) {
      const { style: _ } = document.body;
      n ?? (n = {
        paddingRight: _.paddingRight,
        marginRight: _.marginRight
      });
      const b = (g = r.scrollBody) == null ? void 0 : g.value;
      if (b) {
        const m = typeof b == "object" ? b : {}, { padding: y = m.margin !== !0, margin: C = !1 } = m, L = getComputedStyle(document.body), B = (O, A) => O === !0 ? `${(Number.parseFloat(A) || 0) + f}px` : typeof O == "number" ? `${O}px` : String(O), N = y === !1 ? void 0 : B(y, L.paddingRight), $ = C === !1 ? void 0 : B(C, L.marginRight);
        N !== void 0 && (_.paddingRight = N), $ !== void 0 && (_.marginRight = $);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(v);
    }
    if (Ba) {
      let _;
      const b = Gl(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (y) => {
        const C = y.touches[0];
        _ = y.type === "touchstart" && y.touches.length === 1 ? {
          identifier: C.identifier,
          x: C.clientX,
          y: C.clientY
        } : void 0;
      }, { passive: !0 }), m = Gl(document, "touchmove", (y) => {
        const C = y.touches[0];
        _ && y.touches.length === 1 && C.identifier === _.identifier && Math.hypot(C.clientX - _.x, C.clientY - _.y) <= 0.01 || (_ = void 0, Up(y));
      }, { passive: !1 });
      a = () => {
        b(), m();
      };
    }
    Ue(() => {
      !i.value || p !== o || (Mu(document, Na), c(v));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function jr(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Bp();
  n.value.set(t, e ?? !1);
  const l = P({
    get: () => n.value.get(t) ?? !1,
    set: (o) => n.value.set(t, o)
  });
  return Pp(() => {
    n.value.delete(t);
  }), l;
}
function Np(e) {
  const t = (l) => ({
    property: l,
    value: e.getPropertyValue(l),
    priority: e.getPropertyPriority(l)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: l }) => l);
  return n.length ? n : [t("overflow")].filter(({ value: l }) => l);
}
const jp = /\bsize\b/;
function ja(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || jp.test(n ?? "") || !!l && l !== "visible";
}
function Vu(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Vu(n);
  }
}
function Up(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Vu(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Hp = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Kp = /android/i;
function zp() {
  return typeof navigator < "u" && Kp.test(navigator.userAgent);
}
function Lu(e) {
  const t = q(!1), n = q(!0), l = q(!1), o = P(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function r(s) {
    s.data && (Hp.test(s.data) ? (n.value = !0, l.value = !0) : zp() && !l.value && (n.value = !1));
  }
  function a(s) {
    Ue(() => {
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
function Ur(e) {
  const t = gl({ dir: q("ltr") });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function vi(e) {
  const t = ot(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((o) => {
    l[Tl(xt(o))] = (...i) => e(o, ...i);
  }), l;
}
const Ua = /^[\x20-\x7E]*$/, rr = new RegExp("\\p{M}", "gu"), Wp = /[\p{P}\s]/u, Gp = new RegExp("\\p{Decimal_Number}{2}", "u");
function Ha(e, t) {
  if (t != null && t.ignorePunctuation && Wp.test(e) || t != null && t.numeric && Gp.test(e)) return !0;
  if (Ua.test(e)) return !1;
  const n = e.normalize("NFD").replace(rr, "");
  return n.length !== e.length || !Ua.test(n);
}
function Yp(e) {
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
    return (s, c) => {
      const u = i(s, c);
      return u === 0 ? 0 : r(s, c) || u;
    };
  });
  function o(i, r, a) {
    if (r.length === 0) return !0;
    i = i.normalize("NFC"), r = r.normalize("NFC");
    const s = n.value.compare;
    if (i[a](r)) return !0;
    if (!i.length) return !1;
    const c = Math.min(i.length, r.length), u = i.length - c, d = a === "endsWith" ? u : 0, p = a === "startsWith" ? 0 : u;
    for (let m = d; m <= p; m++) if (s(i.slice(m, m + c), r) === 0) return !0;
    const f = t.value;
    if (!Ha(i, f) && !Ha(r, f)) return !1;
    const v = [0];
    for (const m of i) v.push(v.at(-1) + m.length);
    const g = l.value, _ = a === "startsWith" ? 1 : v.length - 1, b = a !== "startsWith" && i.search(rr) < 0 && r.search(rr) < 0;
    for (let m = 0; m < _; m++) {
      const y = v[m], C = i.slice(y, v[m + 1]);
      if (b && m + 1 < _ && s(C, "") === 0) {
        if (a === "includes" && s(C, r) === 0) return !0;
        continue;
      }
      const L = g(i.slice(y), r);
      if (L === 0) return !0;
      if (a === "endsWith" || m + 2 === v.length) continue;
      const B = g(C, r);
      if (B === 0) return !0;
      if (B > 0 || L < 0) continue;
      let N = m + 2, $ = v.length - 2;
      for (; N <= $; ) {
        const O = Math.floor((N + $) / 2), A = g(i.slice(y, v[O]), r);
        if (A === 0) return !0;
        A < 0 ? N = O + 1 : $ = O - 1;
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
let qi = 0;
function Jp(e = !0) {
  Yt((t) => {
    if (!kt || !Je(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Bo()), document.body.insertAdjacentElement("beforeend", n[1] ?? Bo()), qi++, t(() => {
      qi === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), qi--;
    });
  });
}
function Bo(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Hr(e) {
  return P(() => {
    var t;
    return Je(e) ? !!((t = Kn(e)) != null && t.closest("form")) : !0;
  });
}
function Bu(e, t) {
  if (!t.default) return null;
  const n = Nr(t.default()), l = n.findIndex((s) => s.type !== Jt);
  if (l === -1) return n;
  const o = n[l], i = o.props ? Oe(e, o.props) : e;
  i !== e && delete i.ref;
  const r = Bn({
    ...o,
    props: {}
  }, i);
  r.props.disabled === !1 && Lr(r.type) && (r.props.disabled = void 0);
  const a = Ru(r.type, r.props);
  return a && (r.props["aria-disabled"] = a), n.length === 1 ? r : (n[l] = r, n);
}
const Ka = /* @__PURE__ */ he({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = ot();
    return () => Bu(e, t);
  }
}), Xp = [
  "area",
  "img",
  "input"
];
function ar(e) {
  return !!e && typeof e == "object" && (!!e.template || ar(e.extends) || Array.isArray(e.mixins) && e.mixins.some(ar));
}
function Zp(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : ar(t);
}
const Qp = /^[a-z][\w.-]*$/i, ev = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, tv = /[_.]/;
function nv(e) {
  return !Qp.test(e) || ev.test(e) ? !1 : e.includes("-") || !tv.test(e);
}
function lv(e) {
  return typeof e == "string" ? !nv(e) : Zp(e);
}
const Pe = /* @__PURE__ */ he({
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
    const { attrs: t, slots: n } = ot(), l = Ie(e);
    return () => {
      const o = l.as;
      if (l.asChild || o === "template") return Bu(t, n);
      if (typeof o == "string" && Xp.includes(o)) return Ct(o, t);
      const r = lv(o) ? "div" : o, a = Ru(r, t);
      return Ct(r, a ? {
        ...t,
        "aria-disabled": a
      } : t, { default: n.default });
    };
  }
});
function Nu(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return Kn(e);
}
function On() {
  const e = q(), t = P(() => Nu(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Te() {
  const e = ot(), t = q(), n = P(() => r());
  function l() {
    var v;
    i((v = t.value) == null ? void 0 : v.$), n.value !== r() && _d(t);
  }
  Ln(l);
  let o;
  function i(v) {
    var g;
    for (; v; v = (g = v.subTree) == null ? void 0 : g.component)
      v.type === Pe && !v.props.asChild && v.props.as !== "template" || (o ?? (o = /* @__PURE__ */ new WeakSet()), o.has(v) || (o.add(v), Ln(l, v)));
  }
  function r() {
    return Nu(t.value);
  }
  if (!kt) return {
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
    let g = 0;
    for (const _ in v) if (d[g++] !== _) return !1;
    return g === d.length;
  }
  function f(v) {
    if (v && v === c && v.$.exposed === u && v.$.vnode.el && p(u)) {
      t.value = v;
      return;
    }
    const g = !v || "$el" in v && !(v.$ ? v.$.vnode.el : v.$el);
    if (t.value = g ? null : v, c = void 0, u = void 0, d = [], g) {
      e.exposed = s, n.value;
      return;
    }
    if (i(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const _ = v.$.exposed;
      let b = s;
      for (const m in _) {
        d.push(m), b === s && (b = Object.defineProperties({}, Object.getOwnPropertyDescriptors(s)));
        const y = Object.getOwnPropertyDescriptor(s, m);
        Object.defineProperty(b, m, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var B, N;
            const C = t.value, L = C instanceof Element || (B = C == null ? void 0 : C.$) == null ? void 0 : B.exposed;
            return L && m in L ? L[m] : (N = y == null ? void 0 : y.get) == null ? void 0 : N.call(y);
          }
        });
      }
      e.exposed = b, c = v, u = _;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function ju(e) {
  const t = ot(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((r, a) => {
    const s = (t == null ? void 0 : t.type.props[a]).default;
    return s !== void 0 && (r[a] = s), r;
  }, {}), l = [];
  let o;
  if (t) {
    const r = o = Et(0);
    ii(() => {
      let a = 0;
      for (const s in t.vnode.props) if (l[a++] !== s) {
        r.value++;
        return;
      }
      a !== l.length && r.value++;
    });
  }
  const i = Od(e);
  return P(() => {
    o == null || o.value;
    const r = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(a).forEach((s) => {
      l.push(s), r[xt(s)] = a[s];
    }), Object.keys({
      ...n,
      ...r
    }).reduce((s, c) => (i.value[c] !== void 0 && (s[c] = i.value[c]), s), {});
  });
}
function ov(e, t) {
  const n = ju(e), l = t ? vi(t) : {};
  return P(() => ({
    ...n.value,
    ...l
  }));
}
function Uu() {
  var t, n;
  const e = (n = (t = ot()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const Fi = Symbol.for("reka-ui:agent"), on = globalThis[Fi] || (globalThis[Fi] = {});
function yl(e, t, n, l, o) {
  var i;
  (i = on.root) == null || i.call(on, e, t, n, l, o);
}
function Hu(e, t, n, l) {
  var o;
  (o = on.item) == null || o.call(on, e, t, n, l);
}
var iv = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Xn = /* @__PURE__ */ new WeakMap(), co = /* @__PURE__ */ new WeakMap(), fo = {}, Mi = 0, Ku = function(e) {
  return e && (e.host || Ku(e.parentNode));
}, rv = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = Ku(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, av = function(e, t, n, l) {
  var o = rv(t, Array.isArray(e) ? e : [e]);
  fo[n] || (fo[n] = /* @__PURE__ */ new WeakMap());
  var i = fo[n], r = [], a = /* @__PURE__ */ new Set(), s = new Set(o), c = function(d) {
    !d || a.has(d) || (a.add(d), c(d.parentNode));
  };
  o.forEach(c);
  var u = function(d) {
    !d || s.has(d) || Array.prototype.forEach.call(d.children, function(p) {
      if (a.has(p))
        u(p);
      else
        try {
          var f = p.getAttribute(l), v = f !== null && f !== "false", g = (Xn.get(p) || 0) + 1, _ = (i.get(p) || 0) + 1;
          Xn.set(p, g), i.set(p, _), r.push(p), g === 1 && v && co.set(p, !0), _ === 1 && p.setAttribute(n, "true"), v || p.setAttribute(l, "true");
        } catch (b) {
          console.error("aria-hidden: cannot operate on ", p, b);
        }
    });
  };
  return u(t), a.clear(), Mi++, function() {
    r.forEach(function(d) {
      var p = Xn.get(d) - 1, f = i.get(d) - 1;
      Xn.set(d, p), i.set(d, f), p || (co.has(d) || d.removeAttribute(l), co.delete(d)), f || d.removeAttribute(n);
    }), Mi--, Mi || (Xn = /* @__PURE__ */ new WeakMap(), Xn = /* @__PURE__ */ new WeakMap(), co = /* @__PURE__ */ new WeakMap(), fo = {});
  };
}, sv = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var l = Array.from(Array.isArray(e) ? e : [e]), o = iv(e);
  return o ? (l.push.apply(l, Array.from(o.querySelectorAll("[aria-live], script"))), av(l, o, n, "aria-hidden")) : function() {
    return null;
  };
};
function uv(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  ue(() => Kn(e), async (l, o, i) => {
    var s;
    if (n(), !l) return;
    let r = !1;
    if (i(() => {
      r = !0;
    }), await Ue(), await Ue(), r) return;
    let a = !1;
    try {
      a = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    a || ((s = on.hiding) == null || s.call(on), t = sv(l));
  }, { flush: "sync" }), qt(n);
}
function un(e, t = "reka") {
  const n = gl({ useId: void 0 }), l = n.useId ? n.useId() : li();
  return t ? `${t}-${l}` : l;
}
function cv() {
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
const sr = /* @__PURE__ */ new WeakMap();
function dv(e, t, n) {
  let l = sr.get(e);
  l || sr.set(e, l = {});
  let o = l[t];
  if (o) return o;
  if (o = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: Et()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let r = i == null ? void 0 : i.value;
    const a = i != null && i.get ? () => i.get.call(e) : () => r, { types: s, id: c } = o;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = ot(), d = a();
        return u && s.has(u.type) ? d : c.value || d;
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
function za(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function zu(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Wa(e) {
  return e.provides;
}
function fv(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = Wa(n);
    if (!(n.parent && l === Wa(n.parent)) && Object.getOwnPropertySymbols(l).some((o) => l[o] === t))
      return n;
  }
}
function $l(e, t) {
  if (e) {
    if (e.component)
      t(e.component), $l(e.component.subTree, t);
    else if (e.suspense)
      $l(e.suspense.activeBranch, t), $l(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) $l(n, t);
  }
}
function pv(e, t) {
  var l;
  const n = fv(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), $l(n.subTree, (o) => {
    var i;
    o !== e && !o.isUnmounted && o.update && ((i = o.proxy) == null || i.$forceUpdate());
  }));
}
function Wu(e) {
  var l, o;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((o = e.subTree.props) == null ? void 0 : o.id) ? n : void 0;
}
function Ga(e, t, n, l, o, i) {
  var d;
  const r = !((d = sr.get(t)) != null && d[n]), a = dv(t, n, l);
  a.types.add(e.type);
  const s = () => {
    const p = o && Wu(e) || zu(e);
    p ? a.claims.set(e, p) : a.claims.delete(e), za(a);
  };
  s(), r && l && pv(e, t);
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
    i ? Xe(p, e) : p(), Ln(p, e);
  } else ii(s, e);
  qt(() => {
    c == null || c.disconnect(), a.claims.delete(e), za(a);
  }, e);
}
function Gu(e, t, n = !0) {
  const l = ot();
  if (!l) return;
  const o = !!l.props.asChild;
  zu(l) ? Ga(l, e, t, n, o, !0) : o && Xe(() => {
    Wu(l) && Ga(l, e, t, n, !0, !1);
  });
}
function vv(e) {
  const t = q(), n = P(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), l = P(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let o;
  return Xe(() => {
    const i = Kn(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, o = new ResizeObserver((r) => {
      if (!Array.isArray(r) || !r.length) return;
      const a = r[0];
      let s, c;
      if ("borderBoxSize" in a) {
        const u = a.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        s = d.inlineSize, c = d.blockSize;
      } else
        s = i.offsetWidth, c = i.offsetHeight;
      t.value = {
        width: s,
        height: c
      };
    }), o.observe(i, { box: "border-box" })) : t.value = void 0;
  }), At(() => {
    o == null || o.disconnect(), o = void 0;
  }), {
    width: n,
    height: l
  };
}
function hv(e, t) {
  const n = q(e);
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
function zn() {
  var e;
  return ((e = gl(null)) == null ? void 0 : e.translate) ?? Lp;
}
const Ya = /* @__PURE__ */ new WeakMap();
function Yu(e) {
  let t = Ya.get(e);
  return t || (t = q(0), Ya.set(e, t)), t;
}
function Ju(e, t) {
  for (const n of t) {
    const l = q(e[n]);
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
function mv(e, t, n) {
  const l = ai();
  let o = l.id;
  typeof o == "string" && o ? e.triggerId = o : e.triggerId, ii(() => {
    l.id !== o && (o = l.id, typeof o == "string" && o && (e.triggerId = o));
  });
  const i = () => {
    var a;
    const r = (a = t.value) == null ? void 0 : a.id;
    r && r !== e.triggerId && (e.triggerId = r);
  };
  Xe(i), Ln(i);
}
function Xu(e, t) {
  mv({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), gv(e, t);
}
function gv(e, t) {
  ue(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Zu(e, t) {
  const n = Yu(e), l = ot();
  let o = !1;
  const i = (p) => {
    p !== o && (o = p, n.value += p ? 1 : -1);
  };
  let r = !1;
  const a = () => {
    const p = t.value;
    return !!p && (r ? p.isConnected : !!p.parentNode);
  };
  let s, c;
  const u = () => {
    var f;
    if (s ?? (s = new MutationObserver(() => {
      var v;
      a() ? !r && t.value.parentNode !== c && u() : (i(!1), r ? s.disconnect() : (v = l.proxy) == null || v.$forceUpdate());
    })), s.disconnect(), r) {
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
    i(a()), u();
  };
  iu(() => {
    for (let p = l.parent; p && !r; p = p.parent) r = !!p.isDeactivated;
    i(!r);
  }), Xe(d), ue(t, d, { flush: "post" }), Ir(() => {
    r = !1, d();
  }), Tr(() => {
    r = !0, d();
  }), qt(() => {
    s == null || s.disconnect(), i(!1);
  });
}
function Qu(e, t = e) {
  const n = Yu(t);
  return P(() => n.value > 0 && e.contentId || void 0);
}
function yv(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function bv(e) {
  const t = qu("", 1e3), n = (i, r, a) => (t.value = t.value + i, _v(r, t.value, a, yv));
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
function wv(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function _v(e, t, n, l = String) {
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, r = n ? e.indexOf(n) : -1;
  let a = wv(e, Math.max(r, 0));
  i.length === 1 && (a = a.filter((u) => u !== n));
  const c = a.find((u) => l(u).toLowerCase().startsWith(i.toLowerCase()));
  return c !== n ? c : void 0;
}
function Cv(e, t) {
  var m;
  const n = q(), l = q("none"), o = q(e), i = e.value ? "mounted" : "unmounted";
  let r;
  const a = ((m = t.value) == null ? void 0 : m.ownerDocument.defaultView) ?? pi, { state: s, dispatch: c } = hv(i, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (y) => {
    var C;
    if (kt) {
      const L = new CustomEvent(y, {
        bubbles: !1,
        cancelable: !1
      });
      (C = t.value) == null || C.dispatchEvent(L);
    }
  };
  let d = !1;
  const p = () => {
    u("enter"), Ol(t.value) === "none" && u("after-enter");
  };
  ue(e, async (y, C) => {
    var B;
    const L = C !== y;
    if (await Ue(), L) {
      d = !1;
      const N = l.value, $ = Ol(t.value);
      y ? (c("MOUNT"), t.value ? p() : d = !0) : $ === "none" || $ === "undefined" || ((B = n.value) == null ? void 0 : B.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : C && N !== $ ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (y) => {
    if (y.target !== t.value) return;
    const C = Ol(t.value), L = C.includes(CSS.escape(y.animationName)), B = s.value === "mounted" ? "enter" : "leave";
    if (L && (u(`after-${B}`), c("ANIMATION_END"), !o.value)) {
      const N = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", r = a == null ? void 0 : a.setTimeout(() => {
        var $;
        (($ = t.value) == null ? void 0 : $.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = N);
      });
    }
    C === "none" && c("ANIMATION_END");
  }, v = (y) => {
    y.target === t.value && (l.value = Ol(t.value));
  }, g = ue(t, (y, C, L) => {
    y ? (n.value = getComputedStyle(y), y.addEventListener("animationstart", v), y.addEventListener("animationcancel", f), y.addEventListener("animationend", f), L(() => {
      n.value = void 0, r !== void 0 && (a == null || a.clearTimeout(r)), y.removeEventListener("animationstart", v), y.removeEventListener("animationcancel", f), y.removeEventListener("animationend", f);
    }), d && (d = !1, p())) : c("ANIMATION_END");
  }, { immediate: !0 }), _ = ue(s, (y) => {
    l.value = y === "mounted" ? Ol(t.value) : "none";
  });
  return At(() => {
    g(), _(), r !== void 0 && (a == null || a.clearTimeout(r));
  }), { isPresent: P(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function Ol(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var lo = /* @__PURE__ */ he({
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
    const { present: l, forceMount: o } = En(e), i = q(), { isPresent: r } = Cv(l, i);
    n({ present: r });
    let a = t.default({ present: r.value });
    a = Nr(a || []);
    const s = ot();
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
    return () => o.value || l.value || r.value ? Ct(t.default({ present: r.value })[0], { ref: (u) => {
      const d = Kn(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? i.value = d.firstElementChild : i.value = d), d) : (i.value = void 0, d);
    } }) : null;
  }
});
function ec(e) {
  const t = Object.keys(e), n = hl(), l = Et(0);
  let o = !1;
  function i() {
    if (o = !0, !kt || n && !n.active) return;
    const r = () => ue(t.map((a) => e[a]), () => {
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
      let s = !1, c;
      Object.defineProperty(r, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, c = e[a](), o || i()), c;
        }
      });
    }
    return r;
  };
}
const [pn, xv] = /* @__PURE__ */ it("DialogRoot");
var Sv = /* @__PURE__ */ he({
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
    const n = e, o = /* @__PURE__ */ sn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = q(), r = q(), a = q(!1), { modal: s, unmountOnHide: c } = En(n), u = pn(null), d = q(0);
    let p;
    if (u) {
      const v = Symbol("nestedDialog");
      ue([o, d], ([g, _]) => u.onNestedOpenChange(v, _ + (g ? 1 : 0)), { immediate: !0 }), qt(() => u.onNestedOpenChange(v, 0));
    }
    const f = xv(Ju({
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
      triggerElement: i,
      contentElement: r,
      overlayPresent: a,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (v, g) => {
        p ?? (p = /* @__PURE__ */ new Map()), g > 0 ? p.set(v, g) : p.delete(v);
        let _ = 0;
        for (const b of p.values()) _ += b;
        d.value = _;
      }
    }, ["contentId"]));
    return yl("dialog", f, n), (v, g) => oe(v.$slots, "default", {
      open: h(o),
      close: () => o.value = !1
    });
  }
}), kv = Sv, Ov = /* @__PURE__ */ he({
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
    Te();
    const n = pn();
    return (l, o) => (w(), H(h(Pe), Oe(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: o[0] || (o[0] = (i) => h(n).onOpenChange(!1))
    }), {
      default: I(() => [oe(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Ev = Ov;
const Av = "kept", Zn = (e) => e.arg === Av, tc = (e) => ({
  ...e,
  transition: null
}), Ja = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : tc(e);
}, nc = {
  name: "show",
  beforeMount(e, t, n, l) {
    Zn(t) && It.beforeMount(e, t, Ja(n), l);
  },
  mounted(e, t, n, l) {
    Zn(t) && It.mounted(e, t, Ja(n), l);
  },
  updated(e, t, n, l) {
    var i;
    const o = ((i = l.dirs) == null ? void 0 : i.some((r) => r.dir === nc && Zn(r))) ?? !1;
    Zn(t) ? o ? It.updated(e, t, n, l) : It.beforeMount(e, t, tc(n), null) : o && It.updated(e, {
      ...t,
      value: !0
    }, n, l);
  },
  beforeUnmount(e, t, n, l) {
    Zn(t) && It.beforeUnmount(e, t, n, l);
  },
  getSSRProps(e) {
    return Zn(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, Di = "focusScope.autoFocusOnMount", Vi = "focusScope.autoFocusOnUnmount", Xa = {
  bubbles: !1,
  cancelable: !0
}, ur = /* @__PURE__ */ new WeakMap();
function cl(e) {
  var o;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = ur.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (o = l == null ? void 0 : l.shadowRoot) != null && o.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let i = l; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let r = ur.get(i); r; r = r.parent) if (r === n) return !1;
  }
  return !0;
}
function ko(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Pv(e, { select: t = !1 } = {}) {
  const n = et();
  for (const l of e)
    if (gt(l, { select: t }), et() !== n) return !0;
}
function Za(e, t = cr(e)) {
  const n = fr(t, e), l = fr([...t].reverse(), e);
  return [n, l];
}
function cr(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const o = l.tagName === "INPUT" && l.type === "hidden";
    return $v(l) || l.hidden || o ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return Iv(t, e).sort((l, o) => l.tabIndex === o.tabIndex ? 0 : l.tabIndex === 0 ? 1 : o.tabIndex === 0 ? -1 : l.tabIndex - o.tabIndex);
}
function $v(e) {
  return !!e.disabled || e.matches(":disabled");
}
function dl(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function dr(e, t) {
  return dl(e) && dl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Iv(e, t) {
  const n = e.filter((o) => dl(o) && o.checked && o.name !== "" && !Kr(o, { upTo: t }));
  if (!n.length) return e;
  const l = et();
  return e.filter((o) => !dl(o) || o === l || n.includes(o) || !n.some((i) => dr(i, o)));
}
function Tv(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((o) => dr(o, t)));
  const l = dl(t) ? [t] : [];
  return e.filter((o, i) => !dl(o) || o.name === "" ? i > n : Kr(o, {}) || !o.checked && l.some((r) => dr(r, o)) ? !1 : (l.push(o), i > n));
}
function fr(e, t) {
  for (const n of e) if (!Kr(n, { upTo: t })) return n;
}
function Kr(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Rv(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function gt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = et();
    e.focus({ preventScroll: !0 }), e !== n && Rv(e) && t && e.select();
  }
}
const Dt = /* @__PURE__ */ ml({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), qv = "dismissableLayer.pointerDownOutside", Fv = "dismissableLayer.focusOutside";
function Mv(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function lc(e, t) {
  if (!Mv(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Dt.layersRoot].some((r) => r.contains(t) && !r.contains(e)))
    return !1;
  const o = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || o.indexOf(l) < o.indexOf(n)));
}
function Dv(e, t, n = !0, l = () => !0) {
  const o = q(!1), i = q(() => {
  }), r = /* @__PURE__ */ new WeakMap();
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
  return Yt((p) => {
    var m;
    if (!kt || !Je(n)) return;
    const f = ((m = t == null ? void 0 : t.value) == null ? void 0 : m.ownerDocument) ?? globalThis.document, v = () => u(), g = (y) => {
      a && u(), r.set(y, l());
    }, _ = async (y) => {
      const C = y.target;
      if (!(!(t != null && t.value) || !C)) {
        if (!(r.get(y) ?? l())) {
          f.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (lc(t.value, C)) {
          f.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (y.target && !o.value) {
          let N = function() {
            Br(qv, e, B);
          };
          var L = N;
          const B = { originalEvent: y };
          if (y.pointerType === "touch") {
            f.removeEventListener("click", i.value), i.value = () => {
              N(), u();
            }, f.addEventListener("click", i.value, { once: !0 }), a = !0, c();
            let $;
            const O = () => {
              window.clearTimeout($), $ = window.setTimeout(u);
            };
            f.addEventListener("click", O, !0), c = () => {
              window.clearTimeout($), f.removeEventListener("click", O, !0), c = () => {
              };
            };
          } else N();
        } else f.removeEventListener("click", i.value);
        o.value = !1;
      }
    }, b = window.setTimeout(() => {
      f.addEventListener("pointerdown", g, !0), f.addEventListener("pointerdown", _), f.addEventListener("pointercancel", v, !0);
    }, 0);
    p(() => {
      window.clearTimeout(b), f.removeEventListener("pointerdown", g, !0), f.removeEventListener("pointerdown", _), f.removeEventListener("pointercancel", v, !0), f.removeEventListener("click", i.value), a = !1, s = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      Je(n) && (o.value = !0);
    },
    runAfterTouchPress: d
  };
}
function Vv(e, t, n = !0) {
  const l = q(!1);
  return Yt((o) => {
    var a;
    if (!kt || !Je(n)) return;
    const i = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, r = async (s) => {
      if (!(t != null && t.value)) return;
      await Ue(), await Ue();
      const c = s.target;
      !t.value || !c || lc(t.value, c) || s.target && !l.value && Br(Fv, e, { originalEvent: s });
    };
    i.addEventListener("focusin", r), o(() => i.removeEventListener("focusin", r));
  }), {
    onFocusCapture: () => {
      Je(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      Je(n) && (l.value = !1);
    }
  };
}
var Lv = /* @__PURE__ */ he({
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
    const n = e, l = t, o = P(() => n.present && !n.exiting), { forwardRef: i, currentElement: r } = Te(), a = P(() => {
      var f;
      return ((f = r.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), s = P(() => [...Dt.layersRoot].filter((f) => f.ownerDocument === a.value)), c = P(() => [...Dt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === a.value)), u = P(() => {
      let f = -1;
      return s.value.forEach((v, g) => {
        c.value.includes(v) && (f = g);
      }), !!r.value && s.value.indexOf(r.value) >= f;
    }), d = Dv(async (f) => {
      const v = [...Dt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || v || (l("pointerDownOutside", f), l("interactOutside", f), await Ue(), f.defaultPrevented || l("dismiss"));
    }, r, () => o.value, () => u.value), p = Vv((f) => d.runAfterTouchPress(() => {
      const v = [...Dt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || v || (l("focusOutside", f), l("interactOutside", f), f.defaultPrevented || l("dismiss"));
    }), r);
    return Gl(r, "focus", p.onFocusCapture, { capture: !0 }), Gl(r, "blur", p.onBlurCapture, { capture: !0 }), qp("Escape", (f) => {
      !o.value || !r.value || s.value.at(-1) !== r.value || (l("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), l("dismiss")));
    }, { target: () => {
      var f;
      return ((f = a.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), ue([
      r,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, v, g], _, b) => {
      if (!(!f || !g) && v) {
        const m = f.ownerDocument;
        Mu(m, f), Dt.layersWithOutsidePointerEventsDisabled.add(f), b(() => {
          Dt.layersWithOutsidePointerEventsDisabled.delete(f), Du(m, f);
        });
      }
    }, { immediate: !0 }), ue([r, o], ([f, v], g, _) => {
      !f || !v || (Dt.layersRoot.add(f), _(() => {
        Dt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Yt((f) => {
      f(() => {
        r.value && (Dt.layersRoot.delete(r.value), Dt.layersWithOutsidePointerEventsDisabled.delete(r.value));
      });
    }), (f, v) => (w(), H(h(Pe), {
      ref: h(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Wt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: h(d).onPointerDownCapture
    }, {
      default: I(() => [oe(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), oc = Lv;
const Bv = /* @__PURE__ */ _p(() => q([]));
function Nv() {
  const e = Bv();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = Qa(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = Qa(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function Qa(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const es = Symbol("FocusScopeNode");
var jv = /* @__PURE__ */ he({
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
    const n = e, l = t, { currentRef: o, currentElement: i } = Te(), r = q(null), a = Nv(), s = { parent: bn(es, void 0) };
    si(es, s), ue(i, (v) => {
      v && ur.set(v, s);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ ml({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const v = i.value, g = r.value;
      if (!n.trapped || u.paused || !v || g === null) return;
      const _ = et();
      if (_ && ko(v, _)) {
        r.value = _;
        return;
      }
      v.contains(g) || gt(v);
    }
    Yt((v) => {
      var we, xe;
      if (!kt) return;
      const g = i.value;
      if (!n.trapped) return;
      const _ = (g == null ? void 0 : g.ownerDocument) ?? document, b = g ? g.getRootNode() : _;
      let m = [], y;
      function C() {
        m.forEach((ie) => ie.remove()), m = [];
      }
      function L() {
        const ie = et();
        u.paused || !g || m.length || (ie == null ? void 0 : ie.tagName) !== "IFRAME" || !ko(g, ie) || (r.value ?? (r.value = ie), m = [Bo("data-reka-focus-scope-guard"), Bo("data-reka-focus-scope-guard")], g.before(m[0]), g.after(m[1]));
      }
      c = () => u.paused ? C() : L();
      function B() {
        clearTimeout(y), y = setTimeout(L, 0);
      }
      function N(ie) {
        const _e = ie.target, se = m.indexOf(_e);
        if (C(), !(u.paused || !g))
          if (se !== -1 && n.loop) {
            const [W, T] = Za(g);
            r.value = (se === 0 ? T : W) ?? r.value, gt(r.value, { select: !0 });
          } else g.contains(_e) ? r.value = _e : gt(r.value, { select: !0 });
      }
      function $(ie) {
        if (u.paused || !g) return;
        const _e = ie.relatedTarget;
        _e !== null && (g.contains(_e) || gt(r.value, { select: !0 }));
      }
      function O(ie) {
        ie.some((_e) => _e.removedNodes.length > 0) && d();
      }
      function A(ie) {
        if (u.paused || !g) return;
        const _e = ie.composedPath()[0];
        ko(g, _e) || gt(r.value, { select: !0 });
      }
      b.addEventListener("focusin", N), b.addEventListener("focusout", $), b !== _ && _.addEventListener("focusin", A), (we = _.defaultView) == null || we.addEventListener("blur", B), ((xe = et()) == null ? void 0 : xe.tagName) === "IFRAME" && B();
      const de = new MutationObserver(O);
      g && de.observe(g, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var ie;
        b.removeEventListener("focusin", N), b.removeEventListener("focusout", $), b !== _ && _.removeEventListener("focusin", A), (ie = _.defaultView) == null || ie.removeEventListener("blur", B), clearTimeout(y), c = void 0, C(), de.disconnect();
      });
    });
    function p(v, g) {
      const _ = new CustomEvent(Di, Xa), b = (m) => l("mountAutoFocus", m);
      v.addEventListener(Di, b), v.dispatchEvent(_), v.removeEventListener(Di, b), _.defaultPrevented || (Pv(cr(v), { select: !0 }), et() === g && gt(v));
    }
    Yt(async (v) => {
      const g = i.value;
      let _ = !1;
      if (v(() => {
        _ = !0;
      }), await Ue(), !g || _) return;
      n.present !== !1 && a.add(u);
      const b = et();
      !g.contains(b) && n.present !== !1 && p(g, b), v(() => {
        const y = new CustomEvent(Vi, Xa), C = (L) => {
          l("unmountAutoFocus", L);
        };
        g.addEventListener(Vi, C), s.focusLeftAtUnmount = cl(g), g.dispatchEvent(y), g.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !y.defaultPrevented && !cl(g) && gt(b ?? document.body, { select: !0 }), g.removeEventListener(Vi, C), a.remove(u), g.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), ue(() => n.present, async (v, g) => {
      if (!kt) return;
      if (v === !1 && g === !0) {
        a.remove(u);
        return;
      }
      if (v !== !0 || g !== !1) return;
      a.add(u), await Ue();
      const _ = i.value;
      if (!_) return;
      const b = et();
      _.contains(b) || p(_, b);
    });
    function f(v) {
      if (!n.loop && !n.trapped || u.paused || v.defaultPrevented) return;
      const g = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, _ = et();
      if (g && _) {
        const b = v.currentTarget, m = cr(b), [y, C] = Za(b, m);
        if (!(y && C))
          _ === b && v.preventDefault();
        else {
          const B = v.shiftKey ? [...m].reverse() : m;
          fr(Tv(B, _), b) || (v.preventDefault(), n.loop && gt(v.shiftKey ? C : y, { select: !0 }));
        }
      }
    }
    return (v, g) => (w(), H(h(Pe), {
      ref_key: "currentRef",
      ref: o,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: I(() => [oe(v.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), ic = jv;
function Uv(e) {
  return e ? "open" : "closed";
}
const rc = /* @__PURE__ */ new WeakMap(), Hv = /* @__PURE__ */ new WeakSet();
function Kv(e, t) {
  if (Hv.delete(e)) return;
  const n = et();
  n && t && ko(t, n) || rc.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function ac(e) {
  return rc.get(e) ?? void 0;
}
function No(e) {
  return [ac(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var zv = /* @__PURE__ */ he({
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
    const n = e, l = t, o = pn(), { forwardRef: i, currentElement: r } = Te();
    return Xu(o, r), Zu(o, r), o.titleId || (o.titleId = un(void 0, "reka-dialog-title")), o.descriptionId || (o.descriptionId = un(void 0, "reka-dialog-description")), Xe(() => {
      o.contentElement = r;
    }), ue(o.open, (a) => {
      a && kt && Kv(o, r.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), At(() => {
      o.contentElement === r && (o.contentElement = Et());
    }), (a, s) => (w(), H(h(ic), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => l("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => l("closeAutoFocus", c))
    }, {
      default: I(() => [j(h(oc), Oe({
        id: h(o).contentId,
        ref: h(i),
        as: e.as,
        "as-child": e.asChild,
        present: h(o).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": h(o).descriptionId,
        "aria-labelledby": h(o).titleId,
        "data-state": h(Uv)(h(o).open.value),
        "data-nested-dialog-open": h(o).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": h(o).nestedOpenDialogCount.value }
      }, a.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => h(o).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => l("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => l("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => l("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => l("pointerDownOutside", c))
      }), {
        default: I(() => [oe(a.$slots, "default")]),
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
}), sc = zv, Wv = /* @__PURE__ */ he({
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
    const n = e, l = t, o = pn(), i = jr(!1);
    ue([
      () => n.present,
      o.overlayPresent,
      o.open
    ], ([d, p, f]) => {
      d ? p ? i.value = !0 : f && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const r = vi(l), { forwardRef: a, currentElement: s } = Te(), c = P(() => o.open.value && n.present ? s.value : void 0);
    uv(c);
    const u = P(() => {
      const { present: d, ...p } = n;
      return p;
    });
    return ue(() => n.present, (d, p) => {
      !d && p && !cl(o.contentElement.value ?? null) && gt(No(o));
    }), (d, p) => (w(), H(sc, Oe({
      ...u.value,
      ...h(r)
    }, {
      ref: h(a),
      present: e.present,
      "trap-focus": h(o).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: p[0] || (p[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), h(cl)(f.target) || h(gt)(h(No)(h(o))));
      }),
      onPointerDownOutside: p[1] || (p[1] = (f) => {
        const v = f.detail.originalEvent, g = v.button === 0 && v.ctrlKey === !0;
        (v.button === 2 || g) && f.preventDefault();
      }),
      onFocusOutside: p[2] || (p[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: I(() => [oe(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), Gv = Wv, Yv = /* @__PURE__ */ he({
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
    const n = e, o = vi(t);
    Te();
    const i = pn(), r = q(!1), a = q(!1), s = P(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return ue(() => n.present, (c, u) => {
      !c && u && (!r.value && !cl(i.contentElement.value ?? null) && gt(No(i)), r.value = !1, a.value = !1);
    }), (c, u) => (w(), H(sc, Oe({
      ...s.value,
      ...h(o)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!r.value && !h(cl)(d.target) && h(gt)(h(No)(h(i))), d.preventDefault()), r.value = !1, a.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (r.value = !0, d.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const p = d.target;
        [h(i).triggerElement.value, h(ac)(h(i))].some((v) => v == null ? void 0 : v.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && a.value && d.preventDefault();
      })
    }), {
      default: I(() => [oe(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Jv = Yv, Xv = /* @__PURE__ */ he({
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
    const n = e, l = t, o = pn(), i = vi(l), { forwardRef: r } = Te(), a = P(() => n.forceMount || !o.unmountOnHide.value), s = P(() => !n.forceMount && !o.unmountOnHide.value), c = P(() => s.value ? "kept" : null), u = P(() => o.modal.value ? Gv : Jv);
    return (d, p) => (w(), H(h(lo), {
      present: h(o).open.value,
      "force-mount": a.value
    }, {
      default: I(({ present: f }) => [wt((w(), H(ri(u.value), Oe({
        ref: h(r),
        present: a.value ? f : !0
      }, {
        ...n,
        ...h(i),
        ...d.$attrs
      }), {
        default: I(() => [oe(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        h(nc),
        s.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Zv = Xv, Qv = /* @__PURE__ */ he({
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
    const t = e, n = pn(), l = jr(t.present);
    return ue(() => t.present, (o) => l.value = o), ue(() => t.present || n.open.value, (o) => n.overlayPresent.value = o, { immediate: !0 }), qt(() => n.overlayPresent.value = !1), Te(), (o, i) => (w(), H(h(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": h(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = We(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: I(() => [oe(o.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), eh = Qv, th = /* @__PURE__ */ he({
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
    const t = e, n = pn(), { forwardRef: l } = Te(), o = P(() => t.forceMount || !n.unmountOnHide.value);
    return (i, r) => {
      var a;
      return (a = h(n)) != null && a.modal.value ? (w(), H(h(lo), {
        key: 0,
        present: h(n).open.value,
        "force-mount": o.value
      }, {
        default: I(({ present: s }) => [wt(j(eh, Oe(i.$attrs, {
          ref: h(l),
          as: e.as,
          "as-child": e.asChild,
          present: o.value ? s : !0
        }), {
          default: I(() => [oe(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[It, e.forceMount || h(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : J("v-if", !0);
    };
  }
}), nh = th, lh = /* @__PURE__ */ he({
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
    const t = e, n = gl({}), l = P(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), o = /* @__PURE__ */ Fu();
    return yl("portal", t, t), (i, r) => h(o) || e.forceMount ? (w(), H(Md, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [oe(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : J("v-if", !0);
  }
}), uc = lh, oh = /* @__PURE__ */ he({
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
    return (n, l) => (w(), H(h(uc), Hn(An(t)), {
      default: I(() => [oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ih = oh, rh = /* @__PURE__ */ he({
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
    const t = e, n = pn();
    return Gu(n, "titleId"), Te(), (l, o) => (w(), H(h(Pe), Oe(t, { id: h(n).titleId }), {
      default: I(() => [oe(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), ts = rh;
const hi = "data-reka-collection-item", cc = `[${hi}]`, pr = "data-disabled";
function ah(e) {
  return e.getAttribute(pr) !== "";
}
function sh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(hi) || n.querySelector(cc))) return !0;
  }
  return !1;
}
function uh(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let ns, po = !1;
function ch(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== ns && (ns = t, po = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), o = new t(() => {
      });
      o.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const i = o.takeRecords();
      o.disconnect(), po = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      po = !1;
    }
  return po ? t : void 0;
}
function dh(e, t) {
  let n = null, l = [], o = null, i = !1, r = null, a, s = null;
  function c() {
    n = null, o = null, l = [];
  }
  function u() {
    if (c(), s) {
      try {
        r.disconnect();
      } catch {
      }
      s = null;
    }
  }
  function d(g) {
    for (let _ = 0; _ < g.length; _++) {
      const b = g[_];
      if (b.type === "attributes") {
        if (b.attributeName === pr) {
          o = null;
          continue;
        }
      } else if (!sh(b.addedNodes) && !uh(b.removedNodes)) continue;
      c();
      return;
    }
  }
  function p(g) {
    const _ = Ie(e.value), b = g.querySelectorAll(cc), m = [];
    for (let y = 0; y < b.length; y++) _.has(b[y]) && m.push(b[y]);
    if (i = m.length === _.size, i) l = m;
    else {
      const y = new Set(m);
      l = [];
      for (const C of _.keys()) y.has(C) || l.push(C);
      for (let C = 0; C < m.length; C++) l.push(m[C]);
    }
    n = l.map((y) => /* @__PURE__ */ ml(_.get(y))), o = null;
  }
  function f() {
    const g = [];
    for (let _ = 0; _ < l.length; _++) ah(l[_]) && g.push(n[_]);
    return g;
  }
  function v(g = !1) {
    const _ = t.value;
    if (!_)
      return s && u(), [];
    const b = e.value.size, m = ch(_);
    if (!m) {
      s && u(), p(_);
      const y = g ? n : f();
      return c(), y;
    }
    if (s !== _ || a !== m)
      u(), a !== m && (r = new m(d), a = m), r.observe(_, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [hi, pr]
      }), s = _;
    else {
      const y = r.takeRecords();
      y.length && d(y);
    }
    return (!n || n.length !== b) && p(_), g ? n.slice() : i ? (o ?? (o = f())).slice() : f();
  }
  return {
    getItems: v,
    invalidate: c,
    reset: u
  };
}
function dc() {
  const e = q(/* @__PURE__ */ new Map()), t = q(), n = dh(e, t), l = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, o = /* @__PURE__ */ he({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = On();
      return ue(f, () => {
        t.value = f.value, n.reset();
      }), qt(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => Ct(Ka, {
        ref: p,
        ...d
      }, u);
    }
  });
  function i(c, u) {
    let d;
    function p() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function f() {
      const v = c.value ?? void 0;
      v !== d && (p(), v && (d = Xi(v), e.value.set(d, {
        ref: v,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Xe(f), Ln(f), qt(p);
  }
  const r = /* @__PURE__ */ he({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = On();
      return Yt((v) => {
        if (f.value) {
          const g = Xi(f.value);
          e.value.set(g, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), v(() => {
            e.value.delete(g), n.invalidate();
          });
        }
      }), () => Ct(Ka, {
        ...d,
        [hi]: "",
        ref: p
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
function fh(e) {
  return bn(`${e}CollectionProvider`) ?? dc();
}
function zr(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let o;
  if (n) {
    o = dc(), si(l, o);
    const { order: d } = o;
    Ql(d.reset);
  } else o = fh(t);
  const { getItems: i, getItem: r, reactiveItems: a, itemMapSize: s, CollectionSlot: c, CollectionItem: u } = o.api;
  return {
    getItems: i,
    getItem: r,
    reactiveItems: a,
    itemMapSize: s,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const ls = /* @__PURE__ */ new Set();
var fc = class {
  constructor(e, t) {
    $t(this, "strong");
    $t(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    $t(this, "current");
    /** Tracked by readers that hold no cell. */
    $t(this, "currentRef");
    $t(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    $t(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    $t(this, "updating", !1);
    $t(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = Et(e), this.activeRef = Et(this.isActive(e));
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
      ref: Et(this.matches(this.current, e)),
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
      const n = t ?? ls, l = e ?? ls;
      for (const o of n) l.has(o) || this.flip(o, !1);
      for (const o of l) n.has(o) || this.flip(o, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function ph(e) {
  return pc(new fc(!1), e);
}
function pc(e, t, n) {
  const l = hl();
  return e.pending = () => {
    let o = !1;
    const i = () => ue(t, (r) => {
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
var vc = class {
  constructor(e) {
    $t(this, "key");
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
function vh(e, t) {
  const n = new vc(e);
  return hl() && Ql(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var hh = /* @__PURE__ */ he({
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
    return (l, o) => (w(), H(h(Pe), {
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
      default: I(() => [oe(l.$slots, "default")]),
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
}), mh = hh, gh = /* @__PURE__ */ he({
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
    const t = e, { primitiveElement: n, currentElement: l } = On(), o = P(() => t.checked ?? t.value);
    return ue(o, (i, r) => {
      if (!l.value) return;
      const a = l.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && i !== r) {
        const p = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(a, i ?? ""), a.dispatchEvent(p), a.dispatchEvent(f);
      }
    }, { flush: "post" }), (i, r) => (w(), H(mh, Oe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), os = gh, yh = /* @__PURE__ */ he({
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
    return (o, i) => n.value ? (w(), H(os, Oe({ key: e.name }, {
      ...t,
      ...o.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (w(!0), E(ce, { key: 1 }, Ve(l.value, (r) => (w(), H(os, Oe({ key: r.name }, { ref_for: !0 }, {
      ...t,
      ...o.$attrs
    }, {
      name: r.name,
      value: r.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Wr = yh;
function Oo(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => el(l, t, n)) : el(e, t, n);
}
function el(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : wn(e, t);
}
const bh = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Eo(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!bh.has(l) || n && !yn(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [i, r] of e) if (!Eo(i, t, n) || !Eo(r, t, n)) return !1;
    return !0;
  }
  const o = l === "[object Object]" ? Object.values(e) : e;
  for (const i of o) if (!Eo(i, t, n)) return !1;
  return !0;
}
function is(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !yn(e)) return;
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
      return Eo(e, /* @__PURE__ */ new Set(), n) ? `h:${ir(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var wh = class {
  constructor(e, t) {
    $t(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    $t(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !kt) return;
    const n = this.selector = new fc(!0);
    pc(n, () => this.modelKeys(), (o) => {
      this.keyed.value = o !== null;
    });
    const l = n.pending;
    n.pending = () => {
      l(), this.keyed = Et(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const l = is(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new vc(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Oo(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Oo(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = is(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), Oo(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const _h = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Ch(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function xh(e, t, n) {
  const l = Ch(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return _h[l];
}
const [mi, Sh] = /* @__PURE__ */ it("ListboxRoot"), [kh, hc] = /* @__PURE__ */ it("ListboxHighlightScroll");
var Oh = /* @__PURE__ */ he({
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
    const l = e, o = n, { multiple: i, max: r, highlightOnHover: a, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: p } = En(l), { getItems: f, getItem: v } = zr({ isProvider: !0 }), { handleTypeaheadSearch: g } = bv(), { primitiveElement: _, currentElement: b } = On(), m = cv(), y = Ur(p), C = kh(null);
    hc({
      suppressHighlightScroll: q(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const L = Hr(b), B = q(), N = q(!1), $ = q(!0), O = /* @__PURE__ */ sn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (i.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), A = new wh(() => O.value, l.by), de = ec({ modelValue: () => O.value });
    function we(V) {
      return !i.value || !r.value || V.length <= r.value ? !1 : (o("invalid", V[r.value]), !0);
    }
    function xe(V) {
      if (l.multiple) {
        const X = Array.isArray(O.value) ? [...O.value] : [], ne = X.findIndex((fe) => el(fe, V, l.by));
        if (l.selectionBehavior === "toggle" && ne === -1 && we([...X, V])) return !1;
        N.value = !0, l.selectionBehavior === "toggle" ? (ne === -1 ? X.push(V) : X.splice(ne, 1), O.value = X) : (O.value = [V], B.value = V);
      } else
        N.value = !0, l.selectionBehavior === "toggle" && el(O.value, V, l.by) ? O.value = void 0 : O.value = V;
      return setTimeout(() => {
        N.value = !1;
      }, 1), !0;
    }
    const ie = q(null), _e = ph(() => ie.value), se = q(null), W = q(!1), T = q(!1);
    let Z = 0, U;
    const be = /* @__PURE__ */ xo(), Ee = /* @__PURE__ */ xo(), Qe = /* @__PURE__ */ xo();
    function Re() {
      return f().map((V) => V.ref);
    }
    function $e(V, X = !0, ne) {
      if (!V) return;
      ie.value = V;
      const fe = (C == null ? void 0 : C.suppressHighlightScroll.value) ?? !1;
      (ne ?? $.value) && (fe ? ie.value.focus({ preventScroll: !0 }) : ie.value.focus()), fe ? C == null || C.onHighlightScrollRequest(X ? () => {
        const Ae = ie.value;
        Ae != null && Ae.isConnected && Ae.scrollIntoView({ block: "nearest" });
      } : void 0) : X && ie.value.scrollIntoView({ block: "nearest" });
      const ge = v(V);
      o("highlight", ge);
    }
    function ze() {
      Z++, U = void 0;
    }
    function ae(V) {
      var F;
      if (Z !== V) return;
      const X = U;
      if (!X || X.token !== V) return;
      U = void 0;
      const ne = b.value, fe = et(), ge = !fe || fe === document.body || fe === document.documentElement, Ae = !!X.activeElement && X.selectedElement.contains(X.activeElement);
      if (W.value || u.value || !$.value || !(ne != null && ne.isConnected) || !ge || !Ae || X.selectedElement.isConnected || ie.value && ie.value !== X.selectedElement) return;
      const qe = f(), Ke = X.candidates.findIndex((k) => k.ref === X.selectedElement);
      if (Ke === -1) return;
      (se.value === X.selectedElement || !((F = se.value) != null && F.isConnected)) && (se.value = null);
      const ut = (k) => {
        const pe = qe.find((ct) => el(ct.value, k.value, l.by));
        return pe != null && pe.ref.isConnected ? pe : void 0;
      }, Ne = [...X.candidates.slice(Ke + 1), ...X.candidates.slice(0, Ke).reverse()];
      let M;
      for (const k of Ne) {
        const pe = ut(k);
        if (pe) {
          M = pe;
          break;
        }
      }
      M && $e(M.ref);
    }
    function Be(V, X) {
      const ne = ++Z;
      U = void 0;
      const fe = et(), ge = !!fe && V.contains(fe), Ae = ge && !W.value && !u.value && $.value && (V != null && V.isConnected) ? f(!0) : [], qe = ge && Ae.some((ut) => ut.ref === V) ? {
        token: ne,
        selectedElement: V,
        candidates: Ae.map((ut) => ({
          ref: ut.ref,
          value: ut.value
        })),
        activeElement: fe
      } : void 0;
      if (!X()) {
        Z === ne && (U = void 0, $e(V));
        return;
      }
      if (Z !== ne) return;
      const Ke = et() !== fe;
      Ke || $e(V), qe && !Ke && Z === ne && (U = qe, Ue(() => ae(ne)));
    }
    function De(V, X = {}) {
      const ne = X.focus === !1 ? !1 : void 0;
      if (W.value) Qe.trigger({
        value: V,
        focus: ne
      });
      else {
        const fe = f().find((ge) => el(ge.value, V, l.by));
        fe && $e(fe.ref, !0, ne);
      }
    }
    function Ze(V) {
      if (ie.value && ie.value.isConnected) {
        if (V.ctrlKey || V.metaKey || V.altKey) return;
        V.preventDefault(), V.stopPropagation(), T.value || ie.value.click();
      }
    }
    function lt(V) {
      if ($.value) {
        if (N.value = !0, W.value) Ee.trigger(V);
        else {
          const X = V.altKey || V.ctrlKey || V.metaKey;
          if (X && V.key === "a" && i.value) {
            const ne = f(), fe = ne.map((Ae) => Ae.value);
            V.preventDefault(), we(fe) || (O.value = [...fe]);
            const ge = ne.at(-1);
            ge && $e(ge.ref);
          } else if (!X && V.key.length === 1) {
            const ne = g(V.key, f());
            ne && $e(ne);
          }
        }
        setTimeout(() => {
          N.value = !1;
        }, 1);
      }
    }
    function x() {
      T.value = !0;
    }
    function S() {
      Ue(() => {
        T.value = !1;
      });
    }
    function R() {
      Ue(() => {
        const V = new KeyboardEvent("keydown", { key: "PageUp" });
        ee(V);
      });
    }
    function G(V) {
      ze();
      const X = ie.value;
      X != null && X.isConnected && (se.value = X), ie.value = null, o("leave", V);
    }
    async function K(V) {
      const X = V.relatedTarget || V.target;
      await Ue();
      const ne = b.value;
      ie.value && ne && !ne.contains(X) && !ne.contains(et()) && G(V);
    }
    function z(V) {
      var ne, fe;
      ze();
      const X = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((ne = V.currentTarget) == null || ne.dispatchEvent(X), o("entryFocus", X), !X.defaultPrevented)
        if (se.value) $e(se.value);
        else {
          const ge = (fe = Re()) == null ? void 0 : fe[0];
          $e(ge);
        }
    }
    function re(V) {
      const X = f(!0).map((Ae) => Ae.ref), ne = V === "next" ? X.at(-1) : X[0];
      if (!ne) return !1;
      const fe = Number(ne.getAttribute("aria-posinset")), ge = Number(ne.getAttribute("aria-setsize"));
      return V === "next" ? fe === ge : fe === 1;
    }
    function ee(V) {
      const X = xh(V, c.value, y.value);
      if (!X) return;
      let ne = Re();
      if (ie.value) {
        if (X === "last") ne.reverse();
        else if (X === "prev" || X === "next") {
          X === "prev" && ne.reverse();
          const fe = ne.indexOf(ie.value), ge = s.value && fe === ne.length - 1;
          if (ge && W.value) {
            if (re(X)) {
              const Ae = X === "next" ? m.HOME : m.END;
              return Ee.trigger(new KeyboardEvent("keydown", {
                key: Ae,
                shiftKey: V.shiftKey
              }));
            }
            ne = [];
          } else ne = ge ? ne.slice(0, 1) : ne.slice(fe + 1);
        }
        te(V, ne[0]);
      }
      if (ne.length) {
        const fe = !ie.value && X === "prev" ? ne.length - 1 : 0;
        $e(ne[fe]);
      }
      if (W.value) return Ee.trigger(V);
    }
    function te(V, X) {
      var fe, ge, Ae;
      if (!(W.value || l.selectionBehavior !== "replace" || !i.value || !Array.isArray(O.value) || (V.altKey || V.ctrlKey || V.metaKey) && !V.shiftKey) && V.shiftKey) {
        const qe = f().filter((Ne) => Ne.ref.dataset.disabled !== "");
        let Ke = (fe = qe.find((Ne) => Ne.ref === X)) == null ? void 0 : fe.value;
        if (V.key === m.END ? Ke = (ge = qe.at(-1)) == null ? void 0 : ge.value : V.key === m.HOME && (Ke = (Ae = qe[0]) == null ? void 0 : Ae.value), Ke === void 0 || B.value === void 0) return;
        const ut = hp(qe.map((Ne) => Ne.value), B.value, Ke);
        we(ut) || (O.value = ut);
      }
    }
    function Y(V, X = !0) {
      return me(V, X, !1);
    }
    async function me(V, X, ne, fe) {
      if (kt && (await Ue(), !(fe != null && fe())))
        if (W.value) be.trigger({
          event: V,
          scroll: X,
          keepFocus: ne,
          isStale: fe
        });
        else {
          const ge = Re(), Ae = ge.find((Ke) => Ke.dataset.state === "checked"), qe = X ? void 0 : !1;
          Ae ? $e(Ae, X, qe) : ge.length && $e(ge[0], X, qe);
        }
    }
    let le = !1, ve = 0;
    ue(O, () => {
      var V;
      if (!N.value) {
        const X = le;
        le = !0;
        const ne = X && !!l.keepFocusOnValueChange && !((V = b.value) != null && V.contains(et())), fe = l.keepFocusOnValueChange ? ++ve : void 0, ge = fe === void 0 ? void 0 : () => fe !== ve;
        Ue(() => {
          ge != null && ge() || me(void 0, X && !ne, ne, ge);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: ie,
      highlightItem: De,
      highlightFirstItem: R,
      highlightSelected: Y,
      getItems: f
    });
    const Ce = Sh({
      modelValue: O,
      onValueChange: xe,
      onSelection: Be,
      multiple: i,
      max: r,
      exceedsMax: we,
      orientation: c,
      dir: y,
      disabled: u,
      highlightOnHover: a,
      loop: s,
      highlightedElement: ie,
      highlight: _e,
      selection: A,
      isVirtual: W,
      virtualFocusHook: be,
      virtualKeydownHook: Ee,
      virtualHighlightHook: Qe,
      by: l.by,
      firstValue: B,
      selectionBehavior: d,
      focusable: $,
      onLeave: G,
      onEnter: z,
      changeHighlight: $e,
      onKeydownEnter: Ze,
      onKeydownNavigation: ee,
      onKeydownTypeAhead: lt,
      onCompositionStart: x,
      onCompositionEnd: S,
      highlightFirstItem: R
    });
    return yl("listbox", Ce, l, b), (V, X) => (w(), H(h(Pe), {
      ref_key: "primitiveElement",
      ref: _,
      as: e.as,
      "as-child": e.asChild,
      dir: h(y),
      "data-disabled": h(u) ? "" : void 0,
      onPointerleave: G,
      onFocusout: K
    }, {
      default: I(() => [oe(V.$slots, "default", Hn(An(h(de)()))), h(L) && e.name ? (w(), H(h(Wr), {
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
      ])) : J("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Eh = Oh, Ah = /* @__PURE__ */ he({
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
    const { CollectionSlot: t } = zr(), n = mi(), l = qu(!1, 10), o = P(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, r) => (w(), H(h(t), null, {
      default: I(() => [j(h(Pe), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: o.value,
        "aria-orientation": h(n).orientation.value,
        "aria-multiselectable": !!h(n).multiple.value,
        "data-orientation": h(n).orientation.value,
        onMousedown: r[0] || (r[0] = We((a) => l.value = !0, ["left"])),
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
        default: I(() => [oe(i.$slots, "default")]),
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
}), Ph = Ah, $h = /* @__PURE__ */ he({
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
    const n = e, o = /* @__PURE__ */ sn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = mi(), { primitiveElement: r, currentElement: a } = On(), s = P(() => n.disabled || i.disabled.value || !1), c = q();
    wu(() => {
      var y;
      return c.value = (y = i.highlightedElement.value) == null ? void 0 : y.id;
    }), Xe(() => {
      i.focusable.value = !1, setTimeout(() => {
        var y;
        n.autoFocus && ((y = a.value) == null || y.focus());
      }, 1);
    }), At(() => {
      i.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: p, handleCompositionUpdate: f, handleCompositionEnd: v } = Lu((y) => {
      o.value = y.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function g() {
      i.onCompositionStart(), p();
    }
    function _(y) {
      d.value || (o.value = y.target.value, i.highlightFirstItem());
    }
    function b(y) {
      u.value || (y.preventDefault(), i.onKeydownNavigation(y));
    }
    function m(y) {
      u.value || i.onKeydownEnter(y);
    }
    return (y, C) => (w(), H(h(Pe), {
      ref_key: "primitiveElement",
      ref: r,
      as: e.as,
      "as-child": e.asChild,
      value: h(o),
      disabled: s.value ? "" : void 0,
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [vt(b, [
        "down",
        "up",
        "home",
        "end"
      ]), vt(m, ["enter"])],
      onInput: _,
      onCompositionstart: g,
      onCompositionupdate: h(f),
      onCompositionend: h(v)
    }, {
      default: I(() => [oe(y.$slots, "default", { modelValue: h(o) })]),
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
}), Ih = $h;
const [Tw, Th] = /* @__PURE__ */ it("ListboxGroup");
var Rh = /* @__PURE__ */ he({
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
    const t = e, n = Th({ id: un(void 0, "reka-listbox-group") });
    return (l, o) => (w(), H(h(Pe), Oe({ role: "group" }, t, { "aria-labelledby": h(n).id }), {
      default: I(() => [oe(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), qh = Rh;
const Fh = "listbox.select", [Mh, Dh] = /* @__PURE__ */ it("ListboxItem");
var Vh = /* @__PURE__ */ he({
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
    const n = e, l = t, o = un(void 0, "reka-listbox-item"), { CollectionItem: i } = zr(), { forwardRef: r, currentElement: a } = Te(), s = mi();
    Hu(s, n, a);
    const c = P(s.highlight ? vh(s.highlight, () => a.value) : () => a.value != null && a.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && Ql(() => d.release());
    const p = P(() => u ? u.isSelected(n.value, d) : Oo(s.modelValue.value, n.value, s.by)), f = P(() => s.disabled.value || n.disabled);
    qt(() => {
      !s.isVirtual.value && s.highlightedElement.value === a.value && (s.highlightedElement.value = null);
    });
    async function v(_) {
      if (l("select", _), _ != null && _.defaultPrevented) return;
      const b = a.value;
      b && !f.value && _ && s.onSelection(b, () => s.onValueChange(n.value));
    }
    function g(_) {
      const b = {
        originalEvent: _,
        value: n.value
      };
      Br(Fh, v, b);
    }
    return Dh({ isSelected: p }), (_, b) => (w(), H(h(i), { value: e.value }, {
      default: I(() => [Vr([
        c.value,
        p.value,
        f.value,
        h(s).focusable.value,
        ...Object.entries(_.$attrs).flat()
      ], () => j(h(Pe), Oe({ id: h(o) }, _.$attrs, {
        ref: h(r),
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
        onClick: g,
        onKeydown: vt(We(g, ["prevent"]), ["space"]),
        onPointermove: b[0] || (b[0] = () => {
          h(s).highlightedElement.value !== h(a) && h(s).highlightOnHover.value && h(s).changeHighlight(h(a), !1, !1);
        })
      }), {
        default: I(() => [oe(_.$slots, "default", { selected: p.value })]),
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
      ]), b, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), Lh = Vh, Bh = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Te(), n = Mh();
    return (l, o) => (w(), H(h(lo), { present: e.forceMount || h(n).isSelected.value }, {
      default: I(() => [j(h(Pe), {
        ref: h(t),
        "aria-hidden": "true",
        "data-state": h(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: I(() => [oe(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Nh = Bh;
const mc = /* @__PURE__ */ it("PopperRoot"), rs = /* @__PURE__ */ new Map();
function gc(e) {
  let t = rs.get(e);
  return t || (t = /* @__PURE__ */ it(`PopperRoot (${e})`), rs.set(e, t)), t;
}
function yc(e) {
  return (e ? gc(e) : mc)[0]();
}
function jh(e, t) {
  mc[1](e), t && gc(t)[1](e);
}
var Uh = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n, currentElement: l } = Te(), o = yc(t.scope);
    return Mr(() => {
      o.onAnchorChange(t.reference ?? l.value);
    }), (i, r) => (w(), H(h(Pe), {
      ref: h(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: I(() => [oe(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Hh = Uh;
const [Rw, Kh] = /* @__PURE__ */ it("PopperContent");
function zh(e) {
  return e !== null;
}
function Wh(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var b, m, y;
      const { placement: n, rects: l, middlewareData: o } = t, r = ((b = o.arrow) == null ? void 0 : b.centerOffset) !== 0, a = r ? 0 : e.arrowWidth, s = r ? 0 : e.arrowHeight, [c, u] = vr(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], p = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((m = o.arrow) == null ? void 0 : m.x) ?? 0) + a / 2, v = (((y = o.arrow) == null ? void 0 : y.y) ?? 0) + s / 2;
      let g = "", _ = "";
      return c === "bottom" ? (g = r ? d : `${f}px`, _ = `${-s}px`) : c === "top" ? (g = r ? d : `${f}px`, _ = `${l.floating.height + s}px`) : c === "right" ? (g = `${-s}px`, _ = r ? p : `${v}px`) : c === "left" && (g = `${l.floating.width + s}px`, _ = r ? p : `${v}px`), { data: {
        x: g,
        y: _
      } };
    }
  };
}
function vr(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Gh = ["top", "right", "bottom", "left"], Nn = Math.min, _n = Math.max, jo = Math.round, vo = Math.floor, Cn = (e) => ({
  x: e,
  y: e
}), Yh = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Gr(e, t, n) {
  return _n(e, Nn(t, n));
}
function cn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function jn(e) {
  return e.split("-")[0];
}
function bl(e) {
  return e.split("-")[1];
}
function Yr(e) {
  return e === "x" ? "y" : "x";
}
function Uo(e) {
  return e === "y" ? "height" : "width";
}
function Lt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Jr(e) {
  return Yr(Lt(e));
}
function Jh(e, t, n) {
  n === void 0 && (n = !1);
  const l = bl(e), o = Jr(e), i = Uo(o);
  let r = o === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (r = Ho(r)), [r, Ho(r)];
}
function Xh(e) {
  const t = Ho(e);
  return [hr(e), t, hr(t)];
}
function hr(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Zh(e, t, n) {
  return Lt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Qh(e, t, n, l) {
  const o = bl(e);
  let i = Zh(e, n === "start", l);
  return o && (i = i.map((r) => r + "-" + o), t && (i = i.concat(i.map(hr)))), i;
}
function Ho(e) {
  const t = jn(e);
  return Yh[t] + e.slice(t.length);
}
function em(e) {
  var t, n, l, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function bc(e) {
  return typeof e != "number" ? em(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Ko(e) {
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
function as(e, t, n) {
  let {
    reference: l,
    floating: o
  } = e;
  const i = Lt(t), r = Jr(t), a = Uo(i), s = Uo(r), c = jn(t), u = bl(t), d = l[s] / 2 - o[s] / 2;
  return {
    [i]: c === "top" || c === "left" ? l[i] - o[a] : l[i] + l[a],
    [r]: l[r] + l[s] / 2 - o[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function tm(e, t) {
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
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = cn(t, e), v = bc(f), _ = a[p ? d === "floating" ? "reference" : "floating" : d], b = Ko(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(_))) == null || n ? _ : _.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), m = d === "floating" ? {
    x: l,
    y: o,
    width: r.floating.width,
    height: r.floating.height
  } : r.reference, y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(a.floating)), C = Ko(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: m,
    offsetParent: y,
    strategy: s
  }) : m), L = m.width ? C.width / m.width : 0, B = m.height ? C.height / m.height : 0, N = await (i.isElement == null ? void 0 : i.isElement(y)) && await (i.getScale == null ? void 0 : i.getScale(y)) || {
    x: L || B || 1,
    y: B || L || 1
  };
  return {
    top: (b.top - C.top + v.top) / N.y,
    bottom: (C.bottom - b.bottom + v.bottom) / N.y,
    left: (b.left - C.left + v.left) / N.x,
    right: (C.right - b.right + v.right) / N.x
  };
}
const nm = 50, lm = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: r
  } = n, a = r.detectOverflow ? r : {
    ...r,
    detectOverflow: tm
  }, s = await (r.isRTL == null ? void 0 : r.isRTL(t));
  let c = await r.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: d
  } = as(c, l, s), p = l, f = 0;
  const v = {};
  for (let g = 0; g < i.length; g++) {
    const _ = i[g];
    if (!_)
      continue;
    const {
      name: b,
      fn: m
    } = _, {
      x: y,
      y: C,
      data: L,
      reset: B
    } = await m({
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
    u = y ?? u, d = C ?? d, v[b] = {
      ...v[b],
      ...L
    }, B && f < nm && (f++, typeof B == "object" && (B.placement && (p = B.placement), B.rects && (c = B.rects === !0 ? await r.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : B.rects), {
      x: u,
      y: d
    } = as(c, p, s)), g = -1);
  }
  return {
    x: u,
    y: d,
    placement: p,
    strategy: o,
    middlewareData: v
  };
}, om = (e) => ({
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
    } = cn(e, t) || {};
    if (a == null)
      return {};
    const c = bc(s), u = Jr(n), d = Uo(u), p = await o.getDimensions(a), f = u === "y", v = f ? "top" : "left", g = f ? "bottom" : "right", _ = f ? "clientHeight" : "clientWidth", b = l.reference[d] + l.reference[u] - t[u] - l.floating[d], m = t[u] - l.reference[u], y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a));
    let C = y ? y[_] : 0;
    (!C || !await (o.isElement == null ? void 0 : o.isElement(y))) && (C = i.floating[_] || l.floating[d]);
    const L = b / 2 - m / 2, B = C / 2 - p[d] / 2 - 1, N = Nn(c[v], B), $ = Nn(c[g], B), O = C - p[d] - $, A = C / 2 - p[d] / 2 + L, de = Gr(N, A, O), we = !r.arrow && bl(n) != null && A !== de && l.reference[d] / 2 - (A < N ? N : $) - p[d] / 2 < 0, xe = we ? A < N ? A - N : A - O : 0;
    return {
      [u]: t[u] + xe,
      data: {
        [u]: de,
        centerOffset: A - de - xe,
        ...we && {
          alignmentOffset: xe
        }
      },
      reset: we
    };
  }
}), im = function(e) {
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
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: p,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: g = !0,
        ..._
      } = cn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const b = jn(o), m = Lt(a), y = jn(a) === a, C = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), L = p || (y || !g ? [Ho(a)] : Xh(a)), B = v !== "none";
      !p && B && L.push(...Qh(a, g, v, C));
      const N = [a, ...L], $ = await s.detectOverflow(t, _), O = [];
      let A = ((l = i.flip) == null ? void 0 : l.overflows) || [];
      if (u && O.push($[b]), d) {
        const ie = Jh(o, r, C);
        O.push($[ie[0]], $[ie[1]]);
      }
      if (A = [...A, {
        placement: o,
        overflows: O
      }], !O.every((ie) => ie <= 0)) {
        var de, we;
        const ie = (((de = i.flip) == null ? void 0 : de.index) || 0) + 1, _e = N[ie];
        if (_e && (!(d === "alignment" ? m !== Lt(_e) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        A.every((T) => Lt(T.placement) === m ? T.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ie,
              overflows: A
            },
            reset: {
              placement: _e
            }
          };
        let se = (we = A.filter((W) => W.overflows[0] <= 0).sort((W, T) => W.overflows[1] - T.overflows[1])[0]) == null ? void 0 : we.placement;
        if (!se)
          if (f === "bestFit") {
            var xe;
            se = (xe = A.filter((W) => {
              const T = Lt(W.placement);
              return !B || T === m || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              T === "y";
            }).map((W) => [W.placement, W.overflows.reduce((T, Z) => T + (Z > 0 ? Z : 0), 0)]).sort((W, T) => W[1] - T[1])[0]) == null ? void 0 : xe[0];
          } else f === "initialPlacement" && (se = a);
        if (o !== se)
          return {
            reset: {
              placement: se
            }
          };
      }
      return {};
    }
  };
};
function rm(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function am(e) {
  return Gh.some((t) => e[t] >= 0);
}
const sm = function(e) {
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
      } = cn(e, t), r = o === "escaped", a = await l.detectOverflow(t, {
        ...i,
        ...r ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = rm(a, r ? n.floating : n.reference);
      return {
        data: {
          [o + "Offsets"]: s,
          [o]: am(s)
        }
      };
    }
  };
}, wc = /* @__PURE__ */ new Set(["left", "top"]);
async function um(e, t) {
  const {
    placement: n,
    platform: l,
    elements: o
  } = e, i = await (l.isRTL == null ? void 0 : l.isRTL(o.floating)), r = jn(n), a = bl(n), s = Lt(n) === "y", c = wc.has(r) ? -1 : 1, u = i && s ? -1 : 1, d = cn(t, e);
  let p, f = 0, v;
  return typeof d == "number" ? p = d : (p = d.mainAxis || 0, f = d.crossAxis || 0, v = d.alignmentAxis), a && typeof v == "number" && (f = a === "end" ? v * -1 : v), s ? {
    x: f * u,
    y: p * c
  } : {
    x: p * c,
    y: f * u
  };
}
const cm = function(e) {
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
      } = t, s = await um(t, e);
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
}, dm = function(e) {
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
          fn: (b) => {
            let {
              x: m,
              y
            } = b;
            return {
              x: m,
              y
            };
          }
        },
        ...c
      } = cn(e, t), u = await i.detectOverflow(t, c), d = Lt(o), p = Yr(d);
      let f = t[p], v = t[d];
      const g = (b, m) => Gr(m + u[b === "y" ? "top" : "left"], m, m - u[b === "y" ? "bottom" : "right"]);
      r && (f = g(p, f)), a && (v = g(d, v));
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
            [p]: r,
            [d]: a
          }
        }
      };
    }
  };
}, fm = function(e) {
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
      } = cn(e, t), s = Lt(n), c = Yr(s);
      let u = t[c], d = t[s];
      const p = cn(i, t), {
        mainAxis: f = 0,
        crossAxis: v = 0
      } = typeof p == "number" ? {
        mainAxis: p
      } : p;
      if (r) {
        const _ = c === "y" ? "height" : "width", b = l.reference[c] - l.floating[_] + f, m = l.reference[c] + l.reference[_] - f;
        u < b ? u = b : u > m && (u = m);
      }
      if (a) {
        var g;
        const _ = c === "y" ? "width" : "height", b = wc.has(jn(n)), m = ((g = o.offset) == null ? void 0 : g[s]) || 0, y = l.reference[s] - l.floating[_] + (b ? m : v), C = l.reference[s] + l.reference[_] + (b ? -v : m);
        d < y ? d = y : d > C && (d = C);
      }
      return {
        [c]: u,
        [s]: d
      };
    }
  };
}, pm = function(e) {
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
      } = cn(e, t), s = await o.detectOverflow(t, a), c = jn(n), u = bl(n), d = Lt(n) === "y", {
        width: p,
        height: f
      } = l.floating;
      let v, g;
      d ? (v = c, g = u === (await (o.isRTL == null ? void 0 : o.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (g = c, v = u === "end" ? "top" : "bottom");
      const _ = f - s.top - s.bottom, b = p - s.left - s.right, m = Nn(f - s[v], _), y = Nn(p - s[g], b), C = t.middlewareData.shift, L = !C;
      let B = m, N = y;
      C != null && C.enabled.x && (N = b), C != null && C.enabled.y && (B = _), L && !u && (d ? N = p - 2 * _n(s.left, s.right) : B = f - 2 * _n(s.top, s.bottom)), await r({
        ...t,
        availableWidth: N,
        availableHeight: B
      });
      const $ = await o.getDimensions(i.floating);
      return p !== $.width || f !== $.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function gi() {
  return typeof window < "u";
}
function wl(e) {
  return Xr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ot(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Xt(e) {
  var t;
  return (t = (Xr(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Xr(e) {
  return gi() ? e instanceof Node || e instanceof Ot(e).Node : !1;
}
function Mt(e) {
  return gi() ? e instanceof Element || e instanceof Ot(e).Element : !1;
}
function $n(e) {
  return gi() ? e instanceof HTMLElement || e instanceof Ot(e).HTMLElement : !1;
}
function ss(e) {
  return !gi() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ot(e).ShadowRoot;
}
function yi(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: o
  } = jt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && o !== "inline" && o !== "contents";
}
function vm(e) {
  return /^(table|td|th)$/.test(wl(e));
}
const Li = [":popover-open", ":modal"];
function bi(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < Li.length; )
    try {
      if (e.matches(Li[t]))
        return !0;
      t++;
    } catch {
      Li.splice(t, 1);
    }
  return !1;
}
const hm = /transform|translate|scale|rotate|perspective|filter/, mm = /paint|layout|strict|content/, Rn = (e) => !!e && e !== "none";
let Bi;
function Zr(e) {
  const t = Mt(e) ? jt(e) : e;
  return Rn(t.transform) || Rn(t.translate) || Rn(t.scale) || Rn(t.rotate) || Rn(t.perspective) || !Qr() && (Rn(t.backdropFilter) || Rn(t.filter)) || hm.test(t.willChange || "") || mm.test(t.contain || "");
}
function gm(e) {
  let t = Un(e);
  for (; $n(t) && !fl(t); ) {
    if (Zr(t))
      return t;
    if (bi(t))
      return null;
    t = Un(t);
  }
  return null;
}
function Qr() {
  return Bi == null && (Bi = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Bi;
}
function fl(e) {
  return /^(html|body|#document)$/.test(wl(e));
}
function jt(e) {
  return Ot(e).getComputedStyle(e);
}
function ea(e) {
  return Mt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Un(e) {
  if (wl(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    ss(e) && e.host || // Fallback.
    Xt(e)
  );
  return ss(t) ? t.host : t;
}
function _c(e) {
  const t = Un(e);
  return fl(t) ? (e.ownerDocument || e).body || Xt(e) : $n(t) && yi(t) ? t : _c(t);
}
function pl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = _c(e), i = o === ((l = e.ownerDocument) == null ? void 0 : l.body) || o === Xt(e), r = Ot(o);
  if (i) {
    const a = mr(r);
    return t.concat(
      r,
      r.visualViewport || [],
      // A template content document has neither a body nor a document element.
      o && yi(o) ? o : [],
      a && n ? pl(a) : []
    );
  } else
    return t.concat(o, pl(o, [], n));
}
function mr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Cc(e) {
  const t = jt(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const o = $n(e), i = o ? e.offsetWidth : n, r = o ? e.offsetHeight : l, a = jo(n) !== i || jo(l) !== r;
  return a && (n = i, l = r), {
    width: n,
    height: l,
    $: a
  };
}
function ta(e) {
  return Mt(e) ? e : e.contextElement;
}
function Yl(e) {
  const t = ta(e);
  if (!$n(t))
    return Cn(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: o,
    $: i
  } = Cc(t), r = (i ? jo(n.width) : n.width) / l, a = (i ? jo(n.height) : n.height) / o;
  return {
    x: r && Number.isFinite(r) ? r : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const ym = /* @__PURE__ */ Cn(0);
function xc(e) {
  const t = Ot(e);
  return !Qr() || !t.visualViewport ? ym : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function bm(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Ot(e);
}
function Jl(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = ta(e), r = t && (!l || Mt(l)) ? Yl(l || e) : Cn(1), a = bm(i, n, l) ? xc(i) : Cn(0);
  let s = (o.left + a.x) / r.x, c = (o.top + a.y) / r.y, u = o.width / r.x, d = o.height / r.y;
  if (i && l) {
    const p = Ot(i), f = Mt(l) ? Ot(l) : l;
    let v = p, g = mr(v);
    for (; g && f !== v; ) {
      const _ = Yl(g), b = g.getBoundingClientRect(), m = jt(g), y = b.left + (g.clientLeft + parseFloat(m.paddingLeft)) * _.x, C = b.top + (g.clientTop + parseFloat(m.paddingTop)) * _.y;
      s *= _.x, c *= _.y, u *= _.x, d *= _.y, s += y, c += C, v = Ot(g), g = mr(v);
    }
  }
  return Ko({
    width: u,
    height: d,
    x: s,
    y: c
  });
}
function zo(e) {
  return e.currentCSSZoom || 1;
}
function wi(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function Sc(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - wi(e, n), o = n.top + t.scrollTop;
  return {
    x: l,
    y: o
  };
}
function wm(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: o
  } = e;
  const i = o === "fixed", r = Xt(l);
  if (l === r)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = Cn(1), c = 0, u = 0;
  const d = $n(l);
  if ((d || !i) && ((wl(l) !== "body" || yi(r)) && (a = ea(l)), d)) {
    const f = Jl(l);
    s = Yl(l), c = f.x + l.clientLeft * s.x, u = f.y + l.clientTop * s.y;
  }
  const p = !d && !i ? Sc(r, a) : Cn(0);
  return !Mt(l) && t && (s = Cn(zo(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - a.scrollLeft * (d ? s.x : 1) + c + p.x,
    y: n.y * s.y - a.scrollTop * (d ? s.y : 1) + u + p.y
  };
}
function _m(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Cm(e) {
  const t = ea(e), n = e.ownerDocument.body || e, l = _n(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = _n(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + wi(e);
  const r = -t.scrollTop;
  return jt(n).direction === "rtl" && (i += _n(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: o,
    x: i,
    y: r
  };
}
const xm = 25;
function Sm(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", o = Ot(e), i = Xt(e), r = o.visualViewport;
  let a = i.clientWidth, s = i.clientHeight, c = 0, u = 0;
  if (r) {
    const v = !Qr() || t === "fixed";
    l ? v || (c = -r.offsetLeft, u = -r.offsetTop) : (a = r.width, s = r.height, v && (c = r.offsetLeft, u = r.offsetTop));
  }
  const d = i.getBoundingClientRect(), p = wi(i, d), f = o.document.compatMode === "BackCompat" ? a - i.clientWidth : i.clientWidth - i.offsetWidth * zo(i);
  if (p <= 0 && f > 0 && f / zo(i.ownerDocument.body || i) <= xm) {
    const v = jt(i).scrollbarGutter;
    v && v !== "auto" && (a -= f);
  }
  return {
    width: a,
    height: s,
    x: c,
    y: u
  };
}
function km(e, t) {
  const n = Jl(e, !0, t === "fixed"), l = n.top + e.clientTop, o = n.left + e.clientLeft, i = Yl(e), r = e.clientWidth * i.x, a = e.clientHeight * i.y, s = o * i.x, c = l * i.y;
  return {
    width: r,
    height: a,
    x: s,
    y: c
  };
}
function us(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = Sm(e, n, t);
  else if (t === "document")
    l = Cm(Xt(e));
  else if (Mt(t))
    l = km(t, n);
  else {
    const o = xc(e);
    l = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return Ko(l);
}
function Om(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = pl(e, [], !1).filter((a) => Mt(a) && !fl(a)), o = null;
  const i = jt(e).position === "fixed";
  let r = i ? Un(e) : e;
  for (; Mt(r) && !fl(r); ) {
    const a = jt(r), s = Zr(r), c = o ? o.position : i ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && a.position === "static") ? l = l.filter((d) => d !== r) : o = a, bi(r)) {
      const d = pl(r, [], !1);
      l = l.filter((p) => !d.includes(p));
      break;
    }
    r = Un(r);
  }
  return t.set(e, l), l;
}
function Em(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: o
  } = e;
  const r = [...n === "clippingAncestors" ? bi(t) ? [] : Om(t, this._c) : [].concat(n), l], a = us(t, r[0], o);
  let s = a.top, c = a.right, u = a.bottom, d = a.left;
  for (let p = 1; p < r.length; p++) {
    const f = us(t, r[p], o);
    s = _n(f.top, s), c = Nn(f.right, c), u = Nn(f.bottom, u), d = _n(f.left, d);
  }
  return {
    width: c - d,
    height: u - s,
    x: d,
    y: s
  };
}
function Am(e) {
  const {
    width: t,
    height: n
  } = Cc(e);
  return {
    width: t,
    height: n
  };
}
function Pm(e, t, n, l) {
  const o = $n(t), i = Xt(t), r = n === "fixed", a = Jl(e, !0, r, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((o || !r) && ((wl(t) !== "body" || yi(i)) && (s = ea(t)), o)) {
    const f = Jl(t, !0, r, t);
    c = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  o || (c = wi(i));
  const d = !o && !r ? Sc(i, s) : Cn(0), p = Mt(t) ? 1 : zo(l);
  return {
    x: (a.left + s.scrollLeft - c - d.x) / p,
    y: (a.top + s.scrollTop - u - d.y) / p,
    width: a.width / p,
    height: a.height / p
  };
}
function Ni(e) {
  return jt(e).position === "static";
}
function cs(e, t) {
  if (!$n(e) || jt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Xt(e) === n && (n = n.ownerDocument.body), n;
}
function kc(e, t) {
  const n = Ot(e);
  if (bi(e))
    return n;
  if (!$n(e)) {
    let o = Un(e);
    for (; o && !fl(o); ) {
      if (Mt(o) && !Ni(o))
        return o;
      o = Un(o);
    }
    return n;
  }
  let l = cs(e, t);
  for (; l && vm(l) && Ni(l); )
    l = cs(l, t);
  return l && fl(l) && Ni(l) && !Zr(l) ? n : l || gm(e) || n;
}
const $m = async function(e) {
  const t = this.getOffsetParent || kc, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: Pm(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function Im(e) {
  return jt(e).direction === "rtl";
}
const Tm = {
  convertOffsetParentRelativeRectToViewportRelativeRect: wm,
  getDocumentElement: Xt,
  getClippingRect: Em,
  getOffsetParent: kc,
  getElementRects: $m,
  getClientRects: _m,
  getDimensions: Am,
  getScale: Yl,
  isElement: Mt,
  isRTL: Im
};
function Oc(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Rm(e, t, n) {
  let l = null, o;
  const i = Xt(e);
  function r() {
    var u;
    clearTimeout(o), (u = l) == null || u.disconnect(), l = null;
  }
  function a(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), r();
    const p = e.getBoundingClientRect(), {
      left: f,
      top: v,
      width: g,
      height: _
    } = p;
    if (u || t(), !g || !_)
      return;
    const b = vo(v), m = vo(i.clientWidth - (f + g)), y = vo(i.clientHeight - (v + _)), C = vo(f), B = {
      rootMargin: -b + "px " + -m + "px " + -y + "px " + -C + "px",
      threshold: Gr(0, d, 1) || 1
    };
    let N = !0;
    function $(O) {
      const A = O[0].intersectionRatio;
      if (!Oc(p, e.getBoundingClientRect()))
        return a();
      if (A !== d) {
        if (!N)
          return a();
        A ? a(!1, A) : o = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      N = !1;
    }
    try {
      l = new IntersectionObserver($, {
        ...B,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      l = new IntersectionObserver($, B);
    }
    l.observe(e);
  }
  const s = Ot(e), c = () => a(n);
  return s.addEventListener("resize", c), a(!0), () => {
    s.removeEventListener("resize", c), r();
  };
}
function qm(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: r = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = l, c = ta(e), u = o || i ? [...c ? pl(c) : [], ...t ? pl(t) : []] : [];
  u.forEach((L) => {
    o && L.addEventListener("scroll", n), i && L.addEventListener("resize", n);
  });
  const d = c && a ? Rm(c, n, i) : null;
  let p = -1, f = null, v = -1, g = -1, _ = !1;
  r && (f = new ResizeObserver((L) => {
    let B = !1, N = !1;
    L.forEach(($) => {
      let {
        target: O,
        contentRect: A
      } = $;
      if (O !== t) {
        B = !0, N = !0;
        return;
      }
      _ && (_ = !1, B = !0);
      const {
        width: de,
        height: we
      } = A;
      (de !== v || we !== g) && (B = !0), v = de, g = we;
    }), B && (f && t && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var $;
      ($ = f) == null || $.observe(t);
    }), _ = N), n());
  }), c && !s && f.observe(c), t && f.observe(t));
  let b, m = null, y = !1;
  s && C();
  function C() {
    const L = Jl(e);
    m && !Oc(m, L) && n(), m = L, y || (b = requestAnimationFrame(C));
  }
  return n(), () => {
    var L;
    u.forEach((B) => {
      o && B.removeEventListener("scroll", n), i && B.removeEventListener("resize", n);
    }), d == null || d(), (L = f) == null || L.disconnect(), f = null, s && (y = !0, cancelAnimationFrame(b));
  };
}
const Fm = cm, Mm = dm, ds = im, Dm = pm, Vm = sm, Lm = om, Bm = fm, Nm = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), o = n ?? {}, i = {
    ...Tm,
    ...o.platform,
    _c: l
  };
  return lm(e, t, {
    ...o,
    platform: i
  });
};
function jm(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function gr(e) {
  if (jm(e)) {
    const t = e.$el;
    return Xr(t) && wl(t) === "#comment" ? null : t;
  }
  return e;
}
function Um(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = gr(Je(e.element));
      return n == null ? {} : Lm({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function Ec(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function fs(e, t) {
  const n = Ec(e);
  return Math.round(t * n) / n;
}
function Hm(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, o = P(() => {
    var N;
    return (N = Je(n.open)) != null ? N : !0;
  }), i = P(() => Je(n.middleware)), r = P(() => {
    var N;
    return (N = Je(n.placement)) != null ? N : "bottom";
  }), a = P(() => {
    var N;
    return (N = Je(n.strategy)) != null ? N : "absolute";
  }), s = P(() => {
    var N;
    return (N = Je(n.transform)) != null ? N : !0;
  }), c = P(() => gr(e.value)), u = P(() => gr(t.value)), d = q(0), p = q(0), f = q(a.value), v = q(r.value), g = Et({}), _ = q(!1), b = P(() => {
    const N = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return N;
    const $ = fs(u.value, d.value), O = fs(u.value, p.value);
    return s.value ? {
      ...N,
      transform: "translate(" + $ + "px, " + O + "px)",
      ...Ec(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: $ + "px",
      top: O + "px"
    };
  });
  let m;
  function y() {
    if (c.value == null || u.value == null)
      return;
    const N = o.value;
    Nm(c.value, u.value, {
      middleware: i.value,
      placement: r.value,
      strategy: a.value
    }).then(($) => {
      d.value = $.x, p.value = $.y, f.value = $.strategy, v.value = $.placement, g.value = $.middlewareData, _.value = N !== !1;
    });
  }
  function C() {
    typeof m == "function" && (m(), m = void 0);
  }
  function L() {
    if (C(), l === void 0) {
      y();
      return;
    }
    if (c.value != null && u.value != null) {
      m = l(c.value, u.value, y);
      return;
    }
  }
  function B() {
    o.value || (_.value = !1);
  }
  return ue([i, r, a, o], y, {
    flush: "sync"
  }), ue([c, u], L, {
    flush: "sync"
  }), ue(o, B, {
    flush: "sync"
  }), hl() && Ql(C), {
    x: Jn(d),
    y: Jn(p),
    strategy: Jn(f),
    placement: Jn(v),
    middlewareData: Jn(g),
    isPositioned: Jn(_),
    floatingStyles: b,
    update: y
  };
}
const Km = ["dir"], zm = {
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
var Wm = /* @__PURE__ */ he({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Gd({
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
    ...zm
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = yc(n.scope), { forwardRef: i, currentElement: r } = Te(), a = Ur(P(() => n.dir)), s = q(), c = q(), { width: u, height: d } = vv(c), p = P(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = P(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = P(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), g = P(() => ({
      padding: f.value,
      boundary: v.value.filter(zh),
      altBoundary: v.value.length > 0
    })), _ = P(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), b = P(() => [
      Fm({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && ds({
        ...g.value,
        ..._.value
      }),
      n.avoidCollisions && Mm({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Bm() : void 0,
        ...g.value
      }),
      !n.prioritizePosition && n.avoidCollisions && ds({
        ...g.value,
        ..._.value
      }),
      Dm({
        ...g.value,
        apply: ({ elements: U, rects: be, availableWidth: Ee, availableHeight: Qe }) => {
          const { width: Re, height: $e } = be.reference, ze = U.floating.style;
          ze.setProperty("--reka-popper-available-width", `${Ee}px`), ze.setProperty("--reka-popper-available-height", `${Qe}px`), ze.setProperty("--reka-popper-anchor-width", `${Re}px`), ze.setProperty("--reka-popper-anchor-height", `${$e}px`);
        }
      }),
      c.value && Um({
        element: c.value,
        padding: n.arrowPadding
      }),
      Wh({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: a.value
      }),
      n.hideWhenDetached && Vm({
        strategy: "referenceHidden",
        ...g.value
      })
    ]), m = q(!1);
    Tr(() => m.value = !0), Ir(() => m.value = !1);
    const y = P(() => n.present && !m.value ? n.reference ?? o.anchor.value : void 0), { floatingStyles: C, placement: L, isPositioned: B, middlewareData: N } = Hm(y, s, {
      strategy: n.positionStrategy,
      placement: p,
      whileElementsMounted: (...U) => qm(...U, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: b
    }), $ = P(() => vr(L.value)[0]), O = P(() => vr(L.value)[1]);
    Mr(() => {
      B.value && l("placed");
    });
    const A = P(() => {
      var be;
      const U = ((be = N.value.arrow) == null ? void 0 : be.centerOffset) !== 0;
      return n.hideShiftedArrow && U;
    });
    Yt(() => {
      r.value && s.value && (s.value.style.zIndex = window.getComputedStyle(r.value).zIndex);
    });
    const de = P(() => C.value.position), we = P(() => C.value.left), xe = P(() => C.value.top), ie = P(() => B.value ? C.value.transform : "translate(0, -200%)"), _e = P(() => C.value.willChange), se = P(() => {
      var U, be;
      return [(U = N.value.transformOrigin) == null ? void 0 : U.x, (be = N.value.transformOrigin) == null ? void 0 : be.y].join(" ");
    }), W = P(() => {
      var U;
      return !!((U = N.value.hide) != null && U.referenceHidden);
    }), T = P(() => {
      var U;
      return ((U = N.value.arrow) == null ? void 0 : U.x) ?? 0;
    }), Z = P(() => {
      var U;
      return ((U = N.value.arrow) == null ? void 0 : U.y) ?? 0;
    });
    return Kh({
      placedSide: $,
      onArrowChange: (U) => c.value = U,
      arrowX: T,
      arrowY: Z,
      shouldHideArrow: A
    }), (U, be) => (w(), E("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: h(a),
      style: Wt({
        position: de.value,
        left: we.value,
        top: xe.value,
        transform: ie.value,
        ..._e.value && { willChange: _e.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": se.value,
        ...W.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Vr([
      n.asChild,
      n.as,
      $.value,
      O.value,
      h(a),
      h(B),
      ...Object.values(U.$attrs),
      ...n.memoDependencies
    ], () => (w(), H(h(Pe), Oe({
      key: 0,
      ref: h(i)
    }, U.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": $.value,
      "data-align": O.value,
      dir: h(a),
      style: { animation: h(B) ? void 0 : "none" }
    }), {
      default: I(() => [oe(U.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), be, 0) : (w(), H(h(Pe), Oe({
      key: 1,
      ref: h(i)
    }, U.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": $.value,
      "data-align": O.value,
      dir: h(a),
      style: { animation: h(B) ? void 0 : "none" }
    }), {
      default: I(() => [oe(U.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, Km));
  }
}), Gm = Wm, Ym = /* @__PURE__ */ he({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = q();
    return jh({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, o) => oe(l.$slots, "default");
  }
}), Jm = Ym;
function Xm(e) {
  const t = q("inline"), n = q(!1), l = q(), o = P(() => t.value === "popper" && !n.value);
  let i;
  hc({
    suppressHighlightScroll: o,
    onHighlightScrollRequest(c) {
      i = c;
    }
  });
  function r(c, u) {
    (l.value !== c || t.value !== u) && (n.value = !1, i = void 0), l.value = c, t.value = u;
  }
  function a(c) {
    if (l.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = i;
    i = void 0, e.value && (u == null || u());
  }
  function s(c) {
    l.value === c && (l.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: r,
    onContentPlaced: a,
    onContentUnmount: s
  };
}
const [Wn, Zm] = /* @__PURE__ */ it("ComboboxRoot");
var Qm = /* @__PURE__ */ he({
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
    var Re, $e, ze;
    const l = e, o = n, { primitiveElement: i, currentElement: r } = On(), { multiple: a, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: p, dir: f, resetModelValueOnClear: v, highlightOnHover: g, loop: _, unmountOnHide: b } = En(l), m = Ur(f), y = /* @__PURE__ */ sn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (a.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), C = /* @__PURE__ */ sn(l, "open", o, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), L = ec({
      open: () => C.value,
      modelValue: () => y.value
    });
    let B = !1;
    async function N(ae) {
      var Be, De;
      B = ae, C.value = ae, Z.value = "", ae ? (await Ue(), B = !1, (Be = i.value) == null || Be.highlightSelected(), O.value = !0, we.value && ((De = de.value) == null || De.focus())) : (O.value = !1, setTimeout(() => {
        !ae && l.resetSearchTermOnBlur && $.trigger();
      }, 1));
    }
    const $ = /* @__PURE__ */ xo(), O = q(!1), A = q(!1), de = q(), we = q(!0), xe = q(), ie = P(() => {
      var ae;
      return ((ae = i.value) == null ? void 0 : ae.highlightedElement) ?? void 0;
    }), _e = Xm(C);
    ue([C, ie], ([ae], [Be]) => {
      const De = i.value;
      De && (ae ? !Be && !B && !ie.value && De.getItems().length && De.highlightSelected() : ie.value && (De.highlightedElement = null));
    });
    const se = q(/* @__PURE__ */ new Map()), W = q(/* @__PURE__ */ new Map()), { contains: T } = Yp({ sensitivity: "base" }), Z = q(""), U = P((ae) => {
      if (!Z.value || l.ignoreFilter || A.value) return {
        count: se.value.size,
        items: (ae == null ? void 0 : ae.items) ?? /* @__PURE__ */ new Map(),
        groups: (ae == null ? void 0 : ae.groups) ?? new Set(W.value.keys())
      };
      let Be = 0;
      const De = /* @__PURE__ */ new Map(), Ze = /* @__PURE__ */ new Set();
      for (const [lt, x] of se.value) {
        const S = T(x, Z.value);
        De.set(lt, S ? 1 : 0), S && Be++;
      }
      for (const [lt, x] of W.value) for (const S of x) if (De.get(S) > 0) {
        Ze.add(lt);
        break;
      }
      return {
        count: Be,
        items: De,
        groups: Ze
      };
    });
    function be() {
      const ae = l.clearValue ? l.clearValue() : null;
      return a.value ? Array.isArray(ae) ? ae : [] : ae;
    }
    const Ee = ot();
    Xe(() => {
      var ae, Be, De;
      Ee != null && Ee.exposed && (Ee.exposed.highlightItem = (ae = i.value) == null ? void 0 : ae.highlightItem, Ee.exposed.highlightFirstItem = (Be = i.value) == null ? void 0 : Be.highlightFirstItem, Ee.exposed.highlightSelected = (De = i.value) == null ? void 0 : De.highlightSelected);
    }), t({
      filtered: U,
      highlightedElement: ie,
      highlightItem: (Re = i.value) == null ? void 0 : Re.highlightItem,
      highlightFirstItem: ($e = i.value) == null ? void 0 : $e.highlightFirstItem,
      highlightSelected: (ze = i.value) == null ? void 0 : ze.highlightSelected
    });
    const Qe = Zm(Ju({
      modelValue: y,
      multiple: a,
      disabled: s,
      open: C,
      onOpenChange: N,
      ..._e,
      contentId: "",
      isUserInputted: O,
      isVirtual: A,
      inputElement: de,
      highlightedElement: ie,
      onInputElementChange: (ae) => de.value = ae,
      focusInputOnOpen: we,
      triggerElement: xe,
      onTriggerElementChange: (ae) => xe.value = ae,
      parentElement: r,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: $.on,
      allItems: se,
      allGroups: W,
      filterSearch: Z,
      filterState: U,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: p,
      resetModelValueOnClear: v,
      getClearValue: be,
      unmountOnHide: b
    }, ["contentId"]));
    return yl("combobox", Qe, l, r), (ae, Be) => (w(), H(h(Jm), { scope: "combobox" }, {
      default: I(() => [j(h(Eh), Oe({
        ref_key: "primitiveElement",
        ref: i
      }, ae.$attrs, {
        modelValue: h(y),
        "onUpdate:modelValue": Be[0] || (Be[0] = (De) => tt(y) ? y.value = De : null),
        style: { pointerEvents: h(C) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: h(m),
        multiple: h(a),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: h(s),
        "highlight-on-hover": h(g),
        loop: h(_),
        by: l.by,
        onInvalid: Be[1] || (Be[1] = (De) => o("invalid", De)),
        onHighlight: Be[2] || (Be[2] = (De) => o("highlight", De))
      }), {
        default: I(() => [oe(ae.$slots, "default", Hn(An(h(L)())))]),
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
}), eg = Qm, tg = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Te();
    return (n, l) => (w(), H(h(Hh), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: I(() => [j(h(Pe), Oe({
        ref: h(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: I(() => [oe(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), ng = tg;
const [qw, lg] = /* @__PURE__ */ it("ComboboxContent");
var og = /* @__PURE__ */ he({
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
    const n = e, l = t, { position: o } = En(n), i = Wn(), r = Symbol("ComboboxContent");
    ue(o, (m) => i.onContentPositionChange(r, m), { immediate: !0 });
    const a = P(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Te();
    Xu(i, c), Zu(i, c);
    const u = jr(n.present && n.bodyLock);
    ue([() => n.present, () => n.bodyLock], ([m, y]) => u.value = m && y), Jp();
    const d = P(() => {
      if (n.position === "popper") {
        const { present: m, layerPresent: y, ...C } = n;
        return C;
      } else return {};
    }), p = ju(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    lg({ position: o });
    const v = q(!1);
    Xe(() => {
      var m;
      i.inputElement.value && (v.value = ((m = c.value) == null ? void 0 : m.contains(i.inputElement.value)) ?? !1, n.present && v.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), ue(() => n.present, async (m, y) => {
      var L, B;
      if (m) {
        !y && v.value && (await Ue(), n.present && i.focusInputOnOpen.value && ((L = i.inputElement.value) == null || L.focus()));
        return;
      }
      if (!y) return;
      const C = et();
      !C || !((B = c.value) != null && B.contains(C)) || (await Ue(), gt(i.triggerElement.value));
    }), At(() => {
      i.onContentUnmount(r);
      const m = et();
      v.value && (!m || m === document.body) && gt(i.triggerElement.value);
    });
    function g(m) {
      var L, B;
      if ((L = i.parentElement.value) != null && L.contains(m)) return !0;
      const y = m instanceof Element ? m.closest("label") : null, C = y == null ? void 0 : y.control;
      return !!C && !!((B = i.parentElement.value) != null && B.contains(C));
    }
    const _ = [], b = { placed: () => i.onContentPlaced(r) };
    return (m, y) => (w(), H(h(Ph), { "as-child": "" }, {
      default: I(() => [j(h(ic), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: y[5] || (y[5] = We(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: y[6] || (y[6] = We(() => {
        }, ["prevent"]))
      }, {
        default: I(() => [j(h(oc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: y[0] || (y[0] = (C) => h(i).onOpenChange(!1)),
          onFocusOutside: y[1] || (y[1] = (C) => {
            g(C.target) && C.preventDefault(), l("focusOutside", C);
          }),
          onInteractOutside: y[2] || (y[2] = (C) => l("interactOutside", C)),
          onEscapeKeyDown: y[3] || (y[3] = (C) => l("escapeKeyDown", C)),
          onPointerDownOutside: y[4] || (y[4] = (C) => {
            g(C.target) && C.preventDefault(), l("pointerDownOutside", C);
          })
        }, {
          default: I(() => [(w(), H(ri(h(o) === "popper" ? h(Gm) : h(Pe)), Oe({
            ...m.$attrs,
            ...h(p)
          }, {
            id: h(i).contentId,
            ref: h(s),
            scope: h(o) === "popper" ? "combobox" : void 0,
            "memo-dependencies": h(o) === "popper" ? _ : void 0,
            "data-state": h(i).open.value ? "open" : "closed",
            "data-empty": a.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && a.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...h(o) === "popper" ? f : {}
            }
          }, Kd(h(o) === "popper" ? b : {})), {
            default: I(() => [oe(m.$slots, "default")]),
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
}), ig = og, rg = /* @__PURE__ */ he({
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
    const n = e, o = ov(n, t), { forwardRef: i } = Te(), r = Wn();
    Hu(r, ai(), void 0, "content"), r.contentId || (r.contentId = un(void 0, "reka-combobox-content"));
    const a = P(() => r.open.value || !!n.forceMount);
    return (s, c) => (w(), H(h(lo), {
      present: e.forceMount || h(r).open.value,
      "force-mount": e.forceMount || !h(r).unmountOnHide.value
    }, {
      default: I(({ present: u }) => [wt(j(ig, Oe({
        ...h(o),
        ...s.$attrs
      }, {
        ref: h(i),
        present: h(r).unmountOnHide.value || u,
        "layer-present": (h(r).unmountOnHide.value || u) && a.value
      }), {
        default: I(() => [oe(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[It, h(r).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), ag = rg;
const [Ac, sg] = /* @__PURE__ */ it("ComboboxGroup");
var ug = /* @__PURE__ */ he({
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
    const t = e, n = un(void 0, "reka-combobox-group"), l = Wn(), o = P(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), i = sg({
      id: n,
      labelId: ""
    });
    return Xe(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), At(() => {
      l.allGroups.value.delete(n);
    }), (r, a) => (w(), H(h(qh), Oe({
      id: h(n),
      "aria-labelledby": h(i).labelId
    }, t, { hidden: o.value ? void 0 : !0 }), {
      default: I(() => [oe(r.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), cg = ug, dg = /* @__PURE__ */ he({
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
    const n = e, l = t, o = Wn(), i = Qu(o), r = mi(), { primitiveElement: a, currentElement: s } = On(), c = /* @__PURE__ */ sn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    ue(() => n.focusOnOpen, (O) => o.focusInputOnOpen.value = O, { immediate: !0 }), Xe(() => {
      s.value && o.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: p, handleCompositionStart: f, handleCompositionUpdate: v, handleCompositionEnd: g } = Lu((O) => {
      const A = O.target;
      A && (O.data !== "" || A.value !== u) && b(A.value);
    });
    function _(O) {
      d.value || (O.preventDefault(), o.open.value || o.onOpenChange(!0));
    }
    function b(O) {
      u = void 0, o.open.value ? o.filterSearch.value = O : (o.onOpenChange(!0), Ue(() => {
        O && (o.filterSearch.value = O, r.highlightFirstItem());
      }));
    }
    function m(O) {
      p.value || b(O.target.value);
    }
    function y() {
      o.openOnFocus.value && !o.open.value && o.onOpenChange(!0);
    }
    function C(O) {
      var xe, ie;
      if (!o.open.value) return;
      const A = O.relatedTarget;
      if (!A) return;
      const de = (xe = o.parentElement.value) == null ? void 0 : xe.contains(A), we = (ie = document.getElementById(o.contentId)) == null ? void 0 : ie.contains(A);
      !de && !we && requestAnimationFrame(() => {
        var W, T;
        if (!o.open.value) return;
        const _e = document.activeElement;
        !((W = o.parentElement.value) != null && W.contains(_e)) && !((T = document.getElementById(o.contentId)) != null && T.contains(_e)) && o.onOpenChange(!1);
      });
    }
    function L() {
      o.openOnClick.value && !o.open.value && o.onOpenChange(!0);
    }
    function B() {
      const O = o.modelValue.value;
      return n.displayValue ? n.displayValue(O) : !o.multiple.value && O != null && typeof O != "object" ? O.toString() : "";
    }
    const N = P(() => {
      if (o.resetSearchTermOnSelect.value && !o.isUserInputted.value) return B();
    });
    function $(O = B()) {
      u = O, c.value = O, Ue(() => {
        c.value = c.value;
      });
    }
    return o.onResetSearchTerm(() => {
      $();
    }), ue(o.modelValue, () => {
      !d.value && N.value !== void 0 && $(N.value);
    }, {
      immediate: !0,
      deep: !0
    }), ue([N, d], ([O, A]) => {
      A || O === void 0 || u === void 0 || O !== u && c.value === u && $(O);
    }), ue(o.filterState, (O, A) => {
      !o.isVirtual.value && A.count === 0 && r.highlightFirstItem();
    }), (O, A) => {
      var de;
      return w(), H(h(Ih), {
        ref_key: "primitiveElement",
        ref: a,
        modelValue: h(c),
        "onUpdate:modelValue": A[0] || (A[0] = (we) => tt(c) ? c.value = we : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": h(o).open.value,
        "aria-controls": h(o).open.value ? h(i) : void 0,
        "aria-activedescendant": h(o).open.value ? (de = h(r).highlightedElement.value) == null ? void 0 : de.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: L,
        onInput: m,
        onKeydown: vt(_, ["down", "up"]),
        onFocus: y,
        onBlur: C,
        onCompositionstart: h(f),
        onCompositionupdate: h(v),
        onCompositionend: h(g)
      }, {
        default: I(() => [oe(O.$slots, "default")]),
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
}), fg = dg, pg = /* @__PURE__ */ he({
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
    const n = e, l = t, o = un(void 0, "reka-combobox-item"), i = Wn(), r = Ac(null), { primitiveElement: a, currentElement: s } = On();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = P(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const u = i.filterState.value.items.get(o);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Xe(() => {
      var d, p, f;
      i.allItems.value.set(o, n.textValue || ((d = s.value) == null ? void 0 : d.textContent) || ((p = s.value) == null ? void 0 : p.innerText));
      const u = r == null ? void 0 : r.id;
      u && (i.allGroups.value.has(u) ? (f = i.allGroups.value.get(u)) == null || f.add(o) : i.allGroups.value.set(u, /* @__PURE__ */ new Set([o])));
    }), At(() => {
      var u;
      i.allItems.value.delete(o), r != null && r.id && ((u = i.allGroups.value.get(r.id)) == null || u.delete(o));
    }), (u, d) => c.value ? Vr([
      c.value,
      h(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (w(), H(h(Lh), Oe({ key: 0 }, n, {
      id: h(o),
      ref_key: "primitiveElement",
      ref: a,
      disabled: h(i).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (p) => {
        var f;
        l("select", p), !p.defaultPrevented && (!h(i).multiple.value && !e.disabled && !h(i).disabled.value ? (p.preventDefault(), h(i).onOpenChange(!1), h(i).modelValue.value = n.value) : h(i).multiple.value && ((f = h(i).inputElement.value) == null || f.focus()));
      })
    }), {
      default: I((p) => [oe(u.$slots, "default", Hn(An(p)), () => [Se(Q(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : J("v-if", !0);
  }
}), vg = pg, hg = /* @__PURE__ */ he({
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
    return (n, l) => (w(), H(h(Nh), Hn(An(t)), {
      default: I(() => [oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), mg = hg, gg = /* @__PURE__ */ he({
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
    Te();
    const n = Ac({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = un(void 0, "reka-combobox-group-label")), Gu(n, "labelId"), (l, o) => (w(), H(h(Pe), Oe(t, { id: h(n).labelId }), {
      default: I(() => [oe(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), yg = gg, bg = /* @__PURE__ */ he({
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
    return (n, l) => (w(), H(h(uc), Hn(An(t)), {
      default: I(() => [oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), wg = bg, _g = /* @__PURE__ */ he({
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
    const t = e, n = zn(), { forwardRef: l, currentElement: o } = Te(), i = Wn(), r = Qu(i), a = P(() => t.disabled || i.disabled.value || !1);
    Xe(() => {
      o.value && i.onTriggerElementChange(o.value);
    });
    function s(c) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (c.preventDefault(), i.inputElement.value.focus());
    }
    return (c, u) => (w(), H(h(Pe), Oe(t, {
      ref: h(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": h(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": h(i).open.value,
      "aria-controls": h(i).open.value ? h(r) : void 0,
      "data-state": h(i).open.value ? "open" : "closed",
      disabled: h(Pn)(a.value, t.as, t.asChild),
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => h(i).onOpenChange(!h(i).open.value)),
      onKeydown: vt(s, ["down", "up"])
    }), {
      default: I(() => [oe(c.$slots, "default")]),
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
}), Cg = _g;
function xg(e) {
  const t = gl({ nonce: q() });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var Sg = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n } = Te(), { nonce: l } = En(t), o = xg(l), i = Wn();
    return (r, a) => (w(), E(ce, null, [j(h(Pe), Oe({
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
      default: I(() => [oe(r.$slots, "default")]),
      _: 3
    }, 16, ["style"]), j(h(Pe), {
      as: "style",
      nonce: h(o)
    }, {
      default: I(() => [...a[0] || (a[0] = [Se(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), kg = Sg;
const [Og, Fw] = /* @__PURE__ */ it("CheckboxGroupRoot"), [Eg, Mw] = /* @__PURE__ */ it("FieldRoot");
var Ag = /* @__PURE__ */ he({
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
    return Te(), (n, l) => (w(), H(h(Pe), Oe(t, { onMousedown: l[0] || (l[0] = (o) => {
      !o.defaultPrevented && o.detail > 1 && o.preventDefault();
    }) }), {
      default: I(() => [oe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Pg = Ag;
function na(e) {
  return e === "indeterminate";
}
function Pc(e) {
  return na(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function $c(e, t) {
  let n = 0;
  for (const l of e) gn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function $g(e, t, n, l) {
  const o = e.filter((r) => !n(r)), i = t.filter((r) => !gn(o, r));
  if ($c(e, t) !== !0) {
    const r = [...t];
    for (const a of o) {
      if (!Dn(l) && r.length >= l) break;
      gn(r, a) || r.push(a);
    }
    if (r.length !== t.length) return r;
  }
  return i;
}
function Ic(e, t, n) {
  const l = e.modelValue !== void 0;
  let o = !1;
  const i = /* @__PURE__ */ sn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !o
  });
  return l ? i : (ue(i, (r) => {
    o = !1, e.modelValue !== void 0 && Ie(r) !== Ie(e.modelValue) && (o = !0, i.value = e.modelValue);
  }, { flush: "post" }), P({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (r) => i.value = r
  }));
}
const [Ig, Tg] = /* @__PURE__ */ it("CheckboxRoot");
let Rg = 0;
var qg = /* @__PURE__ */ he({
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
    const n = e, l = t, { forwardRef: o, currentElement: i } = Te(), r = Og(null), a = P(() => !!(r && n.parent)), s = () => !!(r != null && r.allValues.value && !n.parent), c = Et(s() ? un(void 0, "reka-checkbox") : void 0), u = Eg(null), d = Ic(n, l, n.defaultValue ?? n.falseValue), p = P(() => {
      const W = r == null ? void 0 : r.max.value;
      if (Dn(W) || a.value) return !1;
      const T = r.modelValue.value ?? [];
      return !gn(T, n.value) && T.length >= W;
    }), f = P(() => !!(r != null && r.disabled.value || n.disabled || u != null && u.disabled.value)), v = P(() => f.value || p.value), g = { value: !!u && !r }, _ = P(() => n.id ?? (g.value ? u == null ? void 0 : u.fieldId.value : c.value)), b = P(() => n.name ?? (u == null ? void 0 : u.name.value)), m = P(() => u ? n.required || u.required.value : n.required), y = P(() => wn(d.value, n.trueValue)), C = P(() => Dn(r == null ? void 0 : r.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : y.value : a.value ? $c(r.allValues.value ?? [], r.modelValue.value) : gn(r.modelValue.value, n.value));
    function L(W) {
      if (v.value) return;
      const T = typeof W == "boolean" ? W : void 0;
      if (T !== void 0 && C.value === T) return;
      const Z = T ?? C.value !== !0;
      if (Dn(r == null ? void 0 : r.modelValue.value))
        d.value === "indeterminate" ? d.value = T === !1 ? n.falseValue : n.trueValue : d.value = y.value ? n.falseValue : n.trueValue;
      else {
        let U = [...r.modelValue.value || []];
        if (a.value) {
          const be = ie().filter(($e) => $e.disabled()), Ee = ($e) => be.some((ze) => wn(ze.value(), $e)), Qe = r.allValues.value ?? [], Re = $g(Qe, U, Ee, r.max.value);
          if (T === !0 && Re.length <= U.length) return;
          U = T === !1 && C.value !== !0 ? U.filter(($e) => Ee($e) || !gn(Qe, $e)) : Re;
        } else if (gn(U, n.value)) {
          const be = U.findIndex((Ee) => wn(Ee, n.value));
          U.splice(be, 1);
        } else U.push(n.value);
        r.modelValue.value = U;
      }
      g.value && (u == null || u.handleControlInput({ value: Z }));
    }
    g.value && ue(C, (W) => {
      u == null || u.reportControlState({ filled: W === !0 });
    });
    const B = Hr(i), N = Uu(), $ = ai(), O = P(() => {
      var W;
      if (!$["aria-label"])
        return _.value && i.value ? (W = document.querySelector(`[for="${_.value}"]`)) == null ? void 0 : W.innerText : void 0;
    });
    function A() {
      const W = (T, Z) => [T, Z].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": W($["aria-labelledby"], g.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": W($["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": $["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function de() {
      u == null || u.handleControlFocus();
    }
    function we() {
      g.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let xe;
    Xe(() => {
      g.value && (xe = u == null ? void 0 : u.registerControl({
        id: () => _.value,
        element: () => i.value,
        getValue: () => C.value,
        required: () => n.required,
        isFilled: (W) => W === !0
      }));
    }), qt(() => xe == null ? void 0 : xe());
    function ie() {
      const W = r.allValues.value ?? [];
      return [...r.items].filter((T) => gn(W, T.value()));
    }
    const _e = P(() => a.value && ie().map((W) => W.id()).filter(Boolean).join(" ") || void 0);
    if (r) {
      const W = r.items, T = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => _.value
      };
      let Z = c.value;
      Xe(() => {
        s() && W.add(T);
      }), ue(s, (U) => {
        U ? (Z ?? (Z = `reka-checkbox-late-${++Rg}`), c.value = Z, W.add(T)) : (c.value = void 0, W.delete(T));
      }), qt(() => W.delete(T));
    }
    const se = Tg({
      disabled: f,
      state: C
    });
    return yl("checkbox", se, n, i, L), (W, T) => {
      var Z, U, be;
      return w(), E(ce, null, [(w(), H(ri((Z = h(r)) != null && Z.rovingFocus.value ? h(r).RovingFocusItem : h(Pe)), Oe({
        ...(U = h(u)) == null ? void 0 : U.dataAttributes.value,
        "aria-controls": _e.value,
        ...W.$attrs,
        ...h(N),
        ...A()
      }, {
        id: _.value,
        ref: h(o),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": h(na)(C.value) ? "mixed" : C.value,
        "aria-required": m.value,
        "aria-label": W.$attrs["aria-label"] || O.value,
        "data-state": h(Pc)(C.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: h(Pn)(f.value, n.as, n.asChild),
        focusable: (be = h(r)) != null && be.rovingFocus.value ? !f.value : void 0,
        onKeydown: vt(We(() => {
        }, ["prevent"]), ["enter"]),
        onClick: L,
        onFocus: de,
        onBlur: we
      }), {
        default: I(() => [oe(W.$slots, "default", {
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
      ])), !h(r) && b.value && h(B) ? (w(), H(h(Wr), Oe({
        key: 0,
        type: "checkbox",
        checked: !!C.value,
        name: b.value,
        value: e.value,
        disabled: f.value,
        required: m.value
      }, h(N)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : J("v-if", !0)], 64);
    };
  }
}), Tc = qg, Fg = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Te(), n = Ig();
    return (l, o) => (w(), H(h(lo), { present: e.forceMount || h(na)(h(n).state.value) || h(n).state.value === !0 }, {
      default: I(() => [j(h(Pe), Oe({
        ref: h(t),
        "data-state": h(Pc)(h(n).state.value),
        "data-disabled": h(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: I(() => [oe(l.$slots, "default")]),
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
}), Rc = Fg, Mg = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n, currentElement: l } = Te(), o = q(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', r = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function a() {
      var p;
      const s = l.value;
      if (!s || typeof s.matches != "function") {
        o.value = !1;
        return;
      }
      const c = ((p = s.textContent) == null ? void 0 : p.trim()) ?? "", u = s.matches(r) || !!s.querySelector(r), d = s.matches(i) || !!s.querySelector(i);
      o.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return Xe(a), Tp(l, a, {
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
    }), (s, c) => (w(), H(h(Pe), Oe(t, {
      ref: h(n),
      "data-type": "ellipsis",
      "aria-hidden": o.value ? !0 : void 0
    }), {
      default: I(() => [oe(s.$slots, "default", {}, () => [c[0] || (c[0] = Se("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Dg = Mg;
const [_l, Vg] = /* @__PURE__ */ it("PaginationRoot");
var Lg = /* @__PURE__ */ he({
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
    const n = e, l = t, o = zn(), i = ai(), r = P(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? o("paginationLabel") : void 0), { siblingCount: a, disabled: s, showEdges: c } = En(n);
    Te();
    let u;
    const d = /* @__PURE__ */ sn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== u
    }), p = P(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = P({
      get: () => n.clampPage ? Ri(d.value, 1, p.value) : d.value,
      set(v) {
        d.value = Ri(v, 1, p.value);
      }
    });
    return ue([
      () => n.clampPage,
      d,
      p
    ], ([v, g, _]) => {
      const b = Ri(g, 1, _);
      !v || g === b || (u = b, l("update:page", b), d.value = b, Ue(() => u = void 0));
    }, { immediate: !0 }), Vg({
      page: f,
      onPageChange(v) {
        f.value = v;
      },
      pageCount: p,
      siblingCount: a,
      disabled: s,
      showEdges: c
    }), (v, g) => (w(), H(h(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": r.value
    }, {
      default: I(() => [oe(v.$slots, "default", {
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
}), Bg = Lg, Ng = /* @__PURE__ */ he({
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
    const t = e, n = zn(), l = _l();
    Te();
    const o = P(() => l.page.value === 1 || l.disabled.value);
    return (i, r) => (w(), H(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(1))
    }), {
      default: I(() => [oe(i.$slots, "default", {}, () => [r[1] || (r[1] = Se("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), jg = Ng, Ug = /* @__PURE__ */ he({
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
    const t = e, n = zn(), l = _l();
    Te();
    const o = P(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (i, r) => (w(), H(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).pageCount.value))
    }), {
      default: I(() => [oe(i.$slots, "default", {}, () => [r[1] || (r[1] = Se("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Hg = Ug;
function vn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (l, o) => o + e);
}
function Kg(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const ho = "ellipsis";
function zg(e, t, n, l) {
  const i = t, r = Math.max(e - n, 1), a = Math.min(e + n, i);
  if (l) {
    const c = Math.min(2 * n + 5, t) - 2, u = r > 3 && Math.abs(i - c - 1 + 1) > 2 && Math.abs(r - 1) > 2, d = a < i - 2 && Math.abs(i - c) > 2 && Math.abs(i - a) > 2;
    if (!u && d)
      return [
        ...vn(1, c),
        ho,
        i
      ];
    if (u && !d) {
      const f = vn(i - c + 1, i);
      return [
        1,
        ho,
        ...f
      ];
    }
    if (u && d) {
      const f = vn(r, a);
      return [
        1,
        ho,
        ...f,
        ho,
        i
      ];
    }
    return vn(1, i);
  } else {
    const s = n * 2 + 1;
    return t < s ? vn(1, i) : e <= n + 1 ? vn(1, s) : t - e <= n ? vn(t - s + 1, i) : vn(r, a);
  }
}
var Wg = /* @__PURE__ */ he({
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
    Te();
    const n = _l(), l = P(() => Kg(zg(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (o, i) => (w(), H(h(Pe), Hn(An(t)), {
      default: I(() => [oe(o.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), Gg = Wg, Yg = /* @__PURE__ */ he({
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
    const t = e, n = zn();
    Te();
    const l = _l(), o = P(() => l.page.value === t.value), i = P(() => l.disabled.value);
    return (r, a) => (w(), H(h(Pe), Oe(t, {
      "data-type": "page",
      "aria-label": h(n)("paginationPage", { page: e.value }),
      "aria-current": o.value ? "page" : void 0,
      "data-selected": o.value ? "true" : void 0,
      disabled: h(Pn)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (s) => !i.value && h(l).onPageChange(e.value))
    }), {
      default: I(() => [oe(r.$slots, "default", {}, () => [Se(Q(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Jg = Yg, Xg = /* @__PURE__ */ he({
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
    const t = e, n = zn();
    Te();
    const l = _l(), o = P(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (i, r) => (w(), H(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value + 1))
    }), {
      default: I(() => [oe(i.$slots, "default", {}, () => [r[1] || (r[1] = Se("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Zg = Xg, Qg = /* @__PURE__ */ he({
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
    const t = e, n = zn();
    Te();
    const l = _l(), o = P(() => l.page.value <= 1 || l.disabled.value);
    return (i, r) => (w(), H(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value - 1))
    }), {
      default: I(() => [oe(i.$slots, "default", {}, () => [r[1] || (r[1] = Se("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ey = Qg;
const Xl = 100, [ty, ny] = /* @__PURE__ */ it("ProgressRoot"), Wo = (e) => typeof e == "number";
function ly(e, t) {
  return Dn(e) || Wo(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Xl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function oy(e) {
  return Wo(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Xl}\`.`), Xl);
}
var iy = /* @__PURE__ */ he({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: Xl
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => Wo(e) ? `${Math.round(e / t * Xl)}%` : void 0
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
    Te();
    const o = /* @__PURE__ */ sn(n, "modelValue", l), i = P(() => oy(n.max)), r = P(() => ly(o.value, i.value));
    Yt(() => {
      i.value !== n.max && l("update:max", i.value);
    }), Mr(() => {
      r.value !== o.value && (o.value = r.value);
    });
    const a = P(() => Dn(r.value) ? "indeterminate" : r.value === i.value ? "complete" : "loading");
    return ny({
      modelValue: r,
      max: i,
      progressState: a
    }), (s, c) => {
      var u;
      return w(), H(h(Pe), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": i.value,
        "aria-valuemin": 0,
        "aria-valuenow": Wo(r.value) ? r.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, r.value, i.value),
        "aria-label": e.getValueLabel(r.value, i.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": r.value ?? void 0,
        "data-max": i.value
      }, {
        default: I(() => [oe(s.$slots, "default", { modelValue: r.value })]),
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
}), ry = iy, ay = /* @__PURE__ */ he({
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
    const t = e, n = ty();
    return Te(), (l, o) => {
      var i;
      return w(), H(h(Pe), Oe(t, {
        "data-state": h(n).progressState.value,
        "data-value": ((i = h(n).modelValue) == null ? void 0 : i.value) ?? void 0,
        "data-max": h(n).max.value
      }), {
        default: I(() => [oe(l.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), sy = ay;
const [uy, cy] = /* @__PURE__ */ it("SwitchRoot");
var dy = /* @__PURE__ */ he({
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
    const n = e, l = t, { disabled: o } = En(n), i = Ic(n, l, n.defaultValue ?? n.falseValue), r = P(() => i.value === n.trueValue);
    function a() {
      o.value || (i.value = r.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = Te(), u = Hr(c), d = Uu(), p = P(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), f = cy({
      checked: r,
      toggleCheck: a,
      disabled: o
    });
    return yl("switch", f, n, c), (v, g) => (w(), E(ce, null, [j(h(Pe), Oe({
      id: e.id,
      ref: h(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": v.$attrs["aria-label"] || p.value,
      "aria-checked": r.value,
      "aria-required": e.required,
      "data-state": r.value ? "checked" : "unchecked",
      "data-disabled": h(o) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: h(Pn)(h(o), n.as, n.asChild)
    }, {
      ...h(d),
      ...v.$attrs
    }, {
      onClick: a,
      onKeydown: vt(We(a, ["prevent"]), ["enter"])
    }), {
      default: I(() => [oe(v.$slots, "default", {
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
    ]), h(u) && e.name ? (w(), H(h(Wr), Oe({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: h(o),
      required: e.required,
      value: e.value,
      checked: r.value
    }, h(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : J("v-if", !0)], 64));
  }
}), fy = dy, py = /* @__PURE__ */ he({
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
    const t = uy();
    return Te(), (n, l) => (w(), H(h(Pe), {
      "data-state": h(t).checked.value ? "checked" : "unchecked",
      "data-disabled": h(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: I(() => [oe(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), vy = py;
const ji = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), hy = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], my = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ye = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: ji.tone },
    variant: { default: ji.variant },
    size: { default: ji.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (w(), E("button", {
      type: e.type,
      class: nt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (w(), E("span", my)) : oe(t.$slots, "icon", { key: 1 }),
      oe(t.$slots, "default")
    ], 10, hy));
  }
}, gy = ["width", "height"], yy = ["innerHTML"], by = ["href"], je = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = bn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, l) => (w(), E("svg", {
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
      h(t) ? (w(), E("g", {
        key: 0,
        innerHTML: Object.hasOwn(h(t), e.name) ? h(t)[e.name] : null
      }, null, 8, yy)) : (w(), E("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, by))
    ], 8, gy));
  }
}, wy = { class: "lab-choice" }, _y = { key: 0 }, Cy = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ St({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ft(e, "modelValue");
    return (n, l) => (w(), E("label", wy, [
      e.kind === "switch" ? (w(), H(h(fy), Oe({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (o) => t.value = o)
      }, n.$attrs), {
        default: I(() => [
          j(h(vy))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (w(), H(h(Tc), Oe({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (o) => t.value = o)
      }), {
        default: I(() => [
          j(h(Rc), null, {
            default: I(() => [
              e.mixed ? (w(), E("span", _y, "−")) : (w(), H(je, {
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
      oe(n.$slots, "default")
    ]));
  }
}), xy = ["role"], Sy = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, ky = ["stroke"], Oy = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, Ey = {
  key: 1,
  d: "m79 56 10 10"
}, qc = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (w(), E("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      oe(t.$slots, "icon", {}, () => [
        (w(), E("svg", Sy, [
          n[1] || (n[1] = kf('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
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
            e.error ? (w(), E("path", Oy)) : (w(), E("path", Ey))
          ], 8, ky)
        ]))
      ]),
      D("strong", null, Q(e.title), 1),
      oe(t.$slots, "default")
    ], 8, xy));
  }
}, Ay = ["multiple", "accept"], Py = { key: 0 }, $y = { key: 1 }, Iy = {
  key: 0,
  role: "alert"
}, Ty = ["data-state"], Ry = ["src", "onError"], qy = { class: "between" }, Fy = { role: "status" }, My = { dir: "ltr" }, Dy = {
  key: 2,
  class: "row"
}, Vy = {
  key: 2,
  role: "status"
}, Ly = { key: 3 }, By = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: Ii.automatic },
    maxFiles: { type: Number, default: Ii.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: Ii.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = q([]), i = q(), r = q(!1), a = q(!1), s = q([]);
    let c = 0;
    const u = {
      ready: "آماده",
      sending: "در حال ارسال",
      paused: "متوقف",
      failed: "ارتباط قطع شد",
      done: "تکمیل شد",
      cancelled: "لغو شد"
    }, d = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    function p(b) {
      if (r.value = !1, s.value = [], n.single && b.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], i.value.value = "";
        return;
      }
      for (const m of b) {
        const y = m.name.lastIndexOf("."), L = (n.extensions ? y > 0 && n.extensions.split(",").includes(m.name.slice(y).toLowerCase()) : d.includes(m.type)) ? m.size ? m.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : o.value.some(
          (B) => B.file.name === m.name && B.file.size === m.size && B.file.lastModified === m.lastModified
        ) ? "فایل تکراری است" : !n.automatic && o.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (L) {
          s.value.push(m.name + " · " + L);
          continue;
        }
        if (n.single) for (const B of o.value) v(B);
        o.value.push({
          id: ++c,
          file: m,
          url: !n.single && m.type.startsWith("image/") ? URL.createObjectURL(m) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && g(o.value.at(-1));
      }
      i.value.value = "";
    }
    function f(b) {
      URL.revokeObjectURL(b.url), b.url = null;
    }
    function v(b) {
      var m;
      (m = b.controller) == null || m.abort(), b.url && URL.revokeObjectURL(b.url), o.value = o.value.filter((y) => y.id !== b.id);
    }
    async function g(b) {
      if (b.state === "cancelled" && (b.percent = 0), b.state = "sending", n.preview) return;
      const m = new AbortController();
      b.controller = m;
      try {
        if (n.upload && await n.upload(b.file, {
          signal: m.signal,
          destination: b.destination,
          progress: (y) => {
            m.signal.aborted || (b.percent = Math.max(0, Math.min(100, y)));
          }
        }), m.signal.aborted) return;
        b.percent = 100, b.state = "done", l("complete", b.file, b.destination);
      } catch {
        m.signal.aborted || (b.state = "failed");
      }
    }
    const _ = n.preview && setInterval(() => {
      for (const b of o.value)
        if (b.state === "sending") {
          if (a.value && b.percent >= 30) {
            b.state = "failed", a.value = !1;
            continue;
          }
          b.percent = Math.min(b.percent + 5, 100), b.percent === 100 && (b.state = "done", l("complete", b.file, b.destination));
        }
    }, 180);
    return At(() => {
      clearInterval(_), o.value.forEach((b) => {
        var m;
        (m = b.controller) == null || m.abort(), b.url && URL.revokeObjectURL(b.url);
      });
    }), (b, m) => (w(), E("div", {
      class: nt(["upload-demo", { single: e.single }])
    }, [
      D("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: i,
        accept: e.extensions || d.join(","),
        onChange: m[0] || (m[0] = (y) => p(y.target.files))
      }, null, 40, Ay),
      D("button", {
        type: "button",
        class: nt(["upload-zone", { over: r.value }]),
        onClick: m[1] || (m[1] = (y) => i.value.click()),
        onDragover: m[2] || (m[2] = We((y) => r.value = !0, ["prevent"])),
        onDragleave: m[3] || (m[3] = (y) => r.value = !1),
        onDrop: m[4] || (m[4] = We((y) => p(y.dataTransfer.files), ["prevent"]))
      }, [
        j(qc, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (w(), E("small", Py, "هر فایل تا " + Q(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (w(), E("small", $y, "تا " + Q(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + Q(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (w(), E("div", Iy, [
        (w(!0), E(ce, null, Ve(s.value, (y, C) => (w(), E("p", { key: C }, [
          D("bdi", null, Q(y), 1)
        ]))), 128))
      ])) : J("", !0),
      (w(!0), E(ce, null, Ve(o.value, (y) => (w(), E("article", {
        key: y.id,
        "data-state": y.state
      }, [
        y.url ? (w(), E("img", {
          key: 0,
          src: y.url,
          alt: "",
          onError: (C) => f(y)
        }, null, 40, Ry)) : (w(), H(je, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        D("div", null, [
          D("bdi", null, Q(y.file.name), 1),
          j(h(ry), {
            "model-value": y.percent,
            "aria-label": y.file.name
          }, {
            default: I(() => [
              j(h(sy), {
                style: Wt({ width: y.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          D("div", qy, [
            D("small", Fy, Q(u[y.state]) + " · " + Q(y.percent.toLocaleString("fa")) + "٪", 1),
            D("small", My, Q(y.file.size >= 1048576 ? (y.file.size / 1048576).toFixed(1) + "M" : Math.ceil(y.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? J("", !0) : (w(), E("div", Dy, [
          y.state === "sending" ? (w(), H(Ye, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (C) => {
              var L;
              (L = y.controller) == null || L.abort(), y.state = "paused";
            }
          }, {
            default: I(() => [...m[6] || (m[6] = [
              Se("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : y.state !== "done" ? (w(), H(Ye, {
            key: 1,
            size: "sm",
            onClick: (C) => g(y)
          }, {
            default: I(() => [
              Se(Q({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[y.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : J("", !0),
          ["paused", "sending"].includes(y.state) ? (w(), H(Ye, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (C) => {
              var L;
              (L = y.controller) == null || L.abort(), y.state = "cancelled", y.percent = 0;
            }
          }, {
            default: I(() => [...m[7] || (m[7] = [
              Se("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (w(), H(Ye, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + y.file.name,
            onClick: (C) => v(y)
          }, {
            icon: I(() => [
              j(je, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, Ty))), 128)),
      e.preview && !e.automatic ? (w(), H(Cy, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": m[5] || (m[5] = (y) => a.value = y)
      }, {
        default: I(() => [...m[8] || (m[8] = [
          Se("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : J("", !0),
      e.automatic && o.value.some((y) => y.state === "sending") ? (w(), E("small", Vy, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : J("", !0),
      e.preview && !e.automatic ? (w(), E("small", Ly, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : J("", !0)
    ], 2));
  }
}, El = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
});
function Fn(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Ny = {
  key: 0,
  class: "lab-caption"
}, jy = ["disabled", "onClick"], Uy = ["disabled"], Hy = { key: 0 }, Ky = { key: 1 }, zy = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, la = {
  __name: "ComboBox",
  props: /* @__PURE__ */ St({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: El.searchable },
    multiple: { type: Boolean, default: El.multiple },
    grouped: { type: Boolean, default: El.grouped },
    clearable: { type: Boolean, default: El.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: El.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ St(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = q(), o = q(!1), i = q(!1);
    Xe(() => {
      var _, b, m, y;
      o.value = !!((b = (_ = l.value) == null ? void 0 : _.$el) != null && b.closest(".page-size")), i.value = !!((y = (m = l.value) == null ? void 0 : m.$el) != null && y.closest("dialog"));
    });
    const r = Ft(e, "modelValue"), a = t, s = q(""), c = P(
      () => n.options.map(
        (_) => typeof _ == "string" ? { label: _, value: _ } : _
      )
    ), u = P(
      () => n.multiple ? r.value ?? [] : [r.value]
    ), d = P(() => {
      const _ = /* @__PURE__ */ new Map();
      for (const b of c.value) {
        if (!Fn(b.label).includes(Fn(s.value))) continue;
        const m = n.grouped ? b.group || "سایر" : "";
        _.has(m) || _.set(m, []), _.get(m).push(b);
      }
      return Array.from(_);
    });
    function p(_) {
      var b;
      return ((b = c.value.find((m) => m.value === _)) == null ? void 0 : b.label) ?? "";
    }
    function f(_) {
      n.navigation ? a("navigate", _) : r.value = _, s.value = "";
    }
    function v(_) {
      s.value = _, a("search", _);
    }
    function g() {
      n.multiple && !s.value && f(u.value.slice(0, -1));
    }
    return (_, b) => (w(), E(ce, null, [
      e.showLabel ? (w(), E("span", Ny, Q(e.label), 1)) : J("", !0),
      j(h(eg), {
        class: "lab-combo",
        multiple: e.multiple,
        "model-value": r.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": f,
        "onUpdate:open": b[2] || (b[2] = (m) => !m && v(""))
      }, {
        default: I(() => [
          j(h(ng), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: I(() => [
              e.multiple ? (w(!0), E(ce, { key: 0 }, Ve(u.value, (m) => (w(), E("button", {
                key: m,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: We((y) => f(u.value.filter((C) => C !== m)), ["stop"])
              }, Q(p(m)) + " × ", 9, jy))), 128)) : J("", !0),
              j(h(fg), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : p,
                placeholder: e.multiple && u.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (m) => v(m.target.value)),
                onKeydown: vt(g, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && u.value.some((m) => m != null) ? (w(), E("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = We((m) => f(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, Uy)) : J("", !0),
              j(h(Cg), { "aria-label": "گزینه‌ها" }, {
                default: I(() => [
                  j(je, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          j(h(wg), { disabled: i.value }, {
            default: I(() => [
              j(h(ag), {
                class: nt(["lab-popup lab-options", { "lab-page-options": o.value }]),
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: I(() => [
                  j(h(kg), null, {
                    default: I(() => [
                      e.loading ? (w(), E("p", Hy, "در حال بارگذاری…")) : d.value.length ? (w(!0), E(ce, { key: 2 }, Ve(d.value, ([m, y]) => (w(), H(h(cg), { key: m }, {
                        default: I(() => [
                          m ? (w(), H(h(yg), { key: 0 }, {
                            default: I(() => [
                              Se(Q(m), 1)
                            ]),
                            _: 2
                          }, 1024)) : J("", !0),
                          (w(!0), E(ce, null, Ve(y, (C) => (w(), H(h(vg), {
                            key: C.value,
                            value: C.value,
                            disabled: C.disabled || !!(e.multiple && e.max && u.value.length >= e.max && !u.value.includes(C.value))
                          }, {
                            default: I(() => [
                              e.multiple ? (w(), E("span", zy, [
                                j(h(Tc), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": u.value.includes(C.value)
                                }, {
                                  default: I(() => [
                                    j(h(Rc), null, {
                                      default: I(() => [
                                        j(je, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : J("", !0),
                              Se(" " + Q(C.label), 1),
                              !o.value && !e.multiple ? (w(), H(h(mg), { key: 1 }, {
                                default: I(() => [
                                  j(je, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : J("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (w(), E("p", Ky, "نتیجه‌ای پیدا نشد"))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      }, 8, ["multiple", "model-value", "disabled"])
    ], 64));
  }
}, al = {
  __name: "SelectBox",
  setup(e) {
    const t = q(), n = Et([]), l = q(), o = q(""), i = q(!1), r = q(!1);
    let a = "";
    function s() {
      var v, g, _;
      const u = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (b, m) => ({ label: b.label, value: m, disabled: b.disabled })), p = JSON.stringify(d);
      p !== a && (n.value = d, a = p), l.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, r.value = u.required && !u.value;
      const f = u.closest("label");
      o.value = u.getAttribute("aria-label") || ((_ = (g = f == null ? void 0 : f.firstChild) == null ? void 0 : g.textContent) == null ? void 0 : _.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), Ue(s);
    }
    return Xe(s), Ln(s), (u, d) => (w(), E("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      D("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: d[0] || (d[0] = We((p) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        oe(u.$slots, "default")
      ], 32),
      j(la, {
        label: o.value,
        options: n.value,
        disabled: i.value,
        required: r.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": l.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, Wy = { class: "ck-field" }, Gy = ["aria-required", "id", "aria-describedby", "aria-invalid"], Yy = ["value"], Jy = ["aria-required", "id", "aria-describedby", "aria-invalid"], Xy = ["aria-required", "id", "aria-describedby", "aria-invalid"], Zy = ["id", "role"], Qy = { key: 1 }, Vt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = Ft(e, "modelValue"), n = li();
    return (l, o) => (w(), E("div", Wy, [
      j(h(Pg), { for: h(n) }, {
        default: I(() => [
          Se(Q(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (w(), H(al, { key: 0 }, {
        default: I(() => [
          wt(D("select", Oe(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: h(n),
            "onUpdate:modelValue": o[0] || (o[0] = (i) => t.value = i),
            "aria-describedby": h(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (w(!0), E(ce, null, Ve(e.options, (i) => (w(), E("option", {
              key: i,
              value: i
            }, Q(i), 9, Yy))), 128))
          ], 16, Gy), [
            [Ll, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? wt((w(), E("textarea", Oe({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Jy)), [
        [Wl, t.value]
      ]) : wt((w(), E("input", Oe({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[2] || (o[2] = (i) => t.value = i),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Xy)), [
        [lp, t.value]
      ]),
      oe(l.$slots, "action", { id: h(n) }),
      wt(D("small", {
        id: h(n) + "-hint",
        class: nt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? oe(l.$slots, "hintIcon", { key: 0 }) : J("", !0),
        Se(Q(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (w(), E("span", Qy, Q(String(t.value ?? "").length) + " از " + Q(l.$attrs.maxlength) + " نویسه", 1)) : J("", !0)
      ], 10, Zy), [
        [It, e.error || e.help || e.counter]
      ])
    ]));
  }
}), ps = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ St({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ft(e, "modelValue"), n = q(!1);
    return ue(t, (l) => {
      l || (n.value = !1);
    }), (l, o) => (w(), H(Vt, Oe({
      modelValue: t.value,
      "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: I(({ id: i }) => [
        j(Ye, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: o[0] || (o[0] = (r) => n.value = !n.value)
        }, {
          default: I(() => [
            j(je, {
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
}), mo = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), eb = {
  key: 0,
  class: "dialog-head"
}, tb = { class: "dialog-body" }, nb = {
  key: 2,
  class: "dialog-actions"
}, Fc = {
  __name: "Overlay",
  props: /* @__PURE__ */ St({
    title: String,
    drawer: { type: Boolean, default: mo.drawer },
    header: { type: Boolean, default: mo.header },
    close: { type: Boolean, default: mo.close },
    footer: { type: Boolean, default: mo.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ft(e, "modelValue");
    let n;
    function l() {
      n = document.activeElement;
    }
    function o(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, r) => (w(), H(h(kv), {
      open: t.value,
      "onUpdate:open": r[0] || (r[0] = (a) => t.value = a)
    }, {
      default: I(() => [
        j(h(ih), null, {
          default: I(() => [
            j(h(nh), { class: "lab-mask" }),
            j(h(Zv), {
              class: nt(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: o
            }, {
              default: I(() => [
                e.header && (e.title || e.close) ? (w(), E("div", eb, [
                  e.title ? (w(), H(h(ts), { key: 0 }, {
                    default: I(() => [
                      Se(Q(e.title), 1)
                    ]),
                    _: 1
                  })) : J("", !0),
                  e.close ? (w(), H(h(Ev), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: I(() => [...r[1] || (r[1] = [
                      Se("×", -1)
                    ])]),
                    _: 1
                  })) : J("", !0)
                ])) : J("", !0),
                !e.header || !e.title ? (w(), H(h(ts), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: I(() => [
                    Se(Q(e.label), 1)
                  ]),
                  _: 1
                })) : J("", !0),
                D("div", tb, [
                  oe(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (w(), E("div", nb, [
                  oe(i.$slots, "footer")
                ])) : J("", !0)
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
}, lb = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, ob = { class: "dt-photo" }, ib = ["src", "alt"], vs = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = q(!1);
    return ue(
      () => t.src,
      () => n.value = !1
    ), (l, o) => (w(), E("span", ob, [
      e.src && !n.value ? (w(), E("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: o[0] || (o[0] = (i) => n.value = !0)
      }, null, 40, ib)) : (w(), H(je, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function rb(e, t, { search: n = "", filters: l = {}, sort: o = [], locale: i = "fa" }) {
  const r = Fn(n), a = t.filter((d) => d.searchable !== !1), s = [];
  for (const { key: d, type: p } of t) {
    const f = l[d];
    if (f != null) {
      if (p === "number" || p === "date") {
        const v = p === "number" ? (g) => Number(
          String(g).replace(/[۰-۹٠-٩]/g, (_) => _.charCodeAt(0) & 15)
        ) : String;
        for (const g of ["min", "max"]) {
          if (f[g] == null || f[g] === "") continue;
          const _ = v(f[g]);
          s.push(
            (b) => b[d] != null && b[d] !== "" && (g === "min" ? v(b[d]) >= _ : v(b[d]) <= _)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const v = new Set(f);
          s.push((g) => v.has(g[d]));
        }
      } else if (Fn(f)) {
        const v = Fn(f);
        s.push((g) => Fn(g[d]).includes(v));
      }
    }
  }
  const c = r || s.length ? e.filter(
    (d) => s.every((p) => p(d)) && (!r || a.some((p) => Fn(d[p.key]).includes(r)))
  ) : e;
  if (!o.length) return c;
  const u = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, p) => {
    for (const { key: f, desc: v } of o) {
      const g = d[f], _ = p[f];
      if (g == null && _ == null) continue;
      if (g == null || _ == null) return g == null ? 1 : -1;
      const b = typeof g == "number" && typeof _ == "number" ? g - _ : u(g, _);
      if (b) return v ? -b : b;
    }
    return 0;
  });
}
function ab(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function sb(e, t, n) {
  const l = e.find((i) => i.key === t), o = n ? e.slice() : [];
  return l ? l.desc ? o.filter((i) => i.key !== t) : n ? o.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...o, { key: t, desc: !1 }];
}
function ub(e, t) {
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
function Al(e, t = {}) {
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
const Bl = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var o;
  return Ct("span", { class: "pill", "data-tone": e }, [
    (o = n.default) == null ? void 0 : o.call(n),
    t && Ct(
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
Bl.props = ["tone", "removeLabel"];
Bl.emits = ["remove"];
const oa = ({ tone: e = "info", toast: t }, { slots: n, emit: l }) => {
  var o;
  return Ct(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (o = n.default) == null ? void 0 : o.call(n),
      t && Ct(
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
oa.props = { tone: String, toast: Boolean };
oa.emits = ["dismiss"];
const yr = ({ skeleton: e, label: t = "در حال بارگذاری" }) => Ct("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  Ct("span", { class: e ? "ck-hidden" : "ck-spin" }),
  Ct("span", { class: e ? "ck-hidden" : "" }, t)
]);
yr.props = { skeleton: Boolean, label: String };
const Mc = ({ items: e, label: t = "مسیر صفحه" }) => Ct(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: l }, o) => o === e.length - 1 ? Ct("span", { "aria-current": "page" }, n) : Ct("a", { href: l }, n)
  )
);
Mc.props = ["items", "label"];
const Ui = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), cb = {
  __name: "Pagination",
  props: /* @__PURE__ */ St({
    total: Number,
    edges: { type: Boolean, default: Ui.edges },
    siblings: { type: Number, default: Ui.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: Ui.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ft(e, "modelValue");
    return (n, l) => (w(), H(h(Bg), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (o) => t.value = o),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: I(() => [
        j(h(Gg), { class: "ck-pages lab-pages" }, {
          default: I(({ items: o }) => [
            e.edges ? (w(), H(h(jg), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: I(() => [...l[1] || (l[1] = [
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
            })) : J("", !0),
            j(h(ey), { "aria-label": "قبلی" }, {
              default: I(() => [
                j(je, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (w(!0), E(ce, null, Ve(o, (i, r) => (w(), E(ce, { key: r }, [
              i.type === "page" ? (w(), H(h(Jg), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: I(() => [
                  Se(Q(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (w(), H(h(Dg), {
                key: 1,
                index: r
              }, {
                default: I(() => [...l[2] || (l[2] = [
                  Se("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            j(h(Zg), { "aria-label": "بعدی" }, {
              default: I(() => [
                j(je, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (w(), H(h(Hg), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: I(() => [...l[3] || (l[3] = [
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
            })) : J("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, db = ["aria-label", "placeholder", "onKeydown"], fb = ["aria-label"], pb = {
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
    const t = e, n = Ft(e, "modelValue"), l = q(n.value), o = q();
    let i;
    ue(n, (c) => {
      clearTimeout(i), l.value = c;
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
    return At(() => clearTimeout(i)), (c, u) => (w(), E("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => o.value.focus())
    }, [
      oe(c.$slots, "default"),
      wt(D("input", {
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
          vt(We(r, ["prevent"]), ["enter"]),
          vt(We(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, db), [
        [Wl, l.value]
      ]),
      e.clearLabel && l.value ? (w(), E("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          a(), o.value.focus();
        })
      }, [...u[3] || (u[3] = [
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
      ])], 8, fb)) : J("", !0)
    ]));
  }
}, vb = Object.freeze({ calendar: "persian" }), xn = 864e5, hb = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), mb = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), tl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function _i(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    hb.formatToParts(e * xn).map((o) => [o.type, Number(o.value)])
  );
  return { year: l, month: t, date: n };
}
const br = (e) => new Date(e * xn).toISOString().slice(0, 10), go = (e) => Date.parse(e + "T00:00:00Z") / xn;
function Hi() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / xn;
}
function gb(e) {
  const { year: t, month: n, date: l } = _i(e);
  return tl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function Ci(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / xn;
  return n - _i(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const hs = Ci(1200), ms = Ci(1600) - 1, Ki = (e) => (e % 7 + 12) % 7;
function Dc(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function yb(e) {
  const t = Dc(e);
  if (!t) return null;
  const [n, l, o] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || o < 1 || o > 31) return null;
  const i = Ci(n, l) + o - 1;
  return _i(i).month === l ? i : null;
}
const bb = { months: mb, parts: _i, start: Ci, display: gb, parse: yb }, Vc = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * xn);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / xn;
  },
  display(e) {
    return tl(br(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Dc(e);
    if (!t) return null;
    const [n, l, o] = t;
    if (n < 1e3 || l < 1 || l > 12 || o < 1 || o > 31) return null;
    const i = Date.UTC(n, l - 1, o) / xn;
    return Vc.parts(i).month === l ? i : null;
  }
}, wb = { class: "ck-field" }, _b = ["for"], Cb = { class: "ck-date" }, xb = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Sb = ["aria-label", "disabled"], kb = ["id"], Ob = ["aria-label"], Eb = { class: "between" }, Ab = { class: "ck-month" }, Pb = ["disabled"], $b = ["value"], Ib = ["value", "disabled"], Tb = ["value"], Rb = ["value"], qb = ["disabled"], Fb = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Mb = { class: "ck-actions" }, Db = ["disabled"], gs = {
  __name: "DatePicker",
  props: /* @__PURE__ */ St({
    label: { default: "تاریخ" },
    calendar: { default: vb.calendar },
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
      () => t.calendar === "gregory" ? Vc : bb
    ), l = (T) => n.value.parts(T), o = (T, Z) => n.value.start(T, Z), i = (T) => n.value.display(T), r = (T) => n.value.parse(T), a = P(() => n.value.months), s = Ft(e, "modelValue"), c = li(), u = q(), d = q(), p = q(""), f = q(""), v = q(Hi()), g = q(Hi()), _ = P(
      () => t.min ? Math.max(hs, go(t.min)) : hs
    ), b = P(
      () => t.max ? Math.min(ms, go(t.max)) : ms
    ), m = P(() => s.value ? go(s.value) : null), y = P(() => l(v.value)), C = P(() => o(y.value.year, y.value.month)), L = P(
      () => y.value.month === 12 ? o(y.value.year + 1) : o(y.value.year, y.value.month + 1)
    ), B = P(
      () => Array.from(
        { length: Math.max(0, l(b.value).year - l(_.value).year + 1) },
        (T, Z) => l(_.value).year + Z
      )
    );
    function N(T) {
      return T >= _.value && T <= b.value;
    }
    function $(T = "") {
      var Z;
      f.value = T, (Z = d.value) == null || Z.setCustomValidity(T);
    }
    function O(T) {
      $(
        T == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : N(T) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ue(
      [s, d, n],
      ([T]) => {
        const Z = T ? go(T) : null;
        p.value = Z === null ? "" : Number.isFinite(Z) ? i(Z) : T, T ? O(Z) : $();
      },
      { immediate: !0 }
    ), ue([_, b], () => O(r(p.value)));
    function A() {
      const T = r(p.value);
      O(T), f.value || (s.value = T === null ? "" : br(T), T !== null && (p.value = i(T)));
    }
    function de(T) {
      N(T) && (s.value = br(T), p.value = i(T), $(), u.value.close());
    }
    function we() {
      p.value = "", s.value = "", $(), u.value.close(), d.value.focus();
    }
    function xe(T, Z = !0) {
      v.value = Math.max(_.value, Math.min(b.value, T)), Z && Ue(() => {
        var U;
        return (U = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : U.focus();
      });
    }
    function ie() {
      g.value = Hi(), u.value.showModal(), xe(Number.isFinite(m.value) ? m.value : g.value);
    }
    function _e(T, Z, U = !1) {
      const be = Z === 12 ? o(T + 1) : o(T, Z + 1);
      xe(Math.min(o(T, Z) + y.value.date - 1, be - 1), U);
    }
    function se(T, Z = !1) {
      const { year: U, month: be } = l(T > 0 ? L.value : C.value - 1);
      _e(U, be, Z);
    }
    function W(T) {
      const Z = v.value, U = getComputedStyle(u.value).direction === "rtl", be = {
        ArrowLeft: U ? 1 : -1,
        ArrowRight: U ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -Ki(Z),
        End: 6 - Ki(Z)
      }[T.key];
      if (be !== void 0) xe(Z + be);
      else if (["PageUp", "PageDown"].includes(T.key)) {
        const Ee = T.key === "PageUp" ? -1 : 1;
        T.shiftKey ? _e(y.value.year + Ee, y.value.month, !0) : se(Ee, !0);
      } else return;
      T.preventDefault();
    }
    return (T, Z) => (w(), E("div", wb, [
      D("label", { for: h(c) }, Q(e.label), 9, _b),
      D("div", Cb, [
        wt(D("input", {
          ref_key: "input",
          ref: d,
          id: h(c),
          "onUpdate:modelValue": Z[0] || (Z[0] = (U) => p.value = U),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": h(c) + "hint",
          onInput: Z[1] || (Z[1] = (U) => $()),
          onInvalid: Z[2] || (Z[2] = (U) => O(r(p.value))),
          onBlur: A,
          onKeydown: [
            vt(We(A, ["prevent"]), ["enter"]),
            vt(We(ie, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, xb), [
          [Wl, p.value]
        ]),
        D("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > b.value,
          onClick: ie
        }, [...Z[10] || (Z[10] = [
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
        ])], 8, Sb)
      ]),
      D("small", {
        id: h(c) + "hint",
        "aria-live": "polite",
        class: nt({ "ck-error": f.value })
      }, Q(f.value || "سال / ماه / روز"), 11, kb),
      D("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: Z[9] || (Z[9] = We((U) => u.value.close(), ["self"]))
      }, [
        D("div", null, [
          D("div", Eb, [
            D("strong", null, Q(e.label), 1),
            D("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: Z[3] || (Z[3] = (U) => u.value.close())
            }, " × ")
          ]),
          D("div", Ab, [
            D("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= _.value,
              onClick: Z[4] || (Z[4] = (U) => se(-1))
            }, " ‹ ", 8, Pb),
            j(al, null, {
              default: I(() => [
                D("select", {
                  "aria-label": "ماه",
                  value: y.value.month,
                  onChange: Z[5] || (Z[5] = (U) => _e(y.value.year, +U.target.value))
                }, [
                  (w(!0), E(ce, null, Ve(a.value, (U, be) => (w(), E("option", {
                    key: U,
                    value: be + 1,
                    disabled: be + 1 < (y.value.year === l(_.value).year ? l(_.value).month : 1) || be + 1 > (y.value.year === l(b.value).year ? l(b.value).month : 12)
                  }, Q(U), 9, Ib))), 128))
                ], 40, $b)
              ]),
              _: 1
            }),
            j(al, null, {
              default: I(() => [
                D("select", {
                  "aria-label": "سال",
                  value: y.value.year,
                  onChange: Z[6] || (Z[6] = (U) => _e(+U.target.value, y.value.month))
                }, [
                  (w(!0), E(ce, null, Ve(B.value, (U) => (w(), E("option", {
                    key: U,
                    value: U
                  }, Q(h(tl)(U)), 9, Rb))), 128))
                ], 40, Tb)
              ]),
              _: 1
            }),
            D("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: L.value > b.value,
              onClick: Z[7] || (Z[7] = (U) => se(1))
            }, " › ", 8, qb)
          ]),
          D("div", {
            class: "ck-grid",
            onKeydown: W
          }, [
            (w(), E(ce, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (U) => D("small", { key: U }, Q(U), 1)), 64)),
            (w(!0), E(ce, null, Ve(h(Ki)(C.value), (U) => (w(), E("span", {
              key: "pad" + U
            }))), 128)),
            (w(!0), E(ce, null, Ve(L.value - C.value, (U) => (w(), E("button", {
              type: "button",
              key: U,
              "aria-label": h(tl)(U) + " " + a.value[y.value.month - 1] + " " + h(tl)(y.value.year),
              tabindex: C.value + U - 1 === v.value ? 0 : -1,
              disabled: !N(C.value + U - 1),
              "aria-current": C.value + U - 1 === g.value ? "date" : void 0,
              "aria-pressed": C.value + U - 1 === m.value,
              onClick: (be) => de(C.value + U - 1)
            }, Q(h(tl)(U)), 9, Fb))), 128))
          ], 32),
          D("div", Mb, [
            D("button", {
              type: "button",
              disabled: !N(g.value),
              onClick: Z[8] || (Z[8] = (U) => de(g.value))
            }, " امروز", 8, Db),
            e.required ? J("", !0) : (w(), E("button", {
              key: 0,
              type: "button",
              onClick: we
            }, " پاک کردن "))
          ])
        ])
      ], 8, Ob)
    ]));
  }
}, Vb = { key: 0 }, Lb = { key: 1 }, Bb = { class: "row" }, Nb = {
  __name: "TableFilters",
  props: /* @__PURE__ */ St({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ St(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = Ft(e, "modelValue"), o = t, i = q({});
    ue(l, (a) => {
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
      for (const [s, c] of Object.entries(i.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (a[s] = c);
      o("apply", a), l.value = !1;
    }
    return (a, s) => (w(), H(Fc, {
      modelValue: l.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => l.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: I(() => [
        l.value ? (w(), E("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: We(r, ["prevent"])
        }, [
          (w(!0), E(ce, null, Ve(e.columns, (c) => (w(), E(ce, {
            key: c.key
          }, [
            c.options ? (w(), E("div", Vb, [
              j(la, {
                "show-label": "",
                modelValue: i.value[c.key],
                "onUpdate:modelValue": (u) => i.value[c.key] = u,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (w(), E("fieldset", Lb, [
              D("legend", null, Q(c.label), 1),
              c.type === "date" ? (w(), E(ce, { key: 0 }, [
                j(gs, {
                  label: "از تاریخ",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(gs, {
                  label: "تا تاریخ",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (w(), E(ce, { key: 1 }, [
                j(Vt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(Vt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (w(), H(Vt, {
              key: 2,
              label: c.label,
              modelValue: i.value[c.key],
              "onUpdate:modelValue": (u) => i.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          D("div", Bb, [
            j(Ye, { type: "submit" }, {
              default: I(() => [...s[2] || (s[2] = [
                Se("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            j(Ye, {
              variant: "ghost",
              onClick: s[0] || (s[0] = (c) => {
                o("apply", {}), l.value = !1;
              })
            }, {
              default: I(() => [...s[3] || (s[3] = [
                Se("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : J("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, jb = ["data-view", "data-density"], Ub = { class: "dt-head" }, Hb = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Kb = ["title", "aria-label", "aria-pressed", "onClick"], zb = {
  key: 0,
  class: "dt-tools dt-primary"
}, Wb = { key: 0 }, Gb = ["aria-expanded"], Yb = {
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Jb = { class: "dt-form" }, Xb = { key: 0 }, Zb = { key: 1 }, Qb = ["checked", "disabled", "onChange"], e0 = ["aria-pressed", "aria-label", "onClick"], t0 = ["disabled", "aria-label", "onClick"], n0 = ["disabled", "aria-label", "onClick"], l0 = { key: 2 }, o0 = {
  key: 3,
  class: "dt-tools"
}, i0 = ["onClick"], r0 = {
  key: 4,
  class: "dt-tools dt-selection"
}, a0 = {
  key: 5,
  class: "dt-cardtools"
}, s0 = { key: 0 }, u0 = ["disabled", "checked", "indeterminate"], c0 = ["value"], d0 = ["onClick"], f0 = {
  key: 6,
  class: "dt-records"
}, p0 = ["onClick"], v0 = { class: "dt-record-top" }, h0 = ["type", "name", "aria-label", "checked", "onChange"], m0 = { class: "dt-record-title" }, g0 = ["aria-expanded", "onClick"], y0 = {
  key: 1,
  class: "dt-description"
}, b0 = ["aria-label", "aria-busy"], w0 = ["aria-label"], _0 = {
  key: 0,
  style: { width: "48px" }
}, C0 = {
  key: 1,
  style: { width: "48px" }
}, x0 = {
  key: 0,
  scope: "col"
}, S0 = ["disabled", "checked", "indeterminate"], k0 = {
  key: 1,
  class: "ck-hidden"
}, O0 = {
  key: 1,
  scope: "col"
}, E0 = ["aria-sort"], A0 = ["onClick", "title"], P0 = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], $0 = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, I0 = { key: 0 }, T0 = ["onClick"], R0 = { key: 0 }, q0 = ["type", "name", "aria-label", "checked", "onChange"], F0 = { key: 1 }, M0 = ["aria-label", "aria-expanded", "onClick"], D0 = {
  key: 2,
  class: "dt-actions"
}, V0 = { class: "record-actions" }, L0 = { key: 0 }, B0 = ["colspan"], N0 = { class: "dt-message" }, j0 = {
  key: 9,
  class: "dt-message"
}, U0 = {
  key: 10,
  class: "dt-message"
}, H0 = {
  key: 11,
  class: "dt-foot"
}, K0 = {
  key: 0,
  class: "page-size"
}, z0 = ["value"], W0 = { "aria-live": "polite" }, G0 = {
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
    const n = e, l = t;
    function o(M, F) {
      var k;
      !M.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((k = window.getSelection()) != null && k.toString()) && l("open", F);
    }
    const i = Ft(e, "selected"), r = P(() => ({
      ...lb,
      ...n.features
    })), a = q(!1), s = li(), c = q(1), u = q(n.sizes[0]), d = q(""), p = q({}), f = q([]), v = q(/* @__PURE__ */ new Set()), g = q(!1), _ = q(!1), b = Et({ rows: [], total: 0 }), m = q(!1), y = q(!1), C = q(0), L = P(() => n.loading || m.value), B = P(
      () => n.error || (y.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), N = (M) => M.toLocaleString(n.locale), $ = (M) => M[n.rowKey], O = P(
      () => n.columns.filter((M) => M.filterable !== !1)
    ), A = P((M) => {
      const F = {
        locale: n.locale,
        search: r.value.search ? d.value : "",
        sort: r.value.sort ? f.value : [],
        filters: r.value.filters ? { ...p.value } : {}
      };
      return M && M.search === F.search && M.locale === F.locale && JSON.stringify(M.sort) === JSON.stringify(F.sort) && JSON.stringify(M.filters) === JSON.stringify(F.filters) ? M : F;
    }), de = P(() => [...n.sizes].sort((M, F) => M - F)), we = P(() => r.value.pagination ? u.value : 0);
    ue(
      [A, we],
      () => {
        c.value = 1, v.value.clear();
      },
      { flush: "sync" }
    ), ue(
      () => n.sizes,
      (M) => {
        M.includes(u.value) || (u.value = M[0]);
      }
    ), ue(
      () => r.value.selection,
      () => i.value = []
    ), ue(
      () => r.value.multiSort,
      (M) => {
        M || (f.value = f.value.slice(0, 1));
      }
    );
    const xe = P(
      () => n.loadPage ? b.value.rows : rb(n.rows, n.columns, A.value)
    ), ie = P(
      () => n.loadPage ? b.value.total : xe.value.length
    ), _e = P(
      () => we.value ? Math.max(1, Math.ceil(ie.value / we.value)) : 1
    );
    ue([c], () => v.value.clear()), ue(_e, (M) => {
      c.value > M && (c.value = M);
    });
    const se = P(
      () => n.loadPage ? xe.value : ab(xe.value, c.value, we.value)
    );
    ue(se, (M) => l("visible", M), { immediate: !0 }), ue(
      [() => n.loadPage, A, c, we, C],
      async ([M, F, k, pe], ct, Gn) => {
        if (m.value = !1, y.value = !1, !M) return;
        const Pt = new AbortController();
        Gn(() => Pt.abort()), m.value = !0;
        try {
          const Zt = await M(
            {
              ...F,
              sort: JSON.parse(JSON.stringify(F.sort)),
              filters: JSON.parse(JSON.stringify(F.filters)),
              page: k,
              size: pe
            },
            Pt.signal
          );
          if (Pt.signal.aborted) return;
          if (!Array.isArray(Zt.rows) || !Number.isSafeInteger(Zt.total) || Zt.total < 0)
            throw Error("Invalid page");
          b.value = Zt, l("loaded", Zt.total);
        } catch (Zt) {
          Pt.signal.aborted || (y.value = !0, l("load-error", Zt));
        } finally {
          Pt.signal.aborted || (m.value = !1);
        }
      },
      { immediate: !0 }
    );
    function W() {
      C.value++, l("retry");
    }
    const T = P(() => new Set(i.value)), Z = P(
      () => se.value.filter((M) => T.value.has($(M))).length
    );
    function U(M) {
      const F = new Set(i.value);
      for (const k of se.value)
        M ? F.add($(k)) : F.delete($(k));
      i.value = [...F];
    }
    function be(M, F) {
      const k = $(M);
      i.value = r.value.selection === "single" ? [k] : F ? [...i.value, k] : i.value.filter((pe) => pe !== k);
    }
    function Ee(M) {
      v.value.has(M) ? v.value.delete(M) : v.value.add(M);
    }
    const Qe = P(
      () => n.storageKey && r.value.persist ? "ck:table:1:" + n.storageKey : null
    ), Re = q(!0);
    function $e() {
      try {
        return Qe.value ? JSON.parse(localStorage.getItem(Qe.value)) : null;
      } catch {
        return Re.value = !1, null;
      }
    }
    const ze = $e();
    n.sizes.includes(ze == null ? void 0 : ze.size) && (u.value = ze.size);
    const ae = q(Al(n.columns, ze));
    ue(Qe, () => {
      Re.value = !0;
      const M = $e();
      ae.value = Al(n.columns, M), u.value = n.sizes.includes(M == null ? void 0 : M.size) ? M.size : n.sizes[0];
    }), ue(
      () => n.columns,
      (M) => ae.value = Al(M, ae.value)
    );
    const Be = q(!1);
    ue(
      [ae, u, Be],
      ([M, F, k]) => {
        if (Qe.value && !k)
          try {
            localStorage.setItem(Qe.value, JSON.stringify({ ...M, size: F })), Re.value = !0;
          } catch {
            Re.value = !1;
          }
      },
      { deep: !0 }
    );
    const De = P(
      () => ["density", "hide", "reorder", "pin"].some((M) => r.value[M])
    ), Ze = P(() => new Map(n.columns.map((M) => [M.key, M]))), lt = P(() => r.value.pin ? ae.value.pin : null), x = P(() => (r.value.reorder ? ae.value.order : [...Ze.value.keys()]).filter((F) => !r.value.hide || !ae.value.hidden.includes(F)).map((F) => Ze.value.get(F)).sort((F, k) => +(k.key === lt.value) - +(F.key === lt.value))), S = P(
      () => +!!r.value.selection + +!!r.value.details + +!!r.value.actions
    ), R = P(() => {
      const M = r.value.reorder ? ae.value.order : [...Ze.value.keys()];
      return lt.value ? [lt.value, ...M.filter((F) => F !== lt.value)] : M;
    });
    function G(M, F) {
      const k = [...R.value];
      !k[M + F] || k[M] === lt.value || k[M + F] === lt.value || (k.splice(M + F, 0, ...k.splice(M, 1)), ae.value.order = k);
    }
    function K(M) {
      M.some((F) => Ze.value.has(F)) && (ae.value.hidden = ae.value.order.filter((F) => !M.includes(F)), ae.value.hidden.includes(lt.value) && (ae.value.pin = null));
    }
    function z() {
      ae.value = Al(n.columns), u.value = n.sizes[0];
    }
    function re(M, F) {
      const k = ae.value.order;
      k.splice(M + F, 0, ...k.splice(M, 1));
    }
    function ee(M) {
      return r.value.resize ? ae.value.widths[M.key] : M.width || 150;
    }
    function te(M, F) {
      ae.value.widths[M.key] = Math.max(100, Math.min(600, F));
    }
    function Y(M) {
      return getComputedStyle(M).direction === "rtl";
    }
    function me(M, F) {
      const k = M.currentTarget, pe = Y(k) ? -1 : 1, ct = ee(F), Gn = M.clientX;
      k.setPointerCapture(M.pointerId), Be.value = !0, k.onpointermove = (Pt) => te(F, ct + pe * (Pt.clientX - Gn)), k.onlostpointercapture = () => {
        k.onpointermove = null, Be.value = !1;
      };
    }
    function le(M) {
      return A.value.sort.find((F) => F.key === M.key);
    }
    function ve() {
      f.value = [];
    }
    function Ce(M, F) {
      f.value = sb(
        f.value,
        M.key,
        r.value.multiSort && (F.shiftKey || a.value)
      );
    }
    function V() {
      const M = ub(
        n.loadPage ? se.value : xe.value,
        x.value.filter((k) => k.exportable !== !1)
      ), F = document.createElement("a");
      F.href = URL.createObjectURL(
        new Blob([M], { type: "text/csv;charset=utf-8" })
      ), F.download = n.title + ".csv", F.click(), setTimeout(() => URL.revokeObjectURL(F.href), 1e3);
    }
    const X = q(), ne = q(!1), fe = q(""), ge = q(!1), Ae = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, qe = P(
      () => n.views.includes(fe.value) ? fe.value : ne.value && n.views.includes("cards") ? "cards" : n.views[0] || "table"
    );
    let Ke;
    Xe(() => {
      n.views.length > 1 && (Ke = new ResizeObserver(
        ([M]) => ne.value = M.contentRect.width < 580
      ), Ke.observe(X.value));
    }), At(() => Ke == null ? void 0 : Ke.disconnect());
    const ut = P(() => n.imageKey && r.value.images !== !1), Ne = q("");
    return (M, F) => (w(), E("section", {
      ref_key: "host",
      ref: X,
      class: nt(["dt", { "dt-more": ge.value }]),
      "data-view": qe.value,
      "data-density": r.value.density ? ae.value.density : "normal"
    }, [
      D("div", Ub, [
        D("h2", null, [
          Se(Q(e.title) + " ", 1),
          D("small", null, Q(N(ie.value)), 1)
        ]),
        e.views.length > 1 ? (w(), E("div", Hb, [
          (w(!0), E(ce, null, Ve(e.views, (k) => (w(), E("button", {
            type: "button",
            key: k,
            title: Ae[k][0],
            "aria-label": Ae[k][0],
            "aria-pressed": qe.value === k,
            onClick: (pe) => fe.value = k
          }, [
            j(je, {
              name: Ae[k][1],
              size: 17
            }, null, 8, ["name"]),
            D("span", null, Q(Ae[k][0]), 1)
          ], 8, Kb))), 128))
        ])) : J("", !0),
        r.value.sort && r.value.multiSort && qe.value === "table" ? oe(M.$slots, "sortTools", {
          key: 1,
          clear: ve,
          orders: A.value.sort
        }) : J("", !0),
        oe(M.$slots, "toolbar")
      ]),
      r.value.search || r.value.filters || De.value || r.value.csv || r.value.multiSort && r.value.sort ? (w(), E("div", zb, [
        r.value.search ? (w(), H(pb, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: d.value,
          "onUpdate:modelValue": F[0] || (F[0] = (k) => d.value = k),
          label: "جست‌وجو در " + e.title
        }, {
          default: I(() => [
            j(je, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : J("", !0),
        r.value.filters ? (w(), H(Ye, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": _.value,
          onClick: F[1] || (F[1] = (k) => {
            _.value = !_.value, g.value = !1, ge.value = !1;
          })
        }, {
          default: I(() => [
            j(je, {
              name: "funnel",
              size: 16
            }),
            F[19] || (F[19] = Se("فیلتر ", -1)),
            Object.keys(p.value).length ? (w(), E("span", Wb, Q(N(Object.keys(p.value).length)), 1)) : J("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : J("", !0),
        De.value || r.value.csv || r.value.sort && r.value.multiSort ? (w(), E("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": ge.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: F[2] || (F[2] = (k) => {
            ge.value = !ge.value, g.value = !1, _.value = !1;
          })
        }, [
          j(je, { name: "ellipsis" })
        ], 8, Gb)) : J("", !0),
        r.value.sort && r.value.multiSort && !M.$slots.sortTools ? wt((w(), H(Ye, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": a.value,
          size: "sm",
          variant: a.value ? "soft" : "outline",
          onClick: F[3] || (F[3] = (k) => a.value = !a.value)
        }, {
          default: I(() => [
            j(je, {
              name: "list-filter",
              size: 16
            }),
            F[20] || (F[20] = Se("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [It, ge.value]
        ]) : J("", !0),
        De.value ? wt((w(), H(Ye, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": g.value,
          onClick: F[4] || (F[4] = (k) => {
            g.value = !g.value, _.value = !1;
          })
        }, {
          default: I(() => [
            j(je, {
              name: "sliders-horizontal",
              size: 16
            }),
            F[21] || (F[21] = Se("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [It, ge.value]
        ]) : J("", !0),
        r.value.csv ? wt((w(), H(Ye, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: L.value || !!B.value || !se.value.length,
          onClick: V
        }, {
          default: I(() => [
            j(je, {
              name: "download",
              size: 16
            }),
            Se(Q(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [It, ge.value]
        ]) : J("", !0)
      ])) : J("", !0),
      r.value.filters ? (w(), H(Nb, {
        key: 1,
        modelValue: _.value,
        "onUpdate:modelValue": F[5] || (F[5] = (k) => _.value = k),
        columns: O.value,
        filters: p.value,
        onApply: F[6] || (F[6] = (k) => p.value = k)
      }, null, 8, ["modelValue", "columns", "filters"])) : J("", !0),
      g.value ? oe(M.$slots, "displaySettings", {
        key: 2,
        pinned: lt.value,
        ordered: R.value,
        shown: x.value.map((k) => k.key),
        choose: K,
        prefs: ae.value,
        features: r.value,
        move: G,
        reset: z,
        saved: Re.value,
        close: () => g.value = !1
      }, () => [
        D("div", Yb, [
          D("div", Jb, [
            r.value.density ? (w(), E("label", Xb, [
              F[23] || (F[23] = Se("تراکم ردیف‌ها ", -1)),
              j(al, null, {
                default: I(() => [
                  wt(D("select", {
                    "onUpdate:modelValue": F[7] || (F[7] = (k) => ae.value.density = k)
                  }, [...F[22] || (F[22] = [
                    D("option", { value: "compact" }, "فشرده", -1),
                    D("option", { value: "normal" }, "معمولی", -1),
                    D("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [Ll, ae.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : J("", !0),
            r.value.pin ? (w(), E("p", Zb, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : J("", !0),
            (w(!0), E(ce, null, Ve(ae.value.order, (k, pe) => {
              var ct, Gn;
              return w(), E("div", {
                class: "dt-config",
                key: k
              }, [
                D("label", null, [
                  r.value.hide ? (w(), E("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !ae.value.hidden.includes(k),
                    disabled: x.value.length === 1 && x.value[0].key === k,
                    onChange: (Pt) => ae.value.hidden = Pt.target.checked ? ae.value.hidden.filter((Zt) => Zt !== k) : [...ae.value.hidden, k]
                  }, null, 40, Qb)) : J("", !0),
                  Se(Q((ct = Ze.value.get(k)) == null ? void 0 : ct.label), 1)
                ]),
                r.value.pin ? (w(), E("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": ae.value.pin === k,
                  "aria-label": "ثابت کردن " + ((Gn = Ze.value.get(k)) == null ? void 0 : Gn.label),
                  onClick: (Pt) => ae.value.pin = ae.value.pin === k ? null : k
                }, Q(ae.value.pin === k ? "آزاد" : "ثابت"), 9, e0)) : J("", !0),
                r.value.reorder ? (w(), E(ce, { key: 1 }, [
                  D("button", {
                    type: "button",
                    disabled: pe === 0,
                    "aria-label": "بالا " + k,
                    onClick: (Pt) => re(pe, -1)
                  }, " ↑", 8, t0),
                  D("button", {
                    type: "button",
                    disabled: pe === ae.value.order.length - 1,
                    "aria-label": "پایین " + k,
                    onClick: (Pt) => re(pe, 1)
                  }, " ↓ ", 8, n0)
                ], 64)) : J("", !0)
              ]);
            }), 128)),
            Re.value ? J("", !0) : (w(), E("p", l0, "ذخیرهٔ محلی در دسترس نیست.")),
            j(Ye, {
              variant: "outline",
              onClick: F[8] || (F[8] = (k) => {
                ae.value = h(Al)(n.columns), u.value = e.sizes[0];
              })
            }, {
              default: I(() => [...F[24] || (F[24] = [
                Se("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            j(Ye, {
              onClick: F[9] || (F[9] = (k) => g.value = !1)
            }, {
              default: I(() => [...F[25] || (F[25] = [
                Se("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : J("", !0),
      Object.keys(A.value.filters).length ? (w(), E("div", o0, [
        (w(!0), E(ce, null, Ve(Object.keys(A.value.filters), (k) => {
          var pe;
          return w(), E("button", {
            type: "button",
            class: "pill",
            key: k,
            onClick: (ct) => delete p.value[k]
          }, Q((pe = Ze.value.get(k)) == null ? void 0 : pe.label) + " × ", 9, i0);
        }), 128))
      ])) : J("", !0),
      i.value.length && r.value.selection ? (w(), E("div", r0, [
        D("strong", null, Q(N(i.value.length)) + " انتخاب", 1),
        r.value.bulk && !L.value && !B.value ? oe(M.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : J("", !0),
        D("button", {
          type: "button",
          onClick: F[10] || (F[10] = (k) => i.value = [])
        }, "لغو انتخاب")
      ])) : J("", !0),
      qe.value !== "table" ? (w(), E("div", a0, [
        r.value.selection === "multiple" ? (w(), E("label", s0, [
          D("input", {
            type: "checkbox",
            disabled: L.value || !!B.value || !se.value.length,
            checked: !!se.value.length && Z.value === se.value.length,
            indeterminate: Z.value > 0 && Z.value < se.value.length,
            onChange: F[11] || (F[11] = (k) => U(k.target.checked))
          }, null, 40, u0),
          F[26] || (F[26] = Se(" انتخاب صفحه", -1))
        ])) : J("", !0),
        r.value.sort ? (w(), H(al, { key: 1 }, {
          default: I(() => [
            wt(D("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": F[12] || (F[12] = (k) => Ne.value = k),
              onChange: F[13] || (F[13] = (k) => {
                Ne.value ? Ce(Ze.value.get(Ne.value), k) : f.value = [], Ne.value = "";
              })
            }, [
              F[27] || (F[27] = D("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (w(!0), E(ce, null, Ve(x.value.filter((k) => k.sortable !== !1), (k) => (w(), E("option", {
                key: k.key,
                value: k.key
              }, Q(k.label) + " " + Q(le(k) ? le(k).desc ? "↓" : "↑" : ""), 9, c0))), 128))
            ], 544), [
              [Ll, Ne.value]
            ])
          ]),
          _: 1
        })) : J("", !0),
        (w(!0), E(ce, null, Ve(A.value.sort, (k) => (w(), E("button", {
          key: k.key,
          type: "button",
          class: "pill",
          onClick: (pe) => Ce(Ze.value.get(k.key), pe)
        }, Q(Ze.value.get(k.key).label) + " " + Q(k.desc ? "↓" : "↑"), 9, d0))), 128)),
        A.value.sort.length ? (w(), E("button", {
          key: 2,
          type: "button",
          onClick: F[14] || (F[14] = (k) => f.value = [])
        }, " پاک کردن ترتیب ")) : J("", !0)
      ])) : J("", !0),
      qe.value !== "table" && !L.value && !B.value && se.value.length ? (w(), E("div", f0, [
        (w(!0), E(ce, null, Ve(se.value, (k) => (w(), E("article", {
          onClick: (pe) => o(pe, k),
          key: $(k),
          class: nt({ "dt-chosen": T.value.has($(k)) })
        }, [
          D("div", v0, [
            r.value.selection ? (w(), E("input", {
              key: 0,
              type: r.value.selection === "single" ? "radio" : "checkbox",
              name: h(s),
              "aria-label": "انتخاب " + $(k),
              checked: T.value.has($(k)),
              onChange: (pe) => be(k, pe.target.checked)
            }, null, 40, h0)) : J("", !0),
            ut.value ? (w(), H(vs, {
              key: 1,
              src: k[e.imageKey],
              alt: k[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : J("", !0),
            D("div", m0, [
              oe(M.$slots, "heading", { row: k }, () => [
                D("bdi", null, Q(k[x.value[0].key]), 1)
              ])
            ]),
            r.value.actions ? oe(M.$slots, "actions", {
              key: 2,
              row: k
            }) : J("", !0)
          ]),
          D("dl", null, [
            (w(!0), E(ce, null, Ve(x.value.slice(1), (pe) => (w(), E("div", {
              key: pe.key
            }, [
              D("dt", null, Q(pe.label), 1),
              D("dd", null, [
                oe(M.$slots, "cell-" + pe.key, {
                  row: k,
                  value: k[pe.key]
                }, () => [
                  D("bdi", null, Q(pe.format ? pe.format(k[pe.key]) : k[pe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          r.value.details ? (w(), E("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": v.value.has($(k)),
            onClick: (pe) => Ee($(k))
          }, [
            Se(Q(v.value.has($(k)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(je, {
              name: "chevron-down",
              size: 15
            })
          ], 8, g0)) : J("", !0),
          r.value.details && v.value.has($(k)) ? (w(), E("div", y0, [
            oe(M.$slots, "details", { row: k })
          ])) : J("", !0)
        ], 10, p0))), 128))
      ])) : J("", !0),
      qe.value === "table" ? (w(), E("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": L.value
      }, [
        D("table", {
          "aria-label": e.title,
          class: nt({ "dt-sticky": r.value.sticky }),
          style: Wt({
            width: x.value.reduce((k, pe) => k + ee(pe), S.value * 48 + (r.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          D("colgroup", null, [
            r.value.selection ? (w(), E("col", _0)) : J("", !0),
            r.value.details ? (w(), E("col", C0)) : J("", !0),
            (w(!0), E(ce, null, Ve(x.value, (k) => (w(), E("col", {
              key: k.key,
              style: Wt({ width: ee(k) + "px" })
            }, null, 4))), 128)),
            r.value.actions ? (w(), E("col", {
              key: 2,
              style: Wt({ width: e.actionWidth + "px" })
            }, null, 4)) : J("", !0)
          ]),
          D("thead", null, [
            D("tr", null, [
              r.value.selection ? (w(), E("th", x0, [
                r.value.selection === "multiple" ? (w(), E("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: L.value || !!B.value || !se.value.length,
                  checked: !!se.value.length && Z.value === se.value.length,
                  indeterminate: Z.value > 0 && Z.value < se.value.length,
                  onChange: F[15] || (F[15] = (k) => U(k.target.checked))
                }, null, 40, S0)) : (w(), E("span", k0, "انتخاب"))
              ])) : J("", !0),
              r.value.details ? (w(), E("th", O0, [...F[28] || (F[28] = [
                D("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : J("", !0),
              (w(!0), E(ce, null, Ve(x.value, (k) => {
                var pe;
                return w(), E("th", {
                  key: k.key,
                  scope: "col",
                  class: nt({ "dt-pin": lt.value === k.key }),
                  "aria-sort": le(k) && ((pe = A.value.sort[0]) == null ? void 0 : pe.key) === k.key ? le(k).desc ? "descending" : "ascending" : void 0
                }, [
                  r.value.sort && k.sortable !== !1 ? (w(), E("button", {
                    key: 0,
                    type: "button",
                    onClick: (ct) => Ce(k, ct),
                    title: r.value.multiSort ? "با Shift چند ستون را مرتب کنید" : k.label
                  }, [
                    oe(M.$slots, "sortLabel", {
                      column: k,
                      order: le(k),
                      rank: A.value.sort.indexOf(le(k)) + 1,
                      multi: a.value && r.value.multiSort
                    }, () => [
                      Se(Q(k.label) + " ", 1),
                      D("span", null, Q(le(k) ? le(k).desc ? "↓" : "↑" : "") + Q(le(k) && f.value.length > 1 ? N(f.value.indexOf(le(k)) + 1) : ""), 1)
                    ])
                  ], 8, A0)) : (w(), E(ce, { key: 1 }, [
                    Se(Q(k.label), 1)
                  ], 64)),
                  r.value.resize && k.resizable !== !1 ? (w(), E("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + k.label,
                    "aria-valuenow": ee(k),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: We((ct) => me(ct, k), ["prevent"]),
                    onKeydown: [
                      vt(We((ct) => te(k, ee(k) + (Y(ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      vt(We((ct) => te(k, ee(k) + (Y(ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, P0)) : J("", !0)
                ], 10, E0);
              }), 128)),
              r.value.actions ? (w(), E("th", $0, [
                D("span", null, Q(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : J("", !0)
            ])
          ]),
          !L.value && !B.value ? (w(), E("tbody", I0, [
            (w(!0), E(ce, null, Ve(se.value, (k) => (w(), E(ce, {
              key: $(k)
            }, [
              D("tr", {
                onClick: (pe) => o(pe, k),
                class: nt({ "dt-chosen": T.value.has($(k)) })
              }, [
                r.value.selection ? (w(), E("td", R0, [
                  D("input", {
                    type: r.value.selection === "single" ? "radio" : "checkbox",
                    name: h(s),
                    "aria-label": "انتخاب " + $(k),
                    checked: T.value.has($(k)),
                    onChange: (pe) => be(k, pe.target.checked)
                  }, null, 40, q0)
                ])) : J("", !0),
                r.value.details ? (w(), E("td", F0, [
                  D("button", {
                    type: "button",
                    "aria-label": "جزئیات " + $(k),
                    "aria-expanded": v.value.has($(k)),
                    onClick: (pe) => Ee($(k))
                  }, [
                    j(je, {
                      name: v.value.has($(k)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, M0)
                ])) : J("", !0),
                (w(!0), E(ce, null, Ve(x.value, (pe) => (w(), E("td", {
                  key: pe.key,
                  class: nt({ "dt-pin": lt.value === pe.key })
                }, [
                  ut.value && pe.key === x.value[0].key ? (w(), H(vs, {
                    key: 0,
                    src: k[e.imageKey],
                    alt: k[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : J("", !0),
                  oe(M.$slots, "cell-" + pe.key, {
                    row: k,
                    value: k[pe.key]
                  }, () => [
                    D("bdi", null, Q(pe.format ? pe.format(k[pe.key]) : k[pe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                r.value.actions ? (w(), E("td", D0, [
                  D("div", V0, [
                    oe(M.$slots, "actions", { row: k })
                  ])
                ])) : J("", !0)
              ], 10, T0),
              r.value.details && v.value.has($(k)) ? (w(), E("tr", L0, [
                D("td", {
                  colspan: x.value.length + S.value
                }, [
                  oe(M.$slots, "details", { row: k })
                ], 8, B0)
              ])) : J("", !0)
            ], 64))), 128))
          ])) : J("", !0),
          L.value ? oe(M.$slots, "loadingRows", {
            key: 1,
            columns: x.value,
            features: r.value,
            size: u.value
          }) : J("", !0)
        ], 14, w0)
      ], 8, b0)) : J("", !0),
      L.value ? oe(M.$slots, "loading", {
        key: 8,
        view: qe.value,
        columns: x.value,
        features: r.value,
        photo: ut.value,
        size: u.value
      }, () => [
        D("div", N0, [
          j(h(yr), { skeleton: "" }),
          j(h(yr))
        ])
      ]) : B.value ? (w(), E("div", j0, [
        oe(M.$slots, "failure", {
          error: B.value,
          retry: W
        }, () => [
          j(h(oa), { tone: "danger" }, {
            default: I(() => [
              Se(Q(B.value), 1)
            ]),
            _: 1
          }),
          j(Ye, {
            size: "sm",
            onClick: W
          }, {
            default: I(() => [...F[29] || (F[29] = [
              Se("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : se.value.length ? J("", !0) : (w(), E("div", U0, [
        j(h(qc), { title: "نتیجه‌ای پیدا نشد" }, {
          default: I(() => [
            d.value || Object.keys(A.value.filters).length ? (w(), H(Ye, {
              key: 0,
              variant: "soft",
              onClick: F[16] || (F[16] = (k) => {
                p.value = {}, d.value = "";
              })
            }, {
              default: I(() => [
                Se(Q(d.value && !Object.keys(A.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : J("", !0)
          ]),
          _: 1
        })
      ])),
      r.value.pagination ? (w(), E("div", H0, [
        r.value.size ? (w(), E("label", K0, [
          F[30] || (F[30] = Se("ردیف ", -1)),
          j(al, null, {
            default: I(() => [
              wt(D("select", {
                "onUpdate:modelValue": F[17] || (F[17] = (k) => u.value = k),
                "aria-label": "تعداد ردیف"
              }, [
                (w(!0), E(ce, null, Ve(de.value, (k) => (w(), E("option", {
                  key: k,
                  value: k
                }, Q(N(k)), 9, z0))), 128))
              ], 512), [
                [Ll, u.value]
              ])
            ]),
            _: 1
          })
        ])) : J("", !0),
        D("span", W0, Q(N(ie.value ? (c.value - 1) * u.value + 1 : 0)) + " تا " + Q(N(Math.min(c.value * u.value, ie.value))) + " از " + Q(N(ie.value)), 1),
        _e.value > 1 ? (w(), H(h(cb), {
          key: 1,
          total: _e.value,
          modelValue: c.value,
          "onUpdate:modelValue": F[18] || (F[18] = (k) => c.value = k),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : J("", !0)
      ])) : J("", !0)
    ], 10, jb));
  }
}, Lc = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, o] of t)
    n[l] = o;
  return n;
}, Y0 = {
  key: 0,
  class: "role-help"
}, J0 = { class: "member-name" }, X0 = ["src"], Z0 = {
  key: 1,
  "aria-hidden": "true"
}, Q0 = { dir: "ltr" }, ew = { dir: "ltr" }, tw = { key: 1 }, nw = { class: "member-name" }, lw = ["src"], ow = {
  key: 1,
  "aria-hidden": "true"
}, iw = { dir: "ltr" }, rw = { dir: "ltr" }, aw = {
  key: 6,
  role: "alert"
}, zi = "/admin/api/modules/users/members", sw = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = ($, O) => t ? $ : O, l = {
      pending: { label: n("در انتظار تأیید", "Pending"), tone: "warning" },
      active: { label: n("فعال", "Active"), tone: "success" },
      disabled: { label: n("غیرفعال", "Disabled"), tone: "danger" }
    }, o = q([]), i = q(!1), r = q(!1), a = q(!1), s = q(""), c = q({});
    ue(r, ($) => {
      $ || (c.value.password = "", c.value.confirmation = "", delete c.value.portrait);
    });
    const u = q(N), d = q([]), p = q("profile"), f = {
      create: [n("افزودن کاربر", "Add user"), "plus", "primary"],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [n("ویرایش نمایه", "Edit profile"), "pencil", "info"],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function v($) {
      const O = ["profile"];
      return $.id === "owner" || ($.status !== "pending" && O.push("password"), d.value.length && ($.status !== "active" && O.push($.status === "pending" ? "approve" : "activate"), $.status !== "pending" && d.value.some((A) => A.value !== $.roleId) && O.push("role")), $.status === "active" && O.push("suspend")), O;
    }
    async function g($, O = "details") {
      if (!(a.value || !["create", "details"].includes(O) && !v($).includes(O))) {
        if (O === "details")
          try {
            const A = await fetch(zi + "/" + encodeURIComponent($.id));
            if (!A.ok) throw Error();
            $ = await A.json();
          } catch {
            s.value = n("خواندن نمایه ممکن نشد.", "Could not load profile."), p.value = "details", c.value = {}, r.value = !0;
            return;
          }
        p.value = O, c.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...$,
          nextRole: O === "activate" && d.value.some((A) => A.value === $.roleId) ? $.roleId : null,
          password: "",
          confirmation: ""
        }, s.value = "", r.value = !0;
      }
    }
    const _ = P(() => c.value.id === "owner"), b = P(
      () => ["create", "approve", "activate", "role"].includes(p.value)
    ), m = q(!1);
    async function y($) {
      if (m.value) throw Error();
      const O = c.value;
      s.value = "", m.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes($.type))
          throw Error();
        const A = await createImageBitmap($);
        try {
          const de = document.createElement("canvas");
          de.width = de.height = 256;
          const we = de.getContext("2d"), xe = Math.min(A.width, A.height);
          we.drawImage(
            A,
            (A.width - xe) / 2,
            (A.height - xe) / 2,
            xe,
            xe,
            0,
            0,
            256,
            256
          ), O.portrait = de.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          A.close();
        }
      } catch {
        throw s.value = n("تصویر قابل خواندن نیست.", "Cannot decode image."), Error();
      } finally {
        m.value = !1;
      }
    }
    const C = P(() => c.value.portrait ?? c.value.thumbnail);
    async function L() {
      if (a.value || m.value || p.value === "details") return;
      const { id: $, roleId: O, status: A, nextRole: de, password: we, confirmation: xe, portrait: ie } = c.value, _e = p.value === "create", se = c.value.name.trim(), W = c.value.firstName.trim(), T = c.value.lastName.trim(), Z = c.value.email.trim().toLowerCase(), U = c.value.phone.trim().replace(/[۰-۹٠-٩]/g, (Re) => String(Re.charCodeAt(0) % 16)), be = (Re, $e) => {
        s.value = n(Re, $e);
      };
      if (_e || p.value === "profile") {
        const Re = _e ? [W, T] : [se];
        if (Re.some(($e) => !/[\p{L}]/u.test($e) || /[\p{Cc}]/u.test($e)) || _e && new TextEncoder().encode(Re.join(" ")).length > 150)
          return be("نام معتبر وارد کنید.", "Enter a valid name.");
        if ((_e || U) && !/^09[0-9]{9}$/.test(U))
          return be(
            "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.",
            "Enter 11 digits starting with 09."
          );
        if (_e && (!/^[^@\s]+@[^@\s]+$/.test(Z) || Z.length > 254))
          return be("ایمیل معتبر وارد کنید.", "Enter a valid email.");
      }
      if (_e || p.value === "password") {
        if ([...we].length < 12 || new TextEncoder().encode(we).length > 256)
          return be(
            "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.",
            "Use at least 12 characters and at most 256 bytes."
          );
        if (we !== xe)
          return be("رمز و تکرار آن یکسان نیستند.", "Passwords must match.");
      }
      if (b.value && !de) return;
      const Ee = p.value === "profile", Qe = _e ? { firstName: W, lastName: T, email: Z, phone: U, password: we, confirmation: xe, nextRole: de } : {
        ..._.value ? {} : { roleId: O, status: A },
        ...Ee ? { name: se, phone: U, portrait: ie } : b.value ? { nextRole: de } : p.value === "password" ? { password: we, confirmation: xe } : {}
      };
      a.value = !0, s.value = "";
      try {
        const Re = await fetch(
          _e ? zi : zi + "/" + encodeURIComponent($) + (Ee ? "" : "/" + p.value),
          {
            method: Ee ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(Qe)
          }
        );
        if (Re.status === 409)
          return be(
            "اطلاعات تغییر کرده است. فهرست را بازخوانی کنید.",
            "Refresh the directory and retry."
          );
        if (Re.status === 400)
          return be(
            "اطلاعات، ایمیل و نقش را بررسی کنید.",
            "Check profile, email and role."
          );
        if (!Re.ok) throw Error();
        u.value = (...$e) => N(...$e), r.value = !1;
      } catch {
        s.value = n(
          "ذخیره انجام نشد. دوباره تلاش کنید.",
          "Could not save. Try again."
        );
      } finally {
        a.value = !1;
      }
    }
    const B = P(() => [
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
        options: Object.entries(l).map(([$, { label: O }]) => ({
          value: $,
          label: O
        })),
        width: 110
      }
    ]);
    async function N({ page: $, size: O, search: A, sort: de, filters: we }, xe) {
      const ie = new URLSearchParams({ page: $, size: O, search: A });
      for (const { key: W, desc: T } of de)
        ie.append("sort", (T ? "-" : "") + W);
      for (const W of ["status", "role"])
        for (const T of we[W] ?? []) ie.append(W, T);
      const _e = await fetch("/admin/api/modules/users/members?" + ie, {
        signal: xe
      });
      if (!_e.ok) throw Error(String(_e.status));
      const se = await _e.json();
      return xe.aborted || (i.value = !0, o.value = se.roles, d.value = se.assignable || []), se;
    }
    return ($, O) => (w(), E(ce, null, [
      i.value && !d.value.length ? (w(), E("p", Y0, Q(n(
        "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
        "Create an assignable IAM role to add or approve members."
      )), 1)) : J("", !0),
      j(G0, {
        class: "users-directory",
        title: n("کاربران", "Users"),
        locale: t ? "fa" : "en",
        columns: B.value,
        features: { filters: !0, actions: !0 },
        "action-width": 164,
        "load-page": u.value,
        onOpen: O[1] || (O[1] = (A) => g(A))
      }, {
        toolbar: I(() => [
          d.value.length ? (w(), H(Ye, {
            key: 0,
            variant: "soft",
            onClick: O[0] || (O[0] = (A) => g({}, "create"))
          }, {
            icon: I(() => [
              j(je, { name: "plus" })
            ]),
            default: I(() => [
              Se(Q(f.create[0]), 1)
            ]),
            _: 1
          })) : J("", !0)
        ]),
        actions: I(({ row: A }) => [
          (w(!0), E(ce, null, Ve(v(A), (de) => (w(), H(Ye, {
            key: de,
            size: "sm",
            variant: "soft",
            tone: f[de][2],
            "icon-label": A.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : f[de][0],
            title: f[de][0],
            onClick: We((we) => g(A, de), ["stop"])
          }, {
            icon: I(() => [
              j(je, {
                name: f[de][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": I(({ row: A }) => [
          D("span", J0, [
            A.thumbnail ? (w(), E("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + A.thumbnail
            }, null, 8, X0)) : (w(), E("span", Z0, Q(Array.from(A.name || A.email)[0]), 1)),
            j(Ye, {
              size: "sm",
              variant: "ghost",
              "aria-label": f.details[0] + " " + A.email,
              onClick: We((de) => g(A, "details"), ["stop"])
            }, {
              default: I(() => [
                D("bdi", null, Q(A.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": I(({ value: A }) => [
          D("bdi", Q0, Q(A), 1)
        ]),
        "cell-phone": I(({ value: A }) => [
          D("bdi", ew, Q(A || "—"), 1)
        ]),
        "cell-role": I(({ row: A }) => [
          A.id === "owner" ? (w(), H(h(Bl), {
            key: 0,
            tone: "info"
          }, {
            default: I(() => [
              Se(Q(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (w(), E("bdi", tw, Q(A.role || "—"), 1))
        ]),
        "cell-status": I(({ value: A }) => [
          j(h(Bl), {
            tone: l[A].tone
          }, {
            default: I(() => [
              Se(Q(l[A].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["title", "locale", "columns", "load-page"]),
      j(Fc, {
        modelValue: r.value,
        "onUpdate:modelValue": O[14] || (O[14] = (A) => r.value = A),
        title: _.value ? n("نمایهٔ مالک", "Owner profile") : f[p.value][0],
        drawer: ""
      }, {
        default: I(() => [
          D("form", {
            class: "owner-profile",
            onSubmit: We(L, ["prevent"])
          }, [
            p.value === "profile" || p.value === "details" ? (w(), E(ce, { key: 0 }, [
              D("div", nw, [
                C.value ? (w(), E("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + C.value,
                  alt: ""
                }, null, 8, lw)) : (w(), E("span", ow, Q((c.value.name || c.value.email || "—")[0]), 1)),
                D("bdi", null, Q(c.value.name || "—"), 1),
                c.value.status ? (w(), H(h(Bl), {
                  key: 2,
                  tone: l[c.value.status].tone
                }, {
                  default: I(() => [
                    Se(Q(l[c.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : J("", !0)
              ]),
              D("small", null, Q(c.value.role || "—"), 1),
              p.value === "details" ? (w(), E(ce, { key: 0 }, [
                D("bdi", iw, Q(c.value.email || "—"), 1),
                D("bdi", rw, Q(c.value.phone || "—"), 1)
              ], 64)) : J("", !0)
            ], 64)) : p.value === "create" ? (w(), E(ce, { key: 1 }, [
              j(Vt, {
                modelValue: c.value.firstName,
                "onUpdate:modelValue": O[2] || (O[2] = (A) => c.value.firstName = A),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              j(Vt, {
                modelValue: c.value.lastName,
                "onUpdate:modelValue": O[3] || (O[3] = (A) => c.value.lastName = A),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              j(Vt, {
                modelValue: c.value.email,
                "onUpdate:modelValue": O[4] || (O[4] = (A) => c.value.email = A),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              j(Vt, {
                modelValue: c.value.phone,
                "onUpdate:modelValue": O[5] || (O[5] = (A) => c.value.phone = A),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (w(), E(ce, { key: 2 }, [
              D("bdi", null, Q(c.value.name || c.value.email), 1),
              D("small", null, Q(p.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            b.value ? (w(), H(la, {
              key: 3,
              modelValue: c.value.nextRole,
              "onUpdate:modelValue": O[6] || (O[6] = (A) => c.value.nextRole = A),
              options: d.value.filter(
                (A) => p.value !== "role" || A.value !== c.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : J("", !0),
            p.value === "password" || p.value === "create" ? (w(), E(ce, { key: 4 }, [
              j(ps, {
                modelValue: c.value.password,
                "onUpdate:modelValue": O[7] || (O[7] = (A) => c.value.password = A),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              j(ps, {
                modelValue: c.value.confirmation,
                "onUpdate:modelValue": O[8] || (O[8] = (A) => c.value.confirmation = A),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : J("", !0),
            p.value === "profile" ? (w(), E(ce, { key: 5 }, [
              j(Vt, {
                modelValue: c.value.name,
                "onUpdate:modelValue": O[9] || (O[9] = (A) => c.value.name = A),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              j(Vt, {
                modelValue: c.value.phone,
                "onUpdate:modelValue": O[10] || (O[10] = (A) => c.value.phone = A),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              j(Vt, {
                modelValue: c.value.email,
                "onUpdate:modelValue": O[11] || (O[11] = (A) => c.value.email = A),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              (w(), H(By, {
                key: c.value.id,
                single: "",
                automatic: "",
                extensions: ".jpg,.jpeg,.png,.webp",
                "max-m-b": 5,
                upload: y
              })),
              C.value ? (w(), H(Ye, {
                key: 0,
                class: "remove-photo",
                variant: "soft",
                tone: "danger",
                onClick: O[12] || (O[12] = (A) => c.value.portrait = "")
              }, {
                default: I(() => [
                  Se(Q(n("حذف تصویر", "Remove photo")), 1)
                ]),
                _: 1
              })) : J("", !0)
            ], 64)) : J("", !0),
            s.value ? (w(), E("p", aw, Q(s.value), 1)) : J("", !0),
            D("div", null, [
              p.value !== "details" ? (w(), H(Ye, {
                key: 0,
                type: "submit",
                disabled: m.value || b.value && !c.value.nextRole,
                tone: f[p.value][2],
                busy: a.value
              }, {
                default: I(() => [
                  Se(Q(p.value === "profile" ? n("ذخیره", "Save") : f[p.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "busy"])) : J("", !0),
              j(Ye, {
                variant: "ghost",
                disabled: a.value,
                onClick: O[13] || (O[13] = (A) => r.value = !1)
              }, {
                default: I(() => [
                  Se(Q(p.value === "details" ? n("بستن", "Close") : n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 64));
  }
}, uw = /* @__PURE__ */ Lc(sw, [["__scopeId", "data-v-ad6ec2a3"]]), cw = { class: "between" }, dw = { class: "row" }, fw = ["href"], pw = { class: "row" }, vw = ["aria-label", "aria-pressed"], hw = { class: "between catalog-top" }, mw = { key: 0 }, gw = ["aria-label", "aria-expanded"], yw = {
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
    const t = Ft(e, "dark"), n = Ft(e, "rail");
    return (l, o) => (w(), E(ce, null, [
      D("header", null, [
        D("div", cw, [
          D("div", dw, [
            D("a", {
              class: "brand",
              href: e.home
            }, Q(e.brand), 9, fw),
            o[2] || (o[2] = D("span", { class: "divider" }, null, -1)),
            D("strong", null, Q(e.title), 1),
            oe(l.$slots, "version")
          ]),
          D("div", pw, [
            oe(l.$slots, "actions"),
            D("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: o[0] || (o[0] = (i) => t.value = !t.value)
            }, [
              j(je, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, vw)
          ])
        ])
      ]),
      D("div", {
        class: nt(["layout", { rail: n.value }])
      }, [
        D("aside", null, [
          D("div", hw, [
            n.value ? J("", !0) : (w(), E("b", mw, Q(e.menu), 1)),
            D("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: o[1] || (o[1] = (i) => {
                n.value = !n.value, l.$emit("toggle");
              })
            }, [
              j(je, {
                name: "panel-right",
                size: 18
              })
            ], 8, gw)
          ]),
          oe(l.$slots, "navigation")
        ]),
        D("main", null, [
          oe(l.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, bw = {
  key: 0,
  role: "alert"
}, ww = ["disabled"], _w = ["aria-current", "aria-label", "title"], Cw = { key: 0 }, xw = { key: 0 }, Sw = ["href", "aria-current", "title", "aria-label"], kw = { key: 0 }, Ow = { class: "heading" }, Ew = { class: "between page-path" }, Aw = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (b, m) => t ? b : m, l = n("پیشخوان", "Dashboard"), o = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": uw
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: b }) => ({
        ...b,
        component: o["./modules/" + b.module + "/pages/" + b.page + ".vue"]
      })
    ).filter((b) => b.component), r = [...new Set(i.map((b) => b.group))], a = q(location.hash.slice(1)), s = () => {
      a.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", s), At(() => window.removeEventListener("hashchange", s));
    const c = P(
      () => i.find((b) => b.page === a.value)
    ), u = P(() => {
      var b;
      return ((b = c.value) == null ? void 0 : b.title) ?? l;
    }), d = q(localStorage.getItem("admin-theme") === "dark"), p = q(!1), f = q(!1), v = q(!1);
    Yt(() => {
      document.body.classList.toggle("dark", d.value), localStorage.setItem("admin-theme", d.value ? "dark" : "light");
    });
    async function g() {
      f.value = !0, v.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      v.value = !0, f.value = !1;
    }
    function _(b, m) {
      window.location.assign(
        "/admin/docs/" + encodeURIComponent(b) + (m ? "?mode=dark" : "")
      );
    }
    return (b, m) => (w(), H(yw, {
      dark: d.value,
      "onUpdate:dark": m[1] || (m[1] = (y) => d.value = y),
      rail: p.value,
      "onUpdate:rail": m[2] || (m[2] = (y) => p.value = y),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: I(() => [
        v.value ? (w(), E("span", bw, Q(n("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : J("", !0),
        D("button", {
          type: "button",
          class: "guide sign-out",
          disabled: f.value,
          onClick: g
        }, [
          j(je, { name: "log-out" }),
          Se(Q(n("خروج", "Sign out")), 1)
        ], 8, ww)
      ]),
      navigation: I(() => [
        D("nav", {
          class: nt(p.value ? "mini-nav" : "catalog-nav")
        }, [
          D("a", {
            href: "/admin",
            "aria-current": c.value ? void 0 : "page",
            "aria-label": h(l),
            title: h(l)
          }, [
            j(je, {
              name: "layout-dashboard",
              size: 17
            }),
            p.value ? J("", !0) : (w(), E("span", Cw, Q(h(l)), 1))
          ], 8, _w),
          (w(), E(ce, null, Ve(r, (y) => (w(), E(ce, { key: y }, [
            p.value ? J("", !0) : (w(), E("h3", xw, Q(y), 1)),
            (w(!0), E(ce, null, Ve(h(i).filter((C) => C.group === y), (C) => (w(), E("a", {
              key: C.page,
              href: "#" + C.page,
              "aria-current": c.value === C ? "page" : void 0,
              title: C.title,
              "aria-label": C.title
            }, [
              j(je, {
                name: C.icon,
                size: 17
              }, null, 8, ["name"]),
              p.value ? J("", !0) : (w(), E("span", kw, Q(C.title), 1))
            ], 8, Sw))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: I(() => [
        D("div", Ow, [
          D("h1", null, Q(u.value), 1)
        ]),
        D("div", Ew, [
          j(h(Mc), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              { text: u.value }
            ]
          }, null, 8, ["label", "items"]),
          c.value ? (w(), H(Ye, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: m[0] || (m[0] = (y) => _(c.value.module, d.value))
          }, {
            icon: I(() => [
              j(je, { name: "clipboard-list" })
            ]),
            default: I(() => [
              m[3] || (m[3] = Se("Scalar ", -1))
            ]),
            _: 1
          })) : J("", !0)
        ]),
        c.value ? (w(), H(ri(c.value.component), {
          key: c.value.page
        })) : J("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, Pw = /* @__PURE__ */ Lc(Aw, [["__scopeId", "data-v-4d9c8222"]]);
cp(Pw).mount("#lab");
