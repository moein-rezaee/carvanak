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
const H = {}, tt = [], Ce = () => {
}, Nn = () => !1, es = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), js = (e) => e.startsWith("onUpdate:"), Z = Object.assign, Us = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, qr = Object.prototype.hasOwnProperty, L = (e, t) => qr.call(e, t), P = Array.isArray, st = (e) => ts(e) === "[object Map]", jn = (e) => ts(e) === "[object Set]", R = (e) => typeof e == "function", J = (e) => typeof e == "string", De = (e) => typeof e == "symbol", K = (e) => e !== null && typeof e == "object", Un = (e) => (K(e) || R(e)) && R(e.then) && R(e.catch), Vn = Object.prototype.toString, ts = (e) => Vn.call(e), zr = (e) => ts(e).slice(8, -1), Bn = (e) => ts(e) === "[object Object]", Vs = (e) => J(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, pt = /* @__PURE__ */ Ns(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ss = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((s) => t[s] || (t[s] = e(s)));
}, Gr = /-\w/g, Ie = ss(
  (e) => e.replace(Gr, (t) => t.slice(1).toUpperCase())
), Jr = /\B([A-Z])/g, Ke = ss(
  (e) => e.replace(Jr, "-$1").toLowerCase()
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
}, Yr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let un;
const ns = () => un || (un = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Bs(e) {
  if (P(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = J(n) ? ei(n) : Bs(n);
      if (r)
        for (const i in r)
          t[i] = r[i];
    }
    return t;
  } else if (J(e) || K(e))
    return e;
}
const Xr = /;(?![^(]*\))/g, Zr = /:([^]+)/, Qr = /\/\*[^]*?\*\//g;
function ei(e) {
  const t = {};
  return e.replace(Qr, "").split(Xr).forEach((s) => {
    if (s) {
      const n = s.split(Zr);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Ot(e) {
  let t = "";
  if (J(e))
    t = e;
  else if (P(e))
    for (let s = 0; s < e.length; s++) {
      const n = Ot(e[s]);
      n && (t += n + " ");
    }
  else if (K(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const ti = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", si = /* @__PURE__ */ Ns(ti);
function kn(e) {
  return !!e || e === "";
}
const qn = (e) => !!(e && e.__v_isRef === !0), Be = (e) => J(e) ? e : e == null ? "" : P(e) || K(e) && (e.toString === Vn || !R(e.toString)) ? qn(e) ? Be(e.value) : JSON.stringify(e, zn, 2) : String(e), zn = (e, t) => qn(t) ? zn(e, t.value) : st(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], i) => (s[ps(n, i) + " =>"] = r, s),
    {}
  )
} : jn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => ps(s))
} : De(t) ? ps(t) : K(t) && !P(t) && !Bn(t) ? String(t) : t, ps = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    De(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let oe;
class ni {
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
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function ri() {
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
    const t = V, s = pe;
    V = this, pe = !0;
    try {
      return this.fn();
    } finally {
      Zn(this), V = t, pe = s, this.flags &= -3;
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
let Jn = 0, gt, _t;
function Yn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = _t, _t = e;
    return;
  }
  e.next = gt, gt = e;
}
function Ks() {
  Jn++;
}
function Ws() {
  if (--Jn > 0)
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
function Xn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Zn(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), ks(n), ii(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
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
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === xt) || (e.globalVersion = xt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Cs(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = V, n = pe;
  V = e, pe = !0;
  try {
    Xn(e);
    const r = e.fn(e._value);
    (t.version === 0 || ce(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    V = s, pe = n, Zn(e), e.flags &= -3;
  }
}
function ks(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep)
      ks(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function ii(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let pe = !0;
const er = [];
function Re() {
  er.push(pe), pe = !1;
}
function Fe() {
  const e = er.pop();
  pe = e === void 0 ? !0 : e;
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
let xt = 0;
class li {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class rs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!V || !pe || V === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== V)
      s = this.activeLink = new li(V, this), V.deps ? (s.prevDep = V.depsTail, V.depsTail.nextDep = s, V.depsTail = s) : V.deps = V.depsTail = s, tr(s);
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
    Ks();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ws();
    }
  }
}
function tr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        tr(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const Es = /* @__PURE__ */ new WeakMap(), Ye = Symbol(
  ""
), Os = Symbol(
  ""
), St = Symbol(
  ""
);
function Y(e, t, s) {
  if (pe && V) {
    let n = Es.get(e);
    n || Es.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new rs()), r.map = n, r.key = s), r.track();
  }
}
function Me(e, t, s, n, r, i) {
  const l = Es.get(e);
  if (!l) {
    xt++;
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
        (T === "length" || T === St || !De(T) && T >= a) && o(p);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), h && o(l.get(St)), t) {
        case "add":
          f ? h && o(l.get("length")) : (o(l.get(Ye)), st(e) && o(l.get(Os)));
          break;
        case "delete":
          f || (o(l.get(Ye)), st(e) && o(l.get(Os)));
          break;
        case "set":
          st(e) && o(l.get(Ye));
          break;
      }
  }
  Ws();
}
function Qe(e) {
  const t = D(e);
  return t === e ? t : (Y(t, "iterate", St), ge(e) ? t : t.map(se));
}
function qs(e) {
  return Y(e = D(e), "iterate", St), e;
}
const oi = {
  __proto__: null,
  [Symbol.iterator]() {
    return _s(this, Symbol.iterator, se);
  },
  concat(...e) {
    return Qe(this).concat(
      ...e.map((t) => P(t) ? Qe(t) : t)
    );
  },
  entries() {
    return _s(this, "entries", (e) => (e[1] = se(e[1]), e));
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
    return ms(this, "includes", e);
  },
  indexOf(...e) {
    return ms(this, "indexOf", e);
  },
  join(e) {
    return Qe(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ms(this, "lastIndexOf", e);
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
    return dn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return dn(this, "reduceRight", e, t);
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
    return _s(this, "values", se);
  }
};
function _s(e, t, s) {
  const n = qs(e), r = n[t]();
  return n !== e && !ge(e) && (r._next = r.next, r.next = () => {
    const i = r._next();
    return i.done || (i.value = s(i.value)), i;
  }), r;
}
const ci = Array.prototype;
function Oe(e, t, s, n, r, i) {
  const l = qs(e), o = l !== e && !ge(e), f = l[t];
  if (f !== ci[t]) {
    const p = f.apply(e, i);
    return o ? se(p) : p;
  }
  let h = s;
  l !== e && (o ? h = function(p, T) {
    return s.call(this, se(p), T, e);
  } : s.length > 2 && (h = function(p, T) {
    return s.call(this, p, T, e);
  }));
  const a = f.call(l, h, n);
  return o && r ? r(a) : a;
}
function dn(e, t, s, n) {
  const r = qs(e);
  let i = s;
  return r !== e && (ge(e) ? s.length > 3 && (i = function(l, o, f) {
    return s.call(this, l, o, f, e);
  }) : i = function(l, o, f) {
    return s.call(this, l, se(o), f, e);
  }), r[t](i, ...n);
}
function ms(e, t, s) {
  const n = D(e);
  Y(n, "iterate", St);
  const r = n[t](...s);
  return (r === -1 || r === !1) && Ys(s[0]) ? (s[0] = D(s[0]), n[t](...s)) : r;
}
function at(e, t, s = []) {
  Re(), Ks();
  const n = D(e)[t].apply(e, s);
  return Ws(), Fe(), n;
}
const fi = /* @__PURE__ */ Ns("__proto__,__v_isRef,__isVue"), sr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(De)
);
function ui(e) {
  De(e) || (e = String(e));
  const t = D(this);
  return Y(t, "has", e), t.hasOwnProperty(e);
}
class nr {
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
      return n === (r ? i ? yi : or : i ? lr : ir).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = P(t);
    if (!r) {
      let f;
      if (l && (f = oi[s]))
        return f;
      if (s === "hasOwnProperty")
        return ui;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      X(t) ? t : n
    );
    if ((De(s) ? sr.has(s) : fi(s)) || (r || Y(t, "get", s), i))
      return o;
    if (X(o)) {
      const f = l && Vs(s) ? o : o.value;
      return r && K(f) ? Ps(f) : f;
    }
    return K(o) ? r ? Ps(o) : Gs(o) : o;
  }
}
class rr extends nr {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let i = t[s];
    if (!this._isShallow) {
      const f = Ze(i);
      if (!ge(n) && !Ze(n) && (i = D(i), n = D(n)), !P(t) && X(i) && !X(n))
        return f || (i.value = n), !0;
    }
    const l = P(t) && Vs(s) ? Number(s) < t.length : L(t, s), o = Reflect.set(
      t,
      s,
      n,
      X(t) ? t : r
    );
    return t === D(r) && (l ? ce(n, i) && Me(t, "set", s, n) : Me(t, "add", s, n)), o;
  }
  deleteProperty(t, s) {
    const n = L(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && Me(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!De(s) || !sr.has(s)) && Y(t, "has", s), n;
  }
  ownKeys(t) {
    return Y(
      t,
      "iterate",
      P(t) ? "length" : Ye
    ), Reflect.ownKeys(t);
  }
}
class ai extends nr {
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
const di = /* @__PURE__ */ new rr(), hi = /* @__PURE__ */ new ai(), pi = /* @__PURE__ */ new rr(!0);
const As = (e) => e, Dt = (e) => Reflect.getPrototypeOf(e);
function gi(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, i = D(r), l = st(i), o = e === "entries" || e === Symbol.iterator && l, f = e === "keys" && l, h = r[e](...n), a = s ? As : t ? Ms : se;
    return !t && Y(
      i,
      "iterate",
      f ? Os : Ye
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
function Lt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function _i(e, t) {
  const s = {
    get(r) {
      const i = this.__v_raw, l = D(i), o = D(r);
      e || (ce(r, o) && Y(l, "get", r), Y(l, "get", o));
      const { has: f } = Dt(l), h = t ? As : e ? Ms : se;
      if (f.call(l, r))
        return h(i.get(r));
      if (f.call(l, o))
        return h(i.get(o));
      i !== l && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && Y(D(r), "iterate", Ye), r.size;
    },
    has(r) {
      const i = this.__v_raw, l = D(i), o = D(r);
      return e || (ce(r, o) && Y(l, "has", r), Y(l, "has", o)), r === o ? i.has(r) : i.has(r) || i.has(o);
    },
    forEach(r, i) {
      const l = this, o = l.__v_raw, f = D(o), h = t ? As : e ? Ms : se;
      return !e && Y(f, "iterate", Ye), o.forEach((a, p) => r.call(i, h(a), h(p), l));
    }
  };
  return Z(
    s,
    e ? {
      add: Lt("add"),
      set: Lt("set"),
      delete: Lt("delete"),
      clear: Lt("clear")
    } : {
      add(r) {
        !t && !ge(r) && !Ze(r) && (r = D(r));
        const i = D(this);
        return Dt(i).has.call(i, r) || (i.add(r), Me(i, "add", r, r)), this;
      },
      set(r, i) {
        !t && !ge(i) && !Ze(i) && (i = D(i));
        const l = D(this), { has: o, get: f } = Dt(l);
        let h = o.call(l, r);
        h || (r = D(r), h = o.call(l, r));
        const a = f.call(l, r);
        return l.set(r, i), h ? ce(i, a) && Me(l, "set", r, i) : Me(l, "add", r, i), this;
      },
      delete(r) {
        const i = D(this), { has: l, get: o } = Dt(i);
        let f = l.call(i, r);
        f || (r = D(r), f = l.call(i, r)), o && o.call(i, r);
        const h = i.delete(r);
        return f && Me(i, "delete", r, void 0), h;
      },
      clear() {
        const r = D(this), i = r.size !== 0, l = r.clear();
        return i && Me(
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
    s[r] = gi(r, e, t);
  }), s;
}
function zs(e, t) {
  const s = _i(e, t);
  return (n, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? n : Reflect.get(
    L(s, r) && r in n ? s : n,
    r,
    i
  );
}
const mi = {
  get: /* @__PURE__ */ zs(!1, !1)
}, bi = {
  get: /* @__PURE__ */ zs(!1, !0)
}, vi = {
  get: /* @__PURE__ */ zs(!0, !1)
};
const ir = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ new WeakMap(), yi = /* @__PURE__ */ new WeakMap();
function xi(e) {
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
function Si(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : xi(zr(e));
}
function Gs(e) {
  return Ze(e) ? e : Js(
    e,
    !1,
    di,
    mi,
    ir
  );
}
function wi(e) {
  return Js(
    e,
    !1,
    pi,
    bi,
    lr
  );
}
function Ps(e) {
  return Js(
    e,
    !0,
    hi,
    vi,
    or
  );
}
function Js(e, t, s, n, r) {
  if (!K(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Si(e);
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
function Ys(e) {
  return e ? !!e.__v_raw : !1;
}
function D(e) {
  const t = e && e.__v_raw;
  return t ? D(t) : e;
}
function Ti(e) {
  return !L(e, "__v_skip") && Object.isExtensible(e) && Wn(e, "__v_skip", !0), e;
}
const se = (e) => K(e) ? Gs(e) : e, Ms = (e) => K(e) ? Ps(e) : e;
function X(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Ht(e) {
  return Ci(e, !1);
}
function Ci(e, t) {
  return X(e) ? e : new Ei(e, t);
}
class Ei {
  constructor(t, s) {
    this.dep = new rs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : D(t), this._value = s ? t : se(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || ge(t) || Ze(t);
    t = n ? t : D(t), ce(t, s) && (this._rawValue = t, this._value = n ? t : se(t), this.dep.trigger());
  }
}
function Pe(e) {
  return X(e) ? e.value : e;
}
const Oi = {
  get: (e, t, s) => t === "__v_raw" ? e : Pe(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return X(r) && !X(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function cr(e) {
  return mt(e) ? e : new Proxy(e, Oi);
}
class Ai {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const s = this.dep = new rs(), { get: n, set: r } = t(s.track.bind(s), s.trigger.bind(s));
    this._get = n, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Pi(e) {
  return new Ai(e);
}
class Mi {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new rs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = xt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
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
function Ii(e, t, s = !1) {
  let n, r;
  return R(e) ? n = e : (n = e.get, r = e.set), new Mi(n, r, s);
}
const Nt = {}, Wt = /* @__PURE__ */ new WeakMap();
let Je;
function Ri(e, t = !1, s = Je) {
  if (s) {
    let n = Wt.get(s);
    n || Wt.set(s, n = []), n.push(e);
  }
}
function Fi(e, t, s = H) {
  const { immediate: n, deep: r, once: i, scheduler: l, augmentJob: o, call: f } = s, h = (O) => r ? O : ge(O) || r === !1 || r === 0 ? Ve(O, 1) : Ve(O);
  let a, p, T, w, M = !1, I = !1;
  if (X(e) ? (p = () => e.value, M = ge(e)) : mt(e) ? (p = () => h(e), M = !0) : P(e) ? (I = !0, M = e.some((O) => mt(O) || ge(O)), p = () => e.map((O) => {
    if (X(O))
      return O.value;
    if (mt(O))
      return h(O);
    if (R(O))
      return f ? f(O, 2) : O();
  })) : R(e) ? t ? p = f ? () => f(e, 2) : e : p = () => {
    if (T) {
      Re();
      try {
        T();
      } finally {
        Fe();
      }
    }
    const O = Je;
    Je = a;
    try {
      return f ? f(e, 3, [w]) : e(w);
    } finally {
      Je = O;
    }
  } : p = Ce, t && r) {
    const O = p, z = r === !0 ? 1 / 0 : r;
    p = () => Ve(O(), z);
  }
  const Q = ri(), $ = () => {
    a.stop(), Q && Q.active && Us(Q.effects, a);
  };
  if (i && t) {
    const O = t;
    t = (...z) => {
      O(...z), $();
    };
  }
  let B = I ? new Array(e.length).fill(Nt) : Nt;
  const k = (O) => {
    if (!(!(a.flags & 1) || !a.dirty && !O))
      if (t) {
        const z = a.run();
        if (r || M || (I ? z.some((He, me) => ce(He, B[me])) : ce(z, B))) {
          T && T();
          const He = Je;
          Je = a;
          try {
            const me = [
              z,
              // pass undefined as the old value when it's changed for the first time
              B === Nt ? void 0 : I && B[0] === Nt ? [] : B,
              w
            ];
            B = z, f ? f(t, 3, me) : (
              // @ts-expect-error
              t(...me)
            );
          } finally {
            Je = He;
          }
        }
      } else
        a.run();
  };
  return o && o(k), a = new Gn(p), a.scheduler = l ? () => l(k, !1) : k, w = (O) => Ri(O, !1, a), T = a.onStop = () => {
    const O = Wt.get(a);
    if (O) {
      if (f)
        f(O, 4);
      else
        for (const z of O) z();
      Wt.delete(a);
    }
  }, t ? n ? k(!0) : B = a.run() : l ? l(k.bind(null, !0), !0) : a.run(), $.pause = a.pause.bind(a), $.resume = a.resume.bind(a), $.stop = $, $;
}
function Ve(e, t = 1 / 0, s) {
  if (t <= 0 || !K(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, X(e))
    Ve(e.value, t, s);
  else if (P(e))
    for (let n = 0; n < e.length; n++)
      Ve(e[n], t, s);
  else if (jn(e) || st(e))
    e.forEach((n) => {
      Ve(n, t, s);
    });
  else if (Bn(e)) {
    for (const n in e)
      Ve(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Ve(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function At(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    is(r, t, s);
  }
}
function Ee(e, t, s, n) {
  if (R(e)) {
    const r = At(e, t, s, n);
    return r && Un(r) && r.catch((i) => {
      is(i, t, s);
    }), r;
  }
  if (P(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++)
      r.push(Ee(e[i], t, s, n));
    return r;
  }
}
function is(e, t, s, n = !0) {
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
      Re(), At(i, null, 10, [
        e,
        f,
        h
      ]), Fe();
      return;
    }
  }
  $i(e, s, r, n, l);
}
function $i(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const ne = [];
let we = -1;
const nt = [];
let je = null, et = 0;
const fr = /* @__PURE__ */ Promise.resolve();
let kt = null;
function Di(e) {
  const t = kt || fr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Li(e) {
  let t = we + 1, s = ne.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = ne[n], i = wt(r);
    i < e || i === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Xs(e) {
  if (!(e.flags & 1)) {
    const t = wt(e), s = ne[ne.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= wt(s) ? ne.push(e) : ne.splice(Li(t), 0, e), e.flags |= 1, ur();
  }
}
function ur() {
  kt || (kt = fr.then(dr));
}
function Hi(e) {
  P(e) ? nt.push(...e) : je && e.id === -1 ? je.splice(et + 1, 0, e) : e.flags & 1 || (nt.push(e), e.flags |= 1), ur();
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
function ar(e) {
  if (nt.length) {
    const t = [...new Set(nt)].sort(
      (s, n) => wt(s) - wt(n)
    );
    if (nt.length = 0, je) {
      je.push(...t);
      return;
    }
    for (je = t, et = 0; et < je.length; et++) {
      const s = je[et];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    je = null, et = 0;
  }
}
const wt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function dr(e) {
  try {
    for (we = 0; we < ne.length; we++) {
      const t = ne[we];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), At(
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
    we = -1, ne.length = 0, ar(), kt = null, (ne.length || nt.length) && dr();
  }
}
let fe = null, hr = null;
function qt(e) {
  const t = fe;
  return fe = e, hr = e && e.type.__scopeId || null, t;
}
function Ut(e, t = fe, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && Yt(-1);
    const i = qt(t);
    let l;
    try {
      l = e(...r);
    } finally {
      qt(i), n._d && Yt(1);
    }
    return l;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ze(e, t, s, n) {
  const r = e.dirs, i = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    const o = r[l];
    i && (o.oldValue = i[l].value);
    let f = o.dir[n];
    f && (Re(), Ee(f, s, 8, [
      e.el,
      o,
      e,
      t
    ]), Fe());
  }
}
const Ni = Symbol("_vte"), ji = (e) => e.__isTeleport, Ui = Symbol("_leaveCb");
function Zs(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Zs(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function pr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const zt = /* @__PURE__ */ new WeakMap();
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
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, l = r ? null : i, { i: o, r: f } = e, h = t && t.r, a = o.refs === H ? o.refs = {} : o.refs, p = o.setupState, T = D(p), w = p === H ? Nn : (M) => L(T, M);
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
    At(f, o, 12, [l, a]);
  else {
    const M = J(f), I = X(f);
    if (M || I) {
      const Q = () => {
        if (e.f) {
          const $ = M ? w(f) ? p[f] : a[f] : f.value;
          if (r)
            P($) && Us($, i);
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
          Q(), zt.delete(e);
        };
        $.id = -1, zt.set(e, $), ae($, s);
      } else
        pn(e), Q();
    }
  }
}
function pn(e) {
  const t = zt.get(e);
  t && (t.flags |= 8, zt.delete(e));
}
ns().requestIdleCallback;
ns().cancelIdleCallback;
const rt = (e) => !!e.type.__asyncLoader, gr = (e) => e.type.__isKeepAlive;
function Vi(e, t) {
  _r(e, "a", t);
}
function Bi(e, t) {
  _r(e, "da", t);
}
function _r(e, t, s = re) {
  const n = e.__wdc || (e.__wdc = () => {
    let r = s;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (ls(t, n, s), s) {
    let r = s.parent;
    for (; r && r.parent; )
      gr(r.parent.vnode) && Ki(n, t, s, r), r = r.parent;
  }
}
function Ki(e, t, s, n) {
  const r = ls(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  mr(() => {
    Us(n[t], r);
  }, s);
}
function ls(e, t, s = re, n = !1) {
  if (s) {
    const r = s[e] || (s[e] = []), i = t.__weh || (t.__weh = (...l) => {
      Re();
      const o = Pt(s), f = Ee(t, s, e, l);
      return o(), Fe(), f;
    });
    return n ? r.unshift(i) : r.push(i), i;
  }
}
const Le = (e) => (t, s = re) => {
  (!Et || e === "sp") && ls(e, (...n) => t(...n), s);
}, Wi = Le("bm"), ki = Le("m"), qi = Le(
  "bu"
), zi = Le("u"), Gi = Le(
  "bum"
), mr = Le("um"), Ji = Le(
  "sp"
), Yi = Le("rtg"), Xi = Le("rtc");
function Zi(e, t = re) {
  ls("ec", e, t);
}
const Qi = Symbol.for("v-ndc");
function jt(e, t, s = {}, n, r) {
  if (fe.ce || fe.parent && rt(fe.parent) && fe.parent.ce) {
    const h = Object.keys(s).length > 0;
    return t !== "default" && (s.name = t), _e(), Xt(
      de,
      null,
      [G("slot", s, n)],
      h ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), _e();
  const l = i && br(i(s)), o = s.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  l && l.key, f = Xt(
    de,
    {
      key: (o && !De(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!l && n ? "_fb" : "")
    },
    l || [],
    l && e._ === 1 ? 64 : -2
  );
  return f.scopeId && (f.slotScopeIds = [f.scopeId + "-s"]), i && i._c && (i._d = !0), f;
}
function br(e) {
  return e.some((t) => Ct(t) ? !(t.type === $e || t.type === de && !br(t.children)) : !0) ? e : null;
}
const Is = (e) => e ? Ur(e) ? sn(e) : Is(e.parent) : null, vt = (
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
    $options: (e) => yr(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Xs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Di.bind(e.proxy)),
    $watch: (e) => wl.bind(e)
  })
), bs = (e, t) => e !== H && !e.__isScriptSetup && L(e, t), el = {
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
        if (bs(n, t))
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
        Rs && (l[t] = 0);
      }
    }
    const a = vt[t];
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
    const { data: n, setupState: r, ctx: i } = e;
    return bs(r, t) ? (r[t] = s, !0) : n !== H && L(n, t) ? (n[t] = s, !0) : L(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, propsOptions: i, type: l }
  }, o) {
    let f, h;
    return !!(s[o] || e !== H && o[0] !== "$" && L(e, o) || bs(t, o) || (f = i[0]) && L(f, o) || L(n, o) || L(vt, o) || L(r.config.globalProperties, o) || (h = l.__cssModules) && h[o]);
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
  const t = yr(e), s = e.proxy, n = e.ctx;
  Rs = !1, t.beforeCreate && _n(t.beforeCreate, e, "bc");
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
    mounted: T,
    beforeUpdate: w,
    updated: M,
    activated: I,
    deactivated: Q,
    beforeDestroy: $,
    beforeUnmount: B,
    destroyed: k,
    unmounted: O,
    render: z,
    renderTracked: He,
    renderTriggered: me,
    errorCaptured: Ne,
    serverPrefetch: Mt,
    // public API
    expose: We,
    inheritAttrs: ot,
    // assets
    components: It,
    directives: Rt,
    filters: us
  } = t;
  if (h && sl(h, n, null), l)
    for (const W in l) {
      const j = l[W];
      R(j) && (n[W] = j.bind(s));
    }
  if (r) {
    const W = r.call(s, s);
    K(W) && (e.data = Gs(W));
  }
  if (Rs = !0, i)
    for (const W in i) {
      const j = i[W], ke = R(j) ? j.bind(s, s) : R(j.get) ? j.get.bind(s, s) : Ce, Ft = !R(j) && R(j.set) ? j.set.bind(s) : Ce, qe = Kl({
        get: ke,
        set: Ft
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
      vr(o[W], n, s, W);
  if (f) {
    const W = R(f) ? f.call(s) : f;
    Reflect.ownKeys(W).forEach((j) => {
      cl(j, W[j]);
    });
  }
  a && _n(a, e, "c");
  function ee(W, j) {
    P(j) ? j.forEach((ke) => W(ke.bind(s))) : j && W(j.bind(s));
  }
  if (ee(Wi, p), ee(ki, T), ee(qi, w), ee(zi, M), ee(Vi, I), ee(Bi, Q), ee(Zi, Ne), ee(Xi, He), ee(Yi, me), ee(Gi, B), ee(mr, O), ee(Ji, Mt), P(We))
    if (We.length) {
      const W = e.exposed || (e.exposed = {});
      We.forEach((j) => {
        Object.defineProperty(W, j, {
          get: () => s[j],
          set: (ke) => s[j] = ke,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  z && e.render === Ce && (e.render = z), ot != null && (e.inheritAttrs = ot), It && (e.components = It), Rt && (e.directives = Rt), Mt && pr(e);
}
function sl(e, t, s = Ce) {
  P(e) && (e = Fs(e));
  for (const n in e) {
    const r = e[n];
    let i;
    K(r) ? "default" in r ? i = Vt(
      r.from || n,
      r.default,
      !0
    ) : i = Vt(r.from || n) : i = Vt(r), X(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (l) => i.value = l
    }) : t[n] = i;
  }
}
function _n(e, t, s) {
  Ee(
    P(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function vr(e, t, s, n) {
  let r = n.includes(".") ? Rr(s, n) : () => s[n];
  if (J(e)) {
    const i = t[e];
    R(i) && ys(r, i);
  } else if (R(e))
    ys(r, e.bind(s));
  else if (K(e))
    if (P(e))
      e.forEach((i) => vr(i, t, s, n));
    else {
      const i = R(e.handler) ? e.handler.bind(s) : t[e.handler];
      R(i) && ys(r, i, e);
    }
}
function yr(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: r,
    optionsCache: i,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = i.get(t);
  let f;
  return o ? f = o : !r.length && !s && !n ? f = t : (f = {}, r.length && r.forEach(
    (h) => Jt(f, h, l, !0)
  ), Jt(f, t, l)), K(t) && i.set(t, f), f;
}
function Jt(e, t, s, n = !1) {
  const { mixins: r, extends: i } = t;
  i && Jt(e, i, s, !0), r && r.forEach(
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
  data: mn,
  props: bn,
  emits: bn,
  // objects
  methods: ht,
  computed: ht,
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
  components: ht,
  directives: ht,
  // watch
  watch: il,
  // provide / inject
  provide: mn,
  inject: rl
};
function mn(e, t) {
  return t ? e ? function() {
    return Z(
      R(e) ? e.call(this, this) : e,
      R(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function rl(e, t) {
  return ht(Fs(e), Fs(t));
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
function ht(e, t) {
  return e ? Z(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function bn(e, t) {
  return e ? P(e) && P(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Z(
    /* @__PURE__ */ Object.create(null),
    Gt(e),
    Gt(t ?? {})
  ) : t;
}
function il(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = Z(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = te(e[n], t[n]);
  return s;
}
function xr() {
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
  return function(n, r = null) {
    R(n) || (n = Z({}, n)), r != null && !K(r) && (r = null);
    const i = xr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let f = !1;
    const h = i.app = {
      _uid: ll++,
      _component: n,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: Wl,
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
      mount(a, p, T) {
        if (!f) {
          const w = h._ceVNode || G(n, r);
          return w.appContext = i, T === !0 ? T = "svg" : T === !1 && (T = void 0), e(w, a, T), f = !0, h._container = a, a.__vue_app__ = h, sn(w.component);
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
function cl(e, t) {
  if (re) {
    let s = re.provides;
    const n = re.parent && re.parent.provides;
    n === s && (s = re.provides = Object.create(n)), s[e] = t;
  }
}
function Vt(e, t, s = !1) {
  const n = jr();
  if (n || it) {
    let r = it ? it._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return s && R(t) ? t.call(n && n.proxy) : t;
  }
}
const Sr = {}, wr = () => Object.create(Sr), Tr = (e) => Object.getPrototypeOf(e) === Sr;
function fl(e, t, s, n = !1) {
  const r = {}, i = wr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Cr(e, t, r, i);
  for (const l in e.propsOptions[0])
    l in r || (r[l] = void 0);
  s ? e.props = n ? r : wi(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function ul(e, t, s, n) {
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
        let T = a[p];
        if (cs(e.emitsOptions, T))
          continue;
        const w = t[T];
        if (f)
          if (L(i, T))
            w !== i[T] && (i[T] = w, h = !0);
          else {
            const M = Ie(T);
            r[M] = $s(
              f,
              o,
              M,
              w,
              e,
              !1
            );
          }
        else
          w !== i[T] && (i[T] = w, h = !0);
      }
    }
  } else {
    Cr(e, t, r, i) && (h = !0);
    let a;
    for (const p in o)
      (!t || // for camelCase
      !L(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = Ke(p)) === p || !L(t, a))) && (f ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[a] !== void 0) && (r[p] = $s(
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
  h && Me(e.attrs, "set", "");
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
      r && L(r, a = Ie(f)) ? !i || !i.includes(a) ? s[a] = h : (o || (o = {}))[a] = h : cs(e.emitsOptions, f) || (!(f in n) || h !== n[f]) && (n[f] = h, l = !0);
    }
  if (i) {
    const f = D(s), h = o || H;
    for (let a = 0; a < i.length; a++) {
      const p = i[a];
      s[p] = $s(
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
function $s(e, t, s, n, r, i) {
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
          const a = Pt(r);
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
    ] && (n === "" || n === Ke(s)) && (n = !0));
  }
  return n;
}
const al = /* @__PURE__ */ new WeakMap();
function Er(e, t, s = !1) {
  const n = s ? al : t.propsCache, r = n.get(e);
  if (r)
    return r;
  const i = e.props, l = {}, o = [];
  let f = !1;
  if (!R(e)) {
    const a = (p) => {
      f = !0;
      const [T, w] = Er(p, t, !0);
      Z(l, T), w && o.push(...w);
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!i && !f)
    return K(e) && n.set(e, tt), tt;
  if (P(i))
    for (let a = 0; a < i.length; a++) {
      const p = Ie(i[a]);
      vn(p) && (l[p] = H);
    }
  else if (i)
    for (const a in i) {
      const p = Ie(a);
      if (vn(p)) {
        const T = i[a], w = l[p] = P(T) || R(T) ? { type: T } : Z({}, T), M = w.type;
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
  return e[0] !== "$" && !pt(e);
}
const Qs = (e) => e === "_" || e === "_ctx" || e === "$stable", en = (e) => P(e) ? e.map(Te) : [Te(e)], dl = (e, t, s) => {
  if (t._n)
    return t;
  const n = Ut((...r) => en(t(...r)), s);
  return n._c = !1, n;
}, Or = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (Qs(r)) continue;
    const i = e[r];
    if (R(i))
      t[r] = dl(r, i, n);
    else if (i != null) {
      const l = en(i);
      t[r] = () => l;
    }
  }
}, Ar = (e, t) => {
  const s = en(t);
  e.slots.default = () => s;
}, Pr = (e, t, s) => {
  for (const n in t)
    (s || !Qs(n)) && (e[n] = t[n]);
}, hl = (e, t, s) => {
  const n = e.slots = wr();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Pr(n, t, s), s && Wn(n, "_", r, !0)) : Or(t, n);
  } else t && Ar(e, t);
}, pl = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let i = !0, l = H;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? i = !1 : Pr(r, t, s) : (i = !t.$stable, Or(t, r)), l = t;
  } else t && (Ar(e, t), l = { default: 1 });
  if (i)
    for (const o in r)
      !Qs(o) && l[o] == null && delete r[o];
}, ae = Ml;
function gl(e) {
  return _l(e);
}
function _l(e, t) {
  const s = ns();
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
    nextSibling: T,
    setScopeId: w = Ce,
    insertStaticContent: M
  } = e, I = (c, u, d, m = null, g = null, _ = null, x = void 0, y = null, v = !!u.dynamicChildren) => {
    if (c === u)
      return;
    c && !dt(c, u) && (m = $t(c), be(c, g, _, !0), c = null), u.patchFlag === -2 && (v = !1, u.dynamicChildren = null);
    const { type: b, ref: E, shapeFlag: S } = u;
    switch (b) {
      case fs:
        Q(c, u, d, m);
        break;
      case $e:
        $(c, u, d, m);
        break;
      case xs:
        c == null && B(u, d, m, x);
        break;
      case de:
        It(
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
        ) : S & 6 ? Rt(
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
  }, Q = (c, u, d, m) => {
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
      g = T(c), n(c, d, m), c = g;
    n(u, d, m);
  }, O = ({ el: c, anchor: u }) => {
    let d;
    for (; c && c !== u; )
      d = T(c), r(c), c = d;
    r(u);
  }, z = (c, u, d, m, g, _, x, y, v) => {
    u.type === "svg" ? x = "svg" : u.type === "math" && (x = "mathml"), c == null ? He(
      u,
      d,
      m,
      g,
      _,
      x,
      y,
      v
    ) : Mt(
      c,
      u,
      g,
      _,
      x,
      y,
      v
    );
  }, He = (c, u, d, m, g, _, x, y) => {
    let v, b;
    const { props: E, shapeFlag: S, transition: C, dirs: A } = c;
    if (v = c.el = l(
      c.type,
      _,
      E && E.is,
      E
    ), S & 8 ? a(v, c.children) : S & 16 && Ne(
      c.children,
      v,
      null,
      m,
      g,
      vs(c, _),
      x,
      y
    ), A && ze(c, null, m, "created"), me(v, c, c.scopeId, x, m), E) {
      for (const U in E)
        U !== "value" && !pt(U) && i(v, U, null, E[U], _, m);
      "value" in E && i(v, "value", null, E.value, _), (b = E.onVnodeBeforeMount) && Se(b, m, c);
    }
    A && ze(c, null, m, "beforeMount");
    const F = ml(g, C);
    F && C.beforeEnter(v), n(v, u, d), ((b = E && E.onVnodeMounted) || F || A) && ae(() => {
      b && Se(b, m, c), F && C.enter(v), A && ze(c, null, m, "mounted");
    }, g);
  }, me = (c, u, d, m, g) => {
    if (d && w(c, d), m)
      for (let _ = 0; _ < m.length; _++)
        w(c, m[_]);
    if (g) {
      let _ = g.subTree;
      if (u === _ || Dr(_.type) && (_.ssContent === u || _.ssFallback === u)) {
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
  }, Ne = (c, u, d, m, g, _, x, y, v = 0) => {
    for (let b = v; b < c.length; b++) {
      const E = c[b] = y ? Ue(c[b]) : Te(c[b]);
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
  }, Mt = (c, u, d, m, g, _, x) => {
    const y = u.el = c.el;
    let { patchFlag: v, dynamicChildren: b, dirs: E } = u;
    v |= c.patchFlag & 16;
    const S = c.props || H, C = u.props || H;
    let A;
    if (d && Ge(d, !1), (A = C.onVnodeBeforeUpdate) && Se(A, d, u, c), E && ze(u, c, d, "beforeUpdate"), d && Ge(d, !0), (S.innerHTML && C.innerHTML == null || S.textContent && C.textContent == null) && a(y, ""), b ? We(
      c.dynamicChildren,
      b,
      y,
      d,
      m,
      vs(u, g),
      _
    ) : x || j(
      c,
      u,
      y,
      null,
      d,
      m,
      vs(u, g),
      _,
      !1
    ), v > 0) {
      if (v & 16)
        ot(y, S, C, d, g);
      else if (v & 2 && S.class !== C.class && i(y, "class", null, C.class, g), v & 4 && i(y, "style", S.style, C.style, g), v & 8) {
        const F = u.dynamicProps;
        for (let U = 0; U < F.length; U++) {
          const N = F[U], ie = S[N], le = C[N];
          (le !== ie || N === "value") && i(y, N, ie, le, g, d);
        }
      }
      v & 1 && c.children !== u.children && a(y, u.children);
    } else !x && b == null && ot(y, S, C, d, g);
    ((A = C.onVnodeUpdated) || E) && ae(() => {
      A && Se(A, d, u, c), E && ze(u, c, d, "updated");
    }, m);
  }, We = (c, u, d, m, g, _, x) => {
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
  }, It = (c, u, d, m, g, _, x, y, v) => {
    const b = u.el = c ? c.el : o(""), E = u.anchor = c ? c.anchor : o("");
    let { patchFlag: S, dynamicChildren: C, slotScopeIds: A } = u;
    A && (y = y ? y.concat(A) : A), c == null ? (n(b, d, m), n(E, d, m), Ne(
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
    )) : S > 0 && S & 64 && C && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (We(
      c.dynamicChildren,
      C,
      d,
      g,
      _,
      x,
      y
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || g && u === g.subTree) && Mr(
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
  }, Rt = (c, u, d, m, g, _, x, y, v) => {
    u.slotScopeIds = y, c == null ? u.shapeFlag & 512 ? g.ctx.activate(
      u,
      d,
      m,
      x,
      v
    ) : us(
      u,
      d,
      m,
      g,
      _,
      x,
      v
    ) : nn(c, u, v);
  }, us = (c, u, d, m, g, _, x) => {
    const y = c.component = Hl(
      c,
      m,
      g
    );
    if (gr(c) && (y.ctx.renderer = ft), Nl(y, !1, x), y.asyncDep) {
      if (g && g.registerDep(y, ee, x), !c.el) {
        const v = y.subTree = G($e);
        $(null, v, u, d), c.placeholder = v.el;
      }
    } else
      ee(
        y,
        c,
        u,
        d,
        g,
        _,
        x
      );
  }, nn = (c, u, d) => {
    const m = u.component = c.component;
    if (Al(c, u, d))
      if (m.asyncDep && !m.asyncResolved) {
        W(m, u, d);
        return;
      } else
        m.next = u, m.update();
    else
      u.el = c.el, m.vnode = u;
  }, ee = (c, u, d, m, g, _, x) => {
    const y = () => {
      if (c.isMounted) {
        let { next: S, bu: C, u: A, parent: F, vnode: U } = c;
        {
          const ye = Ir(c);
          if (ye) {
            S && (S.el = U.el, W(c, S, x)), ye.asyncDep.then(() => {
              c.isUnmounted || y();
            });
            return;
          }
        }
        let N = S, ie;
        Ge(c, !1), S ? (S.el = U.el, W(c, S, x)) : S = U, C && hs(C), (ie = S.props && S.props.onVnodeBeforeUpdate) && Se(ie, F, S, U), Ge(c, !0);
        const le = Sn(c), ve = c.subTree;
        c.subTree = le, I(
          ve,
          le,
          // parent may have changed if it's in a teleport
          p(ve.el),
          // anchor may have changed if it's in a fragment
          $t(ve),
          c,
          g,
          _
        ), S.el = le.el, N === null && Pl(c, le.el), A && ae(A, g), (ie = S.props && S.props.onVnodeUpdated) && ae(
          () => Se(ie, F, S, U),
          g
        );
      } else {
        let S;
        const { el: C, props: A } = u, { bm: F, m: U, parent: N, root: ie, type: le } = c, ve = rt(u);
        Ge(c, !1), F && hs(F), !ve && (S = A && A.onVnodeBeforeMount) && Se(S, N, u), Ge(c, !0);
        {
          ie.ce && // @ts-expect-error _def is private
          ie.ce._def.shadowRoot !== !1 && ie.ce._injectChildStyle(le);
          const ye = c.subTree = Sn(c);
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
    const v = c.effect = new Gn(y);
    c.scope.off();
    const b = c.update = v.run.bind(v), E = c.job = v.runIfDirty.bind(v);
    E.i = c, E.id = c.uid, v.scheduler = () => Xs(E), Ge(c, !0), b();
  }, W = (c, u, d) => {
    u.component = c;
    const m = c.vnode.props;
    c.vnode = u, c.next = null, ul(c, u.props, m, d), pl(c, u.children, d), Re(), hn(c), Fe();
  }, j = (c, u, d, m, g, _, x, y, v = !1) => {
    const b = c && c.children, E = c ? c.shapeFlag : 0, S = u.children, { patchFlag: C, shapeFlag: A } = u;
    if (C > 0) {
      if (C & 128) {
        Ft(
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
      } else if (C & 256) {
        ke(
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
    A & 8 ? (E & 16 && ct(b, g, _), S !== b && a(d, S)) : E & 16 ? A & 16 ? Ft(
      b,
      S,
      d,
      m,
      g,
      _,
      x,
      y,
      v
    ) : ct(b, g, _, !0) : (E & 8 && a(d, ""), A & 16 && Ne(
      S,
      d,
      m,
      g,
      _,
      x,
      y,
      v
    ));
  }, ke = (c, u, d, m, g, _, x, y, v) => {
    c = c || tt, u = u || tt;
    const b = c.length, E = u.length, S = Math.min(b, E);
    let C;
    for (C = 0; C < S; C++) {
      const A = u[C] = v ? Ue(u[C]) : Te(u[C]);
      I(
        c[C],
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
    ) : Ne(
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
  }, Ft = (c, u, d, m, g, _, x, y, v) => {
    let b = 0;
    const E = u.length;
    let S = c.length - 1, C = E - 1;
    for (; b <= S && b <= C; ) {
      const A = c[b], F = u[b] = v ? Ue(u[b]) : Te(u[b]);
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
    for (; b <= S && b <= C; ) {
      const A = c[S], F = u[C] = v ? Ue(u[C]) : Te(u[C]);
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
      S--, C--;
    }
    if (b > S) {
      if (b <= C) {
        const A = C + 1, F = A < E ? u[A].el : m;
        for (; b <= C; )
          I(
            null,
            u[b] = v ? Ue(u[b]) : Te(u[b]),
            d,
            F,
            g,
            _,
            x,
            y,
            v
          ), b++;
      }
    } else if (b > C)
      for (; b <= S; )
        be(c[b], g, _, !0), b++;
    else {
      const A = b, F = b, U = /* @__PURE__ */ new Map();
      for (b = F; b <= C; b++) {
        const ue = u[b] = v ? Ue(u[b]) : Te(u[b]);
        ue.key != null && U.set(ue.key, b);
      }
      let N, ie = 0;
      const le = C - F + 1;
      let ve = !1, ye = 0;
      const ut = new Array(le);
      for (b = 0; b < le; b++) ut[b] = 0;
      for (b = A; b <= S; b++) {
        const ue = c[b];
        if (ie >= le) {
          be(ue, g, _, !0);
          continue;
        }
        let xe;
        if (ue.key != null)
          xe = U.get(ue.key);
        else
          for (N = F; N <= C; N++)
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
        ), ie++);
      }
      const on = ve ? bl(ut) : tt;
      for (N = on.length - 1, b = le - 1; b >= 0; b--) {
        const ue = F + b, xe = u[ue], cn = u[ue + 1], fn = ue + 1 < E ? (
          // #13559, fallback to el placeholder for unresolved async component
          cn.el || cn.placeholder
        ) : m;
        ut[b] === 0 ? I(
          null,
          xe,
          d,
          fn,
          g,
          _,
          x,
          y,
          v
        ) : ve && (N < 0 || b !== on[N] ? qe(xe, d, fn, 2) : N--);
      }
    }
  }, qe = (c, u, d, m, g = null) => {
    const { el: _, type: x, transition: y, children: v, shapeFlag: b } = c;
    if (b & 6) {
      qe(c.component.subTree, u, d, m);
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
        qe(v[S], u, d, m);
      n(c.anchor, u, d);
      return;
    }
    if (x === xs) {
      k(c, u, d);
      return;
    }
    if (m !== 2 && b & 1 && y)
      if (m === 0)
        y.beforeEnter(_), n(_, u, d), ae(() => y.enter(_), g);
      else {
        const { leave: S, delayLeave: C, afterLeave: A } = y, F = () => {
          c.ctx.isUnmounted ? r(_) : n(_, u, d);
        }, U = () => {
          _._isLeaving && _[Ui](
            !0
            /* cancelled */
          ), S(_, () => {
            F(), A && A();
          });
        };
        C ? C(_, F, U) : U();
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
      dirs: C,
      cacheIndex: A
    } = c;
    if (S === -2 && (g = !1), y != null && (Re(), bt(y, null, d, c, !0), Fe()), A != null && (u.renderCache[A] = void 0), E & 256) {
      u.ctx.deactivate(c);
      return;
    }
    const F = E & 1 && C, U = !rt(c);
    let N;
    if (U && (N = x && x.onVnodeBeforeUnmount) && Se(N, u, c), E & 6)
      kr(c.component, d, m);
    else {
      if (E & 128) {
        c.suspense.unmount(d, m);
        return;
      }
      F && ze(c, null, u, "beforeUnmount"), E & 64 ? c.type.remove(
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
      ) : (_ === de && S & 384 || !g && E & 16) && ct(v, u, d), m && rn(c);
    }
    (U && (N = x && x.onVnodeUnmounted) || F) && ae(() => {
      N && Se(N, u, c), F && ze(c, null, u, "unmounted");
    }, d);
  }, rn = (c) => {
    const { type: u, el: d, anchor: m, transition: g } = c;
    if (u === de) {
      Wr(d, m);
      return;
    }
    if (u === xs) {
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
  }, Wr = (c, u) => {
    let d;
    for (; c !== u; )
      d = T(c), r(c), c = d;
    r(u);
  }, kr = (c, u, d) => {
    const { bum: m, scope: g, job: _, subTree: x, um: y, m: v, a: b } = c;
    yn(v), yn(b), m && hs(m), g.stop(), _ && (_.flags |= 8, be(x, c, u, d)), y && ae(y, u), ae(() => {
      c.isUnmounted = !0;
    }, u);
  }, ct = (c, u, d, m = !1, g = !1, _ = 0) => {
    for (let x = _; x < c.length; x++)
      be(c[x], u, d, m, g);
  }, $t = (c) => {
    if (c.shapeFlag & 6)
      return $t(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const u = T(c.anchor || c.el), d = u && u[Ni];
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
    ), u._vnode = c, as || (as = !0, hn(), ar(), as = !1);
  }, ft = {
    p: I,
    um: be,
    m: qe,
    r: rn,
    mt: us,
    mc: Ne,
    pc: j,
    pbc: We,
    n: $t,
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
function Ge({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ml(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Mr(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (P(n) && P(r))
    for (let i = 0; i < n.length; i++) {
      const l = n[i];
      let o = r[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[i] = Ue(r[i]), o.el = l.el), !s && o.patchFlag !== -2 && Mr(l, o)), o.type === fs && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = l.el), o.type === $e && !o.el && (o.el = l.el);
    }
}
function bl(e) {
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
function Ir(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ir(t);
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
  const { immediate: n, deep: r, flush: i, once: l } = s, o = Z({}, s), f = t && n || !t && i !== "post";
  let h;
  if (Et) {
    if (i === "sync") {
      const w = yl();
      h = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!f) {
      const w = () => {
      };
      return w.stop = Ce, w.resume = Ce, w.pause = Ce, w;
    }
  }
  const a = re;
  o.call = (w, M, I) => Ee(w, a, M, I);
  let p = !1;
  i === "post" ? o.scheduler = (w) => {
    ae(w, a && a.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (w, M) => {
    M ? w() : Xs(w);
  }), o.augmentJob = (w) => {
    t && (w.flags |= 4), p && (w.flags |= 2, a && (w.id = a.uid, w.i = a));
  };
  const T = Fi(e, t, o);
  return Et && (h ? h.push(T) : f && T()), T;
}
function wl(e, t, s) {
  const n = this.proxy, r = J(e) ? e.includes(".") ? Rr(n, e) : () => n[e] : e.bind(n, n);
  let i;
  R(t) ? i = t : (i = t.handler, s = t);
  const l = Pt(this), o = os(r, i.bind(n), s);
  return l(), o;
}
function Rr(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let r = 0; r < s.length && n; r++)
      n = n[s[r]];
    return n;
  };
}
function xn(e, t, s = H) {
  const n = jr(), r = Ie(t), i = Ke(t), l = Fr(e, r), o = Pi((f, h) => {
    let a, p = H, T;
    return Sl(() => {
      const w = e[r];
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
        (t in I || r in I || i in I) && (`onUpdate:${t}` in I || `onUpdate:${r}` in I || `onUpdate:${i}` in I) || (a = w, h()), n.emit(`update:${t}`, M), ce(w, M) && ce(w, p) && !ce(M, T) && h(), p = w, T = M;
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
const Fr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ie(t)}Modifiers`] || e[`${Ke(t)}Modifiers`];
function Tl(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || H;
  let r = s;
  const i = t.startsWith("update:"), l = i && Fr(n, t.slice(7));
  l && (l.trim && (r = s.map((a) => J(a) ? a.trim() : a)), l.number && (r = s.map(Yr)));
  let o, f = n[o = ds(t)] || // also try camelCase event handler (#2249)
  n[o = ds(Ie(t))];
  !f && i && (f = n[o = ds(Ke(t))]), f && Ee(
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
const Cl = /* @__PURE__ */ new WeakMap();
function $r(e, t, s = !1) {
  const n = s ? Cl : t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const i = e.emits;
  let l = {}, o = !1;
  if (!R(e)) {
    const f = (h) => {
      const a = $r(h, t, !0);
      a && (o = !0, Z(l, a));
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  return !i && !o ? (K(e) && n.set(e, null), null) : (P(i) ? i.forEach((f) => l[f] = null) : Z(l, i), K(e) && n.set(e, l), l);
}
function cs(e, t) {
  return !e || !es(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), L(e, t[0].toLowerCase() + t.slice(1)) || L(e, Ke(t)) || L(e, t));
}
function Sn(e) {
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
    data: T,
    setupState: w,
    ctx: M,
    inheritAttrs: I
  } = e, Q = qt(e);
  let $, B;
  try {
    if (s.shapeFlag & 4) {
      const O = r || n, z = O;
      $ = Te(
        h.call(
          z,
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
    yt.length = 0, is(O, e, 1), $ = G($e);
  }
  let k = $;
  if (B && I !== !1) {
    const O = Object.keys(B), { shapeFlag: z } = k;
    O.length && z & 7 && (i && O.some(js) && (B = Ol(
      B,
      i
    )), k = lt(k, B, !1, !0));
  }
  return s.dirs && (k = lt(k, null, !1, !0), k.dirs = k.dirs ? k.dirs.concat(s.dirs) : s.dirs), s.transition && Zs(k, s.transition), $ = k, qt(Q), $;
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
  const { props: n, children: r, component: i } = e, { props: l, children: o, patchFlag: f } = t, h = i.emitsOptions;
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
    return (r || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? wn(n, l, h) : !0 : !!l;
  return !1;
}
function wn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    if (t[i] !== e[i] && !cs(s, i))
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
const Dr = (e) => e.__isSuspense;
function Ml(e, t) {
  t && t.pendingBranch ? P(e) ? t.effects.push(...e) : t.effects.push(e) : Hi(e);
}
const de = Symbol.for("v-fgt"), fs = Symbol.for("v-txt"), $e = Symbol.for("v-cmt"), xs = Symbol.for("v-stc"), yt = [];
let he = null;
function _e(e = !1) {
  yt.push(he = e ? null : []);
}
function Il() {
  yt.pop(), he = yt[yt.length - 1] || null;
}
let Tt = 1;
function Yt(e, t = !1) {
  Tt += e, e < 0 && he && t && (he.hasOnce = !0);
}
function Lr(e) {
  return e.dynamicChildren = Tt > 0 ? he || tt : null, Il(), Tt > 0 && he && he.push(e), e;
}
function Xe(e, t, s, n, r, i) {
  return Lr(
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
function Xt(e, t, s, n, r) {
  return Lr(
    G(
      e,
      t,
      s,
      n,
      r,
      !0
    )
  );
}
function Ct(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function dt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Hr = ({ key: e }) => e ?? null, Bt = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? J(e) || X(e) || R(e) ? { i: fe, r: e, k: t, f: !!s } : e : null);
function q(e, t = null, s = null, n = 0, r = null, i = e === de ? 0 : 1, l = !1, o = !1) {
  const f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Hr(t),
    ref: t && Bt(t),
    scopeId: hr,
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
    ctx: fe
  };
  return o ? (tn(f, s), i & 128 && e.normalize(f)) : s && (f.shapeFlag |= J(s) ? 8 : 16), Tt > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  he && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (f.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  f.patchFlag !== 32 && he.push(f), f;
}
const G = Rl;
function Rl(e, t = null, s = null, n = 0, r = null, i = !1) {
  if ((!e || e === Qi) && (e = $e), Ct(e)) {
    const o = lt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && tn(o, s), Tt > 0 && !i && he && (o.shapeFlag & 6 ? he[he.indexOf(e)] = o : he.push(o)), o.patchFlag = -2, o;
  }
  if (Bl(e) && (e = e.__vccOpts), t) {
    t = Fl(t);
    let { class: o, style: f } = t;
    o && !J(o) && (t.class = Ot(o)), K(f) && (Ys(f) && !P(f) && (f = Z({}, f)), t.style = Bs(f));
  }
  const l = J(e) ? 1 : Dr(e) ? 128 : ji(e) ? 64 : K(e) ? 4 : R(e) ? 2 : 0;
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
function Fl(e) {
  return e ? Ys(e) || Tr(e) ? Z({}, e) : e : null;
}
function lt(e, t, s = !1, n = !1) {
  const { props: r, ref: i, patchFlag: l, children: o, transition: f } = e, h = t ? $l(r || {}, t) : r, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && Hr(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && i ? P(i) ? i.concat(Bt(t)) : [i, Bt(t)] : Bt(t)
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
  return f && n && Zs(
    a,
    f.clone(a)
  ), a;
}
function Nr(e = " ", t = 0) {
  return G(fs, null, e, t);
}
function Ds(e = "", t = !1) {
  return t ? (_e(), Xt($e, null, e)) : G($e, null, e);
}
function Te(e) {
  return e == null || typeof e == "boolean" ? G($e) : P(e) ? G(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ct(e) ? Ue(e) : G(fs, null, String(e));
}
function Ue(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : lt(e);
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
      const r = t.default;
      r && (r._c && (r._d = !1), tn(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !Tr(t) ? t._ctx = fe : r === 3 && fe && (fe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else R(t) ? (t = { default: t, _ctx: fe }, s = 32) : (t = String(t), n & 64 ? (s = 16, t = [Nr(t)]) : s = 8);
  e.children = t, e.shapeFlag |= s;
}
function $l(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Ot([t.class, n.class]));
      else if (r === "style")
        t.style = Bs([t.style, n.style]);
      else if (es(r)) {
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
const Dl = xr();
let Ll = 0;
function Hl(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || Dl, i = {
    uid: Ll++,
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
    scope: new ni(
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
    propsOptions: Er(n, r),
    emitsOptions: $r(n, r),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Tl.bind(null, i), e.ce && e.ce(i), i;
}
let re = null;
const jr = () => re || fe;
let Zt, Ls;
{
  const e = ns(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (i) => {
      r.length > 1 ? r.forEach((l) => l(i)) : r[0](i);
    };
  };
  Zt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => re = s
  ), Ls = t(
    "__VUE_SSR_SETTERS__",
    (s) => Et = s
  );
}
const Pt = (e) => {
  const t = re;
  return Zt(e), e.scope.on(), () => {
    e.scope.off(), Zt(t);
  };
}, Tn = () => {
  re && re.scope.off(), Zt(null);
};
function Ur(e) {
  return e.vnode.shapeFlag & 4;
}
let Et = !1;
function Nl(e, t = !1, s = !1) {
  t && Ls(t);
  const { props: n, children: r } = e.vnode, i = Ur(e);
  fl(e, n, i, t), hl(e, r, s || t);
  const l = i ? jl(e, t) : void 0;
  return t && Ls(!1), l;
}
function jl(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, el);
  const { setup: n } = s;
  if (n) {
    Re();
    const r = e.setupContext = n.length > 1 ? Vl(e) : null, i = Pt(e), l = At(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = Un(l);
    if (Fe(), i(), (o || e.sp) && !rt(e) && pr(e), o) {
      if (l.then(Tn, Tn), t)
        return l.then((f) => {
          Cn(e, f);
        }).catch((f) => {
          is(f, e, 0);
        });
      e.asyncDep = l;
    } else
      Cn(e, l);
  } else
    Vr(e);
}
function Cn(e, t, s) {
  R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : K(t) && (e.setupState = cr(t)), Vr(e);
}
function Vr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || Ce);
  {
    const r = Pt(e);
    Re();
    try {
      tl(e);
    } finally {
      Fe(), r();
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
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(cr(Ti(e.exposed)), {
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
function Bl(e) {
  return R(e) && "__vccOpts" in e;
}
const Kl = (e, t) => Ii(e, t, Et);
function Ss(e, t, s) {
  try {
    Yt(-1);
    const n = arguments.length;
    return n === 2 ? K(t) && !P(t) ? Ct(t) ? G(e, null, [t]) : G(e, t) : G(e, null, t) : (n > 3 ? s = Array.prototype.slice.call(arguments, 2) : n === 3 && Ct(s) && (s = [s]), G(e, t, s));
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
const Br = Hs ? (e) => Hs.createHTML(e) : (e) => e, kl = "http://www.w3.org/2000/svg", ql = "http://www.w3.org/1998/Math/MathML", Ae = typeof document < "u" ? document : null, On = Ae && /* @__PURE__ */ Ae.createElement("template"), zl = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? Ae.createElementNS(kl, e) : t === "mathml" ? Ae.createElementNS(ql, e) : s ? Ae.createElement(e, { is: s }) : Ae.createElement(e);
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
      On.innerHTML = Br(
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
  const n = e.style, r = J(s);
  let i = !1;
  if (s && !r) {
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
      l === "display" && (i = !0), Kt(n, l, s[l]);
  } else if (r) {
    if (t !== s) {
      const l = n[Xl];
      l && (s += ";" + l), n.cssText = s, i = Zl.test(s);
    }
  } else t && e.removeAttribute("style");
  An in e && (e[An] = i ? n.display : "", e[Yl] && (n.display = "none"));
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
      Ke(n),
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
  let n = Ie(t);
  if (n !== "filter" && n in e)
    return ws[t] = n;
  n = Kn(n);
  for (let r = 0; r < Mn.length; r++) {
    const i = Mn[r] + n;
    if (i in e)
      return ws[t] = i;
  }
  return t;
}
const In = "http://www.w3.org/1999/xlink";
function Rn(e, t, s, n, r, i = si(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(In, t.slice(6, t.length)) : e.setAttributeNS(In, t, s) : s == null || i && !kn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : De(s) ? String(s) : s
  );
}
function Fn(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Br(s) : s);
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
    o === "boolean" ? s = kn(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(r || t);
}
function to(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function so(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const $n = Symbol("_vei");
function no(e, t, s, n, r = null) {
  const i = e[$n] || (e[$n] = {}), l = i[t];
  if (n && l)
    l.value = n;
  else {
    const [o, f] = ro(t);
    if (n) {
      const h = i[t] = oo(
        n,
        r
      );
      to(e, o, h, f);
    } else l && (so(e, o, l, f), i[t] = void 0);
  }
}
const Dn = /(?:Once|Passive|Capture)$/;
function ro(e) {
  let t;
  if (Dn.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Dn); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ke(e.slice(2)), t];
}
let Ts = 0;
const io = /* @__PURE__ */ Promise.resolve(), lo = () => Ts || (io.then(() => Ts = 0), Ts = Date.now());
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
      (n) => (r) => !r._stopped && n && n(r)
    );
  } else
    return t;
}
const Ln = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fo = (e, t, s, n, r, i) => {
  const l = r === "svg";
  t === "class" ? Jl(e, n, l) : t === "style" ? Ql(e, s, n) : es(t) ? js(t) || no(e, t, s, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : uo(e, t, n, l)) ? (Fn(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Rn(e, t, n, l, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !J(n)) ? Fn(e, Ie(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Rn(e, t, n, l));
};
function uo(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ln(t) && R(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Ln(t) && J(s) ? !1 : t in e;
}
const ao = /* @__PURE__ */ Z({ patchProp: fo }, zl);
let Hn;
function ho() {
  return Hn || (Hn = gl(ao));
}
const po = ((...e) => {
  const t = ho().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = _o(n);
    if (!r) return;
    const i = t._component;
    !R(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const l = s(r, !1, go(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), l;
  }, t;
});
function go(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function _o(e) {
  return J(e) ? document.querySelector(e) : e;
}
const Kr = ({ items: e, label: t = "مسیر صفحه" }) => Ss(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: s, href: n }, r) => r === e.length - 1 ? Ss("span", { "aria-current": "page" }, s) : Ss("a", { href: n }, s)
  )
);
Kr.props = ["items", "label"];
const mo = ["width", "height"], bo = ["innerHTML"], vo = ["href"], Qt = {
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
      Pe(t) ? (_e(), Xe("g", {
        key: 0,
        innerHTML: Pe(t)[e.name]
      }, null, 8, bo)) : (_e(), Xe("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, vo))
    ], 8, mo));
  }
}, yo = { class: "between" }, xo = { class: "row" }, So = ["href"], wo = { class: "row" }, To = ["aria-label", "aria-pressed"], Co = { class: "between catalog-top" }, Eo = { key: 0 }, Oo = ["aria-label", "aria-expanded"], Ao = {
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
    return (n, r) => (_e(), Xe(de, null, [
      q("header", null, [
        q("div", yo, [
          q("div", xo, [
            q("a", {
              class: "brand",
              href: e.home
            }, Be(e.brand), 9, So),
            r[2] || (r[2] = q("span", { class: "divider" }, null, -1)),
            q("strong", null, Be(e.title), 1),
            jt(n.$slots, "version")
          ]),
          q("div", wo, [
            jt(n.$slots, "actions"),
            q("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: r[0] || (r[0] = (i) => t.value = !t.value)
            }, [
              G(Qt, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, To)
          ])
        ])
      ]),
      q("div", {
        class: Ot(["layout", { rail: s.value }])
      }, [
        q("aside", null, [
          q("div", Co, [
            s.value ? Ds("", !0) : (_e(), Xe("b", Eo, Be(e.menu), 1)),
            q("button", {
              "aria-label": s.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !s.value,
              onClick: r[1] || (r[1] = (i) => {
                s.value = !s.value, n.$emit("toggle");
              })
            }, [
              G(Qt, {
                name: "panel-right",
                size: 18
              })
            ], 8, Oo)
          ]),
          jt(n.$slots, "navigation")
        ]),
        q("main", null, [
          jt(n.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, Po = (e, t) => {
  const s = e.__vccOpts || e;
  for (const [n, r] of t)
    s[n] = r;
  return s;
}, Mo = {
  key: 0,
  role: "alert"
}, Io = ["disabled"], Ro = ["aria-label", "title"], Fo = { key: 0 }, $o = { class: "heading" }, Do = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", s = (h, a) => t ? h : a, n = s("پیشخوان", "Dashboard"), r = Ht(localStorage.getItem("admin-theme") === "dark"), i = Ht(!1), l = Ht(!1), o = Ht(!1);
    xl(() => {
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
    return (h, a) => (_e(), Xt(Ao, {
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
      actions: Ut(() => [
        o.value ? (_e(), Xe("span", Mo, Be(s("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : Ds("", !0),
        q("button", {
          type: "button",
          class: "guide sign-out",
          disabled: l.value,
          onClick: f
        }, [
          G(Qt, { name: "log-out" }),
          Nr(Be(s("خروج", "Sign out")), 1)
        ], 8, Io)
      ]),
      navigation: Ut(() => [
        q("nav", {
          class: Ot(i.value ? "mini-nav" : "catalog-nav")
        }, [
          q("a", {
            href: "/admin",
            "aria-current": "page",
            "aria-label": Pe(n),
            title: Pe(n)
          }, [
            G(Qt, {
              name: "layout-dashboard",
              size: 17
            }),
            i.value ? Ds("", !0) : (_e(), Xe("span", Fo, Be(Pe(n)), 1))
          ], 8, Ro)
        ], 2)
      ]),
      default: Ut(() => [
        q("div", $o, [
          q("h1", null, Be(Pe(n)), 1)
        ]),
        G(Pe(Kr), {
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
}, Lo = /* @__PURE__ */ Po(Do, [["__scopeId", "data-v-22436d81"]]);
po(Lo).mount("#lab");
