var Nc = Object.defineProperty;
var ra = (e) => {
  throw TypeError(e);
};
var jc = (e, t, n) => t in e ? Nc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var $t = (e, t, n) => jc(e, typeof t != "symbol" ? t + "" : t, n), Uc = (e, t, n) => t.has(e) || ra("Cannot " + n);
var Cl = (e, t, n) => (Uc(e, t, "read from private field"), n ? n.call(e) : t.get(e)), aa = (e, t, n) => t.has(e) ? ra("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function _r(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Fe = {}, nl = [], zt = () => {
}, bs = () => !1, Jo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Cr = (e) => e.startsWith("onUpdate:"), st = Object.assign, xr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Hc = Object.prototype.hasOwnProperty, Me = (e, t) => Hc.call(e, t), we = Array.isArray, ll = (e) => Zl(e) === "[object Map]", vl = (e) => Zl(e) === "[object Set]", sa = (e) => Zl(e) === "[object Date]", ke = (e) => typeof e == "function", Ye = (e) => typeof e == "string", Nt = (e) => typeof e == "symbol", Le = (e) => e !== null && typeof e == "object", ws = (e) => (Le(e) || ke(e)) && ke(e.then) && ke(e.catch), _s = Object.prototype.toString, Zl = (e) => _s.call(e), Kc = (e) => Zl(e).slice(8, -1), Cs = (e) => Zl(e) === "[object Object]", Sr = (e) => Ye(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Il = /* @__PURE__ */ _r(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Yo = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, zc = /-\w/g, xt = Yo(
  (e) => e.replace(zc, (t) => t.slice(1).toUpperCase())
), Wc = /\B([A-Z])/g, dn = Yo(
  (e) => e.replace(Wc, "-$1").toLowerCase()
), Xo = Yo((e) => e.charAt(0).toUpperCase() + e.slice(1)), Rl = Yo(
  (e) => e ? `on${Xo(e)}` : ""
), yt = (e, t) => !Object.is(e, t), bo = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, xs = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, Po = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let ua;
const Zo = () => ua || (ua = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Wt(e) {
  if (we(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], o = Ye(l) ? Xc(l) : Wt(l);
      if (o)
        for (const i in o)
          t[i] = o[i];
    }
    return t;
  } else if (Ye(e) || Le(e))
    return e;
}
const Gc = /;(?![^(]*\))/g, Jc = /:([^]+)/, Yc = /\/\*[^]*?\*\//g;
function Xc(e) {
  const t = {};
  return e.replace(Yc, "").split(Gc).forEach((n) => {
    if (n) {
      const l = n.split(Jc);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function tt(e) {
  let t = "";
  if (Ye(e))
    t = e;
  else if (we(e))
    for (let n = 0; n < e.length; n++) {
      const l = tt(e[n]);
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
  return t && !Ye(t) && (e.class = tt(t)), n && (e.style = Wt(n)), e;
}
const Zc = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Qc = /* @__PURE__ */ _r(Zc);
function Ss(e) {
  return !!e || e === "";
}
function ed(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Vn(e[l], t[l]);
  return n;
}
function Vn(e, t) {
  if (e === t) return !0;
  let n = sa(e), l = sa(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = Nt(e), l = Nt(t), n || l)
    return e === t;
  if (n = we(e), l = we(t), n || l)
    return n && l ? ed(e, t) : !1;
  if (n = Le(e), l = Le(t), n || l) {
    if (!n || !l)
      return !1;
    const o = Object.keys(e).length, i = Object.keys(t).length;
    if (o !== i)
      return !1;
    for (const r in e) {
      const a = e.hasOwnProperty(r), u = t.hasOwnProperty(r);
      if (a && !u || !a && u || !Vn(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function kr(e, t) {
  return e.findIndex((n) => Vn(n, t));
}
const ks = (e) => !!(e && e.__v_isRef === !0), Q = (e) => Ye(e) ? e : e == null ? "" : we(e) || Le(e) && (e.toString === _s || !ke(e.toString)) ? ks(e) ? Q(e.value) : JSON.stringify(e, Os, 2) : String(e), Os = (e, t) => ks(t) ? Os(e, t.value) : ll(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, o], i) => (n[Si(l, i) + " =>"] = o, n),
    {}
  )
} : vl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Si(n))
} : Nt(t) ? Si(t) : Le(t) && !we(t) && !Cs(t) ? String(t) : t, Si = (e, t = "") => {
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
class Es {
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
function As(e) {
  return new Es(e);
}
function hl() {
  return dt;
}
function Ql(e, t = !1) {
  dt && dt.cleanups.push(e);
}
let Ke;
const ki = /* @__PURE__ */ new WeakSet();
class Ps {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, dt && dt.active && dt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ki.has(this) && (ki.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Is(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ca(this), Rs(this);
    const t = Ke, n = Bt;
    Ke = this, Bt = !0;
    try {
      return this.fn();
    } finally {
      Ts(this), Ke = t, Bt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ar(t);
      this.deps = this.depsTail = void 0, ca(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ki.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let $s = 0, Tl, ql;
function Is(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ql, ql = e;
    return;
  }
  e.next = Tl, Tl = e;
}
function Or() {
  $s++;
}
function Er() {
  if (--$s > 0)
    return;
  if (ql) {
    let t = ql;
    for (ql = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Tl; ) {
    let t = Tl;
    for (Tl = void 0; t; ) {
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
function Rs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ts(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const o = l.prevDep;
    l.version === -1 ? (l === n && (n = o), Ar(l), td(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = o;
  }
  e.deps = t, e.depsTail = n;
}
function Wi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (qs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function qs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Nl) || (e.globalVersion = Nl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Wi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ke, l = Bt;
  Ke = e, Bt = !0;
  try {
    Rs(e);
    const o = e.fn(e._value);
    (t.version === 0 || yt(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    Ke = n, Bt = l, Ts(e), e.flags &= -3;
  }
}
function Ar(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: o } = e;
  if (l && (l.nextSub = o, e.prevSub = void 0), o && (o.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Ar(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function td(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Bt = !0;
const Fs = [];
function rn() {
  Fs.push(Bt), Bt = !1;
}
function an() {
  const e = Fs.pop();
  Bt = e === void 0 ? !0 : e;
}
function ca(e) {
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
let Nl = 0;
class nd {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Qo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ke || !Bt || Ke === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ke)
      n = this.activeLink = new nd(Ke, this), Ke.deps ? (n.prevDep = Ke.depsTail, Ke.depsTail.nextDep = n, Ke.depsTail = n) : Ke.deps = Ke.depsTail = n, Ms(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = Ke.depsTail, n.nextDep = void 0, Ke.depsTail.nextDep = n, Ke.depsTail = n, Ke.deps === n && (Ke.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, Nl++, this.notify(t);
  }
  notify(t) {
    Or();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Er();
    }
  }
}
function Ms(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        Ms(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const $o = /* @__PURE__ */ new WeakMap(), Mn = Symbol(
  ""
), Gi = Symbol(
  ""
), jl = Symbol(
  ""
);
function ft(e, t, n) {
  if (Bt && Ke) {
    let l = $o.get(e);
    l || $o.set(e, l = /* @__PURE__ */ new Map());
    let o = l.get(n);
    o || (l.set(n, o = new Qo()), o.map = l, o.key = n), o.track();
  }
}
function tn(e, t, n, l, o, i) {
  const r = $o.get(e);
  if (!r) {
    Nl++;
    return;
  }
  const a = (u) => {
    u && u.trigger();
  };
  if (Or(), t === "clear")
    r.forEach(a);
  else {
    const u = we(e), c = u && Sr(n);
    if (u && n === "length") {
      const s = Number(l);
      r.forEach((d, p) => {
        (p === "length" || p === jl || !Nt(p) && p >= s) && a(d);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && a(r.get(n)), c && a(r.get(jl)), t) {
        case "add":
          u ? c && a(r.get("length")) : (a(r.get(Mn)), ll(e) && a(r.get(Gi)));
          break;
        case "delete":
          u || (a(r.get(Mn)), ll(e) && a(r.get(Gi)));
          break;
        case "set":
          ll(e) && a(r.get(Mn));
          break;
      }
  }
  Er();
}
function ld(e, t) {
  const n = $o.get(e);
  return n && n.get(t);
}
function Jn(e) {
  const t = Ie(e);
  return t === e ? t : (ft(t, "iterate", jl), Rt(e) ? t : t.map(rt));
}
function ei(e) {
  return ft(e = Ie(e), "iterate", jl), e;
}
const od = {
  __proto__: null,
  [Symbol.iterator]() {
    return Oi(this, Symbol.iterator, rt);
  },
  concat(...e) {
    return Jn(this).concat(
      ...e.map((t) => we(t) ? Jn(t) : t)
    );
  },
  entries() {
    return Oi(this, "entries", (e) => (e[1] = rt(e[1]), e));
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
    return Ei(this, "includes", e);
  },
  indexOf(...e) {
    return Ei(this, "indexOf", e);
  },
  join(e) {
    return Jn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ei(this, "lastIndexOf", e);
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
    return da(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return da(this, "reduceRight", e, t);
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
    return Jn(this).toReversed();
  },
  toSorted(e) {
    return Jn(this).toSorted(e);
  },
  toSpliced(...e) {
    return Jn(this).toSpliced(...e);
  },
  unshift(...e) {
    return xl(this, "unshift", e);
  },
  values() {
    return Oi(this, "values", rt);
  }
};
function Oi(e, t, n) {
  const l = ei(e), o = l[t]();
  return l !== e && !Rt(e) && (o._next = o.next, o.next = () => {
    const i = o._next();
    return i.done || (i.value = n(i.value)), i;
  }), o;
}
const id = Array.prototype;
function Qt(e, t, n, l, o, i) {
  const r = ei(e), a = r !== e && !Rt(e), u = r[t];
  if (u !== id[t]) {
    const d = u.apply(e, i);
    return a ? rt(d) : d;
  }
  let c = n;
  r !== e && (a ? c = function(d, p) {
    return n.call(this, rt(d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const s = u.call(r, c, l);
  return a && o ? o(s) : s;
}
function da(e, t, n, l) {
  const o = ei(e);
  let i = n;
  return o !== e && (Rt(e) ? n.length > 3 && (i = function(r, a, u) {
    return n.call(this, r, a, u, e);
  }) : i = function(r, a, u) {
    return n.call(this, r, rt(a), u, e);
  }), o[t](i, ...l);
}
function Ei(e, t, n) {
  const l = Ie(e);
  ft(l, "iterate", jl);
  const o = l[t](...n);
  return (o === -1 || o === !1) && Pr(n[0]) ? (n[0] = Ie(n[0]), l[t](...n)) : o;
}
function xl(e, t, n = []) {
  rn(), Or();
  const l = Ie(e)[t].apply(e, n);
  return Er(), an(), l;
}
const rd = /* @__PURE__ */ _r("__proto__,__v_isRef,__isVue"), Ds = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Nt)
);
function ad(e) {
  Nt(e) || (e = String(e));
  const t = Ie(this);
  return ft(t, "has", e), t.hasOwnProperty(e);
}
class Vs {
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
      return l === (o ? i ? Hs : Us : i ? js : Ns).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const r = we(t);
    if (!o) {
      let u;
      if (r && (u = od[n]))
        return u;
      if (n === "hasOwnProperty")
        return ad;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      nt(t) ? t : l
    );
    if ((Nt(n) ? Ds.has(n) : rd(n)) || (o || ft(t, "get", n), i))
      return a;
    if (nt(a)) {
      const u = r && Sr(n) ? a : a.value;
      return o && Le(u) ? Yi(u) : u;
    }
    return Le(a) ? o ? Yi(a) : ml(a) : a;
  }
}
class Ls extends Vs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, o) {
    let i = t[n];
    if (!this._isShallow) {
      const u = Sn(i);
      if (!Rt(l) && !Sn(l) && (i = Ie(i), l = Ie(l)), !we(t) && nt(i) && !nt(l))
        return u || (i.value = l), !0;
    }
    const r = we(t) && Sr(n) ? Number(n) < t.length : Me(t, n), a = Reflect.set(
      t,
      n,
      l,
      nt(t) ? t : o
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
    return (!Nt(n) || !Ds.has(n)) && ft(t, "has", n), l;
  }
  ownKeys(t) {
    return ft(
      t,
      "iterate",
      we(t) ? "length" : Mn
    ), Reflect.ownKeys(t);
  }
}
class Bs extends Vs {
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
const sd = /* @__PURE__ */ new Ls(), ud = /* @__PURE__ */ new Bs(), cd = /* @__PURE__ */ new Ls(!0), dd = /* @__PURE__ */ new Bs(!0), Ji = (e) => e, oo = (e) => Reflect.getPrototypeOf(e);
function fd(e, t, n) {
  return function(...l) {
    const o = this.__v_raw, i = Ie(o), r = ll(i), a = e === "entries" || e === Symbol.iterator && r, u = e === "keys" && r, c = o[e](...l), s = n ? Ji : t ? Io : rt;
    return !t && ft(
      i,
      "iterate",
      u ? Gi : Mn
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
function io(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function pd(e, t) {
  const n = {
    get(o) {
      const i = this.__v_raw, r = Ie(i), a = Ie(o);
      e || (yt(o, a) && ft(r, "get", o), ft(r, "get", a));
      const { has: u } = oo(r), c = t ? Ji : e ? Io : rt;
      if (u.call(r, o))
        return c(i.get(o));
      if (u.call(r, a))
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
      const r = this, a = r.__v_raw, u = Ie(a), c = t ? Ji : e ? Io : rt;
      return !e && ft(u, "iterate", Mn), a.forEach((s, d) => o.call(i, c(s), c(d), r));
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
        !t && !Rt(o) && !Sn(o) && (o = Ie(o));
        const i = Ie(this);
        return oo(i).has.call(i, o) || (i.add(o), tn(i, "add", o, o)), this;
      },
      set(o, i) {
        !t && !Rt(i) && !Sn(i) && (i = Ie(i));
        const r = Ie(this), { has: a, get: u } = oo(r);
        let c = a.call(r, o);
        c || (o = Ie(o), c = a.call(r, o));
        const s = u.call(r, o);
        return r.set(o, i), c ? yt(i, s) && tn(r, "set", o, i) : tn(r, "add", o, i), this;
      },
      delete(o) {
        const i = Ie(this), { has: r, get: a } = oo(i);
        let u = r.call(i, o);
        u || (o = Ie(o), u = r.call(i, o)), a && a.call(i, o);
        const c = i.delete(o);
        return u && tn(i, "delete", o, void 0), c;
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
    n[o] = fd(o, e, t);
  }), n;
}
function ti(e, t) {
  const n = pd(e, t);
  return (l, o, i) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? l : Reflect.get(
    Me(n, o) && o in l ? n : l,
    o,
    i
  );
}
const vd = {
  get: /* @__PURE__ */ ti(!1, !1)
}, hd = {
  get: /* @__PURE__ */ ti(!1, !0)
}, md = {
  get: /* @__PURE__ */ ti(!0, !1)
}, gd = {
  get: /* @__PURE__ */ ti(!0, !0)
}, Ns = /* @__PURE__ */ new WeakMap(), js = /* @__PURE__ */ new WeakMap(), Us = /* @__PURE__ */ new WeakMap(), Hs = /* @__PURE__ */ new WeakMap();
function yd(e) {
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
function bd(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : yd(Kc(e));
}
function ml(e) {
  return Sn(e) ? e : ni(
    e,
    !1,
    sd,
    vd,
    Ns
  );
}
function wd(e) {
  return ni(
    e,
    !1,
    cd,
    hd,
    js
  );
}
function Yi(e) {
  return ni(
    e,
    !0,
    ud,
    md,
    Us
  );
}
function Yn(e) {
  return ni(
    e,
    !0,
    dd,
    gd,
    Hs
  );
}
function ni(e, t, n, l, o) {
  if (!Le(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = bd(e);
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
function Rt(e) {
  return !!(e && e.__v_isShallow);
}
function Pr(e) {
  return e ? !!e.__v_raw : !1;
}
function Ie(e) {
  const t = e && e.__v_raw;
  return t ? Ie(t) : e;
}
function Xi(e) {
  return !Me(e, "__v_skip") && Object.isExtensible(e) && xs(e, "__v_skip", !0), e;
}
const rt = (e) => Le(e) ? ml(e) : e, Io = (e) => Le(e) ? Yi(e) : e;
function nt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function R(e) {
  return Ks(e, !1);
}
function Et(e) {
  return Ks(e, !0);
}
function Ks(e, t) {
  return nt(e) ? e : new _d(e, t);
}
class _d {
  constructor(t, n) {
    this.dep = new Qo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ie(t), this._value = n ? t : rt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || Rt(t) || Sn(t);
    t = l ? t : Ie(t), yt(t, n) && (this._rawValue = t, this._value = l ? t : rt(t), this.dep.trigger());
  }
}
function Cd(e) {
  e.dep && e.dep.trigger();
}
function h(e) {
  return nt(e) ? e.value : e;
}
function Xe(e) {
  return ke(e) ? e() : h(e);
}
const xd = {
  get: (e, t, n) => t === "__v_raw" ? e : h(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const o = e[t];
    return nt(o) && !nt(n) ? (o.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function zs(e) {
  return yn(e) ? e : new Proxy(e, xd);
}
class Sd {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Qo(), { get: l, set: o } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = o;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Ws(e) {
  return new Sd(e);
}
function En(e) {
  const t = we(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Gs(e, n);
  return t;
}
class kd {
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
    return ld(Ie(this._object), this._key);
  }
}
class Od {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Ed(e, t, n) {
  return nt(e) ? e : ke(e) ? new Od(e) : Le(e) && arguments.length > 1 ? Gs(e, t, n) : R(e);
}
function Gs(e, t, n) {
  const l = e[t];
  return nt(l) ? l : new kd(e, t, n);
}
class Ad {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Qo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Nl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ke !== this)
      return Is(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return qs(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Pd(e, t, n = !1) {
  let l, o;
  return ke(e) ? l = e : (l = e.get, o = e.set), new Ad(l, o, n);
}
const ro = {}, Ro = /* @__PURE__ */ new WeakMap();
let qn;
function $d(e, t = !1, n = qn) {
  if (n) {
    let l = Ro.get(n);
    l || Ro.set(n, l = []), l.push(e);
  }
}
function Id(e, t, n = Fe) {
  const { immediate: l, deep: o, once: i, scheduler: r, augmentJob: a, call: u } = n, c = (x) => o ? x : Rt(x) || o === !1 || o === 0 ? nn(x, 1) : nn(x);
  let s, d, p, f, v = !1, g = !1;
  if (nt(e) ? (d = () => e.value, v = Rt(e)) : yn(e) ? (d = () => c(e), v = !0) : we(e) ? (g = !0, v = e.some((x) => yn(x) || Rt(x)), d = () => e.map((x) => {
    if (nt(x))
      return x.value;
    if (yn(x))
      return c(x);
    if (ke(x))
      return u ? u(x, 2) : x();
  })) : ke(e) ? t ? d = u ? () => u(e, 2) : e : d = () => {
    if (p) {
      rn();
      try {
        p();
      } finally {
        an();
      }
    }
    const x = qn;
    qn = s;
    try {
      return u ? u(e, 3, [f]) : e(f);
    } finally {
      qn = x;
    }
  } : d = zt, t && o) {
    const x = d, P = o === !0 ? 1 / 0 : o;
    d = () => nn(x(), P);
  }
  const _ = hl(), w = () => {
    s.stop(), _ && _.active && xr(_.effects, s);
  };
  if (i && t) {
    const x = t;
    t = (...P) => {
      x(...P), w();
    };
  }
  let y = g ? new Array(e.length).fill(ro) : ro;
  const m = (x) => {
    if (!(!(s.flags & 1) || !s.dirty && !x))
      if (t) {
        const P = s.run();
        if (o || v || (g ? P.some((V, B) => yt(V, y[B])) : yt(P, y))) {
          p && p();
          const V = qn;
          qn = s;
          try {
            const B = [
              P,
              // pass undefined as the old value when it's changed for the first time
              y === ro ? void 0 : g && y[0] === ro ? [] : y,
              f
            ];
            y = P, u ? u(t, 3, B) : (
              // @ts-expect-error
              t(...B)
            );
          } finally {
            qn = V;
          }
        }
      } else
        s.run();
  };
  return a && a(m), s = new Ps(d), s.scheduler = r ? () => r(m, !1) : m, f = (x) => $d(x, !1, s), p = s.onStop = () => {
    const x = Ro.get(s);
    if (x) {
      if (u)
        u(x, 4);
      else
        for (const P of x) P();
      Ro.delete(s);
    }
  }, t ? l ? m(!0) : y = s.run() : r ? r(m.bind(null, !0), !0) : s.run(), w.pause = s.pause.bind(s), w.resume = s.resume.bind(s), w.stop = w, w;
}
function nn(e, t = 1 / 0, n) {
  if (t <= 0 || !Le(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, nt(e))
    nn(e.value, t, n);
  else if (we(e))
    for (let l = 0; l < e.length; l++)
      nn(e[l], t, n);
  else if (vl(e) || ll(e))
    e.forEach((l) => {
      nn(l, t, n);
    });
  else if (Cs(e)) {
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
    li(o, t, n);
  }
}
function Gt(e, t, n, l) {
  if (ke(e)) {
    const o = eo(e, t, n, l);
    return o && ws(o) && o.catch((i) => {
      li(i, t, n);
    }), o;
  }
  if (we(e)) {
    const o = [];
    for (let i = 0; i < e.length; i++)
      o.push(Gt(e[i], t, n, l));
    return o;
  }
}
function li(e, t, n, l = !0) {
  const o = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: r } = t && t.appContext.config || Fe;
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
    if (i) {
      rn(), eo(i, null, 10, [
        e,
        u,
        c
      ]), an();
      return;
    }
  }
  Rd(e, n, o, l, r);
}
function Rd(e, t, n, l = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const bt = [];
let Ht = -1;
const ol = [];
let hn = null, Qn = 0;
const Js = /* @__PURE__ */ Promise.resolve();
let To = null;
function Ue(e) {
  const t = To || Js;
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
function $r(e) {
  if (!(e.flags & 1)) {
    const t = Ul(e), n = bt[bt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Ul(n) ? bt.push(e) : bt.splice(Td(t), 0, e), e.flags |= 1, Ys();
  }
}
function Ys() {
  To || (To = Js.then(Zs));
}
function qd(e) {
  we(e) ? ol.push(...e) : hn && e.id === -1 ? hn.splice(Qn + 1, 0, e) : e.flags & 1 || (ol.push(e), e.flags |= 1), Ys();
}
function fa(e, t, n = Ht + 1) {
  for (; n < bt.length; n++) {
    const l = bt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      bt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Xs(e) {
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
function Zs(e) {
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
    Ht = -1, bt.length = 0, Xs(), To = null, (bt.length || ol.length) && Zs();
  }
}
let at = null, Qs = null;
function qo(e) {
  const t = at;
  return at = e, Qs = e && e.type.__scopeId || null, t;
}
function A(e, t = at, n) {
  if (!t || e._n)
    return e;
  const l = (...o) => {
    l._d && Do(-1);
    const i = qo(t);
    let r;
    try {
      r = e(...o);
    } finally {
      qo(i), l._d && Do(1);
    }
    return r;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function wt(e, t) {
  if (at === null)
    return e;
  const n = fi(at), l = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [i, r, a, u = Fe] = t[o];
    i && (ke(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && nn(r), l.push({
      dir: i,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: u
    }));
  }
  return e;
}
function In(e, t, n, l) {
  const o = e.dirs, i = t && t.dirs;
  for (let r = 0; r < o.length; r++) {
    const a = o[r];
    i && (a.oldValue = i[r].value);
    let u = a.dir[l];
    u && (rn(), Gt(u, n, 8, [
      e.el,
      a,
      e,
      t
    ]), an());
  }
}
const eu = Symbol("_vte"), Fd = (e) => e.__isTeleport, Fl = (e) => e && (e.disabled || e.disabled === ""), pa = (e) => e && (e.defer || e.defer === ""), va = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ha = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Zi = (e, t) => {
  const n = e && e.to;
  return Ye(n) ? t ? t(n) : null : n;
}, tu = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, o, i, r, a, u, c) {
    const {
      mc: s,
      pc: d,
      pbc: p,
      o: { insert: f, querySelector: v, createText: g, createComment: _ }
    } = c, w = Fl(t.props);
    let { shapeFlag: y, children: m, dynamicChildren: x } = t;
    if (e == null) {
      const P = t.el = g(""), V = t.anchor = g("");
      f(P, n, l), f(V, n, l);
      const B = (N, M) => {
        y & 16 && s(
          m,
          N,
          M,
          o,
          i,
          r,
          a,
          u
        );
      }, L = () => {
        const N = t.target = Zi(t.props, v), M = lu(N, t, g, f);
        N && (r !== "svg" && va(N) ? r = "svg" : r !== "mathml" && ha(N) && (r = "mathml"), o && o.isCE && (o.ce._teleportTargets || (o.ce._teleportTargets = /* @__PURE__ */ new Set())).add(N), w || (B(N, M), wo(t, !1)));
      };
      w && (B(n, V), wo(t, !0)), pa(t.props) ? (t.el.__isMounted = !1, mt(() => {
        L(), delete t.el.__isMounted;
      }, i)) : L();
    } else {
      if (pa(t.props) && e.el.__isMounted === !1) {
        mt(() => {
          tu.process(
            e,
            t,
            n,
            l,
            o,
            i,
            r,
            a,
            u,
            c
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const P = t.anchor = e.anchor, V = t.target = e.target, B = t.targetAnchor = e.targetAnchor, L = Fl(e.props), N = L ? n : V, M = L ? P : B;
      if (r === "svg" || va(V) ? r = "svg" : (r === "mathml" || ha(V)) && (r = "mathml"), x ? (p(
        e.dynamicChildren,
        x,
        N,
        o,
        i,
        r,
        a
      ), Mr(e, t, !0)) : u || d(
        e,
        t,
        N,
        M,
        o,
        i,
        r,
        a,
        !1
      ), w)
        L ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ao(
          t,
          n,
          P,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const J = t.target = Zi(
          t.props,
          v
        );
        J && ao(
          t,
          J,
          null,
          c,
          0
        );
      } else L && ao(
        t,
        V,
        B,
        c,
        1
      );
      wo(t, w);
    }
  },
  remove(e, t, n, { um: l, o: { remove: o } }, i) {
    const {
      shapeFlag: r,
      children: a,
      anchor: u,
      targetStart: c,
      targetAnchor: s,
      target: d,
      props: p
    } = e;
    if (d && (o(c), o(s)), i && o(u), r & 16) {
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
  hydrate: Md
};
function ao(e, t, n, { o: { insert: l }, m: o }, i = 2) {
  i === 0 && l(e.targetAnchor, t, n);
  const { el: r, anchor: a, shapeFlag: u, children: c, props: s } = e, d = i === 2;
  if (d && l(r, t, n), (!d || Fl(s)) && u & 16)
    for (let p = 0; p < c.length; p++)
      o(
        c[p],
        t,
        n,
        2
      );
  d && l(a, t, n);
}
function Md(e, t, n, l, o, i, {
  o: { nextSibling: r, parentNode: a, querySelector: u, insert: c, createText: s }
}, d) {
  function p(g, _, w, y) {
    _.anchor = d(
      r(g),
      _,
      a(g),
      n,
      l,
      o,
      i
    ), _.targetStart = w, _.targetAnchor = y;
  }
  const f = t.target = Zi(
    t.props,
    u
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
        t.targetAnchor || lu(f, t, s, c), d(
          g && r(g),
          t,
          f,
          n,
          l,
          o,
          i
        );
      }
    wo(t, v);
  } else v && t.shapeFlag & 16 && p(e, t, e, r(e));
  return t.anchor && r(t.anchor);
}
const nu = tu;
function wo(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, o;
    for (t ? (l = e.el, o = e.anchor) : (l = e.targetStart, o = e.targetAnchor); l && l !== o; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function lu(e, t, n, l) {
  const o = t.targetStart = n(""), i = t.targetAnchor = n("");
  return o[eu] = i, e && (l(o, e), l(i, e)), i;
}
const Dd = Symbol("_leaveCb");
function Ir(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ir(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function ge(e, t) {
  return ke(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    st({ name: e.name }, t, { setup: e })
  ) : e;
}
function oi() {
  const e = ot();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ou(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Fo = /* @__PURE__ */ new WeakMap();
function Ml(e, t, n, l, o = !1) {
  if (we(e)) {
    e.forEach(
      (v, g) => Ml(
        v,
        t && (we(t) ? t[g] : t),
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
  const i = l.shapeFlag & 4 ? fi(l.component) : l.el, r = o ? null : i, { i: a, r: u } = e, c = t && t.r, s = a.refs === Fe ? a.refs = {} : a.refs, d = a.setupState, p = Ie(d), f = d === Fe ? bs : (v) => Me(p, v);
  if (c != null && c !== u) {
    if (ma(t), Ye(c))
      s[c] = null, f(c) && (d[c] = null);
    else if (nt(c)) {
      c.value = null;
      const v = t;
      v.k && (s[v.k] = null);
    }
  }
  if (ke(u))
    eo(u, a, 12, [r, s]);
  else {
    const v = Ye(u), g = nt(u);
    if (v || g) {
      const _ = () => {
        if (e.f) {
          const w = v ? f(u) ? d[u] : s[u] : u.value;
          if (o)
            we(w) && xr(w, i);
          else if (we(w))
            w.includes(i) || w.push(i);
          else if (v)
            s[u] = [i], f(u) && (d[u] = s[u]);
          else {
            const y = [i];
            u.value = y, e.k && (s[e.k] = y);
          }
        } else v ? (s[u] = r, f(u) && (d[u] = r)) : g && (u.value = r, e.k && (s[e.k] = r));
      };
      if (r) {
        const w = () => {
          _(), Fo.delete(e);
        };
        w.id = -1, Fo.set(e, w), mt(w, n);
      } else
        ma(e), _();
    }
  }
}
function ma(e) {
  const t = Fo.get(e);
  t && (t.flags |= 8, Fo.delete(e));
}
Zo().requestIdleCallback;
Zo().cancelIdleCallback;
const il = (e) => !!e.type.__asyncLoader, iu = (e) => e.type.__isKeepAlive;
function Rr(e, t) {
  ru(e, "a", t);
}
function Tr(e, t) {
  ru(e, "da", t);
}
function ru(e, t, n = pt) {
  const l = e.__wdc || (e.__wdc = () => {
    let o = n;
    for (; o; ) {
      if (o.isDeactivated)
        return;
      o = o.parent;
    }
    return e();
  });
  if (ii(t, l, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      iu(o.parent.vnode) && Vd(l, t, n, o), o = o.parent;
  }
}
function Vd(e, t, n, l) {
  const o = ii(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  At(() => {
    xr(l[t], o);
  }, n);
}
function ii(e, t, n = pt, l = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...r) => {
      rn();
      const a = no(n), u = Gt(t, n, e, r);
      return a(), an(), u;
    });
    return l ? o.unshift(i) : o.push(i), i;
  }
}
const fn = (e) => (t, n = pt) => {
  (!zl || e === "sp") && ii(e, (...l) => t(...l), n);
}, au = fn("bm"), Ze = fn("m"), ri = fn(
  "bu"
), Ln = fn("u"), qt = fn(
  "bum"
), At = fn("um"), Ld = fn(
  "sp"
), Bd = fn("rtg"), Nd = fn("rtc");
function jd(e, t = pt) {
  ii("ec", e, t);
}
const Ud = "components", su = Symbol.for("v-ndc");
function ai(e) {
  return Ye(e) ? Hd(Ud, e, !1) || e : e || su;
}
function Hd(e, t, n = !0, l = !1) {
  const o = at || pt;
  if (o) {
    const i = o.type;
    {
      const a = Rf(
        i,
        !1
      );
      if (a && (a === t || a === xt(t) || a === Xo(xt(t))))
        return i;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      ga(o[e] || i[e], t) || // global registration
      ga(o.appContext[e], t)
    );
    return !r && l ? i : r;
  }
}
function ga(e, t) {
  return e && (e[t] || e[xt(t)] || e[Xo(xt(t))]);
}
function Ve(e, t, n, l) {
  let o;
  const i = n, r = we(e);
  if (r || Ye(e)) {
    const a = r && yn(e);
    let u = !1, c = !1;
    a && (u = !Rt(e), c = Sn(e), e = ei(e)), o = new Array(e.length);
    for (let s = 0, d = e.length; s < d; s++)
      o[s] = t(
        u ? c ? Io(rt(e[s])) : rt(e[s]) : e[s],
        s,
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
        (a, u) => t(a, u, void 0, i)
      );
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let u = 0, c = a.length; u < c; u++) {
        const s = a[u];
        o[u] = t(e[s], s, u, i);
      }
    }
  else
    o = [];
  return o;
}
function ae(e, t, n = {}, l, o) {
  if (at.ce || at.parent && il(at.parent) && at.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), b(), K(
      de,
      null,
      [U("slot", n, l && l())],
      c ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), b();
  const r = i && uu(i(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  r && r.key, u = K(
    de,
    {
      key: (a && !Nt(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!r && l ? "_fb" : "")
    },
    r || (l ? l() : []),
    r && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), i && i._c && (i._d = !0), u;
}
function uu(e) {
  return e.some((t) => Kl(t) ? !(t.type === Yt || t.type === de && !uu(t.children)) : !0) ? e : null;
}
function Kd(e, t) {
  const n = {};
  for (const l in e)
    n[Rl(l)] = e[l];
  return n;
}
const Qi = (e) => e ? Pu(e) ? fi(e) : Qi(e.parent) : null, Dl = (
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
    $options: (e) => du(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      $r(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ue.bind(e.proxy)),
    $watch: (e) => hf.bind(e)
  })
), Ai = (e, t) => e !== Fe && !e.__isScriptSetup && Me(e, t), zd = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: o, props: i, accessCache: r, type: a, appContext: u } = e;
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
        if (Ai(l, t))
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
    const s = Dl[t];
    let d, p;
    if (s)
      return t === "$attrs" && ft(e.attrs, "get", ""), s(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Fe && Me(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      p = u.config.globalProperties, Me(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: o, ctx: i } = e;
    return Ai(o, t) ? (o[t] = n, !0) : l !== Fe && Me(l, t) ? (l[t] = n, !0) : Me(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: o, propsOptions: i, type: r }
  }, a) {
    let u, c;
    return !!(n[a] || e !== Fe && a[0] !== "$" && Me(e, a) || Ai(t, a) || (u = i[0]) && Me(u, a) || Me(l, a) || Me(Dl, a) || Me(o.config.globalProperties, a) || (c = r.__cssModules) && c[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Me(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function si() {
  return Wd().attrs;
}
function Wd(e) {
  const t = ot();
  return t.setupContext || (t.setupContext = Iu(t));
}
function Hl(e) {
  return we(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Gd(e, t) {
  const n = Hl(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let o = n[l];
    o ? we(o) || ke(o) ? o = n[l] = { type: o, default: t[l] } : o.default = t[l] : o === null && (o = n[l] = { default: t[l] }), o && t[`__skip_${l}`] && (o.skipFactory = !0);
  }
  return n;
}
function St(e, t) {
  return !e || !t ? e || t : we(e) && we(t) ? e.concat(t) : st({}, Hl(e), Hl(t));
}
let er = !0;
function Jd(e) {
  const t = du(e), n = e.proxy, l = e.ctx;
  er = !1, t.beforeCreate && ya(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: i,
    methods: r,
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
    deactivated: _,
    beforeDestroy: w,
    beforeUnmount: y,
    destroyed: m,
    unmounted: x,
    render: P,
    renderTracked: V,
    renderTriggered: B,
    errorCaptured: L,
    serverPrefetch: N,
    // public API
    expose: M,
    inheritAttrs: J,
    // assets
    components: j,
    directives: he,
    filters: ie
  } = t;
  if (c && Yd(c, l, null), r)
    for (const z in r) {
      const $ = r[z];
      ke($) && (l[z] = $.bind(n));
    }
  if (o) {
    const z = o.call(n, n);
    Le(z) && (e.data = ml(z));
  }
  if (er = !0, i)
    for (const z in i) {
      const $ = i[z], ee = ke($) ? $.bind(n, n) : ke($.get) ? $.get.bind(n, n) : zt, H = !ke($) && ke($.set) ? $.set.bind(n) : zt, Se = E({
        get: ee,
        set: H
      });
      Object.defineProperty(l, z, {
        enumerable: !0,
        configurable: !0,
        get: () => Se.value,
        set: (Ee) => Se.value = Ee
      });
    }
  if (a)
    for (const z in a)
      cu(a[z], l, n, z);
  if (u) {
    const z = ke(u) ? u.call(n) : u;
    Reflect.ownKeys(z).forEach(($) => {
      ui($, z[$]);
    });
  }
  s && ya(s, e, "c");
  function ce(z, $) {
    we($) ? $.forEach((ee) => z(ee.bind(n))) : $ && z($.bind(n));
  }
  if (ce(au, d), ce(Ze, p), ce(ri, f), ce(Ln, v), ce(Rr, g), ce(Tr, _), ce(jd, L), ce(Nd, V), ce(Bd, B), ce(qt, y), ce(At, x), ce(Ld, N), we(M))
    if (M.length) {
      const z = e.exposed || (e.exposed = {});
      M.forEach(($) => {
        Object.defineProperty(z, $, {
          get: () => n[$],
          set: (ee) => n[$] = ee,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  P && e.render === zt && (e.render = P), J != null && (e.inheritAttrs = J), j && (e.components = j), he && (e.directives = he), N && ou(e);
}
function Yd(e, t, n = zt) {
  we(e) && (e = tr(e));
  for (const l in e) {
    const o = e[l];
    let i;
    Le(o) ? "default" in o ? i = bn(
      o.from || l,
      o.default,
      !0
    ) : i = bn(o.from || l) : i = bn(o), nt(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (r) => i.value = r
    }) : t[l] = i;
  }
}
function ya(e, t, n) {
  Gt(
    we(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function cu(e, t, n, l) {
  let o = l.includes(".") ? xu(n, l) : () => n[l];
  if (Ye(e)) {
    const i = t[e];
    ke(i) && fe(o, i);
  } else if (ke(e))
    fe(o, e.bind(n));
  else if (Le(e))
    if (we(e))
      e.forEach((i) => cu(i, t, n, l));
    else {
      const i = ke(e.handler) ? e.handler.bind(n) : t[e.handler];
      ke(i) && fe(o, i, e);
    }
}
function du(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: o,
    optionsCache: i,
    config: { optionMergeStrategies: r }
  } = e.appContext, a = i.get(t);
  let u;
  return a ? u = a : !o.length && !n && !l ? u = t : (u = {}, o.length && o.forEach(
    (c) => Mo(u, c, r, !0)
  ), Mo(u, t, r)), Le(t) && i.set(t, u), u;
}
function Mo(e, t, n, l = !1) {
  const { mixins: o, extends: i } = t;
  i && Mo(e, i, n, !0), o && o.forEach(
    (r) => Mo(e, r, n, !0)
  );
  for (const r in t)
    if (!(l && r === "expose")) {
      const a = Xd[r] || n && n[r];
      e[r] = a ? a(e[r], t[r]) : t[r];
    }
  return e;
}
const Xd = {
  data: ba,
  props: wa,
  emits: wa,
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
  provide: ba,
  inject: Zd
};
function ba(e, t) {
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
  if (we(e)) {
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
function wa(e, t) {
  return e ? we(e) && we(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : st(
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
function fu() {
  return {
    app: null,
    config: {
      isNativeTag: bs,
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
    const i = fu(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let u = !1;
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
      set config(s) {
      },
      use(s, ...d) {
        return r.has(s) || (s && ke(s.install) ? (r.add(s), s.install(c, ...d)) : ke(s) && (r.add(s), s(c, ...d))), c;
      },
      mixin(s) {
        return i.mixins.includes(s) || i.mixins.push(s), c;
      },
      component(s, d) {
        return d ? (i.components[s] = d, c) : i.components[s];
      },
      directive(s, d) {
        return d ? (i.directives[s] = d, c) : i.directives[s];
      },
      mount(s, d, p) {
        if (!u) {
          const f = c._ceVNode || U(l, o);
          return f.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(f, s, p), u = !0, c._container = s, s.__vue_app__ = c, fi(f.component);
        }
      },
      onUnmount(s) {
        a.push(s);
      },
      unmount() {
        u && (Gt(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(s, d) {
        return i.provides[s] = d, c;
      },
      runWithContext(s) {
        const d = rl;
        rl = c;
        try {
          return s();
        } finally {
          rl = d;
        }
      }
    };
    return c;
  };
}
let rl = null;
function ui(e, t) {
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
const pu = {}, vu = () => Object.create(pu), hu = (e) => Object.getPrototypeOf(e) === pu;
function nf(e, t, n, l = !1) {
  const o = {}, i = vu();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), mu(e, t, o, i);
  for (const r in e.propsOptions[0])
    r in o || (o[r] = void 0);
  n ? e.props = l ? o : wd(o) : e.type.props ? e.props = o : e.props = i, e.attrs = i;
}
function lf(e, t, n, l) {
  const {
    props: o,
    attrs: i,
    vnode: { patchFlag: r }
  } = e, a = Ie(o), [u] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const s = e.vnode.dynamicProps;
      for (let d = 0; d < s.length; d++) {
        let p = s[d];
        if (ci(e.emitsOptions, p))
          continue;
        const f = t[p];
        if (u)
          if (Me(i, p))
            f !== i[p] && (i[p] = f, c = !0);
          else {
            const v = xt(p);
            o[v] = nr(
              u,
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
    mu(e, t, o, i) && (c = !0);
    let s;
    for (const d in a)
      (!t || // for camelCase
      !Me(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((s = dn(d)) === d || !Me(t, s))) && (u ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[s] !== void 0) && (o[d] = nr(
        u,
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
function mu(e, t, n, l) {
  const [o, i] = e.propsOptions;
  let r = !1, a;
  if (t)
    for (let u in t) {
      if (Il(u))
        continue;
      const c = t[u];
      let s;
      o && Me(o, s = xt(u)) ? !i || !i.includes(s) ? n[s] = c : (a || (a = {}))[s] = c : ci(e.emitsOptions, u) || (!(u in l) || c !== l[u]) && (l[u] = c, r = !0);
    }
  if (i) {
    const u = Ie(n), c = a || Fe;
    for (let s = 0; s < i.length; s++) {
      const d = i[s];
      n[d] = nr(
        o,
        u,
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
      const u = r.default;
      if (r.type !== Function && !r.skipFactory && ke(u)) {
        const { propsDefaults: c } = o;
        if (n in c)
          l = c[n];
        else {
          const s = no(o);
          l = c[n] = u.call(
            null,
            t
          ), s();
        }
      } else
        l = u;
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
function gu(e, t, n = !1) {
  const l = n ? of : t.propsCache, o = l.get(e);
  if (o)
    return o;
  const i = e.props, r = {}, a = [];
  let u = !1;
  if (!ke(e)) {
    const s = (d) => {
      u = !0;
      const [p, f] = gu(d, t, !0);
      st(r, p), f && a.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  if (!i && !u)
    return Le(e) && l.set(e, nl), nl;
  if (we(i))
    for (let s = 0; s < i.length; s++) {
      const d = xt(i[s]);
      _a(d) && (r[d] = Fe);
    }
  else if (i)
    for (const s in i) {
      const d = xt(s);
      if (_a(d)) {
        const p = i[s], f = r[d] = we(p) || ke(p) ? { type: p } : st({}, p), v = f.type;
        let g = !1, _ = !0;
        if (we(v))
          for (let w = 0; w < v.length; ++w) {
            const y = v[w], m = ke(y) && y.name;
            if (m === "Boolean") {
              g = !0;
              break;
            } else m === "String" && (_ = !1);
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
function _a(e) {
  return e[0] !== "$" && !Il(e);
}
const qr = (e) => e === "_" || e === "_ctx" || e === "$stable", Fr = (e) => we(e) ? e.map(Kt) : [Kt(e)], rf = (e, t, n) => {
  if (t._n)
    return t;
  const l = A((...o) => Fr(t(...o)), n);
  return l._c = !1, l;
}, yu = (e, t, n) => {
  const l = e._ctx;
  for (const o in e) {
    if (qr(o)) continue;
    const i = e[o];
    if (ke(i))
      t[o] = rf(o, i, l);
    else if (i != null) {
      const r = Fr(i);
      t[o] = () => r;
    }
  }
}, bu = (e, t) => {
  const n = Fr(t);
  e.slots.default = () => n;
}, wu = (e, t, n) => {
  for (const l in t)
    (n || !qr(l)) && (e[l] = t[l]);
}, af = (e, t, n) => {
  const l = e.slots = vu();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (wu(l, t, n), n && xs(l, "_", o, !0)) : yu(t, l);
  } else t && bu(e, t);
}, sf = (e, t, n) => {
  const { vnode: l, slots: o } = e;
  let i = !0, r = Fe;
  if (l.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? i = !1 : wu(o, t, n) : (i = !t.$stable, yu(t, o)), r = t;
  } else t && (bu(e, t), r = { default: 1 });
  if (i)
    for (const a in o)
      !qr(a) && r[a] == null && delete o[a];
}, mt = Cf;
function uf(e) {
  return cf(e);
}
function cf(e, t) {
  const n = Zo();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: o,
    patchProp: i,
    createElement: r,
    createText: a,
    createComment: u,
    setText: c,
    setElementText: s,
    parentNode: d,
    nextSibling: p,
    setScopeId: f = zt,
    insertStaticContent: v
  } = e, g = (C, S, I, Y = null, W = null, G = null, se = void 0, ne = null, le = !!S.dynamicChildren) => {
    if (C === S)
      return;
    C && !Sl(C, S) && (Y = ue(C), Ee(C, W, G, !0), C = null), S.patchFlag === -2 && (le = !1, S.dynamicChildren = null);
    const { type: X, ref: ye, shapeFlag: re } = S;
    switch (X) {
      case di:
        _(C, S, I, Y);
        break;
      case Yt:
        w(C, S, I, Y);
        break;
      case _o:
        C == null && y(S, I, Y, se);
        break;
      case de:
        j(
          C,
          S,
          I,
          Y,
          W,
          G,
          se,
          ne,
          le
        );
        break;
      default:
        re & 1 ? P(
          C,
          S,
          I,
          Y,
          W,
          G,
          se,
          ne,
          le
        ) : re & 6 ? he(
          C,
          S,
          I,
          Y,
          W,
          G,
          se,
          ne,
          le
        ) : (re & 64 || re & 128) && X.process(
          C,
          S,
          I,
          Y,
          W,
          G,
          se,
          ne,
          le,
          Qe
        );
    }
    ye != null && W ? Ml(ye, C && C.ref, G, S || C, !S) : ye == null && C && C.ref != null && Ml(C.ref, null, G, C, !0);
  }, _ = (C, S, I, Y) => {
    if (C == null)
      l(
        S.el = a(S.children),
        I,
        Y
      );
    else {
      const W = S.el = C.el;
      S.children !== C.children && c(W, S.children);
    }
  }, w = (C, S, I, Y) => {
    C == null ? l(
      S.el = u(S.children || ""),
      I,
      Y
    ) : S.el = C.el;
  }, y = (C, S, I, Y) => {
    [C.el, C.anchor] = v(
      C.children,
      S,
      I,
      Y,
      C.el,
      C.anchor
    );
  }, m = ({ el: C, anchor: S }, I, Y) => {
    let W;
    for (; C && C !== S; )
      W = p(C), l(C, I, Y), C = W;
    l(S, I, Y);
  }, x = ({ el: C, anchor: S }) => {
    let I;
    for (; C && C !== S; )
      I = p(C), o(C), C = I;
    o(S);
  }, P = (C, S, I, Y, W, G, se, ne, le) => {
    S.type === "svg" ? se = "svg" : S.type === "math" && (se = "mathml"), C == null ? V(
      S,
      I,
      Y,
      W,
      G,
      se,
      ne,
      le
    ) : N(
      C,
      S,
      W,
      G,
      se,
      ne,
      le
    );
  }, V = (C, S, I, Y, W, G, se, ne) => {
    let le, X;
    const { props: ye, shapeFlag: re, transition: me, dirs: Ce } = C;
    if (le = C.el = r(
      C.type,
      G,
      ye && ye.is,
      ye
    ), re & 8 ? s(le, C.children) : re & 16 && L(
      C.children,
      le,
      null,
      Y,
      W,
      Pi(C, G),
      se,
      ne
    ), Ce && In(C, null, Y, "created"), B(le, C, C.scopeId, se, Y), ye) {
      for (const te in ye)
        te !== "value" && !Il(te) && i(le, te, null, ye[te], G, Y);
      "value" in ye && i(le, "value", null, ye.value, G), (X = ye.onVnodeBeforeMount) && Ut(X, Y, C);
    }
    Ce && In(C, null, Y, "beforeMount");
    const D = df(W, me);
    D && me.beforeEnter(le), l(le, S, I), ((X = ye && ye.onVnodeMounted) || D || Ce) && mt(() => {
      X && Ut(X, Y, C), D && me.enter(le), Ce && In(C, null, Y, "mounted");
    }, W);
  }, B = (C, S, I, Y, W) => {
    if (I && f(C, I), Y)
      for (let G = 0; G < Y.length; G++)
        f(C, Y[G]);
    if (W) {
      let G = W.subTree;
      if (S === G || Ou(G.type) && (G.ssContent === S || G.ssFallback === S)) {
        const se = W.vnode;
        B(
          C,
          se,
          se.scopeId,
          se.slotScopeIds,
          W.parent
        );
      }
    }
  }, L = (C, S, I, Y, W, G, se, ne, le = 0) => {
    for (let X = le; X < C.length; X++) {
      const ye = C[X] = ne ? mn(C[X]) : Kt(C[X]);
      g(
        null,
        ye,
        S,
        I,
        Y,
        W,
        G,
        se,
        ne
      );
    }
  }, N = (C, S, I, Y, W, G, se) => {
    const ne = S.el = C.el;
    let { patchFlag: le, dynamicChildren: X, dirs: ye } = S;
    le |= C.patchFlag & 16;
    const re = C.props || Fe, me = S.props || Fe;
    let Ce;
    if (I && Rn(I, !1), (Ce = me.onVnodeBeforeUpdate) && Ut(Ce, I, S, C), ye && In(S, C, I, "beforeUpdate"), I && Rn(I, !0), (re.innerHTML && me.innerHTML == null || re.textContent && me.textContent == null) && s(ne, ""), X ? M(
      C.dynamicChildren,
      X,
      ne,
      I,
      Y,
      Pi(S, W),
      G
    ) : se || $(
      C,
      S,
      ne,
      null,
      I,
      Y,
      Pi(S, W),
      G,
      !1
    ), le > 0) {
      if (le & 16)
        J(ne, re, me, I, W);
      else if (le & 2 && re.class !== me.class && i(ne, "class", null, me.class, W), le & 4 && i(ne, "style", re.style, me.style, W), le & 8) {
        const D = S.dynamicProps;
        for (let te = 0; te < D.length; te++) {
          const oe = D[te], pe = re[oe], be = me[oe];
          (be !== pe || oe === "value") && i(ne, oe, pe, be, W, I);
        }
      }
      le & 1 && C.children !== S.children && s(ne, S.children);
    } else !se && X == null && J(ne, re, me, I, W);
    ((Ce = me.onVnodeUpdated) || ye) && mt(() => {
      Ce && Ut(Ce, I, S, C), ye && In(S, C, I, "updated");
    }, Y);
  }, M = (C, S, I, Y, W, G, se) => {
    for (let ne = 0; ne < S.length; ne++) {
      const le = C[ne], X = S[ne], ye = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        le.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (le.type === de || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Sl(le, X) || // - In the case of a component, it could contain anything.
        le.shapeFlag & 198) ? d(le.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          I
        )
      );
      g(
        le,
        X,
        ye,
        null,
        Y,
        W,
        G,
        se,
        !0
      );
    }
  }, J = (C, S, I, Y, W) => {
    if (S !== I) {
      if (S !== Fe)
        for (const G in S)
          !Il(G) && !(G in I) && i(
            C,
            G,
            S[G],
            null,
            W,
            Y
          );
      for (const G in I) {
        if (Il(G)) continue;
        const se = I[G], ne = S[G];
        se !== ne && G !== "value" && i(C, G, ne, se, W, Y);
      }
      "value" in I && i(C, "value", S.value, I.value, W);
    }
  }, j = (C, S, I, Y, W, G, se, ne, le) => {
    const X = S.el = C ? C.el : a(""), ye = S.anchor = C ? C.anchor : a("");
    let { patchFlag: re, dynamicChildren: me, slotScopeIds: Ce } = S;
    Ce && (ne = ne ? ne.concat(Ce) : Ce), C == null ? (l(X, I, Y), l(ye, I, Y), L(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      S.children || [],
      I,
      ye,
      W,
      G,
      se,
      ne,
      le
    )) : re > 0 && re & 64 && me && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    C.dynamicChildren ? (M(
      C.dynamicChildren,
      me,
      I,
      W,
      G,
      se,
      ne
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (S.key != null || W && S === W.subTree) && Mr(
      C,
      S,
      !0
      /* shallow */
    )) : $(
      C,
      S,
      I,
      ye,
      W,
      G,
      se,
      ne,
      le
    );
  }, he = (C, S, I, Y, W, G, se, ne, le) => {
    S.slotScopeIds = ne, C == null ? S.shapeFlag & 512 ? W.ctx.activate(
      S,
      I,
      Y,
      se,
      le
    ) : ie(
      S,
      I,
      Y,
      W,
      G,
      se,
      le
    ) : xe(C, S, le);
  }, ie = (C, S, I, Y, W, G, se) => {
    const ne = C.component = Af(
      C,
      Y,
      W
    );
    if (iu(C) && (ne.ctx.renderer = Qe), Pf(ne, !1, se), ne.asyncDep) {
      if (W && W.registerDep(ne, ce, se), !C.el) {
        const le = ne.subTree = U(Yt);
        w(null, le, S, I), C.placeholder = le.el;
      }
    } else
      ce(
        ne,
        C,
        S,
        I,
        W,
        G,
        se
      );
  }, xe = (C, S, I) => {
    const Y = S.component = C.component;
    if (wf(C, S, I))
      if (Y.asyncDep && !Y.asyncResolved) {
        z(Y, S, I);
        return;
      } else
        Y.next = S, Y.update();
    else
      S.el = C.el, Y.vnode = S;
  }, ce = (C, S, I, Y, W, G, se) => {
    const ne = () => {
      if (C.isMounted) {
        let { next: re, bu: me, u: Ce, parent: D, vnode: te } = C;
        {
          const qe = _u(C);
          if (qe) {
            re && (re.el = te.el, z(C, re, se)), qe.asyncDep.then(() => {
              C.isUnmounted || ne();
            });
            return;
          }
        }
        let oe = re, pe;
        Rn(C, !1), re ? (re.el = te.el, z(C, re, se)) : re = te, me && bo(me), (pe = re.props && re.props.onVnodeBeforeUpdate) && Ut(pe, D, re, te), Rn(C, !0);
        const be = xa(C), Ae = C.subTree;
        C.subTree = be, g(
          Ae,
          be,
          // parent may have changed if it's in a teleport
          d(Ae.el),
          // anchor may have changed if it's in a fragment
          ue(Ae),
          C,
          W,
          G
        ), re.el = be.el, oe === null && _f(C, be.el), Ce && mt(Ce, W), (pe = re.props && re.props.onVnodeUpdated) && mt(
          () => Ut(pe, D, re, te),
          W
        );
      } else {
        let re;
        const { el: me, props: Ce } = S, { bm: D, m: te, parent: oe, root: pe, type: be } = C, Ae = il(S);
        Rn(C, !1), D && bo(D), !Ae && (re = Ce && Ce.onVnodeBeforeMount) && Ut(re, oe, S), Rn(C, !0);
        {
          pe.ce && // @ts-expect-error _def is private
          pe.ce._def.shadowRoot !== !1 && pe.ce._injectChildStyle(be);
          const qe = C.subTree = xa(C);
          g(
            null,
            qe,
            I,
            Y,
            C,
            W,
            G
          ), S.el = qe.el;
        }
        if (te && mt(te, W), !Ae && (re = Ce && Ce.onVnodeMounted)) {
          const qe = S;
          mt(
            () => Ut(re, oe, qe),
            W
          );
        }
        (S.shapeFlag & 256 || oe && il(oe.vnode) && oe.vnode.shapeFlag & 256) && C.a && mt(C.a, W), C.isMounted = !0, S = I = Y = null;
      }
    };
    C.scope.on();
    const le = C.effect = new Ps(ne);
    C.scope.off();
    const X = C.update = le.run.bind(le), ye = C.job = le.runIfDirty.bind(le);
    ye.i = C, ye.id = C.uid, le.scheduler = () => $r(ye), Rn(C, !0), X();
  }, z = (C, S, I) => {
    S.component = C;
    const Y = C.vnode.props;
    C.vnode = S, C.next = null, lf(C, S.props, Y, I), sf(C, S.children, I), rn(), fa(C), an();
  }, $ = (C, S, I, Y, W, G, se, ne, le = !1) => {
    const X = C && C.children, ye = C ? C.shapeFlag : 0, re = S.children, { patchFlag: me, shapeFlag: Ce } = S;
    if (me > 0) {
      if (me & 128) {
        H(
          X,
          re,
          I,
          Y,
          W,
          G,
          se,
          ne,
          le
        );
        return;
      } else if (me & 256) {
        ee(
          X,
          re,
          I,
          Y,
          W,
          G,
          se,
          ne,
          le
        );
        return;
      }
    }
    Ce & 8 ? (ye & 16 && $e(X, W, G), re !== X && s(I, re)) : ye & 16 ? Ce & 16 ? H(
      X,
      re,
      I,
      Y,
      W,
      G,
      se,
      ne,
      le
    ) : $e(X, W, G, !0) : (ye & 8 && s(I, ""), Ce & 16 && L(
      re,
      I,
      Y,
      W,
      G,
      se,
      ne,
      le
    ));
  }, ee = (C, S, I, Y, W, G, se, ne, le) => {
    C = C || nl, S = S || nl;
    const X = C.length, ye = S.length, re = Math.min(X, ye);
    let me;
    for (me = 0; me < re; me++) {
      const Ce = S[me] = le ? mn(S[me]) : Kt(S[me]);
      g(
        C[me],
        Ce,
        I,
        null,
        W,
        G,
        se,
        ne,
        le
      );
    }
    X > ye ? $e(
      C,
      W,
      G,
      !0,
      !1,
      re
    ) : L(
      S,
      I,
      Y,
      W,
      G,
      se,
      ne,
      le,
      re
    );
  }, H = (C, S, I, Y, W, G, se, ne, le) => {
    let X = 0;
    const ye = S.length;
    let re = C.length - 1, me = ye - 1;
    for (; X <= re && X <= me; ) {
      const Ce = C[X], D = S[X] = le ? mn(S[X]) : Kt(S[X]);
      if (Sl(Ce, D))
        g(
          Ce,
          D,
          I,
          null,
          W,
          G,
          se,
          ne,
          le
        );
      else
        break;
      X++;
    }
    for (; X <= re && X <= me; ) {
      const Ce = C[re], D = S[me] = le ? mn(S[me]) : Kt(S[me]);
      if (Sl(Ce, D))
        g(
          Ce,
          D,
          I,
          null,
          W,
          G,
          se,
          ne,
          le
        );
      else
        break;
      re--, me--;
    }
    if (X > re) {
      if (X <= me) {
        const Ce = me + 1, D = Ce < ye ? S[Ce].el : Y;
        for (; X <= me; )
          g(
            null,
            S[X] = le ? mn(S[X]) : Kt(S[X]),
            I,
            D,
            W,
            G,
            se,
            ne,
            le
          ), X++;
      }
    } else if (X > me)
      for (; X <= re; )
        Ee(C[X], W, G, !0), X++;
    else {
      const Ce = X, D = X, te = /* @__PURE__ */ new Map();
      for (X = D; X <= me; X++) {
        const Ne = S[X] = le ? mn(S[X]) : Kt(S[X]);
        Ne.key != null && te.set(Ne.key, X);
      }
      let oe, pe = 0;
      const be = me - D + 1;
      let Ae = !1, qe = 0;
      const ze = new Array(be);
      for (X = 0; X < be; X++) ze[X] = 0;
      for (X = Ce; X <= re; X++) {
        const Ne = C[X];
        if (pe >= be) {
          Ee(Ne, W, G, !0);
          continue;
        }
        let F;
        if (Ne.key != null)
          F = te.get(Ne.key);
        else
          for (oe = D; oe <= me; oe++)
            if (ze[oe - D] === 0 && Sl(Ne, S[oe])) {
              F = oe;
              break;
            }
        F === void 0 ? Ee(Ne, W, G, !0) : (ze[F - D] = X + 1, F >= qe ? qe = F : Ae = !0, g(
          Ne,
          S[F],
          I,
          null,
          W,
          G,
          se,
          ne,
          le
        ), pe++);
      }
      const ut = Ae ? ff(ze) : nl;
      for (oe = ut.length - 1, X = be - 1; X >= 0; X--) {
        const Ne = D + X, F = S[Ne], q = S[Ne + 1], k = Ne + 1 < ye ? (
          // #13559, fallback to el placeholder for unresolved async component
          q.el || q.placeholder
        ) : Y;
        ze[X] === 0 ? g(
          null,
          F,
          I,
          k,
          W,
          G,
          se,
          ne,
          le
        ) : Ae && (oe < 0 || X !== ut[oe] ? Se(F, I, k, 2) : oe--);
      }
    }
  }, Se = (C, S, I, Y, W = null) => {
    const { el: G, type: se, transition: ne, children: le, shapeFlag: X } = C;
    if (X & 6) {
      Se(C.component.subTree, S, I, Y);
      return;
    }
    if (X & 128) {
      C.suspense.move(S, I, Y);
      return;
    }
    if (X & 64) {
      se.move(C, S, I, Qe);
      return;
    }
    if (se === de) {
      l(G, S, I);
      for (let re = 0; re < le.length; re++)
        Se(le[re], S, I, Y);
      l(C.anchor, S, I);
      return;
    }
    if (se === _o) {
      m(C, S, I);
      return;
    }
    if (Y !== 2 && X & 1 && ne)
      if (Y === 0)
        ne.beforeEnter(G), l(G, S, I), mt(() => ne.enter(G), W);
      else {
        const { leave: re, delayLeave: me, afterLeave: Ce } = ne, D = () => {
          C.ctx.isUnmounted ? o(G) : l(G, S, I);
        }, te = () => {
          G._isLeaving && G[Dd](
            !0
            /* cancelled */
          ), re(G, () => {
            D(), Ce && Ce();
          });
        };
        me ? me(G, D, te) : te();
      }
    else
      l(G, S, I);
  }, Ee = (C, S, I, Y = !1, W = !1) => {
    const {
      type: G,
      props: se,
      ref: ne,
      children: le,
      dynamicChildren: X,
      shapeFlag: ye,
      patchFlag: re,
      dirs: me,
      cacheIndex: Ce
    } = C;
    if (re === -2 && (W = !1), ne != null && (rn(), Ml(ne, null, I, C, !0), an()), Ce != null && (S.renderCache[Ce] = void 0), ye & 256) {
      S.ctx.deactivate(C);
      return;
    }
    const D = ye & 1 && me, te = !il(C);
    let oe;
    if (te && (oe = se && se.onVnodeBeforeUnmount) && Ut(oe, S, C), ye & 6)
      Te(C.component, I, Y);
    else {
      if (ye & 128) {
        C.suspense.unmount(I, Y);
        return;
      }
      D && In(C, null, S, "beforeUnmount"), ye & 64 ? C.type.remove(
        C,
        S,
        I,
        Qe,
        Y
      ) : X && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !X.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (G !== de || re > 0 && re & 64) ? $e(
        X,
        S,
        I,
        !1,
        !0
      ) : (G === de && re & 384 || !W && ye & 16) && $e(le, S, I), Y && He(C);
    }
    (te && (oe = se && se.onVnodeUnmounted) || D) && mt(() => {
      oe && Ut(oe, S, C), D && In(C, null, S, "unmounted");
    }, I);
  }, He = (C) => {
    const { type: S, el: I, anchor: Y, transition: W } = C;
    if (S === de) {
      We(I, Y);
      return;
    }
    if (S === _o) {
      x(C);
      return;
    }
    const G = () => {
      o(I), W && !W.persisted && W.afterLeave && W.afterLeave();
    };
    if (C.shapeFlag & 1 && W && !W.persisted) {
      const { leave: se, delayLeave: ne } = W, le = () => se(I, G);
      ne ? ne(C.el, G, le) : le();
    } else
      G();
  }, We = (C, S) => {
    let I;
    for (; C !== S; )
      I = p(C), o(C), C = I;
    o(S);
  }, Te = (C, S, I) => {
    const { bum: Y, scope: W, job: G, subTree: se, um: ne, m: le, a: X } = C;
    Ca(le), Ca(X), Y && bo(Y), W.stop(), G && (G.flags |= 8, Ee(se, C, S, I)), ne && mt(ne, S), mt(() => {
      C.isUnmounted = !0;
    }, S);
  }, $e = (C, S, I, Y = !1, W = !1, G = 0) => {
    for (let se = G; se < C.length; se++)
      Ee(C[se], S, I, Y, W);
  }, ue = (C) => {
    if (C.shapeFlag & 6)
      return ue(C.component.subTree);
    if (C.shapeFlag & 128)
      return C.suspense.next();
    const S = p(C.anchor || C.el), I = S && S[eu];
    return I ? p(I) : S;
  };
  let Be = !1;
  const De = (C, S, I) => {
    C == null ? S._vnode && Ee(S._vnode, null, null, !0) : g(
      S._vnode || null,
      C,
      S,
      null,
      null,
      null,
      I
    ), S._vnode = C, Be || (Be = !0, fa(), Xs(), Be = !1);
  }, Qe = {
    p: g,
    um: Ee,
    m: Se,
    r: He,
    mt: ie,
    mc: L,
    pc: $,
    pbc: M,
    n: ue,
    o: e
  };
  return {
    render: De,
    hydrate: void 0,
    createApp: tf(De)
  };
}
function Pi({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Rn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function df(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Mr(e, t, n = !1) {
  const l = e.children, o = t.children;
  if (we(l) && we(o))
    for (let i = 0; i < l.length; i++) {
      const r = l[i];
      let a = o[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = o[i] = mn(o[i]), a.el = r.el), !n && a.patchFlag !== -2 && Mr(r, a)), a.type === di && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = r.el), a.type === Yt && !a.el && (a.el = r.el);
    }
}
function ff(e) {
  const t = e.slice(), n = [0];
  let l, o, i, r, a;
  const u = e.length;
  for (l = 0; l < u; l++) {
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
function _u(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : _u(t);
}
function Ca(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const pf = Symbol.for("v-scx"), vf = () => bn(pf);
function Jt(e, t) {
  return to(e, null, t);
}
function Dr(e, t) {
  return to(
    e,
    null,
    { flush: "post" }
  );
}
function Cu(e, t) {
  return to(
    e,
    null,
    { flush: "sync" }
  );
}
function fe(e, t, n) {
  return to(e, t, n);
}
function to(e, t, n = Fe) {
  const { immediate: l, deep: o, flush: i, once: r } = n, a = st({}, n), u = t && l || !t && i !== "post";
  let c;
  if (zl) {
    if (i === "sync") {
      const f = vf();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!u) {
      const f = () => {
      };
      return f.stop = zt, f.resume = zt, f.pause = zt, f;
    }
  }
  const s = pt;
  a.call = (f, v, g) => Gt(f, s, v, g);
  let d = !1;
  i === "post" ? a.scheduler = (f) => {
    mt(f, s && s.suspense);
  } : i !== "sync" && (d = !0, a.scheduler = (f, v) => {
    v ? f() : $r(f);
  }), a.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, s && (f.id = s.uid, f.i = s));
  };
  const p = Id(e, t, a);
  return zl && (c ? c.push(p) : u && p()), p;
}
function hf(e, t, n) {
  const l = this.proxy, o = Ye(e) ? e.includes(".") ? xu(l, e) : () => l[e] : e.bind(l, l);
  let i;
  ke(t) ? i = t : (i = t.handler, n = t);
  const r = no(this), a = to(o, i.bind(l), n);
  return r(), a;
}
function xu(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let o = 0; o < n.length && l; o++)
      l = l[n[o]];
    return l;
  };
}
function Ft(e, t, n = Fe) {
  const l = ot(), o = xt(t), i = dn(t), r = Su(e, o), a = Ws((u, c) => {
    let s, d = Fe, p;
    return Cu(() => {
      const f = e[o];
      yt(s, f) && (s = f, c());
    }), {
      get() {
        return u(), n.get ? n.get(s) : s;
      },
      set(f) {
        const v = n.set ? n.set(f) : f;
        if (!yt(v, s) && !(d !== Fe && yt(f, d)))
          return;
        const g = l.vnode.props;
        g && // check if parent has passed v-model
        (t in g || o in g || i in g) && (`onUpdate:${t}` in g || `onUpdate:${o}` in g || `onUpdate:${i}` in g) || (s = f, c()), l.emit(`update:${t}`, v), yt(f, v) && yt(f, d) && !yt(v, p) && c(), d = f, p = v;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? r || Fe : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Su = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${xt(t)}Modifiers`] || e[`${dn(t)}Modifiers`];
function mf(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || Fe;
  let o = n;
  const i = t.startsWith("update:"), r = i && Su(l, t.slice(7));
  r && (r.trim && (o = n.map((s) => Ye(s) ? s.trim() : s)), r.number && (o = n.map(Po)));
  let a, u = l[a = Rl(t)] || // also try camelCase event handler (#2249)
  l[a = Rl(xt(t))];
  !u && i && (u = l[a = Rl(dn(t))]), u && Gt(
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
    e.emitted[a] = !0, Gt(
      c,
      e,
      6,
      o
    );
  }
}
const gf = /* @__PURE__ */ new WeakMap();
function ku(e, t, n = !1) {
  const l = n ? gf : t.emitsCache, o = l.get(e);
  if (o !== void 0)
    return o;
  const i = e.emits;
  let r = {}, a = !1;
  if (!ke(e)) {
    const u = (c) => {
      const s = ku(c, t, !0);
      s && (a = !0, st(r, s));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !a ? (Le(e) && l.set(e, null), null) : (we(i) ? i.forEach((u) => r[u] = null) : st(r, i), Le(e) && l.set(e, r), r);
}
function ci(e, t) {
  return !e || !Jo(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Me(e, t[0].toLowerCase() + t.slice(1)) || Me(e, dn(t)) || Me(e, t));
}
function xa(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: o,
    propsOptions: [i],
    slots: r,
    attrs: a,
    emit: u,
    render: c,
    renderCache: s,
    props: d,
    data: p,
    setupState: f,
    ctx: v,
    inheritAttrs: g
  } = e, _ = qo(e);
  let w, y;
  try {
    if (n.shapeFlag & 4) {
      const x = o || l, P = x;
      w = Kt(
        c.call(
          P,
          x,
          s,
          d,
          f,
          p,
          v
        )
      ), y = a;
    } else {
      const x = t;
      w = Kt(
        x.length > 1 ? x(
          d,
          { attrs: a, slots: r, emit: u }
        ) : x(
          d,
          null
        )
      ), y = t.props ? a : yf(a);
    }
  } catch (x) {
    Vl.length = 0, li(x, e, 1), w = U(Yt);
  }
  let m = w;
  if (y && g !== !1) {
    const x = Object.keys(y), { shapeFlag: P } = m;
    x.length && P & 7 && (i && x.some(Cr) && (y = bf(
      y,
      i
    )), m = Bn(m, y, !1, !0));
  }
  return n.dirs && (m = Bn(m, null, !1, !0), m.dirs = m.dirs ? m.dirs.concat(n.dirs) : n.dirs), n.transition && Ir(m, n.transition), w = m, qo(_), w;
}
const yf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Jo(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, bf = (e, t) => {
  const n = {};
  for (const l in e)
    (!Cr(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function wf(e, t, n) {
  const { props: l, children: o, component: i } = e, { props: r, children: a, patchFlag: u } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return l ? Sa(l, r, c) : !!r;
    if (u & 8) {
      const s = t.dynamicProps;
      for (let d = 0; d < s.length; d++) {
        const p = s[d];
        if (r[p] !== l[p] && !ci(c, p))
          return !0;
      }
    }
  } else
    return (o || a) && (!a || !a.$stable) ? !0 : l === r ? !1 : l ? r ? Sa(l, r, c) : !0 : !!r;
  return !1;
}
function Sa(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < l.length; o++) {
    const i = l[o];
    if (t[i] !== e[i] && !ci(n, i))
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
const Ou = (e) => e.__isSuspense;
function Cf(e, t) {
  t && t.pendingBranch ? we(e) ? t.effects.push(...e) : t.effects.push(e) : qd(e);
}
const de = Symbol.for("v-fgt"), di = Symbol.for("v-txt"), Yt = Symbol.for("v-cmt"), _o = Symbol.for("v-stc"), Vl = [];
let _t = null;
function b(e = !1) {
  Vl.push(_t = e ? null : []);
}
function xf() {
  Vl.pop(), _t = Vl[Vl.length - 1] || null;
}
let sl = 1;
function Do(e, t = !1) {
  sl += e, e < 0 && _t && t && (_t.hasOnce = !0);
}
function Eu(e) {
  return e.dynamicChildren = sl > 0 ? _t || nl : null, xf(), sl > 0 && _t && _t.push(e), e;
}
function O(e, t, n, l, o, i) {
  return Eu(
    T(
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
function K(e, t, n, l, o) {
  return Eu(
    U(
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
const Au = ({ key: e }) => e ?? null, Co = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ye(e) || nt(e) || ke(e) ? { i: at, r: e, k: t, f: !!n } : e : null);
function T(e, t = null, n = null, l = 0, o = null, i = e === de ? 0 : 1, r = !1, a = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Au(t),
    ref: t && Co(t),
    scopeId: Qs,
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
  return a ? (Vr(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= Ye(n) ? 8 : 16), sl > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  _t && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && _t.push(u), u;
}
const U = Sf;
function Sf(e, t = null, n = null, l = 0, o = null, i = !1) {
  if ((!e || e === su) && (e = Yt), Kl(e)) {
    const a = Bn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Vr(a, n), sl > 0 && !i && _t && (a.shapeFlag & 6 ? _t[_t.indexOf(e)] = a : _t.push(a)), a.patchFlag = -2, a;
  }
  if (Tf(e) && (e = e.__vccOpts), t) {
    t = An(t);
    let { class: a, style: u } = t;
    a && !Ye(a) && (t.class = tt(a)), Le(u) && (Pr(u) && !we(u) && (u = st({}, u)), t.style = Wt(u));
  }
  const r = Ye(e) ? 1 : Ou(e) ? 128 : Fd(e) ? 64 : Le(e) ? 4 : ke(e) ? 2 : 0;
  return T(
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
  return e ? Pr(e) || hu(e) ? st({}, e) : e : null;
}
function Bn(e, t, n = !1, l = !1) {
  const { props: o, ref: i, patchFlag: r, children: a, transition: u } = e, c = t ? Oe(o || {}, t) : o, s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Au(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? we(i) ? i.concat(Co(t)) : [i, Co(t)] : Co(t)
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
    transition: u,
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
  return u && l && Ir(
    s,
    u.clone(s)
  ), s;
}
function _e(e = " ", t = 0) {
  return U(di, null, e, t);
}
function kf(e, t) {
  const n = U(_o, null, e);
  return n.staticCount = t, n;
}
function Z(e = "", t = !1) {
  return t ? (b(), K(Yt, null, e)) : U(Yt, null, e);
}
function Kt(e) {
  return e == null || typeof e == "boolean" ? U(Yt) : we(e) ? U(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Kl(e) ? mn(e) : U(di, null, String(e));
}
function mn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Bn(e);
}
function Vr(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (we(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), Vr(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !hu(t) ? t._ctx = at : o === 3 && at && (at.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ke(t) ? (t = { default: t, _ctx: at }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [_e(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Oe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const o in l)
      if (o === "class")
        t.class !== l.class && (t.class = tt([t.class, l.class]));
      else if (o === "style")
        t.style = Wt([t.style, l.style]);
      else if (Jo(o)) {
        const i = t[o], r = l[o];
        r && i !== r && !(we(i) && i.includes(r)) && (t[o] = i ? [].concat(i, r) : r);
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
const Of = fu();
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
    scope: new Es(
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
    propsOptions: gu(l, o),
    emitsOptions: ku(l, o),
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
let Vo, lr;
{
  const e = Zo(), t = (n, l) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(l), (i) => {
      o.length > 1 ? o.forEach((r) => r(i)) : o[0](i);
    };
  };
  Vo = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => pt = n
  ), lr = t(
    "__VUE_SSR_SETTERS__",
    (n) => zl = n
  );
}
const no = (e) => {
  const t = pt;
  return Vo(e), e.scope.on(), () => {
    e.scope.off(), Vo(t);
  };
}, ka = () => {
  pt && pt.scope.off(), Vo(null);
};
function Pu(e) {
  return e.vnode.shapeFlag & 4;
}
let zl = !1;
function Pf(e, t = !1, n = !1) {
  t && lr(t);
  const { props: l, children: o } = e.vnode, i = Pu(e);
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
    const o = e.setupContext = l.length > 1 ? Iu(e) : null, i = no(e), r = eo(
      l,
      e,
      0,
      [
        e.props,
        o
      ]
    ), a = ws(r);
    if (an(), i(), (a || e.sp) && !il(e) && ou(e), a) {
      if (r.then(ka, ka), t)
        return r.then((u) => {
          Oa(e, u);
        }).catch((u) => {
          li(u, e, 0);
        });
      e.asyncDep = r;
    } else
      Oa(e, r);
  } else
    $u(e);
}
function Oa(e, t, n) {
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Le(t) && (e.setupState = zs(t)), $u(e);
}
function $u(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || zt);
  {
    const o = no(e);
    rn();
    try {
      Jd(e);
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
function Iu(e) {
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
function fi(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(zs(Xi(e.exposed)), {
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
function Rf(e, t = !0) {
  return ke(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Tf(e) {
  return ke(e) && "__vccOpts" in e;
}
const E = (e, t) => Pd(e, t, zl);
function Ct(e, t, n) {
  try {
    Do(-1);
    const l = arguments.length;
    return l === 2 ? Le(t) && !we(t) ? Kl(t) ? U(e, null, [t]) : U(e, t) : U(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && Kl(n) && (n = [n]), U(e, t, n));
  } finally {
    Do(1);
  }
}
function Lr(e, t, n, l) {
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
const Ea = typeof window < "u" && window.trustedTypes;
if (Ea)
  try {
    or = /* @__PURE__ */ Ea.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ru = or ? (e) => or.createHTML(e) : (e) => e, Mf = "http://www.w3.org/2000/svg", Df = "http://www.w3.org/1998/Math/MathML", en = typeof document < "u" ? document : null, Aa = en && /* @__PURE__ */ en.createElement("template"), Vf = {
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
      Aa.innerHTML = Ru(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Aa.content;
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
const Lo = Symbol("_vod"), Tu = Symbol("_vsh"), It = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Lo] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : kl(e, t);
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
  e.style.display = t ? e[Lo] : "none", e[Tu] = !t;
}
const Nf = Symbol(""), jf = /(?:^|;)\s*display\s*:/;
function Uf(e, t, n) {
  const l = e.style, o = Ye(n);
  let i = !1;
  if (n && !o) {
    if (t)
      if (Ye(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && xo(l, a, "");
        }
      else
        for (const r in t)
          n[r] == null && xo(l, r, "");
    for (const r in n)
      r === "display" && (i = !0), xo(l, r, n[r]);
  } else if (o) {
    if (t !== n) {
      const r = l[Nf];
      r && (n += ";" + r), l.cssText = n, i = jf.test(n);
    }
  } else t && e.removeAttribute("style");
  Lo in e && (e[Lo] = i ? l.display : "", e[Tu] && (l.display = "none"));
}
const Pa = /\s*!important$/;
function xo(e, t, n) {
  if (we(n))
    n.forEach((l) => xo(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = Hf(e, t);
    Pa.test(n) ? e.setProperty(
      dn(l),
      n.replace(Pa, ""),
      "important"
    ) : e[l] = n;
  }
}
const $a = ["Webkit", "Moz", "ms"], $i = {};
function Hf(e, t) {
  const n = $i[t];
  if (n)
    return n;
  let l = xt(t);
  if (l !== "filter" && l in e)
    return $i[t] = l;
  l = Xo(l);
  for (let o = 0; o < $a.length; o++) {
    const i = $a[o] + l;
    if (i in e)
      return $i[t] = i;
  }
  return t;
}
const Ia = "http://www.w3.org/1999/xlink";
function Ra(e, t, n, l, o, i = Qc(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ia, t.slice(6, t.length)) : e.setAttributeNS(Ia, t, n) : n == null || i && !Ss(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Nt(n) ? String(n) : n
  );
}
function Ta(e, t, n, l, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Ru(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const a = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = Ss(n) : n == null && a === "string" ? (n = "", r = !0) : a === "number" && (n = 0, r = !0);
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
const qa = Symbol("_vei");
function zf(e, t, n, l, o = null) {
  const i = e[qa] || (e[qa] = {}), r = i[t];
  if (l && r)
    r.value = l;
  else {
    const [a, u] = Wf(t);
    if (l) {
      const c = i[t] = Yf(
        l,
        o
      );
      ln(e, a, c, u);
    } else r && (Kf(e, a, r, u), i[t] = void 0);
  }
}
const Fa = /(?:Once|Passive|Capture)$/;
function Wf(e) {
  let t;
  if (Fa.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Fa); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : dn(e.slice(2)), t];
}
let Ii = 0;
const Gf = /* @__PURE__ */ Promise.resolve(), Jf = () => Ii || (Gf.then(() => Ii = 0), Ii = Date.now());
function Yf(e, t) {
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
  return n.value = e, n.attached = Jf(), n;
}
function Xf(e, t) {
  if (we(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (o) => !o._stopped && l && l(o)
    );
  } else
    return t;
}
const Ma = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Zf = (e, t, n, l, o, i) => {
  const r = o === "svg";
  t === "class" ? Bf(e, l, r) : t === "style" ? Uf(e, n, l) : Jo(t) ? Cr(t) || zf(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Qf(e, t, l, r)) ? (Ta(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ra(e, t, l, r, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ye(l)) ? Ta(e, xt(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Ra(e, t, l, r));
};
function Qf(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ma(t) && ke(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Ma(t) && Ye(n) ? !1 : t in e;
}
const kn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return we(t) ? (n) => bo(t, n) : t;
};
function ep(e) {
  e.target.composing = !0;
}
function Da(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Tt = Symbol("_assign"), Wl = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, o) {
    e[Tt] = kn(o);
    const i = l || o.props && o.props.type === "number";
    ln(e, t ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), i && (a = Po(a)), e[Tt](a);
    }), n && ln(e, "change", () => {
      e.value = e.value.trim();
    }), t || (ln(e, "compositionstart", ep), ln(e, "compositionend", Da), ln(e, "change", Da));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: o, number: i } }, r) {
    if (e[Tt] = kn(r), e.composing) return;
    const a = (i || e.type === "number") && !/^0\d/.test(e.value) ? Po(e.value) : e.value, u = t ?? "";
    a !== u && (document.activeElement === e && e.type !== "range" && (l && t === n || o && e.value.trim() === u) || (e.value = u));
  }
}, tp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Tt] = kn(n), ln(e, "change", () => {
      const l = e._modelValue, o = ul(e), i = e.checked, r = e[Tt];
      if (we(l)) {
        const a = kr(l, o), u = a !== -1;
        if (i && !u)
          r(l.concat(o));
        else if (!i && u) {
          const c = [...l];
          c.splice(a, 1), r(c);
        }
      } else if (vl(l)) {
        const a = new Set(l);
        i ? a.add(o) : a.delete(o), r(a);
      } else
        r(qu(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Va,
  beforeUpdate(e, t, n) {
    e[Tt] = kn(n), Va(e, t, n);
  }
};
function Va(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let o;
  if (we(t))
    o = kr(t, l.props.value) > -1;
  else if (vl(t))
    o = t.has(l.props.value);
  else {
    if (t === n) return;
    o = Vn(t, qu(e, !0));
  }
  e.checked !== o && (e.checked = o);
}
const np = {
  created(e, { value: t }, n) {
    e.checked = Vn(t, n.props.value), e[Tt] = kn(n), ln(e, "change", () => {
      e[Tt](ul(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Tt] = kn(l), t !== n && (e.checked = Vn(t, l.props.value));
  }
}, Ll = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const o = vl(t);
    ln(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (r) => r.selected).map(
        (r) => n ? Po(ul(r)) : ul(r)
      );
      e[Tt](
        e.multiple ? o ? new Set(i) : i : i[0]
      ), e._assigning = !0, Ue(() => {
        e._assigning = !1;
      });
    }), e[Tt] = kn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    La(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Tt] = kn(n);
  },
  updated(e, { value: t }) {
    e._assigning || La(e, t);
  }
};
function La(e, t) {
  const n = e.multiple, l = we(t);
  if (!(n && !l && !vl(t))) {
    for (let o = 0, i = e.options.length; o < i; o++) {
      const r = e.options[o], a = ul(r);
      if (n)
        if (l) {
          const u = typeof a;
          u === "string" || u === "number" ? r.selected = t.some((c) => String(c) === String(a)) : r.selected = kr(t, a) > -1;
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
function qu(e, t) {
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
}, Je = (e, t) => {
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
let Ba;
function up() {
  return Ba || (Ba = uf(sp));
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
  return Ye(e) ? document.querySelector(e) : e;
}
const Ri = Object.freeze({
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
    const a = i < 128 && uo[i] ? uo[i] : i + 128, u = r < 128 && uo[r] ? uo[r] : r + 128;
    if (a !== u) return a < u ? -1 : 1;
    l === 0 && (l = i > r ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const vp = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      aa(this, t, /* @__PURE__ */ new Map());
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
      let u = `${r}{`;
      for (let c = 0; c < a.length; c++) {
        const s = a[c];
        u += `${s}:${this.serialize(l[s])}`, c < a.length - 1 && (u += ",");
      }
      return u + "}";
    }
    serializeBuiltInType(l, o) {
      const i = this["$" + l];
      if (i) return i.call(this, o);
      if (typeof o.entries == "function") return this.serializeObjectEntries(l, o.entries());
      throw new Error(`Cannot serialize ${l}`);
    }
    serializeObjectEntries(l, o) {
      const i = Array.from(o).sort((a, u) => this.compare(a[0], u[0]));
      let r = `${l}{`;
      for (let a = 0; a < i.length; a++) {
        const [u, c] = i[a];
        r += `${this.serialize(u, !0)}:${this.serialize(c)}`, a < i.length - 1 && (r += ",");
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
  const [i, r] = [l, o].sort((a, u) => a - u);
  return e.slice(i, r + 1);
}
function qi(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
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
  }, (o) => (ui(t, o), o)];
}
function bp(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${gp(t, n)}`);
  return yp(t, l);
}
function it(e, t) {
  return bp(mp, e, t);
}
function Br(e) {
  return typeof e == "string" && !e.includes("-");
}
function Pn(e, t, n) {
  return !n && t !== "template" && Br(t) ? e || void 0 : e;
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
function Fu(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && Br(e) && e !== "template" && !wp.includes(e) ? "true" : void 0;
}
function et() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Nr(e, t, n) {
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
function pi(e, t) {
  return hl() ? (Ql(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function So() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const r = () => t(i);
      return pi(r), { off: r };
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
  const l = As(!0);
  return ((...o) => (t || (n = l.run(() => e(...o)), t = !0), n));
}
const kt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Cp = (e) => typeof e < "u", xp = (e) => e != null, Sp = Object.prototype.toString, kp = (e) => Sp.call(e) === "[object Object]", Na = /* @__PURE__ */ Op();
function Op() {
  var e, t, n;
  return kt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function ko(e) {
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
  return ((...i) => (t += 1, l || (l = As(!0), n = l.run(() => e(...i))), pi(o), n));
}
function Mu(e, t = 1e4) {
  return Ws((n, l) => {
    let o = Xe(e), i;
    const r = () => setTimeout(() => {
      o = Xe(e), l();
    }, Xe(t));
    return pi(() => {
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
  return fe(e, t, {
    ...n,
    immediate: !0
  });
}
const vi = kt ? window : void 0;
function Kn(e) {
  var t;
  const n = Xe(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function Gl(...e) {
  const t = (l, o, i, r) => (l.addEventListener(o, i, r), () => l.removeEventListener(o, i, r)), n = E(() => {
    const l = ko(Xe(e[0])).filter((o) => o != null);
    return l.every((o) => typeof o != "string") ? l : void 0;
  });
  return $p(() => {
    var l, o;
    return [
      (l = (o = n.value) === null || o === void 0 ? void 0 : o.map((i) => Kn(i))) !== null && l !== void 0 ? l : [vi].filter((i) => i != null),
      ko(Xe(n.value ? e[1] : e[0])),
      ko(h(n.value ? e[2] : e[1])),
      Xe(n.value ? e[3] : e[2])
    ];
  }, ([l, o, i, r], a, u) => {
    if (!(l != null && l.length) || !(o != null && o.length) || !(i != null && i.length)) return;
    const c = kp(r) ? { ...r } : r, s = l.flatMap((d) => o.flatMap((p) => i.map((f) => t(d, p, f, c))));
    u(() => {
      s.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Du() {
  const e = Et(!1), t = ot();
  return t && Ze(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Ip(e) {
  const t = /* @__PURE__ */ Du();
  return E(() => (t.value, !!e()));
}
function Rp(e, t, n = {}) {
  const { window: l = vi, ...o } = n;
  let i;
  const r = /* @__PURE__ */ Ip(() => l && "MutationObserver" in l), a = () => {
    i && (i.disconnect(), i = void 0);
  }, u = fe(E(() => {
    const d = ko(Xe(e)).map(Kn).filter(xp);
    return new Set(d);
  }), (d) => {
    a(), r.value && d.size && (i = new MutationObserver(t), d.forEach((p) => i.observe(p, o)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => i == null ? void 0 : i.takeRecords(), s = () => {
    u(), a();
  };
  return pi(s), {
    isSupported: r,
    stop: s,
    takeRecords: c
  };
}
function Tp(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function qp(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: o = vi, eventName: i = "keydown", passive: r = !1, dedupe: a = !1 } = l, u = Tp(t);
  return Gl(o, i, (s) => {
    s.repeat && Xe(a) || u(s) && n(s);
  }, r);
}
function Fp(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function sn(e, t, n, l = {}) {
  var o, i;
  const { clone: r = !1, passive: a = !1, eventName: u, deep: c = !1, defaultValue: s, shouldEmit: d } = l, p = ot(), f = n || (p == null ? void 0 : p.emit) || (p == null || (o = p.$emit) === null || o === void 0 ? void 0 : o.bind(p)) || (p == null || (i = p.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(p == null ? void 0 : p.proxy));
  let v = u;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const g = (y) => r ? typeof r == "function" ? r(y) : Fp(y) : y, _ = () => Cp(e[t]) ? g(e[t]) : s, w = (y) => {
    d ? d(y) && f(v, y) : f(v, y);
  };
  if (a) {
    const y = R(_());
    let m = !1;
    return fe(() => e[t], (x) => {
      m || (m = !0, y.value = g(x), Ue(() => m = !1));
    }), fe(y, (x) => {
      !m && (x !== e[t] || c) && w(x);
    }, { deep: c }), y;
  } else return E({
    get() {
      return _();
    },
    set(y) {
      w(y);
    }
  });
}
function jr(e) {
  return e ? e.flatMap((t) => t.type === de ? jr(t.children) : [t]) : [];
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
const Lp = (e, ...t) => Vp(e, Mp[e], t[0]), [gl, Mw] = /* @__PURE__ */ it("ConfigProvider"), Bo = /* @__PURE__ */ new WeakMap();
function Vu(e, t) {
  let n = Bo.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Bo.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Lu(e, t) {
  const n = Bo.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Bo.delete(e), e.body.style.pointerEvents = n.original);
}
const ja = Symbol("useBodyScrollLock"), Bp = /* @__PURE__ */ Ap(() => {
  const e = R(/* @__PURE__ */ new Map()), t = R();
  let n, l, o = 0;
  const i = E(() => {
    for (const s of e.value.values()) if (s) return !0;
    return !1;
  }), r = gl({ scrollBody: R(!0) });
  let a = null;
  const u = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Lu(document, ja), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: s } = document.documentElement;
      s.removeProperty("overflow");
      for (const { property: d, value: p, priority: f } of l) s.setProperty(d, p, f);
      l = void 0;
    }
    Na && (a == null || a()), t.value = void 0;
  }, c = (s) => {
    if (document.body.style.overflow = "hidden", s && l === void 0) {
      const { style: d } = document.documentElement;
      l = Np(d), d.overflow = "hidden";
    }
  };
  return fe(i, (s, d) => {
    var g;
    if (!kt) return;
    if (o++, !s) {
      d && u();
      return;
    }
    const p = o;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, v = Ua(document.documentElement) || Ua(document.body);
    if (f > 0) {
      const { style: _ } = document.body;
      n ?? (n = {
        paddingRight: _.paddingRight,
        marginRight: _.marginRight
      });
      const w = (g = r.scrollBody) == null ? void 0 : g.value;
      if (w) {
        const y = typeof w == "object" ? w : {}, { padding: m = y.margin !== !0, margin: x = !1 } = y, P = getComputedStyle(document.body), V = (N, M) => N === !0 ? `${(Number.parseFloat(M) || 0) + f}px` : typeof N == "number" ? `${N}px` : String(N), B = m === !1 ? void 0 : V(m, P.paddingRight), L = x === !1 ? void 0 : V(x, P.marginRight);
        B !== void 0 && (_.paddingRight = B), L !== void 0 && (_.marginRight = L);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(v);
    }
    if (Na) {
      let _;
      const w = Gl(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (m) => {
        const x = m.touches[0];
        _ = m.type === "touchstart" && m.touches.length === 1 ? {
          identifier: x.identifier,
          x: x.clientX,
          y: x.clientY
        } : void 0;
      }, { passive: !0 }), y = Gl(document, "touchmove", (m) => {
        const x = m.touches[0];
        _ && m.touches.length === 1 && x.identifier === _.identifier && Math.hypot(x.clientX - _.x, x.clientY - _.y) <= 0.01 || (_ = void 0, Up(m));
      }, { passive: !1 });
      a = () => {
        w(), y();
      };
    }
    Ue(() => {
      !i.value || p !== o || (Vu(document, ja), c(v));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Ur(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Bp();
  n.value.set(t, e ?? !1);
  const l = E({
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
function Ua(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || jp.test(n ?? "") || !!l && l !== "visible";
}
function Bu(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Bu(n);
  }
}
function Up(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Bu(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Hp = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Kp = /android/i;
function zp() {
  return typeof navigator < "u" && Kp.test(navigator.userAgent);
}
function Nu(e) {
  const t = R(!1), n = R(!0), l = R(!1), o = E(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function r(u) {
    u.data && (Hp.test(u.data) ? (n.value = !0, l.value = !0) : zp() && !l.value && (n.value = !1));
  }
  function a(u) {
    Ue(() => {
      t.value = !1, e == null || e(u);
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
function Hr(e) {
  const t = gl({ dir: R("ltr") });
  return E(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function hi(e) {
  const t = ot(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((o) => {
    l[Rl(xt(o))] = (...i) => e(o, ...i);
  }), l;
}
const Ha = /^[\x20-\x7E]*$/, rr = new RegExp("\\p{M}", "gu"), Wp = /[\p{P}\s]/u, Gp = new RegExp("\\p{Decimal_Number}{2}", "u");
function Ka(e, t) {
  if (t != null && t.ignorePunctuation && Wp.test(e) || t != null && t.numeric && Gp.test(e)) return !0;
  if (Ha.test(e)) return !1;
  const n = e.normalize("NFD").replace(rr, "");
  return n.length !== e.length || !Ha.test(n);
}
function Jp(e) {
  const t = E(() => h(e)), n = E(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), l = E(() => {
    var a;
    const i = n.value.compare;
    if (((a = t.value) == null ? void 0 : a.usage) !== "sort") return i;
    const r = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (u, c) => {
      const s = i(u, c);
      return s === 0 ? 0 : r(u, c) || s;
    };
  });
  function o(i, r, a) {
    if (r.length === 0) return !0;
    i = i.normalize("NFC"), r = r.normalize("NFC");
    const u = n.value.compare;
    if (i[a](r)) return !0;
    if (!i.length) return !1;
    const c = Math.min(i.length, r.length), s = i.length - c, d = a === "endsWith" ? s : 0, p = a === "startsWith" ? 0 : s;
    for (let y = d; y <= p; y++) if (u(i.slice(y, y + c), r) === 0) return !0;
    const f = t.value;
    if (!Ka(i, f) && !Ka(r, f)) return !1;
    const v = [0];
    for (const y of i) v.push(v.at(-1) + y.length);
    const g = l.value, _ = a === "startsWith" ? 1 : v.length - 1, w = a !== "startsWith" && i.search(rr) < 0 && r.search(rr) < 0;
    for (let y = 0; y < _; y++) {
      const m = v[y], x = i.slice(m, v[y + 1]);
      if (w && y + 1 < _ && u(x, "") === 0) {
        if (a === "includes" && u(x, r) === 0) return !0;
        continue;
      }
      const P = g(i.slice(m), r);
      if (P === 0) return !0;
      if (a === "endsWith" || y + 2 === v.length) continue;
      const V = g(x, r);
      if (V === 0) return !0;
      if (V > 0 || P < 0) continue;
      let B = y + 2, L = v.length - 2;
      for (; B <= L; ) {
        const N = Math.floor((B + L) / 2), M = g(i.slice(m, v[N]), r);
        if (M === 0) return !0;
        M < 0 ? B = N + 1 : L = N - 1;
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
let Fi = 0;
function Yp(e = !0) {
  Jt((t) => {
    if (!kt || !Xe(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? No()), document.body.insertAdjacentElement("beforeend", n[1] ?? No()), Fi++, t(() => {
      Fi === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Fi--;
    });
  });
}
function No(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Kr(e) {
  return E(() => {
    var t;
    return Xe(e) ? !!((t = Kn(e)) != null && t.closest("form")) : !0;
  });
}
function ju(e, t) {
  if (!t.default) return null;
  const n = jr(t.default()), l = n.findIndex((u) => u.type !== Yt);
  if (l === -1) return n;
  const o = n[l], i = o.props ? Oe(e, o.props) : e;
  i !== e && delete i.ref;
  const r = Bn({
    ...o,
    props: {}
  }, i);
  r.props.disabled === !1 && Br(r.type) && (r.props.disabled = void 0);
  const a = Fu(r.type, r.props);
  return a && (r.props["aria-disabled"] = a), n.length === 1 ? r : (n[l] = r, n);
}
const za = /* @__PURE__ */ ge({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = ot();
    return () => ju(e, t);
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
const Pe = /* @__PURE__ */ ge({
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
      if (l.asChild || o === "template") return ju(t, n);
      if (typeof o == "string" && Xp.includes(o)) return Ct(o, t);
      const r = lv(o) ? "div" : o, a = Fu(r, t);
      return Ct(r, a ? {
        ...t,
        "aria-disabled": a
      } : t, { default: n.default });
    };
  }
});
function Uu(e) {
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
  const e = R(), t = E(() => Uu(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Re() {
  const e = ot(), t = R(), n = E(() => r());
  function l() {
    var v;
    i((v = t.value) == null ? void 0 : v.$), n.value !== r() && Cd(t);
  }
  Ln(l);
  let o;
  function i(v) {
    var g;
    for (; v; v = (g = v.subTree) == null ? void 0 : g.component)
      v.type === Pe && !v.props.asChild && v.props.as !== "template" || (o ?? (o = /* @__PURE__ */ new WeakSet()), o.has(v) || (o.add(v), Ln(l, v)));
  }
  function r() {
    return Uu(t.value);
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
    for (const _ in v) if (d[g++] !== _) return !1;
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
    if (i(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const _ = v.$.exposed;
      let w = u;
      for (const y in _) {
        d.push(y), w === u && (w = Object.defineProperties({}, Object.getOwnPropertyDescriptors(u)));
        const m = Object.getOwnPropertyDescriptor(u, y);
        Object.defineProperty(w, y, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var V, B;
            const x = t.value, P = x instanceof Element || (V = x == null ? void 0 : x.$) == null ? void 0 : V.exposed;
            return P && y in P ? P[y] : (B = m == null ? void 0 : m.get) == null ? void 0 : B.call(m);
          }
        });
      }
      e.exposed = w, c = v, s = _;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function Hu(e) {
  const t = ot(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((r, a) => {
    const u = (t == null ? void 0 : t.type.props[a]).default;
    return u !== void 0 && (r[a] = u), r;
  }, {}), l = [];
  let o;
  if (t) {
    const r = o = Et(0);
    ri(() => {
      let a = 0;
      for (const u in t.vnode.props) if (l[a++] !== u) {
        r.value++;
        return;
      }
      a !== l.length && r.value++;
    });
  }
  const i = Ed(e);
  return E(() => {
    o == null || o.value;
    const r = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(a).forEach((u) => {
      l.push(u), r[xt(u)] = a[u];
    }), Object.keys({
      ...n,
      ...r
    }).reduce((u, c) => (i.value[c] !== void 0 && (u[c] = i.value[c]), u), {});
  });
}
function ov(e, t) {
  const n = Hu(e), l = t ? hi(t) : {};
  return E(() => ({
    ...n.value,
    ...l
  }));
}
function Ku() {
  var t, n;
  const e = (n = (t = ot()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const Mi = Symbol.for("reka-ui:agent"), on = globalThis[Mi] || (globalThis[Mi] = {});
function yl(e, t, n, l, o) {
  var i;
  (i = on.root) == null || i.call(on, e, t, n, l, o);
}
function zu(e, t, n, l) {
  var o;
  (o = on.item) == null || o.call(on, e, t, n, l);
}
var iv = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Xn = /* @__PURE__ */ new WeakMap(), co = /* @__PURE__ */ new WeakMap(), fo = {}, Di = 0, Wu = function(e) {
  return e && (e.host || Wu(e.parentNode));
}, rv = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = Wu(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, av = function(e, t, n, l) {
  var o = rv(t, Array.isArray(e) ? e : [e]);
  fo[n] || (fo[n] = /* @__PURE__ */ new WeakMap());
  var i = fo[n], r = [], a = /* @__PURE__ */ new Set(), u = new Set(o), c = function(d) {
    !d || a.has(d) || (a.add(d), c(d.parentNode));
  };
  o.forEach(c);
  var s = function(d) {
    !d || u.has(d) || Array.prototype.forEach.call(d.children, function(p) {
      if (a.has(p))
        s(p);
      else
        try {
          var f = p.getAttribute(l), v = f !== null && f !== "false", g = (Xn.get(p) || 0) + 1, _ = (i.get(p) || 0) + 1;
          Xn.set(p, g), i.set(p, _), r.push(p), g === 1 && v && co.set(p, !0), _ === 1 && p.setAttribute(n, "true"), v || p.setAttribute(l, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", p, w);
        }
    });
  };
  return s(t), a.clear(), Di++, function() {
    r.forEach(function(d) {
      var p = Xn.get(d) - 1, f = i.get(d) - 1;
      Xn.set(d, p), i.set(d, f), p || (co.has(d) || d.removeAttribute(l), co.delete(d)), f || d.removeAttribute(n);
    }), Di--, Di || (Xn = /* @__PURE__ */ new WeakMap(), Xn = /* @__PURE__ */ new WeakMap(), co = /* @__PURE__ */ new WeakMap(), fo = {});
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
  fe(() => Kn(e), async (l, o, i) => {
    var u;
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
    a || ((u = on.hiding) == null || u.call(on), t = sv(l));
  }, { flush: "sync" }), qt(n);
}
function un(e, t = "reka") {
  const n = gl({ useId: void 0 }), l = n.useId ? n.useId() : oi();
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
    const a = i != null && i.get ? () => i.get.call(e) : () => r, { types: u, id: c } = o;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const s = ot(), d = a();
        return s && u.has(s.type) ? d : c.value || d;
      },
      set: i != null && i.set ? (s) => {
        i.set.call(e, s);
      } : (s) => {
        r = s;
      }
    });
  }
  return o;
}
function Wa(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Gu(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Ga(e) {
  return e.provides;
}
function fv(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = Ga(n);
    if (!(n.parent && l === Ga(n.parent)) && Object.getOwnPropertySymbols(l).some((o) => l[o] === t))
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
function Ju(e) {
  var l, o;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((o = e.subTree.props) == null ? void 0 : o.id) ? n : void 0;
}
function Ja(e, t, n, l, o, i) {
  var d;
  const r = !((d = sr.get(t)) != null && d[n]), a = dv(t, n, l);
  a.types.add(e.type);
  const u = () => {
    const p = o && Ju(e) || Gu(e);
    p ? a.claims.set(e, p) : a.claims.delete(e), Wa(a);
  };
  u(), r && l && pv(e, t);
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
    i ? Ze(p, e) : p(), Ln(p, e);
  } else ri(u, e);
  qt(() => {
    c == null || c.disconnect(), a.claims.delete(e), Wa(a);
  }, e);
}
function Yu(e, t, n = !0) {
  const l = ot();
  if (!l) return;
  const o = !!l.props.asChild;
  Gu(l) ? Ja(l, e, t, n, o, !0) : o && Ze(() => {
    Ju(l) && Ja(l, e, t, n, !0, !1);
  });
}
function vv(e) {
  const t = R(), n = E(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), l = E(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let o;
  return Ze(() => {
    const i = Kn(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, o = new ResizeObserver((r) => {
      if (!Array.isArray(r) || !r.length) return;
      const a = r[0];
      let u, c;
      if ("borderBoxSize" in a) {
        const s = a.borderBoxSize, d = Array.isArray(s) ? s[0] : s;
        u = d.inlineSize, c = d.blockSize;
      } else
        u = i.offsetWidth, c = i.offsetHeight;
      t.value = {
        width: u,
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
  const n = R(e);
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
function Xu(e) {
  let t = Ya.get(e);
  return t || (t = R(0), Ya.set(e, t)), t;
}
function Zu(e, t) {
  for (const n of t) {
    const l = R(e[n]);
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
  const l = si();
  let o = l.id;
  typeof o == "string" && o ? e.triggerId = o : e.triggerId, ri(() => {
    l.id !== o && (o = l.id, typeof o == "string" && o && (e.triggerId = o));
  });
  const i = () => {
    var a;
    const r = (a = t.value) == null ? void 0 : a.id;
    r && r !== e.triggerId && (e.triggerId = r);
  };
  Ze(i), Ln(i);
}
function Qu(e, t) {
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
  fe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function ec(e, t) {
  const n = Xu(e), l = ot();
  let o = !1;
  const i = (p) => {
    p !== o && (o = p, n.value += p ? 1 : -1);
  };
  let r = !1;
  const a = () => {
    const p = t.value;
    return !!p && (r ? p.isConnected : !!p.parentNode);
  };
  let u, c;
  const s = () => {
    var f;
    if (u ?? (u = new MutationObserver(() => {
      var v;
      a() ? !r && t.value.parentNode !== c && s() : (i(!1), r ? u.disconnect() : (v = l.proxy) == null || v.$forceUpdate());
    })), u.disconnect(), r) {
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
    i(a()), s();
  };
  au(() => {
    for (let p = l.parent; p && !r; p = p.parent) r = !!p.isDeactivated;
    i(!r);
  }), Ze(d), fe(t, d, { flush: "post" }), Rr(() => {
    r = !1, d();
  }), Tr(() => {
    r = !0, d();
  }), qt(() => {
    u == null || u.disconnect(), i(!1);
  });
}
function tc(e, t = e) {
  const n = Xu(t);
  return E(() => n.value > 0 && e.contentId || void 0);
}
function yv(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function bv(e) {
  const t = Mu("", 1e3), n = (i, r, a) => (t.value = t.value + i, _v(r, t.value, a, yv));
  return {
    search: t,
    handleTypeaheadSearch: (i, r) => {
      const a = n(i, r, r.find((u) => u.ref === et()));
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
  const i = t.length > 1 && Array.from(t).every((s) => s === t[0]) ? t[0] : t, r = n ? e.indexOf(n) : -1;
  let a = wv(e, Math.max(r, 0));
  i.length === 1 && (a = a.filter((s) => s !== n));
  const c = a.find((s) => l(s).toLowerCase().startsWith(i.toLowerCase()));
  return c !== n ? c : void 0;
}
function Cv(e, t) {
  var y;
  const n = R(), l = R("none"), o = R(e), i = e.value ? "mounted" : "unmounted";
  let r;
  const a = ((y = t.value) == null ? void 0 : y.ownerDocument.defaultView) ?? vi, { state: u, dispatch: c } = hv(i, {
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
    var x;
    if (kt) {
      const P = new CustomEvent(m, {
        bubbles: !1,
        cancelable: !1
      });
      (x = t.value) == null || x.dispatchEvent(P);
    }
  };
  let d = !1;
  const p = () => {
    s("enter"), Ol(t.value) === "none" && s("after-enter");
  };
  fe(e, async (m, x) => {
    var V;
    const P = x !== m;
    if (await Ue(), P) {
      d = !1;
      const B = l.value, L = Ol(t.value);
      m ? (c("MOUNT"), t.value ? p() : d = !0) : L === "none" || L === "undefined" || ((V = n.value) == null ? void 0 : V.display) === "none" ? (c("UNMOUNT"), s("leave"), s("after-leave")) : x && B !== L ? (c("ANIMATION_OUT"), s("leave")) : (c("UNMOUNT"), s("after-leave"));
    }
  }, { immediate: !0 });
  const f = (m) => {
    if (m.target !== t.value) return;
    const x = Ol(t.value), P = x.includes(CSS.escape(m.animationName)), V = u.value === "mounted" ? "enter" : "leave";
    if (P && (s(`after-${V}`), c("ANIMATION_END"), !o.value)) {
      const B = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", r = a == null ? void 0 : a.setTimeout(() => {
        var L;
        ((L = t.value) == null ? void 0 : L.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = B);
      });
    }
    x === "none" && c("ANIMATION_END");
  }, v = (m) => {
    m.target === t.value && (l.value = Ol(t.value));
  }, g = fe(t, (m, x, P) => {
    m ? (n.value = getComputedStyle(m), m.addEventListener("animationstart", v), m.addEventListener("animationcancel", f), m.addEventListener("animationend", f), P(() => {
      n.value = void 0, r !== void 0 && (a == null || a.clearTimeout(r)), m.removeEventListener("animationstart", v), m.removeEventListener("animationcancel", f), m.removeEventListener("animationend", f);
    }), d && (d = !1, p())) : c("ANIMATION_END");
  }, { immediate: !0 }), _ = fe(u, (m) => {
    l.value = m === "mounted" ? Ol(t.value) : "none";
  });
  return At(() => {
    g(), _(), r !== void 0 && (a == null || a.clearTimeout(r));
  }), { isPresent: E(() => ["mounted", "unmountSuspended"].includes(u.value)) };
}
function Ol(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var lo = /* @__PURE__ */ ge({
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
    const { present: l, forceMount: o } = En(e), i = R(), { isPresent: r } = Cv(l, i);
    n({ present: r });
    let a = t.default({ present: r.value });
    a = jr(a || []);
    const u = ot();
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
    return () => o.value || l.value || r.value ? Ct(t.default({ present: r.value })[0], { ref: (s) => {
      const d = Kn(s);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? i.value = d.firstElementChild : i.value = d), d) : (i.value = void 0, d);
    } }) : null;
  }
});
function nc(e) {
  const t = Object.keys(e), n = hl(), l = Et(0);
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
      let u = !1, c;
      Object.defineProperty(r, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return u || (u = !0, c = e[a](), o || i()), c;
        }
      });
    }
    return r;
  };
}
const [pn, xv] = /* @__PURE__ */ it("DialogRoot");
var Sv = /* @__PURE__ */ ge({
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
    }), i = R(), r = R(), a = R(!1), { modal: u, unmountOnHide: c } = En(n), s = pn(null), d = R(0);
    let p;
    if (s) {
      const v = Symbol("nestedDialog");
      fe([o, d], ([g, _]) => s.onNestedOpenChange(v, _ + (g ? 1 : 0)), { immediate: !0 }), qt(() => s.onNestedOpenChange(v, 0));
    }
    const f = xv(Zu({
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
      triggerElement: i,
      contentElement: r,
      overlayPresent: a,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (v, g) => {
        p ?? (p = /* @__PURE__ */ new Map()), g > 0 ? p.set(v, g) : p.delete(v);
        let _ = 0;
        for (const w of p.values()) _ += w;
        d.value = _;
      }
    }, ["contentId"]));
    return yl("dialog", f, n), (v, g) => ae(v.$slots, "default", {
      open: h(o),
      close: () => o.value = !1
    });
  }
}), kv = Sv, Ov = /* @__PURE__ */ ge({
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
    const n = pn();
    return (l, o) => (b(), K(h(Pe), Oe(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: o[0] || (o[0] = (i) => h(n).onOpenChange(!1))
    }), {
      default: A(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Ev = Ov;
const Av = "kept", Zn = (e) => e.arg === Av, lc = (e) => ({
  ...e,
  transition: null
}), Xa = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : lc(e);
}, oc = {
  name: "show",
  beforeMount(e, t, n, l) {
    Zn(t) && It.beforeMount(e, t, Xa(n), l);
  },
  mounted(e, t, n, l) {
    Zn(t) && It.mounted(e, t, Xa(n), l);
  },
  updated(e, t, n, l) {
    var i;
    const o = ((i = l.dirs) == null ? void 0 : i.some((r) => r.dir === oc && Zn(r))) ?? !1;
    Zn(t) ? o ? It.updated(e, t, n, l) : It.beforeMount(e, t, lc(n), null) : o && It.updated(e, {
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
}, Vi = "focusScope.autoFocusOnMount", Li = "focusScope.autoFocusOnUnmount", Za = {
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
function Oo(e, t) {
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
function Qa(e, t = cr(e)) {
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
  const n = e.filter((o) => dl(o) && o.checked && o.name !== "" && !zr(o, { upTo: t }));
  if (!n.length) return e;
  const l = et();
  return e.filter((o) => !dl(o) || o === l || n.includes(o) || !n.some((i) => dr(i, o)));
}
function Rv(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((o) => dr(o, t)));
  const l = dl(t) ? [t] : [];
  return e.filter((o, i) => !dl(o) || o.name === "" ? i > n : zr(o, {}) || !o.checked && l.some((r) => dr(r, o)) ? !1 : (l.push(o), i > n));
}
function fr(e, t) {
  for (const n of e) if (!zr(n, { upTo: t })) return n;
}
function zr(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Tv(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function gt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = et();
    e.focus({ preventScroll: !0 }), e !== n && Tv(e) && t && e.select();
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
function ic(e, t) {
  if (!Mv(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Dt.layersRoot].some((r) => r.contains(t) && !r.contains(e)))
    return !1;
  const o = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || o.indexOf(l) < o.indexOf(n)));
}
function Dv(e, t, n = !0, l = () => !0) {
  const o = R(!1), i = R(() => {
  }), r = /* @__PURE__ */ new WeakMap();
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
  return Jt((p) => {
    var y;
    if (!kt || !Xe(n)) return;
    const f = ((y = t == null ? void 0 : t.value) == null ? void 0 : y.ownerDocument) ?? globalThis.document, v = () => s(), g = (m) => {
      a && s(), r.set(m, l());
    }, _ = async (m) => {
      const x = m.target;
      if (!(!(t != null && t.value) || !x)) {
        if (!(r.get(m) ?? l())) {
          f.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (ic(t.value, x)) {
          f.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (m.target && !o.value) {
          let B = function() {
            Nr(qv, e, V);
          };
          var P = B;
          const V = { originalEvent: m };
          if (m.pointerType === "touch") {
            f.removeEventListener("click", i.value), i.value = () => {
              B(), s();
            }, f.addEventListener("click", i.value, { once: !0 }), a = !0, c();
            let L;
            const N = () => {
              window.clearTimeout(L), L = window.setTimeout(s);
            };
            f.addEventListener("click", N, !0), c = () => {
              window.clearTimeout(L), f.removeEventListener("click", N, !0), c = () => {
              };
            };
          } else B();
        } else f.removeEventListener("click", i.value);
        o.value = !1;
      }
    }, w = window.setTimeout(() => {
      f.addEventListener("pointerdown", g, !0), f.addEventListener("pointerdown", _), f.addEventListener("pointercancel", v, !0);
    }, 0);
    p(() => {
      window.clearTimeout(w), f.removeEventListener("pointerdown", g, !0), f.removeEventListener("pointerdown", _), f.removeEventListener("pointercancel", v, !0), f.removeEventListener("click", i.value), a = !1, u = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      Xe(n) && (o.value = !0);
    },
    runAfterTouchPress: d
  };
}
function Vv(e, t, n = !0) {
  const l = R(!1);
  return Jt((o) => {
    var a;
    if (!kt || !Xe(n)) return;
    const i = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, r = async (u) => {
      if (!(t != null && t.value)) return;
      await Ue(), await Ue();
      const c = u.target;
      !t.value || !c || ic(t.value, c) || u.target && !l.value && Nr(Fv, e, { originalEvent: u });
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
var Lv = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = E(() => n.present && !n.exiting), { forwardRef: i, currentElement: r } = Re(), a = E(() => {
      var f;
      return ((f = r.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), u = E(() => [...Dt.layersRoot].filter((f) => f.ownerDocument === a.value)), c = E(() => [...Dt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === a.value)), s = E(() => {
      let f = -1;
      return u.value.forEach((v, g) => {
        c.value.includes(v) && (f = g);
      }), !!r.value && u.value.indexOf(r.value) >= f;
    }), d = Dv(async (f) => {
      const v = [...Dt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || v || (l("pointerDownOutside", f), l("interactOutside", f), await Ue(), f.defaultPrevented || l("dismiss"));
    }, r, () => o.value, () => s.value), p = Vv((f) => d.runAfterTouchPress(() => {
      const v = [...Dt.branches].some((g) => g == null ? void 0 : g.contains(f.target));
      !o.value || v || (l("focusOutside", f), l("interactOutside", f), f.defaultPrevented || l("dismiss"));
    }), r);
    return Gl(r, "focus", p.onFocusCapture, { capture: !0 }), Gl(r, "blur", p.onBlurCapture, { capture: !0 }), qp("Escape", (f) => {
      !o.value || !r.value || u.value.at(-1) !== r.value || (l("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), l("dismiss")));
    }, { target: () => {
      var f;
      return ((f = a.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), fe([
      r,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, v, g], _, w) => {
      if (!(!f || !g) && v) {
        const y = f.ownerDocument;
        Vu(y, f), Dt.layersWithOutsidePointerEventsDisabled.add(f), w(() => {
          Dt.layersWithOutsidePointerEventsDisabled.delete(f), Lu(y, f);
        });
      }
    }, { immediate: !0 }), fe([r, o], ([f, v], g, _) => {
      !f || !v || (Dt.layersRoot.add(f), _(() => {
        Dt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Jt((f) => {
      f(() => {
        r.value && (Dt.layersRoot.delete(r.value), Dt.layersWithOutsidePointerEventsDisabled.delete(r.value));
      });
    }), (f, v) => (b(), K(h(Pe), {
      ref: h(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Wt({ pointerEvents: c.value.length ? s.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: h(d).onPointerDownCapture
    }, {
      default: A(() => [ae(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), rc = Lv;
const Bv = /* @__PURE__ */ _p(() => R([]));
function Nv() {
  const e = Bv();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = es(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = es(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function es(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const ts = Symbol("FocusScopeNode");
var jv = /* @__PURE__ */ ge({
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
    const n = e, l = t, { currentRef: o, currentElement: i } = Re(), r = R(null), a = Nv(), u = { parent: bn(ts, void 0) };
    ui(ts, u), fe(i, (v) => {
      v && ur.set(v, u);
    }, { immediate: !0 });
    let c;
    const s = /* @__PURE__ */ ml({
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
      if (!n.trapped || s.paused || !v || g === null) return;
      const _ = et();
      if (_ && Oo(v, _)) {
        r.value = _;
        return;
      }
      v.contains(g) || gt(v);
    }
    Jt((v) => {
      var j, he;
      if (!kt) return;
      const g = i.value;
      if (!n.trapped) return;
      const _ = (g == null ? void 0 : g.ownerDocument) ?? document, w = g ? g.getRootNode() : _;
      let y = [], m;
      function x() {
        y.forEach((ie) => ie.remove()), y = [];
      }
      function P() {
        const ie = et();
        s.paused || !g || y.length || (ie == null ? void 0 : ie.tagName) !== "IFRAME" || !Oo(g, ie) || (r.value ?? (r.value = ie), y = [No("data-reka-focus-scope-guard"), No("data-reka-focus-scope-guard")], g.before(y[0]), g.after(y[1]));
      }
      c = () => s.paused ? x() : P();
      function V() {
        clearTimeout(m), m = setTimeout(P, 0);
      }
      function B(ie) {
        const xe = ie.target, ce = y.indexOf(xe);
        if (x(), !(s.paused || !g))
          if (ce !== -1 && n.loop) {
            const [z, $] = Qa(g);
            r.value = (ce === 0 ? $ : z) ?? r.value, gt(r.value, { select: !0 });
          } else g.contains(xe) ? r.value = xe : gt(r.value, { select: !0 });
      }
      function L(ie) {
        if (s.paused || !g) return;
        const xe = ie.relatedTarget;
        xe !== null && (g.contains(xe) || gt(r.value, { select: !0 }));
      }
      function N(ie) {
        ie.some((xe) => xe.removedNodes.length > 0) && d();
      }
      function M(ie) {
        if (s.paused || !g) return;
        const xe = ie.composedPath()[0];
        Oo(g, xe) || gt(r.value, { select: !0 });
      }
      w.addEventListener("focusin", B), w.addEventListener("focusout", L), w !== _ && _.addEventListener("focusin", M), (j = _.defaultView) == null || j.addEventListener("blur", V), ((he = et()) == null ? void 0 : he.tagName) === "IFRAME" && V();
      const J = new MutationObserver(N);
      g && J.observe(g, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var ie;
        w.removeEventListener("focusin", B), w.removeEventListener("focusout", L), w !== _ && _.removeEventListener("focusin", M), (ie = _.defaultView) == null || ie.removeEventListener("blur", V), clearTimeout(m), c = void 0, x(), J.disconnect();
      });
    });
    function p(v, g) {
      const _ = new CustomEvent(Vi, Za), w = (y) => l("mountAutoFocus", y);
      v.addEventListener(Vi, w), v.dispatchEvent(_), v.removeEventListener(Vi, w), _.defaultPrevented || (Pv(cr(v), { select: !0 }), et() === g && gt(v));
    }
    Jt(async (v) => {
      const g = i.value;
      let _ = !1;
      if (v(() => {
        _ = !0;
      }), await Ue(), !g || _) return;
      n.present !== !1 && a.add(s);
      const w = et();
      !g.contains(w) && n.present !== !1 && p(g, w), v(() => {
        const m = new CustomEvent(Li, Za), x = (P) => {
          l("unmountAutoFocus", P);
        };
        g.addEventListener(Li, x), u.focusLeftAtUnmount = cl(g), g.dispatchEvent(m), g.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !m.defaultPrevented && !cl(g) && gt(w ?? document.body, { select: !0 }), g.removeEventListener(Li, x), a.remove(s), g.removeAttribute("data-focus-scope-unmounting"), u.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (v, g) => {
      if (!kt) return;
      if (v === !1 && g === !0) {
        a.remove(s);
        return;
      }
      if (v !== !0 || g !== !1) return;
      a.add(s), await Ue();
      const _ = i.value;
      if (!_) return;
      const w = et();
      _.contains(w) || p(_, w);
    });
    function f(v) {
      if (!n.loop && !n.trapped || s.paused || v.defaultPrevented) return;
      const g = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, _ = et();
      if (g && _) {
        const w = v.currentTarget, y = cr(w), [m, x] = Qa(w, y);
        if (!(m && x))
          _ === w && v.preventDefault();
        else {
          const V = v.shiftKey ? [...y].reverse() : y;
          fr(Rv(V, _), w) || (v.preventDefault(), n.loop && gt(v.shiftKey ? x : m, { select: !0 }));
        }
      }
    }
    return (v, g) => (b(), K(h(Pe), {
      ref_key: "currentRef",
      ref: o,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: A(() => [ae(v.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), ac = jv;
function Uv(e) {
  return e ? "open" : "closed";
}
const sc = /* @__PURE__ */ new WeakMap(), Hv = /* @__PURE__ */ new WeakSet();
function Kv(e, t) {
  if (Hv.delete(e)) return;
  const n = et();
  n && t && Oo(t, n) || sc.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function uc(e) {
  return sc.get(e) ?? void 0;
}
function jo(e) {
  return [uc(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var zv = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = pn(), { forwardRef: i, currentElement: r } = Re();
    return Qu(o, r), ec(o, r), o.titleId || (o.titleId = un(void 0, "reka-dialog-title")), o.descriptionId || (o.descriptionId = un(void 0, "reka-dialog-description")), Ze(() => {
      o.contentElement = r;
    }), fe(o.open, (a) => {
      a && kt && Kv(o, r.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), At(() => {
      o.contentElement === r && (o.contentElement = Et());
    }), (a, u) => (b(), K(h(ac), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: u[5] || (u[5] = (c) => l("openAutoFocus", c)),
      onUnmountAutoFocus: u[6] || (u[6] = (c) => l("closeAutoFocus", c))
    }, {
      default: A(() => [U(h(rc), Oe({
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
        onDismiss: u[0] || (u[0] = (c) => h(o).onOpenChange(!1)),
        onEscapeKeyDown: u[1] || (u[1] = (c) => l("escapeKeyDown", c)),
        onFocusOutside: u[2] || (u[2] = (c) => l("focusOutside", c)),
        onInteractOutside: u[3] || (u[3] = (c) => l("interactOutside", c)),
        onPointerDownOutside: u[4] || (u[4] = (c) => l("pointerDownOutside", c))
      }), {
        default: A(() => [ae(a.$slots, "default")]),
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
}), cc = zv, Wv = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = pn(), i = Ur(!1);
    fe([
      () => n.present,
      o.overlayPresent,
      o.open
    ], ([d, p, f]) => {
      d ? p ? i.value = !0 : f && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const r = hi(l), { forwardRef: a, currentElement: u } = Re(), c = E(() => o.open.value && n.present ? u.value : void 0);
    uv(c);
    const s = E(() => {
      const { present: d, ...p } = n;
      return p;
    });
    return fe(() => n.present, (d, p) => {
      !d && p && !cl(o.contentElement.value ?? null) && gt(jo(o));
    }), (d, p) => (b(), K(cc, Oe({
      ...s.value,
      ...h(r)
    }, {
      ref: h(a),
      present: e.present,
      "trap-focus": h(o).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: p[0] || (p[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), h(cl)(f.target) || h(gt)(h(jo)(h(o))));
      }),
      onPointerDownOutside: p[1] || (p[1] = (f) => {
        const v = f.detail.originalEvent, g = v.button === 0 && v.ctrlKey === !0;
        (v.button === 2 || g) && f.preventDefault();
      }),
      onFocusOutside: p[2] || (p[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: A(() => [ae(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), Gv = Wv, Jv = /* @__PURE__ */ ge({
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
    const n = e, o = hi(t);
    Re();
    const i = pn(), r = R(!1), a = R(!1), u = E(() => {
      const { present: c, ...s } = n;
      return s;
    });
    return fe(() => n.present, (c, s) => {
      !c && s && (!r.value && !cl(i.contentElement.value ?? null) && gt(jo(i)), r.value = !1, a.value = !1);
    }), (c, s) => (b(), K(cc, Oe({
      ...u.value,
      ...h(o)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: s[0] || (s[0] = (d) => {
        d.defaultPrevented || (!r.value && !h(cl)(d.target) && h(gt)(h(jo)(h(i))), d.preventDefault()), r.value = !1, a.value = !1;
      }),
      onInteractOutside: s[1] || (s[1] = (d) => {
        d.defaultPrevented || (r.value = !0, d.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const p = d.target;
        [h(i).triggerElement.value, h(uc)(h(i))].some((v) => v == null ? void 0 : v.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && a.value && d.preventDefault();
      })
    }), {
      default: A(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Yv = Jv, Xv = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = pn(), i = hi(l), { forwardRef: r } = Re(), a = E(() => n.forceMount || !o.unmountOnHide.value), u = E(() => !n.forceMount && !o.unmountOnHide.value), c = E(() => u.value ? "kept" : null), s = E(() => o.modal.value ? Gv : Yv);
    return (d, p) => (b(), K(h(lo), {
      present: h(o).open.value,
      "force-mount": a.value
    }, {
      default: A(({ present: f }) => [wt((b(), K(ai(s.value), Oe({
        ref: h(r),
        present: a.value ? f : !0
      }, {
        ...n,
        ...h(i),
        ...d.$attrs
      }), {
        default: A(() => [ae(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        h(oc),
        u.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Zv = Xv, Qv = /* @__PURE__ */ ge({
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
    const t = e, n = pn(), l = Ur(t.present);
    return fe(() => t.present, (o) => l.value = o), fe(() => t.present || n.open.value, (o) => n.overlayPresent.value = o, { immediate: !0 }), qt(() => n.overlayPresent.value = !1), Re(), (o, i) => (b(), K(h(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": h(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = Je(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: A(() => [ae(o.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), eh = Qv, th = /* @__PURE__ */ ge({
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
    const t = e, n = pn(), { forwardRef: l } = Re(), o = E(() => t.forceMount || !n.unmountOnHide.value);
    return (i, r) => {
      var a;
      return (a = h(n)) != null && a.modal.value ? (b(), K(h(lo), {
        key: 0,
        present: h(n).open.value,
        "force-mount": o.value
      }, {
        default: A(({ present: u }) => [wt(U(eh, Oe(i.$attrs, {
          ref: h(l),
          as: e.as,
          "as-child": e.asChild,
          present: o.value ? u : !0
        }), {
          default: A(() => [ae(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[It, e.forceMount || h(n).unmountOnHide.value || u]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : Z("v-if", !0);
    };
  }
}), nh = th, lh = /* @__PURE__ */ ge({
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
    const t = e, n = gl({}), l = E(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), o = /* @__PURE__ */ Du();
    return yl("portal", t, t), (i, r) => h(o) || e.forceMount ? (b(), K(nu, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Z("v-if", !0);
  }
}), dc = lh, oh = /* @__PURE__ */ ge({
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
    return (n, l) => (b(), K(h(dc), Hn(An(t)), {
      default: A(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ih = oh, rh = /* @__PURE__ */ ge({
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
    return Yu(n, "titleId"), Re(), (l, o) => (b(), K(h(Pe), Oe(t, { id: h(n).titleId }), {
      default: A(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), ns = rh;
const mi = "data-reka-collection-item", fc = `[${mi}]`, pr = "data-disabled";
function ah(e) {
  return e.getAttribute(pr) !== "";
}
function sh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(mi) || n.querySelector(fc))) return !0;
  }
  return !1;
}
function uh(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let ls, po = !1;
function ch(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== ls && (ls = t, po = !1, t))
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
  let n = null, l = [], o = null, i = !1, r = null, a, u = null;
  function c() {
    n = null, o = null, l = [];
  }
  function s() {
    if (c(), u) {
      try {
        r.disconnect();
      } catch {
      }
      u = null;
    }
  }
  function d(g) {
    for (let _ = 0; _ < g.length; _++) {
      const w = g[_];
      if (w.type === "attributes") {
        if (w.attributeName === pr) {
          o = null;
          continue;
        }
      } else if (!sh(w.addedNodes) && !uh(w.removedNodes)) continue;
      c();
      return;
    }
  }
  function p(g) {
    const _ = Ie(e.value), w = g.querySelectorAll(fc), y = [];
    for (let m = 0; m < w.length; m++) _.has(w[m]) && y.push(w[m]);
    if (i = y.length === _.size, i) l = y;
    else {
      const m = new Set(y);
      l = [];
      for (const x of _.keys()) m.has(x) || l.push(x);
      for (let x = 0; x < y.length; x++) l.push(y[x]);
    }
    n = l.map((m) => /* @__PURE__ */ ml(_.get(m))), o = null;
  }
  function f() {
    const g = [];
    for (let _ = 0; _ < l.length; _++) ah(l[_]) && g.push(n[_]);
    return g;
  }
  function v(g = !1) {
    const _ = t.value;
    if (!_)
      return u && s(), [];
    const w = e.value.size, y = ch(_);
    if (!y) {
      u && s(), p(_);
      const m = g ? n : f();
      return c(), m;
    }
    if (u !== _ || a !== y)
      s(), a !== y && (r = new y(d), a = y), r.observe(_, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [mi, pr]
      }), u = _;
    else {
      const m = r.takeRecords();
      m.length && d(m);
    }
    return (!n || n.length !== w) && p(_), g ? n.slice() : i ? (o ?? (o = f())).slice() : f();
  }
  return {
    getItems: v,
    invalidate: c,
    reset: s
  };
}
function pc() {
  const e = R(/* @__PURE__ */ new Map()), t = R(), n = dh(e, t), l = (c, s = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (s || d.ref.dataset.disabled !== "") ? d : void 0;
  }, o = /* @__PURE__ */ ge({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: s, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = On();
      return fe(f, () => {
        t.value = f.value, n.reset();
      }), qt(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => Ct(za, {
        ref: p,
        ...d
      }, s);
    }
  });
  function i(c, s) {
    let d;
    function p() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function f() {
      const v = c.value ?? void 0;
      v !== d && (p(), v && (d = Xi(v), e.value.set(d, {
        ref: v,
        get value() {
          return s();
        }
      }), n.invalidate()));
    }
    Ze(f), Ln(f), qt(p);
  }
  const r = /* @__PURE__ */ ge({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: s, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = On();
      return Jt((v) => {
        if (f.value) {
          const g = Xi(f.value);
          e.value.set(g, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), v(() => {
            e.value.delete(g), n.invalidate();
          });
        }
      }), () => Ct(za, {
        ...d,
        [mi]: "",
        ref: p
      }, s);
    }
  }), a = E(() => Array.from(e.value.values())), u = E(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: l,
      reactiveItems: a,
      itemMapSize: u,
      CollectionSlot: o,
      CollectionItem: r
    }
  };
}
function fh(e) {
  return bn(`${e}CollectionProvider`) ?? pc();
}
function Wr(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let o;
  if (n) {
    o = pc(), ui(l, o);
    const { order: d } = o;
    Ql(d.reset);
  } else o = fh(t);
  const { getItems: i, getItem: r, reactiveItems: a, itemMapSize: u, CollectionSlot: c, CollectionItem: s } = o.api;
  return {
    getItems: i,
    getItem: r,
    reactiveItems: a,
    itemMapSize: u,
    CollectionSlot: c,
    CollectionItem: s
  };
}
const os = /* @__PURE__ */ new Set();
var vc = class {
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
      const n = t ?? os, l = e ?? os;
      for (const o of n) l.has(o) || this.flip(o, !1);
      for (const o of l) n.has(o) || this.flip(o, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function ph(e) {
  return hc(new vc(!1), e);
}
function hc(e, t, n) {
  const l = hl();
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
var mc = class {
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
  const n = new mc(e);
  return hl() && Ql(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var hh = /* @__PURE__ */ ge({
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
    return (l, o) => (b(), K(h(Pe), {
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
      default: A(() => [ae(l.$slots, "default")]),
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
}), mh = hh, gh = /* @__PURE__ */ ge({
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
    const t = e, { primitiveElement: n, currentElement: l } = On(), o = E(() => t.checked ?? t.value);
    return fe(o, (i, r) => {
      if (!l.value) return;
      const a = l.value, u = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(u, c).set;
      if (d && i !== r) {
        const p = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(a, i ?? ""), a.dispatchEvent(p), a.dispatchEvent(f);
      }
    }, { flush: "post" }), (i, r) => (b(), K(mh, Oe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), is = gh, yh = /* @__PURE__ */ ge({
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
    const t = e, n = E(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), l = E(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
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
    return (o, i) => n.value ? (b(), K(is, Oe({ key: e.name }, {
      ...t,
      ...o.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (b(!0), O(de, { key: 1 }, Ve(l.value, (r) => (b(), K(is, Oe({ key: r.name }, { ref_for: !0 }, {
      ...t,
      ...o.$attrs
    }, {
      name: r.name,
      value: r.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Gr = yh;
function Eo(e, t, n) {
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
function Ao(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!bh.has(l) || n && !yn(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [i, r] of e) if (!Ao(i, t, n) || !Ao(r, t, n)) return !1;
    return !0;
  }
  const o = l === "[object Object]" ? Object.values(e) : e;
  for (const i of o) if (!Ao(i, t, n)) return !1;
  return !0;
}
function rs(e, t, n) {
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
      return Ao(e, /* @__PURE__ */ new Set(), n) ? `h:${ir(e)}` : void 0;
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
    const n = this.selector = new vc(!0);
    hc(n, () => this.modelKeys(), (o) => {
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
      const l = rs(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new mc(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Eo(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Eo(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = rs(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), Eo(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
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
const [gi, Sh] = /* @__PURE__ */ it("ListboxRoot"), [kh, gc] = /* @__PURE__ */ it("ListboxHighlightScroll");
var Oh = /* @__PURE__ */ ge({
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
    const l = e, o = n, { multiple: i, max: r, highlightOnHover: a, loop: u, orientation: c, disabled: s, selectionBehavior: d, dir: p } = En(l), { getItems: f, getItem: v } = Wr({ isProvider: !0 }), { handleTypeaheadSearch: g } = bv(), { primitiveElement: _, currentElement: w } = On(), y = cv(), m = Hr(p), x = kh(null);
    gc({
      suppressHighlightScroll: R(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const P = Kr(w), V = R(), B = R(!1), L = R(!0), N = /* @__PURE__ */ sn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (i.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), M = new wh(() => N.value, l.by), J = nc({ modelValue: () => N.value });
    function j(D) {
      return !i.value || !r.value || D.length <= r.value ? !1 : (o("invalid", D[r.value]), !0);
    }
    function he(D) {
      if (l.multiple) {
        const te = Array.isArray(N.value) ? [...N.value] : [], oe = te.findIndex((pe) => el(pe, D, l.by));
        if (l.selectionBehavior === "toggle" && oe === -1 && j([...te, D])) return !1;
        B.value = !0, l.selectionBehavior === "toggle" ? (oe === -1 ? te.push(D) : te.splice(oe, 1), N.value = te) : (N.value = [D], V.value = D);
      } else
        B.value = !0, l.selectionBehavior === "toggle" && el(N.value, D, l.by) ? N.value = void 0 : N.value = D;
      return setTimeout(() => {
        B.value = !1;
      }, 1), !0;
    }
    const ie = R(null), xe = ph(() => ie.value), ce = R(null), z = R(!1), $ = R(!1);
    let ee = 0, H;
    const Se = /* @__PURE__ */ So(), Ee = /* @__PURE__ */ So(), He = /* @__PURE__ */ So();
    function We() {
      return f().map((D) => D.ref);
    }
    function Te(D, te = !0, oe) {
      if (!D) return;
      ie.value = D;
      const pe = (x == null ? void 0 : x.suppressHighlightScroll.value) ?? !1;
      (oe ?? L.value) && (pe ? ie.value.focus({ preventScroll: !0 }) : ie.value.focus()), pe ? x == null || x.onHighlightScrollRequest(te ? () => {
        const Ae = ie.value;
        Ae != null && Ae.isConnected && Ae.scrollIntoView({ block: "nearest" });
      } : void 0) : te && ie.value.scrollIntoView({ block: "nearest" });
      const be = v(D);
      o("highlight", be);
    }
    function $e() {
      ee++, H = void 0;
    }
    function ue(D) {
      var q;
      if (ee !== D) return;
      const te = H;
      if (!te || te.token !== D) return;
      H = void 0;
      const oe = w.value, pe = et(), be = !pe || pe === document.body || pe === document.documentElement, Ae = !!te.activeElement && te.selectedElement.contains(te.activeElement);
      if (z.value || s.value || !L.value || !(oe != null && oe.isConnected) || !be || !Ae || te.selectedElement.isConnected || ie.value && ie.value !== te.selectedElement) return;
      const qe = f(), ze = te.candidates.findIndex((k) => k.ref === te.selectedElement);
      if (ze === -1) return;
      (ce.value === te.selectedElement || !((q = ce.value) != null && q.isConnected)) && (ce.value = null);
      const ut = (k) => {
        const ve = qe.find((ct) => el(ct.value, k.value, l.by));
        return ve != null && ve.ref.isConnected ? ve : void 0;
      }, Ne = [...te.candidates.slice(ze + 1), ...te.candidates.slice(0, ze).reverse()];
      let F;
      for (const k of Ne) {
        const ve = ut(k);
        if (ve) {
          F = ve;
          break;
        }
      }
      F && Te(F.ref);
    }
    function Be(D, te) {
      const oe = ++ee;
      H = void 0;
      const pe = et(), be = !!pe && D.contains(pe), Ae = be && !z.value && !s.value && L.value && (D != null && D.isConnected) ? f(!0) : [], qe = be && Ae.some((ut) => ut.ref === D) ? {
        token: oe,
        selectedElement: D,
        candidates: Ae.map((ut) => ({
          ref: ut.ref,
          value: ut.value
        })),
        activeElement: pe
      } : void 0;
      if (!te()) {
        ee === oe && (H = void 0, Te(D));
        return;
      }
      if (ee !== oe) return;
      const ze = et() !== pe;
      ze || Te(D), qe && !ze && ee === oe && (H = qe, Ue(() => ue(oe)));
    }
    function De(D, te = {}) {
      const oe = te.focus === !1 ? !1 : void 0;
      if (z.value) He.trigger({
        value: D,
        focus: oe
      });
      else {
        const pe = f().find((be) => el(be.value, D, l.by));
        pe && Te(pe.ref, !0, oe);
      }
    }
    function Qe(D) {
      if (ie.value && ie.value.isConnected) {
        if (D.ctrlKey || D.metaKey || D.altKey) return;
        D.preventDefault(), D.stopPropagation(), $.value || ie.value.click();
      }
    }
    function lt(D) {
      if (L.value) {
        if (B.value = !0, z.value) Ee.trigger(D);
        else {
          const te = D.altKey || D.ctrlKey || D.metaKey;
          if (te && D.key === "a" && i.value) {
            const oe = f(), pe = oe.map((Ae) => Ae.value);
            D.preventDefault(), j(pe) || (N.value = [...pe]);
            const be = oe.at(-1);
            be && Te(be.ref);
          } else if (!te && D.key.length === 1) {
            const oe = g(D.key, f());
            oe && Te(oe);
          }
        }
        setTimeout(() => {
          B.value = !1;
        }, 1);
      }
    }
    function C() {
      $.value = !0;
    }
    function S() {
      Ue(() => {
        $.value = !1;
      });
    }
    function I() {
      Ue(() => {
        const D = new KeyboardEvent("keydown", { key: "PageUp" });
        ne(D);
      });
    }
    function Y(D) {
      $e();
      const te = ie.value;
      te != null && te.isConnected && (ce.value = te), ie.value = null, o("leave", D);
    }
    async function W(D) {
      const te = D.relatedTarget || D.target;
      await Ue();
      const oe = w.value;
      ie.value && oe && !oe.contains(te) && !oe.contains(et()) && Y(D);
    }
    function G(D) {
      var oe, pe;
      $e();
      const te = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((oe = D.currentTarget) == null || oe.dispatchEvent(te), o("entryFocus", te), !te.defaultPrevented)
        if (ce.value) Te(ce.value);
        else {
          const be = (pe = We()) == null ? void 0 : pe[0];
          Te(be);
        }
    }
    function se(D) {
      const te = f(!0).map((Ae) => Ae.ref), oe = D === "next" ? te.at(-1) : te[0];
      if (!oe) return !1;
      const pe = Number(oe.getAttribute("aria-posinset")), be = Number(oe.getAttribute("aria-setsize"));
      return D === "next" ? pe === be : pe === 1;
    }
    function ne(D) {
      const te = xh(D, c.value, m.value);
      if (!te) return;
      let oe = We();
      if (ie.value) {
        if (te === "last") oe.reverse();
        else if (te === "prev" || te === "next") {
          te === "prev" && oe.reverse();
          const pe = oe.indexOf(ie.value), be = u.value && pe === oe.length - 1;
          if (be && z.value) {
            if (se(te)) {
              const Ae = te === "next" ? y.HOME : y.END;
              return Ee.trigger(new KeyboardEvent("keydown", {
                key: Ae,
                shiftKey: D.shiftKey
              }));
            }
            oe = [];
          } else oe = be ? oe.slice(0, 1) : oe.slice(pe + 1);
        }
        le(D, oe[0]);
      }
      if (oe.length) {
        const pe = !ie.value && te === "prev" ? oe.length - 1 : 0;
        Te(oe[pe]);
      }
      if (z.value) return Ee.trigger(D);
    }
    function le(D, te) {
      var pe, be, Ae;
      if (!(z.value || l.selectionBehavior !== "replace" || !i.value || !Array.isArray(N.value) || (D.altKey || D.ctrlKey || D.metaKey) && !D.shiftKey) && D.shiftKey) {
        const qe = f().filter((Ne) => Ne.ref.dataset.disabled !== "");
        let ze = (pe = qe.find((Ne) => Ne.ref === te)) == null ? void 0 : pe.value;
        if (D.key === y.END ? ze = (be = qe.at(-1)) == null ? void 0 : be.value : D.key === y.HOME && (ze = (Ae = qe[0]) == null ? void 0 : Ae.value), ze === void 0 || V.value === void 0) return;
        const ut = hp(qe.map((Ne) => Ne.value), V.value, ze);
        j(ut) || (N.value = ut);
      }
    }
    function X(D, te = !0) {
      return ye(D, te, !1);
    }
    async function ye(D, te, oe, pe) {
      if (kt && (await Ue(), !(pe != null && pe())))
        if (z.value) Se.trigger({
          event: D,
          scroll: te,
          keepFocus: oe,
          isStale: pe
        });
        else {
          const be = We(), Ae = be.find((ze) => ze.dataset.state === "checked"), qe = te ? void 0 : !1;
          Ae ? Te(Ae, te, qe) : be.length && Te(be[0], te, qe);
        }
    }
    let re = !1, me = 0;
    fe(N, () => {
      var D;
      if (!B.value) {
        const te = re;
        re = !0;
        const oe = te && !!l.keepFocusOnValueChange && !((D = w.value) != null && D.contains(et())), pe = l.keepFocusOnValueChange ? ++me : void 0, be = pe === void 0 ? void 0 : () => pe !== me;
        Ue(() => {
          be != null && be() || ye(void 0, te && !oe, oe, be);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: ie,
      highlightItem: De,
      highlightFirstItem: I,
      highlightSelected: X,
      getItems: f
    });
    const Ce = Sh({
      modelValue: N,
      onValueChange: he,
      onSelection: Be,
      multiple: i,
      max: r,
      exceedsMax: j,
      orientation: c,
      dir: m,
      disabled: s,
      highlightOnHover: a,
      loop: u,
      highlightedElement: ie,
      highlight: xe,
      selection: M,
      isVirtual: z,
      virtualFocusHook: Se,
      virtualKeydownHook: Ee,
      virtualHighlightHook: He,
      by: l.by,
      firstValue: V,
      selectionBehavior: d,
      focusable: L,
      onLeave: Y,
      onEnter: G,
      changeHighlight: Te,
      onKeydownEnter: Qe,
      onKeydownNavigation: ne,
      onKeydownTypeAhead: lt,
      onCompositionStart: C,
      onCompositionEnd: S,
      highlightFirstItem: I
    });
    return yl("listbox", Ce, l, w), (D, te) => (b(), K(h(Pe), {
      ref_key: "primitiveElement",
      ref: _,
      as: e.as,
      "as-child": e.asChild,
      dir: h(m),
      "data-disabled": h(s) ? "" : void 0,
      onPointerleave: Y,
      onFocusout: W
    }, {
      default: A(() => [ae(D.$slots, "default", Hn(An(h(J)()))), h(P) && e.name ? (b(), K(h(Gr), {
        key: 0,
        name: e.name,
        value: h(N),
        disabled: h(s),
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
}), Eh = Oh, Ah = /* @__PURE__ */ ge({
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
    const { CollectionSlot: t } = Wr(), n = gi(), l = Mu(!1, 10), o = E(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, r) => (b(), K(h(t), null, {
      default: A(() => [U(h(Pe), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: o.value,
        "aria-orientation": h(n).orientation.value,
        "aria-multiselectable": !!h(n).multiple.value,
        "data-orientation": h(n).orientation.value,
        onMousedown: r[0] || (r[0] = Je((a) => l.value = !0, ["left"])),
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
        default: A(() => [ae(i.$slots, "default")]),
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
}), Ph = Ah, $h = /* @__PURE__ */ ge({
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
    }), i = gi(), { primitiveElement: r, currentElement: a } = On(), u = E(() => n.disabled || i.disabled.value || !1), c = R();
    Cu(() => {
      var m;
      return c.value = (m = i.highlightedElement.value) == null ? void 0 : m.id;
    }), Ze(() => {
      i.focusable.value = !1, setTimeout(() => {
        var m;
        n.autoFocus && ((m = a.value) == null || m.focus());
      }, 1);
    }), At(() => {
      i.focusable.value = !0;
    });
    const { isComposing: s, shouldDeferInput: d, handleCompositionStart: p, handleCompositionUpdate: f, handleCompositionEnd: v } = Nu((m) => {
      o.value = m.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function g() {
      i.onCompositionStart(), p();
    }
    function _(m) {
      d.value || (o.value = m.target.value, i.highlightFirstItem());
    }
    function w(m) {
      s.value || (m.preventDefault(), i.onKeydownNavigation(m));
    }
    function y(m) {
      s.value || i.onKeydownEnter(m);
    }
    return (m, x) => (b(), K(h(Pe), {
      ref_key: "primitiveElement",
      ref: r,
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
      onInput: _,
      onCompositionstart: g,
      onCompositionupdate: h(f),
      onCompositionend: h(v)
    }, {
      default: A(() => [ae(m.$slots, "default", { modelValue: h(o) })]),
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
const [Dw, Rh] = /* @__PURE__ */ it("ListboxGroup");
var Th = /* @__PURE__ */ ge({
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
    const t = e, n = Rh({ id: un(void 0, "reka-listbox-group") });
    return (l, o) => (b(), K(h(Pe), Oe({ role: "group" }, t, { "aria-labelledby": h(n).id }), {
      default: A(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), qh = Th;
const Fh = "listbox.select", [Mh, Dh] = /* @__PURE__ */ it("ListboxItem");
var Vh = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = un(void 0, "reka-listbox-item"), { CollectionItem: i } = Wr(), { forwardRef: r, currentElement: a } = Re(), u = gi();
    zu(u, n, a);
    const c = E(u.highlight ? vh(u.highlight, () => a.value) : () => a.value != null && a.value === u.highlightedElement.value), s = u.selection, d = s == null ? void 0 : s.createHold();
    d && Ql(() => d.release());
    const p = E(() => s ? s.isSelected(n.value, d) : Eo(u.modelValue.value, n.value, u.by)), f = E(() => u.disabled.value || n.disabled);
    qt(() => {
      !u.isVirtual.value && u.highlightedElement.value === a.value && (u.highlightedElement.value = null);
    });
    async function v(_) {
      if (l("select", _), _ != null && _.defaultPrevented) return;
      const w = a.value;
      w && !f.value && _ && u.onSelection(w, () => u.onValueChange(n.value));
    }
    function g(_) {
      const w = {
        originalEvent: _,
        value: n.value
      };
      Nr(Fh, v, w);
    }
    return Dh({ isSelected: p }), (_, w) => (b(), K(h(i), { value: e.value }, {
      default: A(() => [Lr([
        c.value,
        p.value,
        f.value,
        h(u).focusable.value,
        ...Object.entries(_.$attrs).flat()
      ], () => U(h(Pe), Oe({ id: h(o) }, _.$attrs, {
        ref: h(r),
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
        onKeydown: vt(Je(g, ["prevent"]), ["space"]),
        onPointermove: w[0] || (w[0] = () => {
          h(u).highlightedElement.value !== h(a) && h(u).highlightOnHover.value && h(u).changeHighlight(h(a), !1, !1);
        })
      }), {
        default: A(() => [ae(_.$slots, "default", { selected: p.value })]),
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
}), Lh = Vh, Bh = /* @__PURE__ */ ge({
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
    const { forwardRef: t } = Re(), n = Mh();
    return (l, o) => (b(), K(h(lo), { present: e.forceMount || h(n).isSelected.value }, {
      default: A(() => [U(h(Pe), {
        ref: h(t),
        "aria-hidden": "true",
        "data-state": h(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: A(() => [ae(l.$slots, "default")]),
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
const yc = /* @__PURE__ */ it("PopperRoot"), as = /* @__PURE__ */ new Map();
function bc(e) {
  let t = as.get(e);
  return t || (t = /* @__PURE__ */ it(`PopperRoot (${e})`), as.set(e, t)), t;
}
function wc(e) {
  return (e ? bc(e) : yc)[0]();
}
function jh(e, t) {
  yc[1](e), t && bc(t)[1](e);
}
var Uh = /* @__PURE__ */ ge({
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
    const t = e, { forwardRef: n, currentElement: l } = Re(), o = wc(t.scope);
    return Dr(() => {
      o.onAnchorChange(t.reference ?? l.value);
    }), (i, r) => (b(), K(h(Pe), {
      ref: h(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: A(() => [ae(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Hh = Uh;
const [Vw, Kh] = /* @__PURE__ */ it("PopperContent");
function zh(e) {
  return e !== null;
}
function Wh(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var w, y, m;
      const { placement: n, rects: l, middlewareData: o } = t, r = ((w = o.arrow) == null ? void 0 : w.centerOffset) !== 0, a = r ? 0 : e.arrowWidth, u = r ? 0 : e.arrowHeight, [c, s] = vr(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[s], p = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[s], f = (((y = o.arrow) == null ? void 0 : y.x) ?? 0) + a / 2, v = (((m = o.arrow) == null ? void 0 : m.y) ?? 0) + u / 2;
      let g = "", _ = "";
      return c === "bottom" ? (g = r ? d : `${f}px`, _ = `${-u}px`) : c === "top" ? (g = r ? d : `${f}px`, _ = `${l.floating.height + u}px`) : c === "right" ? (g = `${-u}px`, _ = r ? p : `${v}px`) : c === "left" && (g = `${l.floating.width + u}px`, _ = r ? p : `${v}px`), { data: {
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
const Gh = ["top", "right", "bottom", "left"], Nn = Math.min, _n = Math.max, Uo = Math.round, vo = Math.floor, Cn = (e) => ({
  x: e,
  y: e
}), Jh = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Jr(e, t, n) {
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
function Ho(e) {
  return e === "y" ? "height" : "width";
}
function Lt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Xr(e) {
  return Yr(Lt(e));
}
function Yh(e, t, n) {
  n === void 0 && (n = !1);
  const l = bl(e), o = Xr(e), i = Ho(o);
  let r = o === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (r = Ko(r)), [r, Ko(r)];
}
function Xh(e) {
  const t = Ko(e);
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
function Ko(e) {
  const t = jn(e);
  return Jh[t] + e.slice(t.length);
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
function _c(e) {
  return typeof e != "number" ? em(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function zo(e) {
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
function ss(e, t, n) {
  let {
    reference: l,
    floating: o
  } = e;
  const i = Lt(t), r = Xr(t), a = Ho(i), u = Ho(r), c = jn(t), s = bl(t), d = l[u] / 2 - o[u] / 2;
  return {
    [i]: c === "top" || c === "left" ? l[i] - o[a] : l[i] + l[a],
    [r]: l[r] + l[u] / 2 - o[u] / 2 + (s ? d * (s === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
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
    strategy: u
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: s = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = cn(t, e), v = _c(f), _ = a[p ? d === "floating" ? "reference" : "floating" : d], w = zo(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(_))) == null || n ? _ : _.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: s,
    strategy: u
  })), y = d === "floating" ? {
    x: l,
    y: o,
    width: r.floating.width,
    height: r.floating.height
  } : r.reference, m = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(a.floating)), x = zo(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: y,
    offsetParent: m,
    strategy: u
  }) : y), P = y.width ? x.width / y.width : 0, V = y.height ? x.height / y.height : 0, B = await (i.isElement == null ? void 0 : i.isElement(m)) && await (i.getScale == null ? void 0 : i.getScale(m)) || {
    x: P || V || 1,
    y: V || P || 1
  };
  return {
    top: (w.top - x.top + v.top) / B.y,
    bottom: (x.bottom - w.bottom + v.bottom) / B.y,
    left: (w.left - x.left + v.left) / B.x,
    right: (x.right - w.right + v.right) / B.x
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
  }, u = await (r.isRTL == null ? void 0 : r.isRTL(t));
  let c = await r.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: s,
    y: d
  } = ss(c, l, u), p = l, f = 0;
  const v = {};
  for (let g = 0; g < i.length; g++) {
    const _ = i[g];
    if (!_)
      continue;
    const {
      name: w,
      fn: y
    } = _, {
      x: m,
      y: x,
      data: P,
      reset: V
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
    s = m ?? s, d = x ?? d, v[w] = {
      ...v[w],
      ...P
    }, V && f < nm && (f++, typeof V == "object" && (V.placement && (p = V.placement), V.rects && (c = V.rects === !0 ? await r.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : V.rects), {
      x: s,
      y: d
    } = ss(c, p, u)), g = -1);
  }
  return {
    x: s,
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
      padding: u = 0
    } = cn(e, t) || {};
    if (a == null)
      return {};
    const c = _c(u), s = Xr(n), d = Ho(s), p = await o.getDimensions(a), f = s === "y", v = f ? "top" : "left", g = f ? "bottom" : "right", _ = f ? "clientHeight" : "clientWidth", w = l.reference[d] + l.reference[s] - t[s] - l.floating[d], y = t[s] - l.reference[s], m = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a));
    let x = m ? m[_] : 0;
    (!x || !await (o.isElement == null ? void 0 : o.isElement(m))) && (x = i.floating[_] || l.floating[d]);
    const P = w / 2 - y / 2, V = x / 2 - p[d] / 2 - 1, B = Nn(c[v], V), L = Nn(c[g], V), N = x - p[d] - L, M = x / 2 - p[d] / 2 + P, J = Jr(B, M, N), j = !r.arrow && bl(n) != null && M !== J && l.reference[d] / 2 - (M < B ? B : L) - p[d] / 2 < 0, he = j ? M < B ? M - B : M - N : 0;
    return {
      [s]: t[s] + he,
      data: {
        [s]: J,
        centerOffset: M - J - he,
        ...j && {
          alignmentOffset: he
        }
      },
      reset: j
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
        platform: u,
        elements: c
      } = t, {
        mainAxis: s = !0,
        crossAxis: d = !0,
        fallbackPlacements: p,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: g = !0,
        ..._
      } = cn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const w = jn(o), y = Lt(a), m = jn(a) === a, x = await (u.isRTL == null ? void 0 : u.isRTL(c.floating)), P = p || (m || !g ? [Ko(a)] : Xh(a)), V = v !== "none";
      !p && V && P.push(...Qh(a, g, v, x));
      const B = [a, ...P], L = await u.detectOverflow(t, _), N = [];
      let M = ((l = i.flip) == null ? void 0 : l.overflows) || [];
      if (s && N.push(L[w]), d) {
        const ie = Yh(o, r, x);
        N.push(L[ie[0]], L[ie[1]]);
      }
      if (M = [...M, {
        placement: o,
        overflows: N
      }], !N.every((ie) => ie <= 0)) {
        var J, j;
        const ie = (((J = i.flip) == null ? void 0 : J.index) || 0) + 1, xe = B[ie];
        if (xe && (!(d === "alignment" ? y !== Lt(xe) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        M.every(($) => Lt($.placement) === y ? $.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ie,
              overflows: M
            },
            reset: {
              placement: xe
            }
          };
        let ce = (j = M.filter((z) => z.overflows[0] <= 0).sort((z, $) => z.overflows[1] - $.overflows[1])[0]) == null ? void 0 : j.placement;
        if (!ce)
          if (f === "bestFit") {
            var he;
            ce = (he = M.filter((z) => {
              const $ = Lt(z.placement);
              return !V || $ === y || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              $ === "y";
            }).map((z) => [z.placement, z.overflows.reduce(($, ee) => $ + (ee > 0 ? ee : 0), 0)]).sort((z, $) => z[1] - $[1])[0]) == null ? void 0 : he[0];
          } else f === "initialPlacement" && (ce = a);
        if (o !== ce)
          return {
            reset: {
              placement: ce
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
      }), u = rm(a, r ? n.floating : n.reference);
      return {
        data: {
          [o + "Offsets"]: u,
          [o]: am(u)
        }
      };
    }
  };
}, Cc = /* @__PURE__ */ new Set(["left", "top"]);
async function um(e, t) {
  const {
    placement: n,
    platform: l,
    elements: o
  } = e, i = await (l.isRTL == null ? void 0 : l.isRTL(o.floating)), r = jn(n), a = bl(n), u = Lt(n) === "y", c = Cc.has(r) ? -1 : 1, s = i && u ? -1 : 1, d = cn(t, e);
  let p, f = 0, v;
  return typeof d == "number" ? p = d : (p = d.mainAxis || 0, f = d.crossAxis || 0, v = d.alignmentAxis), a && typeof v == "number" && (f = a === "end" ? v * -1 : v), u ? {
    x: f * s,
    y: p * c
  } : {
    x: p * c,
    y: f * s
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
      } = t, u = await um(t, e);
      return r === ((n = a.offset) == null ? void 0 : n.placement) && (l = a.arrow) != null && l.alignmentOffset ? {} : {
        x: o + u.x,
        y: i + u.y,
        data: {
          ...u,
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
      } = cn(e, t), s = await i.detectOverflow(t, c), d = Lt(o), p = Yr(d);
      let f = t[p], v = t[d];
      const g = (w, y) => Jr(y + s[w === "y" ? "top" : "left"], y, y - s[w === "y" ? "bottom" : "right"]);
      r && (f = g(p, f)), a && (v = g(d, v));
      const _ = u.fn({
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
      } = cn(e, t), u = Lt(n), c = Yr(u);
      let s = t[c], d = t[u];
      const p = cn(i, t), {
        mainAxis: f = 0,
        crossAxis: v = 0
      } = typeof p == "number" ? {
        mainAxis: p
      } : p;
      if (r) {
        const _ = c === "y" ? "height" : "width", w = l.reference[c] - l.floating[_] + f, y = l.reference[c] + l.reference[_] - f;
        s < w ? s = w : s > y && (s = y);
      }
      if (a) {
        var g;
        const _ = c === "y" ? "width" : "height", w = Cc.has(jn(n)), y = ((g = o.offset) == null ? void 0 : g[u]) || 0, m = l.reference[u] - l.floating[_] + (w ? y : v), x = l.reference[u] + l.reference[_] + (w ? -v : y);
        d < m ? d = m : d > x && (d = x);
      }
      return {
        [c]: s,
        [u]: d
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
      } = cn(e, t), u = await o.detectOverflow(t, a), c = jn(n), s = bl(n), d = Lt(n) === "y", {
        width: p,
        height: f
      } = l.floating;
      let v, g;
      d ? (v = c, g = s === (await (o.isRTL == null ? void 0 : o.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (g = c, v = s === "end" ? "top" : "bottom");
      const _ = f - u.top - u.bottom, w = p - u.left - u.right, y = Nn(f - u[v], _), m = Nn(p - u[g], w), x = t.middlewareData.shift, P = !x;
      let V = y, B = m;
      x != null && x.enabled.x && (B = w), x != null && x.enabled.y && (V = _), P && !s && (d ? B = p - 2 * _n(u.left, u.right) : V = f - 2 * _n(u.top, u.bottom)), await r({
        ...t,
        availableWidth: B,
        availableHeight: V
      });
      const L = await o.getDimensions(i.floating);
      return p !== L.width || f !== L.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function yi() {
  return typeof window < "u";
}
function wl(e) {
  return Zr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ot(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Xt(e) {
  var t;
  return (t = (Zr(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Zr(e) {
  return yi() ? e instanceof Node || e instanceof Ot(e).Node : !1;
}
function Mt(e) {
  return yi() ? e instanceof Element || e instanceof Ot(e).Element : !1;
}
function $n(e) {
  return yi() ? e instanceof HTMLElement || e instanceof Ot(e).HTMLElement : !1;
}
function us(e) {
  return !yi() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ot(e).ShadowRoot;
}
function bi(e) {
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
const Bi = [":popover-open", ":modal"];
function wi(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < Bi.length; )
    try {
      if (e.matches(Bi[t]))
        return !0;
      t++;
    } catch {
      Bi.splice(t, 1);
    }
  return !1;
}
const hm = /transform|translate|scale|rotate|perspective|filter/, mm = /paint|layout|strict|content/, Tn = (e) => !!e && e !== "none";
let Ni;
function Qr(e) {
  const t = Mt(e) ? jt(e) : e;
  return Tn(t.transform) || Tn(t.translate) || Tn(t.scale) || Tn(t.rotate) || Tn(t.perspective) || !ea() && (Tn(t.backdropFilter) || Tn(t.filter)) || hm.test(t.willChange || "") || mm.test(t.contain || "");
}
function gm(e) {
  let t = Un(e);
  for (; $n(t) && !fl(t); ) {
    if (Qr(t))
      return t;
    if (wi(t))
      return null;
    t = Un(t);
  }
  return null;
}
function ea() {
  return Ni == null && (Ni = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Ni;
}
function fl(e) {
  return /^(html|body|#document)$/.test(wl(e));
}
function jt(e) {
  return Ot(e).getComputedStyle(e);
}
function ta(e) {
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
    us(e) && e.host || // Fallback.
    Xt(e)
  );
  return us(t) ? t.host : t;
}
function xc(e) {
  const t = Un(e);
  return fl(t) ? (e.ownerDocument || e).body || Xt(e) : $n(t) && bi(t) ? t : xc(t);
}
function pl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = xc(e), i = o === ((l = e.ownerDocument) == null ? void 0 : l.body) || o === Xt(e), r = Ot(o);
  if (i) {
    const a = mr(r);
    return t.concat(
      r,
      r.visualViewport || [],
      // A template content document has neither a body nor a document element.
      o && bi(o) ? o : [],
      a && n ? pl(a) : []
    );
  } else
    return t.concat(o, pl(o, [], n));
}
function mr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Sc(e) {
  const t = jt(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const o = $n(e), i = o ? e.offsetWidth : n, r = o ? e.offsetHeight : l, a = Uo(n) !== i || Uo(l) !== r;
  return a && (n = i, l = r), {
    width: n,
    height: l,
    $: a
  };
}
function na(e) {
  return Mt(e) ? e : e.contextElement;
}
function Jl(e) {
  const t = na(e);
  if (!$n(t))
    return Cn(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: o,
    $: i
  } = Sc(t), r = (i ? Uo(n.width) : n.width) / l, a = (i ? Uo(n.height) : n.height) / o;
  return {
    x: r && Number.isFinite(r) ? r : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const ym = /* @__PURE__ */ Cn(0);
function kc(e) {
  const t = Ot(e);
  return !ea() || !t.visualViewport ? ym : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function bm(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Ot(e);
}
function Yl(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = na(e), r = t && (!l || Mt(l)) ? Jl(l || e) : Cn(1), a = bm(i, n, l) ? kc(i) : Cn(0);
  let u = (o.left + a.x) / r.x, c = (o.top + a.y) / r.y, s = o.width / r.x, d = o.height / r.y;
  if (i && l) {
    const p = Ot(i), f = Mt(l) ? Ot(l) : l;
    let v = p, g = mr(v);
    for (; g && f !== v; ) {
      const _ = Jl(g), w = g.getBoundingClientRect(), y = jt(g), m = w.left + (g.clientLeft + parseFloat(y.paddingLeft)) * _.x, x = w.top + (g.clientTop + parseFloat(y.paddingTop)) * _.y;
      u *= _.x, c *= _.y, s *= _.x, d *= _.y, u += m, c += x, v = Ot(g), g = mr(v);
    }
  }
  return zo({
    width: s,
    height: d,
    x: u,
    y: c
  });
}
function Wo(e) {
  return e.currentCSSZoom || 1;
}
function _i(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function Oc(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - _i(e, n), o = n.top + t.scrollTop;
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
  }, u = Cn(1), c = 0, s = 0;
  const d = $n(l);
  if ((d || !i) && ((wl(l) !== "body" || bi(r)) && (a = ta(l)), d)) {
    const f = Yl(l);
    u = Jl(l), c = f.x + l.clientLeft * u.x, s = f.y + l.clientTop * u.y;
  }
  const p = !d && !i ? Oc(r, a) : Cn(0);
  return !Mt(l) && t && (u = Cn(Wo(t.floating))), {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - a.scrollLeft * (d ? u.x : 1) + c + p.x,
    y: n.y * u.y - a.scrollTop * (d ? u.y : 1) + s + p.y
  };
}
function _m(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Cm(e) {
  const t = ta(e), n = e.ownerDocument.body || e, l = _n(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = _n(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + _i(e);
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
  let a = i.clientWidth, u = i.clientHeight, c = 0, s = 0;
  if (r) {
    const v = !ea() || t === "fixed";
    l ? v || (c = -r.offsetLeft, s = -r.offsetTop) : (a = r.width, u = r.height, v && (c = r.offsetLeft, s = r.offsetTop));
  }
  const d = i.getBoundingClientRect(), p = _i(i, d), f = o.document.compatMode === "BackCompat" ? a - i.clientWidth : i.clientWidth - i.offsetWidth * Wo(i);
  if (p <= 0 && f > 0 && f / Wo(i.ownerDocument.body || i) <= xm) {
    const v = jt(i).scrollbarGutter;
    v && v !== "auto" && (a -= f);
  }
  return {
    width: a,
    height: u,
    x: c,
    y: s
  };
}
function km(e, t) {
  const n = Yl(e, !0, t === "fixed"), l = n.top + e.clientTop, o = n.left + e.clientLeft, i = Jl(e), r = e.clientWidth * i.x, a = e.clientHeight * i.y, u = o * i.x, c = l * i.y;
  return {
    width: r,
    height: a,
    x: u,
    y: c
  };
}
function cs(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = Sm(e, n, t);
  else if (t === "document")
    l = Cm(Xt(e));
  else if (Mt(t))
    l = km(t, n);
  else {
    const o = kc(e);
    l = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return zo(l);
}
function Om(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = pl(e, [], !1).filter((a) => Mt(a) && !fl(a)), o = null;
  const i = jt(e).position === "fixed";
  let r = i ? Un(e) : e;
  for (; Mt(r) && !fl(r); ) {
    const a = jt(r), u = Qr(r), c = o ? o.position : i ? "fixed" : "";
    if (!u && (c === "fixed" || c === "absolute" && a.position === "static") ? l = l.filter((d) => d !== r) : o = a, wi(r)) {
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
  const r = [...n === "clippingAncestors" ? wi(t) ? [] : Om(t, this._c) : [].concat(n), l], a = cs(t, r[0], o);
  let u = a.top, c = a.right, s = a.bottom, d = a.left;
  for (let p = 1; p < r.length; p++) {
    const f = cs(t, r[p], o);
    u = _n(f.top, u), c = Nn(f.right, c), s = Nn(f.bottom, s), d = _n(f.left, d);
  }
  return {
    width: c - d,
    height: s - u,
    x: d,
    y: u
  };
}
function Am(e) {
  const {
    width: t,
    height: n
  } = Sc(e);
  return {
    width: t,
    height: n
  };
}
function Pm(e, t, n, l) {
  const o = $n(t), i = Xt(t), r = n === "fixed", a = Yl(e, !0, r, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, s = 0;
  if ((o || !r) && ((wl(t) !== "body" || bi(i)) && (u = ta(t)), o)) {
    const f = Yl(t, !0, r, t);
    c = f.x + t.clientLeft, s = f.y + t.clientTop;
  }
  o || (c = _i(i));
  const d = !o && !r ? Oc(i, u) : Cn(0), p = Mt(t) ? 1 : Wo(l);
  return {
    x: (a.left + u.scrollLeft - c - d.x) / p,
    y: (a.top + u.scrollTop - s - d.y) / p,
    width: a.width / p,
    height: a.height / p
  };
}
function ji(e) {
  return jt(e).position === "static";
}
function ds(e, t) {
  if (!$n(e) || jt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Xt(e) === n && (n = n.ownerDocument.body), n;
}
function Ec(e, t) {
  const n = Ot(e);
  if (wi(e))
    return n;
  if (!$n(e)) {
    let o = Un(e);
    for (; o && !fl(o); ) {
      if (Mt(o) && !ji(o))
        return o;
      o = Un(o);
    }
    return n;
  }
  let l = ds(e, t);
  for (; l && vm(l) && ji(l); )
    l = ds(l, t);
  return l && fl(l) && ji(l) && !Qr(l) ? n : l || gm(e) || n;
}
const $m = async function(e) {
  const t = this.getOffsetParent || Ec, n = this.getDimensions, l = await n(e.floating);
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
const Rm = {
  convertOffsetParentRelativeRectToViewportRelativeRect: wm,
  getDocumentElement: Xt,
  getClippingRect: Em,
  getOffsetParent: Ec,
  getElementRects: $m,
  getClientRects: _m,
  getDimensions: Am,
  getScale: Jl,
  isElement: Mt,
  isRTL: Im
};
function Ac(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Tm(e, t, n) {
  let l = null, o;
  const i = Xt(e);
  function r() {
    var s;
    clearTimeout(o), (s = l) == null || s.disconnect(), l = null;
  }
  function a(s, d) {
    s === void 0 && (s = !1), d === void 0 && (d = 1), r();
    const p = e.getBoundingClientRect(), {
      left: f,
      top: v,
      width: g,
      height: _
    } = p;
    if (s || t(), !g || !_)
      return;
    const w = vo(v), y = vo(i.clientWidth - (f + g)), m = vo(i.clientHeight - (v + _)), x = vo(f), V = {
      rootMargin: -w + "px " + -y + "px " + -m + "px " + -x + "px",
      threshold: Jr(0, d, 1) || 1
    };
    let B = !0;
    function L(N) {
      const M = N[0].intersectionRatio;
      if (!Ac(p, e.getBoundingClientRect()))
        return a();
      if (M !== d) {
        if (!B)
          return a();
        M ? a(!1, M) : o = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      B = !1;
    }
    try {
      l = new IntersectionObserver(L, {
        ...V,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(L, V);
    }
    l.observe(e);
  }
  const u = Ot(e), c = () => a(n);
  return u.addEventListener("resize", c), a(!0), () => {
    u.removeEventListener("resize", c), r();
  };
}
function qm(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: r = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: u = !1
  } = l, c = na(e), s = o || i ? [...c ? pl(c) : [], ...t ? pl(t) : []] : [];
  s.forEach((P) => {
    o && P.addEventListener("scroll", n), i && P.addEventListener("resize", n);
  });
  const d = c && a ? Tm(c, n, i) : null;
  let p = -1, f = null, v = -1, g = -1, _ = !1;
  r && (f = new ResizeObserver((P) => {
    let V = !1, B = !1;
    P.forEach((L) => {
      let {
        target: N,
        contentRect: M
      } = L;
      if (N !== t) {
        V = !0, B = !0;
        return;
      }
      _ && (_ = !1, V = !0);
      const {
        width: J,
        height: j
      } = M;
      (J !== v || j !== g) && (V = !0), v = J, g = j;
    }), V && (f && t && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var L;
      (L = f) == null || L.observe(t);
    }), _ = B), n());
  }), c && !u && f.observe(c), t && f.observe(t));
  let w, y = null, m = !1;
  u && x();
  function x() {
    const P = Yl(e);
    y && !Ac(y, P) && n(), y = P, m || (w = requestAnimationFrame(x));
  }
  return n(), () => {
    var P;
    s.forEach((V) => {
      o && V.removeEventListener("scroll", n), i && V.removeEventListener("resize", n);
    }), d == null || d(), (P = f) == null || P.disconnect(), f = null, u && (m = !0, cancelAnimationFrame(w));
  };
}
const Fm = cm, Mm = dm, fs = im, Dm = pm, Vm = sm, Lm = om, Bm = fm, Nm = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), o = n ?? {}, i = {
    ...Rm,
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
    return Zr(t) && wl(t) === "#comment" ? null : t;
  }
  return e;
}
function Um(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = gr(Xe(e.element));
      return n == null ? {} : Lm({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function Pc(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ps(e, t) {
  const n = Pc(e);
  return Math.round(t * n) / n;
}
function Hm(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, o = E(() => {
    var B;
    return (B = Xe(n.open)) != null ? B : !0;
  }), i = E(() => Xe(n.middleware)), r = E(() => {
    var B;
    return (B = Xe(n.placement)) != null ? B : "bottom";
  }), a = E(() => {
    var B;
    return (B = Xe(n.strategy)) != null ? B : "absolute";
  }), u = E(() => {
    var B;
    return (B = Xe(n.transform)) != null ? B : !0;
  }), c = E(() => gr(e.value)), s = E(() => gr(t.value)), d = R(0), p = R(0), f = R(a.value), v = R(r.value), g = Et({}), _ = R(!1), w = E(() => {
    const B = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!s.value)
      return B;
    const L = ps(s.value, d.value), N = ps(s.value, p.value);
    return u.value ? {
      ...B,
      transform: "translate(" + L + "px, " + N + "px)",
      ...Pc(s.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: L + "px",
      top: N + "px"
    };
  });
  let y;
  function m() {
    if (c.value == null || s.value == null)
      return;
    const B = o.value;
    Nm(c.value, s.value, {
      middleware: i.value,
      placement: r.value,
      strategy: a.value
    }).then((L) => {
      d.value = L.x, p.value = L.y, f.value = L.strategy, v.value = L.placement, g.value = L.middlewareData, _.value = B !== !1;
    });
  }
  function x() {
    typeof y == "function" && (y(), y = void 0);
  }
  function P() {
    if (x(), l === void 0) {
      m();
      return;
    }
    if (c.value != null && s.value != null) {
      y = l(c.value, s.value, m);
      return;
    }
  }
  function V() {
    o.value || (_.value = !1);
  }
  return fe([i, r, a, o], m, {
    flush: "sync"
  }), fe([c, s], P, {
    flush: "sync"
  }), fe(o, V, {
    flush: "sync"
  }), hl() && Ql(x), {
    x: Yn(d),
    y: Yn(p),
    strategy: Yn(f),
    placement: Yn(v),
    middlewareData: Yn(g),
    isPositioned: Yn(_),
    floatingStyles: w,
    update: m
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
var Wm = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = wc(n.scope), { forwardRef: i, currentElement: r } = Re(), a = Hr(E(() => n.dir)), u = R(), c = R(), { width: s, height: d } = vv(c), p = E(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = E(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = E(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), g = E(() => ({
      padding: f.value,
      boundary: v.value.filter(zh),
      altBoundary: v.value.length > 0
    })), _ = E(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), w = E(() => [
      Fm({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && fs({
        ...g.value,
        ..._.value
      }),
      n.avoidCollisions && Mm({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Bm() : void 0,
        ...g.value
      }),
      !n.prioritizePosition && n.avoidCollisions && fs({
        ...g.value,
        ..._.value
      }),
      Dm({
        ...g.value,
        apply: ({ elements: H, rects: Se, availableWidth: Ee, availableHeight: He }) => {
          const { width: We, height: Te } = Se.reference, $e = H.floating.style;
          $e.setProperty("--reka-popper-available-width", `${Ee}px`), $e.setProperty("--reka-popper-available-height", `${He}px`), $e.setProperty("--reka-popper-anchor-width", `${We}px`), $e.setProperty("--reka-popper-anchor-height", `${Te}px`);
        }
      }),
      c.value && Um({
        element: c.value,
        padding: n.arrowPadding
      }),
      Wh({
        arrowWidth: s.value,
        arrowHeight: d.value,
        dir: a.value
      }),
      n.hideWhenDetached && Vm({
        strategy: "referenceHidden",
        ...g.value
      })
    ]), y = R(!1);
    Tr(() => y.value = !0), Rr(() => y.value = !1);
    const m = E(() => n.present && !y.value ? n.reference ?? o.anchor.value : void 0), { floatingStyles: x, placement: P, isPositioned: V, middlewareData: B } = Hm(m, u, {
      strategy: n.positionStrategy,
      placement: p,
      whileElementsMounted: (...H) => qm(...H, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: w
    }), L = E(() => vr(P.value)[0]), N = E(() => vr(P.value)[1]);
    Dr(() => {
      V.value && l("placed");
    });
    const M = E(() => {
      var Se;
      const H = ((Se = B.value.arrow) == null ? void 0 : Se.centerOffset) !== 0;
      return n.hideShiftedArrow && H;
    });
    Jt(() => {
      r.value && u.value && (u.value.style.zIndex = window.getComputedStyle(r.value).zIndex);
    });
    const J = E(() => x.value.position), j = E(() => x.value.left), he = E(() => x.value.top), ie = E(() => V.value ? x.value.transform : "translate(0, -200%)"), xe = E(() => x.value.willChange), ce = E(() => {
      var H, Se;
      return [(H = B.value.transformOrigin) == null ? void 0 : H.x, (Se = B.value.transformOrigin) == null ? void 0 : Se.y].join(" ");
    }), z = E(() => {
      var H;
      return !!((H = B.value.hide) != null && H.referenceHidden);
    }), $ = E(() => {
      var H;
      return ((H = B.value.arrow) == null ? void 0 : H.x) ?? 0;
    }), ee = E(() => {
      var H;
      return ((H = B.value.arrow) == null ? void 0 : H.y) ?? 0;
    });
    return Kh({
      placedSide: L,
      onArrowChange: (H) => c.value = H,
      arrowX: $,
      arrowY: ee,
      shouldHideArrow: M
    }), (H, Se) => (b(), O("div", {
      ref_key: "floatingRef",
      ref: u,
      "data-reka-popper-content-wrapper": "",
      dir: h(a),
      style: Wt({
        position: J.value,
        left: j.value,
        top: he.value,
        transform: ie.value,
        ...xe.value && { willChange: xe.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": ce.value,
        ...z.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Lr([
      n.asChild,
      n.as,
      L.value,
      N.value,
      h(a),
      h(V),
      ...Object.values(H.$attrs),
      ...n.memoDependencies
    ], () => (b(), K(h(Pe), Oe({
      key: 0,
      ref: h(i)
    }, H.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": L.value,
      "data-align": N.value,
      dir: h(a),
      style: { animation: h(V) ? void 0 : "none" }
    }), {
      default: A(() => [ae(H.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), Se, 0) : (b(), K(h(Pe), Oe({
      key: 1,
      ref: h(i)
    }, H.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": L.value,
      "data-align": N.value,
      dir: h(a),
      style: { animation: h(V) ? void 0 : "none" }
    }), {
      default: A(() => [ae(H.$slots, "default")]),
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
}), Gm = Wm, Jm = /* @__PURE__ */ ge({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = R();
    return jh({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, o) => ae(l.$slots, "default");
  }
}), Ym = Jm;
function Xm(e) {
  const t = R("inline"), n = R(!1), l = R(), o = E(() => t.value === "popper" && !n.value);
  let i;
  gc({
    suppressHighlightScroll: o,
    onHighlightScrollRequest(c) {
      i = c;
    }
  });
  function r(c, s) {
    (l.value !== c || t.value !== s) && (n.value = !1, i = void 0), l.value = c, t.value = s;
  }
  function a(c) {
    if (l.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const s = i;
    i = void 0, e.value && (s == null || s());
  }
  function u(c) {
    l.value === c && (l.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: r,
    onContentPlaced: a,
    onContentUnmount: u
  };
}
const [Wn, Zm] = /* @__PURE__ */ it("ComboboxRoot");
var Qm = /* @__PURE__ */ ge({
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
    var We, Te, $e;
    const l = e, o = n, { primitiveElement: i, currentElement: r } = On(), { multiple: a, disabled: u, ignoreFilter: c, resetSearchTermOnSelect: s, openOnFocus: d, openOnClick: p, dir: f, resetModelValueOnClear: v, highlightOnHover: g, loop: _, unmountOnHide: w } = En(l), y = Hr(f), m = /* @__PURE__ */ sn(l, "modelValue", o, {
      defaultValue: l.defaultValue ?? (a.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), x = /* @__PURE__ */ sn(l, "open", o, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), P = nc({
      open: () => x.value,
      modelValue: () => m.value
    });
    let V = !1;
    async function B(ue) {
      var Be, De;
      V = ue, x.value = ue, ee.value = "", ue ? (await Ue(), V = !1, (Be = i.value) == null || Be.highlightSelected(), N.value = !0, j.value && ((De = J.value) == null || De.focus())) : (N.value = !1, setTimeout(() => {
        !ue && l.resetSearchTermOnBlur && L.trigger();
      }, 1));
    }
    const L = /* @__PURE__ */ So(), N = R(!1), M = R(!1), J = R(), j = R(!0), he = R(), ie = E(() => {
      var ue;
      return ((ue = i.value) == null ? void 0 : ue.highlightedElement) ?? void 0;
    }), xe = Xm(x);
    fe([x, ie], ([ue], [Be]) => {
      const De = i.value;
      De && (ue ? !Be && !V && !ie.value && De.getItems().length && De.highlightSelected() : ie.value && (De.highlightedElement = null));
    });
    const ce = R(/* @__PURE__ */ new Map()), z = R(/* @__PURE__ */ new Map()), { contains: $ } = Jp({ sensitivity: "base" }), ee = R(""), H = E((ue) => {
      if (!ee.value || l.ignoreFilter || M.value) return {
        count: ce.value.size,
        items: (ue == null ? void 0 : ue.items) ?? /* @__PURE__ */ new Map(),
        groups: (ue == null ? void 0 : ue.groups) ?? new Set(z.value.keys())
      };
      let Be = 0;
      const De = /* @__PURE__ */ new Map(), Qe = /* @__PURE__ */ new Set();
      for (const [lt, C] of ce.value) {
        const S = $(C, ee.value);
        De.set(lt, S ? 1 : 0), S && Be++;
      }
      for (const [lt, C] of z.value) for (const S of C) if (De.get(S) > 0) {
        Qe.add(lt);
        break;
      }
      return {
        count: Be,
        items: De,
        groups: Qe
      };
    });
    function Se() {
      const ue = l.clearValue ? l.clearValue() : null;
      return a.value ? Array.isArray(ue) ? ue : [] : ue;
    }
    const Ee = ot();
    Ze(() => {
      var ue, Be, De;
      Ee != null && Ee.exposed && (Ee.exposed.highlightItem = (ue = i.value) == null ? void 0 : ue.highlightItem, Ee.exposed.highlightFirstItem = (Be = i.value) == null ? void 0 : Be.highlightFirstItem, Ee.exposed.highlightSelected = (De = i.value) == null ? void 0 : De.highlightSelected);
    }), t({
      filtered: H,
      highlightedElement: ie,
      highlightItem: (We = i.value) == null ? void 0 : We.highlightItem,
      highlightFirstItem: (Te = i.value) == null ? void 0 : Te.highlightFirstItem,
      highlightSelected: ($e = i.value) == null ? void 0 : $e.highlightSelected
    });
    const He = Zm(Zu({
      modelValue: m,
      multiple: a,
      disabled: u,
      open: x,
      onOpenChange: B,
      ...xe,
      contentId: "",
      isUserInputted: N,
      isVirtual: M,
      inputElement: J,
      highlightedElement: ie,
      onInputElementChange: (ue) => J.value = ue,
      focusInputOnOpen: j,
      triggerElement: he,
      onTriggerElementChange: (ue) => he.value = ue,
      parentElement: r,
      resetSearchTermOnSelect: s,
      onResetSearchTerm: L.on,
      allItems: ce,
      allGroups: z,
      filterSearch: ee,
      filterState: H,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: p,
      resetModelValueOnClear: v,
      getClearValue: Se,
      unmountOnHide: w
    }, ["contentId"]));
    return yl("combobox", He, l, r), (ue, Be) => (b(), K(h(Ym), { scope: "combobox" }, {
      default: A(() => [U(h(Eh), Oe({
        ref_key: "primitiveElement",
        ref: i
      }, ue.$attrs, {
        modelValue: h(m),
        "onUpdate:modelValue": Be[0] || (Be[0] = (De) => nt(m) ? m.value = De : null),
        style: { pointerEvents: h(x) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: h(y),
        multiple: h(a),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: h(u),
        "highlight-on-hover": h(g),
        loop: h(_),
        by: l.by,
        onInvalid: Be[1] || (Be[1] = (De) => o("invalid", De)),
        onHighlight: Be[2] || (Be[2] = (De) => o("highlight", De))
      }), {
        default: A(() => [ae(ue.$slots, "default", Hn(An(h(P)())))]),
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
}), eg = Qm, tg = /* @__PURE__ */ ge({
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
    return (n, l) => (b(), K(h(Hh), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: A(() => [U(h(Pe), Oe({
        ref: h(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: A(() => [ae(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), ng = tg;
const [Lw, lg] = /* @__PURE__ */ it("ComboboxContent");
var og = /* @__PURE__ */ ge({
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
    fe(o, (y) => i.onContentPositionChange(r, y), { immediate: !0 });
    const a = E(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: u, currentElement: c } = Re();
    Qu(i, c), ec(i, c);
    const s = Ur(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([y, m]) => s.value = y && m), Yp();
    const d = E(() => {
      if (n.position === "popper") {
        const { present: y, layerPresent: m, ...x } = n;
        return x;
      } else return {};
    }), p = Hu(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    lg({ position: o });
    const v = R(!1);
    Ze(() => {
      var y;
      i.inputElement.value && (v.value = ((y = c.value) == null ? void 0 : y.contains(i.inputElement.value)) ?? !1, n.present && v.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), fe(() => n.present, async (y, m) => {
      var P, V;
      if (y) {
        !m && v.value && (await Ue(), n.present && i.focusInputOnOpen.value && ((P = i.inputElement.value) == null || P.focus()));
        return;
      }
      if (!m) return;
      const x = et();
      !x || !((V = c.value) != null && V.contains(x)) || (await Ue(), gt(i.triggerElement.value));
    }), At(() => {
      i.onContentUnmount(r);
      const y = et();
      v.value && (!y || y === document.body) && gt(i.triggerElement.value);
    });
    function g(y) {
      var P, V;
      if ((P = i.parentElement.value) != null && P.contains(y)) return !0;
      const m = y instanceof Element ? y.closest("label") : null, x = m == null ? void 0 : m.control;
      return !!x && !!((V = i.parentElement.value) != null && V.contains(x));
    }
    const _ = [], w = { placed: () => i.onContentPlaced(r) };
    return (y, m) => (b(), K(h(Ph), { "as-child": "" }, {
      default: A(() => [U(h(ac), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: m[5] || (m[5] = Je(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: m[6] || (m[6] = Je(() => {
        }, ["prevent"]))
      }, {
        default: A(() => [U(h(rc), {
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
          default: A(() => [(b(), K(ai(h(o) === "popper" ? h(Gm) : h(Pe)), Oe({
            ...y.$attrs,
            ...h(p)
          }, {
            id: h(i).contentId,
            ref: h(u),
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
          }, Kd(h(o) === "popper" ? w : {})), {
            default: A(() => [ae(y.$slots, "default")]),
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
}), ig = og, rg = /* @__PURE__ */ ge({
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
    const n = e, o = ov(n, t), { forwardRef: i } = Re(), r = Wn();
    zu(r, si(), void 0, "content"), r.contentId || (r.contentId = un(void 0, "reka-combobox-content"));
    const a = E(() => r.open.value || !!n.forceMount);
    return (u, c) => (b(), K(h(lo), {
      present: e.forceMount || h(r).open.value,
      "force-mount": e.forceMount || !h(r).unmountOnHide.value
    }, {
      default: A(({ present: s }) => [wt(U(ig, Oe({
        ...h(o),
        ...u.$attrs
      }, {
        ref: h(i),
        present: h(r).unmountOnHide.value || s,
        "layer-present": (h(r).unmountOnHide.value || s) && a.value
      }), {
        default: A(() => [ae(u.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[It, h(r).unmountOnHide.value || s]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), ag = rg;
const [$c, sg] = /* @__PURE__ */ it("ComboboxGroup");
var ug = /* @__PURE__ */ ge({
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
    const t = e, n = un(void 0, "reka-combobox-group"), l = Wn(), o = E(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), i = sg({
      id: n,
      labelId: ""
    });
    return Ze(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), At(() => {
      l.allGroups.value.delete(n);
    }), (r, a) => (b(), K(h(qh), Oe({
      id: h(n),
      "aria-labelledby": h(i).labelId
    }, t, { hidden: o.value ? void 0 : !0 }), {
      default: A(() => [ae(r.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), cg = ug, dg = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = Wn(), i = tc(o), r = gi(), { primitiveElement: a, currentElement: u } = On(), c = /* @__PURE__ */ sn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (N) => o.focusInputOnOpen.value = N, { immediate: !0 }), Ze(() => {
      u.value && o.onInputElementChange(u.value);
    });
    let s;
    const { isComposing: d, shouldDeferInput: p, handleCompositionStart: f, handleCompositionUpdate: v, handleCompositionEnd: g } = Nu((N) => {
      const M = N.target;
      M && (N.data !== "" || M.value !== s) && w(M.value);
    });
    function _(N) {
      d.value || (N.preventDefault(), o.open.value || o.onOpenChange(!0));
    }
    function w(N) {
      s = void 0, o.open.value ? o.filterSearch.value = N : (o.onOpenChange(!0), Ue(() => {
        N && (o.filterSearch.value = N, r.highlightFirstItem());
      }));
    }
    function y(N) {
      p.value || w(N.target.value);
    }
    function m() {
      o.openOnFocus.value && !o.open.value && o.onOpenChange(!0);
    }
    function x(N) {
      var he, ie;
      if (!o.open.value) return;
      const M = N.relatedTarget;
      if (!M) return;
      const J = (he = o.parentElement.value) == null ? void 0 : he.contains(M), j = (ie = document.getElementById(o.contentId)) == null ? void 0 : ie.contains(M);
      !J && !j && requestAnimationFrame(() => {
        var z, $;
        if (!o.open.value) return;
        const xe = document.activeElement;
        !((z = o.parentElement.value) != null && z.contains(xe)) && !(($ = document.getElementById(o.contentId)) != null && $.contains(xe)) && o.onOpenChange(!1);
      });
    }
    function P() {
      o.openOnClick.value && !o.open.value && o.onOpenChange(!0);
    }
    function V() {
      const N = o.modelValue.value;
      return n.displayValue ? n.displayValue(N) : !o.multiple.value && N != null && typeof N != "object" ? N.toString() : "";
    }
    const B = E(() => {
      if (o.resetSearchTermOnSelect.value && !o.isUserInputted.value) return V();
    });
    function L(N = V()) {
      s = N, c.value = N, Ue(() => {
        c.value = c.value;
      });
    }
    return o.onResetSearchTerm(() => {
      L();
    }), fe(o.modelValue, () => {
      !d.value && B.value !== void 0 && L(B.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([B, d], ([N, M]) => {
      M || N === void 0 || s === void 0 || N !== s && c.value === s && L(N);
    }), fe(o.filterState, (N, M) => {
      !o.isVirtual.value && M.count === 0 && r.highlightFirstItem();
    }), (N, M) => {
      var J;
      return b(), K(h(Ih), {
        ref_key: "primitiveElement",
        ref: a,
        modelValue: h(c),
        "onUpdate:modelValue": M[0] || (M[0] = (j) => nt(c) ? c.value = j : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": h(o).open.value,
        "aria-controls": h(o).open.value ? h(i) : void 0,
        "aria-activedescendant": h(o).open.value ? (J = h(r).highlightedElement.value) == null ? void 0 : J.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: P,
        onInput: y,
        onKeydown: vt(_, ["down", "up"]),
        onFocus: m,
        onBlur: x,
        onCompositionstart: h(f),
        onCompositionupdate: h(v),
        onCompositionend: h(g)
      }, {
        default: A(() => [ae(N.$slots, "default")]),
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
}), fg = dg, pg = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = un(void 0, "reka-combobox-item"), i = Wn(), r = $c(null), { primitiveElement: a, currentElement: u } = On();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = E(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const s = i.filterState.value.items.get(o);
        return s === void 0 ? !0 : s > 0;
      }
    });
    return Ze(() => {
      var d, p, f;
      i.allItems.value.set(o, n.textValue || ((d = u.value) == null ? void 0 : d.textContent) || ((p = u.value) == null ? void 0 : p.innerText));
      const s = r == null ? void 0 : r.id;
      s && (i.allGroups.value.has(s) ? (f = i.allGroups.value.get(s)) == null || f.add(o) : i.allGroups.value.set(s, /* @__PURE__ */ new Set([o])));
    }), At(() => {
      var s;
      i.allItems.value.delete(o), r != null && r.id && ((s = i.allGroups.value.get(r.id)) == null || s.delete(o));
    }), (s, d) => c.value ? Lr([
      c.value,
      h(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(s.$attrs)
    ], () => (b(), K(h(Lh), Oe({ key: 0 }, n, {
      id: h(o),
      ref_key: "primitiveElement",
      ref: a,
      disabled: h(i).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (p) => {
        var f;
        l("select", p), !p.defaultPrevented && (!h(i).multiple.value && !e.disabled && !h(i).disabled.value ? (p.preventDefault(), h(i).onOpenChange(!1), h(i).modelValue.value = n.value) : h(i).multiple.value && ((f = h(i).inputElement.value) == null || f.focus()));
      })
    }), {
      default: A((p) => [ae(s.$slots, "default", Hn(An(p)), () => [_e(Q(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : Z("v-if", !0);
  }
}), vg = pg, hg = /* @__PURE__ */ ge({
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
    return (n, l) => (b(), K(h(Nh), Hn(An(t)), {
      default: A(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), mg = hg, gg = /* @__PURE__ */ ge({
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
    const n = $c({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = un(void 0, "reka-combobox-group-label")), Yu(n, "labelId"), (l, o) => (b(), K(h(Pe), Oe(t, { id: h(n).labelId }), {
      default: A(() => [ae(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), yg = gg, bg = /* @__PURE__ */ ge({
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
    return (n, l) => (b(), K(h(dc), Hn(An(t)), {
      default: A(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), wg = bg, _g = /* @__PURE__ */ ge({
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
    const t = e, n = zn(), { forwardRef: l, currentElement: o } = Re(), i = Wn(), r = tc(i), a = E(() => t.disabled || i.disabled.value || !1);
    Ze(() => {
      o.value && i.onTriggerElementChange(o.value);
    });
    function u(c) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (c.preventDefault(), i.inputElement.value.focus());
    }
    return (c, s) => (b(), K(h(Pe), Oe(t, {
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
      onClick: s[0] || (s[0] = (d) => h(i).onOpenChange(!h(i).open.value)),
      onKeydown: vt(u, ["down", "up"])
    }), {
      default: A(() => [ae(c.$slots, "default")]),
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
  const t = gl({ nonce: R() });
  return E(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var Sg = /* @__PURE__ */ ge({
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
    const t = e, { forwardRef: n } = Re(), { nonce: l } = En(t), o = xg(l), i = Wn();
    return (r, a) => (b(), O(de, null, [U(h(Pe), Oe({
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
      default: A(() => [ae(r.$slots, "default")]),
      _: 3
    }, 16, ["style"]), U(h(Pe), {
      as: "style",
      nonce: h(o)
    }, {
      default: A(() => [...a[0] || (a[0] = [_e(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), kg = Sg;
const [Og, Bw] = /* @__PURE__ */ it("CheckboxGroupRoot"), [Eg, Nw] = /* @__PURE__ */ it("FieldRoot");
var Ag = /* @__PURE__ */ ge({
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
    return Re(), (n, l) => (b(), K(h(Pe), Oe(t, { onMousedown: l[0] || (l[0] = (o) => {
      !o.defaultPrevented && o.detail > 1 && o.preventDefault();
    }) }), {
      default: A(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Pg = Ag;
function la(e) {
  return e === "indeterminate";
}
function Ic(e) {
  return la(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Rc(e, t) {
  let n = 0;
  for (const l of e) gn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function $g(e, t, n, l) {
  const o = e.filter((r) => !n(r)), i = t.filter((r) => !gn(o, r));
  if (Rc(e, t) !== !0) {
    const r = [...t];
    for (const a of o) {
      if (!Dn(l) && r.length >= l) break;
      gn(r, a) || r.push(a);
    }
    if (r.length !== t.length) return r;
  }
  return i;
}
function Tc(e, t, n) {
  const l = e.modelValue !== void 0;
  let o = !1;
  const i = /* @__PURE__ */ sn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !o
  });
  return l ? i : (fe(i, (r) => {
    o = !1, e.modelValue !== void 0 && Ie(r) !== Ie(e.modelValue) && (o = !0, i.value = e.modelValue);
  }, { flush: "post" }), E({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (r) => i.value = r
  }));
}
const [Ig, Rg] = /* @__PURE__ */ it("CheckboxRoot");
let Tg = 0;
var qg = /* @__PURE__ */ ge({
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
    const n = e, l = t, { forwardRef: o, currentElement: i } = Re(), r = Og(null), a = E(() => !!(r && n.parent)), u = () => !!(r != null && r.allValues.value && !n.parent), c = Et(u() ? un(void 0, "reka-checkbox") : void 0), s = Eg(null), d = Tc(n, l, n.defaultValue ?? n.falseValue), p = E(() => {
      const z = r == null ? void 0 : r.max.value;
      if (Dn(z) || a.value) return !1;
      const $ = r.modelValue.value ?? [];
      return !gn($, n.value) && $.length >= z;
    }), f = E(() => !!(r != null && r.disabled.value || n.disabled || s != null && s.disabled.value)), v = E(() => f.value || p.value), g = { value: !!s && !r }, _ = E(() => n.id ?? (g.value ? s == null ? void 0 : s.fieldId.value : c.value)), w = E(() => n.name ?? (s == null ? void 0 : s.name.value)), y = E(() => s ? n.required || s.required.value : n.required), m = E(() => wn(d.value, n.trueValue)), x = E(() => Dn(r == null ? void 0 : r.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : m.value : a.value ? Rc(r.allValues.value ?? [], r.modelValue.value) : gn(r.modelValue.value, n.value));
    function P(z) {
      if (v.value) return;
      const $ = typeof z == "boolean" ? z : void 0;
      if ($ !== void 0 && x.value === $) return;
      const ee = $ ?? x.value !== !0;
      if (Dn(r == null ? void 0 : r.modelValue.value))
        d.value === "indeterminate" ? d.value = $ === !1 ? n.falseValue : n.trueValue : d.value = m.value ? n.falseValue : n.trueValue;
      else {
        let H = [...r.modelValue.value || []];
        if (a.value) {
          const Se = ie().filter((Te) => Te.disabled()), Ee = (Te) => Se.some(($e) => wn($e.value(), Te)), He = r.allValues.value ?? [], We = $g(He, H, Ee, r.max.value);
          if ($ === !0 && We.length <= H.length) return;
          H = $ === !1 && x.value !== !0 ? H.filter((Te) => Ee(Te) || !gn(He, Te)) : We;
        } else if (gn(H, n.value)) {
          const Se = H.findIndex((Ee) => wn(Ee, n.value));
          H.splice(Se, 1);
        } else H.push(n.value);
        r.modelValue.value = H;
      }
      g.value && (s == null || s.handleControlInput({ value: ee }));
    }
    g.value && fe(x, (z) => {
      s == null || s.reportControlState({ filled: z === !0 });
    });
    const V = Kr(i), B = Ku(), L = si(), N = E(() => {
      var z;
      if (!L["aria-label"])
        return _.value && i.value ? (z = document.querySelector(`[for="${_.value}"]`)) == null ? void 0 : z.innerText : void 0;
    });
    function M() {
      const z = ($, ee) => [$, ee].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": z(L["aria-labelledby"], g.value ? s == null ? void 0 : s.labelId.value : void 0),
        "aria-describedby": z(L["aria-describedby"], s == null ? void 0 : s.describedBy.value),
        "aria-invalid": L["aria-invalid"] ?? ((s == null ? void 0 : s.invalid.value) || void 0)
      };
    }
    function J() {
      s == null || s.handleControlFocus();
    }
    function j() {
      g.value ? s == null || s.handleControlBlur() : s == null || s.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let he;
    Ze(() => {
      g.value && (he = s == null ? void 0 : s.registerControl({
        id: () => _.value,
        element: () => i.value,
        getValue: () => x.value,
        required: () => n.required,
        isFilled: (z) => z === !0
      }));
    }), qt(() => he == null ? void 0 : he());
    function ie() {
      const z = r.allValues.value ?? [];
      return [...r.items].filter(($) => gn(z, $.value()));
    }
    const xe = E(() => a.value && ie().map((z) => z.id()).filter(Boolean).join(" ") || void 0);
    if (r) {
      const z = r.items, $ = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => _.value
      };
      let ee = c.value;
      Ze(() => {
        u() && z.add($);
      }), fe(u, (H) => {
        H ? (ee ?? (ee = `reka-checkbox-late-${++Tg}`), c.value = ee, z.add($)) : (c.value = void 0, z.delete($));
      }), qt(() => z.delete($));
    }
    const ce = Rg({
      disabled: f,
      state: x
    });
    return yl("checkbox", ce, n, i, P), (z, $) => {
      var ee, H, Se;
      return b(), O(de, null, [(b(), K(ai((ee = h(r)) != null && ee.rovingFocus.value ? h(r).RovingFocusItem : h(Pe)), Oe({
        ...(H = h(s)) == null ? void 0 : H.dataAttributes.value,
        "aria-controls": xe.value,
        ...z.$attrs,
        ...h(B),
        ...M()
      }, {
        id: _.value,
        ref: h(o),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": h(la)(x.value) ? "mixed" : x.value,
        "aria-required": y.value,
        "aria-label": z.$attrs["aria-label"] || N.value,
        "data-state": h(Ic)(x.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: h(Pn)(f.value, n.as, n.asChild),
        focusable: (Se = h(r)) != null && Se.rovingFocus.value ? !f.value : void 0,
        onKeydown: vt(Je(() => {
        }, ["prevent"]), ["enter"]),
        onClick: P,
        onFocus: J,
        onBlur: j
      }), {
        default: A(() => [ae(z.$slots, "default", {
          modelValue: h(d),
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
      ])), !h(r) && w.value && h(V) ? (b(), K(h(Gr), Oe({
        key: 0,
        type: "checkbox",
        checked: !!x.value,
        name: w.value,
        value: e.value,
        disabled: f.value,
        required: y.value
      }, h(B)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Z("v-if", !0)], 64);
    };
  }
}), qc = qg, Fg = /* @__PURE__ */ ge({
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
    const { forwardRef: t } = Re(), n = Ig();
    return (l, o) => (b(), K(h(lo), { present: e.forceMount || h(la)(h(n).state.value) || h(n).state.value === !0 }, {
      default: A(() => [U(h(Pe), Oe({
        ref: h(t),
        "data-state": h(Ic)(h(n).state.value),
        "data-disabled": h(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: A(() => [ae(l.$slots, "default")]),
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
}), Fc = Fg, Mg = /* @__PURE__ */ ge({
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
    const t = e, { forwardRef: n, currentElement: l } = Re(), o = R(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', r = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function a() {
      var p;
      const u = l.value;
      if (!u || typeof u.matches != "function") {
        o.value = !1;
        return;
      }
      const c = ((p = u.textContent) == null ? void 0 : p.trim()) ?? "", s = u.matches(r) || !!u.querySelector(r), d = u.matches(i) || !!u.querySelector(i);
      o.value = !s && !d && (c === "" || c === "…" || c === "...");
    }
    return Ze(a), Rp(l, a, {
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
    }), (u, c) => (b(), K(h(Pe), Oe(t, {
      ref: h(n),
      "data-type": "ellipsis",
      "aria-hidden": o.value ? !0 : void 0
    }), {
      default: A(() => [ae(u.$slots, "default", {}, () => [c[0] || (c[0] = _e("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Dg = Mg;
const [_l, Vg] = /* @__PURE__ */ it("PaginationRoot");
var Lg = /* @__PURE__ */ ge({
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
    const n = e, l = t, o = zn(), i = si(), r = E(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? o("paginationLabel") : void 0), { siblingCount: a, disabled: u, showEdges: c } = En(n);
    Re();
    let s;
    const d = /* @__PURE__ */ sn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== s
    }), p = E(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = E({
      get: () => n.clampPage ? qi(d.value, 1, p.value) : d.value,
      set(v) {
        d.value = qi(v, 1, p.value);
      }
    });
    return fe([
      () => n.clampPage,
      d,
      p
    ], ([v, g, _]) => {
      const w = qi(g, 1, _);
      !v || g === w || (s = w, l("update:page", w), d.value = w, Ue(() => s = void 0));
    }, { immediate: !0 }), Vg({
      page: f,
      onPageChange(v) {
        f.value = v;
      },
      pageCount: p,
      siblingCount: a,
      disabled: u,
      showEdges: c
    }), (v, g) => (b(), K(h(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": r.value
    }, {
      default: A(() => [ae(v.$slots, "default", {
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
}), Bg = Lg, Ng = /* @__PURE__ */ ge({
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
    Re();
    const o = E(() => l.page.value === 1 || l.disabled.value);
    return (i, r) => (b(), K(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(1))
    }), {
      default: A(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = _e("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), jg = Ng, Ug = /* @__PURE__ */ ge({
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
    Re();
    const o = E(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (i, r) => (b(), K(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).pageCount.value))
    }), {
      default: A(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = _e("Last page", -1))])]),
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
    const c = Math.min(2 * n + 5, t) - 2, s = r > 3 && Math.abs(i - c - 1 + 1) > 2 && Math.abs(r - 1) > 2, d = a < i - 2 && Math.abs(i - c) > 2 && Math.abs(i - a) > 2;
    if (!s && d)
      return [
        ...vn(1, c),
        ho,
        i
      ];
    if (s && !d) {
      const f = vn(i - c + 1, i);
      return [
        1,
        ho,
        ...f
      ];
    }
    if (s && d) {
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
    const u = n * 2 + 1;
    return t < u ? vn(1, i) : e <= n + 1 ? vn(1, u) : t - e <= n ? vn(t - u + 1, i) : vn(r, a);
  }
}
var Wg = /* @__PURE__ */ ge({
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
    const n = _l(), l = E(() => Kg(zg(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (o, i) => (b(), K(h(Pe), Hn(An(t)), {
      default: A(() => [ae(o.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), Gg = Wg, Jg = /* @__PURE__ */ ge({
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
    Re();
    const l = _l(), o = E(() => l.page.value === t.value), i = E(() => l.disabled.value);
    return (r, a) => (b(), K(h(Pe), Oe(t, {
      "data-type": "page",
      "aria-label": h(n)("paginationPage", { page: e.value }),
      "aria-current": o.value ? "page" : void 0,
      "data-selected": o.value ? "true" : void 0,
      disabled: h(Pn)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (u) => !i.value && h(l).onPageChange(e.value))
    }), {
      default: A(() => [ae(r.$slots, "default", {}, () => [_e(Q(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Yg = Jg, Xg = /* @__PURE__ */ ge({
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
    Re();
    const l = _l(), o = E(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (i, r) => (b(), K(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value + 1))
    }), {
      default: A(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = _e("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Zg = Xg, Qg = /* @__PURE__ */ ge({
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
    Re();
    const l = _l(), o = E(() => l.page.value <= 1 || l.disabled.value);
    return (i, r) => (b(), K(h(Pe), Oe(t, {
      "aria-label": h(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: h(Pn)(o.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !o.value && h(l).onPageChange(h(l).page.value - 1))
    }), {
      default: A(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = _e("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ey = Qg;
const Xl = 100, [ty, ny] = /* @__PURE__ */ it("ProgressRoot"), Go = (e) => typeof e == "number";
function ly(e, t) {
  return Dn(e) || Go(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Xl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function oy(e) {
  return Go(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Xl}\`.`), Xl);
}
var iy = /* @__PURE__ */ ge({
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
      default: (e, t) => Go(e) ? `${Math.round(e / t * Xl)}%` : void 0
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
    const o = /* @__PURE__ */ sn(n, "modelValue", l), i = E(() => oy(n.max)), r = E(() => ly(o.value, i.value));
    Jt(() => {
      i.value !== n.max && l("update:max", i.value);
    }), Dr(() => {
      r.value !== o.value && (o.value = r.value);
    });
    const a = E(() => Dn(r.value) ? "indeterminate" : r.value === i.value ? "complete" : "loading");
    return ny({
      modelValue: r,
      max: i,
      progressState: a
    }), (u, c) => {
      var s;
      return b(), K(h(Pe), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": i.value,
        "aria-valuemin": 0,
        "aria-valuenow": Go(r.value) ? r.value : void 0,
        "aria-valuetext": (s = e.getValueText) == null ? void 0 : s.call(e, r.value, i.value),
        "aria-label": e.getValueLabel(r.value, i.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": r.value ?? void 0,
        "data-max": i.value
      }, {
        default: A(() => [ae(u.$slots, "default", { modelValue: r.value })]),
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
}), ry = iy, ay = /* @__PURE__ */ ge({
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
    return Re(), (l, o) => {
      var i;
      return b(), K(h(Pe), Oe(t, {
        "data-state": h(n).progressState.value,
        "data-value": ((i = h(n).modelValue) == null ? void 0 : i.value) ?? void 0,
        "data-max": h(n).max.value
      }), {
        default: A(() => [ae(l.$slots, "default")]),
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
var dy = /* @__PURE__ */ ge({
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
    const n = e, l = t, { disabled: o } = En(n), i = Tc(n, l, n.defaultValue ?? n.falseValue), r = E(() => i.value === n.trueValue);
    function a() {
      o.value || (i.value = r.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: u, currentElement: c } = Re(), s = Kr(c), d = Ku(), p = E(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), f = cy({
      checked: r,
      toggleCheck: a,
      disabled: o
    });
    return yl("switch", f, n, c), (v, g) => (b(), O(de, null, [U(h(Pe), Oe({
      id: e.id,
      ref: h(u),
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
      onKeydown: vt(Je(a, ["prevent"]), ["enter"])
    }), {
      default: A(() => [ae(v.$slots, "default", {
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
    ]), h(s) && e.name ? (b(), K(h(Gr), Oe({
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
    ])) : Z("v-if", !0)], 64));
  }
}), fy = dy, py = /* @__PURE__ */ ge({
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
    return Re(), (n, l) => (b(), K(h(Pe), {
      "data-state": h(t).checked.value ? "checked" : "unchecked",
      "data-disabled": h(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: A(() => [ae(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), vy = py;
const Ui = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), hy = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], my = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ge = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: Ui.tone },
    variant: { default: Ui.variant },
    size: { default: Ui.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (b(), O("button", {
      type: e.type,
      class: tt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (b(), O("span", my)) : ae(t.$slots, "icon", { key: 1 }),
      ae(t.$slots, "default")
    ], 10, hy));
  }
}, gy = ["width", "height"], yy = ["innerHTML"], by = ["href"], je = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = bn("carvanak-icons", typeof icons > "u" ? null : icons);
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
      }, null, 8, yy)) : (b(), O("use", {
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
    return (n, l) => (b(), O("label", wy, [
      e.kind === "switch" ? (b(), K(h(fy), Oe({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (o) => t.value = o)
      }, n.$attrs), {
        default: A(() => [
          U(h(vy))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (b(), K(h(qc), Oe({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (o) => t.value = o)
      }), {
        default: A(() => [
          U(h(Fc), null, {
            default: A(() => [
              e.mixed ? (b(), O("span", _y, "−")) : (b(), K(je, {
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
}, Mc = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (b(), O("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ae(t.$slots, "icon", {}, () => [
        (b(), O("svg", Sy, [
          n[1] || (n[1] = kf('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          T("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = T("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (b(), O("path", Oy)) : (b(), O("path", Ey))
          ], 8, ky)
        ]))
      ]),
      T("strong", null, Q(e.title), 1),
      ae(t.$slots, "default")
    ], 8, xy));
  }
}, Ay = ["multiple", "accept"], Py = { key: 0 }, $y = { key: 1 }, Iy = {
  key: 0,
  role: "alert"
}, Ry = ["data-state"], Ty = ["src", "onError"], qy = { class: "between" }, Fy = { role: "status" }, My = { dir: "ltr" }, Dy = {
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
    automatic: { type: Boolean, default: Ri.automatic },
    maxFiles: { type: Number, default: Ri.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: Ri.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, l = t, o = R([]), i = R(), r = R(!1), a = R(!1), u = R([]);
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
      if (r.value = !1, u.value = [], n.single && w.length > 1) {
        u.value = ["یک فایل انتخاب کنید"], i.value.value = "";
        return;
      }
      for (const y of w) {
        const m = y.name.lastIndexOf("."), P = (n.extensions ? m > 0 && n.extensions.split(",").includes(y.name.slice(m).toLowerCase()) : d.includes(y.type)) ? y.size ? y.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : o.value.some(
          (V) => V.file.name === y.name && V.file.size === y.size && V.file.lastModified === y.lastModified
        ) ? "فایل تکراری است" : !n.automatic && o.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (P) {
          u.value.push(y.name + " · " + P);
          continue;
        }
        if (n.single) for (const V of o.value) v(V);
        o.value.push({
          id: ++c,
          file: y,
          url: !n.single && y.type.startsWith("image/") ? URL.createObjectURL(y) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && g(o.value.at(-1));
      }
      i.value.value = "";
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
    const _ = n.preview && setInterval(() => {
      for (const w of o.value)
        if (w.state === "sending") {
          if (a.value && w.percent >= 30) {
            w.state = "failed", a.value = !1;
            continue;
          }
          w.percent = Math.min(w.percent + 5, 100), w.percent === 100 && (w.state = "done", l("complete", w.file, w.destination));
        }
    }, 180);
    return At(() => {
      clearInterval(_), o.value.forEach((w) => {
        var y;
        (y = w.controller) == null || y.abort(), w.url && URL.revokeObjectURL(w.url);
      });
    }), (w, y) => (b(), O("div", {
      class: tt(["upload-demo", { single: e.single }])
    }, [
      T("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: i,
        accept: e.extensions || d.join(","),
        onChange: y[0] || (y[0] = (m) => p(m.target.files))
      }, null, 40, Ay),
      T("button", {
        type: "button",
        class: tt(["upload-zone", { over: r.value }]),
        onClick: y[1] || (y[1] = (m) => i.value.click()),
        onDragover: y[2] || (y[2] = Je((m) => r.value = !0, ["prevent"])),
        onDragleave: y[3] || (y[3] = (m) => r.value = !1),
        onDrop: y[4] || (y[4] = Je((m) => p(m.dataTransfer.files), ["prevent"]))
      }, [
        U(Mc, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (b(), O("small", Py, "هر فایل تا " + Q(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (b(), O("small", $y, "تا " + Q(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + Q(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      u.value.length ? (b(), O("div", Iy, [
        (b(!0), O(de, null, Ve(u.value, (m, x) => (b(), O("p", { key: x }, [
          T("bdi", null, Q(m), 1)
        ]))), 128))
      ])) : Z("", !0),
      (b(!0), O(de, null, Ve(o.value, (m) => (b(), O("article", {
        key: m.id,
        "data-state": m.state
      }, [
        m.url ? (b(), O("img", {
          key: 0,
          src: m.url,
          alt: "",
          onError: (x) => f(m)
        }, null, 40, Ty)) : (b(), K(je, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        T("div", null, [
          T("bdi", null, Q(m.file.name), 1),
          U(h(ry), {
            "model-value": m.percent,
            "aria-label": m.file.name
          }, {
            default: A(() => [
              U(h(sy), {
                style: Wt({ width: m.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          T("div", qy, [
            T("small", Fy, Q(s[m.state]) + " · " + Q(m.percent.toLocaleString("fa")) + "٪", 1),
            T("small", My, Q(m.file.size >= 1048576 ? (m.file.size / 1048576).toFixed(1) + "M" : Math.ceil(m.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? Z("", !0) : (b(), O("div", Dy, [
          m.state === "sending" ? (b(), K(Ge, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (x) => {
              var P;
              (P = m.controller) == null || P.abort(), m.state = "paused";
            }
          }, {
            default: A(() => [...y[6] || (y[6] = [
              _e("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : m.state !== "done" ? (b(), K(Ge, {
            key: 1,
            size: "sm",
            onClick: (x) => g(m)
          }, {
            default: A(() => [
              _e(Q({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[m.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : Z("", !0),
          ["paused", "sending"].includes(m.state) ? (b(), K(Ge, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (x) => {
              var P;
              (P = m.controller) == null || P.abort(), m.state = "cancelled", m.percent = 0;
            }
          }, {
            default: A(() => [...y[7] || (y[7] = [
              _e("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (b(), K(Ge, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + m.file.name,
            onClick: (x) => v(m)
          }, {
            icon: A(() => [
              U(je, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, Ry))), 128)),
      e.preview && !e.automatic ? (b(), K(Cy, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": y[5] || (y[5] = (m) => a.value = m)
      }, {
        default: A(() => [...y[8] || (y[8] = [
          _e("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : Z("", !0),
      e.automatic && o.value.some((m) => m.state === "sending") ? (b(), O("small", Vy, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : Z("", !0),
      e.preview && !e.automatic ? (b(), O("small", Ly, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : Z("", !0)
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
}, oa = {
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
    const n = e, l = R(), o = R(document.documentElement.dir || "rtl"), i = R(!1), r = R(!1);
    Ze(() => {
      var w, y, m, x;
      o.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!((y = (w = l.value) == null ? void 0 : w.$el) != null && y.closest(".page-size")), r.value = !!((x = (m = l.value) == null ? void 0 : m.$el) != null && x.closest("dialog"));
    });
    const a = Ft(e, "modelValue"), u = t, c = R(""), s = E(
      () => n.options.map(
        (w) => typeof w == "string" ? { label: w, value: w } : w
      )
    ), d = E(
      () => n.multiple ? a.value ?? [] : [a.value]
    ), p = E(() => {
      const w = /* @__PURE__ */ new Map();
      for (const y of s.value) {
        if (!Fn(y.label).includes(Fn(c.value))) continue;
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
    function _() {
      n.multiple && !c.value && v(d.value.slice(0, -1));
    }
    return (w, y) => (b(), O(de, null, [
      e.showLabel ? (b(), O("span", Ny, Q(e.label), 1)) : Z("", !0),
      U(h(eg), {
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
        default: A(() => [
          U(h(ng), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: A(() => [
              e.multiple ? (b(!0), O(de, { key: 0 }, Ve(d.value, (m) => (b(), O("button", {
                key: m,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Je((x) => v(d.value.filter((P) => P !== m)), ["stop"])
              }, Q(f(m)) + " × ", 9, jy))), 128)) : Z("", !0),
              U(h(fg), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: y[0] || (y[0] = (m) => g(m.target.value)),
                onKeydown: vt(_, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((m) => m != null) ? (b(), O("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: y[1] || (y[1] = Je((m) => v(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, Uy)) : Z("", !0),
              U(h(Cg), { "aria-label": "گزینه‌ها" }, {
                default: A(() => [
                  U(je, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          U(h(wg), { disabled: r.value }, {
            default: A(() => [
              U(h(ag), {
                class: tt(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: o.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: A(() => [
                  U(h(kg), null, {
                    default: A(() => [
                      e.loading ? (b(), O("p", Hy, "در حال بارگذاری…")) : p.value.length ? (b(!0), O(de, { key: 2 }, Ve(p.value, ([m, x]) => (b(), K(h(cg), { key: m }, {
                        default: A(() => [
                          m ? (b(), K(h(yg), { key: 0 }, {
                            default: A(() => [
                              _e(Q(m), 1)
                            ]),
                            _: 2
                          }, 1024)) : Z("", !0),
                          (b(!0), O(de, null, Ve(x, (P) => (b(), K(h(vg), {
                            key: P.value,
                            value: P.value,
                            disabled: P.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(P.value))
                          }, {
                            default: A(() => [
                              e.multiple ? (b(), O("span", zy, [
                                U(h(qc), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(P.value)
                                }, {
                                  default: A(() => [
                                    U(h(Fc), null, {
                                      default: A(() => [
                                        U(je, {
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
                              _e(" " + Q(P.label), 1),
                              !i.value && !e.multiple ? (b(), K(h(mg), { key: 1 }, {
                                default: A(() => [
                                  U(je, {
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
                      }, 1024))), 128)) : (b(), O("p", Ky, "نتیجه‌ای پیدا نشد"))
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
}, al = {
  __name: "SelectBox",
  setup(e) {
    const t = R(), n = Et([]), l = R(), o = R(""), i = R(!1), r = R(!1);
    let a = "";
    function u() {
      var v, g, _;
      const s = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!s) return;
      const d = Array.from(s.options, (w, y) => ({ label: w.label, value: y, disabled: w.disabled })), p = JSON.stringify(d);
      p !== a && (n.value = d, a = p), l.value = s.selectedIndex < 0 ? null : s.selectedIndex, i.value = s.disabled, r.value = s.required && !s.value;
      const f = s.closest("label");
      o.value = s.getAttribute("aria-label") || ((_ = (g = f == null ? void 0 : f.firstChild) == null ? void 0 : g.textContent) == null ? void 0 : _.trim()) || s.name || "انتخاب";
    }
    function c(s) {
      const d = t.value.querySelector("select");
      d.selectedIndex = s, d.dispatchEvent(new Event("change", { bubbles: !0 })), Ue(u);
    }
    return Ze(u), Ln(u), (s, d) => (b(), O("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      T("span", {
        hidden: "",
        onChange: u,
        onInvalidCapture: d[0] || (d[0] = Je((p) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        ae(s.$slots, "default")
      ], 32),
      U(oa, {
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
}, Wy = { class: "ck-field" }, Gy = ["aria-required", "id", "aria-describedby", "aria-invalid"], Jy = ["value"], Yy = ["aria-required", "id", "aria-describedby", "aria-invalid"], Xy = ["aria-required", "id", "aria-describedby", "aria-invalid"], Zy = ["id", "role"], Qy = { key: 1 }, Vt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = Ft(e, "modelValue"), n = oi();
    return (l, o) => (b(), O("div", Wy, [
      U(h(Pg), { for: h(n) }, {
        default: A(() => [
          _e(Q(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (b(), K(al, { key: 0 }, {
        default: A(() => [
          wt(T("select", Oe(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: h(n),
            "onUpdate:modelValue": o[0] || (o[0] = (i) => t.value = i),
            "aria-describedby": h(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (b(!0), O(de, null, Ve(e.options, (i) => (b(), O("option", {
              key: i,
              value: i
            }, Q(i), 9, Jy))), 128))
          ], 16, Gy), [
            [Ll, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? wt((b(), O("textarea", Oe({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Yy)), [
        [Wl, t.value]
      ]) : wt((b(), O("input", Oe({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: h(n),
        "onUpdate:modelValue": o[2] || (o[2] = (i) => t.value = i),
        "aria-describedby": h(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Xy)), [
        [lp, t.value]
      ]),
      ae(l.$slots, "action", { id: h(n) }),
      wt(T("small", {
        id: h(n) + "-hint",
        class: tt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ae(l.$slots, "hintIcon", { key: 0 }) : Z("", !0),
        _e(Q(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (b(), O("span", Qy, Q(String(t.value ?? "").length) + " از " + Q(l.$attrs.maxlength) + " نویسه", 1)) : Z("", !0)
      ], 10, Zy), [
        [It, e.error || e.help || e.counter]
      ])
    ]));
  }
}), vs = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ St({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ft(e, "modelValue"), n = R(!1);
    return fe(t, (l) => {
      l || (n.value = !1);
    }), (l, o) => (b(), K(Vt, Oe({
      modelValue: t.value,
      "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: A(({ id: i }) => [
        U(Ge, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: o[0] || (o[0] = (r) => n.value = !n.value)
        }, {
          default: A(() => [
            U(je, {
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
}, yr = {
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
    return (i, r) => (b(), K(h(kv), {
      open: t.value,
      "onUpdate:open": r[0] || (r[0] = (a) => t.value = a)
    }, {
      default: A(() => [
        U(h(ih), null, {
          default: A(() => [
            U(h(nh), { class: "lab-mask" }),
            U(h(Zv), {
              class: tt(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: o
            }, {
              default: A(() => [
                e.header && (e.title || e.close) ? (b(), O("div", eb, [
                  e.title ? (b(), K(h(ns), { key: 0 }, {
                    default: A(() => [
                      _e(Q(e.title), 1)
                    ]),
                    _: 1
                  })) : Z("", !0),
                  e.close ? (b(), K(h(Ev), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: A(() => [...r[1] || (r[1] = [
                      _e("×", -1)
                    ])]),
                    _: 1
                  })) : Z("", !0)
                ])) : Z("", !0),
                !e.header || !e.title ? (b(), K(h(ns), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: A(() => [
                    _e(Q(e.label), 1)
                  ]),
                  _: 1
                })) : Z("", !0),
                T("div", tb, [
                  ae(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (b(), O("div", nb, [
                  ae(i.$slots, "footer")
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
}, lb = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, ob = { class: "dt-photo" }, ib = ["src", "alt"], hs = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = R(!1);
    return fe(
      () => t.src,
      () => n.value = !1
    ), (l, o) => (b(), O("span", ob, [
      e.src && !n.value ? (b(), O("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: o[0] || (o[0] = (i) => n.value = !0)
      }, null, 40, ib)) : (b(), K(je, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function rb(e, t, { search: n = "", filters: l = {}, sort: o = [], locale: i = "fa" }) {
  const r = Fn(n), a = t.filter((d) => d.searchable !== !1), u = [];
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
          u.push(
            (w) => w[d] != null && w[d] !== "" && (g === "min" ? v(w[d]) >= _ : v(w[d]) <= _)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const v = new Set(f);
          u.push((g) => v.has(g[d]));
        }
      } else if (Fn(f)) {
        const v = Fn(f);
        u.push((g) => Fn(g[d]).includes(v));
      }
    }
  }
  const c = r || u.length ? e.filter(
    (d) => u.every((p) => p(d)) && (!r || a.some((p) => Fn(d[p.key]).includes(r)))
  ) : e;
  if (!o.length) return c;
  const s = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, p) => {
    for (const { key: f, desc: v } of o) {
      const g = d[f], _ = p[f];
      if (g == null && _ == null) continue;
      if (g == null || _ == null) return g == null ? 1 : -1;
      const w = typeof g == "number" && typeof _ == "number" ? g - _ : s(g, _);
      if (w) return v ? -w : w;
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
const ia = ({ tone: e = "info", toast: t }, { slots: n, emit: l }) => {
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
ia.props = { tone: String, toast: Boolean };
ia.emits = ["dismiss"];
const br = ({ skeleton: e, label: t = "در حال بارگذاری" }) => Ct("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  Ct("span", { class: e ? "ck-hidden" : "ck-spin" }),
  Ct("span", { class: e ? "ck-hidden" : "" }, t)
]);
br.props = { skeleton: Boolean, label: String };
const Dc = ({ items: e, label: t = "مسیر صفحه" }) => Ct(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: l }, o) => o === e.length - 1 ? Ct("span", { "aria-current": "page" }, n) : Ct("a", { href: l }, n)
  )
);
Dc.props = ["items", "label"];
const Hi = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), cb = {
  __name: "Pagination",
  props: /* @__PURE__ */ St({
    total: Number,
    edges: { type: Boolean, default: Hi.edges },
    siblings: { type: Number, default: Hi.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: Hi.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ft(e, "modelValue");
    return (n, l) => (b(), K(h(Bg), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (o) => t.value = o),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: A(() => [
        U(h(Gg), { class: "ck-pages lab-pages" }, {
          default: A(({ items: o }) => [
            e.edges ? (b(), K(h(jg), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: A(() => [...l[1] || (l[1] = [
                T("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  T("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : Z("", !0),
            U(h(ey), { "aria-label": "قبلی" }, {
              default: A(() => [
                U(je, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (b(!0), O(de, null, Ve(o, (i, r) => (b(), O(de, { key: r }, [
              i.type === "page" ? (b(), K(h(Yg), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: A(() => [
                  _e(Q(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (b(), K(h(Dg), {
                key: 1,
                index: r
              }, {
                default: A(() => [...l[2] || (l[2] = [
                  _e("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            U(h(Zg), { "aria-label": "بعدی" }, {
              default: A(() => [
                U(je, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (b(), K(h(Hg), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: A(() => [...l[3] || (l[3] = [
                T("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  T("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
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
    const t = e, n = Ft(e, "modelValue"), l = R(n.value), o = R();
    let i;
    fe(n, (c) => {
      clearTimeout(i), l.value = c;
    });
    function r() {
      clearTimeout(i), n.value = l.value;
    }
    function a() {
      l.value = "", r();
    }
    function u() {
      clearTimeout(i), i = setTimeout(r, t.delay);
    }
    return At(() => clearTimeout(i)), (c, s) => (b(), O("div", {
      class: "ck-search",
      onClick: s[2] || (s[2] = (d) => o.value.focus())
    }, [
      ae(c.$slots, "default"),
      wt(T("input", {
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
          vt(Je(r, ["prevent"]), ["enter"]),
          vt(Je(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, db), [
        [Wl, l.value]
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
        T("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          T("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, fb)) : Z("", !0)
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
function Ci(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    hb.formatToParts(e * xn).map((o) => [o.type, Number(o.value)])
  );
  return { year: l, month: t, date: n };
}
const wr = (e) => new Date(e * xn).toISOString().slice(0, 10), go = (e) => Date.parse(e + "T00:00:00Z") / xn;
function Ki() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / xn;
}
function gb(e) {
  const { year: t, month: n, date: l } = Ci(e);
  return tl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function xi(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / xn;
  return n - Ci(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const ms = xi(1200), gs = xi(1600) - 1, zi = (e) => (e % 7 + 12) % 7;
function Vc(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function yb(e) {
  const t = Vc(e);
  if (!t) return null;
  const [n, l, o] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || o < 1 || o > 31) return null;
  const i = xi(n, l) + o - 1;
  return Ci(i).month === l ? i : null;
}
const bb = { months: mb, parts: Ci, start: xi, display: gb, parse: yb }, Lc = {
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
    return tl(wr(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Vc(e);
    if (!t) return null;
    const [n, l, o] = t;
    if (n < 1e3 || l < 1 || l > 12 || o < 1 || o > 31) return null;
    const i = Date.UTC(n, l - 1, o) / xn;
    return Lc.parts(i).month === l ? i : null;
  }
}, wb = { class: "ck-field" }, _b = ["for"], Cb = { class: "ck-date" }, xb = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Sb = ["aria-label", "disabled"], kb = ["id"], Ob = ["aria-label"], Eb = { class: "between" }, Ab = { class: "ck-month" }, Pb = ["disabled"], $b = ["value"], Ib = ["value", "disabled"], Rb = ["value"], Tb = ["value"], qb = ["disabled"], Fb = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Mb = { class: "ck-actions" }, Db = ["disabled"], ys = {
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
    const t = e, n = E(
      () => t.calendar === "gregory" ? Lc : bb
    ), l = ($) => n.value.parts($), o = ($, ee) => n.value.start($, ee), i = ($) => n.value.display($), r = ($) => n.value.parse($), a = E(() => n.value.months), u = Ft(e, "modelValue"), c = oi(), s = R(), d = R(), p = R(""), f = R(""), v = R(Ki()), g = R(Ki()), _ = E(
      () => t.min ? Math.max(ms, go(t.min)) : ms
    ), w = E(
      () => t.max ? Math.min(gs, go(t.max)) : gs
    ), y = E(() => u.value ? go(u.value) : null), m = E(() => l(v.value)), x = E(() => o(m.value.year, m.value.month)), P = E(
      () => m.value.month === 12 ? o(m.value.year + 1) : o(m.value.year, m.value.month + 1)
    ), V = E(
      () => Array.from(
        { length: Math.max(0, l(w.value).year - l(_.value).year + 1) },
        ($, ee) => l(_.value).year + ee
      )
    );
    function B($) {
      return $ >= _.value && $ <= w.value;
    }
    function L($ = "") {
      var ee;
      f.value = $, (ee = d.value) == null || ee.setCustomValidity($);
    }
    function N($) {
      L(
        $ == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : B($) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [u, d, n],
      ([$]) => {
        const ee = $ ? go($) : null;
        p.value = ee === null ? "" : Number.isFinite(ee) ? i(ee) : $, $ ? N(ee) : L();
      },
      { immediate: !0 }
    ), fe([_, w], () => N(r(p.value)));
    function M() {
      const $ = r(p.value);
      N($), f.value || (u.value = $ === null ? "" : wr($), $ !== null && (p.value = i($)));
    }
    function J($) {
      B($) && (u.value = wr($), p.value = i($), L(), s.value.close());
    }
    function j() {
      p.value = "", u.value = "", L(), s.value.close(), d.value.focus();
    }
    function he($, ee = !0) {
      v.value = Math.max(_.value, Math.min(w.value, $)), ee && Ue(() => {
        var H;
        return (H = s.value.querySelector('[tabindex="0"]')) == null ? void 0 : H.focus();
      });
    }
    function ie() {
      g.value = Ki(), s.value.showModal(), he(Number.isFinite(y.value) ? y.value : g.value);
    }
    function xe($, ee, H = !1) {
      const Se = ee === 12 ? o($ + 1) : o($, ee + 1);
      he(Math.min(o($, ee) + m.value.date - 1, Se - 1), H);
    }
    function ce($, ee = !1) {
      const { year: H, month: Se } = l($ > 0 ? P.value : x.value - 1);
      xe(H, Se, ee);
    }
    function z($) {
      const ee = v.value, H = getComputedStyle(s.value).direction === "rtl", Se = {
        ArrowLeft: H ? 1 : -1,
        ArrowRight: H ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -zi(ee),
        End: 6 - zi(ee)
      }[$.key];
      if (Se !== void 0) he(ee + Se);
      else if (["PageUp", "PageDown"].includes($.key)) {
        const Ee = $.key === "PageUp" ? -1 : 1;
        $.shiftKey ? xe(m.value.year + Ee, m.value.month, !0) : ce(Ee, !0);
      } else return;
      $.preventDefault();
    }
    return ($, ee) => (b(), O("div", wb, [
      T("label", { for: h(c) }, Q(e.label), 9, _b),
      T("div", Cb, [
        wt(T("input", {
          ref_key: "input",
          ref: d,
          id: h(c),
          "onUpdate:modelValue": ee[0] || (ee[0] = (H) => p.value = H),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": h(c) + "hint",
          onInput: ee[1] || (ee[1] = (H) => L()),
          onInvalid: ee[2] || (ee[2] = (H) => N(r(p.value))),
          onBlur: M,
          onKeydown: [
            vt(Je(M, ["prevent"]), ["enter"]),
            vt(Je(ie, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, xb), [
          [Wl, p.value]
        ]),
        T("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > w.value,
          onClick: ie
        }, [...ee[10] || (ee[10] = [
          T("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            T("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            T("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Sb)
      ]),
      T("small", {
        id: h(c) + "hint",
        "aria-live": "polite",
        class: tt({ "ck-error": f.value })
      }, Q(f.value || "سال / ماه / روز"), 11, kb),
      T("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: s,
        "aria-label": "انتخاب " + e.label,
        onClick: ee[9] || (ee[9] = Je((H) => s.value.close(), ["self"]))
      }, [
        T("div", null, [
          T("div", Eb, [
            T("strong", null, Q(e.label), 1),
            T("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: ee[3] || (ee[3] = (H) => s.value.close())
            }, " × ")
          ]),
          T("div", Ab, [
            T("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: x.value <= _.value,
              onClick: ee[4] || (ee[4] = (H) => ce(-1))
            }, " ‹ ", 8, Pb),
            U(al, null, {
              default: A(() => [
                T("select", {
                  "aria-label": "ماه",
                  value: m.value.month,
                  onChange: ee[5] || (ee[5] = (H) => xe(m.value.year, +H.target.value))
                }, [
                  (b(!0), O(de, null, Ve(a.value, (H, Se) => (b(), O("option", {
                    key: H,
                    value: Se + 1,
                    disabled: Se + 1 < (m.value.year === l(_.value).year ? l(_.value).month : 1) || Se + 1 > (m.value.year === l(w.value).year ? l(w.value).month : 12)
                  }, Q(H), 9, Ib))), 128))
                ], 40, $b)
              ]),
              _: 1
            }),
            U(al, null, {
              default: A(() => [
                T("select", {
                  "aria-label": "سال",
                  value: m.value.year,
                  onChange: ee[6] || (ee[6] = (H) => xe(+H.target.value, m.value.month))
                }, [
                  (b(!0), O(de, null, Ve(V.value, (H) => (b(), O("option", {
                    key: H,
                    value: H
                  }, Q(h(tl)(H)), 9, Tb))), 128))
                ], 40, Rb)
              ]),
              _: 1
            }),
            T("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: P.value > w.value,
              onClick: ee[7] || (ee[7] = (H) => ce(1))
            }, " › ", 8, qb)
          ]),
          T("div", {
            class: "ck-grid",
            onKeydown: z
          }, [
            (b(), O(de, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (H) => T("small", { key: H }, Q(H), 1)), 64)),
            (b(!0), O(de, null, Ve(h(zi)(x.value), (H) => (b(), O("span", {
              key: "pad" + H
            }))), 128)),
            (b(!0), O(de, null, Ve(P.value - x.value, (H) => (b(), O("button", {
              type: "button",
              key: H,
              "aria-label": h(tl)(H) + " " + a.value[m.value.month - 1] + " " + h(tl)(m.value.year),
              tabindex: x.value + H - 1 === v.value ? 0 : -1,
              disabled: !B(x.value + H - 1),
              "aria-current": x.value + H - 1 === g.value ? "date" : void 0,
              "aria-pressed": x.value + H - 1 === y.value,
              onClick: (Se) => J(x.value + H - 1)
            }, Q(h(tl)(H)), 9, Fb))), 128))
          ], 32),
          T("div", Mb, [
            T("button", {
              type: "button",
              disabled: !B(g.value),
              onClick: ee[8] || (ee[8] = (H) => J(g.value))
            }, " امروز", 8, Db),
            e.required ? Z("", !0) : (b(), O("button", {
              key: 0,
              type: "button",
              onClick: j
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
    const n = e, l = Ft(e, "modelValue"), o = t, i = R({});
    fe(l, (a) => {
      a && (i.value = Object.fromEntries(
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
    function r() {
      const a = {};
      for (const [u, c] of Object.entries(i.value))
        c != null && (typeof c == "object" ? Object.values(c).some((s) => s != null && s !== "") : String(c).trim()) && (a[u] = c);
      o("apply", a), l.value = !1;
    }
    return (a, u) => (b(), K(yr, {
      modelValue: l.value,
      "onUpdate:modelValue": u[1] || (u[1] = (c) => l.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: A(() => [
        l.value ? (b(), O("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Je(r, ["prevent"])
        }, [
          (b(!0), O(de, null, Ve(e.columns, (c) => (b(), O(de, {
            key: c.key
          }, [
            c.options ? (b(), O("div", Vb, [
              U(oa, {
                "show-label": "",
                modelValue: i.value[c.key],
                "onUpdate:modelValue": (s) => i.value[c.key] = s,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (b(), O("fieldset", Lb, [
              T("legend", null, Q(c.label), 1),
              c.type === "date" ? (b(), O(de, { key: 0 }, [
                U(ys, {
                  label: "از تاریخ",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (s) => i.value[c.key].min = s
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                U(ys, {
                  label: "تا تاریخ",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (s) => i.value[c.key].max = s
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (b(), O(de, { key: 1 }, [
                U(Vt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (s) => i.value[c.key].min = s
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                U(Vt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (s) => i.value[c.key].max = s
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (b(), K(Vt, {
              key: 2,
              label: c.label,
              modelValue: i.value[c.key],
              "onUpdate:modelValue": (s) => i.value[c.key] = s
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          T("div", Bb, [
            U(Ge, { type: "submit" }, {
              default: A(() => [...u[2] || (u[2] = [
                _e("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            U(Ge, {
              variant: "ghost",
              onClick: u[0] || (u[0] = (c) => {
                o("apply", {}), l.value = !1;
              })
            }, {
              default: A(() => [...u[3] || (u[3] = [
                _e("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : Z("", !0)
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
}, Wb = { key: 0 }, Gb = ["aria-expanded"], Jb = {
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Yb = { class: "dt-form" }, Xb = { key: 0 }, Zb = { key: 1 }, Qb = ["checked", "disabled", "onChange"], e0 = ["aria-pressed", "aria-label", "onClick"], t0 = ["disabled", "aria-label", "onClick"], n0 = ["disabled", "aria-label", "onClick"], l0 = { key: 2 }, o0 = {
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
}, I0 = { key: 0 }, R0 = ["onClick"], T0 = { key: 0 }, q0 = ["type", "name", "aria-label", "checked", "onChange"], F0 = { key: 1 }, M0 = ["aria-label", "aria-expanded", "onClick"], D0 = {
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
    function o(F, q) {
      var k;
      !F.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((k = window.getSelection()) != null && k.toString()) && l("open", q);
    }
    const i = Ft(e, "selected"), r = E(() => ({
      ...lb,
      ...n.features
    })), a = R(!1), u = oi(), c = R(1), s = R(n.sizes[0]), d = R(""), p = R({}), f = R([]), v = R(/* @__PURE__ */ new Set()), g = R(!1), _ = R(!1), w = Et({ rows: [], total: 0 }), y = R(!1), m = R(!1), x = R(0), P = E(() => n.loading || y.value), V = E(
      () => n.error || (m.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), B = (F) => F.toLocaleString(n.locale), L = (F) => F[n.rowKey], N = E(
      () => n.columns.filter((F) => F.filterable !== !1)
    ), M = E((F) => {
      const q = {
        locale: n.locale,
        search: r.value.search ? d.value : "",
        sort: r.value.sort ? f.value : [],
        filters: r.value.filters ? { ...p.value } : {}
      };
      return F && F.search === q.search && F.locale === q.locale && JSON.stringify(F.sort) === JSON.stringify(q.sort) && JSON.stringify(F.filters) === JSON.stringify(q.filters) ? F : q;
    }), J = E(() => [...n.sizes].sort((F, q) => F - q)), j = E(() => r.value.pagination ? s.value : 0);
    fe(
      [M, j],
      () => {
        c.value = 1, v.value.clear();
      },
      { flush: "sync" }
    ), fe(
      () => n.sizes,
      (F) => {
        F.includes(s.value) || (s.value = F[0]);
      }
    ), fe(
      () => r.value.selection,
      () => i.value = []
    ), fe(
      () => r.value.multiSort,
      (F) => {
        F || (f.value = f.value.slice(0, 1));
      }
    );
    const he = E(
      () => n.loadPage ? w.value.rows : rb(n.rows, n.columns, M.value)
    ), ie = E(
      () => n.loadPage ? w.value.total : he.value.length
    ), xe = E(
      () => j.value ? Math.max(1, Math.ceil(ie.value / j.value)) : 1
    );
    fe([c], () => v.value.clear()), fe(xe, (F) => {
      c.value > F && (c.value = F);
    });
    const ce = E(
      () => n.loadPage ? he.value : ab(he.value, c.value, j.value)
    );
    fe(ce, (F) => l("visible", F), { immediate: !0 }), fe(
      [() => n.loadPage, M, c, j, x],
      async ([F, q, k, ve], ct, Gn) => {
        if (y.value = !1, m.value = !1, !F) return;
        const Pt = new AbortController();
        Gn(() => Pt.abort()), y.value = !0;
        try {
          const Zt = await F(
            {
              ...q,
              sort: JSON.parse(JSON.stringify(q.sort)),
              filters: JSON.parse(JSON.stringify(q.filters)),
              page: k,
              size: ve
            },
            Pt.signal
          );
          if (Pt.signal.aborted) return;
          if (!Array.isArray(Zt.rows) || !Number.isSafeInteger(Zt.total) || Zt.total < 0)
            throw Error("Invalid page");
          w.value = Zt, l("loaded", Zt.total);
        } catch (Zt) {
          Pt.signal.aborted || (m.value = !0, l("load-error", Zt));
        } finally {
          Pt.signal.aborted || (y.value = !1);
        }
      },
      { immediate: !0 }
    );
    function z() {
      x.value++, l("retry");
    }
    const $ = E(() => new Set(i.value)), ee = E(
      () => ce.value.filter((F) => $.value.has(L(F))).length
    );
    function H(F) {
      const q = new Set(i.value);
      for (const k of ce.value)
        F ? q.add(L(k)) : q.delete(L(k));
      i.value = [...q];
    }
    function Se(F, q) {
      const k = L(F);
      i.value = r.value.selection === "single" ? [k] : q ? [...i.value, k] : i.value.filter((ve) => ve !== k);
    }
    function Ee(F) {
      v.value.has(F) ? v.value.delete(F) : v.value.add(F);
    }
    const He = E(
      () => n.storageKey && r.value.persist ? "ck:table:1:" + n.storageKey : null
    ), We = R(!0);
    function Te() {
      try {
        return He.value ? JSON.parse(localStorage.getItem(He.value)) : null;
      } catch {
        return We.value = !1, null;
      }
    }
    const $e = Te();
    n.sizes.includes($e == null ? void 0 : $e.size) && (s.value = $e.size);
    const ue = R(Al(n.columns, $e));
    fe(He, () => {
      We.value = !0;
      const F = Te();
      ue.value = Al(n.columns, F), s.value = n.sizes.includes(F == null ? void 0 : F.size) ? F.size : n.sizes[0];
    }), fe(
      () => n.columns,
      (F) => ue.value = Al(F, ue.value)
    );
    const Be = R(!1);
    fe(
      [ue, s, Be],
      ([F, q, k]) => {
        if (He.value && !k)
          try {
            localStorage.setItem(He.value, JSON.stringify({ ...F, size: q })), We.value = !0;
          } catch {
            We.value = !1;
          }
      },
      { deep: !0 }
    );
    const De = E(
      () => ["density", "hide", "reorder", "pin"].some((F) => r.value[F])
    ), Qe = E(() => new Map(n.columns.map((F) => [F.key, F]))), lt = E(() => r.value.pin ? ue.value.pin : null), C = E(() => (r.value.reorder ? ue.value.order : [...Qe.value.keys()]).filter((q) => !r.value.hide || !ue.value.hidden.includes(q)).map((q) => Qe.value.get(q)).sort((q, k) => +(k.key === lt.value) - +(q.key === lt.value))), S = E(
      () => +!!r.value.selection + +!!r.value.details + +!!r.value.actions
    ), I = E(() => {
      const F = r.value.reorder ? ue.value.order : [...Qe.value.keys()];
      return lt.value ? [lt.value, ...F.filter((q) => q !== lt.value)] : F;
    });
    function Y(F, q) {
      const k = [...I.value];
      !k[F + q] || k[F] === lt.value || k[F + q] === lt.value || (k.splice(F + q, 0, ...k.splice(F, 1)), ue.value.order = k);
    }
    function W(F) {
      F.some((q) => Qe.value.has(q)) && (ue.value.hidden = ue.value.order.filter((q) => !F.includes(q)), ue.value.hidden.includes(lt.value) && (ue.value.pin = null));
    }
    function G() {
      ue.value = Al(n.columns), s.value = n.sizes[0];
    }
    function se(F, q) {
      const k = ue.value.order;
      k.splice(F + q, 0, ...k.splice(F, 1));
    }
    function ne(F) {
      return r.value.resize ? ue.value.widths[F.key] : F.width || 150;
    }
    function le(F, q) {
      ue.value.widths[F.key] = Math.max(100, Math.min(600, q));
    }
    function X(F) {
      return getComputedStyle(F).direction === "rtl";
    }
    function ye(F, q) {
      const k = F.currentTarget, ve = X(k) ? -1 : 1, ct = ne(q), Gn = F.clientX;
      k.setPointerCapture(F.pointerId), Be.value = !0, k.onpointermove = (Pt) => le(q, ct + ve * (Pt.clientX - Gn)), k.onlostpointercapture = () => {
        k.onpointermove = null, Be.value = !1;
      };
    }
    function re(F) {
      return M.value.sort.find((q) => q.key === F.key);
    }
    function me() {
      f.value = [];
    }
    function Ce(F, q) {
      f.value = sb(
        f.value,
        F.key,
        r.value.multiSort && (q.shiftKey || a.value)
      );
    }
    function D() {
      const F = ub(
        n.loadPage ? ce.value : he.value,
        C.value.filter((k) => k.exportable !== !1)
      ), q = document.createElement("a");
      q.href = URL.createObjectURL(
        new Blob([F], { type: "text/csv;charset=utf-8" })
      ), q.download = n.title + ".csv", q.click(), setTimeout(() => URL.revokeObjectURL(q.href), 1e3);
    }
    const te = R(), oe = R(!1), pe = R(""), be = R(!1), Ae = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, qe = E(
      () => n.views.includes(pe.value) ? pe.value : oe.value && n.views.includes("cards") ? "cards" : n.views[0] || "table"
    );
    let ze;
    Ze(() => {
      n.views.length > 1 && (ze = new ResizeObserver(
        ([F]) => oe.value = F.contentRect.width < 580
      ), ze.observe(te.value));
    }), At(() => ze == null ? void 0 : ze.disconnect());
    const ut = E(() => n.imageKey && r.value.images !== !1), Ne = R("");
    return (F, q) => (b(), O("section", {
      ref_key: "host",
      ref: te,
      class: tt(["dt", { "dt-more": be.value }]),
      "data-view": qe.value,
      "data-density": r.value.density ? ue.value.density : "normal"
    }, [
      T("div", Ub, [
        T("h2", null, [
          _e(Q(e.title) + " ", 1),
          T("small", null, Q(B(ie.value)), 1)
        ]),
        e.views.length > 1 ? (b(), O("div", Hb, [
          (b(!0), O(de, null, Ve(e.views, (k) => (b(), O("button", {
            type: "button",
            key: k,
            title: Ae[k][0],
            "aria-label": Ae[k][0],
            "aria-pressed": qe.value === k,
            onClick: (ve) => pe.value = k
          }, [
            U(je, {
              name: Ae[k][1],
              size: 17
            }, null, 8, ["name"]),
            T("span", null, Q(Ae[k][0]), 1)
          ], 8, Kb))), 128))
        ])) : Z("", !0),
        r.value.sort && r.value.multiSort && qe.value === "table" ? ae(F.$slots, "sortTools", {
          key: 1,
          clear: me,
          orders: M.value.sort
        }) : Z("", !0),
        ae(F.$slots, "toolbar")
      ]),
      r.value.search || r.value.filters || De.value || r.value.csv || r.value.multiSort && r.value.sort ? (b(), O("div", zb, [
        r.value.search ? (b(), K(pb, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: d.value,
          "onUpdate:modelValue": q[0] || (q[0] = (k) => d.value = k),
          label: "جست‌وجو در " + e.title
        }, {
          default: A(() => [
            U(je, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : Z("", !0),
        r.value.filters ? (b(), K(Ge, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": _.value,
          onClick: q[1] || (q[1] = (k) => {
            _.value = !_.value, g.value = !1, be.value = !1;
          })
        }, {
          default: A(() => [
            U(je, {
              name: "funnel",
              size: 16
            }),
            q[19] || (q[19] = _e("فیلتر ", -1)),
            Object.keys(p.value).length ? (b(), O("span", Wb, Q(B(Object.keys(p.value).length)), 1)) : Z("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : Z("", !0),
        De.value || r.value.csv || r.value.sort && r.value.multiSort ? (b(), O("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": be.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: q[2] || (q[2] = (k) => {
            be.value = !be.value, g.value = !1, _.value = !1;
          })
        }, [
          U(je, { name: "ellipsis" })
        ], 8, Gb)) : Z("", !0),
        r.value.sort && r.value.multiSort && !F.$slots.sortTools ? wt((b(), K(Ge, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": a.value,
          size: "sm",
          variant: a.value ? "soft" : "outline",
          onClick: q[3] || (q[3] = (k) => a.value = !a.value)
        }, {
          default: A(() => [
            U(je, {
              name: "list-filter",
              size: 16
            }),
            q[20] || (q[20] = _e("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [It, be.value]
        ]) : Z("", !0),
        De.value ? wt((b(), K(Ge, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": g.value,
          onClick: q[4] || (q[4] = (k) => {
            g.value = !g.value, _.value = !1;
          })
        }, {
          default: A(() => [
            U(je, {
              name: "sliders-horizontal",
              size: 16
            }),
            q[21] || (q[21] = _e("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [It, be.value]
        ]) : Z("", !0),
        r.value.csv ? wt((b(), K(Ge, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: P.value || !!V.value || !ce.value.length,
          onClick: D
        }, {
          default: A(() => [
            U(je, {
              name: "download",
              size: 16
            }),
            _e(Q(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [It, be.value]
        ]) : Z("", !0)
      ])) : Z("", !0),
      r.value.filters ? (b(), K(Nb, {
        key: 1,
        modelValue: _.value,
        "onUpdate:modelValue": q[5] || (q[5] = (k) => _.value = k),
        columns: N.value,
        filters: p.value,
        onApply: q[6] || (q[6] = (k) => p.value = k)
      }, null, 8, ["modelValue", "columns", "filters"])) : Z("", !0),
      g.value ? ae(F.$slots, "displaySettings", {
        key: 2,
        pinned: lt.value,
        ordered: I.value,
        shown: C.value.map((k) => k.key),
        choose: W,
        prefs: ue.value,
        features: r.value,
        move: Y,
        reset: G,
        saved: We.value,
        close: () => g.value = !1
      }, () => [
        T("div", Jb, [
          T("div", Yb, [
            r.value.density ? (b(), O("label", Xb, [
              q[23] || (q[23] = _e("تراکم ردیف‌ها ", -1)),
              U(al, null, {
                default: A(() => [
                  wt(T("select", {
                    "onUpdate:modelValue": q[7] || (q[7] = (k) => ue.value.density = k)
                  }, [...q[22] || (q[22] = [
                    T("option", { value: "compact" }, "فشرده", -1),
                    T("option", { value: "normal" }, "معمولی", -1),
                    T("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [Ll, ue.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : Z("", !0),
            r.value.pin ? (b(), O("p", Zb, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : Z("", !0),
            (b(!0), O(de, null, Ve(ue.value.order, (k, ve) => {
              var ct, Gn;
              return b(), O("div", {
                class: "dt-config",
                key: k
              }, [
                T("label", null, [
                  r.value.hide ? (b(), O("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !ue.value.hidden.includes(k),
                    disabled: C.value.length === 1 && C.value[0].key === k,
                    onChange: (Pt) => ue.value.hidden = Pt.target.checked ? ue.value.hidden.filter((Zt) => Zt !== k) : [...ue.value.hidden, k]
                  }, null, 40, Qb)) : Z("", !0),
                  _e(Q((ct = Qe.value.get(k)) == null ? void 0 : ct.label), 1)
                ]),
                r.value.pin ? (b(), O("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": ue.value.pin === k,
                  "aria-label": "ثابت کردن " + ((Gn = Qe.value.get(k)) == null ? void 0 : Gn.label),
                  onClick: (Pt) => ue.value.pin = ue.value.pin === k ? null : k
                }, Q(ue.value.pin === k ? "آزاد" : "ثابت"), 9, e0)) : Z("", !0),
                r.value.reorder ? (b(), O(de, { key: 1 }, [
                  T("button", {
                    type: "button",
                    disabled: ve === 0,
                    "aria-label": "بالا " + k,
                    onClick: (Pt) => se(ve, -1)
                  }, " ↑", 8, t0),
                  T("button", {
                    type: "button",
                    disabled: ve === ue.value.order.length - 1,
                    "aria-label": "پایین " + k,
                    onClick: (Pt) => se(ve, 1)
                  }, " ↓ ", 8, n0)
                ], 64)) : Z("", !0)
              ]);
            }), 128)),
            We.value ? Z("", !0) : (b(), O("p", l0, "ذخیرهٔ محلی در دسترس نیست.")),
            U(Ge, {
              variant: "outline",
              onClick: q[8] || (q[8] = (k) => {
                ue.value = h(Al)(n.columns), s.value = e.sizes[0];
              })
            }, {
              default: A(() => [...q[24] || (q[24] = [
                _e("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            U(Ge, {
              onClick: q[9] || (q[9] = (k) => g.value = !1)
            }, {
              default: A(() => [...q[25] || (q[25] = [
                _e("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : Z("", !0),
      Object.keys(M.value.filters).length ? (b(), O("div", o0, [
        (b(!0), O(de, null, Ve(Object.keys(M.value.filters), (k) => {
          var ve;
          return b(), O("button", {
            type: "button",
            class: "pill",
            key: k,
            onClick: (ct) => delete p.value[k]
          }, Q((ve = Qe.value.get(k)) == null ? void 0 : ve.label) + " × ", 9, i0);
        }), 128))
      ])) : Z("", !0),
      i.value.length && r.value.selection ? (b(), O("div", r0, [
        T("strong", null, Q(B(i.value.length)) + " انتخاب", 1),
        r.value.bulk && !P.value && !V.value ? ae(F.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : Z("", !0),
        T("button", {
          type: "button",
          onClick: q[10] || (q[10] = (k) => i.value = [])
        }, "لغو انتخاب")
      ])) : Z("", !0),
      qe.value !== "table" ? (b(), O("div", a0, [
        r.value.selection === "multiple" ? (b(), O("label", s0, [
          T("input", {
            type: "checkbox",
            disabled: P.value || !!V.value || !ce.value.length,
            checked: !!ce.value.length && ee.value === ce.value.length,
            indeterminate: ee.value > 0 && ee.value < ce.value.length,
            onChange: q[11] || (q[11] = (k) => H(k.target.checked))
          }, null, 40, u0),
          q[26] || (q[26] = _e(" انتخاب صفحه", -1))
        ])) : Z("", !0),
        r.value.sort ? (b(), K(al, { key: 1 }, {
          default: A(() => [
            wt(T("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": q[12] || (q[12] = (k) => Ne.value = k),
              onChange: q[13] || (q[13] = (k) => {
                Ne.value ? Ce(Qe.value.get(Ne.value), k) : f.value = [], Ne.value = "";
              })
            }, [
              q[27] || (q[27] = T("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (b(!0), O(de, null, Ve(C.value.filter((k) => k.sortable !== !1), (k) => (b(), O("option", {
                key: k.key,
                value: k.key
              }, Q(k.label) + " " + Q(re(k) ? re(k).desc ? "↓" : "↑" : ""), 9, c0))), 128))
            ], 544), [
              [Ll, Ne.value]
            ])
          ]),
          _: 1
        })) : Z("", !0),
        (b(!0), O(de, null, Ve(M.value.sort, (k) => (b(), O("button", {
          key: k.key,
          type: "button",
          class: "pill",
          onClick: (ve) => Ce(Qe.value.get(k.key), ve)
        }, Q(Qe.value.get(k.key).label) + " " + Q(k.desc ? "↓" : "↑"), 9, d0))), 128)),
        M.value.sort.length ? (b(), O("button", {
          key: 2,
          type: "button",
          onClick: q[14] || (q[14] = (k) => f.value = [])
        }, " پاک کردن ترتیب ")) : Z("", !0)
      ])) : Z("", !0),
      qe.value !== "table" && !P.value && !V.value && ce.value.length ? (b(), O("div", f0, [
        (b(!0), O(de, null, Ve(ce.value, (k) => (b(), O("article", {
          onClick: (ve) => o(ve, k),
          key: L(k),
          class: tt({ "dt-chosen": $.value.has(L(k)) })
        }, [
          T("div", v0, [
            r.value.selection ? (b(), O("input", {
              key: 0,
              type: r.value.selection === "single" ? "radio" : "checkbox",
              name: h(u),
              "aria-label": "انتخاب " + L(k),
              checked: $.value.has(L(k)),
              onChange: (ve) => Se(k, ve.target.checked)
            }, null, 40, h0)) : Z("", !0),
            ut.value ? (b(), K(hs, {
              key: 1,
              src: k[e.imageKey],
              alt: k[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : Z("", !0),
            T("div", m0, [
              ae(F.$slots, "heading", { row: k }, () => [
                T("bdi", null, Q(k[C.value[0].key]), 1)
              ])
            ]),
            r.value.actions ? ae(F.$slots, "actions", {
              key: 2,
              row: k
            }) : Z("", !0)
          ]),
          T("dl", null, [
            (b(!0), O(de, null, Ve(C.value.slice(1), (ve) => (b(), O("div", {
              key: ve.key
            }, [
              T("dt", null, Q(ve.label), 1),
              T("dd", null, [
                ae(F.$slots, "cell-" + ve.key, {
                  row: k,
                  value: k[ve.key]
                }, () => [
                  T("bdi", null, Q(ve.format ? ve.format(k[ve.key]) : k[ve.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          r.value.details ? (b(), O("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": v.value.has(L(k)),
            onClick: (ve) => Ee(L(k))
          }, [
            _e(Q(v.value.has(L(k)) ? "بستن جزئیات" : "جزئیات"), 1),
            U(je, {
              name: "chevron-down",
              size: 15
            })
          ], 8, g0)) : Z("", !0),
          r.value.details && v.value.has(L(k)) ? (b(), O("div", y0, [
            ae(F.$slots, "details", { row: k })
          ])) : Z("", !0)
        ], 10, p0))), 128))
      ])) : Z("", !0),
      qe.value === "table" ? (b(), O("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": P.value
      }, [
        T("table", {
          "aria-label": e.title,
          class: tt({ "dt-sticky": r.value.sticky }),
          style: Wt({
            width: C.value.reduce((k, ve) => k + ne(ve), S.value * 48 + (r.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          T("colgroup", null, [
            r.value.selection ? (b(), O("col", _0)) : Z("", !0),
            r.value.details ? (b(), O("col", C0)) : Z("", !0),
            (b(!0), O(de, null, Ve(C.value, (k) => (b(), O("col", {
              key: k.key,
              style: Wt({ width: ne(k) + "px" })
            }, null, 4))), 128)),
            r.value.actions ? (b(), O("col", {
              key: 2,
              style: Wt({ width: e.actionWidth + "px" })
            }, null, 4)) : Z("", !0)
          ]),
          T("thead", null, [
            T("tr", null, [
              r.value.selection ? (b(), O("th", x0, [
                r.value.selection === "multiple" ? (b(), O("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: P.value || !!V.value || !ce.value.length,
                  checked: !!ce.value.length && ee.value === ce.value.length,
                  indeterminate: ee.value > 0 && ee.value < ce.value.length,
                  onChange: q[15] || (q[15] = (k) => H(k.target.checked))
                }, null, 40, S0)) : (b(), O("span", k0, "انتخاب"))
              ])) : Z("", !0),
              r.value.details ? (b(), O("th", O0, [...q[28] || (q[28] = [
                T("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : Z("", !0),
              (b(!0), O(de, null, Ve(C.value, (k) => {
                var ve;
                return b(), O("th", {
                  key: k.key,
                  scope: "col",
                  class: tt({ "dt-pin": lt.value === k.key }),
                  "aria-sort": re(k) && ((ve = M.value.sort[0]) == null ? void 0 : ve.key) === k.key ? re(k).desc ? "descending" : "ascending" : void 0
                }, [
                  r.value.sort && k.sortable !== !1 ? (b(), O("button", {
                    key: 0,
                    type: "button",
                    onClick: (ct) => Ce(k, ct),
                    title: r.value.multiSort ? "با Shift چند ستون را مرتب کنید" : k.label
                  }, [
                    ae(F.$slots, "sortLabel", {
                      column: k,
                      order: re(k),
                      rank: M.value.sort.indexOf(re(k)) + 1,
                      multi: a.value && r.value.multiSort
                    }, () => [
                      _e(Q(k.label) + " ", 1),
                      T("span", null, Q(re(k) ? re(k).desc ? "↓" : "↑" : "") + Q(re(k) && f.value.length > 1 ? B(f.value.indexOf(re(k)) + 1) : ""), 1)
                    ])
                  ], 8, A0)) : (b(), O(de, { key: 1 }, [
                    _e(Q(k.label), 1)
                  ], 64)),
                  r.value.resize && k.resizable !== !1 ? (b(), O("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + k.label,
                    "aria-valuenow": ne(k),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Je((ct) => ye(ct, k), ["prevent"]),
                    onKeydown: [
                      vt(Je((ct) => le(k, ne(k) + (X(ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      vt(Je((ct) => le(k, ne(k) + (X(ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, P0)) : Z("", !0)
                ], 10, E0);
              }), 128)),
              r.value.actions ? (b(), O("th", $0, [
                T("span", null, Q(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : Z("", !0)
            ])
          ]),
          !P.value && !V.value ? (b(), O("tbody", I0, [
            (b(!0), O(de, null, Ve(ce.value, (k) => (b(), O(de, {
              key: L(k)
            }, [
              T("tr", {
                onClick: (ve) => o(ve, k),
                class: tt({ "dt-chosen": $.value.has(L(k)) })
              }, [
                r.value.selection ? (b(), O("td", T0, [
                  T("input", {
                    type: r.value.selection === "single" ? "radio" : "checkbox",
                    name: h(u),
                    "aria-label": "انتخاب " + L(k),
                    checked: $.value.has(L(k)),
                    onChange: (ve) => Se(k, ve.target.checked)
                  }, null, 40, q0)
                ])) : Z("", !0),
                r.value.details ? (b(), O("td", F0, [
                  T("button", {
                    type: "button",
                    "aria-label": "جزئیات " + L(k),
                    "aria-expanded": v.value.has(L(k)),
                    onClick: (ve) => Ee(L(k))
                  }, [
                    U(je, {
                      name: v.value.has(L(k)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, M0)
                ])) : Z("", !0),
                (b(!0), O(de, null, Ve(C.value, (ve) => (b(), O("td", {
                  key: ve.key,
                  class: tt({ "dt-pin": lt.value === ve.key })
                }, [
                  ut.value && ve.key === C.value[0].key ? (b(), K(hs, {
                    key: 0,
                    src: k[e.imageKey],
                    alt: k[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : Z("", !0),
                  ae(F.$slots, "cell-" + ve.key, {
                    row: k,
                    value: k[ve.key]
                  }, () => [
                    T("bdi", null, Q(ve.format ? ve.format(k[ve.key]) : k[ve.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                r.value.actions ? (b(), O("td", D0, [
                  T("div", V0, [
                    ae(F.$slots, "actions", { row: k })
                  ])
                ])) : Z("", !0)
              ], 10, R0),
              r.value.details && v.value.has(L(k)) ? (b(), O("tr", L0, [
                T("td", {
                  colspan: C.value.length + S.value
                }, [
                  ae(F.$slots, "details", { row: k })
                ], 8, B0)
              ])) : Z("", !0)
            ], 64))), 128))
          ])) : Z("", !0),
          P.value ? ae(F.$slots, "loadingRows", {
            key: 1,
            columns: C.value,
            features: r.value,
            size: s.value
          }) : Z("", !0)
        ], 14, w0)
      ], 8, b0)) : Z("", !0),
      P.value ? ae(F.$slots, "loading", {
        key: 8,
        view: qe.value,
        columns: C.value,
        features: r.value,
        photo: ut.value,
        size: s.value
      }, () => [
        T("div", N0, [
          U(h(br), { skeleton: "" }),
          U(h(br))
        ])
      ]) : V.value ? (b(), O("div", j0, [
        ae(F.$slots, "failure", {
          error: V.value,
          retry: z
        }, () => [
          U(h(ia), { tone: "danger" }, {
            default: A(() => [
              _e(Q(V.value), 1)
            ]),
            _: 1
          }),
          U(Ge, {
            size: "sm",
            onClick: z
          }, {
            default: A(() => [...q[29] || (q[29] = [
              _e("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : ce.value.length ? Z("", !0) : (b(), O("div", U0, [
        U(h(Mc), { title: "نتیجه‌ای پیدا نشد" }, {
          default: A(() => [
            d.value || Object.keys(M.value.filters).length ? (b(), K(Ge, {
              key: 0,
              variant: "soft",
              onClick: q[16] || (q[16] = (k) => {
                p.value = {}, d.value = "";
              })
            }, {
              default: A(() => [
                _e(Q(d.value && !Object.keys(M.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : Z("", !0)
          ]),
          _: 1
        })
      ])),
      r.value.pagination ? (b(), O("div", H0, [
        r.value.size ? (b(), O("label", K0, [
          q[30] || (q[30] = _e("ردیف ", -1)),
          U(al, null, {
            default: A(() => [
              wt(T("select", {
                "onUpdate:modelValue": q[17] || (q[17] = (k) => s.value = k),
                "aria-label": "تعداد ردیف"
              }, [
                (b(!0), O(de, null, Ve(J.value, (k) => (b(), O("option", {
                  key: k,
                  value: k
                }, Q(B(k)), 9, z0))), 128))
              ], 512), [
                [Ll, s.value]
              ])
            ]),
            _: 1
          })
        ])) : Z("", !0),
        T("span", W0, Q(B(ie.value ? (c.value - 1) * s.value + 1 : 0)) + " تا " + Q(B(Math.min(c.value * s.value, ie.value))) + " از " + Q(B(ie.value)), 1),
        U(h(cb), {
          total: xe.value,
          modelValue: c.value,
          "onUpdate:modelValue": q[18] || (q[18] = (k) => c.value = k),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : Z("", !0)
    ], 10, jb));
  }
}, Bc = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, o] of t)
    n[l] = o;
  return n;
}, J0 = { class: "member-name" }, Y0 = ["src"], X0 = {
  key: 1,
  "aria-hidden": "true"
}, Z0 = { dir: "ltr" }, Q0 = { dir: "ltr" }, ew = { key: 1 }, tw = {
  key: 0,
  class: "role-help"
}, nw = ["src"], lw = {
  key: 1,
  "aria-hidden": "true"
}, ow = {
  key: 2,
  class: "profile-identity"
}, iw = { key: 3 }, rw = { key: 0 }, aw = { dir: "ltr" }, sw = { dir: "ltr" }, uw = {
  key: 7,
  role: "alert"
}, cw = {
  key: 8,
  class: "profile-actions"
}, dw = { class: "remove-actions" }, yo = "/admin/api/modules/users/members", fw = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (M, J) => t ? M : J, l = {
      pending: { label: n("در انتظار تأیید", "Pending"), tone: "warning" },
      active: { label: n("فعال", "Active"), tone: "success" },
      disabled: { label: n("غیرفعال", "Disabled"), tone: "danger" }
    }, o = R([]), i = R(!1), r = R(0), a = R(!1), u = R(!1), c = R(""), s = R({});
    fe(a, (M) => {
      M || (i.value = !1, s.value.password = "", s.value.confirmation = "", delete s.value.portrait);
    });
    const d = R(N), p = R([]), f = R("profile"), v = {
      create: [n("افزودن کاربر", "Add user"), "plus", "primary"],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [n("ویرایش نمایه", "Edit profile"), "pencil", "info"],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function g(M) {
      const J = ["profile"];
      return M.id === "owner" || (M.status !== "pending" && J.push("password"), p.value.length && (M.status !== "active" && J.push(M.status === "pending" ? "approve" : "activate"), M.status !== "pending" && p.value.some((j) => j.value !== M.roleId) && J.push("role")), M.status === "active" && J.push("suspend")), J;
    }
    async function _(M, J = "details") {
      if (!(u.value || !["create", "details"].includes(J) && !g(M).includes(J))) {
        if (J === "details")
          try {
            const j = await fetch(yo + "/" + encodeURIComponent(M.id));
            if (!j.ok) throw Error();
            M = await j.json();
          } catch {
            c.value = n("خواندن نمایه ممکن نشد.", "Could not load profile."), f.value = "details", s.value = {}, a.value = !0;
            return;
          }
        f.value = J, s.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...M,
          nextRole: J === "activate" && p.value.some((j) => j.value === M.roleId) ? M.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = "", a.value = !0;
      }
    }
    const w = E(() => s.value.id === "owner"), y = E(
      () => ["create", "approve", "activate", "role"].includes(f.value)
    ), m = R(!1);
    async function x(M) {
      if (m.value) throw Error();
      const J = s.value;
      c.value = "", m.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(M.type))
          throw Error();
        const j = await createImageBitmap(M);
        try {
          const he = document.createElement("canvas");
          he.width = he.height = 256;
          const ie = he.getContext("2d"), xe = Math.min(j.width, j.height);
          ie.drawImage(
            j,
            (j.width - xe) / 2,
            (j.height - xe) / 2,
            xe,
            xe,
            0,
            0,
            256,
            256
          ), J.portrait = he.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          j.close();
        }
      } catch {
        throw c.value = n("تصویر قابل خواندن نیست.", "Cannot decode image."), Error();
      } finally {
        m.value = !1;
      }
    }
    const P = E(() => s.value.portrait ?? s.value.thumbnail);
    async function V() {
      const M = s.value;
      if (!(u.value || m.value)) {
        u.value = !0, c.value = "";
        try {
          if (M.thumbnail) {
            if (!(await fetch(yo + "/" + encodeURIComponent(M.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                M.id === "owner" ? { portrait: "" } : { portrait: "", roleId: M.roleId, status: M.status }
              )
            })).ok) throw Error();
            d.value = (...j) => N(...j);
          }
          M.thumbnail = "", delete M.portrait, r.value++;
        } catch {
          c.value = n("حذف تصویر انجام نشد.", "Could not remove photo.");
        } finally {
          u.value = !1, i.value = !1;
        }
      }
    }
    async function B() {
      if (u.value || m.value || f.value === "details") return;
      const { id: M, roleId: J, status: j, nextRole: he, password: ie, confirmation: xe, portrait: ce } = s.value, z = f.value === "create", $ = s.value.name.trim(), ee = s.value.firstName.trim(), H = s.value.lastName.trim(), Se = s.value.email.trim().toLowerCase(), Ee = s.value.phone.trim().replace(/[۰-۹٠-٩]/g, ($e) => String($e.charCodeAt(0) % 16)), He = ($e, ue) => {
        c.value = n($e, ue);
      };
      if (z || f.value === "profile") {
        const $e = z ? [ee, H] : [$];
        if ($e.some((ue) => !/[\p{L}]/u.test(ue) || /[\p{Cc}]/u.test(ue)) || z && new TextEncoder().encode($e.join(" ")).length > 150)
          return He("نام معتبر وارد کنید.", "Enter a valid name.");
        if ((z || Ee) && !/^09[0-9]{9}$/.test(Ee))
          return He(
            "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.",
            "Enter 11 digits starting with 09."
          );
        if (z && (!/^[^@\s]+@[^@\s]+$/.test(Se) || Se.length > 254))
          return He("ایمیل معتبر وارد کنید.", "Enter a valid email.");
      }
      if (z || f.value === "password") {
        if ([...ie].length < 12 || new TextEncoder().encode(ie).length > 256)
          return He(
            "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.",
            "Use at least 12 characters and at most 256 bytes."
          );
        if (ie !== xe)
          return He("رمز و تکرار آن یکسان نیستند.", "Passwords must match.");
      }
      if (y.value && !he) return;
      const We = f.value === "profile", Te = z ? { firstName: ee, lastName: H, email: Se, phone: Ee, password: ie, confirmation: xe, nextRole: he } : {
        ...w.value ? {} : { roleId: J, status: j },
        ...We ? { name: $, phone: Ee, portrait: ce } : y.value ? { nextRole: he } : f.value === "password" ? { password: ie, confirmation: xe } : {}
      };
      u.value = !0, c.value = "";
      try {
        const $e = await fetch(
          z ? yo : yo + "/" + encodeURIComponent(M) + (We ? "" : "/" + f.value),
          {
            method: We ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(Te)
          }
        );
        if ($e.status === 409)
          return He(
            "اطلاعات تغییر کرده است. فهرست را بازخوانی کنید.",
            "Refresh the directory and retry."
          );
        if ($e.status === 400)
          return He(
            "اطلاعات، ایمیل و نقش را بررسی کنید.",
            "Check profile, email and role."
          );
        if (!$e.ok) throw Error();
        d.value = (...ue) => N(...ue), a.value = !1;
      } catch {
        c.value = n(
          "ذخیره انجام نشد. دوباره تلاش کنید.",
          "Could not save. Try again."
        );
      } finally {
        u.value = !1;
      }
    }
    const L = E(() => [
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
        options: Object.entries(l).map(([M, { label: J }]) => ({
          value: M,
          label: J
        })),
        width: 110
      }
    ]);
    async function N({ page: M, size: J, search: j, sort: he, filters: ie }, xe) {
      const ce = new URLSearchParams({ page: M, size: J, search: j });
      for (const { key: ee, desc: H } of he)
        ce.append("sort", (H ? "-" : "") + ee);
      for (const ee of ["status", "role"])
        for (const H of ie[ee] ?? []) ce.append(ee, H);
      const z = await fetch("/admin/api/modules/users/members?" + ce, {
        signal: xe
      });
      if (!z.ok) throw Error(String(z.status));
      const $ = await z.json();
      return xe.aborted || (o.value = $.roles, p.value = $.assignable || []), $;
    }
    return (M, J) => (b(), O(de, null, [
      (b(), K(nu, {
        defer: "",
        to: "#module-actions"
      }, [
        U(Ge, {
          variant: "soft",
          onClick: J[0] || (J[0] = (j) => _({}, "create"))
        }, {
          icon: A(() => [
            U(je, { name: "plus" })
          ]),
          default: A(() => [
            _e(Q(v.create[0]), 1)
          ]),
          _: 1
        })
      ])),
      U(G0, {
        class: "users-directory",
        title: n("کاربران", "Users"),
        locale: t ? "fa" : "en",
        columns: L.value,
        features: { filters: !0, actions: !0 },
        "action-width": 164,
        "load-page": d.value,
        onOpen: J[1] || (J[1] = (j) => _(j))
      }, {
        actions: A(({ row: j }) => [
          (b(!0), O(de, null, Ve(g(j), (he) => (b(), K(Ge, {
            key: he,
            size: "sm",
            variant: "soft",
            tone: v[he][2],
            "icon-label": j.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : v[he][0],
            title: v[he][0],
            onClick: Je((ie) => _(j, he), ["stop"])
          }, {
            icon: A(() => [
              U(je, {
                name: v[he][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": A(({ row: j }) => [
          T("span", J0, [
            j.thumbnail ? (b(), O("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + j.thumbnail
            }, null, 8, Y0)) : (b(), O("span", X0, Q(Array.from(j.name || j.email)[0]), 1)),
            U(Ge, {
              size: "sm",
              variant: "ghost",
              "aria-label": v.details[0] + " " + j.email,
              onClick: Je((he) => _(j, "details"), ["stop"])
            }, {
              default: A(() => [
                T("bdi", null, Q(j.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": A(({ value: j }) => [
          T("bdi", Z0, Q(j), 1)
        ]),
        "cell-phone": A(({ value: j }) => [
          T("bdi", Q0, Q(j || "—"), 1)
        ]),
        "cell-role": A(({ row: j }) => [
          j.id === "owner" ? (b(), K(h(Bl), {
            key: 0,
            tone: "info"
          }, {
            default: A(() => [
              _e(Q(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (b(), O("bdi", ew, Q(j.role || "—"), 1))
        ]),
        "cell-status": A(({ value: j }) => [
          U(h(Bl), {
            tone: l[j].tone
          }, {
            default: A(() => [
              _e(Q(l[j].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["title", "locale", "columns", "load-page"]),
      U(yr, {
        modelValue: a.value,
        "onUpdate:modelValue": J[16] || (J[16] = (j) => a.value = j),
        title: w.value ? n("نمایهٔ مالک", "Owner profile") : v[f.value][0],
        drawer: ""
      }, {
        default: A(() => [
          T("form", {
            class: "owner-profile",
            onSubmit: Je(B, ["prevent"])
          }, [
            f.value === "create" && !p.value.length ? (b(), O("p", tw, Q(n(
              "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
              "Create an assignable IAM role to add or approve members."
            )), 1)) : Z("", !0),
            f.value === "profile" || f.value === "details" ? (b(), O(de, { key: 1 }, [
              T("div", {
                class: tt(["member-name", { "profile-summary": f.value === "details" }])
              }, [
                P.value ? (b(), O("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + P.value,
                  alt: ""
                }, null, 8, nw)) : (b(), O("span", lw, Q((s.value.name || s.value.email || "—")[0]), 1)),
                f.value === "details" ? (b(), O("div", ow, [
                  T("strong", null, [
                    T("bdi", null, Q(s.value.name || "—"), 1)
                  ]),
                  T("small", null, Q(s.value.role || "—"), 1)
                ])) : (b(), O("bdi", iw, Q(s.value.name || "—"), 1)),
                s.value.status ? (b(), K(h(Bl), {
                  key: 4,
                  tone: l[s.value.status].tone
                }, {
                  default: A(() => [
                    _e(Q(l[s.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : Z("", !0)
              ], 2),
              f.value === "profile" ? (b(), O("small", rw, Q(s.value.role || "—"), 1)) : Z("", !0),
              f.value === "details" ? (b(), O(de, { key: 1 }, [
                T("bdi", aw, Q(s.value.email || "—"), 1),
                T("bdi", sw, Q(s.value.phone || "—"), 1)
              ], 64)) : Z("", !0)
            ], 64)) : f.value === "create" ? (b(), O(de, { key: 2 }, [
              U(Vt, {
                modelValue: s.value.firstName,
                "onUpdate:modelValue": J[2] || (J[2] = (j) => s.value.firstName = j),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              U(Vt, {
                modelValue: s.value.lastName,
                "onUpdate:modelValue": J[3] || (J[3] = (j) => s.value.lastName = j),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              U(Vt, {
                modelValue: s.value.email,
                "onUpdate:modelValue": J[4] || (J[4] = (j) => s.value.email = j),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              U(Vt, {
                modelValue: s.value.phone,
                "onUpdate:modelValue": J[5] || (J[5] = (j) => s.value.phone = j),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (b(), O(de, { key: 3 }, [
              T("bdi", null, Q(s.value.name || s.value.email), 1),
              T("small", null, Q(f.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            y.value ? (b(), K(oa, {
              key: 4,
              modelValue: s.value.nextRole,
              "onUpdate:modelValue": J[6] || (J[6] = (j) => s.value.nextRole = j),
              options: p.value.filter(
                (j) => f.value !== "role" || j.value !== s.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : Z("", !0),
            f.value === "password" || f.value === "create" ? (b(), O(de, { key: 5 }, [
              U(vs, {
                modelValue: s.value.password,
                "onUpdate:modelValue": J[7] || (J[7] = (j) => s.value.password = j),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              U(vs, {
                modelValue: s.value.confirmation,
                "onUpdate:modelValue": J[8] || (J[8] = (j) => s.value.confirmation = j),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : Z("", !0),
            f.value === "profile" ? (b(), O(de, { key: 6 }, [
              U(Vt, {
                modelValue: s.value.name,
                "onUpdate:modelValue": J[9] || (J[9] = (j) => s.value.name = j),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              U(Vt, {
                modelValue: s.value.phone,
                "onUpdate:modelValue": J[10] || (J[10] = (j) => s.value.phone = j),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              U(Vt, {
                modelValue: s.value.email,
                "onUpdate:modelValue": J[11] || (J[11] = (j) => s.value.email = j),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              (b(), K(By, {
                key: s.value.id + r.value,
                single: "",
                automatic: "",
                extensions: ".jpg,.jpeg,.png,.webp",
                "max-m-b": 5,
                upload: x
              })),
              P.value ? (b(), K(Ge, {
                key: 0,
                class: "remove-photo",
                variant: "soft",
                tone: "danger",
                disabled: u.value || m.value,
                onClick: J[12] || (J[12] = (j) => i.value = !0)
              }, {
                default: A(() => [
                  _e(Q(n("حذف تصویر", "Remove photo")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : Z("", !0)
            ], 64)) : Z("", !0),
            c.value ? (b(), O("p", uw, Q(c.value), 1)) : Z("", !0),
            f.value !== "details" ? (b(), O("div", cw, [
              U(Ge, {
                type: "submit",
                disabled: m.value || y.value && !s.value.nextRole,
                tone: v[f.value][2],
                busy: u.value
              }, {
                default: A(() => [
                  _e(Q(f.value === "profile" ? n("ذخیره", "Save") : v[f.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "busy"]),
              U(Ge, {
                variant: "ghost",
                disabled: u.value,
                onClick: J[13] || (J[13] = (j) => a.value = !1)
              }, {
                default: A(() => [
                  _e(Q(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])
            ])) : Z("", !0)
          ], 32),
          U(yr, {
            modelValue: i.value,
            "onUpdate:modelValue": J[15] || (J[15] = (j) => i.value = j),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: A(() => [
              T("div", dw, [
                U(Ge, {
                  variant: "ghost",
                  onClick: J[14] || (J[14] = (j) => i.value = !1)
                }, {
                  default: A(() => [
                    _e(Q(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                U(Ge, {
                  tone: "danger",
                  busy: u.value,
                  onClick: V
                }, {
                  default: A(() => [
                    _e(Q(n("تأیید حذف", "Confirm removal")), 1)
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
}, pw = /* @__PURE__ */ Bc(fw, [["__scopeId", "data-v-072f9a90"]]), vw = { class: "between" }, hw = { class: "row" }, mw = ["href"], gw = { class: "row" }, yw = ["aria-label", "aria-pressed"], bw = { class: "between catalog-top" }, ww = { key: 0 }, _w = ["aria-label", "aria-expanded"], Cw = {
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
    return (l, o) => (b(), O(de, null, [
      T("header", null, [
        T("div", vw, [
          T("div", hw, [
            T("a", {
              class: "brand",
              href: e.home
            }, Q(e.brand), 9, mw),
            o[2] || (o[2] = T("span", { class: "divider" }, null, -1)),
            T("strong", null, Q(e.title), 1),
            ae(l.$slots, "version")
          ]),
          T("div", gw, [
            ae(l.$slots, "actions"),
            T("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: o[0] || (o[0] = (i) => t.value = !t.value)
            }, [
              U(je, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, yw)
          ])
        ])
      ]),
      T("div", {
        class: tt(["layout", { rail: n.value }])
      }, [
        T("aside", null, [
          T("div", bw, [
            n.value ? Z("", !0) : (b(), O("b", ww, Q(e.menu), 1)),
            T("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: o[1] || (o[1] = (i) => {
                n.value = !n.value, l.$emit("toggle");
              })
            }, [
              U(je, {
                name: "panel-right",
                size: 18
              })
            ], 8, _w)
          ]),
          ae(l.$slots, "navigation")
        ]),
        T("main", null, [
          ae(l.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, xw = {
  key: 0,
  role: "alert"
}, Sw = ["disabled"], kw = ["aria-current", "aria-label", "title"], Ow = { key: 0 }, Ew = { key: 0 }, Aw = ["href", "aria-current", "title", "aria-label"], Pw = { key: 0 }, $w = { class: "heading page-path" }, Iw = { class: "between page-path" }, Rw = ["src"], Tw = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (y, m) => t ? y : m, l = n("پیشخوان", "Dashboard"), o = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": pw
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: y }) => ({
        ...y,
        component: o["./modules/" + y.module + "/pages/" + y.page + ".vue"]
      })
    ).filter((y) => y.component), r = [...new Set(i.map((y) => y.group))], a = R(location.hash.slice(1)), u = () => {
      a.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", u), At(() => window.removeEventListener("hashchange", u));
    const c = E(() => a.value.endsWith("/scalar")), s = E(
      () => i.find((y) => y.page === a.value.replace(/\/scalar$/, ""))
    ), d = E(() => {
      var y;
      return ((y = s.value) == null ? void 0 : y.title) ?? l;
    }), p = R(localStorage.getItem("admin-theme") === "dark"), f = R(!1), v = R(!1), g = R(!1);
    Jt(() => {
      document.body.classList.toggle("dark", p.value), localStorage.setItem("admin-theme", p.value ? "dark" : "light");
    });
    async function _() {
      v.value = !0, g.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      g.value = !0, v.value = !1;
    }
    function w() {
      location.hash = s.value.page + (c.value ? "" : "/scalar");
    }
    return (y, m) => (b(), K(Cw, {
      dark: p.value,
      "onUpdate:dark": m[0] || (m[0] = (x) => p.value = x),
      rail: f.value,
      "onUpdate:rail": m[1] || (m[1] = (x) => f.value = x),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: A(() => [
        g.value ? (b(), O("span", xw, Q(n("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Z("", !0),
        T("button", {
          type: "button",
          class: "guide sign-out",
          disabled: v.value,
          onClick: _
        }, [
          U(je, { name: "log-out" }),
          _e(Q(n("خروج", "Sign out")), 1)
        ], 8, Sw)
      ]),
      navigation: A(() => [
        T("nav", {
          class: tt(f.value ? "mini-nav" : "catalog-nav")
        }, [
          T("a", {
            href: "/admin",
            "aria-current": s.value ? void 0 : "page",
            "aria-label": h(l),
            title: h(l)
          }, [
            U(je, {
              name: "layout-dashboard",
              size: 17
            }),
            f.value ? Z("", !0) : (b(), O("span", Ow, Q(h(l)), 1))
          ], 8, kw),
          (b(), O(de, null, Ve(r, (x) => (b(), O(de, { key: x }, [
            f.value ? Z("", !0) : (b(), O("h3", Ew, Q(x), 1)),
            (b(!0), O(de, null, Ve(h(i).filter((P) => P.group === x), (P) => (b(), O("a", {
              key: P.page,
              href: "#" + P.page,
              "aria-current": s.value === P ? "page" : void 0,
              title: P.title,
              "aria-label": P.title
            }, [
              U(je, {
                name: P.icon,
                size: 17
              }, null, 8, ["name"]),
              f.value ? Z("", !0) : (b(), O("span", Pw, Q(P.title), 1))
            ], 8, Aw))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: A(() => [
        T("div", $w, [
          T("h1", null, Q(c.value && s.value ? "Scalar" : d.value), 1),
          m[2] || (m[2] = T("div", { id: "module-actions" }, null, -1))
        ]),
        T("div", Iw, [
          U(h(Dc), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ...s.value && c.value ? [{ text: d.value, href: "#" + s.value.page }, { text: "Scalar" }] : [{ text: d.value }]
            ]
          }, null, 8, ["label", "items"]),
          s.value ? (b(), K(Ge, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: w
          }, {
            default: A(() => [
              _e(Q(c.value ? n("بازگشت", "Back") : "Scalar"), 1),
              U(je, {
                name: c.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : Z("", !0)
        ]),
        s.value ? (b(), O(de, { key: 0 }, [
          c.value ? (b(), O("iframe", {
            key: 0,
            title: "Scalar",
            src: "/admin/docs/" + encodeURIComponent(s.value.module) + "?panel=1&mode=" + (p.value ? "dark" : "light")
          }, null, 8, Rw)) : (b(), K(ai(s.value.component), {
            key: s.value.page
          }))
        ], 64)) : Z("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, qw = /* @__PURE__ */ Bc(Tw, [["__scopeId", "data-v-4363e53c"]]);
cp(qw).mount("#lab");
