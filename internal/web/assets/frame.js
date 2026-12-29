/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Vs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const U = {}, st = [], Oe = () => {
}, Kn = () => !1, ss = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Bs = (e) => e.startsWith("onUpdate:"), ne = Object.assign, Ks = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Yi = Object.prototype.hasOwnProperty, j = (e, t) => Yi.call(e, t), A = Array.isArray, nt = (e) => ns(e) === "[object Map]", Wn = (e) => ns(e) === "[object Set]", R = (e) => typeof e == "function", G = (e) => typeof e == "string", Le = (e) => typeof e == "symbol", k = (e) => e !== null && typeof e == "object", kn = (e) => (k(e) || R(e)) && R(e.then) && R(e.catch), qn = Object.prototype.toString, ns = (e) => qn.call(e), Xi = (e) => ns(e).slice(8, -1), zn = (e) => ns(e) === "[object Object]", Ws = (e) => G(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, _t = /* @__PURE__ */ Vs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), is = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, Zi = /-\w/g, me = is(
  (e) => e.replace(Zi, (t) => t.slice(1).toUpperCase())
), Qi = /\B([A-Z])/g, ke = is(
  (e) => e.replace(Qi, "-$1").toLowerCase()
), rs = is((e) => e.charAt(0).toUpperCase() + e.slice(1)), ms = is(
  (e) => e ? `on${rs(e)}` : ""
), de = (e, t) => !Object.is(e, t), _s = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, Gn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, er = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let hn;
const ls = () => hn || (hn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ks(e) {
  if (A(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = G(n) ? ir(n) : ks(n);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (G(e) || k(e))
    return e;
}
const tr = /;(?![^(]*\))/g, sr = /:([^]+)/, nr = /\/\*[^]*?\*\//g;
function ir(e) {
  const t = {};
  return e.replace(nr, "").split(tr).forEach((s) => {
    if (s) {
      const n = s.split(sr);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function It(e) {
  let t = "";
  if (G(e))
    t = e;
  else if (A(e))
    for (let s = 0; s < e.length; s++) {
      const n = It(e[s]);
      n && (t += n + " ");
    }
  else if (k(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const rr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", lr = /* @__PURE__ */ Vs(rr);
function Jn(e) {
  return !!e || e === "";
}
const Yn = (e) => !!(e && e.__v_isRef === !0), Ee = (e) => G(e) ? e : e == null ? "" : A(e) || k(e) && (e.toString === qn || !R(e.toString)) ? Yn(e) ? Ee(e.value) : JSON.stringify(e, Xn, 2) : String(e), Xn = (e, t) => Yn(t) ? Xn(e, t.value) : nt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, i], r) => (s[bs(n, r) + " =>"] = i, s),
    {}
  )
} : Wn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => bs(s))
} : Le(t) ? bs(t) : k(t) && !A(t) && !zn(t) ? String(t) : t, bs = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Le(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ue;
class or {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = ue, !t && ue && (this.index = (ue.scopes || (ue.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++)
          this.scopes[t].pause();
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++)
          this.scopes[t].resume();
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = ue;
      try {
        return ue = this, t();
      } finally {
        ue = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ue, ue = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (ue = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        for (s = 0, n = this.scopes.length; s < n; s++)
          this.scopes[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function cr() {
  return ue;
}
let W;
const vs = /* @__PURE__ */ new WeakSet();
class Zn {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ue && ue.active && ue.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, vs.has(this) && (vs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ei(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, pn(this), ti(this);
    const t = W, s = be;
    W = this, be = !0;
    try {
      return this.fn();
    } finally {
      si(this), W = t, be = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Gs(t);
      this.deps = this.depsTail = void 0, pn(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? vs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ps(this) && this.run();
  }
  get dirty() {
    return Ps(this);
  }
}
let Qn = 0, bt, vt;
function ei(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = vt, vt = e;
    return;
  }
  e.next = bt, bt = e;
}
function qs() {
  Qn++;
}
function zs() {
  if (--Qn > 0)
    return;
  if (vt) {
    let t = vt;
    for (vt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; bt; ) {
    let t = bt;
    for (bt = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function ti(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function si(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === s && (s = i), Gs(n), fr(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = s;
}
function Ps(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ni(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ni(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ct) || (e.globalVersion = Ct, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ps(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = W, n = be;
  W = e, be = !0;
  try {
    ti(e);
    const i = e.fn(e._value);
    (t.version === 0 || de(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    W = s, be = n, si(e), e.flags &= -3;
  }
}
function Gs(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: i } = e;
  if (n && (n.nextSub = i, e.prevSub = void 0), i && (i.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let r = s.computed.deps; r; r = r.nextDep)
      Gs(r, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function fr(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let be = !0;
const ii = [];
function Fe() {
  ii.push(be), be = !1;
}
function $e() {
  const e = ii.pop();
  be = e === void 0 ? !0 : e;
}
function pn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = W;
    W = void 0;
    try {
      t();
    } finally {
      W = s;
    }
  }
}
let Ct = 0;
class ur {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class os {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!W || !be || W === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== W)
      s = this.activeLink = new ur(W, this), W.deps ? (s.prevDep = W.depsTail, W.depsTail.nextDep = s, W.depsTail = s) : W.deps = W.depsTail = s, ri(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = W.depsTail, s.nextDep = void 0, W.depsTail.nextDep = s, W.depsTail = s, W.deps === s && (W.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Ct++, this.notify(t);
  }
  notify(t) {
    qs();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      zs();
    }
  }
}
function ri(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ri(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Ms = /* @__PURE__ */ new WeakMap(), Ze = Symbol(
  ""
), Is = Symbol(
  ""
), Tt = Symbol(
  ""
);
function ee(e, t, s) {
  if (be && W) {
    let n = Ms.get(e);
    n || Ms.set(e, n = /* @__PURE__ */ new Map());
    let i = n.get(s);
    i || (n.set(s, i = new os()), i.map = n, i.key = s), i.track();
  }
}
function Re(e, t, s, n, i, r) {
  const l = Ms.get(e);
  if (!l) {
    Ct++;
    return;
  }
  const o = (f) => {
    f && f.trigger();
  };
  if (qs(), t === "clear")
    l.forEach(o);
  else {
    const f = A(e), d = f && Ws(s);
    if (f && s === "length") {
      const a = Number(n);
      l.forEach((p, x) => {
        (x === "length" || x === Tt || !Le(x) && x >= a) && o(p);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), d && o(l.get(Tt)), t) {
        case "add":
          f ? d && o(l.get("length")) : (o(l.get(Ze)), nt(e) && o(l.get(Is)));
          break;
        case "delete":
          f || (o(l.get(Ze)), nt(e) && o(l.get(Is)));
          break;
        case "set":
          nt(e) && o(l.get(Ze));
          break;
      }
  }
  zs();
}
function Qe(e) {
  const t = N(e);
  return t === e ? t : (ee(t, "iterate", Tt), _e(e) ? t : t.map(Z));
}
function cs(e) {
  return ee(e = N(e), "iterate", Tt), e;
}
const ar = {
  __proto__: null,
  [Symbol.iterator]() {
    return ys(this, Symbol.iterator, Z);
  },
  concat(...e) {
    return Qe(this).concat(
      ...e.map((t) => A(t) ? Qe(t) : t)
    );
  },
  entries() {
    return ys(this, "entries", (e) => (e[1] = Z(e[1]), e));
  },
  every(e, t) {
    return Me(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Me(this, "filter", e, t, (s) => s.map(Z), arguments);
  },
  find(e, t) {
    return Me(this, "find", e, t, Z, arguments);
  },
  findIndex(e, t) {
    return Me(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Me(this, "findLast", e, t, Z, arguments);
  },
  findLastIndex(e, t) {
    return Me(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Me(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return xs(this, "includes", e);
  },
  indexOf(...e) {
    return xs(this, "indexOf", e);
  },
  join(e) {
    return Qe(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return xs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Me(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ht(this, "pop");
  },
  push(...e) {
    return ht(this, "push", e);
  },
  reduce(e, ...t) {
    return gn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return gn(this, "reduceRight", e, t);
  },
  shift() {
    return ht(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Me(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ht(this, "splice", e);
  },
  toReversed() {
    return Qe(this).toReversed();
  },
  toSorted(e) {
    return Qe(this).toSorted(e);
  },
  toSpliced(...e) {
    return Qe(this).toSpliced(...e);
  },
  unshift(...e) {
    return ht(this, "unshift", e);
  },
  values() {
    return ys(this, "values", Z);
  }
};
function ys(e, t, s) {
  const n = cs(e), i = n[t]();
  return n !== e && !_e(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = s(r.value)), r;
  }), i;
}
const dr = Array.prototype;
function Me(e, t, s, n, i, r) {
  const l = cs(e), o = l !== e && !_e(e), f = l[t];
  if (f !== dr[t]) {
    const p = f.apply(e, r);
    return o ? Z(p) : p;
  }
  let d = s;
  l !== e && (o ? d = function(p, x) {
    return s.call(this, Z(p), x, e);
  } : s.length > 2 && (d = function(p, x) {
    return s.call(this, p, x, e);
  }));
  const a = f.call(l, d, n);
  return o && i ? i(a) : a;
}
function gn(e, t, s, n) {
  const i = cs(e);
  let r = s;
  return i !== e && (_e(e) ? s.length > 3 && (r = function(l, o, f) {
    return s.call(this, l, o, f, e);
  }) : r = function(l, o, f) {
    return s.call(this, l, Z(o), f, e);
  }), i[t](r, ...n);
}
function xs(e, t, s) {
  const n = N(e);
  ee(n, "iterate", Tt);
  const i = n[t](...s);
  return (i === -1 || i === !1) && Zs(s[0]) ? (s[0] = N(s[0]), n[t](...s)) : i;
}
function ht(e, t, s = []) {
  Fe(), qs();
  const n = N(e)[t].apply(e, s);
  return zs(), $e(), n;
}
const hr = /* @__PURE__ */ Vs("__proto__,__v_isRef,__isVue"), li = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Le)
);
function pr(e) {
  Le(e) || (e = String(e));
  const t = N(this);
  return ee(t, "has", e), t.hasOwnProperty(e);
}
class oi {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (s === "__v_isReactive")
      return !i;
    if (s === "__v_isReadonly")
      return i;
    if (s === "__v_isShallow")
      return r;
    if (s === "__v_raw")
      return n === (i ? r ? Cr : ai : r ? ui : fi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = A(t);
    if (!i) {
      let f;
      if (l && (f = ar[s]))
        return f;
      if (s === "hasOwnProperty")
        return pr;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      se(t) ? t : n
    );
    if ((Le(s) ? li.has(s) : hr(s)) || (i || ee(t, "get", s), r))
      return o;
    if (se(o)) {
      const f = l && Ws(s) ? o : o.value;
      return i && k(f) ? Fs(f) : f;
    }
    return k(o) ? i ? Fs(o) : Ys(o) : o;
  }
}
class ci extends oi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, i) {
    let r = t[s];
    if (!this._isShallow) {
      const f = We(r);
      if (!_e(n) && !We(n) && (r = N(r), n = N(n)), !A(t) && se(r) && !se(n))
        return f || (r.value = n), !0;
    }
    const l = A(t) && Ws(s) ? Number(s) < t.length : j(t, s), o = Reflect.set(
      t,
      s,
      n,
      se(t) ? t : i
    );
    return t === N(i) && (l ? de(n, r) && Re(t, "set", s, n) : Re(t, "add", s, n)), o;
  }
  deleteProperty(t, s) {
    const n = j(t, s);
    t[s];
    const i = Reflect.deleteProperty(t, s);
    return i && n && Re(t, "delete", s, void 0), i;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Le(s) || !li.has(s)) && ee(t, "has", s), n;
  }
  ownKeys(t) {
    return ee(
      t,
      "iterate",
      A(t) ? "length" : Ze
    ), Reflect.ownKeys(t);
  }
}
class gr extends oi {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const mr = /* @__PURE__ */ new ci(), _r = /* @__PURE__ */ new gr(), br = /* @__PURE__ */ new ci(!0);
const Rs = (e) => e, jt = (e) => Reflect.getPrototypeOf(e);
function vr(e, t, s) {
  return function(...n) {
    const i = this.__v_raw, r = N(i), l = nt(r), o = e === "entries" || e === Symbol.iterator && l, f = e === "keys" && l, d = i[e](...n), a = s ? Rs : t ? zt : Z;
    return !t && ee(
      r,
      "iterate",
      f ? Is : Ze
    ), {
      // iterator protocol
      next() {
        const { value: p, done: x } = d.next();
        return x ? { value: p, done: x } : {
          value: o ? [a(p[0]), a(p[1])] : a(p),
          done: x
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Ut(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function yr(e, t) {
  const s = {
    get(i) {
      const r = this.__v_raw, l = N(r), o = N(i);
      e || (de(i, o) && ee(l, "get", i), ee(l, "get", o));
      const { has: f } = jt(l), d = t ? Rs : e ? zt : Z;
      if (f.call(l, i))
        return d(r.get(i));
      if (f.call(l, o))
        return d(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && ee(N(i), "iterate", Ze), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = N(r), o = N(i);
      return e || (de(i, o) && ee(l, "has", i), ee(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, f = N(o), d = t ? Rs : e ? zt : Z;
      return !e && ee(f, "iterate", Ze), o.forEach((a, p) => i.call(r, d(a), d(p), l));
    }
  };
  return ne(
    s,
    e ? {
      add: Ut("add"),
      set: Ut("set"),
      delete: Ut("delete"),
      clear: Ut("clear")
    } : {
      add(i) {
        !t && !_e(i) && !We(i) && (i = N(i));
        const r = N(this);
        return jt(r).has.call(r, i) || (r.add(i), Re(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !_e(r) && !We(r) && (r = N(r));
        const l = N(this), { has: o, get: f } = jt(l);
        let d = o.call(l, i);
        d || (i = N(i), d = o.call(l, i));
        const a = f.call(l, i);
        return l.set(i, r), d ? de(r, a) && Re(l, "set", i, r) : Re(l, "add", i, r), this;
      },
      delete(i) {
        const r = N(this), { has: l, get: o } = jt(r);
        let f = l.call(r, i);
        f || (i = N(i), f = l.call(r, i)), o && o.call(r, i);
        const d = r.delete(i);
        return f && Re(r, "delete", i, void 0), d;
      },
      clear() {
        const i = N(this), r = i.size !== 0, l = i.clear();
        return r && Re(
          i,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    s[i] = vr(i, e, t);
  }), s;
}
function Js(e, t) {
  const s = yr(e, t);
  return (n, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? n : Reflect.get(
    j(s, i) && i in n ? s : n,
    i,
    r
  );
}
const xr = {
  get: /* @__PURE__ */ Js(!1, !1)
}, Sr = {
  get: /* @__PURE__ */ Js(!1, !0)
}, wr = {
  get: /* @__PURE__ */ Js(!0, !1)
};
const fi = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), ai = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap();
function Tr(e) {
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
function Er(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Tr(Xi(e));
}
function Ys(e) {
  return We(e) ? e : Xs(
    e,
    !1,
    mr,
    xr,
    fi
  );
}
function Ar(e) {
  return Xs(
    e,
    !1,
    br,
    Sr,
    ui
  );
}
function Fs(e) {
  return Xs(
    e,
    !0,
    _r,
    wr,
    ai
  );
}
function Xs(e, t, s, n, i) {
  if (!k(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Er(e);
  if (r === 0)
    return e;
  const l = i.get(e);
  if (l)
    return l;
  const o = new Proxy(
    e,
    r === 2 ? n : s
  );
  return i.set(e, o), o;
}
function it(e) {
  return We(e) ? it(e.__v_raw) : !!(e && e.__v_isReactive);
}
function We(e) {
  return !!(e && e.__v_isReadonly);
}
function _e(e) {
  return !!(e && e.__v_isShallow);
}
function Zs(e) {
  return e ? !!e.__v_raw : !1;
}
function N(e) {
  const t = e && e.__v_raw;
  return t ? N(t) : e;
}
function Or(e) {
  return !j(e, "__v_skip") && Object.isExtensible(e) && Gn(e, "__v_skip", !0), e;
}
const Z = (e) => k(e) ? Ys(e) : e, zt = (e) => k(e) ? Fs(e) : e;
function se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function pt(e) {
  return Pr(e, !1);
}
function Pr(e, t) {
  return se(e) ? e : new Mr(e, t);
}
class Mr {
  constructor(t, s) {
    this.dep = new os(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : N(t), this._value = s ? t : Z(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || _e(t) || We(t);
    t = n ? t : N(t), de(t, s) && (this._rawValue = t, this._value = n ? t : Z(t), this.dep.trigger());
  }
}
function Be(e) {
  return se(e) ? e.value : e;
}
const Ir = {
  get: (e, t, s) => t === "__v_raw" ? e : Be(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const i = e[t];
    return se(i) && !se(s) ? (i.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function di(e) {
  return it(e) ? e : new Proxy(e, Ir);
}
class Rr {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const s = this.dep = new os(), { get: n, set: i } = t(s.track.bind(s), s.trigger.bind(s));
    this._get = n, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Fr(e) {
  return new Rr(e);
}
class $r {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new os(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ct - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    W !== this)
      return ei(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ni(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Dr(e, t, s = !1) {
  let n, i;
  return R(e) ? n = e : (n = e.get, i = e.set), new $r(n, i, s);
}
const Vt = {}, Gt = /* @__PURE__ */ new WeakMap();
let Xe;
function Lr(e, t = !1, s = Xe) {
  if (s) {
    let n = Gt.get(s);
    n || Gt.set(s, n = []), n.push(e);
  }
}
function Hr(e, t, s = U) {
  const { immediate: n, deep: i, once: r, scheduler: l, augmentJob: o, call: f } = s, d = (P) => i ? P : _e(P) || i === !1 || i === 0 ? Ke(P, 1) : Ke(P);
  let a, p, x, w, O = !1, I = !1;
  if (se(e) ? (p = () => e.value, O = _e(e)) : it(e) ? (p = () => d(e), O = !0) : A(e) ? (I = !0, O = e.some((P) => it(P) || _e(P)), p = () => e.map((P) => {
    if (se(P))
      return P.value;
    if (it(P))
      return d(P);
    if (R(P))
      return f ? f(P, 2) : P();
  })) : R(e) ? t ? p = f ? () => f(e, 2) : e : p = () => {
    if (x) {
      Fe();
      try {
        x();
      } finally {
        $e();
      }
    }
    const P = Xe;
    Xe = a;
    try {
      return f ? f(e, 3, [w]) : e(w);
    } finally {
      Xe = P;
    }
  } : p = Oe, t && i) {
    const P = p, Y = i === !0 ? 1 / 0 : i;
    p = () => Ke(P(), Y);
  }
  const L = cr(), F = () => {
    a.stop(), L && L.active && Ks(L.effects, a);
  };
  if (r && t) {
    const P = t;
    t = (...Y) => {
      P(...Y), F();
    };
  }
  let D = I ? new Array(e.length).fill(Vt) : Vt;
  const H = (P) => {
    if (!(!(a.flags & 1) || !a.dirty && !P))
      if (t) {
        const Y = a.run();
        if (i || O || (I ? Y.some((Ne, ve) => de(Ne, D[ve])) : de(Y, D))) {
          x && x();
          const Ne = Xe;
          Xe = a;
          try {
            const ve = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              D === Vt ? void 0 : I && D[0] === Vt ? [] : D,
              w
            ];
            D = Y, f ? f(t, 3, ve) : (
              // @ts-expect-error
              t(...ve)
            );
          } finally {
            Xe = Ne;
          }
        }
      } else
        a.run();
  };
  return o && o(H), a = new Zn(p), a.scheduler = l ? () => l(H, !1) : H, w = (P) => Lr(P, !1, a), x = a.onStop = () => {
    const P = Gt.get(a);
    if (P) {
      if (f)
        f(P, 4);
      else
        for (const Y of P) Y();
      Gt.delete(a);
    }
  }, t ? n ? H(!0) : D = a.run() : l ? l(H.bind(null, !0), !0) : a.run(), F.pause = a.pause.bind(a), F.resume = a.resume.bind(a), F.stop = F, F;
}
function Ke(e, t = 1 / 0, s) {
  if (t <= 0 || !k(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, se(e))
    Ke(e.value, t, s);
  else if (A(e))
    for (let n = 0; n < e.length; n++)
      Ke(e[n], t, s);
  else if (Wn(e) || nt(e))
    e.forEach((n) => {
      Ke(n, t, s);
    });
  else if (zn(e)) {
    for (const n in e)
      Ke(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Ke(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Rt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (i) {
    fs(i, t, s);
  }
}
function Pe(e, t, s, n) {
  if (R(e)) {
    const i = Rt(e, t, s, n);
    return i && kn(i) && i.catch((r) => {
      fs(r, t, s);
    }), i;
  }
  if (A(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(Pe(e[r], t, s, n));
    return i;
  }
}
function fs(e, t, s, n = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || U;
  if (t) {
    let o = t.parent;
    const f = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; o; ) {
      const a = o.ec;
      if (a) {
        for (let p = 0; p < a.length; p++)
          if (a[p](e, f, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (r) {
      Fe(), Rt(r, null, 10, [
        e,
        f,
        d
      ]), $e();
      return;
    }
  }
  Nr(e, s, i, n, l);
}
function Nr(e, t, s, n = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const le = [];
let Te = -1;
const rt = [];
let Ue = null, et = 0;
const hi = /* @__PURE__ */ Promise.resolve();
let Jt = null;
function jr(e) {
  const t = Jt || hi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ur(e) {
  let t = Te + 1, s = le.length;
  for (; t < s; ) {
    const n = t + s >>> 1, i = le[n], r = Et(i);
    r < e || r === e && i.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Qs(e) {
  if (!(e.flags & 1)) {
    const t = Et(e), s = le[le.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Et(s) ? le.push(e) : le.splice(Ur(t), 0, e), e.flags |= 1, pi();
  }
}
function pi() {
  Jt || (Jt = hi.then(mi));
}
function Vr(e) {
  A(e) ? rt.push(...e) : Ue && e.id === -1 ? Ue.splice(et + 1, 0, e) : e.flags & 1 || (rt.push(e), e.flags |= 1), pi();
}
function mn(e, t, s = Te + 1) {
  for (; s < le.length; s++) {
    const n = le[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      le.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function gi(e) {
  if (rt.length) {
    const t = [...new Set(rt)].sort(
      (s, n) => Et(s) - Et(n)
    );
    if (rt.length = 0, Ue) {
      Ue.push(...t);
      return;
    }
    for (Ue = t, et = 0; et < Ue.length; et++) {
      const s = Ue[et];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    Ue = null, et = 0;
  }
}
const Et = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function mi(e) {
  try {
    for (Te = 0; Te < le.length; Te++) {
      const t = le[Te];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Rt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Te < le.length; Te++) {
      const t = le[Te];
      t && (t.flags &= -2);
    }
    Te = -1, le.length = 0, gi(), Jt = null, (le.length || rt.length) && mi();
  }
}
let oe = null, _i = null;
function Yt(e) {
  const t = oe;
  return oe = e, _i = e && e.type.__scopeId || null, t;
}
function Kt(e, t = oe, s) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && es(-1);
    const r = Yt(t);
    let l;
    try {
      l = e(...i);
    } finally {
      Yt(r), n._d && es(1);
    }
    return l;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function Je(e, t, s, n) {
  const i = e.dirs, r = t && t.dirs;
  for (let l = 0; l < i.length; l++) {
    const o = i[l];
    r && (o.oldValue = r[l].value);
    let f = o.dir[n];
    f && (Fe(), Pe(f, s, 8, [
      e.el,
      o,
      e,
      t
    ]), $e());
  }
}
const Br = Symbol("_vte"), Kr = (e) => e.__isTeleport, Wr = Symbol("_leaveCb");
function en(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, en(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function bi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Xt = /* @__PURE__ */ new WeakMap();
function yt(e, t, s, n, i = !1) {
  if (A(e)) {
    e.forEach(
      (O, I) => yt(
        O,
        t && (A(t) ? t[I] : t),
        s,
        n,
        i
      )
    );
    return;
  }
  if (lt(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && yt(e, t, s, n.component.subTree);
    return;
  }
  const r = n.shapeFlag & 4 ? ln(n.component) : n.el, l = i ? null : r, { i: o, r: f } = e, d = t && t.r, a = o.refs === U ? o.refs = {} : o.refs, p = o.setupState, x = N(p), w = p === U ? Kn : (O) => j(x, O);
  if (d != null && d !== f) {
    if (_n(t), G(d))
      a[d] = null, w(d) && (p[d] = null);
    else if (se(d)) {
      d.value = null;
      const O = t;
      O.k && (a[O.k] = null);
    }
  }
  if (R(f))
    Rt(f, o, 12, [l, a]);
  else {
    const O = G(f), I = se(f);
    if (O || I) {
      const L = () => {
        if (e.f) {
          const F = O ? w(f) ? p[f] : a[f] : f.value;
          if (i)
            A(F) && Ks(F, r);
          else if (A(F))
            F.includes(r) || F.push(r);
          else if (O)
            a[f] = [r], w(f) && (p[f] = a[f]);
          else {
            const D = [r];
            f.value = D, e.k && (a[e.k] = D);
          }
        } else O ? (a[f] = l, w(f) && (p[f] = l)) : I && (f.value = l, e.k && (a[e.k] = l));
      };
      if (l) {
        const F = () => {
          L(), Xt.delete(e);
        };
        F.id = -1, Xt.set(e, F), pe(F, s);
      } else
        _n(e), L();
    }
  }
}
function _n(e) {
  const t = Xt.get(e);
  t && (t.flags |= 8, Xt.delete(e));
}
ls().requestIdleCallback;
ls().cancelIdleCallback;
const lt = (e) => !!e.type.__asyncLoader, vi = (e) => e.type.__isKeepAlive;
function kr(e, t) {
  yi(e, "a", t);
}
function qr(e, t) {
  yi(e, "da", t);
}
function yi(e, t, s = te) {
  const n = e.__wdc || (e.__wdc = () => {
    let i = s;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (us(t, n, s), s) {
    let i = s.parent;
    for (; i && i.parent; )
      vi(i.parent.vnode) && zr(n, t, s, i), i = i.parent;
  }
}
function zr(e, t, s, n) {
  const i = us(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  tn(() => {
    Ks(n[t], i);
  }, s);
}
function us(e, t, s = te, n = !1) {
  if (s) {
    const i = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...l) => {
      Fe();
      const o = Ft(s), f = Pe(t, s, e, l);
      return o(), $e(), f;
    });
    return n ? i.unshift(r) : i.push(r), r;
  }
}
const He = (e) => (t, s = te) => {
  (!Mt || e === "sp") && us(e, (...n) => t(...n), s);
}, Gr = He("bm"), Jr = He("m"), Yr = He(
  "bu"
), Xr = He("u"), Zr = He(
  "bum"
), tn = He("um"), Qr = He(
  "sp"
), el = He("rtg"), tl = He("rtc");
function sl(e, t = te) {
  us("ec", e, t);
}
const nl = "components", xi = Symbol.for("v-ndc");
function il(e) {
  return G(e) ? rl(nl, e, !1) || e : e || xi;
}
function rl(e, t, s = !0, n = !1) {
  const i = oe || te;
  if (i) {
    const r = i.type;
    {
      const o = Gl(
        r,
        !1
      );
      if (o && (o === t || o === me(t) || o === rs(me(t))))
        return r;
    }
    const l = (
      // local registration
      // check instance[type] first which is resolved for options API
      bn(i[e] || r[e], t) || // global registration
      bn(i.appContext[e], t)
    );
    return !l && n ? r : l;
  }
}
function bn(e, t) {
  return e && (e[t] || e[me(t)] || e[rs(me(t))]);
}
function vn(e, t, s, n) {
  let i;
  const r = s, l = A(e);
  if (l || G(e)) {
    const o = l && it(e);
    let f = !1, d = !1;
    o && (f = !_e(e), d = We(e), e = cs(e)), i = new Array(e.length);
    for (let a = 0, p = e.length; a < p; a++)
      i[a] = t(
        f ? d ? zt(Z(e[a])) : Z(e[a]) : e[a],
        a,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let o = 0; o < e; o++)
      i[o] = t(o + 1, o, void 0, r);
  } else if (k(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (o, f) => t(o, f, void 0, r)
      );
    else {
      const o = Object.keys(e);
      i = new Array(o.length);
      for (let f = 0, d = o.length; f < d; f++) {
        const a = o[f];
        i[f] = t(e[a], a, f, r);
      }
    }
  else
    i = [];
  return i;
}
function Bt(e, t, s = {}, n, i) {
  if (oe.ce || oe.parent && lt(oe.parent) && oe.parent.ce) {
    const d = Object.keys(s).length > 0;
    return t !== "default" && (s.name = t), X(), Ot(
      Q,
      null,
      [J("slot", s, n)],
      d ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), X();
  const l = r && Si(r(s)), o = s.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  l && l.key, f = Ot(
    Q,
    {
      key: (o && !Le(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!l && n ? "_fb" : "")
    },
    l || [],
    l && e._ === 1 ? 64 : -2
  );
  return f.scopeId && (f.slotScopeIds = [f.scopeId + "-s"]), r && r._c && (r._d = !0), f;
}
function Si(e) {
  return e.some((t) => Pt(t) ? !(t.type === De || t.type === Q && !Si(t.children)) : !0) ? e : null;
}
const $s = (e) => e ? Wi(e) ? ln(e) : $s(e.parent) : null, xt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ne(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => $s(e.parent),
    $root: (e) => $s(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ci(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Qs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = jr.bind(e.proxy)),
    $watch: (e) => Pl.bind(e)
  })
), Ss = (e, t) => e !== U && !e.__isScriptSetup && j(e, t), ll = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: i, props: r, accessCache: l, type: o, appContext: f } = e;
    let d;
    if (t[0] !== "$") {
      const w = l[t];
      if (w !== void 0)
        switch (w) {
          case 1:
            return n[t];
          case 2:
            return i[t];
          case 4:
            return s[t];
          case 3:
            return r[t];
        }
      else {
        if (Ss(n, t))
          return l[t] = 1, n[t];
        if (i !== U && j(i, t))
          return l[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && j(d, t)
        )
          return l[t] = 3, r[t];
        if (s !== U && j(s, t))
          return l[t] = 4, s[t];
        Ds && (l[t] = 0);
      }
    }
    const a = xt[t];
    let p, x;
    if (a)
      return t === "$attrs" && ee(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (s !== U && j(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      x = f.config.globalProperties, j(x, t)
    )
      return x[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: i, ctx: r } = e;
    return Ss(i, t) ? (i[t] = s, !0) : n !== U && j(n, t) ? (n[t] = s, !0) : j(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: i, propsOptions: r, type: l }
  }, o) {
    let f, d;
    return !!(s[o] || e !== U && o[0] !== "$" && j(e, o) || Ss(t, o) || (f = r[0]) && j(f, o) || j(n, o) || j(xt, o) || j(i.config.globalProperties, o) || (d = l.__cssModules) && d[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : j(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function Zt(e) {
  return A(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
function yn(e, t) {
  return !e || !t ? e || t : A(e) && A(t) ? e.concat(t) : ne({}, Zt(e), Zt(t));
}
let Ds = !0;
function ol(e) {
  const t = Ci(e), s = e.proxy, n = e.ctx;
  Ds = !1, t.beforeCreate && xn(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: l,
    watch: o,
    provide: f,
    inject: d,
    // lifecycle
    created: a,
    beforeMount: p,
    mounted: x,
    beforeUpdate: w,
    updated: O,
    activated: I,
    deactivated: L,
    beforeDestroy: F,
    beforeUnmount: D,
    destroyed: H,
    unmounted: P,
    render: Y,
    renderTracked: Ne,
    renderTriggered: ve,
    errorCaptured: je,
    serverPrefetch: $t,
    // public API
    expose: qe,
    inheritAttrs: ft,
    // assets
    components: Dt,
    directives: Lt,
    filters: ps
  } = t;
  if (d && cl(d, n, null), l)
    for (const q in l) {
      const B = l[q];
      R(B) && (n[q] = B.bind(s));
    }
  if (i) {
    const q = i.call(s, s);
    k(q) && (e.data = Ys(q));
  }
  if (Ds = !0, r)
    for (const q in r) {
      const B = r[q], ze = R(B) ? B.bind(s, s) : R(B.get) ? B.get.bind(s, s) : Oe, Ht = !R(B) && R(B.set) ? B.set.bind(s) : Oe, Ge = js({
        get: ze,
        set: Ht
      });
      Object.defineProperty(n, q, {
        enumerable: !0,
        configurable: !0,
        get: () => Ge.value,
        set: (ye) => Ge.value = ye
      });
    }
  if (o)
    for (const q in o)
      wi(o[q], n, s, q);
  if (f) {
    const q = R(f) ? f.call(s) : f;
    Reflect.ownKeys(q).forEach((B) => {
      pl(B, q[B]);
    });
  }
  a && xn(a, e, "c");
  function ie(q, B) {
    A(B) ? B.forEach((ze) => q(ze.bind(s))) : B && q(B.bind(s));
  }
  if (ie(Gr, p), ie(Jr, x), ie(Yr, w), ie(Xr, O), ie(kr, I), ie(qr, L), ie(sl, je), ie(tl, Ne), ie(el, ve), ie(Zr, D), ie(tn, P), ie(Qr, $t), A(qe))
    if (qe.length) {
      const q = e.exposed || (e.exposed = {});
      qe.forEach((B) => {
        Object.defineProperty(q, B, {
          get: () => s[B],
          set: (ze) => s[B] = ze,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Y && e.render === Oe && (e.render = Y), ft != null && (e.inheritAttrs = ft), Dt && (e.components = Dt), Lt && (e.directives = Lt), $t && bi(e);
}
function cl(e, t, s = Oe) {
  A(e) && (e = Ls(e));
  for (const n in e) {
    const i = e[n];
    let r;
    k(i) ? "default" in i ? r = Wt(
      i.from || n,
      i.default,
      !0
    ) : r = Wt(i.from || n) : r = Wt(i), se(r) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[n] = r;
  }
}
function xn(e, t, s) {
  Pe(
    A(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function wi(e, t, s, n) {
  let i = n.includes(".") ? Li(s, n) : () => s[n];
  if (G(e)) {
    const r = t[e];
    R(r) && Cs(i, r);
  } else if (R(e))
    Cs(i, e.bind(s));
  else if (k(e))
    if (A(e))
      e.forEach((r) => wi(r, t, s, n));
    else {
      const r = R(e.handler) ? e.handler.bind(s) : t[e.handler];
      R(r) && Cs(i, r, e);
    }
}
function Ci(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = r.get(t);
  let f;
  return o ? f = o : !i.length && !s && !n ? f = t : (f = {}, i.length && i.forEach(
    (d) => Qt(f, d, l, !0)
  ), Qt(f, t, l)), k(t) && r.set(t, f), f;
}
function Qt(e, t, s, n = !1) {
  const { mixins: i, extends: r } = t;
  r && Qt(e, r, s, !0), i && i.forEach(
    (l) => Qt(e, l, s, !0)
  );
  for (const l in t)
    if (!(n && l === "expose")) {
      const o = fl[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const fl = {
  data: Sn,
  props: wn,
  emits: wn,
  // objects
  methods: mt,
  computed: mt,
  // lifecycle
  beforeCreate: re,
  created: re,
  beforeMount: re,
  mounted: re,
  beforeUpdate: re,
  updated: re,
  beforeDestroy: re,
  beforeUnmount: re,
  destroyed: re,
  unmounted: re,
  activated: re,
  deactivated: re,
  errorCaptured: re,
  serverPrefetch: re,
  // assets
  components: mt,
  directives: mt,
  // watch
  watch: al,
  // provide / inject
  provide: Sn,
  inject: ul
};
function Sn(e, t) {
  return t ? e ? function() {
    return ne(
      R(e) ? e.call(this, this) : e,
      R(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ul(e, t) {
  return mt(Ls(e), Ls(t));
}
function Ls(e) {
  if (A(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function re(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function mt(e, t) {
  return e ? ne(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function wn(e, t) {
  return e ? A(e) && A(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ne(
    /* @__PURE__ */ Object.create(null),
    Zt(e),
    Zt(t ?? {})
  ) : t;
}
function al(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = ne(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = re(e[n], t[n]);
  return s;
}
function Ti() {
  return {
    app: null,
    config: {
      isNativeTag: Kn,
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
let dl = 0;
function hl(e, t) {
  return function(n, i = null) {
    R(n) || (n = ne({}, n)), i != null && !k(i) && (i = null);
    const r = Ti(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let f = !1;
    const d = r.app = {
      _uid: dl++,
      _component: n,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Yl,
      get config() {
        return r.config;
      },
      set config(a) {
      },
      use(a, ...p) {
        return l.has(a) || (a && R(a.install) ? (l.add(a), a.install(d, ...p)) : R(a) && (l.add(a), a(d, ...p))), d;
      },
      mixin(a) {
        return r.mixins.includes(a) || r.mixins.push(a), d;
      },
      component(a, p) {
        return p ? (r.components[a] = p, d) : r.components[a];
      },
      directive(a, p) {
        return p ? (r.directives[a] = p, d) : r.directives[a];
      },
      mount(a, p, x) {
        if (!f) {
          const w = d._ceVNode || J(n, i);
          return w.appContext = r, x === !0 ? x = "svg" : x === !1 && (x = void 0), e(w, a, x), f = !0, d._container = a, a.__vue_app__ = d, ln(w.component);
        }
      },
      onUnmount(a) {
        o.push(a);
      },
      unmount() {
        f && (Pe(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(a, p) {
        return r.provides[a] = p, d;
      },
      runWithContext(a) {
        const p = ot;
        ot = d;
        try {
          return a();
        } finally {
          ot = p;
        }
      }
    };
    return d;
  };
}
let ot = null;
function pl(e, t) {
  if (te) {
    let s = te.provides;
    const n = te.parent && te.parent.provides;
    n === s && (s = te.provides = Object.create(n)), s[e] = t;
  }
}
function Wt(e, t, s = !1) {
  const n = Ki();
  if (n || ot) {
    let i = ot ? ot._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return s && R(t) ? t.call(n && n.proxy) : t;
  }
}
const Ei = {}, Ai = () => Object.create(Ei), Oi = (e) => Object.getPrototypeOf(e) === Ei;
function gl(e, t, s, n = !1) {
  const i = {}, r = Ai();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Pi(e, t, i, r);
  for (const l in e.propsOptions[0])
    l in i || (i[l] = void 0);
  s ? e.props = n ? i : Ar(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function ml(e, t, s, n) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = N(i), [f] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const a = e.vnode.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        let x = a[p];
        if (ds(e.emitsOptions, x))
          continue;
        const w = t[x];
        if (f)
          if (j(r, x))
            w !== r[x] && (r[x] = w, d = !0);
          else {
            const O = me(x);
            i[O] = Hs(
              f,
              o,
              O,
              w,
              e,
              !1
            );
          }
        else
          w !== r[x] && (r[x] = w, d = !0);
      }
    }
  } else {
    Pi(e, t, i, r) && (d = !0);
    let a;
    for (const p in o)
      (!t || // for camelCase
      !j(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = ke(p)) === p || !j(t, a))) && (f ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[a] !== void 0) && (i[p] = Hs(
        f,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete i[p]);
    if (r !== o)
      for (const p in r)
        (!t || !j(t, p)) && (delete r[p], d = !0);
  }
  d && Re(e.attrs, "set", "");
}
function Pi(e, t, s, n) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let f in t) {
      if (_t(f))
        continue;
      const d = t[f];
      let a;
      i && j(i, a = me(f)) ? !r || !r.includes(a) ? s[a] = d : (o || (o = {}))[a] = d : ds(e.emitsOptions, f) || (!(f in n) || d !== n[f]) && (n[f] = d, l = !0);
    }
  if (r) {
    const f = N(s), d = o || U;
    for (let a = 0; a < r.length; a++) {
      const p = r[a];
      s[p] = Hs(
        i,
        f,
        p,
        d[p],
        e,
        !j(d, p)
      );
    }
  }
  return l;
}
function Hs(e, t, s, n, i, r) {
  const l = e[s];
  if (l != null) {
    const o = j(l, "default");
    if (o && n === void 0) {
      const f = l.default;
      if (l.type !== Function && !l.skipFactory && R(f)) {
        const { propsDefaults: d } = i;
        if (s in d)
          n = d[s];
        else {
          const a = Ft(i);
          n = d[s] = f.call(
            null,
            t
          ), a();
        }
      } else
        n = f;
      i.ce && i.ce._setProp(s, n);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !o ? n = !1 : l[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === ke(s)) && (n = !0));
  }
  return n;
}
const _l = /* @__PURE__ */ new WeakMap();
function Mi(e, t, s = !1) {
  const n = s ? _l : t.propsCache, i = n.get(e);
  if (i)
    return i;
  const r = e.props, l = {}, o = [];
  let f = !1;
  if (!R(e)) {
    const a = (p) => {
      f = !0;
      const [x, w] = Mi(p, t, !0);
      ne(l, x), w && o.push(...w);
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!r && !f)
    return k(e) && n.set(e, st), st;
  if (A(r))
    for (let a = 0; a < r.length; a++) {
      const p = me(r[a]);
      Cn(p) && (l[p] = U);
    }
  else if (r)
    for (const a in r) {
      const p = me(a);
      if (Cn(p)) {
        const x = r[a], w = l[p] = A(x) || R(x) ? { type: x } : ne({}, x), O = w.type;
        let I = !1, L = !0;
        if (A(O))
          for (let F = 0; F < O.length; ++F) {
            const D = O[F], H = R(D) && D.name;
            if (H === "Boolean") {
              I = !0;
              break;
            } else H === "String" && (L = !1);
          }
        else
          I = R(O) && O.name === "Boolean";
        w[
          0
          /* shouldCast */
        ] = I, w[
          1
          /* shouldCastTrue */
        ] = L, (I || j(w, "default")) && o.push(p);
      }
    }
  const d = [l, o];
  return k(e) && n.set(e, d), d;
}
function Cn(e) {
  return e[0] !== "$" && !_t(e);
}
const sn = (e) => e === "_" || e === "_ctx" || e === "$stable", nn = (e) => A(e) ? e.map(Ae) : [Ae(e)], bl = (e, t, s) => {
  if (t._n)
    return t;
  const n = Kt((...i) => nn(t(...i)), s);
  return n._c = !1, n;
}, Ii = (e, t, s) => {
  const n = e._ctx;
  for (const i in e) {
    if (sn(i)) continue;
    const r = e[i];
    if (R(r))
      t[i] = bl(i, r, n);
    else if (r != null) {
      const l = nn(r);
      t[i] = () => l;
    }
  }
}, Ri = (e, t) => {
  const s = nn(t);
  e.slots.default = () => s;
}, Fi = (e, t, s) => {
  for (const n in t)
    (s || !sn(n)) && (e[n] = t[n]);
}, vl = (e, t, s) => {
  const n = e.slots = Ai();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Fi(n, t, s), s && Gn(n, "_", i, !0)) : Ii(t, n);
  } else t && Ri(e, t);
}, yl = (e, t, s) => {
  const { vnode: n, slots: i } = e;
  let r = !0, l = U;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? r = !1 : Fi(i, t, s) : (r = !t.$stable, Ii(t, i)), l = t;
  } else t && (Ri(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !sn(o) && l[o] == null && delete i[o];
}, pe = Ll;
function xl(e) {
  return Sl(e);
}
function Sl(e, t) {
  const s = ls();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: i,
    patchProp: r,
    createElement: l,
    createText: o,
    createComment: f,
    setText: d,
    setElementText: a,
    parentNode: p,
    nextSibling: x,
    setScopeId: w = Oe,
    insertStaticContent: O
  } = e, I = (c, u, h, _ = null, g = null, m = null, S = void 0, y = null, v = !!u.dynamicChildren) => {
    if (c === u)
      return;
    c && !gt(c, u) && (_ = Nt(c), ye(c, g, m, !0), c = null), u.patchFlag === -2 && (v = !1, u.dynamicChildren = null);
    const { type: b, ref: E, shapeFlag: C } = u;
    switch (b) {
      case hs:
        L(c, u, h, _);
        break;
      case De:
        F(c, u, h, _);
        break;
      case Ts:
        c == null && D(u, h, _, S);
        break;
      case Q:
        Dt(
          c,
          u,
          h,
          _,
          g,
          m,
          S,
          y,
          v
        );
        break;
      default:
        C & 1 ? Y(
          c,
          u,
          h,
          _,
          g,
          m,
          S,
          y,
          v
        ) : C & 6 ? Lt(
          c,
          u,
          h,
          _,
          g,
          m,
          S,
          y,
          v
        ) : (C & 64 || C & 128) && b.process(
          c,
          u,
          h,
          _,
          g,
          m,
          S,
          y,
          v,
          at
        );
    }
    E != null && g ? yt(E, c && c.ref, m, u || c, !u) : E == null && c && c.ref != null && yt(c.ref, null, m, c, !0);
  }, L = (c, u, h, _) => {
    if (c == null)
      n(
        u.el = o(u.children),
        h,
        _
      );
    else {
      const g = u.el = c.el;
      u.children !== c.children && d(g, u.children);
    }
  }, F = (c, u, h, _) => {
    c == null ? n(
      u.el = f(u.children || ""),
      h,
      _
    ) : u.el = c.el;
  }, D = (c, u, h, _) => {
    [c.el, c.anchor] = O(
      c.children,
      u,
      h,
      _,
      c.el,
      c.anchor
    );
  }, H = ({ el: c, anchor: u }, h, _) => {
    let g;
    for (; c && c !== u; )
      g = x(c), n(c, h, _), c = g;
    n(u, h, _);
  }, P = ({ el: c, anchor: u }) => {
    let h;
    for (; c && c !== u; )
      h = x(c), i(c), c = h;
    i(u);
  }, Y = (c, u, h, _, g, m, S, y, v) => {
    u.type === "svg" ? S = "svg" : u.type === "math" && (S = "mathml"), c == null ? Ne(
      u,
      h,
      _,
      g,
      m,
      S,
      y,
      v
    ) : $t(
      c,
      u,
      g,
      m,
      S,
      y,
      v
    );
  }, Ne = (c, u, h, _, g, m, S, y) => {
    let v, b;
    const { props: E, shapeFlag: C, transition: T, dirs: M } = c;
    if (v = c.el = l(
      c.type,
      m,
      E && E.is,
      E
    ), C & 8 ? a(v, c.children) : C & 16 && je(
      c.children,
      v,
      null,
      _,
      g,
      ws(c, m),
      S,
      y
    ), M && Je(c, null, _, "created"), ve(v, c, c.scopeId, S, _), E) {
      for (const K in E)
        K !== "value" && !_t(K) && r(v, K, null, E[K], m, _);
      "value" in E && r(v, "value", null, E.value, m), (b = E.onVnodeBeforeMount) && Ce(b, _, c);
    }
    M && Je(c, null, _, "beforeMount");
    const $ = wl(g, T);
    $ && T.beforeEnter(v), n(v, u, h), ((b = E && E.onVnodeMounted) || $ || M) && pe(() => {
      b && Ce(b, _, c), $ && T.enter(v), M && Je(c, null, _, "mounted");
    }, g);
  }, ve = (c, u, h, _, g) => {
    if (h && w(c, h), _)
      for (let m = 0; m < _.length; m++)
        w(c, _[m]);
    if (g) {
      let m = g.subTree;
      if (u === m || ji(m.type) && (m.ssContent === u || m.ssFallback === u)) {
        const S = g.vnode;
        ve(
          c,
          S,
          S.scopeId,
          S.slotScopeIds,
          g.parent
        );
      }
    }
  }, je = (c, u, h, _, g, m, S, y, v = 0) => {
    for (let b = v; b < c.length; b++) {
      const E = c[b] = y ? Ve(c[b]) : Ae(c[b]);
      I(
        null,
        E,
        u,
        h,
        _,
        g,
        m,
        S,
        y
      );
    }
  }, $t = (c, u, h, _, g, m, S) => {
    const y = u.el = c.el;
    let { patchFlag: v, dynamicChildren: b, dirs: E } = u;
    v |= c.patchFlag & 16;
    const C = c.props || U, T = u.props || U;
    let M;
    if (h && Ye(h, !1), (M = T.onVnodeBeforeUpdate) && Ce(M, h, u, c), E && Je(u, c, h, "beforeUpdate"), h && Ye(h, !0), (C.innerHTML && T.innerHTML == null || C.textContent && T.textContent == null) && a(y, ""), b ? qe(
      c.dynamicChildren,
      b,
      y,
      h,
      _,
      ws(u, g),
      m
    ) : S || B(
      c,
      u,
      y,
      null,
      h,
      _,
      ws(u, g),
      m,
      !1
    ), v > 0) {
      if (v & 16)
        ft(y, C, T, h, g);
      else if (v & 2 && C.class !== T.class && r(y, "class", null, T.class, g), v & 4 && r(y, "style", C.style, T.style, g), v & 8) {
        const $ = u.dynamicProps;
        for (let K = 0; K < $.length; K++) {
          const V = $[K], ce = C[V], fe = T[V];
          (fe !== ce || V === "value") && r(y, V, ce, fe, g, h);
        }
      }
      v & 1 && c.children !== u.children && a(y, u.children);
    } else !S && b == null && ft(y, C, T, h, g);
    ((M = T.onVnodeUpdated) || E) && pe(() => {
      M && Ce(M, h, u, c), E && Je(u, c, h, "updated");
    }, _);
  }, qe = (c, u, h, _, g, m, S) => {
    for (let y = 0; y < u.length; y++) {
      const v = c[y], b = u[y], E = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        v.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (v.type === Q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !gt(v, b) || // - In the case of a component, it could contain anything.
        v.shapeFlag & 198) ? p(v.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          h
        )
      );
      I(
        v,
        b,
        E,
        null,
        _,
        g,
        m,
        S,
        !0
      );
    }
  }, ft = (c, u, h, _, g) => {
    if (u !== h) {
      if (u !== U)
        for (const m in u)
          !_t(m) && !(m in h) && r(
            c,
            m,
            u[m],
            null,
            g,
            _
          );
      for (const m in h) {
        if (_t(m)) continue;
        const S = h[m], y = u[m];
        S !== y && m !== "value" && r(c, m, y, S, g, _);
      }
      "value" in h && r(c, "value", u.value, h.value, g);
    }
  }, Dt = (c, u, h, _, g, m, S, y, v) => {
    const b = u.el = c ? c.el : o(""), E = u.anchor = c ? c.anchor : o("");
    let { patchFlag: C, dynamicChildren: T, slotScopeIds: M } = u;
    M && (y = y ? y.concat(M) : M), c == null ? (n(b, h, _), n(E, h, _), je(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      h,
      E,
      g,
      m,
      S,
      y,
      v
    )) : C > 0 && C & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (qe(
      c.dynamicChildren,
      T,
      h,
      g,
      m,
      S,
      y
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || g && u === g.subTree) && $i(
      c,
      u,
      !0
      /* shallow */
    )) : B(
      c,
      u,
      h,
      E,
      g,
      m,
      S,
      y,
      v
    );
  }, Lt = (c, u, h, _, g, m, S, y, v) => {
    u.slotScopeIds = y, c == null ? u.shapeFlag & 512 ? g.ctx.activate(
      u,
      h,
      _,
      S,
      v
    ) : ps(
      u,
      h,
      _,
      g,
      m,
      S,
      v
    ) : on(c, u, v);
  }, ps = (c, u, h, _, g, m, S) => {
    const y = c.component = Kl(
      c,
      _,
      g
    );
    if (vi(c) && (y.ctx.renderer = at), Wl(y, !1, S), y.asyncDep) {
      if (g && g.registerDep(y, ie, S), !c.el) {
        const v = y.subTree = J(De);
        F(null, v, u, h), c.placeholder = v.el;
      }
    } else
      ie(
        y,
        c,
        u,
        h,
        g,
        m,
        S
      );
  }, on = (c, u, h) => {
    const _ = u.component = c.component;
    if ($l(c, u, h))
      if (_.asyncDep && !_.asyncResolved) {
        q(_, u, h);
        return;
      } else
        _.next = u, _.update();
    else
      u.el = c.el, _.vnode = u;
  }, ie = (c, u, h, _, g, m, S) => {
    const y = () => {
      if (c.isMounted) {
        let { next: C, bu: T, u: M, parent: $, vnode: K } = c;
        {
          const Se = Di(c);
          if (Se) {
            C && (C.el = K.el, q(c, C, S)), Se.asyncDep.then(() => {
              c.isUnmounted || y();
            });
            return;
          }
        }
        let V = C, ce;
        Ye(c, !1), C ? (C.el = K.el, q(c, C, S)) : C = K, T && _s(T), (ce = C.props && C.props.onVnodeBeforeUpdate) && Ce(ce, $, C, K), Ye(c, !0);
        const fe = An(c), xe = c.subTree;
        c.subTree = fe, I(
          xe,
          fe,
          // parent may have changed if it's in a teleport
          p(xe.el),
          // anchor may have changed if it's in a fragment
          Nt(xe),
          c,
          g,
          m
        ), C.el = fe.el, V === null && Dl(c, fe.el), M && pe(M, g), (ce = C.props && C.props.onVnodeUpdated) && pe(
          () => Ce(ce, $, C, K),
          g
        );
      } else {
        let C;
        const { el: T, props: M } = u, { bm: $, m: K, parent: V, root: ce, type: fe } = c, xe = lt(u);
        Ye(c, !1), $ && _s($), !xe && (C = M && M.onVnodeBeforeMount) && Ce(C, V, u), Ye(c, !0);
        {
          ce.ce && // @ts-expect-error _def is private
          ce.ce._def.shadowRoot !== !1 && ce.ce._injectChildStyle(fe);
          const Se = c.subTree = An(c);
          I(
            null,
            Se,
            h,
            _,
            c,
            g,
            m
          ), u.el = Se.el;
        }
        if (K && pe(K, g), !xe && (C = M && M.onVnodeMounted)) {
          const Se = u;
          pe(
            () => Ce(C, V, Se),
            g
          );
        }
        (u.shapeFlag & 256 || V && lt(V.vnode) && V.vnode.shapeFlag & 256) && c.a && pe(c.a, g), c.isMounted = !0, u = h = _ = null;
      }
    };
    c.scope.on();
    const v = c.effect = new Zn(y);
    c.scope.off();
    const b = c.update = v.run.bind(v), E = c.job = v.runIfDirty.bind(v);
    E.i = c, E.id = c.uid, v.scheduler = () => Qs(E), Ye(c, !0), b();
  }, q = (c, u, h) => {
    u.component = c;
    const _ = c.vnode.props;
    c.vnode = u, c.next = null, ml(c, u.props, _, h), yl(c, u.children, h), Fe(), mn(c), $e();
  }, B = (c, u, h, _, g, m, S, y, v = !1) => {
    const b = c && c.children, E = c ? c.shapeFlag : 0, C = u.children, { patchFlag: T, shapeFlag: M } = u;
    if (T > 0) {
      if (T & 128) {
        Ht(
          b,
          C,
          h,
          _,
          g,
          m,
          S,
          y,
          v
        );
        return;
      } else if (T & 256) {
        ze(
          b,
          C,
          h,
          _,
          g,
          m,
          S,
          y,
          v
        );
        return;
      }
    }
    M & 8 ? (E & 16 && ut(b, g, m), C !== b && a(h, C)) : E & 16 ? M & 16 ? Ht(
      b,
      C,
      h,
      _,
      g,
      m,
      S,
      y,
      v
    ) : ut(b, g, m, !0) : (E & 8 && a(h, ""), M & 16 && je(
      C,
      h,
      _,
      g,
      m,
      S,
      y,
      v
    ));
  }, ze = (c, u, h, _, g, m, S, y, v) => {
    c = c || st, u = u || st;
    const b = c.length, E = u.length, C = Math.min(b, E);
    let T;
    for (T = 0; T < C; T++) {
      const M = u[T] = v ? Ve(u[T]) : Ae(u[T]);
      I(
        c[T],
        M,
        h,
        null,
        g,
        m,
        S,
        y,
        v
      );
    }
    b > E ? ut(
      c,
      g,
      m,
      !0,
      !1,
      C
    ) : je(
      u,
      h,
      _,
      g,
      m,
      S,
      y,
      v,
      C
    );
  }, Ht = (c, u, h, _, g, m, S, y, v) => {
    let b = 0;
    const E = u.length;
    let C = c.length - 1, T = E - 1;
    for (; b <= C && b <= T; ) {
      const M = c[b], $ = u[b] = v ? Ve(u[b]) : Ae(u[b]);
      if (gt(M, $))
        I(
          M,
          $,
          h,
          null,
          g,
          m,
          S,
          y,
          v
        );
      else
        break;
      b++;
    }
    for (; b <= C && b <= T; ) {
      const M = c[C], $ = u[T] = v ? Ve(u[T]) : Ae(u[T]);
      if (gt(M, $))
        I(
          M,
          $,
          h,
          null,
          g,
          m,
          S,
          y,
          v
        );
      else
        break;
      C--, T--;
    }
    if (b > C) {
      if (b <= T) {
        const M = T + 1, $ = M < E ? u[M].el : _;
        for (; b <= T; )
          I(
            null,
            u[b] = v ? Ve(u[b]) : Ae(u[b]),
            h,
            $,
            g,
            m,
            S,
            y,
            v
          ), b++;
      }
    } else if (b > T)
      for (; b <= C; )
        ye(c[b], g, m, !0), b++;
    else {
      const M = b, $ = b, K = /* @__PURE__ */ new Map();
      for (b = $; b <= T; b++) {
        const he = u[b] = v ? Ve(u[b]) : Ae(u[b]);
        he.key != null && K.set(he.key, b);
      }
      let V, ce = 0;
      const fe = T - $ + 1;
      let xe = !1, Se = 0;
      const dt = new Array(fe);
      for (b = 0; b < fe; b++) dt[b] = 0;
      for (b = M; b <= C; b++) {
        const he = c[b];
        if (ce >= fe) {
          ye(he, g, m, !0);
          continue;
        }
        let we;
        if (he.key != null)
          we = K.get(he.key);
        else
          for (V = $; V <= T; V++)
            if (dt[V - $] === 0 && gt(he, u[V])) {
              we = V;
              break;
            }
        we === void 0 ? ye(he, g, m, !0) : (dt[we - $] = b + 1, we >= Se ? Se = we : xe = !0, I(
          he,
          u[we],
          h,
          null,
          g,
          m,
          S,
          y,
          v
        ), ce++);
      }
      const un = xe ? Cl(dt) : st;
      for (V = un.length - 1, b = fe - 1; b >= 0; b--) {
        const he = $ + b, we = u[he], an = u[he + 1], dn = he + 1 < E ? (
          // #13559, fallback to el placeholder for unresolved async component
          an.el || an.placeholder
        ) : _;
        dt[b] === 0 ? I(
          null,
          we,
          h,
          dn,
          g,
          m,
          S,
          y,
          v
        ) : xe && (V < 0 || b !== un[V] ? Ge(we, h, dn, 2) : V--);
      }
    }
  }, Ge = (c, u, h, _, g = null) => {
    const { el: m, type: S, transition: y, children: v, shapeFlag: b } = c;
    if (b & 6) {
      Ge(c.component.subTree, u, h, _);
      return;
    }
    if (b & 128) {
      c.suspense.move(u, h, _);
      return;
    }
    if (b & 64) {
      S.move(c, u, h, at);
      return;
    }
    if (S === Q) {
      n(m, u, h);
      for (let C = 0; C < v.length; C++)
        Ge(v[C], u, h, _);
      n(c.anchor, u, h);
      return;
    }
    if (S === Ts) {
      H(c, u, h);
      return;
    }
    if (_ !== 2 && b & 1 && y)
      if (_ === 0)
        y.beforeEnter(m), n(m, u, h), pe(() => y.enter(m), g);
      else {
        const { leave: C, delayLeave: T, afterLeave: M } = y, $ = () => {
          c.ctx.isUnmounted ? i(m) : n(m, u, h);
        }, K = () => {
          m._isLeaving && m[Wr](
            !0
            /* cancelled */
          ), C(m, () => {
            $(), M && M();
          });
        };
        T ? T(m, $, K) : K();
      }
    else
      n(m, u, h);
  }, ye = (c, u, h, _ = !1, g = !1) => {
    const {
      type: m,
      props: S,
      ref: y,
      children: v,
      dynamicChildren: b,
      shapeFlag: E,
      patchFlag: C,
      dirs: T,
      cacheIndex: M
    } = c;
    if (C === -2 && (g = !1), y != null && (Fe(), yt(y, null, h, c, !0), $e()), M != null && (u.renderCache[M] = void 0), E & 256) {
      u.ctx.deactivate(c);
      return;
    }
    const $ = E & 1 && T, K = !lt(c);
    let V;
    if (K && (V = S && S.onVnodeBeforeUnmount) && Ce(V, u, c), E & 6)
      Ji(c.component, h, _);
    else {
      if (E & 128) {
        c.suspense.unmount(h, _);
        return;
      }
      $ && Je(c, null, u, "beforeUnmount"), E & 64 ? c.type.remove(
        c,
        u,
        h,
        at,
        _
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (m !== Q || C > 0 && C & 64) ? ut(
        b,
        u,
        h,
        !1,
        !0
      ) : (m === Q && C & 384 || !g && E & 16) && ut(v, u, h), _ && cn(c);
    }
    (K && (V = S && S.onVnodeUnmounted) || $) && pe(() => {
      V && Ce(V, u, c), $ && Je(c, null, u, "unmounted");
    }, h);
  }, cn = (c) => {
    const { type: u, el: h, anchor: _, transition: g } = c;
    if (u === Q) {
      Gi(h, _);
      return;
    }
    if (u === Ts) {
      P(c);
      return;
    }
    const m = () => {
      i(h), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (c.shapeFlag & 1 && g && !g.persisted) {
      const { leave: S, delayLeave: y } = g, v = () => S(h, m);
      y ? y(c.el, m, v) : v();
    } else
      m();
  }, Gi = (c, u) => {
    let h;
    for (; c !== u; )
      h = x(c), i(c), c = h;
    i(u);
  }, Ji = (c, u, h) => {
    const { bum: _, scope: g, job: m, subTree: S, um: y, m: v, a: b } = c;
    Tn(v), Tn(b), _ && _s(_), g.stop(), m && (m.flags |= 8, ye(S, c, u, h)), y && pe(y, u), pe(() => {
      c.isUnmounted = !0;
    }, u);
  }, ut = (c, u, h, _ = !1, g = !1, m = 0) => {
    for (let S = m; S < c.length; S++)
      ye(c[S], u, h, _, g);
  }, Nt = (c) => {
    if (c.shapeFlag & 6)
      return Nt(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const u = x(c.anchor || c.el), h = u && u[Br];
    return h ? x(h) : u;
  };
  let gs = !1;
  const fn = (c, u, h) => {
    c == null ? u._vnode && ye(u._vnode, null, null, !0) : I(
      u._vnode || null,
      c,
      u,
      null,
      null,
      null,
      h
    ), u._vnode = c, gs || (gs = !0, mn(), gi(), gs = !1);
  }, at = {
    p: I,
    um: ye,
    m: Ge,
    r: cn,
    mt: ps,
    mc: je,
    pc: B,
    pbc: qe,
    n: Nt,
    o: e
  };
  return {
    render: fn,
    hydrate: void 0,
    createApp: hl(fn)
  };
}
function ws({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Ye({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function wl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function $i(e, t, s = !1) {
  const n = e.children, i = t.children;
  if (A(n) && A(i))
    for (let r = 0; r < n.length; r++) {
      const l = n[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = Ve(i[r]), o.el = l.el), !s && o.patchFlag !== -2 && $i(l, o)), o.type === hs && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = l.el), o.type === De && !o.el && (o.el = l.el);
    }
}
function Cl(e) {
  const t = e.slice(), s = [0];
  let n, i, r, l, o;
  const f = e.length;
  for (n = 0; n < f; n++) {
    const d = e[n];
    if (d !== 0) {
      if (i = s[s.length - 1], e[i] < d) {
        t[n] = i, s.push(n);
        continue;
      }
      for (r = 0, l = s.length - 1; r < l; )
        o = r + l >> 1, e[s[o]] < d ? r = o + 1 : l = o;
      d < e[s[r]] && (r > 0 && (t[n] = s[r - 1]), s[r] = n);
    }
  }
  for (r = s.length, l = s[r - 1]; r-- > 0; )
    s[r] = l, l = t[l];
  return s;
}
function Di(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Di(t);
}
function Tn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Tl = Symbol.for("v-scx"), El = () => Wt(Tl);
function Al(e, t) {
  return as(e, null, t);
}
function Ol(e, t) {
  return as(
    e,
    null,
    { flush: "sync" }
  );
}
function Cs(e, t, s) {
  return as(e, t, s);
}
function as(e, t, s = U) {
  const { immediate: n, deep: i, flush: r, once: l } = s, o = ne({}, s), f = t && n || !t && r !== "post";
  let d;
  if (Mt) {
    if (r === "sync") {
      const w = El();
      d = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!f) {
      const w = () => {
      };
      return w.stop = Oe, w.resume = Oe, w.pause = Oe, w;
    }
  }
  const a = te;
  o.call = (w, O, I) => Pe(w, a, O, I);
  let p = !1;
  r === "post" ? o.scheduler = (w) => {
    pe(w, a && a.suspense);
  } : r !== "sync" && (p = !0, o.scheduler = (w, O) => {
    O ? w() : Qs(w);
  }), o.augmentJob = (w) => {
    t && (w.flags |= 4), p && (w.flags |= 2, a && (w.id = a.uid, w.i = a));
  };
  const x = Hr(e, t, o);
  return Mt && (d ? d.push(x) : f && x()), x;
}
function Pl(e, t, s) {
  const n = this.proxy, i = G(e) ? e.includes(".") ? Li(n, e) : () => n[e] : e.bind(n, n);
  let r;
  R(t) ? r = t : (r = t.handler, s = t);
  const l = Ft(this), o = as(i, r.bind(n), s);
  return l(), o;
}
function Li(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let i = 0; i < s.length && n; i++)
      n = n[s[i]];
    return n;
  };
}
function En(e, t, s = U) {
  const n = Ki(), i = me(t), r = ke(t), l = Hi(e, i), o = Fr((f, d) => {
    let a, p = U, x;
    return Ol(() => {
      const w = e[i];
      de(a, w) && (a = w, d());
    }), {
      get() {
        return f(), s.get ? s.get(a) : a;
      },
      set(w) {
        const O = s.set ? s.set(w) : w;
        if (!de(O, a) && !(p !== U && de(w, p)))
          return;
        const I = n.vnode.props;
        I && // check if parent has passed v-model
        (t in I || i in I || r in I) && (`onUpdate:${t}` in I || `onUpdate:${i}` in I || `onUpdate:${r}` in I) || (a = w, d()), n.emit(`update:${t}`, O), de(w, O) && de(w, p) && !de(O, x) && d(), p = w, x = O;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let f = 0;
    return {
      next() {
        return f < 2 ? { value: f++ ? l || U : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Hi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${me(t)}Modifiers`] || e[`${ke(t)}Modifiers`];
function Ml(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || U;
  let i = s;
  const r = t.startsWith("update:"), l = r && Hi(n, t.slice(7));
  l && (l.trim && (i = s.map((a) => G(a) ? a.trim() : a)), l.number && (i = s.map(er)));
  let o, f = n[o = ms(t)] || // also try camelCase event handler (#2249)
  n[o = ms(me(t))];
  !f && r && (f = n[o = ms(ke(t))]), f && Pe(
    f,
    e,
    6,
    i
  );
  const d = n[o + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Pe(
      d,
      e,
      6,
      i
    );
  }
}
const Il = /* @__PURE__ */ new WeakMap();
function Ni(e, t, s = !1) {
  const n = s ? Il : t.emitsCache, i = n.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {}, o = !1;
  if (!R(e)) {
    const f = (d) => {
      const a = Ni(d, t, !0);
      a && (o = !0, ne(l, a));
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  return !r && !o ? (k(e) && n.set(e, null), null) : (A(r) ? r.forEach((f) => l[f] = null) : ne(l, r), k(e) && n.set(e, l), l);
}
function ds(e, t) {
  return !e || !ss(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), j(e, t[0].toLowerCase() + t.slice(1)) || j(e, ke(t)) || j(e, t));
}
function An(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: i,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: f,
    render: d,
    renderCache: a,
    props: p,
    data: x,
    setupState: w,
    ctx: O,
    inheritAttrs: I
  } = e, L = Yt(e);
  let F, D;
  try {
    if (s.shapeFlag & 4) {
      const P = i || n, Y = P;
      F = Ae(
        d.call(
          Y,
          P,
          a,
          p,
          w,
          x,
          O
        )
      ), D = o;
    } else {
      const P = t;
      F = Ae(
        P.length > 1 ? P(
          p,
          { attrs: o, slots: l, emit: f }
        ) : P(
          p,
          null
        )
      ), D = t.props ? o : Rl(o);
    }
  } catch (P) {
    St.length = 0, fs(P, e, 1), F = J(De);
  }
  let H = F;
  if (D && I !== !1) {
    const P = Object.keys(D), { shapeFlag: Y } = H;
    P.length && Y & 7 && (r && P.some(Bs) && (D = Fl(
      D,
      r
    )), H = ct(H, D, !1, !0));
  }
  return s.dirs && (H = ct(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(s.dirs) : s.dirs), s.transition && en(H, s.transition), F = H, Yt(L), F;
}
const Rl = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || ss(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Fl = (e, t) => {
  const s = {};
  for (const n in e)
    (!Bs(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function $l(e, t, s) {
  const { props: n, children: i, component: r } = e, { props: l, children: o, patchFlag: f } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && f >= 0) {
    if (f & 1024)
      return !0;
    if (f & 16)
      return n ? On(n, l, d) : !!l;
    if (f & 8) {
      const a = t.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        const x = a[p];
        if (l[x] !== n[x] && !ds(d, x))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? On(n, l, d) : !0 : !!l;
  return !1;
}
function On(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (t[r] !== e[r] && !ds(s, r))
      return !0;
  }
  return !1;
}
function Dl({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const ji = (e) => e.__isSuspense;
function Ll(e, t) {
  t && t.pendingBranch ? A(e) ? t.effects.push(...e) : t.effects.push(e) : Vr(e);
}
const Q = Symbol.for("v-fgt"), hs = Symbol.for("v-txt"), De = Symbol.for("v-cmt"), Ts = Symbol.for("v-stc"), St = [];
let ge = null;
function X(e = !1) {
  St.push(ge = e ? null : []);
}
function Hl() {
  St.pop(), ge = St[St.length - 1] || null;
}
let At = 1;
function es(e, t = !1) {
  At += e, e < 0 && ge && t && (ge.hasOnce = !0);
}
function Ui(e) {
  return e.dynamicChildren = At > 0 ? ge || st : null, Hl(), At > 0 && ge && ge.push(e), e;
}
function ae(e, t, s, n, i, r) {
  return Ui(
    z(
      e,
      t,
      s,
      n,
      i,
      r,
      !0
    )
  );
}
function Ot(e, t, s, n, i) {
  return Ui(
    J(
      e,
      t,
      s,
      n,
      i,
      !0
    )
  );
}
function Pt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function gt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Vi = ({ key: e }) => e ?? null, kt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? G(e) || se(e) || R(e) ? { i: oe, r: e, k: t, f: !!s } : e : null);
function z(e, t = null, s = null, n = 0, i = null, r = e === Q ? 0 : 1, l = !1, o = !1) {
  const f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Vi(t),
    ref: t && kt(t),
    scopeId: _i,
    slotScopeIds: null,
    children: s,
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
    patchFlag: n,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: oe
  };
  return o ? (rn(f, s), r & 128 && e.normalize(f)) : s && (f.shapeFlag |= G(s) ? 8 : 16), At > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  ge && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (f.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  f.patchFlag !== 32 && ge.push(f), f;
}
const J = Nl;
function Nl(e, t = null, s = null, n = 0, i = null, r = !1) {
  if ((!e || e === xi) && (e = De), Pt(e)) {
    const o = ct(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && rn(o, s), At > 0 && !r && ge && (o.shapeFlag & 6 ? ge[ge.indexOf(e)] = o : ge.push(o)), o.patchFlag = -2, o;
  }
  if (Jl(e) && (e = e.__vccOpts), t) {
    t = jl(t);
    let { class: o, style: f } = t;
    o && !G(o) && (t.class = It(o)), k(f) && (Zs(f) && !A(f) && (f = ne({}, f)), t.style = ks(f));
  }
  const l = G(e) ? 1 : ji(e) ? 128 : Kr(e) ? 64 : k(e) ? 4 : R(e) ? 2 : 0;
  return z(
    e,
    t,
    s,
    n,
    i,
    l,
    r,
    !0
  );
}
function jl(e) {
  return e ? Zs(e) || Oi(e) ? ne({}, e) : e : null;
}
function ct(e, t, s = !1, n = !1) {
  const { props: i, ref: r, patchFlag: l, children: o, transition: f } = e, d = t ? Ul(i || {}, t) : i, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Vi(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && r ? A(r) ? r.concat(kt(t)) : [r, kt(t)] : kt(t)
    ) : r,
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
    patchFlag: t && e.type !== Q ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: f,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && ct(e.ssContent),
    ssFallback: e.ssFallback && ct(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return f && n && en(
    a,
    f.clone(a)
  ), a;
}
function Bi(e = " ", t = 0) {
  return J(hs, null, e, t);
}
function tt(e = "", t = !1) {
  return t ? (X(), Ot(De, null, e)) : J(De, null, e);
}
function Ae(e) {
  return e == null || typeof e == "boolean" ? J(De) : A(e) ? J(
    Q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Pt(e) ? Ve(e) : J(hs, null, String(e));
}
function Ve(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ct(e);
}
function rn(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (A(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), rn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      s = 32;
      const i = t._;
      !i && !Oi(t) ? t._ctx = oe : i === 3 && oe && (oe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else R(t) ? (t = { default: t, _ctx: oe }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [Bi(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function Ul(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = It([t.class, n.class]));
      else if (i === "style")
        t.style = ks([t.style, n.style]);
      else if (ss(i)) {
        const r = t[i], l = n[i];
        l && r !== l && !(A(r) && r.includes(l)) && (t[i] = r ? [].concat(r, l) : l);
      } else i !== "" && (t[i] = n[i]);
  }
  return t;
}
function Ce(e, t, s, n = null) {
  Pe(e, t, 7, [
    s,
    n
  ]);
}
const Vl = Ti();
let Bl = 0;
function Kl(e, t, s) {
  const n = e.type, i = (t ? t.appContext : e.appContext) || Vl, r = {
    uid: Bl++,
    vnode: e,
    type: n,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new or(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Mi(n, i),
    emitsOptions: Ni(n, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: U,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: U,
    data: U,
    props: U,
    attrs: U,
    slots: U,
    refs: U,
    setupState: U,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Ml.bind(null, r), e.ce && e.ce(r), r;
}
let te = null;
const Ki = () => te || oe;
let ts, Ns;
{
  const e = ls(), t = (s, n) => {
    let i;
    return (i = e[s]) || (i = e[s] = []), i.push(n), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  ts = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => te = s
  ), Ns = t(
    "__VUE_SSR_SETTERS__",
    (s) => Mt = s
  );
}
const Ft = (e) => {
  const t = te;
  return ts(e), e.scope.on(), () => {
    e.scope.off(), ts(t);
  };
}, Pn = () => {
  te && te.scope.off(), ts(null);
};
function Wi(e) {
  return e.vnode.shapeFlag & 4;
}
let Mt = !1;
function Wl(e, t = !1, s = !1) {
  t && Ns(t);
  const { props: n, children: i } = e.vnode, r = Wi(e);
  gl(e, n, r, t), vl(e, i, s || t);
  const l = r ? kl(e, t) : void 0;
  return t && Ns(!1), l;
}
function kl(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ll);
  const { setup: n } = s;
  if (n) {
    Fe();
    const i = e.setupContext = n.length > 1 ? zl(e) : null, r = Ft(e), l = Rt(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = kn(l);
    if ($e(), r(), (o || e.sp) && !lt(e) && bi(e), o) {
      if (l.then(Pn, Pn), t)
        return l.then((f) => {
          Mn(e, f);
        }).catch((f) => {
          fs(f, e, 0);
        });
      e.asyncDep = l;
    } else
      Mn(e, l);
  } else
    ki(e);
}
function Mn(e, t, s) {
  R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : k(t) && (e.setupState = di(t)), ki(e);
}
function ki(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || Oe);
  {
    const i = Ft(e);
    Fe();
    try {
      ol(e);
    } finally {
      $e(), i();
    }
  }
}
const ql = {
  get(e, t) {
    return ee(e, "get", ""), e[t];
  }
};
function zl(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, ql),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ln(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(di(Or(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in xt)
        return xt[s](e);
    },
    has(t, s) {
      return s in t || s in xt;
    }
  })) : e.proxy;
}
function Gl(e, t = !0) {
  return R(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Jl(e) {
  return R(e) && "__vccOpts" in e;
}
const js = (e, t) => Dr(e, t, Mt);
function Es(e, t, s) {
  try {
    es(-1);
    const n = arguments.length;
    return n === 2 ? k(t) && !A(t) ? Pt(t) ? J(e, null, [t]) : J(e, t) : J(e, null, t) : (n > 3 ? s = Array.prototype.slice.call(arguments, 2) : n === 3 && Pt(s) && (s = [s]), J(e, t, s));
  } finally {
    es(1);
  }
}
const Yl = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Us;
const In = typeof window < "u" && window.trustedTypes;
if (In)
  try {
    Us = /* @__PURE__ */ In.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const qi = Us ? (e) => Us.createHTML(e) : (e) => e, Xl = "http://www.w3.org/2000/svg", Zl = "http://www.w3.org/1998/Math/MathML", Ie = typeof document < "u" ? document : null, Rn = Ie && /* @__PURE__ */ Ie.createElement("template"), Ql = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const i = t === "svg" ? Ie.createElementNS(Xl, e) : t === "mathml" ? Ie.createElementNS(Zl, e) : s ? Ie.createElement(e, { is: s }) : Ie.createElement(e);
    return e === "select" && n && n.multiple != null && i.setAttribute("multiple", n.multiple), i;
  },
  createText: (e) => Ie.createTextNode(e),
  createComment: (e) => Ie.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ie.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, i, r) {
    const l = s ? s.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), s), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      Rn.innerHTML = qi(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Rn.content;
      if (n === "svg" || n === "mathml") {
        const f = o.firstChild;
        for (; f.firstChild; )
          o.appendChild(f.firstChild);
        o.removeChild(f);
      }
      t.insertBefore(o, s);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, eo = Symbol("_vtc");
function to(e, t, s) {
  const n = e[eo];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Fn = Symbol("_vod"), so = Symbol("_vsh"), no = Symbol(""), io = /(?:^|;)\s*display\s*:/;
function ro(e, t, s) {
  const n = e.style, i = G(s);
  let r = !1;
  if (s && !i) {
    if (t)
      if (G(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && qt(n, o, "");
        }
      else
        for (const l in t)
          s[l] == null && qt(n, l, "");
    for (const l in s)
      l === "display" && (r = !0), qt(n, l, s[l]);
  } else if (i) {
    if (t !== s) {
      const l = n[no];
      l && (s += ";" + l), n.cssText = s, r = io.test(s);
    }
  } else t && e.removeAttribute("style");
  Fn in e && (e[Fn] = r ? n.display : "", e[so] && (n.display = "none"));
}
const $n = /\s*!important$/;
function qt(e, t, s) {
  if (A(s))
    s.forEach((n) => qt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = lo(e, t);
    $n.test(s) ? e.setProperty(
      ke(n),
      s.replace($n, ""),
      "important"
    ) : e[n] = s;
  }
}
const Dn = ["Webkit", "Moz", "ms"], As = {};
function lo(e, t) {
  const s = As[t];
  if (s)
    return s;
  let n = me(t);
  if (n !== "filter" && n in e)
    return As[t] = n;
  n = rs(n);
  for (let i = 0; i < Dn.length; i++) {
    const r = Dn[i] + n;
    if (r in e)
      return As[t] = r;
  }
  return t;
}
const Ln = "http://www.w3.org/1999/xlink";
function Hn(e, t, s, n, i, r = lr(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Ln, t.slice(6, t.length)) : e.setAttributeNS(Ln, t, s) : s == null || r && !Jn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Le(s) ? String(s) : s
  );
}
function Nn(e, t, s, n, i) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? qi(s) : s);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const o = r === "OPTION" ? e.getAttribute("value") || "" : e.value, f = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (o !== f || !("_value" in e)) && (e.value = f), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let l = !1;
  if (s === "" || s == null) {
    const o = typeof e[t];
    o === "boolean" ? s = Jn(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(i || t);
}
function oo(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function co(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const jn = Symbol("_vei");
function fo(e, t, s, n, i = null) {
  const r = e[jn] || (e[jn] = {}), l = r[t];
  if (n && l)
    l.value = n;
  else {
    const [o, f] = uo(t);
    if (n) {
      const d = r[t] = po(
        n,
        i
      );
      oo(e, o, d, f);
    } else l && (co(e, o, l, f), r[t] = void 0);
  }
}
const Un = /(?:Once|Passive|Capture)$/;
function uo(e) {
  let t;
  if (Un.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Un); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ke(e.slice(2)), t];
}
let Os = 0;
const ao = /* @__PURE__ */ Promise.resolve(), ho = () => Os || (ao.then(() => Os = 0), Os = Date.now());
function po(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    Pe(
      go(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = ho(), s;
}
function go(e, t) {
  if (A(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (i) => !i._stopped && n && n(i)
    );
  } else
    return t;
}
const Vn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, mo = (e, t, s, n, i, r) => {
  const l = i === "svg";
  t === "class" ? to(e, n, l) : t === "style" ? ro(e, s, n) : ss(t) ? Bs(t) || fo(e, t, s, n, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : _o(e, t, n, l)) ? (Nn(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Hn(e, t, n, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !G(n)) ? Nn(e, me(t), n, r, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Hn(e, t, n, l));
};
function _o(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Vn(t) && R(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Vn(t) && G(s) ? !1 : t in e;
}
const bo = /* @__PURE__ */ ne({ patchProp: mo }, Ql);
let Bn;
function vo() {
  return Bn || (Bn = xl(bo));
}
const yo = ((...e) => {
  const t = vo().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const i = So(n);
    if (!i) return;
    const r = t._component;
    !R(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = s(i, !1, xo(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function xo(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function So(e) {
  return G(e) ? document.querySelector(e) : e;
}
const zi = ({ items: e, label: t = "مسیر صفحه" }) => Es(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: s, href: n }, i) => i === e.length - 1 ? Es("span", { "aria-current": "page" }, s) : Es("a", { href: n }, s)
  )
);
zi.props = ["items", "label"];
const wo = ["width", "height"], Co = ["innerHTML"], To = ["href"], wt = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (s, n) => (X(), ae("svg", {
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
      Be(t) ? (X(), ae("g", {
        key: 0,
        innerHTML: Be(t)[e.name]
      }, null, 8, Co)) : (X(), ae("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, To))
    ], 8, wo));
  }
}, Eo = { class: "between" }, Ao = { class: "row" }, Oo = ["href"], Po = { class: "row" }, Mo = ["aria-label", "aria-pressed"], Io = { class: "between catalog-top" }, Ro = { key: 0 }, Fo = ["aria-label", "aria-expanded"], $o = {
  __name: "Frame",
  props: /* @__PURE__ */ yn({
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
  emits: /* @__PURE__ */ yn(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = En(e, "dark"), s = En(e, "rail");
    return (n, i) => (X(), ae(Q, null, [
      z("header", null, [
        z("div", Eo, [
          z("div", Ao, [
            z("a", {
              class: "brand",
              href: e.home
            }, Ee(e.brand), 9, Oo),
            i[2] || (i[2] = z("span", { class: "divider" }, null, -1)),
            z("strong", null, Ee(e.title), 1),
            Bt(n.$slots, "version")
          ]),
          z("div", Po, [
            Bt(n.$slots, "actions"),
            z("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: i[0] || (i[0] = (r) => t.value = !t.value)
            }, [
              J(wt, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, Mo)
          ])
        ])
      ]),
      z("div", {
        class: It(["layout", { rail: s.value }])
      }, [
        z("aside", null, [
          z("div", Io, [
            s.value ? tt("", !0) : (X(), ae("b", Ro, Ee(e.menu), 1)),
            z("button", {
              "aria-label": s.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !s.value,
              onClick: i[1] || (i[1] = (r) => {
                s.value = !s.value, n.$emit("toggle");
              })
            }, [
              J(wt, {
                name: "panel-right",
                size: 18
              })
            ], 8, Fo)
          ]),
          Bt(n.$slots, "navigation")
        ]),
        z("main", null, [
          Bt(n.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, Do = (e, t) => {
  const s = e.__vccOpts || e;
  for (const [n, i] of t)
    s[n] = i;
  return s;
}, Lo = {
  key: 0,
  role: "alert"
}, Ho = ["disabled"], No = ["aria-current", "aria-label", "title"], jo = { key: 0 }, Uo = { key: 0 }, Vo = ["href", "aria-current", "title", "aria-label"], Bo = { key: 0 }, Ko = { class: "heading" }, Wo = ["href"], ko = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", s = (L, F) => t ? L : F, n = s("پیشخوان", "Dashboard"), i = /* @__PURE__ */ Object.assign({}), r = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: L }) => ({
        ...L,
        component: i["./modules/" + L.module + "/pages/" + L.page + ".vue"]
      })
    ).filter((L) => L.component), l = [...new Set(r.map((L) => L.group))], o = pt(location.hash.slice(1)), f = () => {
      o.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", f), tn(() => window.removeEventListener("hashchange", f));
    const d = js(
      () => r.find((L) => L.page === o.value)
    ), a = js(() => {
      var L;
      return ((L = d.value) == null ? void 0 : L.title) ?? n;
    }), p = pt(localStorage.getItem("admin-theme") === "dark"), x = pt(!1), w = pt(!1), O = pt(!1);
    Al(() => {
      document.body.classList.toggle("dark", p.value), localStorage.setItem("admin-theme", p.value ? "dark" : "light");
    });
    async function I() {
      w.value = !0, O.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      O.value = !0, w.value = !1;
    }
    return (L, F) => (X(), Ot($o, {
      dark: p.value,
      "onUpdate:dark": F[0] || (F[0] = (D) => p.value = D),
      rail: x.value,
      "onUpdate:rail": F[1] || (F[1] = (D) => x.value = D),
      home: "/admin",
      brand: s("کاروانک", "Carvanak"),
      title: s("پنل مدیریت", "Administration"),
      menu: s("فهرست مدیریت", "Navigation"),
      "light-label": s("حالت روشن", "Light mode"),
      "dark-label": s("حالت تاریک", "Dark mode"),
      "expand-label": s("باز کردن فهرست", "Expand navigation"),
      "collapse-label": s("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: Kt(() => [
        O.value ? (X(), ae("span", Lo, Ee(s("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : tt("", !0),
        z("button", {
          type: "button",
          class: "guide sign-out",
          disabled: w.value,
          onClick: I
        }, [
          J(wt, { name: "log-out" }),
          Bi(Ee(s("خروج", "Sign out")), 1)
        ], 8, Ho)
      ]),
      navigation: Kt(() => [
        z("nav", {
          class: It(x.value ? "mini-nav" : "catalog-nav")
        }, [
          z("a", {
            href: "/admin",
            "aria-current": d.value ? void 0 : "page",
            "aria-label": Be(n),
            title: Be(n)
          }, [
            J(wt, {
              name: "layout-dashboard",
              size: 17
            }),
            x.value ? tt("", !0) : (X(), ae("span", jo, Ee(Be(n)), 1))
          ], 8, No),
          (X(), ae(Q, null, vn(l, (D) => (X(), ae(Q, { key: D }, [
            x.value ? tt("", !0) : (X(), ae("h3", Uo, Ee(D), 1)),
            (X(!0), ae(Q, null, vn(Be(r).filter((H) => H.group === D), (H) => (X(), ae("a", {
              key: H.page,
              href: "#" + H.page,
              "aria-current": d.value === H ? "page" : void 0,
              title: H.title,
              "aria-label": H.title
            }, [
              J(wt, {
                name: H.icon,
                size: 17
              }, null, 8, ["name"]),
              x.value ? tt("", !0) : (X(), ae("span", Bo, Ee(H.title), 1))
            ], 8, Vo))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: Kt(() => [
        z("div", Ko, [
          z("h1", null, Ee(a.value), 1)
        ]),
        J(Be(zi), {
          label: s("مسیر صفحه", "Breadcrumb"),
          items: [
            { text: s("پنل مدیریت", "Administration"), href: "/admin" },
            { text: a.value }
          ]
        }, null, 8, ["label", "items"]),
        d.value ? (X(), ae(Q, { key: 0 }, [
          z("a", {
            class: "guide",
            href: "/admin/docs/" + d.value.module + (p.value ? "?mode=dark" : "")
          }, "Scalar", 8, Wo),
          (X(), Ot(il(d.value.component), {
            key: d.value.page
          }))
        ], 64)) : tt("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, qo = /* @__PURE__ */ Do(ko, [["__scopeId", "data-v-473129e1"]]);
yo(qo).mount("#lab");
