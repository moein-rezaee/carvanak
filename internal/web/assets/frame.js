/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ds(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const H = {}, tt = [], Te = () => {
}, Hn = () => !1, Zt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ls = (e) => e.startsWith("onUpdate:"), X = Object.assign, Hs = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Wr = Object.prototype.hasOwnProperty, L = (e, t) => Wr.call(e, t), P = Array.isArray, st = (e) => Qt(e) === "[object Map]", Nn = (e) => Qt(e) === "[object Set]", R = (e) => typeof e == "function", G = (e) => typeof e == "string", $e = (e) => typeof e == "symbol", W = (e) => e !== null && typeof e == "object", jn = (e) => (W(e) || R(e)) && R(e.then) && R(e.catch), Un = Object.prototype.toString, Qt = (e) => Un.call(e), kr = (e) => Qt(e).slice(8, -1), Vn = (e) => Qt(e) === "[object Object]", Ns = (e) => G(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, pt = /* @__PURE__ */ Ds(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), es = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, qr = /-\w/g, Me = es(
  (e) => e.replace(qr, (t) => t.slice(1).toUpperCase())
), zr = /\B([A-Z])/g, Be = es(
  (e) => e.replace(zr, "-$1").toLowerCase()
), Bn = es((e) => e.charAt(0).toUpperCase() + e.slice(1)), us = es(
  (e) => e ? `on${Bn(e)}` : ""
), oe = (e, t) => !Object.is(e, t), as = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, Kn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, Gr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let cn;
const ts = () => cn || (cn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function js(e) {
  if (P(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = G(n) ? Zr(n) : js(n);
      if (r)
        for (const i in r)
          t[i] = r[i];
    }
    return t;
  } else if (G(e) || W(e))
    return e;
}
const Jr = /;(?![^(]*\))/g, Yr = /:([^]+)/, Xr = /\/\*[^]*?\*\//g;
function Zr(e) {
  const t = {};
  return e.replace(Xr, "").split(Jr).forEach((s) => {
    if (s) {
      const n = s.split(Yr);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Et(e) {
  let t = "";
  if (G(e))
    t = e;
  else if (P(e))
    for (let s = 0; s < e.length; s++) {
      const n = Et(e[s]);
      n && (t += n + " ");
    }
  else if (W(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const Qr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ei = /* @__PURE__ */ Ds(Qr);
function Wn(e) {
  return !!e || e === "";
}
const kn = (e) => !!(e && e.__v_isRef === !0), Ve = (e) => G(e) ? e : e == null ? "" : P(e) || W(e) && (e.toString === Un || !R(e.toString)) ? kn(e) ? Ve(e.value) : JSON.stringify(e, qn, 2) : String(e), qn = (e, t) => kn(t) ? qn(e, t.value) : st(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], i) => (s[ds(n, i) + " =>"] = r, s),
    {}
  )
} : Nn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => ds(s))
} : $e(t) ? ds(t) : W(t) && !P(t) && !Vn(t) ? String(t) : t, ds = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    $e(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let le;
class ti {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = le, !t && le && (this.index = (le.scopes || (le.scopes = [])).push(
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
      const s = le;
      try {
        return le = this, t();
      } finally {
        le = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = le, le = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (le = this.prevScope, this.prevScope = void 0);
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
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function si() {
  return le;
}
let V;
const hs = /* @__PURE__ */ new WeakSet();
class zn {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, le && le.active && le.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, hs.has(this) && (hs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Jn(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, fn(this), Yn(this);
    const t = V, s = pe;
    V = this, pe = !0;
    try {
      return this.fn();
    } finally {
      Xn(this), V = t, pe = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Bs(t);
      this.deps = this.depsTail = void 0, fn(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? hs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ss(this) && this.run();
  }
  get dirty() {
    return Ss(this);
  }
}
let Gn = 0, gt, _t;
function Jn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = _t, _t = e;
    return;
  }
  e.next = gt, gt = e;
}
function Us() {
  Gn++;
}
function Vs() {
  if (--Gn > 0)
    return;
  if (_t) {
    let t = _t;
    for (_t = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; gt; ) {
    let t = gt;
    for (gt = void 0; t; ) {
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
function Yn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Xn(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), Bs(n), ni(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function Ss(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Zn(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Zn(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === xt) || (e.globalVersion = xt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ss(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = V, n = pe;
  V = e, pe = !0;
  try {
    Yn(e);
    const r = e.fn(e._value);
    (t.version === 0 || oe(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    V = s, pe = n, Xn(e), e.flags &= -3;
  }
}
function Bs(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep)
      Bs(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function ni(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let pe = !0;
const Qn = [];
function Ie() {
  Qn.push(pe), pe = !1;
}
function Re() {
  const e = Qn.pop();
  pe = e === void 0 ? !0 : e;
}
function fn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = V;
    V = void 0;
    try {
      t();
    } finally {
      V = s;
    }
  }
}
let xt = 0;
class ri {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ss {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!V || !pe || V === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== V)
      s = this.activeLink = new ri(V, this), V.deps ? (s.prevDep = V.depsTail, V.depsTail.nextDep = s, V.depsTail = s) : V.deps = V.depsTail = s, er(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = V.depsTail, s.nextDep = void 0, V.depsTail.nextDep = s, V.depsTail = s, V.deps === s && (V.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, xt++, this.notify(t);
  }
  notify(t) {
    Us();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Vs();
    }
  }
}
function er(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        er(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const ws = /* @__PURE__ */ new WeakMap(), Ye = Symbol(
  ""
), Cs = Symbol(
  ""
), St = Symbol(
  ""
);
function J(e, t, s) {
  if (pe && V) {
    let n = ws.get(e);
    n || ws.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new ss()), r.map = n, r.key = s), r.track();
  }
}
function Pe(e, t, s, n, r, i) {
  const l = ws.get(e);
  if (!l) {
    xt++;
    return;
  }
  const o = (f) => {
    f && f.trigger();
  };
  if (Us(), t === "clear")
    l.forEach(o);
  else {
    const f = P(e), h = f && Ns(s);
    if (f && s === "length") {
      const a = Number(n);
      l.forEach((p, C) => {
        (C === "length" || C === St || !$e(C) && C >= a) && o(p);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), h && o(l.get(St)), t) {
        case "add":
          f ? h && o(l.get("length")) : (o(l.get(Ye)), st(e) && o(l.get(Cs)));
          break;
        case "delete":
          f || (o(l.get(Ye)), st(e) && o(l.get(Cs)));
          break;
        case "set":
          st(e) && o(l.get(Ye));
          break;
      }
  }
  Vs();
}
function Qe(e) {
  const t = D(e);
  return t === e ? t : (J(t, "iterate", St), ge(e) ? t : t.map(te));
}
function Ks(e) {
  return J(e = D(e), "iterate", St), e;
}
const ii = {
  __proto__: null,
  [Symbol.iterator]() {
    return ps(this, Symbol.iterator, te);
  },
  concat(...e) {
    return Qe(this).concat(
      ...e.map((t) => P(t) ? Qe(t) : t)
    );
  },
  entries() {
    return ps(this, "entries", (e) => (e[1] = te(e[1]), e));
  },
  every(e, t) {
    return Oe(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Oe(this, "filter", e, t, (s) => s.map(te), arguments);
  },
  find(e, t) {
    return Oe(this, "find", e, t, te, arguments);
  },
  findIndex(e, t) {
    return Oe(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Oe(this, "findLast", e, t, te, arguments);
  },
  findLastIndex(e, t) {
    return Oe(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Oe(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return gs(this, "includes", e);
  },
  indexOf(...e) {
    return gs(this, "indexOf", e);
  },
  join(e) {
    return Qe(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return gs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Oe(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return at(this, "pop");
  },
  push(...e) {
    return at(this, "push", e);
  },
  reduce(e, ...t) {
    return un(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return un(this, "reduceRight", e, t);
  },
  shift() {
    return at(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Oe(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return at(this, "splice", e);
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
    return at(this, "unshift", e);
  },
  values() {
    return ps(this, "values", te);
  }
};
function ps(e, t, s) {
  const n = Ks(e), r = n[t]();
  return n !== e && !ge(e) && (r._next = r.next, r.next = () => {
    const i = r._next();
    return i.done || (i.value = s(i.value)), i;
  }), r;
}
const li = Array.prototype;
function Oe(e, t, s, n, r, i) {
  const l = Ks(e), o = l !== e && !ge(e), f = l[t];
  if (f !== li[t]) {
    const p = f.apply(e, i);
    return o ? te(p) : p;
  }
  let h = s;
  l !== e && (o ? h = function(p, C) {
    return s.call(this, te(p), C, e);
  } : s.length > 2 && (h = function(p, C) {
    return s.call(this, p, C, e);
  }));
  const a = f.call(l, h, n);
  return o && r ? r(a) : a;
}
function un(e, t, s, n) {
  const r = Ks(e);
  let i = s;
  return r !== e && (ge(e) ? s.length > 3 && (i = function(l, o, f) {
    return s.call(this, l, o, f, e);
  }) : i = function(l, o, f) {
    return s.call(this, l, te(o), f, e);
  }), r[t](i, ...n);
}
function gs(e, t, s) {
  const n = D(e);
  J(n, "iterate", St);
  const r = n[t](...s);
  return (r === -1 || r === !1) && zs(s[0]) ? (s[0] = D(s[0]), n[t](...s)) : r;
}
function at(e, t, s = []) {
  Ie(), Us();
  const n = D(e)[t].apply(e, s);
  return Vs(), Re(), n;
}
const oi = /* @__PURE__ */ Ds("__proto__,__v_isRef,__isVue"), tr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter($e)
);
function ci(e) {
  $e(e) || (e = String(e));
  const t = D(this);
  return J(t, "has", e), t.hasOwnProperty(e);
}
class sr {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (s === "__v_isReactive")
      return !r;
    if (s === "__v_isReadonly")
      return r;
    if (s === "__v_isShallow")
      return i;
    if (s === "__v_raw")
      return n === (r ? i ? bi : lr : i ? ir : rr).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = P(t);
    if (!r) {
      let f;
      if (l && (f = ii[s]))
        return f;
      if (s === "hasOwnProperty")
        return ci;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Y(t) ? t : n
    );
    if (($e(s) ? tr.has(s) : oi(s)) || (r || J(t, "get", s), i))
      return o;
    if (Y(o)) {
      const f = l && Ns(s) ? o : o.value;
      return r && W(f) ? Es(f) : f;
    }
    return W(o) ? r ? Es(o) : ks(o) : o;
  }
}
class nr extends sr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let i = t[s];
    if (!this._isShallow) {
      const f = Ze(i);
      if (!ge(n) && !Ze(n) && (i = D(i), n = D(n)), !P(t) && Y(i) && !Y(n))
        return f || (i.value = n), !0;
    }
    const l = P(t) && Ns(s) ? Number(s) < t.length : L(t, s), o = Reflect.set(
      t,
      s,
      n,
      Y(t) ? t : r
    );
    return t === D(r) && (l ? oe(n, i) && Pe(t, "set", s, n) : Pe(t, "add", s, n)), o;
  }
  deleteProperty(t, s) {
    const n = L(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Pe(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!$e(s) || !tr.has(s)) && J(t, "has", s), n;
  }
  ownKeys(t) {
    return J(
      t,
      "iterate",
      P(t) ? "length" : Ye
    ), Reflect.ownKeys(t);
  }
}
class fi extends sr {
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
const ui = /* @__PURE__ */ new nr(), ai = /* @__PURE__ */ new fi(), di = /* @__PURE__ */ new nr(!0);
const Ts = (e) => e, $t = (e) => Reflect.getPrototypeOf(e);
function hi(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, i = D(r), l = st(i), o = e === "entries" || e === Symbol.iterator && l, f = e === "keys" && l, h = r[e](...n), a = s ? Ts : t ? Os : te;
    return !t && J(
      i,
      "iterate",
      f ? Cs : Ye
    ), {
      // iterator protocol
      next() {
        const { value: p, done: C } = h.next();
        return C ? { value: p, done: C } : {
          value: o ? [a(p[0]), a(p[1])] : a(p),
          done: C
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Dt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function pi(e, t) {
  const s = {
    get(r) {
      const i = this.__v_raw, l = D(i), o = D(r);
      e || (oe(r, o) && J(l, "get", r), J(l, "get", o));
      const { has: f } = $t(l), h = t ? Ts : e ? Os : te;
      if (f.call(l, r))
        return h(i.get(r));
      if (f.call(l, o))
        return h(i.get(o));
      i !== l && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && J(D(r), "iterate", Ye), r.size;
    },
    has(r) {
      const i = this.__v_raw, l = D(i), o = D(r);
      return e || (oe(r, o) && J(l, "has", r), J(l, "has", o)), r === o ? i.has(r) : i.has(r) || i.has(o);
    },
    forEach(r, i) {
      const l = this, o = l.__v_raw, f = D(o), h = t ? Ts : e ? Os : te;
      return !e && J(f, "iterate", Ye), o.forEach((a, p) => r.call(i, h(a), h(p), l));
    }
  };
  return X(
    s,
    e ? {
      add: Dt("add"),
      set: Dt("set"),
      delete: Dt("delete"),
      clear: Dt("clear")
    } : {
      add(r) {
        !t && !ge(r) && !Ze(r) && (r = D(r));
        const i = D(this);
        return $t(i).has.call(i, r) || (i.add(r), Pe(i, "add", r, r)), this;
      },
      set(r, i) {
        !t && !ge(i) && !Ze(i) && (i = D(i));
        const l = D(this), { has: o, get: f } = $t(l);
        let h = o.call(l, r);
        h || (r = D(r), h = o.call(l, r));
        const a = f.call(l, r);
        return l.set(r, i), h ? oe(i, a) && Pe(l, "set", r, i) : Pe(l, "add", r, i), this;
      },
      delete(r) {
        const i = D(this), { has: l, get: o } = $t(i);
        let f = l.call(i, r);
        f || (r = D(r), f = l.call(i, r)), o && o.call(i, r);
        const h = i.delete(r);
        return f && Pe(i, "delete", r, void 0), h;
      },
      clear() {
        const r = D(this), i = r.size !== 0, l = r.clear();
        return i && Pe(
          r,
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
  ].forEach((r) => {
    s[r] = hi(r, e, t);
  }), s;
}
function Ws(e, t) {
  const s = pi(e, t);
  return (n, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? n : Reflect.get(
    L(s, r) && r in n ? s : n,
    r,
    i
  );
}
const gi = {
  get: /* @__PURE__ */ Ws(!1, !1)
}, _i = {
  get: /* @__PURE__ */ Ws(!1, !0)
}, mi = {
  get: /* @__PURE__ */ Ws(!0, !1)
};
const rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap(), bi = /* @__PURE__ */ new WeakMap();
function vi(e) {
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
function yi(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : vi(kr(e));
}
function ks(e) {
  return Ze(e) ? e : qs(
    e,
    !1,
    ui,
    gi,
    rr
  );
}
function xi(e) {
  return qs(
    e,
    !1,
    di,
    _i,
    ir
  );
}
function Es(e) {
  return qs(
    e,
    !0,
    ai,
    mi,
    lr
  );
}
function qs(e, t, s, n, r) {
  if (!W(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = yi(e);
  if (i === 0)
    return e;
  const l = r.get(e);
  if (l)
    return l;
  const o = new Proxy(
    e,
    i === 2 ? n : s
  );
  return r.set(e, o), o;
}
function mt(e) {
  return Ze(e) ? mt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Ze(e) {
  return !!(e && e.__v_isReadonly);
}
function ge(e) {
  return !!(e && e.__v_isShallow);
}
function zs(e) {
  return e ? !!e.__v_raw : !1;
}
function D(e) {
  const t = e && e.__v_raw;
  return t ? D(t) : e;
}
function Si(e) {
  return !L(e, "__v_skip") && Object.isExtensible(e) && Kn(e, "__v_skip", !0), e;
}
const te = (e) => W(e) ? ks(e) : e, Os = (e) => W(e) ? Es(e) : e;
function Y(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Lt(e) {
  return wi(e, !1);
}
function wi(e, t) {
  return Y(e) ? e : new Ci(e, t);
}
class Ci {
  constructor(t, s) {
    this.dep = new ss(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : D(t), this._value = s ? t : te(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || ge(t) || Ze(t);
    t = n ? t : D(t), oe(t, s) && (this._rawValue = t, this._value = n ? t : te(t), this.dep.trigger());
  }
}
function Je(e) {
  return Y(e) ? e.value : e;
}
const Ti = {
  get: (e, t, s) => t === "__v_raw" ? e : Je(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return Y(r) && !Y(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function or(e) {
  return mt(e) ? e : new Proxy(e, Ti);
}
class Ei {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const s = this.dep = new ss(), { get: n, set: r } = t(s.track.bind(s), s.trigger.bind(s));
    this._get = n, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Oi(e) {
  return new Ei(e);
}
class Ai {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new ss(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = xt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    V !== this)
      return Jn(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Zn(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Pi(e, t, s = !1) {
  let n, r;
  return R(e) ? n = e : (n = e.get, r = e.set), new Ai(n, r, s);
}
const Ht = {}, Kt = /* @__PURE__ */ new WeakMap();
let Ge;
function Mi(e, t = !1, s = Ge) {
  if (s) {
    let n = Kt.get(s);
    n || Kt.set(s, n = []), n.push(e);
  }
}
function Ii(e, t, s = H) {
  const { immediate: n, deep: r, once: i, scheduler: l, augmentJob: o, call: f } = s, h = (O) => r ? O : ge(O) || r === !1 || r === 0 ? Ue(O, 1) : Ue(O);
  let a, p, C, w, M = !1, I = !1;
  if (Y(e) ? (p = () => e.value, M = ge(e)) : mt(e) ? (p = () => h(e), M = !0) : P(e) ? (I = !0, M = e.some((O) => mt(O) || ge(O)), p = () => e.map((O) => {
    if (Y(O))
      return O.value;
    if (mt(O))
      return h(O);
    if (R(O))
      return f ? f(O, 2) : O();
  })) : R(e) ? t ? p = f ? () => f(e, 2) : e : p = () => {
    if (C) {
      Ie();
      try {
        C();
      } finally {
        Re();
      }
    }
    const O = Ge;
    Ge = a;
    try {
      return f ? f(e, 3, [w]) : e(w);
    } finally {
      Ge = O;
    }
  } : p = Te, t && r) {
    const O = p, z = r === !0 ? 1 / 0 : r;
    p = () => Ue(O(), z);
  }
  const Z = si(), $ = () => {
    a.stop(), Z && Z.active && Hs(Z.effects, a);
  };
  if (i && t) {
    const O = t;
    t = (...z) => {
      O(...z), $();
    };
  }
  let B = I ? new Array(e.length).fill(Ht) : Ht;
  const k = (O) => {
    if (!(!(a.flags & 1) || !a.dirty && !O))
      if (t) {
        const z = a.run();
        if (r || M || (I ? z.some((Le, me) => oe(Le, B[me])) : oe(z, B))) {
          C && C();
          const Le = Ge;
          Ge = a;
          try {
            const me = [
              z,
              // pass undefined as the old value when it's changed for the first time
              B === Ht ? void 0 : I && B[0] === Ht ? [] : B,
              w
            ];
            B = z, f ? f(t, 3, me) : (
              // @ts-expect-error
              t(...me)
            );
          } finally {
            Ge = Le;
          }
        }
      } else
        a.run();
  };
  return o && o(k), a = new zn(p), a.scheduler = l ? () => l(k, !1) : k, w = (O) => Mi(O, !1, a), C = a.onStop = () => {
    const O = Kt.get(a);
    if (O) {
      if (f)
        f(O, 4);
      else
        for (const z of O) z();
      Kt.delete(a);
    }
  }, t ? n ? k(!0) : B = a.run() : l ? l(k.bind(null, !0), !0) : a.run(), $.pause = a.pause.bind(a), $.resume = a.resume.bind(a), $.stop = $, $;
}
function Ue(e, t = 1 / 0, s) {
  if (t <= 0 || !W(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, Y(e))
    Ue(e.value, t, s);
  else if (P(e))
    for (let n = 0; n < e.length; n++)
      Ue(e[n], t, s);
  else if (Nn(e) || st(e))
    e.forEach((n) => {
      Ue(n, t, s);
    });
  else if (Vn(e)) {
    for (const n in e)
      Ue(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Ue(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ot(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    ns(r, t, s);
  }
}
function Ee(e, t, s, n) {
  if (R(e)) {
    const r = Ot(e, t, s, n);
    return r && jn(r) && r.catch((i) => {
      ns(i, t, s);
    }), r;
  }
  if (P(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++)
      r.push(Ee(e[i], t, s, n));
    return r;
  }
}
function ns(e, t, s, n = !0) {
  const r = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: l } = t && t.appContext.config || H;
  if (t) {
    let o = t.parent;
    const f = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; o; ) {
      const a = o.ec;
      if (a) {
        for (let p = 0; p < a.length; p++)
          if (a[p](e, f, h) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Ie(), Ot(i, null, 10, [
        e,
        f,
        h
      ]), Re();
      return;
    }
  }
  Ri(e, s, r, n, l);
}
function Ri(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const se = [];
let we = -1;
const nt = [];
let Ne = null, et = 0;
const cr = /* @__PURE__ */ Promise.resolve();
let Wt = null;
function Fi(e) {
  const t = Wt || cr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $i(e) {
  let t = we + 1, s = se.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = se[n], i = wt(r);
    i < e || i === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Gs(e) {
  if (!(e.flags & 1)) {
    const t = wt(e), s = se[se.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= wt(s) ? se.push(e) : se.splice($i(t), 0, e), e.flags |= 1, fr();
  }
}
function fr() {
  Wt || (Wt = cr.then(ar));
}
function Di(e) {
  P(e) ? nt.push(...e) : Ne && e.id === -1 ? Ne.splice(et + 1, 0, e) : e.flags & 1 || (nt.push(e), e.flags |= 1), fr();
}
function an(e, t, s = we + 1) {
  for (; s < se.length; s++) {
    const n = se[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      se.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function ur(e) {
  if (nt.length) {
    const t = [...new Set(nt)].sort(
      (s, n) => wt(s) - wt(n)
    );
    if (nt.length = 0, Ne) {
      Ne.push(...t);
      return;
    }
    for (Ne = t, et = 0; et < Ne.length; et++) {
      const s = Ne[et];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    Ne = null, et = 0;
  }
}
const wt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ar(e) {
  try {
    for (we = 0; we < se.length; we++) {
      const t = se[we];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ot(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; we < se.length; we++) {
      const t = se[we];
      t && (t.flags &= -2);
    }
    we = -1, se.length = 0, ur(), Wt = null, (se.length || nt.length) && ar();
  }
}
let ce = null, dr = null;
function kt(e) {
  const t = ce;
  return ce = e, dr = e && e.type.__scopeId || null, t;
}
function jt(e, t = ce, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && Sn(-1);
    const i = kt(t);
    let l;
    try {
      l = e(...r);
    } finally {
      kt(i), n._d && Sn(1);
    }
    return l;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function qe(e, t, s, n) {
  const r = e.dirs, i = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    const o = r[l];
    i && (o.oldValue = i[l].value);
    let f = o.dir[n];
    f && (Ie(), Ee(f, s, 8, [
      e.el,
      o,
      e,
      t
    ]), Re());
  }
}
const Li = Symbol("_vte"), Hi = (e) => e.__isTeleport, Ni = Symbol("_leaveCb");
function Js(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Js(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function hr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const qt = /* @__PURE__ */ new WeakMap();
function bt(e, t, s, n, r = !1) {
  if (P(e)) {
    e.forEach(
      (M, I) => bt(
        M,
        t && (P(t) ? t[I] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (rt(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && bt(e, t, s, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? en(n.component) : n.el, l = r ? null : i, { i: o, r: f } = e, h = t && t.r, a = o.refs === H ? o.refs = {} : o.refs, p = o.setupState, C = D(p), w = p === H ? Hn : (M) => L(C, M);
  if (h != null && h !== f) {
    if (dn(t), G(h))
      a[h] = null, w(h) && (p[h] = null);
    else if (Y(h)) {
      h.value = null;
      const M = t;
      M.k && (a[M.k] = null);
    }
  }
  if (R(f))
    Ot(f, o, 12, [l, a]);
  else {
    const M = G(f), I = Y(f);
    if (M || I) {
      const Z = () => {
        if (e.f) {
          const $ = M ? w(f) ? p[f] : a[f] : f.value;
          if (r)
            P($) && Hs($, i);
          else if (P($))
            $.includes(i) || $.push(i);
          else if (M)
            a[f] = [i], w(f) && (p[f] = a[f]);
          else {
            const B = [i];
            f.value = B, e.k && (a[e.k] = B);
          }
        } else M ? (a[f] = l, w(f) && (p[f] = l)) : I && (f.value = l, e.k && (a[e.k] = l));
      };
      if (l) {
        const $ = () => {
          Z(), qt.delete(e);
        };
        $.id = -1, qt.set(e, $), ae($, s);
      } else
        dn(e), Z();
    }
  }
}
function dn(e) {
  const t = qt.get(e);
  t && (t.flags |= 8, qt.delete(e));
}
ts().requestIdleCallback;
ts().cancelIdleCallback;
const rt = (e) => !!e.type.__asyncLoader, pr = (e) => e.type.__isKeepAlive;
function ji(e, t) {
  gr(e, "a", t);
}
function Ui(e, t) {
  gr(e, "da", t);
}
function gr(e, t, s = ne) {
  const n = e.__wdc || (e.__wdc = () => {
    let r = s;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (rs(t, n, s), s) {
    let r = s.parent;
    for (; r && r.parent; )
      pr(r.parent.vnode) && Vi(n, t, s, r), r = r.parent;
  }
}
function Vi(e, t, s, n) {
  const r = rs(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  _r(() => {
    Hs(n[t], r);
  }, s);
}
function rs(e, t, s = ne, n = !1) {
  if (s) {
    const r = s[e] || (s[e] = []), i = t.__weh || (t.__weh = (...l) => {
      Ie();
      const o = At(s), f = Ee(t, s, e, l);
      return o(), Re(), f;
    });
    return n ? r.unshift(i) : r.push(i), i;
  }
}
const De = (e) => (t, s = ne) => {
  (!Tt || e === "sp") && rs(e, (...n) => t(...n), s);
}, Bi = De("bm"), Ki = De("m"), Wi = De(
  "bu"
), ki = De("u"), qi = De(
  "bum"
), _r = De("um"), zi = De(
  "sp"
), Gi = De("rtg"), Ji = De("rtc");
function Yi(e, t = ne) {
  rs("ec", e, t);
}
const Xi = Symbol.for("v-ndc");
function Nt(e, t, s = {}, n, r) {
  if (ce.ce || ce.parent && rt(ce.parent) && ce.parent.ce) {
    const h = Object.keys(s).length > 0;
    return t !== "default" && (s.name = t), _e(), Jt(
      de,
      null,
      [fe("slot", s, n)],
      h ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), _e();
  const l = i && mr(i(s)), o = s.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  l && l.key, f = Jt(
    de,
    {
      key: (o && !$e(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!l && n ? "_fb" : "")
    },
    l || [],
    l && e._ === 1 ? 64 : -2
  );
  return f.scopeId && (f.slotScopeIds = [f.scopeId + "-s"]), i && i._c && (i._d = !0), f;
}
function mr(e) {
  return e.some((t) => Zs(t) ? !(t.type === Fe || t.type === de && !mr(t.children)) : !0) ? e : null;
}
const As = (e) => e ? jr(e) ? en(e) : As(e.parent) : null, vt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ X(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => As(e.parent),
    $root: (e) => As(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => vr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Gs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Fi.bind(e.proxy)),
    $watch: (e) => xl.bind(e)
  })
), _s = (e, t) => e !== H && !e.__isScriptSetup && L(e, t), Zi = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: i, accessCache: l, type: o, appContext: f } = e;
    let h;
    if (t[0] !== "$") {
      const w = l[t];
      if (w !== void 0)
        switch (w) {
          case 1:
            return n[t];
          case 2:
            return r[t];
          case 4:
            return s[t];
          case 3:
            return i[t];
        }
      else {
        if (_s(n, t))
          return l[t] = 1, n[t];
        if (r !== H && L(r, t))
          return l[t] = 2, r[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (h = e.propsOptions[0]) && L(h, t)
        )
          return l[t] = 3, i[t];
        if (s !== H && L(s, t))
          return l[t] = 4, s[t];
        Ps && (l[t] = 0);
      }
    }
    const a = vt[t];
    let p, C;
    if (a)
      return t === "$attrs" && J(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (s !== H && L(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      C = f.config.globalProperties, L(C, t)
    )
      return C[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: i } = e;
    return _s(r, t) ? (r[t] = s, !0) : n !== H && L(n, t) ? (n[t] = s, !0) : L(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, propsOptions: i, type: l }
  }, o) {
    let f, h;
    return !!(s[o] || e !== H && o[0] !== "$" && L(e, o) || _s(t, o) || (f = i[0]) && L(f, o) || L(n, o) || L(vt, o) || L(r.config.globalProperties, o) || (h = l.__cssModules) && h[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : L(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function zt(e) {
  return P(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
function hn(e, t) {
  return !e || !t ? e || t : P(e) && P(t) ? e.concat(t) : X({}, zt(e), zt(t));
}
let Ps = !0;
function Qi(e) {
  const t = vr(e), s = e.proxy, n = e.ctx;
  Ps = !1, t.beforeCreate && pn(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: i,
    methods: l,
    watch: o,
    provide: f,
    inject: h,
    // lifecycle
    created: a,
    beforeMount: p,
    mounted: C,
    beforeUpdate: w,
    updated: M,
    activated: I,
    deactivated: Z,
    beforeDestroy: $,
    beforeUnmount: B,
    destroyed: k,
    unmounted: O,
    render: z,
    renderTracked: Le,
    renderTriggered: me,
    errorCaptured: He,
    serverPrefetch: Pt,
    // public API
    expose: Ke,
    inheritAttrs: ot,
    // assets
    components: Mt,
    directives: It,
    filters: cs
  } = t;
  if (h && el(h, n, null), l)
    for (const K in l) {
      const j = l[K];
      R(j) && (n[K] = j.bind(s));
    }
  if (r) {
    const K = r.call(s, s);
    W(K) && (e.data = ks(K));
  }
  if (Ps = !0, i)
    for (const K in i) {
      const j = i[K], We = R(j) ? j.bind(s, s) : R(j.get) ? j.get.bind(s, s) : Te, Rt = !R(j) && R(j.set) ? j.set.bind(s) : Te, ke = Vl({
        get: We,
        set: Rt
      });
      Object.defineProperty(n, K, {
        enumerable: !0,
        configurable: !0,
        get: () => ke.value,
        set: (be) => ke.value = be
      });
    }
  if (o)
    for (const K in o)
      br(o[K], n, s, K);
  if (f) {
    const K = R(f) ? f.call(s) : f;
    Reflect.ownKeys(K).forEach((j) => {
      ll(j, K[j]);
    });
  }
  a && pn(a, e, "c");
  function Q(K, j) {
    P(j) ? j.forEach((We) => K(We.bind(s))) : j && K(j.bind(s));
  }
  if (Q(Bi, p), Q(Ki, C), Q(Wi, w), Q(ki, M), Q(ji, I), Q(Ui, Z), Q(Yi, He), Q(Ji, Le), Q(Gi, me), Q(qi, B), Q(_r, O), Q(zi, Pt), P(Ke))
    if (Ke.length) {
      const K = e.exposed || (e.exposed = {});
      Ke.forEach((j) => {
        Object.defineProperty(K, j, {
          get: () => s[j],
          set: (We) => s[j] = We,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  z && e.render === Te && (e.render = z), ot != null && (e.inheritAttrs = ot), Mt && (e.components = Mt), It && (e.directives = It), Pt && hr(e);
}
function el(e, t, s = Te) {
  P(e) && (e = Ms(e));
  for (const n in e) {
    const r = e[n];
    let i;
    W(r) ? "default" in r ? i = Ut(
      r.from || n,
      r.default,
      !0
    ) : i = Ut(r.from || n) : i = Ut(r), Y(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (l) => i.value = l
    }) : t[n] = i;
  }
}
function pn(e, t, s) {
  Ee(
    P(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function br(e, t, s, n) {
  let r = n.includes(".") ? Ir(s, n) : () => s[n];
  if (G(e)) {
    const i = t[e];
    R(i) && bs(r, i);
  } else if (R(e))
    bs(r, e.bind(s));
  else if (W(e))
    if (P(e))
      e.forEach((i) => br(i, t, s, n));
    else {
      const i = R(e.handler) ? e.handler.bind(s) : t[e.handler];
      R(i) && bs(r, i, e);
    }
}
function vr(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: r,
    optionsCache: i,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = i.get(t);
  let f;
  return o ? f = o : !r.length && !s && !n ? f = t : (f = {}, r.length && r.forEach(
    (h) => Gt(f, h, l, !0)
  ), Gt(f, t, l)), W(t) && i.set(t, f), f;
}
function Gt(e, t, s, n = !1) {
  const { mixins: r, extends: i } = t;
  i && Gt(e, i, s, !0), r && r.forEach(
    (l) => Gt(e, l, s, !0)
  );
  for (const l in t)
    if (!(n && l === "expose")) {
      const o = tl[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const tl = {
  data: gn,
  props: _n,
  emits: _n,
  // objects
  methods: ht,
  computed: ht,
  // lifecycle
  beforeCreate: ee,
  created: ee,
  beforeMount: ee,
  mounted: ee,
  beforeUpdate: ee,
  updated: ee,
  beforeDestroy: ee,
  beforeUnmount: ee,
  destroyed: ee,
  unmounted: ee,
  activated: ee,
  deactivated: ee,
  errorCaptured: ee,
  serverPrefetch: ee,
  // assets
  components: ht,
  directives: ht,
  // watch
  watch: nl,
  // provide / inject
  provide: gn,
  inject: sl
};
function gn(e, t) {
  return t ? e ? function() {
    return X(
      R(e) ? e.call(this, this) : e,
      R(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function sl(e, t) {
  return ht(Ms(e), Ms(t));
}
function Ms(e) {
  if (P(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function ee(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function ht(e, t) {
  return e ? X(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function _n(e, t) {
  return e ? P(e) && P(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : X(
    /* @__PURE__ */ Object.create(null),
    zt(e),
    zt(t ?? {})
  ) : t;
}
function nl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = X(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = ee(e[n], t[n]);
  return s;
}
function yr() {
  return {
    app: null,
    config: {
      isNativeTag: Hn,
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
let rl = 0;
function il(e, t) {
  return function(n, r = null) {
    R(n) || (n = X({}, n)), r != null && !W(r) && (r = null);
    const i = yr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let f = !1;
    const h = i.app = {
      _uid: rl++,
      _component: n,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: Bl,
      get config() {
        return i.config;
      },
      set config(a) {
      },
      use(a, ...p) {
        return l.has(a) || (a && R(a.install) ? (l.add(a), a.install(h, ...p)) : R(a) && (l.add(a), a(h, ...p))), h;
      },
      mixin(a) {
        return i.mixins.includes(a) || i.mixins.push(a), h;
      },
      component(a, p) {
        return p ? (i.components[a] = p, h) : i.components[a];
      },
      directive(a, p) {
        return p ? (i.directives[a] = p, h) : i.directives[a];
      },
      mount(a, p, C) {
        if (!f) {
          const w = h._ceVNode || fe(n, r);
          return w.appContext = i, C === !0 ? C = "svg" : C === !1 && (C = void 0), e(w, a, C), f = !0, h._container = a, a.__vue_app__ = h, en(w.component);
        }
      },
      onUnmount(a) {
        o.push(a);
      },
      unmount() {
        f && (Ee(
          o,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(a, p) {
        return i.provides[a] = p, h;
      },
      runWithContext(a) {
        const p = it;
        it = h;
        try {
          return a();
        } finally {
          it = p;
        }
      }
    };
    return h;
  };
}
let it = null;
function ll(e, t) {
  if (ne) {
    let s = ne.provides;
    const n = ne.parent && ne.parent.provides;
    n === s && (s = ne.provides = Object.create(n)), s[e] = t;
  }
}
function Ut(e, t, s = !1) {
  const n = Nr();
  if (n || it) {
    let r = it ? it._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return s && R(t) ? t.call(n && n.proxy) : t;
  }
}
const xr = {}, Sr = () => Object.create(xr), wr = (e) => Object.getPrototypeOf(e) === xr;
function ol(e, t, s, n = !1) {
  const r = {}, i = Sr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Cr(e, t, r, i);
  for (const l in e.propsOptions[0])
    l in r || (r[l] = void 0);
  s ? e.props = n ? r : xi(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function cl(e, t, s, n) {
  const {
    props: r,
    attrs: i,
    vnode: { patchFlag: l }
  } = e, o = D(r), [f] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const a = e.vnode.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        let C = a[p];
        if (ls(e.emitsOptions, C))
          continue;
        const w = t[C];
        if (f)
          if (L(i, C))
            w !== i[C] && (i[C] = w, h = !0);
          else {
            const M = Me(C);
            r[M] = Is(
              f,
              o,
              M,
              w,
              e,
              !1
            );
          }
        else
          w !== i[C] && (i[C] = w, h = !0);
      }
    }
  } else {
    Cr(e, t, r, i) && (h = !0);
    let a;
    for (const p in o)
      (!t || // for camelCase
      !L(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = Be(p)) === p || !L(t, a))) && (f ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[a] !== void 0) && (r[p] = Is(
        f,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete r[p]);
    if (i !== o)
      for (const p in i)
        (!t || !L(t, p)) && (delete i[p], h = !0);
  }
  h && Pe(e.attrs, "set", "");
}
function Cr(e, t, s, n) {
  const [r, i] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let f in t) {
      if (pt(f))
        continue;
      const h = t[f];
      let a;
      r && L(r, a = Me(f)) ? !i || !i.includes(a) ? s[a] = h : (o || (o = {}))[a] = h : ls(e.emitsOptions, f) || (!(f in n) || h !== n[f]) && (n[f] = h, l = !0);
    }
  if (i) {
    const f = D(s), h = o || H;
    for (let a = 0; a < i.length; a++) {
      const p = i[a];
      s[p] = Is(
        r,
        f,
        p,
        h[p],
        e,
        !L(h, p)
      );
    }
  }
  return l;
}
function Is(e, t, s, n, r, i) {
  const l = e[s];
  if (l != null) {
    const o = L(l, "default");
    if (o && n === void 0) {
      const f = l.default;
      if (l.type !== Function && !l.skipFactory && R(f)) {
        const { propsDefaults: h } = r;
        if (s in h)
          n = h[s];
        else {
          const a = At(r);
          n = h[s] = f.call(
            null,
            t
          ), a();
        }
      } else
        n = f;
      r.ce && r.ce._setProp(s, n);
    }
    l[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : l[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Be(s)) && (n = !0));
  }
  return n;
}
const fl = /* @__PURE__ */ new WeakMap();
function Tr(e, t, s = !1) {
  const n = s ? fl : t.propsCache, r = n.get(e);
  if (r)
    return r;
  const i = e.props, l = {}, o = [];
  let f = !1;
  if (!R(e)) {
    const a = (p) => {
      f = !0;
      const [C, w] = Tr(p, t, !0);
      X(l, C), w && o.push(...w);
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!i && !f)
    return W(e) && n.set(e, tt), tt;
  if (P(i))
    for (let a = 0; a < i.length; a++) {
      const p = Me(i[a]);
      mn(p) && (l[p] = H);
    }
  else if (i)
    for (const a in i) {
      const p = Me(a);
      if (mn(p)) {
        const C = i[a], w = l[p] = P(C) || R(C) ? { type: C } : X({}, C), M = w.type;
        let I = !1, Z = !0;
        if (P(M))
          for (let $ = 0; $ < M.length; ++$) {
            const B = M[$], k = R(B) && B.name;
            if (k === "Boolean") {
              I = !0;
              break;
            } else k === "String" && (Z = !1);
          }
        else
          I = R(M) && M.name === "Boolean";
        w[
          0
          /* shouldCast */
        ] = I, w[
          1
          /* shouldCastTrue */
        ] = Z, (I || L(w, "default")) && o.push(p);
      }
    }
  const h = [l, o];
  return W(e) && n.set(e, h), h;
}
function mn(e) {
  return e[0] !== "$" && !pt(e);
}
const Ys = (e) => e === "_" || e === "_ctx" || e === "$stable", Xs = (e) => P(e) ? e.map(Ce) : [Ce(e)], ul = (e, t, s) => {
  if (t._n)
    return t;
  const n = jt((...r) => Xs(t(...r)), s);
  return n._c = !1, n;
}, Er = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (Ys(r)) continue;
    const i = e[r];
    if (R(i))
      t[r] = ul(r, i, n);
    else if (i != null) {
      const l = Xs(i);
      t[r] = () => l;
    }
  }
}, Or = (e, t) => {
  const s = Xs(t);
  e.slots.default = () => s;
}, Ar = (e, t, s) => {
  for (const n in t)
    (s || !Ys(n)) && (e[n] = t[n]);
}, al = (e, t, s) => {
  const n = e.slots = Sr();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Ar(n, t, s), s && Kn(n, "_", r, !0)) : Er(t, n);
  } else t && Or(e, t);
}, dl = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let i = !0, l = H;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? i = !1 : Ar(r, t, s) : (i = !t.$stable, Er(t, r)), l = t;
  } else t && (Or(e, t), l = { default: 1 });
  if (i)
    for (const o in r)
      !Ys(o) && l[o] == null && delete r[o];
}, ae = Al;
function hl(e) {
  return pl(e);
}
function pl(e, t) {
  const s = ts();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: i,
    createElement: l,
    createText: o,
    createComment: f,
    setText: h,
    setElementText: a,
    parentNode: p,
    nextSibling: C,
    setScopeId: w = Te,
    insertStaticContent: M
  } = e, I = (c, u, d, m = null, g = null, _ = null, x = void 0, y = null, v = !!u.dynamicChildren) => {
    if (c === u)
      return;
    c && !dt(c, u) && (m = Ft(c), be(c, g, _, !0), c = null), u.patchFlag === -2 && (v = !1, u.dynamicChildren = null);
    const { type: b, ref: E, shapeFlag: S } = u;
    switch (b) {
      case os:
        Z(c, u, d, m);
        break;
      case Fe:
        $(c, u, d, m);
        break;
      case vs:
        c == null && B(u, d, m, x);
        break;
      case de:
        Mt(
          c,
          u,
          d,
          m,
          g,
          _,
          x,
          y,
          v
        );
        break;
      default:
        S & 1 ? z(
          c,
          u,
          d,
          m,
          g,
          _,
          x,
          y,
          v
        ) : S & 6 ? It(
          c,
          u,
          d,
          m,
          g,
          _,
          x,
          y,
          v
        ) : (S & 64 || S & 128) && b.process(
          c,
          u,
          d,
          m,
          g,
          _,
          x,
          y,
          v,
          ft
        );
    }
    E != null && g ? bt(E, c && c.ref, _, u || c, !u) : E == null && c && c.ref != null && bt(c.ref, null, _, c, !0);
  }, Z = (c, u, d, m) => {
    if (c == null)
      n(
        u.el = o(u.children),
        d,
        m
      );
    else {
      const g = u.el = c.el;
      u.children !== c.children && h(g, u.children);
    }
  }, $ = (c, u, d, m) => {
    c == null ? n(
      u.el = f(u.children || ""),
      d,
      m
    ) : u.el = c.el;
  }, B = (c, u, d, m) => {
    [c.el, c.anchor] = M(
      c.children,
      u,
      d,
      m,
      c.el,
      c.anchor
    );
  }, k = ({ el: c, anchor: u }, d, m) => {
    let g;
    for (; c && c !== u; )
      g = C(c), n(c, d, m), c = g;
    n(u, d, m);
  }, O = ({ el: c, anchor: u }) => {
    let d;
    for (; c && c !== u; )
      d = C(c), r(c), c = d;
    r(u);
  }, z = (c, u, d, m, g, _, x, y, v) => {
    u.type === "svg" ? x = "svg" : u.type === "math" && (x = "mathml"), c == null ? Le(
      u,
      d,
      m,
      g,
      _,
      x,
      y,
      v
    ) : Pt(
      c,
      u,
      g,
      _,
      x,
      y,
      v
    );
  }, Le = (c, u, d, m, g, _, x, y) => {
    let v, b;
    const { props: E, shapeFlag: S, transition: T, dirs: A } = c;
    if (v = c.el = l(
      c.type,
      _,
      E && E.is,
      E
    ), S & 8 ? a(v, c.children) : S & 16 && He(
      c.children,
      v,
      null,
      m,
      g,
      ms(c, _),
      x,
      y
    ), A && qe(c, null, m, "created"), me(v, c, c.scopeId, x, m), E) {
      for (const U in E)
        U !== "value" && !pt(U) && i(v, U, null, E[U], _, m);
      "value" in E && i(v, "value", null, E.value, _), (b = E.onVnodeBeforeMount) && Se(b, m, c);
    }
    A && qe(c, null, m, "beforeMount");
    const F = gl(g, T);
    F && T.beforeEnter(v), n(v, u, d), ((b = E && E.onVnodeMounted) || F || A) && ae(() => {
      b && Se(b, m, c), F && T.enter(v), A && qe(c, null, m, "mounted");
    }, g);
  }, me = (c, u, d, m, g) => {
    if (d && w(c, d), m)
      for (let _ = 0; _ < m.length; _++)
        w(c, m[_]);
    if (g) {
      let _ = g.subTree;
      if (u === _ || $r(_.type) && (_.ssContent === u || _.ssFallback === u)) {
        const x = g.vnode;
        me(
          c,
          x,
          x.scopeId,
          x.slotScopeIds,
          g.parent
        );
      }
    }
  }, He = (c, u, d, m, g, _, x, y, v = 0) => {
    for (let b = v; b < c.length; b++) {
      const E = c[b] = y ? je(c[b]) : Ce(c[b]);
      I(
        null,
        E,
        u,
        d,
        m,
        g,
        _,
        x,
        y
      );
    }
  }, Pt = (c, u, d, m, g, _, x) => {
    const y = u.el = c.el;
    let { patchFlag: v, dynamicChildren: b, dirs: E } = u;
    v |= c.patchFlag & 16;
    const S = c.props || H, T = u.props || H;
    let A;
    if (d && ze(d, !1), (A = T.onVnodeBeforeUpdate) && Se(A, d, u, c), E && qe(u, c, d, "beforeUpdate"), d && ze(d, !0), (S.innerHTML && T.innerHTML == null || S.textContent && T.textContent == null) && a(y, ""), b ? Ke(
      c.dynamicChildren,
      b,
      y,
      d,
      m,
      ms(u, g),
      _
    ) : x || j(
      c,
      u,
      y,
      null,
      d,
      m,
      ms(u, g),
      _,
      !1
    ), v > 0) {
      if (v & 16)
        ot(y, S, T, d, g);
      else if (v & 2 && S.class !== T.class && i(y, "class", null, T.class, g), v & 4 && i(y, "style", S.style, T.style, g), v & 8) {
        const F = u.dynamicProps;
        for (let U = 0; U < F.length; U++) {
          const N = F[U], re = S[N], ie = T[N];
          (ie !== re || N === "value") && i(y, N, re, ie, g, d);
        }
      }
      v & 1 && c.children !== u.children && a(y, u.children);
    } else !x && b == null && ot(y, S, T, d, g);
    ((A = T.onVnodeUpdated) || E) && ae(() => {
      A && Se(A, d, u, c), E && qe(u, c, d, "updated");
    }, m);
  }, Ke = (c, u, d, m, g, _, x) => {
    for (let y = 0; y < u.length; y++) {
      const v = c[y], b = u[y], E = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        v.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (v.type === de || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !dt(v, b) || // - In the case of a component, it could contain anything.
        v.shapeFlag & 198) ? p(v.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          d
        )
      );
      I(
        v,
        b,
        E,
        null,
        m,
        g,
        _,
        x,
        !0
      );
    }
  }, ot = (c, u, d, m, g) => {
    if (u !== d) {
      if (u !== H)
        for (const _ in u)
          !pt(_) && !(_ in d) && i(
            c,
            _,
            u[_],
            null,
            g,
            m
          );
      for (const _ in d) {
        if (pt(_)) continue;
        const x = d[_], y = u[_];
        x !== y && _ !== "value" && i(c, _, y, x, g, m);
      }
      "value" in d && i(c, "value", u.value, d.value, g);
    }
  }, Mt = (c, u, d, m, g, _, x, y, v) => {
    const b = u.el = c ? c.el : o(""), E = u.anchor = c ? c.anchor : o("");
    let { patchFlag: S, dynamicChildren: T, slotScopeIds: A } = u;
    A && (y = y ? y.concat(A) : A), c == null ? (n(b, d, m), n(E, d, m), He(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      d,
      E,
      g,
      _,
      x,
      y,
      v
    )) : S > 0 && S & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (Ke(
      c.dynamicChildren,
      T,
      d,
      g,
      _,
      x,
      y
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || g && u === g.subTree) && Pr(
      c,
      u,
      !0
      /* shallow */
    )) : j(
      c,
      u,
      d,
      E,
      g,
      _,
      x,
      y,
      v
    );
  }, It = (c, u, d, m, g, _, x, y, v) => {
    u.slotScopeIds = y, c == null ? u.shapeFlag & 512 ? g.ctx.activate(
      u,
      d,
      m,
      x,
      v
    ) : cs(
      u,
      d,
      m,
      g,
      _,
      x,
      v
    ) : tn(c, u, v);
  }, cs = (c, u, d, m, g, _, x) => {
    const y = c.component = Dl(
      c,
      m,
      g
    );
    if (pr(c) && (y.ctx.renderer = ft), Ll(y, !1, x), y.asyncDep) {
      if (g && g.registerDep(y, Q, x), !c.el) {
        const v = y.subTree = fe(Fe);
        $(null, v, u, d), c.placeholder = v.el;
      }
    } else
      Q(
        y,
        c,
        u,
        d,
        g,
        _,
        x
      );
  }, tn = (c, u, d) => {
    const m = u.component = c.component;
    if (El(c, u, d))
      if (m.asyncDep && !m.asyncResolved) {
        K(m, u, d);
        return;
      } else
        m.next = u, m.update();
    else
      u.el = c.el, m.vnode = u;
  }, Q = (c, u, d, m, g, _, x) => {
    const y = () => {
      if (c.isMounted) {
        let { next: S, bu: T, u: A, parent: F, vnode: U } = c;
        {
          const ye = Mr(c);
          if (ye) {
            S && (S.el = U.el, K(c, S, x)), ye.asyncDep.then(() => {
              c.isUnmounted || y();
            });
            return;
          }
        }
        let N = S, re;
        ze(c, !1), S ? (S.el = U.el, K(c, S, x)) : S = U, T && as(T), (re = S.props && S.props.onVnodeBeforeUpdate) && Se(re, F, S, U), ze(c, !0);
        const ie = yn(c), ve = c.subTree;
        c.subTree = ie, I(
          ve,
          ie,
          // parent may have changed if it's in a teleport
          p(ve.el),
          // anchor may have changed if it's in a fragment
          Ft(ve),
          c,
          g,
          _
        ), S.el = ie.el, N === null && Ol(c, ie.el), A && ae(A, g), (re = S.props && S.props.onVnodeUpdated) && ae(
          () => Se(re, F, S, U),
          g
        );
      } else {
        let S;
        const { el: T, props: A } = u, { bm: F, m: U, parent: N, root: re, type: ie } = c, ve = rt(u);
        ze(c, !1), F && as(F), !ve && (S = A && A.onVnodeBeforeMount) && Se(S, N, u), ze(c, !0);
        {
          re.ce && // @ts-expect-error _def is private
          re.ce._def.shadowRoot !== !1 && re.ce._injectChildStyle(ie);
          const ye = c.subTree = yn(c);
          I(
            null,
            ye,
            d,
            m,
            c,
            g,
            _
          ), u.el = ye.el;
        }
        if (U && ae(U, g), !ve && (S = A && A.onVnodeMounted)) {
          const ye = u;
          ae(
            () => Se(S, N, ye),
            g
          );
        }
        (u.shapeFlag & 256 || N && rt(N.vnode) && N.vnode.shapeFlag & 256) && c.a && ae(c.a, g), c.isMounted = !0, u = d = m = null;
      }
    };
    c.scope.on();
    const v = c.effect = new zn(y);
    c.scope.off();
    const b = c.update = v.run.bind(v), E = c.job = v.runIfDirty.bind(v);
    E.i = c, E.id = c.uid, v.scheduler = () => Gs(E), ze(c, !0), b();
  }, K = (c, u, d) => {
    u.component = c;
    const m = c.vnode.props;
    c.vnode = u, c.next = null, cl(c, u.props, m, d), dl(c, u.children, d), Ie(), an(c), Re();
  }, j = (c, u, d, m, g, _, x, y, v = !1) => {
    const b = c && c.children, E = c ? c.shapeFlag : 0, S = u.children, { patchFlag: T, shapeFlag: A } = u;
    if (T > 0) {
      if (T & 128) {
        Rt(
          b,
          S,
          d,
          m,
          g,
          _,
          x,
          y,
          v
        );
        return;
      } else if (T & 256) {
        We(
          b,
          S,
          d,
          m,
          g,
          _,
          x,
          y,
          v
        );
        return;
      }
    }
    A & 8 ? (E & 16 && ct(b, g, _), S !== b && a(d, S)) : E & 16 ? A & 16 ? Rt(
      b,
      S,
      d,
      m,
      g,
      _,
      x,
      y,
      v
    ) : ct(b, g, _, !0) : (E & 8 && a(d, ""), A & 16 && He(
      S,
      d,
      m,
      g,
      _,
      x,
      y,
      v
    ));
  }, We = (c, u, d, m, g, _, x, y, v) => {
    c = c || tt, u = u || tt;
    const b = c.length, E = u.length, S = Math.min(b, E);
    let T;
    for (T = 0; T < S; T++) {
      const A = u[T] = v ? je(u[T]) : Ce(u[T]);
      I(
        c[T],
        A,
        d,
        null,
        g,
        _,
        x,
        y,
        v
      );
    }
    b > E ? ct(
      c,
      g,
      _,
      !0,
      !1,
      S
    ) : He(
      u,
      d,
      m,
      g,
      _,
      x,
      y,
      v,
      S
    );
  }, Rt = (c, u, d, m, g, _, x, y, v) => {
    let b = 0;
    const E = u.length;
    let S = c.length - 1, T = E - 1;
    for (; b <= S && b <= T; ) {
      const A = c[b], F = u[b] = v ? je(u[b]) : Ce(u[b]);
      if (dt(A, F))
        I(
          A,
          F,
          d,
          null,
          g,
          _,
          x,
          y,
          v
        );
      else
        break;
      b++;
    }
    for (; b <= S && b <= T; ) {
      const A = c[S], F = u[T] = v ? je(u[T]) : Ce(u[T]);
      if (dt(A, F))
        I(
          A,
          F,
          d,
          null,
          g,
          _,
          x,
          y,
          v
        );
      else
        break;
      S--, T--;
    }
    if (b > S) {
      if (b <= T) {
        const A = T + 1, F = A < E ? u[A].el : m;
        for (; b <= T; )
          I(
            null,
            u[b] = v ? je(u[b]) : Ce(u[b]),
            d,
            F,
            g,
            _,
            x,
            y,
            v
          ), b++;
      }
    } else if (b > T)
      for (; b <= S; )
        be(c[b], g, _, !0), b++;
    else {
      const A = b, F = b, U = /* @__PURE__ */ new Map();
      for (b = F; b <= T; b++) {
        const ue = u[b] = v ? je(u[b]) : Ce(u[b]);
        ue.key != null && U.set(ue.key, b);
      }
      let N, re = 0;
      const ie = T - F + 1;
      let ve = !1, ye = 0;
      const ut = new Array(ie);
      for (b = 0; b < ie; b++) ut[b] = 0;
      for (b = A; b <= S; b++) {
        const ue = c[b];
        if (re >= ie) {
          be(ue, g, _, !0);
          continue;
        }
        let xe;
        if (ue.key != null)
          xe = U.get(ue.key);
        else
          for (N = F; N <= T; N++)
            if (ut[N - F] === 0 && dt(ue, u[N])) {
              xe = N;
              break;
            }
        xe === void 0 ? be(ue, g, _, !0) : (ut[xe - F] = b + 1, xe >= ye ? ye = xe : ve = !0, I(
          ue,
          u[xe],
          d,
          null,
          g,
          _,
          x,
          y,
          v
        ), re++);
      }
      const rn = ve ? _l(ut) : tt;
      for (N = rn.length - 1, b = ie - 1; b >= 0; b--) {
        const ue = F + b, xe = u[ue], ln = u[ue + 1], on = ue + 1 < E ? (
          // #13559, fallback to el placeholder for unresolved async component
          ln.el || ln.placeholder
        ) : m;
        ut[b] === 0 ? I(
          null,
          xe,
          d,
          on,
          g,
          _,
          x,
          y,
          v
        ) : ve && (N < 0 || b !== rn[N] ? ke(xe, d, on, 2) : N--);
      }
    }
  }, ke = (c, u, d, m, g = null) => {
    const { el: _, type: x, transition: y, children: v, shapeFlag: b } = c;
    if (b & 6) {
      ke(c.component.subTree, u, d, m);
      return;
    }
    if (b & 128) {
      c.suspense.move(u, d, m);
      return;
    }
    if (b & 64) {
      x.move(c, u, d, ft);
      return;
    }
    if (x === de) {
      n(_, u, d);
      for (let S = 0; S < v.length; S++)
        ke(v[S], u, d, m);
      n(c.anchor, u, d);
      return;
    }
    if (x === vs) {
      k(c, u, d);
      return;
    }
    if (m !== 2 && b & 1 && y)
      if (m === 0)
        y.beforeEnter(_), n(_, u, d), ae(() => y.enter(_), g);
      else {
        const { leave: S, delayLeave: T, afterLeave: A } = y, F = () => {
          c.ctx.isUnmounted ? r(_) : n(_, u, d);
        }, U = () => {
          _._isLeaving && _[Ni](
            !0
            /* cancelled */
          ), S(_, () => {
            F(), A && A();
          });
        };
        T ? T(_, F, U) : U();
      }
    else
      n(_, u, d);
  }, be = (c, u, d, m = !1, g = !1) => {
    const {
      type: _,
      props: x,
      ref: y,
      children: v,
      dynamicChildren: b,
      shapeFlag: E,
      patchFlag: S,
      dirs: T,
      cacheIndex: A
    } = c;
    if (S === -2 && (g = !1), y != null && (Ie(), bt(y, null, d, c, !0), Re()), A != null && (u.renderCache[A] = void 0), E & 256) {
      u.ctx.deactivate(c);
      return;
    }
    const F = E & 1 && T, U = !rt(c);
    let N;
    if (U && (N = x && x.onVnodeBeforeUnmount) && Se(N, u, c), E & 6)
      Kr(c.component, d, m);
    else {
      if (E & 128) {
        c.suspense.unmount(d, m);
        return;
      }
      F && qe(c, null, u, "beforeUnmount"), E & 64 ? c.type.remove(
        c,
        u,
        d,
        ft,
        m
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== de || S > 0 && S & 64) ? ct(
        b,
        u,
        d,
        !1,
        !0
      ) : (_ === de && S & 384 || !g && E & 16) && ct(v, u, d), m && sn(c);
    }
    (U && (N = x && x.onVnodeUnmounted) || F) && ae(() => {
      N && Se(N, u, c), F && qe(c, null, u, "unmounted");
    }, d);
  }, sn = (c) => {
    const { type: u, el: d, anchor: m, transition: g } = c;
    if (u === de) {
      Br(d, m);
      return;
    }
    if (u === vs) {
      O(c);
      return;
    }
    const _ = () => {
      r(d), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (c.shapeFlag & 1 && g && !g.persisted) {
      const { leave: x, delayLeave: y } = g, v = () => x(d, _);
      y ? y(c.el, _, v) : v();
    } else
      _();
  }, Br = (c, u) => {
    let d;
    for (; c !== u; )
      d = C(c), r(c), c = d;
    r(u);
  }, Kr = (c, u, d) => {
    const { bum: m, scope: g, job: _, subTree: x, um: y, m: v, a: b } = c;
    bn(v), bn(b), m && as(m), g.stop(), _ && (_.flags |= 8, be(x, c, u, d)), y && ae(y, u), ae(() => {
      c.isUnmounted = !0;
    }, u);
  }, ct = (c, u, d, m = !1, g = !1, _ = 0) => {
    for (let x = _; x < c.length; x++)
      be(c[x], u, d, m, g);
  }, Ft = (c) => {
    if (c.shapeFlag & 6)
      return Ft(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const u = C(c.anchor || c.el), d = u && u[Li];
    return d ? C(d) : u;
  };
  let fs = !1;
  const nn = (c, u, d) => {
    c == null ? u._vnode && be(u._vnode, null, null, !0) : I(
      u._vnode || null,
      c,
      u,
      null,
      null,
      null,
      d
    ), u._vnode = c, fs || (fs = !0, an(), ur(), fs = !1);
  }, ft = {
    p: I,
    um: be,
    m: ke,
    r: sn,
    mt: cs,
    mc: He,
    pc: j,
    pbc: Ke,
    n: Ft,
    o: e
  };
  return {
    render: nn,
    hydrate: void 0,
    createApp: il(nn)
  };
}
function ms({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function ze({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function gl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Pr(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (P(n) && P(r))
    for (let i = 0; i < n.length; i++) {
      const l = n[i];
      let o = r[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[i] = je(r[i]), o.el = l.el), !s && o.patchFlag !== -2 && Pr(l, o)), o.type === os && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = l.el), o.type === Fe && !o.el && (o.el = l.el);
    }
}
function _l(e) {
  const t = e.slice(), s = [0];
  let n, r, i, l, o;
  const f = e.length;
  for (n = 0; n < f; n++) {
    const h = e[n];
    if (h !== 0) {
      if (r = s[s.length - 1], e[r] < h) {
        t[n] = r, s.push(n);
        continue;
      }
      for (i = 0, l = s.length - 1; i < l; )
        o = i + l >> 1, e[s[o]] < h ? i = o + 1 : l = o;
      h < e[s[i]] && (i > 0 && (t[n] = s[i - 1]), s[i] = n);
    }
  }
  for (i = s.length, l = s[i - 1]; i-- > 0; )
    s[i] = l, l = t[l];
  return s;
}
function Mr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Mr(t);
}
function bn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const ml = Symbol.for("v-scx"), bl = () => Ut(ml);
function vl(e, t) {
  return is(e, null, t);
}
function yl(e, t) {
  return is(
    e,
    null,
    { flush: "sync" }
  );
}
function bs(e, t, s) {
  return is(e, t, s);
}
function is(e, t, s = H) {
  const { immediate: n, deep: r, flush: i, once: l } = s, o = X({}, s), f = t && n || !t && i !== "post";
  let h;
  if (Tt) {
    if (i === "sync") {
      const w = bl();
      h = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!f) {
      const w = () => {
      };
      return w.stop = Te, w.resume = Te, w.pause = Te, w;
    }
  }
  const a = ne;
  o.call = (w, M, I) => Ee(w, a, M, I);
  let p = !1;
  i === "post" ? o.scheduler = (w) => {
    ae(w, a && a.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (w, M) => {
    M ? w() : Gs(w);
  }), o.augmentJob = (w) => {
    t && (w.flags |= 4), p && (w.flags |= 2, a && (w.id = a.uid, w.i = a));
  };
  const C = Ii(e, t, o);
  return Tt && (h ? h.push(C) : f && C()), C;
}
function xl(e, t, s) {
  const n = this.proxy, r = G(e) ? e.includes(".") ? Ir(n, e) : () => n[e] : e.bind(n, n);
  let i;
  R(t) ? i = t : (i = t.handler, s = t);
  const l = At(this), o = is(r, i.bind(n), s);
  return l(), o;
}
function Ir(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let r = 0; r < s.length && n; r++)
      n = n[s[r]];
    return n;
  };
}
function vn(e, t, s = H) {
  const n = Nr(), r = Me(t), i = Be(t), l = Rr(e, r), o = Oi((f, h) => {
    let a, p = H, C;
    return yl(() => {
      const w = e[r];
      oe(a, w) && (a = w, h());
    }), {
      get() {
        return f(), s.get ? s.get(a) : a;
      },
      set(w) {
        const M = s.set ? s.set(w) : w;
        if (!oe(M, a) && !(p !== H && oe(w, p)))
          return;
        const I = n.vnode.props;
        I && // check if parent has passed v-model
        (t in I || r in I || i in I) && (`onUpdate:${t}` in I || `onUpdate:${r}` in I || `onUpdate:${i}` in I) || (a = w, h()), n.emit(`update:${t}`, M), oe(w, M) && oe(w, p) && !oe(M, C) && h(), p = w, C = M;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let f = 0;
    return {
      next() {
        return f < 2 ? { value: f++ ? l || H : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Rr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Me(t)}Modifiers`] || e[`${Be(t)}Modifiers`];
function Sl(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || H;
  let r = s;
  const i = t.startsWith("update:"), l = i && Rr(n, t.slice(7));
  l && (l.trim && (r = s.map((a) => G(a) ? a.trim() : a)), l.number && (r = s.map(Gr)));
  let o, f = n[o = us(t)] || // also try camelCase event handler (#2249)
  n[o = us(Me(t))];
  !f && i && (f = n[o = us(Be(t))]), f && Ee(
    f,
    e,
    6,
    r
  );
  const h = n[o + "Once"];
  if (h) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Ee(
      h,
      e,
      6,
      r
    );
  }
}
const wl = /* @__PURE__ */ new WeakMap();
function Fr(e, t, s = !1) {
  const n = s ? wl : t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const i = e.emits;
  let l = {}, o = !1;
  if (!R(e)) {
    const f = (h) => {
      const a = Fr(h, t, !0);
      a && (o = !0, X(l, a));
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  return !i && !o ? (W(e) && n.set(e, null), null) : (P(i) ? i.forEach((f) => l[f] = null) : X(l, i), W(e) && n.set(e, l), l);
}
function ls(e, t) {
  return !e || !Zt(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), L(e, t[0].toLowerCase() + t.slice(1)) || L(e, Be(t)) || L(e, t));
}
function yn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [i],
    slots: l,
    attrs: o,
    emit: f,
    render: h,
    renderCache: a,
    props: p,
    data: C,
    setupState: w,
    ctx: M,
    inheritAttrs: I
  } = e, Z = kt(e);
  let $, B;
  try {
    if (s.shapeFlag & 4) {
      const O = r || n, z = O;
      $ = Ce(
        h.call(
          z,
          O,
          a,
          p,
          w,
          C,
          M
        )
      ), B = o;
    } else {
      const O = t;
      $ = Ce(
        O.length > 1 ? O(
          p,
          { attrs: o, slots: l, emit: f }
        ) : O(
          p,
          null
        )
      ), B = t.props ? o : Cl(o);
    }
  } catch (O) {
    yt.length = 0, ns(O, e, 1), $ = fe(Fe);
  }
  let k = $;
  if (B && I !== !1) {
    const O = Object.keys(B), { shapeFlag: z } = k;
    O.length && z & 7 && (i && O.some(Ls) && (B = Tl(
      B,
      i
    )), k = lt(k, B, !1, !0));
  }
  return s.dirs && (k = lt(k, null, !1, !0), k.dirs = k.dirs ? k.dirs.concat(s.dirs) : s.dirs), s.transition && Js(k, s.transition), $ = k, kt(Z), $;
}
const Cl = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || Zt(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Tl = (e, t) => {
  const s = {};
  for (const n in e)
    (!Ls(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function El(e, t, s) {
  const { props: n, children: r, component: i } = e, { props: l, children: o, patchFlag: f } = t, h = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && f >= 0) {
    if (f & 1024)
      return !0;
    if (f & 16)
      return n ? xn(n, l, h) : !!l;
    if (f & 8) {
      const a = t.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        const C = a[p];
        if (l[C] !== n[C] && !ls(h, C))
          return !0;
      }
    }
  } else
    return (r || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? xn(n, l, h) : !0 : !!l;
  return !1;
}
function xn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    if (t[i] !== e[i] && !ls(s, i))
      return !0;
  }
  return !1;
}
function Ol({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const $r = (e) => e.__isSuspense;
function Al(e, t) {
  t && t.pendingBranch ? P(e) ? t.effects.push(...e) : t.effects.push(e) : Di(e);
}
const de = Symbol.for("v-fgt"), os = Symbol.for("v-txt"), Fe = Symbol.for("v-cmt"), vs = Symbol.for("v-stc"), yt = [];
let he = null;
function _e(e = !1) {
  yt.push(he = e ? null : []);
}
function Pl() {
  yt.pop(), he = yt[yt.length - 1] || null;
}
let Ct = 1;
function Sn(e, t = !1) {
  Ct += e, e < 0 && he && t && (he.hasOnce = !0);
}
function Dr(e) {
  return e.dynamicChildren = Ct > 0 ? he || tt : null, Pl(), Ct > 0 && he && he.push(e), e;
}
function Xe(e, t, s, n, r, i) {
  return Dr(
    q(
      e,
      t,
      s,
      n,
      r,
      i,
      !0
    )
  );
}
function Jt(e, t, s, n, r) {
  return Dr(
    fe(
      e,
      t,
      s,
      n,
      r,
      !0
    )
  );
}
function Zs(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function dt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Lr = ({ key: e }) => e ?? null, Vt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? G(e) || Y(e) || R(e) ? { i: ce, r: e, k: t, f: !!s } : e : null);
function q(e, t = null, s = null, n = 0, r = null, i = e === de ? 0 : 1, l = !1, o = !1) {
  const f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Lr(t),
    ref: t && Vt(t),
    scopeId: dr,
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
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: ce
  };
  return o ? (Qs(f, s), i & 128 && e.normalize(f)) : s && (f.shapeFlag |= G(s) ? 8 : 16), Ct > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  he && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (f.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  f.patchFlag !== 32 && he.push(f), f;
}
const fe = Ml;
function Ml(e, t = null, s = null, n = 0, r = null, i = !1) {
  if ((!e || e === Xi) && (e = Fe), Zs(e)) {
    const o = lt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && Qs(o, s), Ct > 0 && !i && he && (o.shapeFlag & 6 ? he[he.indexOf(e)] = o : he.push(o)), o.patchFlag = -2, o;
  }
  if (Ul(e) && (e = e.__vccOpts), t) {
    t = Il(t);
    let { class: o, style: f } = t;
    o && !G(o) && (t.class = Et(o)), W(f) && (zs(f) && !P(f) && (f = X({}, f)), t.style = js(f));
  }
  const l = G(e) ? 1 : $r(e) ? 128 : Hi(e) ? 64 : W(e) ? 4 : R(e) ? 2 : 0;
  return q(
    e,
    t,
    s,
    n,
    r,
    l,
    i,
    !0
  );
}
function Il(e) {
  return e ? zs(e) || wr(e) ? X({}, e) : e : null;
}
function lt(e, t, s = !1, n = !1) {
  const { props: r, ref: i, patchFlag: l, children: o, transition: f } = e, h = t ? Rl(r || {}, t) : r, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && Lr(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && i ? P(i) ? i.concat(Vt(t)) : [i, Vt(t)] : Vt(t)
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
    patchFlag: t && e.type !== de ? l === -1 ? 16 : l | 16 : l,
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
    ssContent: e.ssContent && lt(e.ssContent),
    ssFallback: e.ssFallback && lt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return f && n && Js(
    a,
    f.clone(a)
  ), a;
}
function Hr(e = " ", t = 0) {
  return fe(os, null, e, t);
}
function Rs(e = "", t = !1) {
  return t ? (_e(), Jt(Fe, null, e)) : fe(Fe, null, e);
}
function Ce(e) {
  return e == null || typeof e == "boolean" ? fe(Fe) : P(e) ? fe(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Zs(e) ? je(e) : fe(os, null, String(e));
}
function je(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : lt(e);
}
function Qs(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (P(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Qs(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !wr(t) ? t._ctx = ce : r === 3 && ce && (ce.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else R(t) ? (t = { default: t, _ctx: ce }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [Hr(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function Rl(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Et([t.class, n.class]));
      else if (r === "style")
        t.style = js([t.style, n.style]);
      else if (Zt(r)) {
        const i = t[r], l = n[r];
        l && i !== l && !(P(i) && i.includes(l)) && (t[r] = i ? [].concat(i, l) : l);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function Se(e, t, s, n = null) {
  Ee(e, t, 7, [
    s,
    n
  ]);
}
const Fl = yr();
let $l = 0;
function Dl(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || Fl, i = {
    uid: $l++,
    vnode: e,
    type: n,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new ti(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Tr(n, r),
    emitsOptions: Fr(n, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: H,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: H,
    data: H,
    props: H,
    attrs: H,
    slots: H,
    refs: H,
    setupState: H,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Sl.bind(null, i), e.ce && e.ce(i), i;
}
let ne = null;
const Nr = () => ne || ce;
let Yt, Fs;
{
  const e = ts(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (i) => {
      r.length > 1 ? r.forEach((l) => l(i)) : r[0](i);
    };
  };
  Yt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => ne = s
  ), Fs = t(
    "__VUE_SSR_SETTERS__",
    (s) => Tt = s
  );
}
const At = (e) => {
  const t = ne;
  return Yt(e), e.scope.on(), () => {
    e.scope.off(), Yt(t);
  };
}, wn = () => {
  ne && ne.scope.off(), Yt(null);
};
function jr(e) {
  return e.vnode.shapeFlag & 4;
}
let Tt = !1;
function Ll(e, t = !1, s = !1) {
  t && Fs(t);
  const { props: n, children: r } = e.vnode, i = jr(e);
  ol(e, n, i, t), al(e, r, s || t);
  const l = i ? Hl(e, t) : void 0;
  return t && Fs(!1), l;
}
function Hl(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Zi);
  const { setup: n } = s;
  if (n) {
    Ie();
    const r = e.setupContext = n.length > 1 ? jl(e) : null, i = At(e), l = Ot(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = jn(l);
    if (Re(), i(), (o || e.sp) && !rt(e) && hr(e), o) {
      if (l.then(wn, wn), t)
        return l.then((f) => {
          Cn(e, f);
        }).catch((f) => {
          ns(f, e, 0);
        });
      e.asyncDep = l;
    } else
      Cn(e, l);
  } else
    Ur(e);
}
function Cn(e, t, s) {
  R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : W(t) && (e.setupState = or(t)), Ur(e);
}
function Ur(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || Te);
  {
    const r = At(e);
    Ie();
    try {
      Qi(e);
    } finally {
      Re(), r();
    }
  }
}
const Nl = {
  get(e, t) {
    return J(e, "get", ""), e[t];
  }
};
function jl(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, Nl),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function en(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(or(Si(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in vt)
        return vt[s](e);
    },
    has(t, s) {
      return s in t || s in vt;
    }
  })) : e.proxy;
}
function Ul(e) {
  return R(e) && "__vccOpts" in e;
}
const Vl = (e, t) => Pi(e, t, Tt), Bl = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let $s;
const Tn = typeof window < "u" && window.trustedTypes;
if (Tn)
  try {
    $s = /* @__PURE__ */ Tn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Vr = $s ? (e) => $s.createHTML(e) : (e) => e, Kl = "http://www.w3.org/2000/svg", Wl = "http://www.w3.org/1998/Math/MathML", Ae = typeof document < "u" ? document : null, En = Ae && /* @__PURE__ */ Ae.createElement("template"), kl = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? Ae.createElementNS(Kl, e) : t === "mathml" ? Ae.createElementNS(Wl, e) : s ? Ae.createElement(e, { is: s }) : Ae.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => Ae.createTextNode(e),
  createComment: (e) => Ae.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ae.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, r, i) {
    const l = s ? s.previousSibling : t.lastChild;
    if (r && (r === i || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), s), !(r === i || !(r = r.nextSibling)); )
        ;
    else {
      En.innerHTML = Vr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = En.content;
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
}, ql = Symbol("_vtc");
function zl(e, t, s) {
  const n = e[ql];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const On = Symbol("_vod"), Gl = Symbol("_vsh"), Jl = Symbol(""), Yl = /(?:^|;)\s*display\s*:/;
function Xl(e, t, s) {
  const n = e.style, r = G(s);
  let i = !1;
  if (s && !r) {
    if (t)
      if (G(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && Bt(n, o, "");
        }
      else
        for (const l in t)
          s[l] == null && Bt(n, l, "");
    for (const l in s)
      l === "display" && (i = !0), Bt(n, l, s[l]);
  } else if (r) {
    if (t !== s) {
      const l = n[Jl];
      l && (s += ";" + l), n.cssText = s, i = Yl.test(s);
    }
  } else t && e.removeAttribute("style");
  On in e && (e[On] = i ? n.display : "", e[Gl] && (n.display = "none"));
}
const An = /\s*!important$/;
function Bt(e, t, s) {
  if (P(s))
    s.forEach((n) => Bt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = Zl(e, t);
    An.test(s) ? e.setProperty(
      Be(n),
      s.replace(An, ""),
      "important"
    ) : e[n] = s;
  }
}
const Pn = ["Webkit", "Moz", "ms"], ys = {};
function Zl(e, t) {
  const s = ys[t];
  if (s)
    return s;
  let n = Me(t);
  if (n !== "filter" && n in e)
    return ys[t] = n;
  n = Bn(n);
  for (let r = 0; r < Pn.length; r++) {
    const i = Pn[r] + n;
    if (i in e)
      return ys[t] = i;
  }
  return t;
}
const Mn = "http://www.w3.org/1999/xlink";
function In(e, t, s, n, r, i = ei(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Mn, t.slice(6, t.length)) : e.setAttributeNS(Mn, t, s) : s == null || i && !Wn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : $e(s) ? String(s) : s
  );
}
function Rn(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Vr(s) : s);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, f = s == null ? (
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
    o === "boolean" ? s = Wn(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(r || t);
}
function Ql(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function eo(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Fn = Symbol("_vei");
function to(e, t, s, n, r = null) {
  const i = e[Fn] || (e[Fn] = {}), l = i[t];
  if (n && l)
    l.value = n;
  else {
    const [o, f] = so(t);
    if (n) {
      const h = i[t] = io(
        n,
        r
      );
      Ql(e, o, h, f);
    } else l && (eo(e, o, l, f), i[t] = void 0);
  }
}
const $n = /(?:Once|Passive|Capture)$/;
function so(e) {
  let t;
  if ($n.test(e)) {
    t = {};
    let n;
    for (; n = e.match($n); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Be(e.slice(2)), t];
}
let xs = 0;
const no = /* @__PURE__ */ Promise.resolve(), ro = () => xs || (no.then(() => xs = 0), xs = Date.now());
function io(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    Ee(
      lo(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = ro(), s;
}
function lo(e, t) {
  if (P(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (r) => !r._stopped && n && n(r)
    );
  } else
    return t;
}
const Dn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, oo = (e, t, s, n, r, i) => {
  const l = r === "svg";
  t === "class" ? zl(e, n, l) : t === "style" ? Xl(e, s, n) : Zt(t) ? Ls(t) || to(e, t, s, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : co(e, t, n, l)) ? (Rn(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && In(e, t, n, l, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !G(n)) ? Rn(e, Me(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), In(e, t, n, l));
};
function co(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Dn(t) && R(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Dn(t) && G(s) ? !1 : t in e;
}
const fo = /* @__PURE__ */ X({ patchProp: oo }, kl);
let Ln;
function uo() {
  return Ln || (Ln = hl(fo));
}
const ao = ((...e) => {
  const t = uo().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = po(n);
    if (!r) return;
    const i = t._component;
    !R(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const l = s(r, !1, ho(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), l;
  }, t;
});
function ho(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function po(e) {
  return G(e) ? document.querySelector(e) : e;
}
const go = ["width", "height"], _o = ["innerHTML"], mo = ["href"], Xt = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (s, n) => (_e(), Xe("svg", {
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
      Je(t) ? (_e(), Xe("g", {
        key: 0,
        innerHTML: Je(t)[e.name]
      }, null, 8, _o)) : (_e(), Xe("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, mo))
    ], 8, go));
  }
}, bo = { class: "between" }, vo = { class: "row" }, yo = ["href"], xo = { class: "row" }, So = ["aria-label", "aria-pressed"], wo = { class: "between catalog-top" }, Co = { key: 0 }, To = ["aria-label", "aria-expanded"], Eo = {
  __name: "Frame",
  props: /* @__PURE__ */ hn({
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
  emits: /* @__PURE__ */ hn(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = vn(e, "dark"), s = vn(e, "rail");
    return (n, r) => (_e(), Xe(de, null, [
      q("header", null, [
        q("div", bo, [
          q("div", vo, [
            q("a", {
              class: "brand",
              href: e.home
            }, Ve(e.brand), 9, yo),
            r[2] || (r[2] = q("span", { class: "divider" }, null, -1)),
            q("strong", null, Ve(e.title), 1),
            Nt(n.$slots, "version")
          ]),
          q("div", xo, [
            Nt(n.$slots, "actions"),
            q("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: r[0] || (r[0] = (i) => t.value = !t.value)
            }, [
              fe(Xt, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, So)
          ])
        ])
      ]),
      q("div", {
        class: Et(["layout", { rail: s.value }])
      }, [
        q("aside", null, [
          q("div", wo, [
            s.value ? Rs("", !0) : (_e(), Xe("b", Co, Ve(e.menu), 1)),
            q("button", {
              "aria-label": s.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !s.value,
              onClick: r[1] || (r[1] = (i) => {
                s.value = !s.value, n.$emit("toggle");
              })
            }, [
              fe(Xt, {
                name: "panel-right",
                size: 18
              })
            ], 8, To)
          ]),
          Nt(n.$slots, "navigation")
        ]),
        q("main", null, [
          Nt(n.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, Oo = {
  key: 0,
  role: "alert"
}, Ao = ["disabled"], Po = ["aria-label", "title"], Mo = { key: 0 }, Io = { class: "heading" }, Ro = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", s = (h, a) => t ? h : a, n = s("پیشخوان", "Dashboard"), r = Lt(localStorage.getItem("admin-theme") === "dark"), i = Lt(!1), l = Lt(!1), o = Lt(!1);
    vl(() => {
      document.body.classList.toggle("dark", r.value), localStorage.setItem("admin-theme", r.value ? "dark" : "light");
    });
    async function f() {
      l.value = !0, o.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      o.value = !0, l.value = !1;
    }
    return (h, a) => (_e(), Jt(Eo, {
      dark: r.value,
      "onUpdate:dark": a[0] || (a[0] = (p) => r.value = p),
      rail: i.value,
      "onUpdate:rail": a[1] || (a[1] = (p) => i.value = p),
      home: "/admin",
      brand: s("کاروانک", "Carvanak"),
      title: s("پنل مدیریت", "Administration"),
      menu: s("فهرست مدیریت", "Navigation"),
      "light-label": s("حالت روشن", "Light mode"),
      "dark-label": s("حالت تاریک", "Dark mode"),
      "expand-label": s("باز کردن فهرست", "Expand navigation"),
      "collapse-label": s("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: jt(() => [
        o.value ? (_e(), Xe("span", Oo, Ve(s("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Rs("", !0),
        q("button", {
          class: "guide",
          disabled: l.value,
          onClick: f
        }, [
          fe(Xt, { name: "log-out" }),
          Hr(Ve(s("خروج", "Sign out")), 1)
        ], 8, Ao)
      ]),
      navigation: jt(() => [
        q("nav", {
          class: Et(i.value ? "mini-nav" : "catalog-nav")
        }, [
          q("a", {
            href: "/admin",
            "aria-current": "page",
            "aria-label": Je(n),
            title: Je(n)
          }, [
            fe(Xt, {
              name: "layout-dashboard",
              size: 17
            }),
            i.value ? Rs("", !0) : (_e(), Xe("span", Mo, Ve(Je(n)), 1))
          ], 8, Po)
        ], 2)
      ]),
      default: jt(() => [
        q("div", Io, [
          q("h1", null, Ve(Je(n)), 1)
        ])
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
};
ao(Ro).mount("#lab");
