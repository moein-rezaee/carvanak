/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Us(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const W = {}, gt = [], de = () => {
}, $n = () => !1, ss = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ns = (e) => e.startsWith("onUpdate:"), ie = Object.assign, Hs = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Ki = Object.prototype.hasOwnProperty, H = (e, t) => Ki.call(e, t), R = Array.isArray, mt = (e) => ns(e) === "[object Map]", Bi = (e) => ns(e) === "[object Set]", F = (e) => typeof e == "function", z = (e) => typeof e == "string", lt = (e) => typeof e == "symbol", Y = (e) => e !== null && typeof e == "object", Kn = (e) => (Y(e) || F(e)) && F(e.then) && F(e.catch), Wi = Object.prototype.toString, ns = (e) => Wi.call(e), qi = (e) => ns(e).slice(8, -1), ki = (e) => ns(e) === "[object Object]", js = (e) => z(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, bt = /* @__PURE__ */ Us(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), is = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, Yi = /-\w/g, Ke = is(
  (e) => e.replace(Yi, (t) => t.slice(1).toUpperCase())
), Gi = /\B([A-Z])/g, et = is(
  (e) => e.replace(Gi, "-$1").toLowerCase()
), Bn = is((e) => e.charAt(0).toUpperCase() + e.slice(1)), as = is(
  (e) => e ? `on${Bn(e)}` : ""
), $e = (e, t) => !Object.is(e, t), ds = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, qt = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, Ji = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let hn;
const ze = () => hn || (hn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function $s(e) {
  if (R(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = z(n) ? Qi(n) : $s(n);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (z(e) || Y(e))
    return e;
}
const zi = /;(?![^(]*\))/g, Xi = /:([^]+)/, Zi = /\/\*[^]*?\*\//g;
function Qi(e) {
  const t = {};
  return e.replace(Zi, "").split(zi).forEach((s) => {
    if (s) {
      const n = s.split(Xi);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Ks(e) {
  let t = "";
  if (z(e))
    t = e;
  else if (R(e))
    for (let s = 0; s < e.length; s++) {
      const n = Ks(e[s]);
      n && (t += n + " ");
    }
  else if (Y(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const er = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", tr = /* @__PURE__ */ Us(er);
function Wn(e) {
  return !!e || e === "";
}
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let le;
class sr {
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
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function nr() {
  return le;
}
let B;
const hs = /* @__PURE__ */ new WeakSet();
class qn {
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Yn(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, pn(this), Gn(this);
    const t = B, s = he;
    B = this, he = !0;
    try {
      return this.fn();
    } finally {
      Jn(this), B = t, he = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        qs(t);
      this.deps = this.depsTail = void 0, pn(this), this.onStop && this.onStop(), this.flags &= -2;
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
let kn = 0, vt, yt;
function Yn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = yt, yt = e;
    return;
  }
  e.next = vt, vt = e;
}
function Bs() {
  kn++;
}
function Ws() {
  if (--kn > 0)
    return;
  if (yt) {
    let t = yt;
    for (yt = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; vt; ) {
    let t = vt;
    for (vt = void 0; t; ) {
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
function Gn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Jn(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === s && (s = i), qs(n), ir(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = s;
}
function Ss(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (zn(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function zn(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === wt) || (e.globalVersion = wt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ss(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = B, n = he;
  B = e, he = !0;
  try {
    Gn(e);
    const i = e.fn(e._value);
    (t.version === 0 || $e(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    B = s, he = n, Jn(e), e.flags &= -3;
  }
}
function qs(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: i } = e;
  if (n && (n.nextSub = i, e.prevSub = void 0), i && (i.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let r = s.computed.deps; r; r = r.nextDep)
      qs(r, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function ir(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let he = !0;
const Xn = [];
function Re() {
  Xn.push(he), he = !1;
}
function De() {
  const e = Xn.pop();
  he = e === void 0 ? !0 : e;
}
function pn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = B;
    B = void 0;
    try {
      t();
    } finally {
      B = s;
    }
  }
}
let wt = 0;
class rr {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class ks {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!B || !he || B === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== B)
      s = this.activeLink = new rr(B, this), B.deps ? (s.prevDep = B.depsTail, B.depsTail.nextDep = s, B.depsTail = s) : B.deps = B.depsTail = s, Zn(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = B.depsTail, s.nextDep = void 0, B.depsTail.nextDep = s, B.depsTail = s, B.deps === s && (B.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, wt++, this.notify(t);
  }
  notify(t) {
    Bs();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ws();
    }
  }
}
function Zn(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Zn(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Os = /* @__PURE__ */ new WeakMap(), Xe = Symbol(
  ""
), Es = Symbol(
  ""
), Ct = Symbol(
  ""
);
function X(e, t, s) {
  if (he && B) {
    let n = Os.get(e);
    n || Os.set(e, n = /* @__PURE__ */ new Map());
    let i = n.get(s);
    i || (n.set(s, i = new ks()), i.map = n, i.key = s), i.track();
  }
}
function Ie(e, t, s, n, i, r) {
  const o = Os.get(e);
  if (!o) {
    wt++;
    return;
  }
  const c = (u) => {
    u && u.trigger();
  };
  if (Bs(), t === "clear")
    o.forEach(c);
  else {
    const u = R(e), p = u && js(s);
    if (u && s === "length") {
      const a = Number(n);
      o.forEach((d, y) => {
        (y === "length" || y === Ct || !lt(y) && y >= a) && c(d);
      });
    } else
      switch ((s !== void 0 || o.has(void 0)) && c(o.get(s)), p && c(o.get(Ct)), t) {
        case "add":
          u ? p && c(o.get("length")) : (c(o.get(Xe)), mt(e) && c(o.get(Es)));
          break;
        case "delete":
          u || (c(o.get(Xe)), mt(e) && c(o.get(Es)));
          break;
        case "set":
          mt(e) && c(o.get(Xe));
          break;
      }
  }
  Ws();
}
function tt(e) {
  const t = N(e);
  return t === e ? t : (X(t, "iterate", Ct), pe(e) ? t : t.map(te));
}
function Ys(e) {
  return X(e = N(e), "iterate", Ct), e;
}
const or = {
  __proto__: null,
  [Symbol.iterator]() {
    return ps(this, Symbol.iterator, te);
  },
  concat(...e) {
    return tt(this).concat(
      ...e.map((t) => R(t) ? tt(t) : t)
    );
  },
  entries() {
    return ps(this, "entries", (e) => (e[1] = te(e[1]), e));
  },
  every(e, t) {
    return Ce(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ce(this, "filter", e, t, (s) => s.map(te), arguments);
  },
  find(e, t) {
    return Ce(this, "find", e, t, te, arguments);
  },
  findIndex(e, t) {
    return Ce(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ce(this, "findLast", e, t, te, arguments);
  },
  findLastIndex(e, t) {
    return Ce(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ce(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return _s(this, "includes", e);
  },
  indexOf(...e) {
    return _s(this, "indexOf", e);
  },
  join(e) {
    return tt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return _s(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ce(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return dt(this, "pop");
  },
  push(...e) {
    return dt(this, "push", e);
  },
  reduce(e, ...t) {
    return _n(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return _n(this, "reduceRight", e, t);
  },
  shift() {
    return dt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ce(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return dt(this, "splice", e);
  },
  toReversed() {
    return tt(this).toReversed();
  },
  toSorted(e) {
    return tt(this).toSorted(e);
  },
  toSpliced(...e) {
    return tt(this).toSpliced(...e);
  },
  unshift(...e) {
    return dt(this, "unshift", e);
  },
  values() {
    return ps(this, "values", te);
  }
};
function ps(e, t, s) {
  const n = Ys(e), i = n[t]();
  return n !== e && !pe(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = s(r.value)), r;
  }), i;
}
const lr = Array.prototype;
function Ce(e, t, s, n, i, r) {
  const o = Ys(e), c = o !== e && !pe(e), u = o[t];
  if (u !== lr[t]) {
    const d = u.apply(e, r);
    return c ? te(d) : d;
  }
  let p = s;
  o !== e && (c ? p = function(d, y) {
    return s.call(this, te(d), y, e);
  } : s.length > 2 && (p = function(d, y) {
    return s.call(this, d, y, e);
  }));
  const a = u.call(o, p, n);
  return c && i ? i(a) : a;
}
function _n(e, t, s, n) {
  const i = Ys(e);
  let r = s;
  return i !== e && (pe(e) ? s.length > 3 && (r = function(o, c, u) {
    return s.call(this, o, c, u, e);
  }) : r = function(o, c, u) {
    return s.call(this, o, te(c), u, e);
  }), i[t](r, ...n);
}
function _s(e, t, s) {
  const n = N(e);
  X(n, "iterate", Ct);
  const i = n[t](...s);
  return (i === -1 || i === !1) && Xs(s[0]) ? (s[0] = N(s[0]), n[t](...s)) : i;
}
function dt(e, t, s = []) {
  Re(), Bs();
  const n = N(e)[t].apply(e, s);
  return Ws(), De(), n;
}
const cr = /* @__PURE__ */ Us("__proto__,__v_isRef,__isVue"), Qn = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(lt)
);
function fr(e) {
  lt(e) || (e = String(e));
  const t = N(this);
  return X(t, "has", e), t.hasOwnProperty(e);
}
class ei {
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
      return n === (i ? r ? vr : ii : r ? ni : si).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const o = R(t);
    if (!i) {
      let u;
      if (o && (u = or[s]))
        return u;
      if (s === "hasOwnProperty")
        return fr;
    }
    const c = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Z(t) ? t : n
    );
    if ((lt(s) ? Qn.has(s) : cr(s)) || (i || X(t, "get", s), r))
      return c;
    if (Z(c)) {
      const u = o && js(s) ? c : c.value;
      return i && Y(u) ? ws(u) : u;
    }
    return Y(c) ? i ? ws(c) : Js(c) : c;
  }
}
class ti extends ei {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, i) {
    let r = t[s];
    if (!this._isShallow) {
      const u = Ze(r);
      if (!pe(n) && !Ze(n) && (r = N(r), n = N(n)), !R(t) && Z(r) && !Z(n))
        return u || (r.value = n), !0;
    }
    const o = R(t) && js(s) ? Number(s) < t.length : H(t, s), c = Reflect.set(
      t,
      s,
      n,
      Z(t) ? t : i
    );
    return t === N(i) && (o ? $e(n, r) && Ie(t, "set", s, n) : Ie(t, "add", s, n)), c;
  }
  deleteProperty(t, s) {
    const n = H(t, s);
    t[s];
    const i = Reflect.deleteProperty(t, s);
    return i && n && Ie(t, "delete", s, void 0), i;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!lt(s) || !Qn.has(s)) && X(t, "has", s), n;
  }
  ownKeys(t) {
    return X(
      t,
      "iterate",
      R(t) ? "length" : Xe
    ), Reflect.ownKeys(t);
  }
}
class ur extends ei {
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
const ar = /* @__PURE__ */ new ti(), dr = /* @__PURE__ */ new ur(), hr = /* @__PURE__ */ new ti(!0);
const Ts = (e) => e, Nt = (e) => Reflect.getPrototypeOf(e);
function pr(e, t, s) {
  return function(...n) {
    const i = this.__v_raw, r = N(i), o = mt(r), c = e === "entries" || e === Symbol.iterator && o, u = e === "keys" && o, p = i[e](...n), a = s ? Ts : t ? Cs : te;
    return !t && X(
      r,
      "iterate",
      u ? Es : Xe
    ), {
      // iterator protocol
      next() {
        const { value: d, done: y } = p.next();
        return y ? { value: d, done: y } : {
          value: c ? [a(d[0]), a(d[1])] : a(d),
          done: y
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Ht(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function _r(e, t) {
  const s = {
    get(i) {
      const r = this.__v_raw, o = N(r), c = N(i);
      e || ($e(i, c) && X(o, "get", i), X(o, "get", c));
      const { has: u } = Nt(o), p = t ? Ts : e ? Cs : te;
      if (u.call(o, i))
        return p(r.get(i));
      if (u.call(o, c))
        return p(r.get(c));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && X(N(i), "iterate", Xe), i.size;
    },
    has(i) {
      const r = this.__v_raw, o = N(r), c = N(i);
      return e || ($e(i, c) && X(o, "has", i), X(o, "has", c)), i === c ? r.has(i) : r.has(i) || r.has(c);
    },
    forEach(i, r) {
      const o = this, c = o.__v_raw, u = N(c), p = t ? Ts : e ? Cs : te;
      return !e && X(u, "iterate", Xe), c.forEach((a, d) => i.call(r, p(a), p(d), o));
    }
  };
  return ie(
    s,
    e ? {
      add: Ht("add"),
      set: Ht("set"),
      delete: Ht("delete"),
      clear: Ht("clear")
    } : {
      add(i) {
        !t && !pe(i) && !Ze(i) && (i = N(i));
        const r = N(this);
        return Nt(r).has.call(r, i) || (r.add(i), Ie(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !pe(r) && !Ze(r) && (r = N(r));
        const o = N(this), { has: c, get: u } = Nt(o);
        let p = c.call(o, i);
        p || (i = N(i), p = c.call(o, i));
        const a = u.call(o, i);
        return o.set(i, r), p ? $e(r, a) && Ie(o, "set", i, r) : Ie(o, "add", i, r), this;
      },
      delete(i) {
        const r = N(this), { has: o, get: c } = Nt(r);
        let u = o.call(r, i);
        u || (i = N(i), u = o.call(r, i)), c && c.call(r, i);
        const p = r.delete(i);
        return u && Ie(r, "delete", i, void 0), p;
      },
      clear() {
        const i = N(this), r = i.size !== 0, o = i.clear();
        return r && Ie(
          i,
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
  ].forEach((i) => {
    s[i] = pr(i, e, t);
  }), s;
}
function Gs(e, t) {
  const s = _r(e, t);
  return (n, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? n : Reflect.get(
    H(s, i) && i in n ? s : n,
    i,
    r
  );
}
const gr = {
  get: /* @__PURE__ */ Gs(!1, !1)
}, mr = {
  get: /* @__PURE__ */ Gs(!1, !0)
}, br = {
  get: /* @__PURE__ */ Gs(!0, !1)
};
const si = /* @__PURE__ */ new WeakMap(), ni = /* @__PURE__ */ new WeakMap(), ii = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap();
function yr(e) {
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
function xr(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : yr(qi(e));
}
function Js(e) {
  return Ze(e) ? e : zs(
    e,
    !1,
    ar,
    gr,
    si
  );
}
function Sr(e) {
  return zs(
    e,
    !1,
    hr,
    mr,
    ni
  );
}
function ws(e) {
  return zs(
    e,
    !0,
    dr,
    br,
    ii
  );
}
function zs(e, t, s, n, i) {
  if (!Y(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = xr(e);
  if (r === 0)
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const c = new Proxy(
    e,
    r === 2 ? n : s
  );
  return i.set(e, c), c;
}
function xt(e) {
  return Ze(e) ? xt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Ze(e) {
  return !!(e && e.__v_isReadonly);
}
function pe(e) {
  return !!(e && e.__v_isShallow);
}
function Xs(e) {
  return e ? !!e.__v_raw : !1;
}
function N(e) {
  const t = e && e.__v_raw;
  return t ? N(t) : e;
}
function Or(e) {
  return !H(e, "__v_skip") && Object.isExtensible(e) && qt(e, "__v_skip", !0), e;
}
const te = (e) => Y(e) ? Js(e) : e, Cs = (e) => Y(e) ? ws(e) : e;
function Z(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function ue(e) {
  return Er(e, !1);
}
function Er(e, t) {
  return Z(e) ? e : new Tr(e, t);
}
class Tr {
  constructor(t, s) {
    this.dep = new ks(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : N(t), this._value = s ? t : te(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || pe(t) || Ze(t);
    t = n ? t : N(t), $e(t, s) && (this._rawValue = t, this._value = n ? t : te(t), this.dep.trigger());
  }
}
function wr(e) {
  return Z(e) ? e.value : e;
}
const Cr = {
  get: (e, t, s) => t === "__v_raw" ? e : wr(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const i = e[t];
    return Z(i) && !Z(s) ? (i.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function ri(e) {
  return xt(e) ? e : new Proxy(e, Cr);
}
class Pr {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new ks(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = wt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    B !== this)
      return Yn(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return zn(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ar(e, t, s = !1) {
  let n, i;
  return F(e) ? n = e : (n = e.get, i = e.set), new Pr(n, i, s);
}
const jt = {}, kt = /* @__PURE__ */ new WeakMap();
let Ge;
function Ir(e, t = !1, s = Ge) {
  if (s) {
    let n = kt.get(s);
    n || kt.set(s, n = []), n.push(e);
  }
}
function Rr(e, t, s = W) {
  const { immediate: n, deep: i, once: r, scheduler: o, augmentJob: c, call: u } = s, p = (A) => i ? A : pe(A) || i === !1 || i === 0 ? Ne(A, 1) : Ne(A);
  let a, d, y, E, D = !1, P = !1;
  if (Z(e) ? (d = () => e.value, D = pe(e)) : xt(e) ? (d = () => p(e), D = !0) : R(e) ? (P = !0, D = e.some((A) => xt(A) || pe(A)), d = () => e.map((A) => {
    if (Z(A))
      return A.value;
    if (xt(A))
      return p(A);
    if (F(A))
      return u ? u(A, 2) : A();
  })) : F(e) ? t ? d = u ? () => u(e, 2) : e : d = () => {
    if (y) {
      Re();
      try {
        y();
      } finally {
        De();
      }
    }
    const A = Ge;
    Ge = a;
    try {
      return u ? u(e, 3, [E]) : e(E);
    } finally {
      Ge = A;
    }
  } : d = de, t && i) {
    const A = d, J = i === !0 ? 1 / 0 : i;
    d = () => Ne(A(), J);
  }
  const G = nr(), M = () => {
    a.stop(), G && G.active && Hs(G.effects, a);
  };
  if (r && t) {
    const A = t;
    t = (...J) => {
      A(...J), M();
    };
  }
  let U = P ? new Array(e.length).fill(jt) : jt;
  const q = (A) => {
    if (!(!(a.flags & 1) || !a.dirty && !A))
      if (t) {
        const J = a.run();
        if (i || D || (P ? J.some((Fe, _e) => $e(Fe, U[_e])) : $e(J, U))) {
          y && y();
          const Fe = Ge;
          Ge = a;
          try {
            const _e = [
              J,
              // pass undefined as the old value when it's changed for the first time
              U === jt ? void 0 : P && U[0] === jt ? [] : U,
              E
            ];
            U = J, u ? u(t, 3, _e) : (
              // @ts-expect-error
              t(..._e)
            );
          } finally {
            Ge = Fe;
          }
        }
      } else
        a.run();
  };
  return c && c(q), a = new qn(d), a.scheduler = o ? () => o(q, !1) : q, E = (A) => Ir(A, !1, a), y = a.onStop = () => {
    const A = kt.get(a);
    if (A) {
      if (u)
        u(A, 4);
      else
        for (const J of A) J();
      kt.delete(a);
    }
  }, t ? n ? q(!0) : U = a.run() : o ? o(q.bind(null, !0), !0) : a.run(), M.pause = a.pause.bind(a), M.resume = a.resume.bind(a), M.stop = M, M;
}
function Ne(e, t = 1 / 0, s) {
  if (t <= 0 || !Y(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, Z(e))
    Ne(e.value, t, s);
  else if (R(e))
    for (let n = 0; n < e.length; n++)
      Ne(e[n], t, s);
  else if (Bi(e) || mt(e))
    e.forEach((n) => {
      Ne(n, t, s);
    });
  else if (ki(e)) {
    for (const n in e)
      Ne(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Ne(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function It(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (i) {
    rs(i, t, s);
  }
}
function we(e, t, s, n) {
  if (F(e)) {
    const i = It(e, t, s, n);
    return i && Kn(i) && i.catch((r) => {
      rs(r, t, s);
    }), i;
  }
  if (R(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(we(e[r], t, s, n));
    return i;
  }
}
function rs(e, t, s, n = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = t && t.appContext.config || W;
  if (t) {
    let c = t.parent;
    const u = t.proxy, p = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; c; ) {
      const a = c.ec;
      if (a) {
        for (let d = 0; d < a.length; d++)
          if (a[d](e, u, p) === !1)
            return;
      }
      c = c.parent;
    }
    if (r) {
      Re(), It(r, null, 10, [
        e,
        u,
        p
      ]), De();
      return;
    }
  }
  Dr(e, s, i, n, o);
}
function Dr(e, t, s, n = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const se = [];
let xe = -1;
const it = [];
let Le = null, st = 0;
const oi = /* @__PURE__ */ Promise.resolve();
let Yt = null;
function Mr(e) {
  const t = Yt || oi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Fr(e) {
  let t = xe + 1, s = se.length;
  for (; t < s; ) {
    const n = t + s >>> 1, i = se[n], r = Pt(i);
    r < e || r === e && i.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Zs(e) {
  if (!(e.flags & 1)) {
    const t = Pt(e), s = se[se.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Pt(s) ? se.push(e) : se.splice(Fr(t), 0, e), e.flags |= 1, li();
  }
}
function li() {
  Yt || (Yt = oi.then(fi));
}
function Vr(e) {
  R(e) ? it.push(...e) : Le && e.id === -1 ? Le.splice(st + 1, 0, e) : e.flags & 1 || (it.push(e), e.flags |= 1), li();
}
function gn(e, t, s = xe + 1) {
  for (; s < se.length; s++) {
    const n = se[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      se.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function ci(e) {
  if (it.length) {
    const t = [...new Set(it)].sort(
      (s, n) => Pt(s) - Pt(n)
    );
    if (it.length = 0, Le) {
      Le.push(...t);
      return;
    }
    for (Le = t, st = 0; st < Le.length; st++) {
      const s = Le[st];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    Le = null, st = 0;
  }
}
const Pt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function fi(e) {
  try {
    for (xe = 0; xe < se.length; xe++) {
      const t = se[xe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), It(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; xe < se.length; xe++) {
      const t = se[xe];
      t && (t.flags &= -2);
    }
    xe = -1, se.length = 0, ci(), Yt = null, (se.length || it.length) && fi();
  }
}
let Ee, pt = [], Ps = !1;
function os(e, ...t) {
  Ee ? Ee.emit(e, ...t) : Ps || pt.push({ event: e, args: t });
}
function ui(e, t) {
  var s, n;
  Ee = e, Ee ? (Ee.enabled = !0, pt.forEach(({ event: i, args: r }) => Ee.emit(i, ...r)), pt = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((n = (s = window.navigator) == null ? void 0 : s.userAgent) != null && n.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((r) => {
    ui(r, t);
  }), setTimeout(() => {
    Ee || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, Ps = !0, pt = []);
  }, 3e3)) : (Ps = !0, pt = []);
}
function Lr(e, t) {
  os("app:init", e, t, {
    Fragment: Se,
    Text: Rt,
    Comment: Qe,
    Static: Kt
  });
}
function Ur(e) {
  os("app:unmount", e);
}
const Nr = /* @__PURE__ */ Qs(
  "component:added"
  /* COMPONENT_ADDED */
), ai = /* @__PURE__ */ Qs(
  "component:updated"
  /* COMPONENT_UPDATED */
), Hr = /* @__PURE__ */ Qs(
  "component:removed"
  /* COMPONENT_REMOVED */
), jr = (e) => {
  Ee && typeof Ee.cleanupBuffer == "function" && // remove the component if it wasn't buffered
  !Ee.cleanupBuffer(e) && Hr(e);
};
// @__NO_SIDE_EFFECTS__
function Qs(e) {
  return (t) => {
    os(
      e,
      t.appContext.app,
      t.uid,
      t.parent ? t.parent.uid : void 0,
      t
    );
  };
}
function $r(e, t, s) {
  os(
    "component:emit",
    e.appContext.app,
    e,
    t,
    s
  );
}
let Te = null, di = null;
function Gt(e) {
  const t = Te;
  return Te = e, di = e && e.type.__scopeId || null, t;
}
function Kr(e, t = Te, s) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && Xt(-1);
    const r = Gt(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Gt(r), n._d && Xt(1);
    }
    return __VUE_PROD_DEVTOOLS__ && ai(t), o;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ke(e, t, s, n) {
  const i = e.dirs, r = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const c = i[o];
    r && (c.oldValue = r[o].value);
    let u = c.dir[n];
    u && (Re(), we(u, s, 8, [
      e.el,
      c,
      e,
      t
    ]), De());
  }
}
const Br = Symbol("_vte"), Wr = (e) => e.__isTeleport, qr = Symbol("_leaveCb");
function en(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, en(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function hi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Jt = /* @__PURE__ */ new WeakMap();
function St(e, t, s, n, i = !1) {
  if (R(e)) {
    e.forEach(
      (D, P) => St(
        D,
        t && (R(t) ? t[P] : t),
        s,
        n,
        i
      )
    );
    return;
  }
  if (Ot(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && St(e, t, s, n.component.subTree);
    return;
  }
  const r = n.shapeFlag & 4 ? on(n.component) : n.el, o = i ? null : r, { i: c, r: u } = e, p = t && t.r, a = c.refs === W ? c.refs = {} : c.refs, d = c.setupState, y = N(d), E = d === W ? $n : (D) => H(y, D);
  if (p != null && p !== u) {
    if (mn(t), z(p))
      a[p] = null, E(p) && (d[p] = null);
    else if (Z(p)) {
      p.value = null;
      const D = t;
      D.k && (a[D.k] = null);
    }
  }
  if (F(u))
    It(u, c, 12, [o, a]);
  else {
    const D = z(u), P = Z(u);
    if (D || P) {
      const G = () => {
        if (e.f) {
          const M = D ? E(u) ? d[u] : a[u] : u.value;
          if (i)
            R(M) && Hs(M, r);
          else if (R(M))
            M.includes(r) || M.push(r);
          else if (D)
            a[u] = [r], E(u) && (d[u] = a[u]);
          else {
            const U = [r];
            u.value = U, e.k && (a[e.k] = U);
          }
        } else D ? (a[u] = o, E(u) && (d[u] = o)) : P && (u.value = o, e.k && (a[e.k] = o));
      };
      if (o) {
        const M = () => {
          G(), Jt.delete(e);
        };
        M.id = -1, Jt.set(e, M), fe(M, s);
      } else
        mn(e), G();
    }
  }
}
function mn(e) {
  const t = Jt.get(e);
  t && (t.flags |= 8, Jt.delete(e));
}
ze().requestIdleCallback;
ze().cancelIdleCallback;
const Ot = (e) => !!e.type.__asyncLoader, pi = (e) => e.type.__isKeepAlive;
function kr(e, t) {
  _i(e, "a", t);
}
function Yr(e, t) {
  _i(e, "da", t);
}
function _i(e, t, s = ne) {
  const n = e.__wdc || (e.__wdc = () => {
    let i = s;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (ls(t, n, s), s) {
    let i = s.parent;
    for (; i && i.parent; )
      pi(i.parent.vnode) && Gr(n, t, s, i), i = i.parent;
  }
}
function Gr(e, t, s, n) {
  const i = ls(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  gi(() => {
    Hs(n[t], i);
  }, s);
}
function ls(e, t, s = ne, n = !1) {
  if (s) {
    const i = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...o) => {
      Re();
      const c = Dt(s), u = we(t, s, e, o);
      return c(), De(), u;
    });
    return n ? i.unshift(r) : i.push(r), r;
  }
}
const Me = (e) => (t, s = ne) => {
  (!At || e === "sp") && ls(e, (...n) => t(...n), s);
}, Jr = Me("bm"), zr = Me("m"), Xr = Me(
  "bu"
), Zr = Me("u"), Qr = Me(
  "bum"
), gi = Me("um"), eo = Me(
  "sp"
), to = Me("rtg"), so = Me("rtc");
function no(e, t = ne) {
  ls("ec", e, t);
}
const io = Symbol.for("v-ndc"), As = (e) => e ? Vi(e) ? on(e) : As(e.parent) : null, Et = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ie(/* @__PURE__ */ Object.create(null), {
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
    $options: (e) => __VUE_OPTIONS_API__ ? bi(e) : e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Zs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Mr.bind(e.proxy)),
    $watch: (e) => __VUE_OPTIONS_API__ ? Po.bind(e) : de
  })
), gs = (e, t) => e !== W && !e.__isScriptSetup && H(e, t), ro = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: i, props: r, accessCache: o, type: c, appContext: u } = e;
    let p;
    if (t[0] !== "$") {
      const E = o[t];
      if (E !== void 0)
        switch (E) {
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
        if (gs(n, t))
          return o[t] = 1, n[t];
        if (i !== W && H(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (p = e.propsOptions[0]) && H(p, t)
        )
          return o[t] = 3, r[t];
        if (s !== W && H(s, t))
          return o[t] = 4, s[t];
        (!__VUE_OPTIONS_API__ || Is) && (o[t] = 0);
      }
    }
    const a = Et[t];
    let d, y;
    if (a)
      return t === "$attrs" && X(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (d = c.__cssModules) && (d = d[t])
    )
      return d;
    if (s !== W && H(s, t))
      return o[t] = 4, s[t];
    if (
      // global properties
      y = u.config.globalProperties, H(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: i, ctx: r } = e;
    return gs(i, t) ? (i[t] = s, !0) : n !== W && H(n, t) ? (n[t] = s, !0) : H(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: i, propsOptions: r, type: o }
  }, c) {
    let u, p;
    return !!(s[c] || e !== W && c[0] !== "$" && H(e, c) || gs(t, c) || (u = r[0]) && H(u, c) || H(n, c) || H(Et, c) || H(i.config.globalProperties, c) || (p = o.__cssModules) && p[c]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : H(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function bn(e) {
  return R(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Is = !0;
function oo(e) {
  const t = bi(e), s = e.proxy, n = e.ctx;
  Is = !1, t.beforeCreate && vn(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: o,
    watch: c,
    provide: u,
    inject: p,
    // lifecycle
    created: a,
    beforeMount: d,
    mounted: y,
    beforeUpdate: E,
    updated: D,
    activated: P,
    deactivated: G,
    beforeDestroy: M,
    beforeUnmount: U,
    destroyed: q,
    unmounted: A,
    render: J,
    renderTracked: Fe,
    renderTriggered: _e,
    errorCaptured: Ve,
    serverPrefetch: Mt,
    // public API
    expose: Be,
    inheritAttrs: ct,
    // assets
    components: Ft,
    directives: Vt,
    filters: fs
  } = t;
  if (p && lo(p, n, null), o)
    for (const k in o) {
      const $ = o[k];
      F($) && (n[k] = $.bind(s));
    }
  if (i) {
    const k = i.call(s, s);
    Y(k) && (e.data = Js(k));
  }
  if (Is = !0, r)
    for (const k in r) {
      const $ = r[k], We = F($) ? $.bind(s, s) : F($.get) ? $.get.bind(s, s) : de, Lt = !F($) && F($.set) ? $.set.bind(s) : de, qe = Xo({
        get: We,
        set: Lt
      });
      Object.defineProperty(n, k, {
        enumerable: !0,
        configurable: !0,
        get: () => qe.value,
        set: (ge) => qe.value = ge
      });
    }
  if (c)
    for (const k in c)
      mi(c[k], n, s, k);
  if (u) {
    const k = F(u) ? u.call(s) : u;
    Reflect.ownKeys(k).forEach(($) => {
      po($, k[$]);
    });
  }
  a && vn(a, e, "c");
  function Q(k, $) {
    R($) ? $.forEach((We) => k(We.bind(s))) : $ && k($.bind(s));
  }
  if (Q(Jr, d), Q(zr, y), Q(Xr, E), Q(Zr, D), Q(kr, P), Q(Yr, G), Q(no, Ve), Q(so, Fe), Q(to, _e), Q(Qr, U), Q(gi, A), Q(eo, Mt), R(Be))
    if (Be.length) {
      const k = e.exposed || (e.exposed = {});
      Be.forEach(($) => {
        Object.defineProperty(k, $, {
          get: () => s[$],
          set: (We) => s[$] = We,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  J && e.render === de && (e.render = J), ct != null && (e.inheritAttrs = ct), Ft && (e.components = Ft), Vt && (e.directives = Vt), Mt && hi(e);
}
function lo(e, t, s = de) {
  R(e) && (e = Rs(e));
  for (const n in e) {
    const i = e[n];
    let r;
    Y(i) ? "default" in i ? r = $t(
      i.from || n,
      i.default,
      !0
    ) : r = $t(i.from || n) : r = $t(i), Z(r) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[n] = r;
  }
}
function vn(e, t, s) {
  we(
    R(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function mi(e, t, s, n) {
  let i = n.includes(".") ? Ri(s, n) : () => s[n];
  if (z(e)) {
    const r = t[e];
    F(r) && bs(i, r);
  } else if (F(e))
    bs(i, e.bind(s));
  else if (Y(e))
    if (R(e))
      e.forEach((r) => mi(r, t, s, n));
    else {
      const r = F(e.handler) ? e.handler.bind(s) : t[e.handler];
      F(r) && bs(i, r, e);
    }
}
function bi(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, c = r.get(t);
  let u;
  return c ? u = c : !i.length && !s && !n ? u = t : (u = {}, i.length && i.forEach(
    (p) => zt(u, p, o, !0)
  ), zt(u, t, o)), Y(t) && r.set(t, u), u;
}
function zt(e, t, s, n = !1) {
  const { mixins: i, extends: r } = t;
  r && zt(e, r, s, !0), i && i.forEach(
    (o) => zt(e, o, s, !0)
  );
  for (const o in t)
    if (!(n && o === "expose")) {
      const c = co[o] || s && s[o];
      e[o] = c ? c(e[o], t[o]) : t[o];
    }
  return e;
}
const co = {
  data: yn,
  props: xn,
  emits: xn,
  // objects
  methods: _t,
  computed: _t,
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
  components: _t,
  directives: _t,
  // watch
  watch: uo,
  // provide / inject
  provide: yn,
  inject: fo
};
function yn(e, t) {
  return t ? e ? function() {
    return ie(
      F(e) ? e.call(this, this) : e,
      F(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function fo(e, t) {
  return _t(Rs(e), Rs(t));
}
function Rs(e) {
  if (R(e)) {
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
function _t(e, t) {
  return e ? ie(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function xn(e, t) {
  return e ? R(e) && R(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ie(
    /* @__PURE__ */ Object.create(null),
    bn(e),
    bn(t ?? {})
  ) : t;
}
function uo(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = ie(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = ee(e[n], t[n]);
  return s;
}
function vi() {
  return {
    app: null,
    config: {
      isNativeTag: $n,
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
let ao = 0;
function ho(e, t) {
  return function(n, i = null) {
    F(n) || (n = ie({}, n)), i != null && !Y(i) && (i = null);
    const r = vi(), o = /* @__PURE__ */ new WeakSet(), c = [];
    let u = !1;
    const p = r.app = {
      _uid: ao++,
      _component: n,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Pn,
      get config() {
        return r.config;
      },
      set config(a) {
      },
      use(a, ...d) {
        return o.has(a) || (a && F(a.install) ? (o.add(a), a.install(p, ...d)) : F(a) && (o.add(a), a(p, ...d))), p;
      },
      mixin(a) {
        return __VUE_OPTIONS_API__ && (r.mixins.includes(a) || r.mixins.push(a)), p;
      },
      component(a, d) {
        return d ? (r.components[a] = d, p) : r.components[a];
      },
      directive(a, d) {
        return d ? (r.directives[a] = d, p) : r.directives[a];
      },
      mount(a, d, y) {
        if (!u) {
          const E = p._ceVNode || ae(n, i);
          return E.appContext = r, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(E, a, y), u = !0, p._container = a, a.__vue_app__ = p, __VUE_PROD_DEVTOOLS__ && (p._instance = E.component, Lr(p, Pn)), on(E.component);
        }
      },
      onUnmount(a) {
        c.push(a);
      },
      unmount() {
        u && (we(
          c,
          p._instance,
          16
        ), e(null, p._container), __VUE_PROD_DEVTOOLS__ && (p._instance = null, Ur(p)), delete p._container.__vue_app__);
      },
      provide(a, d) {
        return r.provides[a] = d, p;
      },
      runWithContext(a) {
        const d = rt;
        rt = p;
        try {
          return a();
        } finally {
          rt = d;
        }
      }
    };
    return p;
  };
}
let rt = null;
function po(e, t) {
  if (ne) {
    let s = ne.provides;
    const n = ne.parent && ne.parent.provides;
    n === s && (s = ne.provides = Object.create(n)), s[e] = t;
  }
}
function $t(e, t, s = !1) {
  const n = qo();
  if (n || rt) {
    let i = rt ? rt._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return s && F(t) ? t.call(n && n.proxy) : t;
  }
}
const yi = {}, xi = () => Object.create(yi), Si = (e) => Object.getPrototypeOf(e) === yi;
function _o(e, t, s, n = !1) {
  const i = {}, r = xi();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Oi(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  s ? e.props = n ? i : Sr(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function go(e, t, s, n) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, c = N(i), [u] = e.propsOptions;
  let p = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const a = e.vnode.dynamicProps;
      for (let d = 0; d < a.length; d++) {
        let y = a[d];
        if (cs(e.emitsOptions, y))
          continue;
        const E = t[y];
        if (u)
          if (H(r, y))
            E !== r[y] && (r[y] = E, p = !0);
          else {
            const D = Ke(y);
            i[D] = Ds(
              u,
              c,
              D,
              E,
              e,
              !1
            );
          }
        else
          E !== r[y] && (r[y] = E, p = !0);
      }
    }
  } else {
    Oi(e, t, i, r) && (p = !0);
    let a;
    for (const d in c)
      (!t || // for camelCase
      !H(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = et(d)) === d || !H(t, a))) && (u ? s && // for camelCase
      (s[d] !== void 0 || // for kebab-case
      s[a] !== void 0) && (i[d] = Ds(
        u,
        c,
        d,
        void 0,
        e,
        !0
      )) : delete i[d]);
    if (r !== c)
      for (const d in r)
        (!t || !H(t, d)) && (delete r[d], p = !0);
  }
  p && Ie(e.attrs, "set", "");
}
function Oi(e, t, s, n) {
  const [i, r] = e.propsOptions;
  let o = !1, c;
  if (t)
    for (let u in t) {
      if (bt(u))
        continue;
      const p = t[u];
      let a;
      i && H(i, a = Ke(u)) ? !r || !r.includes(a) ? s[a] = p : (c || (c = {}))[a] = p : cs(e.emitsOptions, u) || (!(u in n) || p !== n[u]) && (n[u] = p, o = !0);
    }
  if (r) {
    const u = N(s), p = c || W;
    for (let a = 0; a < r.length; a++) {
      const d = r[a];
      s[d] = Ds(
        i,
        u,
        d,
        p[d],
        e,
        !H(p, d)
      );
    }
  }
  return o;
}
function Ds(e, t, s, n, i, r) {
  const o = e[s];
  if (o != null) {
    const c = H(o, "default");
    if (c && n === void 0) {
      const u = o.default;
      if (o.type !== Function && !o.skipFactory && F(u)) {
        const { propsDefaults: p } = i;
        if (s in p)
          n = p[s];
        else {
          const a = Dt(i);
          n = p[s] = u.call(
            null,
            t
          ), a();
        }
      } else
        n = u;
      i.ce && i.ce._setProp(s, n);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !c ? n = !1 : o[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === et(s)) && (n = !0));
  }
  return n;
}
const mo = /* @__PURE__ */ new WeakMap();
function Ei(e, t, s = !1) {
  const n = __VUE_OPTIONS_API__ && s ? mo : t.propsCache, i = n.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, c = [];
  let u = !1;
  if (__VUE_OPTIONS_API__ && !F(e)) {
    const a = (d) => {
      u = !0;
      const [y, E] = Ei(d, t, !0);
      ie(o, y), E && c.push(...E);
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!r && !u)
    return Y(e) && n.set(e, gt), gt;
  if (R(r))
    for (let a = 0; a < r.length; a++) {
      const d = Ke(r[a]);
      Sn(d) && (o[d] = W);
    }
  else if (r)
    for (const a in r) {
      const d = Ke(a);
      if (Sn(d)) {
        const y = r[a], E = o[d] = R(y) || F(y) ? { type: y } : ie({}, y), D = E.type;
        let P = !1, G = !0;
        if (R(D))
          for (let M = 0; M < D.length; ++M) {
            const U = D[M], q = F(U) && U.name;
            if (q === "Boolean") {
              P = !0;
              break;
            } else q === "String" && (G = !1);
          }
        else
          P = F(D) && D.name === "Boolean";
        E[
          0
          /* shouldCast */
        ] = P, E[
          1
          /* shouldCastTrue */
        ] = G, (P || H(E, "default")) && c.push(d);
      }
    }
  const p = [o, c];
  return Y(e) && n.set(e, p), p;
}
function Sn(e) {
  return e[0] !== "$" && !bt(e);
}
const tn = (e) => e === "_" || e === "_ctx" || e === "$stable", sn = (e) => R(e) ? e.map(Oe) : [Oe(e)], bo = (e, t, s) => {
  if (t._n)
    return t;
  const n = Kr((...i) => sn(t(...i)), s);
  return n._c = !1, n;
}, Ti = (e, t, s) => {
  const n = e._ctx;
  for (const i in e) {
    if (tn(i)) continue;
    const r = e[i];
    if (F(r))
      t[i] = bo(i, r, n);
    else if (r != null) {
      const o = sn(r);
      t[i] = () => o;
    }
  }
}, wi = (e, t) => {
  const s = sn(t);
  e.slots.default = () => s;
}, Ci = (e, t, s) => {
  for (const n in t)
    (s || !tn(n)) && (e[n] = t[n]);
}, vo = (e, t, s) => {
  const n = e.slots = xi();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Ci(n, t, s), s && qt(n, "_", i, !0)) : Ti(t, n);
  } else t && wi(e, t);
}, yo = (e, t, s) => {
  const { vnode: n, slots: i } = e;
  let r = !0, o = W;
  if (n.shapeFlag & 32) {
    const c = t._;
    c ? s && c === 1 ? r = !1 : Ci(i, t, s) : (r = !t.$stable, Ti(t, i)), o = t;
  } else t && (wi(e, t), o = { default: 1 });
  if (r)
    for (const c in i)
      !tn(c) && o[c] == null && delete i[c];
};
function xo() {
  typeof __VUE_OPTIONS_API__ != "boolean" && (ze().__VUE_OPTIONS_API__ = !0), typeof __VUE_PROD_DEVTOOLS__ != "boolean" && (ze().__VUE_PROD_DEVTOOLS__ = !1), typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ != "boolean" && (ze().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = !1);
}
const fe = Lo;
function So(e) {
  return Oo(e);
}
function Oo(e, t) {
  xo();
  const s = ze();
  s.__VUE__ = !0, __VUE_PROD_DEVTOOLS__ && ui(s.__VUE_DEVTOOLS_GLOBAL_HOOK__, s);
  const {
    insert: n,
    remove: i,
    patchProp: r,
    createElement: o,
    createText: c,
    createComment: u,
    setText: p,
    setElementText: a,
    parentNode: d,
    nextSibling: y,
    setScopeId: E = de,
    insertStaticContent: D
  } = e, P = (l, f, h, m = null, _ = null, g = null, S = void 0, x = null, v = !!f.dynamicChildren) => {
    if (l === f)
      return;
    l && !ht(l, f) && (m = Ut(l), ge(l, _, g, !0), l = null), f.patchFlag === -2 && (v = !1, f.dynamicChildren = null);
    const { type: b, ref: w, shapeFlag: O } = f;
    switch (b) {
      case Rt:
        G(l, f, h, m);
        break;
      case Qe:
        M(l, f, h, m);
        break;
      case Kt:
        l == null && U(f, h, m, S);
        break;
      case Se:
        Ft(
          l,
          f,
          h,
          m,
          _,
          g,
          S,
          x,
          v
        );
        break;
      default:
        O & 1 ? J(
          l,
          f,
          h,
          m,
          _,
          g,
          S,
          x,
          v
        ) : O & 6 ? Vt(
          l,
          f,
          h,
          m,
          _,
          g,
          S,
          x,
          v
        ) : (O & 64 || O & 128) && b.process(
          l,
          f,
          h,
          m,
          _,
          g,
          S,
          x,
          v,
          ut
        );
    }
    w != null && _ ? St(w, l && l.ref, g, f || l, !f) : w == null && l && l.ref != null && St(l.ref, null, g, l, !0);
  }, G = (l, f, h, m) => {
    if (l == null)
      n(
        f.el = c(f.children),
        h,
        m
      );
    else {
      const _ = f.el = l.el;
      f.children !== l.children && p(_, f.children);
    }
  }, M = (l, f, h, m) => {
    l == null ? n(
      f.el = u(f.children || ""),
      h,
      m
    ) : f.el = l.el;
  }, U = (l, f, h, m) => {
    [l.el, l.anchor] = D(
      l.children,
      f,
      h,
      m,
      l.el,
      l.anchor
    );
  }, q = ({ el: l, anchor: f }, h, m) => {
    let _;
    for (; l && l !== f; )
      _ = y(l), n(l, h, m), l = _;
    n(f, h, m);
  }, A = ({ el: l, anchor: f }) => {
    let h;
    for (; l && l !== f; )
      h = y(l), i(l), l = h;
    i(f);
  }, J = (l, f, h, m, _, g, S, x, v) => {
    f.type === "svg" ? S = "svg" : f.type === "math" && (S = "mathml"), l == null ? Fe(
      f,
      h,
      m,
      _,
      g,
      S,
      x,
      v
    ) : Mt(
      l,
      f,
      _,
      g,
      S,
      x,
      v
    );
  }, Fe = (l, f, h, m, _, g, S, x) => {
    let v, b;
    const { props: w, shapeFlag: O, transition: T, dirs: I } = l;
    if (v = l.el = o(
      l.type,
      g,
      w && w.is,
      w
    ), O & 8 ? a(v, l.children) : O & 16 && Ve(
      l.children,
      v,
      null,
      m,
      _,
      ms(l, g),
      S,
      x
    ), I && ke(l, null, m, "created"), _e(v, l, l.scopeId, S, m), w) {
      for (const K in w)
        K !== "value" && !bt(K) && r(v, K, null, w[K], g, m);
      "value" in w && r(v, "value", null, w.value, g), (b = w.onVnodeBeforeMount) && ye(b, m, l);
    }
    __VUE_PROD_DEVTOOLS__ && (qt(v, "__vnode", l, !0), qt(v, "__vueParentComponent", m, !0)), I && ke(l, null, m, "beforeMount");
    const V = Eo(_, T);
    V && T.beforeEnter(v), n(v, f, h), ((b = w && w.onVnodeMounted) || V || I) && fe(() => {
      b && ye(b, m, l), V && T.enter(v), I && ke(l, null, m, "mounted");
    }, _);
  }, _e = (l, f, h, m, _) => {
    if (h && E(l, h), m)
      for (let g = 0; g < m.length; g++)
        E(l, m[g]);
    if (_) {
      let g = _.subTree;
      if (f === g || Mi(g.type) && (g.ssContent === f || g.ssFallback === f)) {
        const S = _.vnode;
        _e(
          l,
          S,
          S.scopeId,
          S.slotScopeIds,
          _.parent
        );
      }
    }
  }, Ve = (l, f, h, m, _, g, S, x, v = 0) => {
    for (let b = v; b < l.length; b++) {
      const w = l[b] = x ? Ue(l[b]) : Oe(l[b]);
      P(
        null,
        w,
        f,
        h,
        m,
        _,
        g,
        S,
        x
      );
    }
  }, Mt = (l, f, h, m, _, g, S) => {
    const x = f.el = l.el;
    __VUE_PROD_DEVTOOLS__ && (x.__vnode = f);
    let { patchFlag: v, dynamicChildren: b, dirs: w } = f;
    v |= l.patchFlag & 16;
    const O = l.props || W, T = f.props || W;
    let I;
    if (h && Ye(h, !1), (I = T.onVnodeBeforeUpdate) && ye(I, h, f, l), w && ke(f, l, h, "beforeUpdate"), h && Ye(h, !0), (O.innerHTML && T.innerHTML == null || O.textContent && T.textContent == null) && a(x, ""), b ? Be(
      l.dynamicChildren,
      b,
      x,
      h,
      m,
      ms(f, _),
      g
    ) : S || $(
      l,
      f,
      x,
      null,
      h,
      m,
      ms(f, _),
      g,
      !1
    ), v > 0) {
      if (v & 16)
        ct(x, O, T, h, _);
      else if (v & 2 && O.class !== T.class && r(x, "class", null, T.class, _), v & 4 && r(x, "style", O.style, T.style, _), v & 8) {
        const V = f.dynamicProps;
        for (let K = 0; K < V.length; K++) {
          const j = V[K], re = O[j], oe = T[j];
          (oe !== re || j === "value") && r(x, j, re, oe, _, h);
        }
      }
      v & 1 && l.children !== f.children && a(x, f.children);
    } else !S && b == null && ct(x, O, T, h, _);
    ((I = T.onVnodeUpdated) || w) && fe(() => {
      I && ye(I, h, f, l), w && ke(f, l, h, "updated");
    }, m);
  }, Be = (l, f, h, m, _, g, S) => {
    for (let x = 0; x < f.length; x++) {
      const v = l[x], b = f[x], w = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        v.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (v.type === Se || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ht(v, b) || // - In the case of a component, it could contain anything.
        v.shapeFlag & 198) ? d(v.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          h
        )
      );
      P(
        v,
        b,
        w,
        null,
        m,
        _,
        g,
        S,
        !0
      );
    }
  }, ct = (l, f, h, m, _) => {
    if (f !== h) {
      if (f !== W)
        for (const g in f)
          !bt(g) && !(g in h) && r(
            l,
            g,
            f[g],
            null,
            _,
            m
          );
      for (const g in h) {
        if (bt(g)) continue;
        const S = h[g], x = f[g];
        S !== x && g !== "value" && r(l, g, x, S, _, m);
      }
      "value" in h && r(l, "value", f.value, h.value, _);
    }
  }, Ft = (l, f, h, m, _, g, S, x, v) => {
    const b = f.el = l ? l.el : c(""), w = f.anchor = l ? l.anchor : c("");
    let { patchFlag: O, dynamicChildren: T, slotScopeIds: I } = f;
    I && (x = x ? x.concat(I) : I), l == null ? (n(b, h, m), n(w, h, m), Ve(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      f.children || [],
      h,
      w,
      _,
      g,
      S,
      x,
      v
    )) : O > 0 && O & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    l.dynamicChildren ? (Be(
      l.dynamicChildren,
      T,
      h,
      _,
      g,
      S,
      x
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (f.key != null || _ && f === _.subTree) && Pi(
      l,
      f,
      !0
      /* shallow */
    )) : $(
      l,
      f,
      h,
      w,
      _,
      g,
      S,
      x,
      v
    );
  }, Vt = (l, f, h, m, _, g, S, x, v) => {
    f.slotScopeIds = x, l == null ? f.shapeFlag & 512 ? _.ctx.activate(
      f,
      h,
      m,
      S,
      v
    ) : fs(
      f,
      h,
      m,
      _,
      g,
      S,
      v
    ) : ln(l, f, v);
  }, fs = (l, f, h, m, _, g, S) => {
    const x = l.component = Wo(
      l,
      m,
      _
    );
    if (pi(l) && (x.ctx.renderer = ut), ko(x, !1, S), x.asyncDep) {
      if (_ && _.registerDep(x, Q, S), !l.el) {
        const v = x.subTree = ae(Qe);
        M(null, v, f, h), l.placeholder = v.el;
      }
    } else
      Q(
        x,
        l,
        f,
        h,
        _,
        g,
        S
      );
  }, ln = (l, f, h) => {
    const m = f.component = l.component;
    if (Fo(l, f, h))
      if (m.asyncDep && !m.asyncResolved) {
        k(m, f, h);
        return;
      } else
        m.next = f, m.update();
    else
      f.el = l.el, m.vnode = f;
  }, Q = (l, f, h, m, _, g, S) => {
    const x = () => {
      if (l.isMounted) {
        let { next: O, bu: T, u: I, parent: V, vnode: K } = l;
        {
          const be = Ai(l);
          if (be) {
            O && (O.el = K.el, k(l, O, S)), be.asyncDep.then(() => {
              l.isUnmounted || x();
            });
            return;
          }
        }
        let j = O, re;
        Ye(l, !1), O ? (O.el = K.el, k(l, O, S)) : O = K, T && ds(T), (re = O.props && O.props.onVnodeBeforeUpdate) && ye(re, V, O, K), Ye(l, !0);
        const oe = En(l), me = l.subTree;
        l.subTree = oe, P(
          me,
          oe,
          // parent may have changed if it's in a teleport
          d(me.el),
          // anchor may have changed if it's in a fragment
          Ut(me),
          l,
          _,
          g
        ), O.el = oe.el, j === null && Vo(l, oe.el), I && fe(I, _), (re = O.props && O.props.onVnodeUpdated) && fe(
          () => ye(re, V, O, K),
          _
        ), __VUE_PROD_DEVTOOLS__ && ai(l);
      } else {
        let O;
        const { el: T, props: I } = f, { bm: V, m: K, parent: j, root: re, type: oe } = l, me = Ot(f);
        Ye(l, !1), V && ds(V), !me && (O = I && I.onVnodeBeforeMount) && ye(O, j, f), Ye(l, !0);
        {
          re.ce && // @ts-expect-error _def is private
          re.ce._def.shadowRoot !== !1 && re.ce._injectChildStyle(oe);
          const be = l.subTree = En(l);
          P(
            null,
            be,
            h,
            m,
            l,
            _,
            g
          ), f.el = be.el;
        }
        if (K && fe(K, _), !me && (O = I && I.onVnodeMounted)) {
          const be = f;
          fe(
            () => ye(O, j, be),
            _
          );
        }
        (f.shapeFlag & 256 || j && Ot(j.vnode) && j.vnode.shapeFlag & 256) && l.a && fe(l.a, _), l.isMounted = !0, __VUE_PROD_DEVTOOLS__ && Nr(l), f = h = m = null;
      }
    };
    l.scope.on();
    const v = l.effect = new qn(x);
    l.scope.off();
    const b = l.update = v.run.bind(v), w = l.job = v.runIfDirty.bind(v);
    w.i = l, w.id = l.uid, v.scheduler = () => Zs(w), Ye(l, !0), b();
  }, k = (l, f, h) => {
    f.component = l;
    const m = l.vnode.props;
    l.vnode = f, l.next = null, go(l, f.props, m, h), yo(l, f.children, h), Re(), gn(l), De();
  }, $ = (l, f, h, m, _, g, S, x, v = !1) => {
    const b = l && l.children, w = l ? l.shapeFlag : 0, O = f.children, { patchFlag: T, shapeFlag: I } = f;
    if (T > 0) {
      if (T & 128) {
        Lt(
          b,
          O,
          h,
          m,
          _,
          g,
          S,
          x,
          v
        );
        return;
      } else if (T & 256) {
        We(
          b,
          O,
          h,
          m,
          _,
          g,
          S,
          x,
          v
        );
        return;
      }
    }
    I & 8 ? (w & 16 && ft(b, _, g), O !== b && a(h, O)) : w & 16 ? I & 16 ? Lt(
      b,
      O,
      h,
      m,
      _,
      g,
      S,
      x,
      v
    ) : ft(b, _, g, !0) : (w & 8 && a(h, ""), I & 16 && Ve(
      O,
      h,
      m,
      _,
      g,
      S,
      x,
      v
    ));
  }, We = (l, f, h, m, _, g, S, x, v) => {
    l = l || gt, f = f || gt;
    const b = l.length, w = f.length, O = Math.min(b, w);
    let T;
    for (T = 0; T < O; T++) {
      const I = f[T] = v ? Ue(f[T]) : Oe(f[T]);
      P(
        l[T],
        I,
        h,
        null,
        _,
        g,
        S,
        x,
        v
      );
    }
    b > w ? ft(
      l,
      _,
      g,
      !0,
      !1,
      O
    ) : Ve(
      f,
      h,
      m,
      _,
      g,
      S,
      x,
      v,
      O
    );
  }, Lt = (l, f, h, m, _, g, S, x, v) => {
    let b = 0;
    const w = f.length;
    let O = l.length - 1, T = w - 1;
    for (; b <= O && b <= T; ) {
      const I = l[b], V = f[b] = v ? Ue(f[b]) : Oe(f[b]);
      if (ht(I, V))
        P(
          I,
          V,
          h,
          null,
          _,
          g,
          S,
          x,
          v
        );
      else
        break;
      b++;
    }
    for (; b <= O && b <= T; ) {
      const I = l[O], V = f[T] = v ? Ue(f[T]) : Oe(f[T]);
      if (ht(I, V))
        P(
          I,
          V,
          h,
          null,
          _,
          g,
          S,
          x,
          v
        );
      else
        break;
      O--, T--;
    }
    if (b > O) {
      if (b <= T) {
        const I = T + 1, V = I < w ? f[I].el : m;
        for (; b <= T; )
          P(
            null,
            f[b] = v ? Ue(f[b]) : Oe(f[b]),
            h,
            V,
            _,
            g,
            S,
            x,
            v
          ), b++;
      }
    } else if (b > T)
      for (; b <= O; )
        ge(l[b], _, g, !0), b++;
    else {
      const I = b, V = b, K = /* @__PURE__ */ new Map();
      for (b = V; b <= T; b++) {
        const ce = f[b] = v ? Ue(f[b]) : Oe(f[b]);
        ce.key != null && K.set(ce.key, b);
      }
      let j, re = 0;
      const oe = T - V + 1;
      let me = !1, be = 0;
      const at = new Array(oe);
      for (b = 0; b < oe; b++) at[b] = 0;
      for (b = I; b <= O; b++) {
        const ce = l[b];
        if (re >= oe) {
          ge(ce, _, g, !0);
          continue;
        }
        let ve;
        if (ce.key != null)
          ve = K.get(ce.key);
        else
          for (j = V; j <= T; j++)
            if (at[j - V] === 0 && ht(ce, f[j])) {
              ve = j;
              break;
            }
        ve === void 0 ? ge(ce, _, g, !0) : (at[ve - V] = b + 1, ve >= be ? be = ve : me = !0, P(
          ce,
          f[ve],
          h,
          null,
          _,
          g,
          S,
          x,
          v
        ), re++);
      }
      const un = me ? To(at) : gt;
      for (j = un.length - 1, b = oe - 1; b >= 0; b--) {
        const ce = V + b, ve = f[ce], an = f[ce + 1], dn = ce + 1 < w ? (
          // #13559, fallback to el placeholder for unresolved async component
          an.el || an.placeholder
        ) : m;
        at[b] === 0 ? P(
          null,
          ve,
          h,
          dn,
          _,
          g,
          S,
          x,
          v
        ) : me && (j < 0 || b !== un[j] ? qe(ve, h, dn, 2) : j--);
      }
    }
  }, qe = (l, f, h, m, _ = null) => {
    const { el: g, type: S, transition: x, children: v, shapeFlag: b } = l;
    if (b & 6) {
      qe(l.component.subTree, f, h, m);
      return;
    }
    if (b & 128) {
      l.suspense.move(f, h, m);
      return;
    }
    if (b & 64) {
      S.move(l, f, h, ut);
      return;
    }
    if (S === Se) {
      n(g, f, h);
      for (let O = 0; O < v.length; O++)
        qe(v[O], f, h, m);
      n(l.anchor, f, h);
      return;
    }
    if (S === Kt) {
      q(l, f, h);
      return;
    }
    if (m !== 2 && b & 1 && x)
      if (m === 0)
        x.beforeEnter(g), n(g, f, h), fe(() => x.enter(g), _);
      else {
        const { leave: O, delayLeave: T, afterLeave: I } = x, V = () => {
          l.ctx.isUnmounted ? i(g) : n(g, f, h);
        }, K = () => {
          g._isLeaving && g[qr](
            !0
            /* cancelled */
          ), O(g, () => {
            V(), I && I();
          });
        };
        T ? T(g, V, K) : K();
      }
    else
      n(g, f, h);
  }, ge = (l, f, h, m = !1, _ = !1) => {
    const {
      type: g,
      props: S,
      ref: x,
      children: v,
      dynamicChildren: b,
      shapeFlag: w,
      patchFlag: O,
      dirs: T,
      cacheIndex: I
    } = l;
    if (O === -2 && (_ = !1), x != null && (Re(), St(x, null, h, l, !0), De()), I != null && (f.renderCache[I] = void 0), w & 256) {
      f.ctx.deactivate(l);
      return;
    }
    const V = w & 1 && T, K = !Ot(l);
    let j;
    if (K && (j = S && S.onVnodeBeforeUnmount) && ye(j, f, l), w & 6)
      $i(l.component, h, m);
    else {
      if (w & 128) {
        l.suspense.unmount(h, m);
        return;
      }
      V && ke(l, null, f, "beforeUnmount"), w & 64 ? l.type.remove(
        l,
        f,
        h,
        ut,
        m
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (g !== Se || O > 0 && O & 64) ? ft(
        b,
        f,
        h,
        !1,
        !0
      ) : (g === Se && O & 384 || !_ && w & 16) && ft(v, f, h), m && cn(l);
    }
    (K && (j = S && S.onVnodeUnmounted) || V) && fe(() => {
      j && ye(j, f, l), V && ke(l, null, f, "unmounted");
    }, h);
  }, cn = (l) => {
    const { type: f, el: h, anchor: m, transition: _ } = l;
    if (f === Se) {
      ji(h, m);
      return;
    }
    if (f === Kt) {
      A(l);
      return;
    }
    const g = () => {
      i(h), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (l.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: S, delayLeave: x } = _, v = () => S(h, g);
      x ? x(l.el, g, v) : v();
    } else
      g();
  }, ji = (l, f) => {
    let h;
    for (; l !== f; )
      h = y(l), i(l), l = h;
    i(f);
  }, $i = (l, f, h) => {
    const { bum: m, scope: _, job: g, subTree: S, um: x, m: v, a: b } = l;
    On(v), On(b), m && ds(m), _.stop(), g && (g.flags |= 8, ge(S, l, f, h)), x && fe(x, f), fe(() => {
      l.isUnmounted = !0;
    }, f), __VUE_PROD_DEVTOOLS__ && jr(l);
  }, ft = (l, f, h, m = !1, _ = !1, g = 0) => {
    for (let S = g; S < l.length; S++)
      ge(l[S], f, h, m, _);
  }, Ut = (l) => {
    if (l.shapeFlag & 6)
      return Ut(l.component.subTree);
    if (l.shapeFlag & 128)
      return l.suspense.next();
    const f = y(l.anchor || l.el), h = f && f[Br];
    return h ? y(h) : f;
  };
  let us = !1;
  const fn = (l, f, h) => {
    l == null ? f._vnode && ge(f._vnode, null, null, !0) : P(
      f._vnode || null,
      l,
      f,
      null,
      null,
      null,
      h
    ), f._vnode = l, us || (us = !0, gn(), ci(), us = !1);
  }, ut = {
    p: P,
    um: ge,
    m: qe,
    r: cn,
    mt: fs,
    mc: Ve,
    pc: $,
    pbc: Be,
    n: Ut,
    o: e
  };
  return {
    render: fn,
    hydrate: void 0,
    createApp: ho(fn)
  };
}
function ms({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Ye({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Eo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Pi(e, t, s = !1) {
  const n = e.children, i = t.children;
  if (R(n) && R(i))
    for (let r = 0; r < n.length; r++) {
      const o = n[r];
      let c = i[r];
      c.shapeFlag & 1 && !c.dynamicChildren && ((c.patchFlag <= 0 || c.patchFlag === 32) && (c = i[r] = Ue(i[r]), c.el = o.el), !s && c.patchFlag !== -2 && Pi(o, c)), c.type === Rt && // avoid cached text nodes retaining detached dom nodes
      c.patchFlag !== -1 && (c.el = o.el), c.type === Qe && !c.el && (c.el = o.el);
    }
}
function To(e) {
  const t = e.slice(), s = [0];
  let n, i, r, o, c;
  const u = e.length;
  for (n = 0; n < u; n++) {
    const p = e[n];
    if (p !== 0) {
      if (i = s[s.length - 1], e[i] < p) {
        t[n] = i, s.push(n);
        continue;
      }
      for (r = 0, o = s.length - 1; r < o; )
        c = r + o >> 1, e[s[c]] < p ? r = c + 1 : o = c;
      p < e[s[r]] && (r > 0 && (t[n] = s[r - 1]), s[r] = n);
    }
  }
  for (r = s.length, o = s[r - 1]; r-- > 0; )
    s[r] = o, o = t[o];
  return s;
}
function Ai(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ai(t);
}
function On(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const wo = Symbol.for("v-scx"), Co = () => $t(wo);
function bs(e, t, s) {
  return Ii(e, t, s);
}
function Ii(e, t, s = W) {
  const { immediate: n, deep: i, flush: r, once: o } = s, c = ie({}, s), u = t && n || !t && r !== "post";
  let p;
  if (At) {
    if (r === "sync") {
      const E = Co();
      p = E.__watcherHandles || (E.__watcherHandles = []);
    } else if (!u) {
      const E = () => {
      };
      return E.stop = de, E.resume = de, E.pause = de, E;
    }
  }
  const a = ne;
  c.call = (E, D, P) => we(E, a, D, P);
  let d = !1;
  r === "post" ? c.scheduler = (E) => {
    fe(E, a && a.suspense);
  } : r !== "sync" && (d = !0, c.scheduler = (E, D) => {
    D ? E() : Zs(E);
  }), c.augmentJob = (E) => {
    t && (E.flags |= 4), d && (E.flags |= 2, a && (E.id = a.uid, E.i = a));
  };
  const y = Rr(e, t, c);
  return At && (p ? p.push(y) : u && y()), y;
}
function Po(e, t, s) {
  const n = this.proxy, i = z(e) ? e.includes(".") ? Ri(n, e) : () => n[e] : e.bind(n, n);
  let r;
  F(t) ? r = t : (r = t.handler, s = t);
  const o = Dt(this), c = Ii(i, r.bind(n), s);
  return o(), c;
}
function Ri(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let i = 0; i < s.length && n; i++)
      n = n[s[i]];
    return n;
  };
}
const Ao = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ke(t)}Modifiers`] || e[`${et(t)}Modifiers`];
function Io(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || W;
  let i = s;
  const r = t.startsWith("update:"), o = r && Ao(n, t.slice(7));
  o && (o.trim && (i = s.map((a) => z(a) ? a.trim() : a)), o.number && (i = s.map(Ji))), __VUE_PROD_DEVTOOLS__ && $r(e, t, i);
  let c, u = n[c = as(t)] || // also try camelCase event handler (#2249)
  n[c = as(Ke(t))];
  !u && r && (u = n[c = as(et(t))]), u && we(
    u,
    e,
    6,
    i
  );
  const p = n[c + "Once"];
  if (p) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[c])
      return;
    e.emitted[c] = !0, we(
      p,
      e,
      6,
      i
    );
  }
}
const Ro = /* @__PURE__ */ new WeakMap();
function Di(e, t, s = !1) {
  const n = __VUE_OPTIONS_API__ && s ? Ro : t.emitsCache, i = n.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, c = !1;
  if (__VUE_OPTIONS_API__ && !F(e)) {
    const u = (p) => {
      const a = Di(p, t, !0);
      a && (c = !0, ie(o, a));
    };
    !s && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !r && !c ? (Y(e) && n.set(e, null), null) : (R(r) ? r.forEach((u) => o[u] = null) : ie(o, r), Y(e) && n.set(e, o), o);
}
function cs(e, t) {
  return !e || !ss(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), H(e, t[0].toLowerCase() + t.slice(1)) || H(e, et(t)) || H(e, t));
}
function En(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: i,
    propsOptions: [r],
    slots: o,
    attrs: c,
    emit: u,
    render: p,
    renderCache: a,
    props: d,
    data: y,
    setupState: E,
    ctx: D,
    inheritAttrs: P
  } = e, G = Gt(e);
  let M, U;
  try {
    if (s.shapeFlag & 4) {
      const A = i || n, J = A;
      M = Oe(
        p.call(
          J,
          A,
          a,
          d,
          E,
          y,
          D
        )
      ), U = c;
    } else {
      const A = t;
      M = Oe(
        A.length > 1 ? A(
          d,
          { attrs: c, slots: o, emit: u }
        ) : A(
          d,
          null
        )
      ), U = t.props ? c : Do(c);
    }
  } catch (A) {
    rs(A, e, 1), M = ae(Qe);
  }
  let q = M;
  if (U && P !== !1) {
    const A = Object.keys(U), { shapeFlag: J } = q;
    A.length && J & 7 && (r && A.some(Ns) && (U = Mo(
      U,
      r
    )), q = ot(q, U, !1, !0));
  }
  return s.dirs && (q = ot(q, null, !1, !0), q.dirs = q.dirs ? q.dirs.concat(s.dirs) : s.dirs), s.transition && en(q, s.transition), M = q, Gt(G), M;
}
const Do = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || ss(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Mo = (e, t) => {
  const s = {};
  for (const n in e)
    (!Ns(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function Fo(e, t, s) {
  const { props: n, children: i, component: r } = e, { props: o, children: c, patchFlag: u } = t, p = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return n ? Tn(n, o, p) : !!o;
    if (u & 8) {
      const a = t.dynamicProps;
      for (let d = 0; d < a.length; d++) {
        const y = a[d];
        if (o[y] !== n[y] && !cs(p, y))
          return !0;
      }
    }
  } else
    return (i || c) && (!c || !c.$stable) ? !0 : n === o ? !1 : n ? o ? Tn(n, o, p) : !0 : !!o;
  return !1;
}
function Tn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (t[r] !== e[r] && !cs(s, r))
      return !0;
  }
  return !1;
}
function Vo({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const Mi = (e) => e.__isSuspense;
function Lo(e, t) {
  t && t.pendingBranch ? R(e) ? t.effects.push(...e) : t.effects.push(e) : Vr(e);
}
const Se = Symbol.for("v-fgt"), Rt = Symbol.for("v-txt"), Qe = Symbol.for("v-cmt"), Kt = Symbol.for("v-stc");
let je = null, nn = 1;
function Xt(e, t = !1) {
  nn += e, e < 0 && je && t && (je.hasOnce = !0);
}
function Zt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ht(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Fi = ({ key: e }) => e ?? null, Bt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? z(e) || Z(e) || F(e) ? { i: Te, r: e, k: t, f: !!s } : e : null);
function Uo(e, t = null, s = null, n = 0, i = null, r = e === Se ? 0 : 1, o = !1, c = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Fi(t),
    ref: t && Bt(t),
    scopeId: di,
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
    ctx: Te
  };
  return c ? (rn(u, s), r & 128 && e.normalize(u)) : s && (u.shapeFlag |= z(s) ? 8 : 16), nn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  je && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && je.push(u), u;
}
const ae = No;
function No(e, t = null, s = null, n = 0, i = null, r = !1) {
  if ((!e || e === io) && (e = Qe), Zt(e)) {
    const c = ot(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && rn(c, s), nn > 0 && !r && je && (c.shapeFlag & 6 ? je[je.indexOf(e)] = c : je.push(c)), c.patchFlag = -2, c;
  }
  if (zo(e) && (e = e.__vccOpts), t) {
    t = Ho(t);
    let { class: c, style: u } = t;
    c && !z(c) && (t.class = Ks(c)), Y(u) && (Xs(u) && !R(u) && (u = ie({}, u)), t.style = $s(u));
  }
  const o = z(e) ? 1 : Mi(e) ? 128 : Wr(e) ? 64 : Y(e) ? 4 : F(e) ? 2 : 0;
  return Uo(
    e,
    t,
    s,
    n,
    i,
    o,
    r,
    !0
  );
}
function Ho(e) {
  return e ? Xs(e) || Si(e) ? ie({}, e) : e : null;
}
function ot(e, t, s = !1, n = !1) {
  const { props: i, ref: r, patchFlag: o, children: c, transition: u } = e, p = t ? $o(i || {}, t) : i, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: p,
    key: p && Fi(p),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && r ? R(r) ? r.concat(Bt(t)) : [r, Bt(t)] : Bt(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: c,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Se ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && ot(e.ssContent),
    ssFallback: e.ssFallback && ot(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && n && en(
    a,
    u.clone(a)
  ), a;
}
function jo(e = " ", t = 0) {
  return ae(Rt, null, e, t);
}
function Oe(e) {
  return e == null || typeof e == "boolean" ? ae(Qe) : R(e) ? ae(
    Se,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Zt(e) ? Ue(e) : ae(Rt, null, String(e));
}
function Ue(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ot(e);
}
function rn(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (R(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), rn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      s = 32;
      const i = t._;
      !i && !Si(t) ? t._ctx = Te : i === 3 && Te && (Te.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else F(t) ? (t = { default: t, _ctx: Te }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [jo(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function $o(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = Ks([t.class, n.class]));
      else if (i === "style")
        t.style = $s([t.style, n.style]);
      else if (ss(i)) {
        const r = t[i], o = n[i];
        o && r !== o && !(R(r) && r.includes(o)) && (t[i] = r ? [].concat(r, o) : o);
      } else i !== "" && (t[i] = n[i]);
  }
  return t;
}
function ye(e, t, s, n = null) {
  we(e, t, 7, [
    s,
    n
  ]);
}
const Ko = vi();
let Bo = 0;
function Wo(e, t, s) {
  const n = e.type, i = (t ? t.appContext : e.appContext) || Ko, r = {
    uid: Bo++,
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
    scope: new sr(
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
    propsOptions: Ei(n, i),
    emitsOptions: Di(n, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: W,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: W,
    data: W,
    props: W,
    attrs: W,
    slots: W,
    refs: W,
    setupState: W,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Io.bind(null, r), e.ce && e.ce(r), r;
}
let ne = null;
const qo = () => ne || Te;
let Qt, Ms;
{
  const e = ze(), t = (s, n) => {
    let i;
    return (i = e[s]) || (i = e[s] = []), i.push(n), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Qt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => ne = s
  ), Ms = t(
    "__VUE_SSR_SETTERS__",
    (s) => At = s
  );
}
const Dt = (e) => {
  const t = ne;
  return Qt(e), e.scope.on(), () => {
    e.scope.off(), Qt(t);
  };
}, wn = () => {
  ne && ne.scope.off(), Qt(null);
};
function Vi(e) {
  return e.vnode.shapeFlag & 4;
}
let At = !1;
function ko(e, t = !1, s = !1) {
  t && Ms(t);
  const { props: n, children: i } = e.vnode, r = Vi(e);
  _o(e, n, r, t), vo(e, i, s || t);
  const o = r ? Yo(e, t) : void 0;
  return t && Ms(!1), o;
}
function Yo(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ro);
  const { setup: n } = s;
  if (n) {
    Re();
    const i = e.setupContext = n.length > 1 ? Jo(e) : null, r = Dt(e), o = It(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), c = Kn(o);
    if (De(), r(), (c || e.sp) && !Ot(e) && hi(e), c) {
      if (o.then(wn, wn), t)
        return o.then((u) => {
          Cn(e, u);
        }).catch((u) => {
          rs(u, e, 0);
        });
      e.asyncDep = o;
    } else
      Cn(e, o);
  } else
    Li(e);
}
function Cn(e, t, s) {
  F(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Y(t) && (__VUE_PROD_DEVTOOLS__ && (e.devtoolsRawSetupState = t), e.setupState = ri(t)), Li(e);
}
function Li(e, t, s) {
  const n = e.type;
  if (e.render || (e.render = n.render || de), __VUE_OPTIONS_API__) {
    const i = Dt(e);
    Re();
    try {
      oo(e);
    } finally {
      De(), i();
    }
  }
}
const Go = {
  get(e, t) {
    return X(e, "get", ""), e[t];
  }
};
function Jo(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, Go),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function on(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ri(Or(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Et)
        return Et[s](e);
    },
    has(t, s) {
      return s in t || s in Et;
    }
  })) : e.proxy;
}
function zo(e) {
  return F(e) && "__vccOpts" in e;
}
const Xo = (e, t) => Ar(e, t, At);
function C(e, t, s) {
  try {
    Xt(-1);
    const n = arguments.length;
    return n === 2 ? Y(t) && !R(t) ? Zt(t) ? ae(e, null, [t]) : ae(e, t) : ae(e, null, t) : (n > 3 ? s = Array.prototype.slice.call(arguments, 2) : n === 3 && Zt(s) && (s = [s]), ae(e, t, s));
  } finally {
    Xt(1);
  }
}
const Pn = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Fs;
const An = typeof window < "u" && window.trustedTypes;
if (An)
  try {
    Fs = /* @__PURE__ */ An.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ui = Fs ? (e) => Fs.createHTML(e) : (e) => e, Zo = "http://www.w3.org/2000/svg", Qo = "http://www.w3.org/1998/Math/MathML", Ae = typeof document < "u" ? document : null, In = Ae && /* @__PURE__ */ Ae.createElement("template"), el = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const i = t === "svg" ? Ae.createElementNS(Zo, e) : t === "mathml" ? Ae.createElementNS(Qo, e) : s ? Ae.createElement(e, { is: s }) : Ae.createElement(e);
    return e === "select" && n && n.multiple != null && i.setAttribute("multiple", n.multiple), i;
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
  insertStaticContent(e, t, s, n, i, r) {
    const o = s ? s.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), s), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      In.innerHTML = Ui(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const c = In.content;
      if (n === "svg" || n === "mathml") {
        const u = c.firstChild;
        for (; u.firstChild; )
          c.appendChild(u.firstChild);
        c.removeChild(u);
      }
      t.insertBefore(c, s);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, tl = Symbol("_vtc");
function sl(e, t, s) {
  const n = e[tl];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Rn = Symbol("_vod"), nl = Symbol("_vsh"), il = Symbol(""), rl = /(?:^|;)\s*display\s*:/;
function ol(e, t, s) {
  const n = e.style, i = z(s);
  let r = !1;
  if (s && !i) {
    if (t)
      if (z(t))
        for (const o of t.split(";")) {
          const c = o.slice(0, o.indexOf(":")).trim();
          s[c] == null && Wt(n, c, "");
        }
      else
        for (const o in t)
          s[o] == null && Wt(n, o, "");
    for (const o in s)
      o === "display" && (r = !0), Wt(n, o, s[o]);
  } else if (i) {
    if (t !== s) {
      const o = n[il];
      o && (s += ";" + o), n.cssText = s, r = rl.test(s);
    }
  } else t && e.removeAttribute("style");
  Rn in e && (e[Rn] = r ? n.display : "", e[nl] && (n.display = "none"));
}
const Dn = /\s*!important$/;
function Wt(e, t, s) {
  if (R(s))
    s.forEach((n) => Wt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = ll(e, t);
    Dn.test(s) ? e.setProperty(
      et(n),
      s.replace(Dn, ""),
      "important"
    ) : e[n] = s;
  }
}
const Mn = ["Webkit", "Moz", "ms"], vs = {};
function ll(e, t) {
  const s = vs[t];
  if (s)
    return s;
  let n = Ke(t);
  if (n !== "filter" && n in e)
    return vs[t] = n;
  n = Bn(n);
  for (let i = 0; i < Mn.length; i++) {
    const r = Mn[i] + n;
    if (r in e)
      return vs[t] = r;
  }
  return t;
}
const Fn = "http://www.w3.org/1999/xlink";
function Vn(e, t, s, n, i, r = tr(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Fn, t.slice(6, t.length)) : e.setAttributeNS(Fn, t, s) : s == null || r && !Wn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : lt(s) ? String(s) : s
  );
}
function Ln(e, t, s, n, i) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Ui(s) : s);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const c = r === "OPTION" ? e.getAttribute("value") || "" : e.value, u = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (c !== u || !("_value" in e)) && (e.value = u), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let o = !1;
  if (s === "" || s == null) {
    const c = typeof e[t];
    c === "boolean" ? s = Wn(s) : s == null && c === "string" ? (s = "", o = !0) : c === "number" && (s = 0, o = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function cl(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function fl(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Un = Symbol("_vei");
function ul(e, t, s, n, i = null) {
  const r = e[Un] || (e[Un] = {}), o = r[t];
  if (n && o)
    o.value = n;
  else {
    const [c, u] = al(t);
    if (n) {
      const p = r[t] = pl(
        n,
        i
      );
      cl(e, c, p, u);
    } else o && (fl(e, c, o, u), r[t] = void 0);
  }
}
const Nn = /(?:Once|Passive|Capture)$/;
function al(e) {
  let t;
  if (Nn.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Nn); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : et(e.slice(2)), t];
}
let ys = 0;
const dl = /* @__PURE__ */ Promise.resolve(), hl = () => ys || (dl.then(() => ys = 0), ys = Date.now());
function pl(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    we(
      _l(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = hl(), s;
}
function _l(e, t) {
  if (R(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (i) => !i._stopped && n && n(i)
    );
  } else
    return t;
}
const Hn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, gl = (e, t, s, n, i, r) => {
  const o = i === "svg";
  t === "class" ? sl(e, n, o) : t === "style" ? ol(e, s, n) : ss(t) ? Ns(t) || ul(e, t, s, n, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ml(e, t, n, o)) ? (Ln(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Vn(e, t, n, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !z(n)) ? Ln(e, Ke(t), n, r, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Vn(e, t, n, o));
};
function ml(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Hn(t) && F(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Hn(t) && z(s) ? !1 : t in e;
}
const bl = /* @__PURE__ */ ie({ patchProp: gl }, el);
let jn;
function vl() {
  return jn || (jn = So(bl));
}
const yl = ((...e) => {
  const t = vl().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const i = Sl(n);
    if (!i) return;
    const r = t._component;
    !F(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = s(i, !1, xl(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function xl(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Sl(e) {
  return z(e) ? document.querySelector(e) : e;
}
function Ol(e) {
  const t = ue([]), s = ue([]), n = ue(""), i = ue(), r = ue(""), o = ue(!1);
  async function c() {
    const a = await fetch("/api/v1/catalog/variants");
    if (!a.ok) throw Error();
    const d = await a.json();
    t.value = d.rows, s.value = d.units;
  }
  c().catch(() => r.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(a) {
    a.preventDefault();
    const d = i.value;
    if (!d || o.value) return;
    const y = new FormData(a.target), E = (P) => y.get(P) === "" ? null : Number(y.get(P)), D = {
      Revision: d.revision,
      Code: y.get("code"),
      Barcode: y.get("barcode") || null,
      IsActive: y.has("active"),
      IsSellable: y.has("sellable"),
      Price: E("price"),
      Stock: E("stock"),
      TaxRate: E("tax"),
      DutyRate: E("duty"),
      PrimaryUnitId: y.get("primary") || null,
      SecondaryUnitId: y.get("secondary") || null,
      UnitsRatio: E("ratio"),
      ConsumerFee: d.item.consumerFee,
      Weight: d.item.weight,
      Volume: d.item.volume
    };
    o.value = !0;
    try {
      const P = await fetch("/api/v1/catalog/variants/" + d.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(D) });
      if (P.status === 409) {
        r.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!P.ok) throw Error();
      await c(), i.value = void 0, r.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      r.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function p(a) {
    const d = a.item, y = (P, G, M, U = "number", q = {}) => C("label", [P, C("input", { type: U, name: G, value: M, dir: "ltr", min: 0, step: "any", ...q })]), E = (P, G, M) => C("label", [P, C("select", { name: G, value: (M == null ? void 0 : M.id) || "" }, [C("option", { value: "" }, "—"), ...s.value.map((U) => C("option", { value: U.id }, U.title))])]), D = (P, G, M) => C("label", { class: "check" }, [C("input", { type: "checkbox", name: P, checked: M }), G]);
    return C("form", { key: d.id, onSubmit: u }, [
      C("h2", d.title),
      C("div", { class: "pair" }, [y(e("کد کالا", "SKU"), "code", d.code, "text", { required: !0 }), y(e("بارکد", "Barcode"), "barcode", d.barcode, "text")]),
      C("div", { class: "pair" }, [y(e("قیمت به ریال", "Price in IRR"), "price", a.price, "number", { required: !0, min: 1, step: 1 }), y(e("موجودی", "Stock"), "stock", d.totalInventory, "number", { required: !0, step: 1 })]),
      C("div", { class: "pair" }, [E(e("واحد اصلی", "Primary unit"), "primary", d.primaryUnit), E(e("واحد دوم", "Secondary unit"), "secondary", d.secondaryUnit)]),
      y(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", d.unitsRatio),
      C("div", { class: "pair" }, [y(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", d.taxRate), y(e("نرخ عوارض", "Duty rate"), "duty", d.dutyRate)]),
      C("div", { class: "pair" }, [D("active", e("فعال", "Active"), d.isActive), D("sellable", e("قابل فروش", "Sellable"), d.isSellable)]),
      C("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      C("button", { type: "button", class: "link", onClick: () => {
        i.value = void 0, r.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const a = t.value.filter((d) => (d.item.title + " " + d.item.code).toLowerCase().includes(n.value.toLowerCase()));
    return C("aside", [
      C("h2", e("مدیریت کالاها", "Manage products")),
      r.value ? C("p", { role: "status" }, r.value) : null,
      i.value ? p(i.value) : C("div", [
        C("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: n.value, onInput: (d) => n.value = d.target.value }),
        C("p", e("تعداد اقلام", "Items") + " · " + a.length),
        ...a.slice(0, 100).map((d) => C("button", { key: d.item.id, class: "variant", onClick: () => {
          i.value = d, r.value = "";
        } }, [
          C("strong", d.item.title),
          C("bdi", d.item.code),
          C("span", d.item.isActive && d.item.isSellable ? e("موجودی ", "Stock ") + d.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        a.length > 100 ? C("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const { mode: Ni, unit: El, name: Tl } = document.body.dataset, Je = Ni === "setup", He = Ni === "admin", Vs = ue(document.documentElement.lang), L = (e, t) => Vs.value === "fa" ? e : t, Tt = ue(""), es = ue(!1), Hi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), nt = ue([Hi()]), ts = ue(El || "IRT");
function Pe(e, t, s = "text", n = {}) {
  return C("label", [e, C("input", { name: t, type: s, required: !0, ...n })]);
}
async function Ls(e, t) {
  es.value = !0, Tt.value = "";
  try {
    const s = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (s.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (He && s.status === 401) {
      location.reload();
      return;
    }
    Tt.value = s.status === 429 ? L("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : He ? L("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : L("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Tt.value = L("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    es.value = !1;
  }
}
function wl(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (He) {
    const s = nt.value.map((n, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (ts.value === "IRT" ? 10 : 1) }));
    return Ls("/api/v1/products", { Name: t.get("Name"), Items: s });
  }
  Ls(Je ? "/setup" : "/login", Object.fromEntries(t));
}
function xs(e, t, s, n, i) {
  return C("label", [e, C("select", { name: t, value: n, onChange: (r) => i(r.target.value) }, s.map(([r, o]) => C("option", { value: r }, o)))]);
}
const Cl = () => ts.value === "IRT" ? L("تومان", "Toman") : L("ریال", "Rial");
yl({ setup() {
  const e = He ? Ol(L) : null;
  return () => [C("form", { onSubmit: wl }, [
    C("small", Je ? "CARVANAK   /   01" : Tl),
    C("h1", He ? L("افزودن کالا", "New product") : Je ? L("فروشگاه‌تان را بسازید", "Create your store") : L("ورود مدیر", "Admin sign in")),
    ...Je ? [
      xs(L("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Vs.value, (t) => {
        Vs.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Pe(L("نام فروشگاه", "Store name"), "Name"),
      C("div", { class: "pair" }, [xs(L("نوع فروشگاه", "Store type"), "Kind", [["physical", L("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), xs(L("واحد نمایش", "Display currency"), "Unit", [["IRT", L("تومان", "Toman")], ["IRR", L("ریال", "Rial")]], ts.value, (t) => ts.value = t)]),
      Pe(L("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...He ? [
      Pe(L("نام کالا", "Product name"), "Name"),
      ...nt.value.map((t, s) => C("fieldset", { key: s }, [
        C("legend", L("قلم ", "Item ") + (s + 1)),
        C("div", { class: "pair" }, [Pe(L("رنگ", "Color"), "color" + s, "text", { required: !1 }), Pe(L("سایز", "Size"), "size" + s, "text", { required: !1 })]),
        C("div", { class: "pair" }, [Pe(L("قیمت", "Price") + " (" + Cl() + ")", "price" + s, "number", { min: 1 }), Pe(L("موجودی", "Stock"), "stock" + s, "number", { min: 0 })])
      ])),
      C("button", { type: "button", class: "link", disabled: nt.value.length >= 100, onClick: () => nt.value.push(Hi()) }, L("+ افزودن تنوع", "+ Add variant")),
      nt.value.length > 1 ? C("button", { type: "button", class: "link", onClick: () => nt.value.pop() }, L("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Pe(L("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Pe(Je ? L("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : L("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Je ? "new-password" : "current-password" })],
    Tt.value ? C("span", { role: "alert" }, Tt.value) : null,
    C("button", { disabled: es.value }, es.value ? "…" : He ? L("انتشار کالا", "Publish product") : Je ? L("ساخت فروشگاه", "Create store") : L("ورود", "Sign in")),
    He ? C("button", { class: "link", type: "button", onClick: () => Ls("/logout", {}) }, L("خروج", "Sign out")) : null
  ]), e == null ? void 0 : e()];
} }).mount("#app");
