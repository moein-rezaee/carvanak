/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Ns(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const H = {}, st = [], Ce = () => {
}, Nn = () => !1, es = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), js = (e) => e.startsWith("onUpdate:"), Z = Object.assign, Us = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, zi = Object.prototype.hasOwnProperty, L = (e, t) => zi.call(e, t), P = Array.isArray, nt = (e) => ts(e) === "[object Map]", jn = (e) => ts(e) === "[object Set]", R = (e) => typeof e == "function", J = (e) => typeof e == "string", Le = (e) => typeof e == "symbol", K = (e) => e !== null && typeof e == "object", Un = (e) => (K(e) || R(e)) && R(e.then) && R(e.catch), Vn = Object.prototype.toString, ts = (e) => Vn.call(e), qi = (e) => ts(e).slice(8, -1), Bn = (e) => ts(e) === "[object Object]", Vs = (e) => J(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, _t = /* @__PURE__ */ Ns(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ss = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, Gi = /-\w/g, Re = ss(
  (e) => e.replace(Gi, (t) => t.slice(1).toUpperCase())
), Ji = /\B([A-Z])/g, We = ss(
  (e) => e.replace(Ji, "-$1").toLowerCase()
), Kn = ss((e) => e.charAt(0).toUpperCase() + e.slice(1)), ds = ss(
  (e) => e ? `on${Kn(e)}` : ""
), ce = (e, t) => !Object.is(e, t), hs = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, Wn = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, Yi = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let un;
const ns = () => un || (un = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Bs(e) {
  if (P(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = J(n) ? er(n) : Bs(n);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (J(e) || K(e))
    return e;
}
const Xi = /;(?![^(]*\))/g, Zi = /:([^]+)/, Qi = /\/\*[^]*?\*\//g;
function er(e) {
  const t = {};
  return e.replace(Qi, "").split(Xi).forEach((s) => {
    if (s) {
      const n = s.split(Zi);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function ct(e) {
  let t = "";
  if (J(e))
    t = e;
  else if (P(e))
    for (let s = 0; s < e.length; s++) {
      const n = ct(e[s]);
      n && (t += n + " ");
    }
  else if (K(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const tr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", sr = /* @__PURE__ */ Ns(tr);
function kn(e) {
  return !!e || e === "";
}
const zn = (e) => !!(e && e.__v_isRef === !0), Ke = (e) => J(e) ? e : e == null ? "" : P(e) || K(e) && (e.toString === Vn || !R(e.toString)) ? zn(e) ? Ke(e.value) : JSON.stringify(e, qn, 2) : String(e), qn = (e, t) => zn(t) ? qn(e, t.value) : nt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, i], r) => (s[ps(n, r) + " =>"] = i, s),
    {}
  )
} : jn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => ps(s))
} : Le(t) ? ps(t) : K(t) && !P(t) && !Bn(t) ? String(t) : t, ps = (e, t = "") => {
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
let oe;
class nr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = oe, !t && oe && (this.index = (oe.scopes || (oe.scopes = [])).push(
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
      const s = oe;
      try {
        return oe = this, t();
      } finally {
        oe = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = oe, oe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (oe = this.prevScope, this.prevScope = void 0);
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
function ir() {
  return oe;
}
let V;
const gs = /* @__PURE__ */ new WeakSet();
class Gn {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, oe && oe.active && oe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, gs.has(this) && (gs.delete(this), this.trigger()));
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
    this.flags |= 2, an(this), Xn(this);
    const t = V, s = ge;
    V = this, ge = !0;
    try {
      return this.fn();
    } finally {
      Zn(this), V = t, ge = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ks(t);
      this.deps = this.depsTail = void 0, an(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? gs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Cs(this) && this.run();
  }
  get dirty() {
    return Cs(this);
  }
}
let Jn = 0, bt, vt;
function Yn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = vt, vt = e;
    return;
  }
  e.next = bt, bt = e;
}
function Ks() {
  Jn++;
}
function Ws() {
  if (--Jn > 0)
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
function Xn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Zn(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === s && (s = i), ks(n), rr(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  e.deps = t, e.depsTail = s;
}
function Cs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Qn(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Qn(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Tt) || (e.globalVersion = Tt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Cs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = V, n = ge;
  V = e, ge = !0;
  try {
    Xn(e);
    const i = e.fn(e._value);
    (t.version === 0 || ce(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    V = s, ge = n, Zn(e), e.flags &= -3;
  }
}
function ks(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: i } = e;
  if (n && (n.nextSub = i, e.prevSub = void 0), i && (i.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let r = s.computed.deps; r; r = r.nextDep)
      ks(r, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function rr(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let ge = !0;
const ei = [];
function Fe() {
  ei.push(ge), ge = !1;
}
function $e() {
  const e = ei.pop();
  ge = e === void 0 ? !0 : e;
}
function an(e) {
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
let Tt = 0;
class lr {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class is {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!V || !ge || V === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== V)
      s = this.activeLink = new lr(V, this), V.deps ? (s.prevDep = V.depsTail, V.depsTail.nextDep = s, V.depsTail = s) : V.deps = V.depsTail = s, ti(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = V.depsTail, s.nextDep = void 0, V.depsTail.nextDep = s, V.depsTail = s, V.deps === s && (V.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Tt++, this.notify(t);
  }
  notify(t) {
    Ks();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ws();
    }
  }
}
function ti(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ti(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Es = /* @__PURE__ */ new WeakMap(), Xe = Symbol(
  ""
), Os = Symbol(
  ""
), Ct = Symbol(
  ""
);
function Y(e, t, s) {
  if (ge && V) {
    let n = Es.get(e);
    n || Es.set(e, n = /* @__PURE__ */ new Map());
    let i = n.get(s);
    i || (n.set(s, i = new is()), i.map = n, i.key = s), i.track();
  }
}
function Me(e, t, s, n, i, r) {
  const l = Es.get(e);
  if (!l) {
    Tt++;
    return;
  }
  const o = (f) => {
    f && f.trigger();
  };
  if (Ks(), t === "clear")
    l.forEach(o);
  else {
    const f = P(e), h = f && Vs(s);
    if (f && s === "length") {
      const a = Number(n);
      l.forEach((p, T) => {
        (T === "length" || T === Ct || !Le(T) && T >= a) && o(p);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), h && o(l.get(Ct)), t) {
        case "add":
          f ? h && o(l.get("length")) : (o(l.get(Xe)), nt(e) && o(l.get(Os)));
          break;
        case "delete":
          f || (o(l.get(Xe)), nt(e) && o(l.get(Os)));
          break;
        case "set":
          nt(e) && o(l.get(Xe));
          break;
      }
  }
  Ws();
}
function Qe(e) {
  const t = D(e);
  return t === e ? t : (Y(t, "iterate", Ct), me(e) ? t : t.map(se));
}
function zs(e) {
  return Y(e = D(e), "iterate", Ct), e;
}
const or = {
  __proto__: null,
  [Symbol.iterator]() {
    return ms(this, Symbol.iterator, se);
  },
  concat(...e) {
    return Qe(this).concat(
      ...e.map((t) => P(t) ? Qe(t) : t)
    );
  },
  entries() {
    return ms(this, "entries", (e) => (e[1] = se(e[1]), e));
  },
  every(e, t) {
    return Oe(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Oe(this, "filter", e, t, (s) => s.map(se), arguments);
  },
  find(e, t) {
    return Oe(this, "find", e, t, se, arguments);
  },
  findIndex(e, t) {
    return Oe(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Oe(this, "findLast", e, t, se, arguments);
  },
  findLastIndex(e, t) {
    return Oe(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Oe(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return _s(this, "includes", e);
  },
  indexOf(...e) {
    return _s(this, "indexOf", e);
  },
  join(e) {
    return Qe(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return _s(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Oe(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ht(this, "pop");
  },
  push(...e) {
    return ht(this, "push", e);
  },
  reduce(e, ...t) {
    return dn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return dn(this, "reduceRight", e, t);
  },
  shift() {
    return ht(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Oe(this, "some", e, t, void 0, arguments);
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
    return ms(this, "values", se);
  }
};
function ms(e, t, s) {
  const n = zs(e), i = n[t]();
  return n !== e && !me(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = s(r.value)), r;
  }), i;
}
const cr = Array.prototype;
function Oe(e, t, s, n, i, r) {
  const l = zs(e), o = l !== e && !me(e), f = l[t];
  if (f !== cr[t]) {
    const p = f.apply(e, r);
    return o ? se(p) : p;
  }
  let h = s;
  l !== e && (o ? h = function(p, T) {
    return s.call(this, se(p), T, e);
  } : s.length > 2 && (h = function(p, T) {
    return s.call(this, p, T, e);
  }));
  const a = f.call(l, h, n);
  return o && i ? i(a) : a;
}
function dn(e, t, s, n) {
  const i = zs(e);
  let r = s;
  return i !== e && (me(e) ? s.length > 3 && (r = function(l, o, f) {
    return s.call(this, l, o, f, e);
  }) : r = function(l, o, f) {
    return s.call(this, l, se(o), f, e);
  }), i[t](r, ...n);
}
function _s(e, t, s) {
  const n = D(e);
  Y(n, "iterate", Ct);
  const i = n[t](...s);
  return (i === -1 || i === !1) && Ys(s[0]) ? (s[0] = D(s[0]), n[t](...s)) : i;
}
function ht(e, t, s = []) {
  Fe(), Ks();
  const n = D(e)[t].apply(e, s);
  return Ws(), $e(), n;
}
const fr = /* @__PURE__ */ Ns("__proto__,__v_isRef,__isVue"), si = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Le)
);
function ur(e) {
  Le(e) || (e = String(e));
  const t = D(this);
  return Y(t, "has", e), t.hasOwnProperty(e);
}
class ni {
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
      return n === (i ? r ? yr : oi : r ? li : ri).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = P(t);
    if (!i) {
      let f;
      if (l && (f = or[s]))
        return f;
      if (s === "hasOwnProperty")
        return ur;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      X(t) ? t : n
    );
    if ((Le(s) ? si.has(s) : fr(s)) || (i || Y(t, "get", s), r))
      return o;
    if (X(o)) {
      const f = l && Vs(s) ? o : o.value;
      return i && K(f) ? Ps(f) : f;
    }
    return K(o) ? i ? Ps(o) : Gs(o) : o;
  }
}
class ii extends ni {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, i) {
    let r = t[s];
    if (!this._isShallow) {
      const f = Ze(r);
      if (!me(n) && !Ze(n) && (r = D(r), n = D(n)), !P(t) && X(r) && !X(n))
        return f || (r.value = n), !0;
    }
    const l = P(t) && Vs(s) ? Number(s) < t.length : L(t, s), o = Reflect.set(
      t,
      s,
      n,
      X(t) ? t : i
    );
    return t === D(i) && (l ? ce(n, r) && Me(t, "set", s, n) : Me(t, "add", s, n)), o;
  }
  deleteProperty(t, s) {
    const n = L(t, s);
    t[s];
    const i = Reflect.deleteProperty(t, s);
    return i && n && Me(t, "delete", s, void 0), i;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Le(s) || !si.has(s)) && Y(t, "has", s), n;
  }
  ownKeys(t) {
    return Y(
      t,
      "iterate",
      P(t) ? "length" : Xe
    ), Reflect.ownKeys(t);
  }
}
class ar extends ni {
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
const dr = /* @__PURE__ */ new ii(), hr = /* @__PURE__ */ new ar(), pr = /* @__PURE__ */ new ii(!0);
const As = (e) => e, Ht = (e) => Reflect.getPrototypeOf(e);
function gr(e, t, s) {
  return function(...n) {
    const i = this.__v_raw, r = D(i), l = nt(r), o = e === "entries" || e === Symbol.iterator && l, f = e === "keys" && l, h = i[e](...n), a = s ? As : t ? Ms : se;
    return !t && Y(
      r,
      "iterate",
      f ? Os : Xe
    ), {
      // iterator protocol
      next() {
        const { value: p, done: T } = h.next();
        return T ? { value: p, done: T } : {
          value: o ? [a(p[0]), a(p[1])] : a(p),
          done: T
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Nt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function mr(e, t) {
  const s = {
    get(i) {
      const r = this.__v_raw, l = D(r), o = D(i);
      e || (ce(i, o) && Y(l, "get", i), Y(l, "get", o));
      const { has: f } = Ht(l), h = t ? As : e ? Ms : se;
      if (f.call(l, i))
        return h(r.get(i));
      if (f.call(l, o))
        return h(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Y(D(i), "iterate", Xe), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = D(r), o = D(i);
      return e || (ce(i, o) && Y(l, "has", i), Y(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, f = D(o), h = t ? As : e ? Ms : se;
      return !e && Y(f, "iterate", Xe), o.forEach((a, p) => i.call(r, h(a), h(p), l));
    }
  };
  return Z(
    s,
    e ? {
      add: Nt("add"),
      set: Nt("set"),
      delete: Nt("delete"),
      clear: Nt("clear")
    } : {
      add(i) {
        !t && !me(i) && !Ze(i) && (i = D(i));
        const r = D(this);
        return Ht(r).has.call(r, i) || (r.add(i), Me(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !me(r) && !Ze(r) && (r = D(r));
        const l = D(this), { has: o, get: f } = Ht(l);
        let h = o.call(l, i);
        h || (i = D(i), h = o.call(l, i));
        const a = f.call(l, i);
        return l.set(i, r), h ? ce(r, a) && Me(l, "set", i, r) : Me(l, "add", i, r), this;
      },
      delete(i) {
        const r = D(this), { has: l, get: o } = Ht(r);
        let f = l.call(r, i);
        f || (i = D(i), f = l.call(r, i)), o && o.call(r, i);
        const h = r.delete(i);
        return f && Me(r, "delete", i, void 0), h;
      },
      clear() {
        const i = D(this), r = i.size !== 0, l = i.clear();
        return r && Me(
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
    s[i] = gr(i, e, t);
  }), s;
}
function qs(e, t) {
  const s = mr(e, t);
  return (n, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? n : Reflect.get(
    L(s, i) && i in n ? s : n,
    i,
    r
  );
}
const _r = {
  get: /* @__PURE__ */ qs(!1, !1)
}, br = {
  get: /* @__PURE__ */ qs(!1, !0)
}, vr = {
  get: /* @__PURE__ */ qs(!0, !1)
};
const ri = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakMap();
function xr(e) {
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
function Sr(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : xr(qi(e));
}
function Gs(e) {
  return Ze(e) ? e : Js(
    e,
    !1,
    dr,
    _r,
    ri
  );
}
function wr(e) {
  return Js(
    e,
    !1,
    pr,
    br,
    li
  );
}
function Ps(e) {
  return Js(
    e,
    !0,
    hr,
    vr,
    oi
  );
}
function Js(e, t, s, n, i) {
  if (!K(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Sr(e);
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
function yt(e) {
  return Ze(e) ? yt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Ze(e) {
  return !!(e && e.__v_isReadonly);
}
function me(e) {
  return !!(e && e.__v_isShallow);
}
function Ys(e) {
  return e ? !!e.__v_raw : !1;
}
function D(e) {
  const t = e && e.__v_raw;
  return t ? D(t) : e;
}
function Tr(e) {
  return !L(e, "__v_skip") && Object.isExtensible(e) && Wn(e, "__v_skip", !0), e;
}
const se = (e) => K(e) ? Gs(e) : e, Ms = (e) => K(e) ? Ps(e) : e;
function X(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function jt(e) {
  return Cr(e, !1);
}
function Cr(e, t) {
  return X(e) ? e : new Er(e, t);
}
class Er {
  constructor(t, s) {
    this.dep = new is(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : D(t), this._value = s ? t : se(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || me(t) || Ze(t);
    t = n ? t : D(t), ce(t, s) && (this._rawValue = t, this._value = n ? t : se(t), this.dep.trigger());
  }
}
function Pe(e) {
  return X(e) ? e.value : e;
}
const Or = {
  get: (e, t, s) => t === "__v_raw" ? e : Pe(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const i = e[t];
    return X(i) && !X(s) ? (i.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function ci(e) {
  return yt(e) ? e : new Proxy(e, Or);
}
class Ar {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const s = this.dep = new is(), { get: n, set: i } = t(s.track.bind(s), s.trigger.bind(s));
    this._get = n, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Pr(e) {
  return new Ar(e);
}
class Mr {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new is(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Tt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    V !== this)
      return Yn(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Qn(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ir(e, t, s = !1) {
  let n, i;
  return R(e) ? n = e : (n = e.get, i = e.set), new Mr(n, i, s);
}
const Ut = {}, Wt = /* @__PURE__ */ new WeakMap();
let Ye;
function Rr(e, t = !1, s = Ye) {
  if (s) {
    let n = Wt.get(s);
    n || Wt.set(s, n = []), n.push(e);
  }
}
function Fr(e, t, s = H) {
  const { immediate: n, deep: i, once: r, scheduler: l, augmentJob: o, call: f } = s, h = (O) => i ? O : me(O) || i === !1 || i === 0 ? Be(O, 1) : Be(O);
  let a, p, T, w, M = !1, I = !1;
  if (X(e) ? (p = () => e.value, M = me(e)) : yt(e) ? (p = () => h(e), M = !0) : P(e) ? (I = !0, M = e.some((O) => yt(O) || me(O)), p = () => e.map((O) => {
    if (X(O))
      return O.value;
    if (yt(O))
      return h(O);
    if (R(O))
      return f ? f(O, 2) : O();
  })) : R(e) ? t ? p = f ? () => f(e, 2) : e : p = () => {
    if (T) {
      Fe();
      try {
        T();
      } finally {
        $e();
      }
    }
    const O = Ye;
    Ye = a;
    try {
      return f ? f(e, 3, [w]) : e(w);
    } finally {
      Ye = O;
    }
  } : p = Ce, t && i) {
    const O = p, q = i === !0 ? 1 / 0 : i;
    p = () => Be(O(), q);
  }
  const Q = ir(), $ = () => {
    a.stop(), Q && Q.active && Us(Q.effects, a);
  };
  if (r && t) {
    const O = t;
    t = (...q) => {
      O(...q), $();
    };
  }
  let B = I ? new Array(e.length).fill(Ut) : Ut;
  const k = (O) => {
    if (!(!(a.flags & 1) || !a.dirty && !O))
      if (t) {
        const q = a.run();
        if (i || M || (I ? q.some((Ne, _e) => ce(Ne, B[_e])) : ce(q, B))) {
          T && T();
          const Ne = Ye;
          Ye = a;
          try {
            const _e = [
              q,
              // pass undefined as the old value when it's changed for the first time
              B === Ut ? void 0 : I && B[0] === Ut ? [] : B,
              w
            ];
            B = q, f ? f(t, 3, _e) : (
              // @ts-expect-error
              t(..._e)
            );
          } finally {
            Ye = Ne;
          }
        }
      } else
        a.run();
  };
  return o && o(k), a = new Gn(p), a.scheduler = l ? () => l(k, !1) : k, w = (O) => Rr(O, !1, a), T = a.onStop = () => {
    const O = Wt.get(a);
    if (O) {
      if (f)
        f(O, 4);
      else
        for (const q of O) q();
      Wt.delete(a);
    }
  }, t ? n ? k(!0) : B = a.run() : l ? l(k.bind(null, !0), !0) : a.run(), $.pause = a.pause.bind(a), $.resume = a.resume.bind(a), $.stop = $, $;
}
function Be(e, t = 1 / 0, s) {
  if (t <= 0 || !K(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, X(e))
    Be(e.value, t, s);
  else if (P(e))
    for (let n = 0; n < e.length; n++)
      Be(e[n], t, s);
  else if (jn(e) || nt(e))
    e.forEach((n) => {
      Be(n, t, s);
    });
  else if (Bn(e)) {
    for (const n in e)
      Be(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Be(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Mt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (i) {
    rs(i, t, s);
  }
}
function Ee(e, t, s, n) {
  if (R(e)) {
    const i = Mt(e, t, s, n);
    return i && Un(i) && i.catch((r) => {
      rs(r, t, s);
    }), i;
  }
  if (P(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(Ee(e[r], t, s, n));
    return i;
  }
}
function rs(e, t, s, n = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || H;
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
    if (r) {
      Fe(), Mt(r, null, 10, [
        e,
        f,
        h
      ]), $e();
      return;
    }
  }
  $r(e, s, i, n, l);
}
function $r(e, t, s, n = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const ne = [];
let we = -1;
const it = [];
let Ue = null, et = 0;
const fi = /* @__PURE__ */ Promise.resolve();
let kt = null;
function Dr(e) {
  const t = kt || fi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Lr(e) {
  let t = we + 1, s = ne.length;
  for (; t < s; ) {
    const n = t + s >>> 1, i = ne[n], r = Et(i);
    r < e || r === e && i.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Xs(e) {
  if (!(e.flags & 1)) {
    const t = Et(e), s = ne[ne.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Et(s) ? ne.push(e) : ne.splice(Lr(t), 0, e), e.flags |= 1, ui();
  }
}
function ui() {
  kt || (kt = fi.then(di));
}
function Hr(e) {
  P(e) ? it.push(...e) : Ue && e.id === -1 ? Ue.splice(et + 1, 0, e) : e.flags & 1 || (it.push(e), e.flags |= 1), ui();
}
function hn(e, t, s = we + 1) {
  for (; s < ne.length; s++) {
    const n = ne[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      ne.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function ai(e) {
  if (it.length) {
    const t = [...new Set(it)].sort(
      (s, n) => Et(s) - Et(n)
    );
    if (it.length = 0, Ue) {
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
function di(e) {
  try {
    for (we = 0; we < ne.length; we++) {
      const t = ne[we];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Mt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; we < ne.length; we++) {
      const t = ne[we];
      t && (t.flags &= -2);
    }
    we = -1, ne.length = 0, ai(), kt = null, (ne.length || it.length) && di();
  }
}
let fe = null, hi = null;
function zt(e) {
  const t = fe;
  return fe = e, hi = e && e.type.__scopeId || null, t;
}
function gt(e, t = fe, s) {
  if (!t || e._n)
    return e;
  const n = (...i) => {
    n._d && Yt(-1);
    const r = zt(t);
    let l;
    try {
      l = e(...i);
    } finally {
      zt(r), n._d && Yt(1);
    }
    return l;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function Ge(e, t, s, n) {
  const i = e.dirs, r = t && t.dirs;
  for (let l = 0; l < i.length; l++) {
    const o = i[l];
    r && (o.oldValue = r[l].value);
    let f = o.dir[n];
    f && (Fe(), Ee(f, s, 8, [
      e.el,
      o,
      e,
      t
    ]), $e());
  }
}
const Nr = Symbol("_vte"), jr = (e) => e.__isTeleport, Ur = Symbol("_leaveCb");
function Zs(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Zs(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function pi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const qt = /* @__PURE__ */ new WeakMap();
function xt(e, t, s, n, i = !1) {
  if (P(e)) {
    e.forEach(
      (M, I) => xt(
        M,
        t && (P(t) ? t[I] : t),
        s,
        n,
        i
      )
    );
    return;
  }
  if (rt(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && xt(e, t, s, n.component.subTree);
    return;
  }
  const r = n.shapeFlag & 4 ? sn(n.component) : n.el, l = i ? null : r, { i: o, r: f } = e, h = t && t.r, a = o.refs === H ? o.refs = {} : o.refs, p = o.setupState, T = D(p), w = p === H ? Nn : (M) => L(T, M);
  if (h != null && h !== f) {
    if (pn(t), J(h))
      a[h] = null, w(h) && (p[h] = null);
    else if (X(h)) {
      h.value = null;
      const M = t;
      M.k && (a[M.k] = null);
    }
  }
  if (R(f))
    Mt(f, o, 12, [l, a]);
  else {
    const M = J(f), I = X(f);
    if (M || I) {
      const Q = () => {
        if (e.f) {
          const $ = M ? w(f) ? p[f] : a[f] : f.value;
          if (i)
            P($) && Us($, r);
          else if (P($))
            $.includes(r) || $.push(r);
          else if (M)
            a[f] = [r], w(f) && (p[f] = a[f]);
          else {
            const B = [r];
            f.value = B, e.k && (a[e.k] = B);
          }
        } else M ? (a[f] = l, w(f) && (p[f] = l)) : I && (f.value = l, e.k && (a[e.k] = l));
      };
      if (l) {
        const $ = () => {
          Q(), qt.delete(e);
        };
        $.id = -1, qt.set(e, $), ae($, s);
      } else
        pn(e), Q();
    }
  }
}
function pn(e) {
  const t = qt.get(e);
  t && (t.flags |= 8, qt.delete(e));
}
ns().requestIdleCallback;
ns().cancelIdleCallback;
const rt = (e) => !!e.type.__asyncLoader, gi = (e) => e.type.__isKeepAlive;
function Vr(e, t) {
  mi(e, "a", t);
}
function Br(e, t) {
  mi(e, "da", t);
}
function mi(e, t, s = ie) {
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
      gi(i.parent.vnode) && Kr(n, t, s, i), i = i.parent;
  }
}
function Kr(e, t, s, n) {
  const i = ls(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  _i(() => {
    Us(n[t], i);
  }, s);
}
function ls(e, t, s = ie, n = !1) {
  if (s) {
    const i = s[e] || (s[e] = []), r = t.__weh || (t.__weh = (...l) => {
      Fe();
      const o = It(s), f = Ee(t, s, e, l);
      return o(), $e(), f;
    });
    return n ? i.unshift(r) : i.push(r), r;
  }
}
const He = (e) => (t, s = ie) => {
  (!Pt || e === "sp") && ls(e, (...n) => t(...n), s);
}, Wr = He("bm"), kr = He("m"), zr = He(
  "bu"
), qr = He("u"), Gr = He(
  "bum"
), _i = He("um"), Jr = He(
  "sp"
), Yr = He("rtg"), Xr = He("rtc");
function Zr(e, t = ie) {
  ls("ec", e, t);
}
const Qr = Symbol.for("v-ndc");
function tt(e, t, s = {}, n, i) {
  if (fe.ce || fe.parent && rt(fe.parent) && fe.parent.ce) {
    const h = Object.keys(s).length > 0;
    return t !== "default" && (s.name = t), pe(), Xt(
      de,
      null,
      [z("slot", s, n)],
      h ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), pe();
  const l = r && bi(r(s)), o = s.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  l && l.key, f = Xt(
    de,
    {
      key: (o && !Le(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!l && n ? "_fb" : "")
    },
    l || [],
    l && e._ === 1 ? 64 : -2
  );
  return f.scopeId && (f.slotScopeIds = [f.scopeId + "-s"]), r && r._c && (r._d = !0), f;
}
function bi(e) {
  return e.some((t) => At(t) ? !(t.type === De || t.type === de && !bi(t.children)) : !0) ? e : null;
}
const Is = (e) => e ? Ui(e) ? sn(e) : Is(e.parent) : null, St = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Z(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Is(e.parent),
    $root: (e) => Is(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => yi(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Xs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Dr.bind(e.proxy)),
    $watch: (e) => wl.bind(e)
  })
), bs = (e, t) => e !== H && !e.__isScriptSetup && L(e, t), el = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: i, props: r, accessCache: l, type: o, appContext: f } = e;
    let h;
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
        if (bs(n, t))
          return l[t] = 1, n[t];
        if (i !== H && L(i, t))
          return l[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (h = e.propsOptions[0]) && L(h, t)
        )
          return l[t] = 3, r[t];
        if (s !== H && L(s, t))
          return l[t] = 4, s[t];
        Rs && (l[t] = 0);
      }
    }
    const a = St[t];
    let p, T;
    if (a)
      return t === "$attrs" && Y(e.attrs, "get", ""), a(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (s !== H && L(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      T = f.config.globalProperties, L(T, t)
    )
      return T[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: i, ctx: r } = e;
    return bs(i, t) ? (i[t] = s, !0) : n !== H && L(n, t) ? (n[t] = s, !0) : L(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: i, propsOptions: r, type: l }
  }, o) {
    let f, h;
    return !!(s[o] || e !== H && o[0] !== "$" && L(e, o) || bs(t, o) || (f = r[0]) && L(f, o) || L(n, o) || L(St, o) || L(i.config.globalProperties, o) || (h = l.__cssModules) && h[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : L(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function Gt(e) {
  return P(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
function gn(e, t) {
  return !e || !t ? e || t : P(e) && P(t) ? e.concat(t) : Z({}, Gt(e), Gt(t));
}
let Rs = !0;
function tl(e) {
  const t = yi(e), s = e.proxy, n = e.ctx;
  Rs = !1, t.beforeCreate && mn(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: l,
    watch: o,
    provide: f,
    inject: h,
    // lifecycle
    created: a,
    beforeMount: p,
    mounted: T,
    beforeUpdate: w,
    updated: M,
    activated: I,
    deactivated: Q,
    beforeDestroy: $,
    beforeUnmount: B,
    destroyed: k,
    unmounted: O,
    render: q,
    renderTracked: Ne,
    renderTriggered: _e,
    errorCaptured: je,
    serverPrefetch: Rt,
    // public API
    expose: ke,
    inheritAttrs: ft,
    // assets
    components: Ft,
    directives: $t,
    filters: us
  } = t;
  if (h && sl(h, n, null), l)
    for (const W in l) {
      const j = l[W];
      R(j) && (n[W] = j.bind(s));
    }
  if (i) {
    const W = i.call(s, s);
    K(W) && (e.data = Gs(W));
  }
  if (Rs = !0, r)
    for (const W in r) {
      const j = r[W], ze = R(j) ? j.bind(s, s) : R(j.get) ? j.get.bind(s, s) : Ce, Dt = !R(j) && R(j.set) ? j.set.bind(s) : Ce, qe = Kl({
        get: ze,
        set: Dt
      });
      Object.defineProperty(n, W, {
        enumerable: !0,
        configurable: !0,
        get: () => qe.value,
        set: (be) => qe.value = be
      });
    }
  if (o)
    for (const W in o)
      vi(o[W], n, s, W);
  if (f) {
    const W = R(f) ? f.call(s) : f;
    Reflect.ownKeys(W).forEach((j) => {
      cl(j, W[j]);
    });
  }
  a && mn(a, e, "c");
  function ee(W, j) {
    P(j) ? j.forEach((ze) => W(ze.bind(s))) : j && W(j.bind(s));
  }
  if (ee(Wr, p), ee(kr, T), ee(zr, w), ee(qr, M), ee(Vr, I), ee(Br, Q), ee(Zr, je), ee(Xr, Ne), ee(Yr, _e), ee(Gr, B), ee(_i, O), ee(Jr, Rt), P(ke))
    if (ke.length) {
      const W = e.exposed || (e.exposed = {});
      ke.forEach((j) => {
        Object.defineProperty(W, j, {
          get: () => s[j],
          set: (ze) => s[j] = ze,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  q && e.render === Ce && (e.render = q), ft != null && (e.inheritAttrs = ft), Ft && (e.components = Ft), $t && (e.directives = $t), Rt && pi(e);
}
function sl(e, t, s = Ce) {
  P(e) && (e = Fs(e));
  for (const n in e) {
    const i = e[n];
    let r;
    K(i) ? "default" in i ? r = Vt(
      i.from || n,
      i.default,
      !0
    ) : r = Vt(i.from || n) : r = Vt(i), X(r) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[n] = r;
  }
}
function mn(e, t, s) {
  Ee(
    P(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function vi(e, t, s, n) {
  let i = n.includes(".") ? Ri(s, n) : () => s[n];
  if (J(e)) {
    const r = t[e];
    R(r) && ys(i, r);
  } else if (R(e))
    ys(i, e.bind(s));
  else if (K(e))
    if (P(e))
      e.forEach((r) => vi(r, t, s, n));
    else {
      const r = R(e.handler) ? e.handler.bind(s) : t[e.handler];
      R(r) && ys(i, r, e);
    }
}
function yi(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = r.get(t);
  let f;
  return o ? f = o : !i.length && !s && !n ? f = t : (f = {}, i.length && i.forEach(
    (h) => Jt(f, h, l, !0)
  ), Jt(f, t, l)), K(t) && r.set(t, f), f;
}
function Jt(e, t, s, n = !1) {
  const { mixins: i, extends: r } = t;
  r && Jt(e, r, s, !0), i && i.forEach(
    (l) => Jt(e, l, s, !0)
  );
  for (const l in t)
    if (!(n && l === "expose")) {
      const o = nl[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const nl = {
  data: _n,
  props: bn,
  emits: bn,
  // objects
  methods: mt,
  computed: mt,
  // lifecycle
  beforeCreate: te,
  created: te,
  beforeMount: te,
  mounted: te,
  beforeUpdate: te,
  updated: te,
  beforeDestroy: te,
  beforeUnmount: te,
  destroyed: te,
  unmounted: te,
  activated: te,
  deactivated: te,
  errorCaptured: te,
  serverPrefetch: te,
  // assets
  components: mt,
  directives: mt,
  // watch
  watch: rl,
  // provide / inject
  provide: _n,
  inject: il
};
function _n(e, t) {
  return t ? e ? function() {
    return Z(
      R(e) ? e.call(this, this) : e,
      R(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function il(e, t) {
  return mt(Fs(e), Fs(t));
}
function Fs(e) {
  if (P(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function te(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function mt(e, t) {
  return e ? Z(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function bn(e, t) {
  return e ? P(e) && P(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Z(
    /* @__PURE__ */ Object.create(null),
    Gt(e),
    Gt(t ?? {})
  ) : t;
}
function rl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = Z(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = te(e[n], t[n]);
  return s;
}
function xi() {
  return {
    app: null,
    config: {
      isNativeTag: Nn,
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
let ll = 0;
function ol(e, t) {
  return function(n, i = null) {
    R(n) || (n = Z({}, n)), i != null && !K(i) && (i = null);
    const r = xi(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let f = !1;
    const h = r.app = {
      _uid: ll++,
      _component: n,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Wl,
      get config() {
        return r.config;
      },
      set config(a) {
      },
      use(a, ...p) {
        return l.has(a) || (a && R(a.install) ? (l.add(a), a.install(h, ...p)) : R(a) && (l.add(a), a(h, ...p))), h;
      },
      mixin(a) {
        return r.mixins.includes(a) || r.mixins.push(a), h;
      },
      component(a, p) {
        return p ? (r.components[a] = p, h) : r.components[a];
      },
      directive(a, p) {
        return p ? (r.directives[a] = p, h) : r.directives[a];
      },
      mount(a, p, T) {
        if (!f) {
          const w = h._ceVNode || z(n, i);
          return w.appContext = r, T === !0 ? T = "svg" : T === !1 && (T = void 0), e(w, a, T), f = !0, h._container = a, a.__vue_app__ = h, sn(w.component);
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
        return r.provides[a] = p, h;
      },
      runWithContext(a) {
        const p = lt;
        lt = h;
        try {
          return a();
        } finally {
          lt = p;
        }
      }
    };
    return h;
  };
}
let lt = null;
function cl(e, t) {
  if (ie) {
    let s = ie.provides;
    const n = ie.parent && ie.parent.provides;
    n === s && (s = ie.provides = Object.create(n)), s[e] = t;
  }
}
function Vt(e, t, s = !1) {
  const n = ji();
  if (n || lt) {
    let i = lt ? lt._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return s && R(t) ? t.call(n && n.proxy) : t;
  }
}
const Si = {}, wi = () => Object.create(Si), Ti = (e) => Object.getPrototypeOf(e) === Si;
function fl(e, t, s, n = !1) {
  const i = {}, r = wi();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ci(e, t, i, r);
  for (const l in e.propsOptions[0])
    l in i || (i[l] = void 0);
  s ? e.props = n ? i : wr(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function ul(e, t, s, n) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = D(i), [f] = e.propsOptions;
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
        let T = a[p];
        if (cs(e.emitsOptions, T))
          continue;
        const w = t[T];
        if (f)
          if (L(r, T))
            w !== r[T] && (r[T] = w, h = !0);
          else {
            const M = Re(T);
            i[M] = $s(
              f,
              o,
              M,
              w,
              e,
              !1
            );
          }
        else
          w !== r[T] && (r[T] = w, h = !0);
      }
    }
  } else {
    Ci(e, t, i, r) && (h = !0);
    let a;
    for (const p in o)
      (!t || // for camelCase
      !L(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = We(p)) === p || !L(t, a))) && (f ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[a] !== void 0) && (i[p] = $s(
        f,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete i[p]);
    if (r !== o)
      for (const p in r)
        (!t || !L(t, p)) && (delete r[p], h = !0);
  }
  h && Me(e.attrs, "set", "");
}
function Ci(e, t, s, n) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let f in t) {
      if (_t(f))
        continue;
      const h = t[f];
      let a;
      i && L(i, a = Re(f)) ? !r || !r.includes(a) ? s[a] = h : (o || (o = {}))[a] = h : cs(e.emitsOptions, f) || (!(f in n) || h !== n[f]) && (n[f] = h, l = !0);
    }
  if (r) {
    const f = D(s), h = o || H;
    for (let a = 0; a < r.length; a++) {
      const p = r[a];
      s[p] = $s(
        i,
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
function $s(e, t, s, n, i, r) {
  const l = e[s];
  if (l != null) {
    const o = L(l, "default");
    if (o && n === void 0) {
      const f = l.default;
      if (l.type !== Function && !l.skipFactory && R(f)) {
        const { propsDefaults: h } = i;
        if (s in h)
          n = h[s];
        else {
          const a = It(i);
          n = h[s] = f.call(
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
    ] && (n === "" || n === We(s)) && (n = !0));
  }
  return n;
}
const al = /* @__PURE__ */ new WeakMap();
function Ei(e, t, s = !1) {
  const n = s ? al : t.propsCache, i = n.get(e);
  if (i)
    return i;
  const r = e.props, l = {}, o = [];
  let f = !1;
  if (!R(e)) {
    const a = (p) => {
      f = !0;
      const [T, w] = Ei(p, t, !0);
      Z(l, T), w && o.push(...w);
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!r && !f)
    return K(e) && n.set(e, st), st;
  if (P(r))
    for (let a = 0; a < r.length; a++) {
      const p = Re(r[a]);
      vn(p) && (l[p] = H);
    }
  else if (r)
    for (const a in r) {
      const p = Re(a);
      if (vn(p)) {
        const T = r[a], w = l[p] = P(T) || R(T) ? { type: T } : Z({}, T), M = w.type;
        let I = !1, Q = !0;
        if (P(M))
          for (let $ = 0; $ < M.length; ++$) {
            const B = M[$], k = R(B) && B.name;
            if (k === "Boolean") {
              I = !0;
              break;
            } else k === "String" && (Q = !1);
          }
        else
          I = R(M) && M.name === "Boolean";
        w[
          0
          /* shouldCast */
        ] = I, w[
          1
          /* shouldCastTrue */
        ] = Q, (I || L(w, "default")) && o.push(p);
      }
    }
  const h = [l, o];
  return K(e) && n.set(e, h), h;
}
function vn(e) {
  return e[0] !== "$" && !_t(e);
}
const Qs = (e) => e === "_" || e === "_ctx" || e === "$stable", en = (e) => P(e) ? e.map(Te) : [Te(e)], dl = (e, t, s) => {
  if (t._n)
    return t;
  const n = gt((...i) => en(t(...i)), s);
  return n._c = !1, n;
}, Oi = (e, t, s) => {
  const n = e._ctx;
  for (const i in e) {
    if (Qs(i)) continue;
    const r = e[i];
    if (R(r))
      t[i] = dl(i, r, n);
    else if (r != null) {
      const l = en(r);
      t[i] = () => l;
    }
  }
}, Ai = (e, t) => {
  const s = en(t);
  e.slots.default = () => s;
}, Pi = (e, t, s) => {
  for (const n in t)
    (s || !Qs(n)) && (e[n] = t[n]);
}, hl = (e, t, s) => {
  const n = e.slots = wi();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Pi(n, t, s), s && Wn(n, "_", i, !0)) : Oi(t, n);
  } else t && Ai(e, t);
}, pl = (e, t, s) => {
  const { vnode: n, slots: i } = e;
  let r = !0, l = H;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? r = !1 : Pi(i, t, s) : (r = !t.$stable, Oi(t, i)), l = t;
  } else t && (Ai(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !Qs(o) && l[o] == null && delete i[o];
}, ae = Ml;
function gl(e) {
  return ml(e);
}
function ml(e, t) {
  const s = ns();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: i,
    patchProp: r,
    createElement: l,
    createText: o,
    createComment: f,
    setText: h,
    setElementText: a,
    parentNode: p,
    nextSibling: T,
    setScopeId: w = Ce,
    insertStaticContent: M
  } = e, I = (c, u, d, _ = null, g = null, m = null, x = void 0, y = null, v = !!u.dynamicChildren) => {
    if (c === u)
      return;
    c && !pt(c, u) && (_ = Lt(c), be(c, g, m, !0), c = null), u.patchFlag === -2 && (v = !1, u.dynamicChildren = null);
    const { type: b, ref: E, shapeFlag: S } = u;
    switch (b) {
      case fs:
        Q(c, u, d, _);
        break;
      case De:
        $(c, u, d, _);
        break;
      case xs:
        c == null && B(u, d, _, x);
        break;
      case de:
        Ft(
          c,
          u,
          d,
          _,
          g,
          m,
          x,
          y,
          v
        );
        break;
      default:
        S & 1 ? q(
          c,
          u,
          d,
          _,
          g,
          m,
          x,
          y,
          v
        ) : S & 6 ? $t(
          c,
          u,
          d,
          _,
          g,
          m,
          x,
          y,
          v
        ) : (S & 64 || S & 128) && b.process(
          c,
          u,
          d,
          _,
          g,
          m,
          x,
          y,
          v,
          at
        );
    }
    E != null && g ? xt(E, c && c.ref, m, u || c, !u) : E == null && c && c.ref != null && xt(c.ref, null, m, c, !0);
  }, Q = (c, u, d, _) => {
    if (c == null)
      n(
        u.el = o(u.children),
        d,
        _
      );
    else {
      const g = u.el = c.el;
      u.children !== c.children && h(g, u.children);
    }
  }, $ = (c, u, d, _) => {
    c == null ? n(
      u.el = f(u.children || ""),
      d,
      _
    ) : u.el = c.el;
  }, B = (c, u, d, _) => {
    [c.el, c.anchor] = M(
      c.children,
      u,
      d,
      _,
      c.el,
      c.anchor
    );
  }, k = ({ el: c, anchor: u }, d, _) => {
    let g;
    for (; c && c !== u; )
      g = T(c), n(c, d, _), c = g;
    n(u, d, _);
  }, O = ({ el: c, anchor: u }) => {
    let d;
    for (; c && c !== u; )
      d = T(c), i(c), c = d;
    i(u);
  }, q = (c, u, d, _, g, m, x, y, v) => {
    u.type === "svg" ? x = "svg" : u.type === "math" && (x = "mathml"), c == null ? Ne(
      u,
      d,
      _,
      g,
      m,
      x,
      y,
      v
    ) : Rt(
      c,
      u,
      g,
      m,
      x,
      y,
      v
    );
  }, Ne = (c, u, d, _, g, m, x, y) => {
    let v, b;
    const { props: E, shapeFlag: S, transition: C, dirs: A } = c;
    if (v = c.el = l(
      c.type,
      m,
      E && E.is,
      E
    ), S & 8 ? a(v, c.children) : S & 16 && je(
      c.children,
      v,
      null,
      _,
      g,
      vs(c, m),
      x,
      y
    ), A && Ge(c, null, _, "created"), _e(v, c, c.scopeId, x, _), E) {
      for (const U in E)
        U !== "value" && !_t(U) && r(v, U, null, E[U], m, _);
      "value" in E && r(v, "value", null, E.value, m), (b = E.onVnodeBeforeMount) && Se(b, _, c);
    }
    A && Ge(c, null, _, "beforeMount");
    const F = _l(g, C);
    F && C.beforeEnter(v), n(v, u, d), ((b = E && E.onVnodeMounted) || F || A) && ae(() => {
      b && Se(b, _, c), F && C.enter(v), A && Ge(c, null, _, "mounted");
    }, g);
  }, _e = (c, u, d, _, g) => {
    if (d && w(c, d), _)
      for (let m = 0; m < _.length; m++)
        w(c, _[m]);
    if (g) {
      let m = g.subTree;
      if (u === m || Di(m.type) && (m.ssContent === u || m.ssFallback === u)) {
        const x = g.vnode;
        _e(
          c,
          x,
          x.scopeId,
          x.slotScopeIds,
          g.parent
        );
      }
    }
  }, je = (c, u, d, _, g, m, x, y, v = 0) => {
    for (let b = v; b < c.length; b++) {
      const E = c[b] = y ? Ve(c[b]) : Te(c[b]);
      I(
        null,
        E,
        u,
        d,
        _,
        g,
        m,
        x,
        y
      );
    }
  }, Rt = (c, u, d, _, g, m, x) => {
    const y = u.el = c.el;
    let { patchFlag: v, dynamicChildren: b, dirs: E } = u;
    v |= c.patchFlag & 16;
    const S = c.props || H, C = u.props || H;
    let A;
    if (d && Je(d, !1), (A = C.onVnodeBeforeUpdate) && Se(A, d, u, c), E && Ge(u, c, d, "beforeUpdate"), d && Je(d, !0), (S.innerHTML && C.innerHTML == null || S.textContent && C.textContent == null) && a(y, ""), b ? ke(
      c.dynamicChildren,
      b,
      y,
      d,
      _,
      vs(u, g),
      m
    ) : x || j(
      c,
      u,
      y,
      null,
      d,
      _,
      vs(u, g),
      m,
      !1
    ), v > 0) {
      if (v & 16)
        ft(y, S, C, d, g);
      else if (v & 2 && S.class !== C.class && r(y, "class", null, C.class, g), v & 4 && r(y, "style", S.style, C.style, g), v & 8) {
        const F = u.dynamicProps;
        for (let U = 0; U < F.length; U++) {
          const N = F[U], re = S[N], le = C[N];
          (le !== re || N === "value") && r(y, N, re, le, g, d);
        }
      }
      v & 1 && c.children !== u.children && a(y, u.children);
    } else !x && b == null && ft(y, S, C, d, g);
    ((A = C.onVnodeUpdated) || E) && ae(() => {
      A && Se(A, d, u, c), E && Ge(u, c, d, "updated");
    }, _);
  }, ke = (c, u, d, _, g, m, x) => {
    for (let y = 0; y < u.length; y++) {
      const v = c[y], b = u[y], E = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        v.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (v.type === de || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !pt(v, b) || // - In the case of a component, it could contain anything.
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
        _,
        g,
        m,
        x,
        !0
      );
    }
  }, ft = (c, u, d, _, g) => {
    if (u !== d) {
      if (u !== H)
        for (const m in u)
          !_t(m) && !(m in d) && r(
            c,
            m,
            u[m],
            null,
            g,
            _
          );
      for (const m in d) {
        if (_t(m)) continue;
        const x = d[m], y = u[m];
        x !== y && m !== "value" && r(c, m, y, x, g, _);
      }
      "value" in d && r(c, "value", u.value, d.value, g);
    }
  }, Ft = (c, u, d, _, g, m, x, y, v) => {
    const b = u.el = c ? c.el : o(""), E = u.anchor = c ? c.anchor : o("");
    let { patchFlag: S, dynamicChildren: C, slotScopeIds: A } = u;
    A && (y = y ? y.concat(A) : A), c == null ? (n(b, d, _), n(E, d, _), je(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      d,
      E,
      g,
      m,
      x,
      y,
      v
    )) : S > 0 && S & 64 && C && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (ke(
      c.dynamicChildren,
      C,
      d,
      g,
      m,
      x,
      y
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || g && u === g.subTree) && Mi(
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
      m,
      x,
      y,
      v
    );
  }, $t = (c, u, d, _, g, m, x, y, v) => {
    u.slotScopeIds = y, c == null ? u.shapeFlag & 512 ? g.ctx.activate(
      u,
      d,
      _,
      x,
      v
    ) : us(
      u,
      d,
      _,
      g,
      m,
      x,
      v
    ) : nn(c, u, v);
  }, us = (c, u, d, _, g, m, x) => {
    const y = c.component = Hl(
      c,
      _,
      g
    );
    if (gi(c) && (y.ctx.renderer = at), Nl(y, !1, x), y.asyncDep) {
      if (g && g.registerDep(y, ee, x), !c.el) {
        const v = y.subTree = z(De);
        $(null, v, u, d), c.placeholder = v.el;
      }
    } else
      ee(
        y,
        c,
        u,
        d,
        g,
        m,
        x
      );
  }, nn = (c, u, d) => {
    const _ = u.component = c.component;
    if (Al(c, u, d))
      if (_.asyncDep && !_.asyncResolved) {
        W(_, u, d);
        return;
      } else
        _.next = u, _.update();
    else
      u.el = c.el, _.vnode = u;
  }, ee = (c, u, d, _, g, m, x) => {
    const y = () => {
      if (c.isMounted) {
        let { next: S, bu: C, u: A, parent: F, vnode: U } = c;
        {
          const ye = Ii(c);
          if (ye) {
            S && (S.el = U.el, W(c, S, x)), ye.asyncDep.then(() => {
              c.isUnmounted || y();
            });
            return;
          }
        }
        let N = S, re;
        Je(c, !1), S ? (S.el = U.el, W(c, S, x)) : S = U, C && hs(C), (re = S.props && S.props.onVnodeBeforeUpdate) && Se(re, F, S, U), Je(c, !0);
        const le = Sn(c), ve = c.subTree;
        c.subTree = le, I(
          ve,
          le,
          // parent may have changed if it's in a teleport
          p(ve.el),
          // anchor may have changed if it's in a fragment
          Lt(ve),
          c,
          g,
          m
        ), S.el = le.el, N === null && Pl(c, le.el), A && ae(A, g), (re = S.props && S.props.onVnodeUpdated) && ae(
          () => Se(re, F, S, U),
          g
        );
      } else {
        let S;
        const { el: C, props: A } = u, { bm: F, m: U, parent: N, root: re, type: le } = c, ve = rt(u);
        Je(c, !1), F && hs(F), !ve && (S = A && A.onVnodeBeforeMount) && Se(S, N, u), Je(c, !0);
        {
          re.ce && // @ts-expect-error _def is private
          re.ce._def.shadowRoot !== !1 && re.ce._injectChildStyle(le);
          const ye = c.subTree = Sn(c);
          I(
            null,
            ye,
            d,
            _,
            c,
            g,
            m
          ), u.el = ye.el;
        }
        if (U && ae(U, g), !ve && (S = A && A.onVnodeMounted)) {
          const ye = u;
          ae(
            () => Se(S, N, ye),
            g
          );
        }
        (u.shapeFlag & 256 || N && rt(N.vnode) && N.vnode.shapeFlag & 256) && c.a && ae(c.a, g), c.isMounted = !0, u = d = _ = null;
      }
    };
    c.scope.on();
    const v = c.effect = new Gn(y);
    c.scope.off();
    const b = c.update = v.run.bind(v), E = c.job = v.runIfDirty.bind(v);
    E.i = c, E.id = c.uid, v.scheduler = () => Xs(E), Je(c, !0), b();
  }, W = (c, u, d) => {
    u.component = c;
    const _ = c.vnode.props;
    c.vnode = u, c.next = null, ul(c, u.props, _, d), pl(c, u.children, d), Fe(), hn(c), $e();
  }, j = (c, u, d, _, g, m, x, y, v = !1) => {
    const b = c && c.children, E = c ? c.shapeFlag : 0, S = u.children, { patchFlag: C, shapeFlag: A } = u;
    if (C > 0) {
      if (C & 128) {
        Dt(
          b,
          S,
          d,
          _,
          g,
          m,
          x,
          y,
          v
        );
        return;
      } else if (C & 256) {
        ze(
          b,
          S,
          d,
          _,
          g,
          m,
          x,
          y,
          v
        );
        return;
      }
    }
    A & 8 ? (E & 16 && ut(b, g, m), S !== b && a(d, S)) : E & 16 ? A & 16 ? Dt(
      b,
      S,
      d,
      _,
      g,
      m,
      x,
      y,
      v
    ) : ut(b, g, m, !0) : (E & 8 && a(d, ""), A & 16 && je(
      S,
      d,
      _,
      g,
      m,
      x,
      y,
      v
    ));
  }, ze = (c, u, d, _, g, m, x, y, v) => {
    c = c || st, u = u || st;
    const b = c.length, E = u.length, S = Math.min(b, E);
    let C;
    for (C = 0; C < S; C++) {
      const A = u[C] = v ? Ve(u[C]) : Te(u[C]);
      I(
        c[C],
        A,
        d,
        null,
        g,
        m,
        x,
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
      S
    ) : je(
      u,
      d,
      _,
      g,
      m,
      x,
      y,
      v,
      S
    );
  }, Dt = (c, u, d, _, g, m, x, y, v) => {
    let b = 0;
    const E = u.length;
    let S = c.length - 1, C = E - 1;
    for (; b <= S && b <= C; ) {
      const A = c[b], F = u[b] = v ? Ve(u[b]) : Te(u[b]);
      if (pt(A, F))
        I(
          A,
          F,
          d,
          null,
          g,
          m,
          x,
          y,
          v
        );
      else
        break;
      b++;
    }
    for (; b <= S && b <= C; ) {
      const A = c[S], F = u[C] = v ? Ve(u[C]) : Te(u[C]);
      if (pt(A, F))
        I(
          A,
          F,
          d,
          null,
          g,
          m,
          x,
          y,
          v
        );
      else
        break;
      S--, C--;
    }
    if (b > S) {
      if (b <= C) {
        const A = C + 1, F = A < E ? u[A].el : _;
        for (; b <= C; )
          I(
            null,
            u[b] = v ? Ve(u[b]) : Te(u[b]),
            d,
            F,
            g,
            m,
            x,
            y,
            v
          ), b++;
      }
    } else if (b > C)
      for (; b <= S; )
        be(c[b], g, m, !0), b++;
    else {
      const A = b, F = b, U = /* @__PURE__ */ new Map();
      for (b = F; b <= C; b++) {
        const ue = u[b] = v ? Ve(u[b]) : Te(u[b]);
        ue.key != null && U.set(ue.key, b);
      }
      let N, re = 0;
      const le = C - F + 1;
      let ve = !1, ye = 0;
      const dt = new Array(le);
      for (b = 0; b < le; b++) dt[b] = 0;
      for (b = A; b <= S; b++) {
        const ue = c[b];
        if (re >= le) {
          be(ue, g, m, !0);
          continue;
        }
        let xe;
        if (ue.key != null)
          xe = U.get(ue.key);
        else
          for (N = F; N <= C; N++)
            if (dt[N - F] === 0 && pt(ue, u[N])) {
              xe = N;
              break;
            }
        xe === void 0 ? be(ue, g, m, !0) : (dt[xe - F] = b + 1, xe >= ye ? ye = xe : ve = !0, I(
          ue,
          u[xe],
          d,
          null,
          g,
          m,
          x,
          y,
          v
        ), re++);
      }
      const on = ve ? bl(dt) : st;
      for (N = on.length - 1, b = le - 1; b >= 0; b--) {
        const ue = F + b, xe = u[ue], cn = u[ue + 1], fn = ue + 1 < E ? (
          // #13559, fallback to el placeholder for unresolved async component
          cn.el || cn.placeholder
        ) : _;
        dt[b] === 0 ? I(
          null,
          xe,
          d,
          fn,
          g,
          m,
          x,
          y,
          v
        ) : ve && (N < 0 || b !== on[N] ? qe(xe, d, fn, 2) : N--);
      }
    }
  }, qe = (c, u, d, _, g = null) => {
    const { el: m, type: x, transition: y, children: v, shapeFlag: b } = c;
    if (b & 6) {
      qe(c.component.subTree, u, d, _);
      return;
    }
    if (b & 128) {
      c.suspense.move(u, d, _);
      return;
    }
    if (b & 64) {
      x.move(c, u, d, at);
      return;
    }
    if (x === de) {
      n(m, u, d);
      for (let S = 0; S < v.length; S++)
        qe(v[S], u, d, _);
      n(c.anchor, u, d);
      return;
    }
    if (x === xs) {
      k(c, u, d);
      return;
    }
    if (_ !== 2 && b & 1 && y)
      if (_ === 0)
        y.beforeEnter(m), n(m, u, d), ae(() => y.enter(m), g);
      else {
        const { leave: S, delayLeave: C, afterLeave: A } = y, F = () => {
          c.ctx.isUnmounted ? i(m) : n(m, u, d);
        }, U = () => {
          m._isLeaving && m[Ur](
            !0
            /* cancelled */
          ), S(m, () => {
            F(), A && A();
          });
        };
        C ? C(m, F, U) : U();
      }
    else
      n(m, u, d);
  }, be = (c, u, d, _ = !1, g = !1) => {
    const {
      type: m,
      props: x,
      ref: y,
      children: v,
      dynamicChildren: b,
      shapeFlag: E,
      patchFlag: S,
      dirs: C,
      cacheIndex: A
    } = c;
    if (S === -2 && (g = !1), y != null && (Fe(), xt(y, null, d, c, !0), $e()), A != null && (u.renderCache[A] = void 0), E & 256) {
      u.ctx.deactivate(c);
      return;
    }
    const F = E & 1 && C, U = !rt(c);
    let N;
    if (U && (N = x && x.onVnodeBeforeUnmount) && Se(N, u, c), E & 6)
      ki(c.component, d, _);
    else {
      if (E & 128) {
        c.suspense.unmount(d, _);
        return;
      }
      F && Ge(c, null, u, "beforeUnmount"), E & 64 ? c.type.remove(
        c,
        u,
        d,
        at,
        _
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (m !== de || S > 0 && S & 64) ? ut(
        b,
        u,
        d,
        !1,
        !0
      ) : (m === de && S & 384 || !g && E & 16) && ut(v, u, d), _ && rn(c);
    }
    (U && (N = x && x.onVnodeUnmounted) || F) && ae(() => {
      N && Se(N, u, c), F && Ge(c, null, u, "unmounted");
    }, d);
  }, rn = (c) => {
    const { type: u, el: d, anchor: _, transition: g } = c;
    if (u === de) {
      Wi(d, _);
      return;
    }
    if (u === xs) {
      O(c);
      return;
    }
    const m = () => {
      i(d), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (c.shapeFlag & 1 && g && !g.persisted) {
      const { leave: x, delayLeave: y } = g, v = () => x(d, m);
      y ? y(c.el, m, v) : v();
    } else
      m();
  }, Wi = (c, u) => {
    let d;
    for (; c !== u; )
      d = T(c), i(c), c = d;
    i(u);
  }, ki = (c, u, d) => {
    const { bum: _, scope: g, job: m, subTree: x, um: y, m: v, a: b } = c;
    yn(v), yn(b), _ && hs(_), g.stop(), m && (m.flags |= 8, be(x, c, u, d)), y && ae(y, u), ae(() => {
      c.isUnmounted = !0;
    }, u);
  }, ut = (c, u, d, _ = !1, g = !1, m = 0) => {
    for (let x = m; x < c.length; x++)
      be(c[x], u, d, _, g);
  }, Lt = (c) => {
    if (c.shapeFlag & 6)
      return Lt(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const u = T(c.anchor || c.el), d = u && u[Nr];
    return d ? T(d) : u;
  };
  let as = !1;
  const ln = (c, u, d) => {
    c == null ? u._vnode && be(u._vnode, null, null, !0) : I(
      u._vnode || null,
      c,
      u,
      null,
      null,
      null,
      d
    ), u._vnode = c, as || (as = !0, hn(), ai(), as = !1);
  }, at = {
    p: I,
    um: be,
    m: qe,
    r: rn,
    mt: us,
    mc: je,
    pc: j,
    pbc: ke,
    n: Lt,
    o: e
  };
  return {
    render: ln,
    hydrate: void 0,
    createApp: ol(ln)
  };
}
function vs({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Je({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function _l(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Mi(e, t, s = !1) {
  const n = e.children, i = t.children;
  if (P(n) && P(i))
    for (let r = 0; r < n.length; r++) {
      const l = n[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = Ve(i[r]), o.el = l.el), !s && o.patchFlag !== -2 && Mi(l, o)), o.type === fs && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = l.el), o.type === De && !o.el && (o.el = l.el);
    }
}
function bl(e) {
  const t = e.slice(), s = [0];
  let n, i, r, l, o;
  const f = e.length;
  for (n = 0; n < f; n++) {
    const h = e[n];
    if (h !== 0) {
      if (i = s[s.length - 1], e[i] < h) {
        t[n] = i, s.push(n);
        continue;
      }
      for (r = 0, l = s.length - 1; r < l; )
        o = r + l >> 1, e[s[o]] < h ? r = o + 1 : l = o;
      h < e[s[r]] && (r > 0 && (t[n] = s[r - 1]), s[r] = n);
    }
  }
  for (r = s.length, l = s[r - 1]; r-- > 0; )
    s[r] = l, l = t[l];
  return s;
}
function Ii(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ii(t);
}
function yn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const vl = Symbol.for("v-scx"), yl = () => Vt(vl);
function xl(e, t) {
  return os(e, null, t);
}
function Sl(e, t) {
  return os(
    e,
    null,
    { flush: "sync" }
  );
}
function ys(e, t, s) {
  return os(e, t, s);
}
function os(e, t, s = H) {
  const { immediate: n, deep: i, flush: r, once: l } = s, o = Z({}, s), f = t && n || !t && r !== "post";
  let h;
  if (Pt) {
    if (r === "sync") {
      const w = yl();
      h = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!f) {
      const w = () => {
      };
      return w.stop = Ce, w.resume = Ce, w.pause = Ce, w;
    }
  }
  const a = ie;
  o.call = (w, M, I) => Ee(w, a, M, I);
  let p = !1;
  r === "post" ? o.scheduler = (w) => {
    ae(w, a && a.suspense);
  } : r !== "sync" && (p = !0, o.scheduler = (w, M) => {
    M ? w() : Xs(w);
  }), o.augmentJob = (w) => {
    t && (w.flags |= 4), p && (w.flags |= 2, a && (w.id = a.uid, w.i = a));
  };
  const T = Fr(e, t, o);
  return Pt && (h ? h.push(T) : f && T()), T;
}
function wl(e, t, s) {
  const n = this.proxy, i = J(e) ? e.includes(".") ? Ri(n, e) : () => n[e] : e.bind(n, n);
  let r;
  R(t) ? r = t : (r = t.handler, s = t);
  const l = It(this), o = os(i, r.bind(n), s);
  return l(), o;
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
function xn(e, t, s = H) {
  const n = ji(), i = Re(t), r = We(t), l = Fi(e, i), o = Pr((f, h) => {
    let a, p = H, T;
    return Sl(() => {
      const w = e[i];
      ce(a, w) && (a = w, h());
    }), {
      get() {
        return f(), s.get ? s.get(a) : a;
      },
      set(w) {
        const M = s.set ? s.set(w) : w;
        if (!ce(M, a) && !(p !== H && ce(w, p)))
          return;
        const I = n.vnode.props;
        I && // check if parent has passed v-model
        (t in I || i in I || r in I) && (`onUpdate:${t}` in I || `onUpdate:${i}` in I || `onUpdate:${r}` in I) || (a = w, h()), n.emit(`update:${t}`, M), ce(w, M) && ce(w, p) && !ce(M, T) && h(), p = w, T = M;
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
const Fi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Re(t)}Modifiers`] || e[`${We(t)}Modifiers`];
function Tl(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || H;
  let i = s;
  const r = t.startsWith("update:"), l = r && Fi(n, t.slice(7));
  l && (l.trim && (i = s.map((a) => J(a) ? a.trim() : a)), l.number && (i = s.map(Yi)));
  let o, f = n[o = ds(t)] || // also try camelCase event handler (#2249)
  n[o = ds(Re(t))];
  !f && r && (f = n[o = ds(We(t))]), f && Ee(
    f,
    e,
    6,
    i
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
      i
    );
  }
}
const Cl = /* @__PURE__ */ new WeakMap();
function $i(e, t, s = !1) {
  const n = s ? Cl : t.emitsCache, i = n.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {}, o = !1;
  if (!R(e)) {
    const f = (h) => {
      const a = $i(h, t, !0);
      a && (o = !0, Z(l, a));
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  return !r && !o ? (K(e) && n.set(e, null), null) : (P(r) ? r.forEach((f) => l[f] = null) : Z(l, r), K(e) && n.set(e, l), l);
}
function cs(e, t) {
  return !e || !es(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), L(e, t[0].toLowerCase() + t.slice(1)) || L(e, We(t)) || L(e, t));
}
function Sn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: i,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: f,
    render: h,
    renderCache: a,
    props: p,
    data: T,
    setupState: w,
    ctx: M,
    inheritAttrs: I
  } = e, Q = zt(e);
  let $, B;
  try {
    if (s.shapeFlag & 4) {
      const O = i || n, q = O;
      $ = Te(
        h.call(
          q,
          O,
          a,
          p,
          w,
          T,
          M
        )
      ), B = o;
    } else {
      const O = t;
      $ = Te(
        O.length > 1 ? O(
          p,
          { attrs: o, slots: l, emit: f }
        ) : O(
          p,
          null
        )
      ), B = t.props ? o : El(o);
    }
  } catch (O) {
    wt.length = 0, rs(O, e, 1), $ = z(De);
  }
  let k = $;
  if (B && I !== !1) {
    const O = Object.keys(B), { shapeFlag: q } = k;
    O.length && q & 7 && (r && O.some(js) && (B = Ol(
      B,
      r
    )), k = ot(k, B, !1, !0));
  }
  return s.dirs && (k = ot(k, null, !1, !0), k.dirs = k.dirs ? k.dirs.concat(s.dirs) : s.dirs), s.transition && Zs(k, s.transition), $ = k, zt(Q), $;
}
const El = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || es(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, Ol = (e, t) => {
  const s = {};
  for (const n in e)
    (!js(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function Al(e, t, s) {
  const { props: n, children: i, component: r } = e, { props: l, children: o, patchFlag: f } = t, h = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && f >= 0) {
    if (f & 1024)
      return !0;
    if (f & 16)
      return n ? wn(n, l, h) : !!l;
    if (f & 8) {
      const a = t.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        const T = a[p];
        if (l[T] !== n[T] && !cs(h, T))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? wn(n, l, h) : !0 : !!l;
  return !1;
}
function wn(e, t, s) {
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
function Pl({ vnode: e, parent: t }, s) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
}
const Di = (e) => e.__isSuspense;
function Ml(e, t) {
  t && t.pendingBranch ? P(e) ? t.effects.push(...e) : t.effects.push(e) : Hr(e);
}
const de = Symbol.for("v-fgt"), fs = Symbol.for("v-txt"), De = Symbol.for("v-cmt"), xs = Symbol.for("v-stc"), wt = [];
let he = null;
function pe(e = !1) {
  wt.push(he = e ? null : []);
}
function Il() {
  wt.pop(), he = wt[wt.length - 1] || null;
}
let Ot = 1;
function Yt(e, t = !1) {
  Ot += e, e < 0 && he && t && (he.hasOnce = !0);
}
function Li(e) {
  return e.dynamicChildren = Ot > 0 ? he || st : null, Il(), Ot > 0 && he && he.push(e), e;
}
function Ie(e, t, s, n, i, r) {
  return Li(
    G(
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
function Xt(e, t, s, n, i) {
  return Li(
    z(
      e,
      t,
      s,
      n,
      i,
      !0
    )
  );
}
function At(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function pt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Hi = ({ key: e }) => e ?? null, Bt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? J(e) || X(e) || R(e) ? { i: fe, r: e, k: t, f: !!s } : e : null);
function G(e, t = null, s = null, n = 0, i = null, r = e === de ? 0 : 1, l = !1, o = !1) {
  const f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Hi(t),
    ref: t && Bt(t),
    scopeId: hi,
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
    ctx: fe
  };
  return o ? (tn(f, s), r & 128 && e.normalize(f)) : s && (f.shapeFlag |= J(s) ? 8 : 16), Ot > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  he && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (f.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  f.patchFlag !== 32 && he.push(f), f;
}
const z = Rl;
function Rl(e, t = null, s = null, n = 0, i = null, r = !1) {
  if ((!e || e === Qr) && (e = De), At(e)) {
    const o = ot(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && tn(o, s), Ot > 0 && !r && he && (o.shapeFlag & 6 ? he[he.indexOf(e)] = o : he.push(o)), o.patchFlag = -2, o;
  }
  if (Bl(e) && (e = e.__vccOpts), t) {
    t = Fl(t);
    let { class: o, style: f } = t;
    o && !J(o) && (t.class = ct(o)), K(f) && (Ys(f) && !P(f) && (f = Z({}, f)), t.style = Bs(f));
  }
  const l = J(e) ? 1 : Di(e) ? 128 : jr(e) ? 64 : K(e) ? 4 : R(e) ? 2 : 0;
  return G(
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
function Fl(e) {
  return e ? Ys(e) || Ti(e) ? Z({}, e) : e : null;
}
function ot(e, t, s = !1, n = !1) {
  const { props: i, ref: r, patchFlag: l, children: o, transition: f } = e, h = t ? $l(i || {}, t) : i, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && Hi(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && r ? P(r) ? r.concat(Bt(t)) : [r, Bt(t)] : Bt(t)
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
    ssContent: e.ssContent && ot(e.ssContent),
    ssFallback: e.ssFallback && ot(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return f && n && Zs(
    a,
    f.clone(a)
  ), a;
}
function Ni(e = " ", t = 0) {
  return z(fs, null, e, t);
}
function Ds(e = "", t = !1) {
  return t ? (pe(), Xt(De, null, e)) : z(De, null, e);
}
function Te(e) {
  return e == null || typeof e == "boolean" ? z(De) : P(e) ? z(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : At(e) ? Ve(e) : z(fs, null, String(e));
}
function Ve(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ot(e);
}
function tn(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (P(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), tn(e, i()), i._c && (i._d = !0));
      return;
    } else {
      s = 32;
      const i = t._;
      !i && !Ti(t) ? t._ctx = fe : i === 3 && fe && (fe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else R(t) ? (t = { default: t, _ctx: fe }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [Ni(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function $l(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const i in n)
      if (i === "class")
        t.class !== n.class && (t.class = ct([t.class, n.class]));
      else if (i === "style")
        t.style = Bs([t.style, n.style]);
      else if (es(i)) {
        const r = t[i], l = n[i];
        l && r !== l && !(P(r) && r.includes(l)) && (t[i] = r ? [].concat(r, l) : l);
      } else i !== "" && (t[i] = n[i]);
  }
  return t;
}
function Se(e, t, s, n = null) {
  Ee(e, t, 7, [
    s,
    n
  ]);
}
const Dl = xi();
let Ll = 0;
function Hl(e, t, s) {
  const n = e.type, i = (t ? t.appContext : e.appContext) || Dl, r = {
    uid: Ll++,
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
    scope: new nr(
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
    emitsOptions: $i(n, i),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Tl.bind(null, r), e.ce && e.ce(r), r;
}
let ie = null;
const ji = () => ie || fe;
let Zt, Ls;
{
  const e = ns(), t = (s, n) => {
    let i;
    return (i = e[s]) || (i = e[s] = []), i.push(n), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Zt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => ie = s
  ), Ls = t(
    "__VUE_SSR_SETTERS__",
    (s) => Pt = s
  );
}
const It = (e) => {
  const t = ie;
  return Zt(e), e.scope.on(), () => {
    e.scope.off(), Zt(t);
  };
}, Tn = () => {
  ie && ie.scope.off(), Zt(null);
};
function Ui(e) {
  return e.vnode.shapeFlag & 4;
}
let Pt = !1;
function Nl(e, t = !1, s = !1) {
  t && Ls(t);
  const { props: n, children: i } = e.vnode, r = Ui(e);
  fl(e, n, r, t), hl(e, i, s || t);
  const l = r ? jl(e, t) : void 0;
  return t && Ls(!1), l;
}
function jl(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, el);
  const { setup: n } = s;
  if (n) {
    Fe();
    const i = e.setupContext = n.length > 1 ? Vl(e) : null, r = It(e), l = Mt(
      n,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = Un(l);
    if ($e(), r(), (o || e.sp) && !rt(e) && pi(e), o) {
      if (l.then(Tn, Tn), t)
        return l.then((f) => {
          Cn(e, f);
        }).catch((f) => {
          rs(f, e, 0);
        });
      e.asyncDep = l;
    } else
      Cn(e, l);
  } else
    Vi(e);
}
function Cn(e, t, s) {
  R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : K(t) && (e.setupState = ci(t)), Vi(e);
}
function Vi(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || Ce);
  {
    const i = It(e);
    Fe();
    try {
      tl(e);
    } finally {
      $e(), i();
    }
  }
}
const Ul = {
  get(e, t) {
    return Y(e, "get", ""), e[t];
  }
};
function Vl(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ul),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function sn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ci(Tr(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in St)
        return St[s](e);
    },
    has(t, s) {
      return s in t || s in St;
    }
  })) : e.proxy;
}
function Bl(e) {
  return R(e) && "__vccOpts" in e;
}
const Kl = (e, t) => Ir(e, t, Pt);
function Ss(e, t, s) {
  try {
    Yt(-1);
    const n = arguments.length;
    return n === 2 ? K(t) && !P(t) ? At(t) ? z(e, null, [t]) : z(e, t) : z(e, null, t) : (n > 3 ? s = Array.prototype.slice.call(arguments, 2) : n === 3 && At(s) && (s = [s]), z(e, t, s));
  } finally {
    Yt(1);
  }
}
const Wl = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Hs;
const En = typeof window < "u" && window.trustedTypes;
if (En)
  try {
    Hs = /* @__PURE__ */ En.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Bi = Hs ? (e) => Hs.createHTML(e) : (e) => e, kl = "http://www.w3.org/2000/svg", zl = "http://www.w3.org/1998/Math/MathML", Ae = typeof document < "u" ? document : null, On = Ae && /* @__PURE__ */ Ae.createElement("template"), ql = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const i = t === "svg" ? Ae.createElementNS(kl, e) : t === "mathml" ? Ae.createElementNS(zl, e) : s ? Ae.createElement(e, { is: s }) : Ae.createElement(e);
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
    const l = s ? s.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), s), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      On.innerHTML = Bi(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = On.content;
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
}, Gl = Symbol("_vtc");
function Jl(e, t, s) {
  const n = e[Gl];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const An = Symbol("_vod"), Yl = Symbol("_vsh"), Xl = Symbol(""), Zl = /(?:^|;)\s*display\s*:/;
function Ql(e, t, s) {
  const n = e.style, i = J(s);
  let r = !1;
  if (s && !i) {
    if (t)
      if (J(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && Kt(n, o, "");
        }
      else
        for (const l in t)
          s[l] == null && Kt(n, l, "");
    for (const l in s)
      l === "display" && (r = !0), Kt(n, l, s[l]);
  } else if (i) {
    if (t !== s) {
      const l = n[Xl];
      l && (s += ";" + l), n.cssText = s, r = Zl.test(s);
    }
  } else t && e.removeAttribute("style");
  An in e && (e[An] = r ? n.display : "", e[Yl] && (n.display = "none"));
}
const Pn = /\s*!important$/;
function Kt(e, t, s) {
  if (P(s))
    s.forEach((n) => Kt(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = eo(e, t);
    Pn.test(s) ? e.setProperty(
      We(n),
      s.replace(Pn, ""),
      "important"
    ) : e[n] = s;
  }
}
const Mn = ["Webkit", "Moz", "ms"], ws = {};
function eo(e, t) {
  const s = ws[t];
  if (s)
    return s;
  let n = Re(t);
  if (n !== "filter" && n in e)
    return ws[t] = n;
  n = Kn(n);
  for (let i = 0; i < Mn.length; i++) {
    const r = Mn[i] + n;
    if (r in e)
      return ws[t] = r;
  }
  return t;
}
const In = "http://www.w3.org/1999/xlink";
function Rn(e, t, s, n, i, r = sr(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(In, t.slice(6, t.length)) : e.setAttributeNS(In, t, s) : s == null || r && !kn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Le(s) ? String(s) : s
  );
}
function Fn(e, t, s, n, i) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Bi(s) : s);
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
    o === "boolean" ? s = kn(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(i || t);
}
function to(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function so(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const $n = Symbol("_vei");
function no(e, t, s, n, i = null) {
  const r = e[$n] || (e[$n] = {}), l = r[t];
  if (n && l)
    l.value = n;
  else {
    const [o, f] = io(t);
    if (n) {
      const h = r[t] = oo(
        n,
        i
      );
      to(e, o, h, f);
    } else l && (so(e, o, l, f), r[t] = void 0);
  }
}
const Dn = /(?:Once|Passive|Capture)$/;
function io(e) {
  let t;
  if (Dn.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Dn); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : We(e.slice(2)), t];
}
let Ts = 0;
const ro = /* @__PURE__ */ Promise.resolve(), lo = () => Ts || (ro.then(() => Ts = 0), Ts = Date.now());
function oo(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    Ee(
      co(n, s.value),
      t,
      5,
      [n]
    );
  };
  return s.value = e, s.attached = lo(), s;
}
function co(e, t) {
  if (P(t)) {
    const s = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      s.call(e), e._stopped = !0;
    }, t.map(
      (n) => (i) => !i._stopped && n && n(i)
    );
  } else
    return t;
}
const Ln = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fo = (e, t, s, n, i, r) => {
  const l = i === "svg";
  t === "class" ? Jl(e, n, l) : t === "style" ? Ql(e, s, n) : es(t) ? js(t) || no(e, t, s, n, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : uo(e, t, n, l)) ? (Fn(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Rn(e, t, n, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !J(n)) ? Fn(e, Re(t), n, r, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Rn(e, t, n, l));
};
function uo(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ln(t) && R(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Ln(t) && J(s) ? !1 : t in e;
}
const ao = /* @__PURE__ */ Z({ patchProp: fo }, ql);
let Hn;
function ho() {
  return Hn || (Hn = gl(ao));
}
const po = ((...e) => {
  const t = ho().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const i = mo(n);
    if (!i) return;
    const r = t._component;
    !R(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = s(i, !1, go(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function go(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function mo(e) {
  return J(e) ? document.querySelector(e) : e;
}
const Ki = ({ items: e, label: t = "مسیر صفحه" }) => Ss(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: s, href: n }, i) => i === e.length - 1 ? Ss("span", { "aria-current": "page" }, s) : Ss("a", { href: n }, s)
  )
);
Ki.props = ["items", "label"];
const _o = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], bo = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, vo = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: "primary" },
    variant: { default: "solid" },
    size: { default: "md" },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, s) => (pe(), Ie("button", {
      type: e.type,
      class: ct(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (pe(), Ie("span", bo)) : tt(t.$slots, "icon", { key: 1 }),
      tt(t.$slots, "default")
    ], 10, _o));
  }
}, yo = ["width", "height"], xo = ["innerHTML"], So = ["href"], Qt = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (s, n) => (pe(), Ie("svg", {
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
      Pe(t) ? (pe(), Ie("g", {
        key: 0,
        innerHTML: Pe(t)[e.name]
      }, null, 8, xo)) : (pe(), Ie("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, So))
    ], 8, yo));
  }
}, wo = { class: "between" }, To = { class: "row" }, Co = ["href"], Eo = { class: "row" }, Oo = ["aria-label", "aria-pressed"], Ao = { class: "between catalog-top" }, Po = { key: 0 }, Mo = ["aria-label", "aria-expanded"], Io = {
  __name: "Frame",
  props: /* @__PURE__ */ gn({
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
  emits: /* @__PURE__ */ gn(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = xn(e, "dark"), s = xn(e, "rail");
    return (n, i) => (pe(), Ie(de, null, [
      G("header", null, [
        G("div", wo, [
          G("div", To, [
            G("a", {
              class: "brand",
              href: e.home
            }, Ke(e.brand), 9, Co),
            i[2] || (i[2] = G("span", { class: "divider" }, null, -1)),
            G("strong", null, Ke(e.title), 1),
            tt(n.$slots, "version")
          ]),
          G("div", Eo, [
            tt(n.$slots, "actions"),
            G("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: i[0] || (i[0] = (r) => t.value = !t.value)
            }, [
              z(Qt, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, Oo)
          ])
        ])
      ]),
      G("div", {
        class: ct(["layout", { rail: s.value }])
      }, [
        G("aside", null, [
          G("div", Ao, [
            s.value ? Ds("", !0) : (pe(), Ie("b", Po, Ke(e.menu), 1)),
            G("button", {
              "aria-label": s.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !s.value,
              onClick: i[1] || (i[1] = (r) => {
                s.value = !s.value, n.$emit("toggle");
              })
            }, [
              z(Qt, {
                name: "panel-right",
                size: 18
              })
            ], 8, Mo)
          ]),
          tt(n.$slots, "navigation")
        ]),
        G("main", null, [
          tt(n.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, Ro = {
  key: 0,
  role: "alert"
}, Fo = ["aria-label", "title"], $o = { key: 0 }, Do = { class: "heading" }, Lo = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", s = (h, a) => t ? h : a, n = s("پیشخوان", "Dashboard"), i = jt(localStorage.getItem("admin-theme") === "dark"), r = jt(!1), l = jt(!1), o = jt(!1);
    xl(() => {
      document.body.classList.toggle("dark", i.value), localStorage.setItem("admin-theme", i.value ? "dark" : "light");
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
    return (h, a) => (pe(), Xt(Io, {
      dark: i.value,
      "onUpdate:dark": a[0] || (a[0] = (p) => i.value = p),
      rail: r.value,
      "onUpdate:rail": a[1] || (a[1] = (p) => r.value = p),
      home: "/admin",
      brand: s("کاروانک", "Carvanak"),
      title: s("پنل مدیریت", "Administration"),
      menu: s("فهرست مدیریت", "Navigation"),
      "light-label": s("حالت روشن", "Light mode"),
      "dark-label": s("حالت تاریک", "Dark mode"),
      "expand-label": s("باز کردن فهرست", "Expand navigation"),
      "collapse-label": s("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: gt(() => [
        o.value ? (pe(), Ie("span", Ro, Ke(s("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Ds("", !0),
        z(vo, {
          class: "guide",
          tone: "danger",
          variant: "ghost",
          size: "sm",
          disabled: l.value,
          onClick: f
        }, {
          default: gt(() => [
            z(Qt, { name: "log-out" }),
            Ni(Ke(s("خروج", "Sign out")), 1)
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      navigation: gt(() => [
        G("nav", {
          class: ct(r.value ? "mini-nav" : "catalog-nav")
        }, [
          G("a", {
            href: "/admin",
            "aria-current": "page",
            "aria-label": Pe(n),
            title: Pe(n)
          }, [
            z(Qt, {
              name: "layout-dashboard",
              size: 17
            }),
            r.value ? Ds("", !0) : (pe(), Ie("span", $o, Ke(Pe(n)), 1))
          ], 8, Fo)
        ], 2)
      ]),
      default: gt(() => [
        G("div", Do, [
          G("h1", null, Ke(Pe(n)), 1)
        ]),
        z(Pe(Ki), {
          label: s("مسیر صفحه", "Breadcrumb"),
          items: [
            { text: s("پنل مدیریت", "Administration"), href: "/admin" },
            { text: Pe(n) }
          ]
        }, null, 8, ["label", "items"])
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
};
po(Lo).mount("#lab");
