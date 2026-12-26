function Tt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ca(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ve = {}, ll = [], kt = () => {
}, xi = () => !1, hn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), da = (e) => e.startsWith("onUpdate:"), We = Object.assign, fa = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, Bs = Object.prototype.hasOwnProperty, Ie = (e, t) => Bs.call(e, t), me = Array.isArray, nl = (e) => Ml(e) === "[object Map]", fl = (e) => Ml(e) === "[object Set]", Ea = (e) => Ml(e) === "[object Date]", ke = (e) => typeof e == "function", Be = (e) => typeof e == "string", vt = (e) => typeof e == "symbol", Me = (e) => e !== null && typeof e == "object", Ti = (e) => (Me(e) || ke(e)) && ke(e.then) && ke(e.catch), Vi = Object.prototype.toString, Ml = (e) => Vi.call(e), qs = (e) => Ml(e).slice(8, -1), Pi = (e) => Ml(e) === "[object Object]", va = (e) => Be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, yl = /* @__PURE__ */ ca(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), pn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, zs = /-\w/g, st = pn(
  (e) => e.replace(zs, (t) => t.slice(1).toUpperCase())
), Ks = /\B([A-Z])/g, _t = pn(
  (e) => e.replace(Ks, "-$1").toLowerCase()
), gn = pn((e) => e.charAt(0).toUpperCase() + e.slice(1)), In = pn(
  (e) => e ? `on${gn(e)}` : ""
), nt = (e, t) => !Object.is(e, t), Wl = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Oi = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, Ql = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ma;
const bn = () => Ma || (Ma = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Pl(e) {
  if (me(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Be(n) ? Gs(n) : Pl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Be(e) || Me(e))
    return e;
}
const Hs = /;(?![^(]*\))/g, Ws = /:([^]+)/, Js = /\/\*[^]*?\*\//g;
function Gs(e) {
  const t = {};
  return e.replace(Js, "").split(Hs).forEach((l) => {
    if (l) {
      const n = l.split(Ws);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function ot(e) {
  let t = "";
  if (Be(e))
    t = e;
  else if (me(e))
    for (let l = 0; l < e.length; l++) {
      const n = ot(e[l]);
      n && (t += n + " ");
    }
  else if (Me(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Xs = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ys = /* @__PURE__ */ ca(Xs);
function Ii(e) {
  return !!e || e === "";
}
function Zs(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = Xt(e[n], t[n]);
  return l;
}
function Xt(e, t) {
  if (e === t) return !0;
  let l = Ea(e), n = Ea(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = vt(e), n = vt(t), l || n)
    return e === t;
  if (l = me(e), n = me(t), l || n)
    return l && n ? Zs(e, t) : !1;
  if (l = Me(e), n = Me(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), r = t.hasOwnProperty(s);
      if (o && !r || !o && r || !Xt(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ma(e, t) {
  return e.findIndex((l) => Xt(l, t));
}
const Ai = (e) => !!(e && e.__v_isRef === !0), p = (e) => Be(e) ? e : e == null ? "" : me(e) || Me(e) && (e.toString === Vi || !ke(e.toString)) ? Ai(e) ? p(e.value) : JSON.stringify(e, Ui, 2) : String(e), Ui = (e, t) => Ai(t) ? Ui(e, t.value) : nl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[An(n, i) + " =>"] = a, l),
    {}
  )
} : fl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => An(l))
} : vt(t) ? An(t) : Me(t) && !me(t) && !Pi(t) ? String(t) : t, An = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    vt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let tt;
class Qs {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = tt, !t && tt && (this.index = (tt.scopes || (tt.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, l;
      if (this.scopes)
        for (t = 0, l = this.scopes.length; t < l; t++)
          this.scopes[t].pause();
      for (t = 0, l = this.effects.length; t < l; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, l;
      if (this.scopes)
        for (t = 0, l = this.scopes.length; t < l; t++)
          this.scopes[t].resume();
      for (t = 0, l = this.effects.length; t < l; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const l = tt;
      try {
        return tt = this, t();
      } finally {
        tt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = tt, tt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (tt = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let l, n;
      for (l = 0, n = this.effects.length; l < n; l++)
        this.effects[l].stop();
      for (this.effects.length = 0, l = 0, n = this.cleanups.length; l < n; l++)
        this.cleanups[l]();
      if (this.cleanups.length = 0, this.scopes) {
        for (l = 0, n = this.scopes.length; l < n; l++)
          this.scopes[l].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const a = this.parent.scopes.pop();
        a && a !== this && (this.parent.scopes[this.index] = a, a.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function eo() {
  return tt;
}
let je;
const Un = /* @__PURE__ */ new WeakSet();
class _i {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, tt && tt.active && tt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Un.has(this) && (Un.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Mi(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ra(this), Ri(this);
    const t = je, l = ft;
    je = this, ft = !0;
    try {
      return this.fn();
    } finally {
      ji(this), je = t, ft = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ga(t);
      this.deps = this.depsTail = void 0, Ra(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Un.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    zn(this) && this.run();
  }
  get dirty() {
    return zn(this);
  }
}
let Ei = 0, kl, wl;
function Mi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = wl, wl = e;
    return;
  }
  e.next = kl, kl = e;
}
function ha() {
  Ei++;
}
function pa() {
  if (--Ei > 0)
    return;
  if (wl) {
    let t = wl;
    for (wl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; kl; ) {
    let t = kl;
    for (kl = void 0; t; ) {
      const l = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = l;
    }
  }
  if (e) throw e;
}
function Ri(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ji(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), ga(n), to(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function zn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ni(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ni(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ol) || (e.globalVersion = Ol, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !zn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = je, n = ft;
  je = e, ft = !0;
  try {
    Ri(e);
    const a = e.fn(e._value);
    (t.version === 0 || nt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    je = l, ft = n, ji(e), e.flags &= -3;
  }
}
function ga(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      ga(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function to(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let ft = !0;
const Di = [];
function It() {
  Di.push(ft), ft = !1;
}
function At() {
  const e = Di.pop();
  ft = e === void 0 ? !0 : e;
}
function Ra(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = je;
    je = void 0;
    try {
      t();
    } finally {
      je = l;
    }
  }
}
let Ol = 0;
class lo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class yn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!je || !ft || je === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== je)
      l = this.activeLink = new lo(je, this), je.deps ? (l.prevDep = je.depsTail, je.depsTail.nextDep = l, je.depsTail = l) : je.deps = je.depsTail = l, Fi(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = je.depsTail, l.nextDep = void 0, je.depsTail.nextDep = l, je.depsTail = l, je.deps === l && (je.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Ol++, this.notify(t);
  }
  notify(t) {
    ha();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      pa();
    }
  }
}
function Fi(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Fi(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Kn = /* @__PURE__ */ new WeakMap(), Gt = Symbol(
  ""
), Hn = Symbol(
  ""
), Il = Symbol(
  ""
);
function Je(e, t, l) {
  if (ft && je) {
    let n = Kn.get(e);
    n || Kn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new yn()), a.map = n, a.key = l), a.track();
  }
}
function Vt(e, t, l, n, a, i) {
  const s = Kn.get(e);
  if (!s) {
    Ol++;
    return;
  }
  const o = (r) => {
    r && r.trigger();
  };
  if (ha(), t === "clear")
    s.forEach(o);
  else {
    const r = me(e), u = r && va(l);
    if (r && l === "length") {
      const f = Number(n);
      s.forEach((h, v) => {
        (v === "length" || v === Il || !vt(v) && v >= f) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Il)), t) {
        case "add":
          r ? u && o(s.get("length")) : (o(s.get(Gt)), nl(e) && o(s.get(Hn)));
          break;
        case "delete":
          r || (o(s.get(Gt)), nl(e) && o(s.get(Hn)));
          break;
        case "set":
          nl(e) && o(s.get(Gt));
          break;
      }
  }
  pa();
}
function Zt(e) {
  const t = Oe(e);
  return t === e ? t : (Je(t, "iterate", Il), rt(e) ? t : t.map(Ke));
}
function kn(e) {
  return Je(e = Oe(e), "iterate", Il), e;
}
const no = {
  __proto__: null,
  [Symbol.iterator]() {
    return _n(this, Symbol.iterator, Ke);
  },
  concat(...e) {
    return Zt(this).concat(
      ...e.map((t) => me(t) ? Zt(t) : t)
    );
  },
  entries() {
    return _n(this, "entries", (e) => (e[1] = Ke(e[1]), e));
  },
  every(e, t) {
    return St(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return St(this, "filter", e, t, (l) => l.map(Ke), arguments);
  },
  find(e, t) {
    return St(this, "find", e, t, Ke, arguments);
  },
  findIndex(e, t) {
    return St(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return St(this, "findLast", e, t, Ke, arguments);
  },
  findLastIndex(e, t) {
    return St(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return St(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return En(this, "includes", e);
  },
  indexOf(...e) {
    return En(this, "indexOf", e);
  },
  join(e) {
    return Zt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return En(this, "lastIndexOf", e);
  },
  map(e, t) {
    return St(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ml(this, "pop");
  },
  push(...e) {
    return ml(this, "push", e);
  },
  reduce(e, ...t) {
    return ja(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ja(this, "reduceRight", e, t);
  },
  shift() {
    return ml(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return St(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ml(this, "splice", e);
  },
  toReversed() {
    return Zt(this).toReversed();
  },
  toSorted(e) {
    return Zt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Zt(this).toSpliced(...e);
  },
  unshift(...e) {
    return ml(this, "unshift", e);
  },
  values() {
    return _n(this, "values", Ke);
  }
};
function _n(e, t, l) {
  const n = kn(e), a = n[t]();
  return n !== e && !rt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const ao = Array.prototype;
function St(e, t, l, n, a, i) {
  const s = kn(e), o = s !== e && !rt(e), r = s[t];
  if (r !== ao[t]) {
    const h = r.apply(e, i);
    return o ? Ke(h) : h;
  }
  let u = l;
  s !== e && (o ? u = function(h, v) {
    return l.call(this, Ke(h), v, e);
  } : l.length > 2 && (u = function(h, v) {
    return l.call(this, h, v, e);
  }));
  const f = r.call(s, u, n);
  return o && a ? a(f) : f;
}
function ja(e, t, l, n) {
  const a = kn(e);
  let i = l;
  return a !== e && (rt(e) ? l.length > 3 && (i = function(s, o, r) {
    return l.call(this, s, o, r, e);
  }) : i = function(s, o, r) {
    return l.call(this, s, Ke(o), r, e);
  }), a[t](i, ...n);
}
function En(e, t, l) {
  const n = Oe(e);
  Je(n, "iterate", Il);
  const a = n[t](...l);
  return (a === -1 || a === !1) && wa(l[0]) ? (l[0] = Oe(l[0]), n[t](...l)) : a;
}
function ml(e, t, l = []) {
  It(), ha();
  const n = Oe(e)[t].apply(e, l);
  return pa(), At(), n;
}
const io = /* @__PURE__ */ ca("__proto__,__v_isRef,__isVue"), Li = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(vt)
);
function so(e) {
  vt(e) || (e = String(e));
  const t = Oe(this);
  return Je(t, "has", e), t.hasOwnProperty(e);
}
class Bi {
  constructor(t = !1, l = !1) {
    this._isReadonly = t, this._isShallow = l;
  }
  get(t, l, n) {
    if (l === "__v_skip") return t.__v_skip;
    const a = this._isReadonly, i = this._isShallow;
    if (l === "__v_isReactive")
      return !a;
    if (l === "__v_isReadonly")
      return a;
    if (l === "__v_isShallow")
      return i;
    if (l === "__v_raw")
      return n === (a ? i ? go : Hi : i ? Ki : zi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = me(t);
    if (!a) {
      let r;
      if (s && (r = no[l]))
        return r;
      if (l === "hasOwnProperty")
        return so;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Xe(t) ? t : n
    );
    if ((vt(l) ? Li.has(l) : io(l)) || (a || Je(t, "get", l), i))
      return o;
    if (Xe(o)) {
      const r = s && va(l) ? o : o.value;
      return a && Me(r) ? Jn(r) : r;
    }
    return Me(o) ? a ? Jn(o) : ya(o) : o;
  }
}
class qi extends Bi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const r = Ft(i);
      if (!rt(n) && !Ft(n) && (i = Oe(i), n = Oe(n)), !me(t) && Xe(i) && !Xe(n))
        return r || (i.value = n), !0;
    }
    const s = me(t) && va(l) ? Number(l) < t.length : Ie(t, l), o = Reflect.set(
      t,
      l,
      n,
      Xe(t) ? t : a
    );
    return t === Oe(a) && (s ? nt(n, i) && Vt(t, "set", l, n) : Vt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ie(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Vt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!vt(l) || !Li.has(l)) && Je(t, "has", l), n;
  }
  ownKeys(t) {
    return Je(
      t,
      "iterate",
      me(t) ? "length" : Gt
    ), Reflect.ownKeys(t);
  }
}
class oo extends Bi {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, l) {
    return !0;
  }
  deleteProperty(t, l) {
    return !0;
  }
}
const ro = /* @__PURE__ */ new qi(), uo = /* @__PURE__ */ new oo(), co = /* @__PURE__ */ new qi(!0);
const Wn = (e) => e, Dl = (e) => Reflect.getPrototypeOf(e);
function fo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Oe(a), s = nl(i), o = e === "entries" || e === Symbol.iterator && s, r = e === "keys" && s, u = a[e](...n), f = l ? Wn : t ? en : Ke;
    return !t && Je(
      i,
      "iterate",
      r ? Hn : Gt
    ), {
      // iterator protocol
      next() {
        const { value: h, done: v } = u.next();
        return v ? { value: h, done: v } : {
          value: o ? [f(h[0]), f(h[1])] : f(h),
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
function Fl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function vo(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Oe(i), o = Oe(a);
      e || (nt(a, o) && Je(s, "get", a), Je(s, "get", o));
      const { has: r } = Dl(s), u = t ? Wn : e ? en : Ke;
      if (r.call(s, a))
        return u(i.get(a));
      if (r.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && Je(Oe(a), "iterate", Gt), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Oe(i), o = Oe(a);
      return e || (nt(a, o) && Je(s, "has", a), Je(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, r = Oe(o), u = t ? Wn : e ? en : Ke;
      return !e && Je(r, "iterate", Gt), o.forEach((f, h) => a.call(i, u(f), u(h), s));
    }
  };
  return We(
    l,
    e ? {
      add: Fl("add"),
      set: Fl("set"),
      delete: Fl("delete"),
      clear: Fl("clear")
    } : {
      add(a) {
        !t && !rt(a) && !Ft(a) && (a = Oe(a));
        const i = Oe(this);
        return Dl(i).has.call(i, a) || (i.add(a), Vt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !rt(i) && !Ft(i) && (i = Oe(i));
        const s = Oe(this), { has: o, get: r } = Dl(s);
        let u = o.call(s, a);
        u || (a = Oe(a), u = o.call(s, a));
        const f = r.call(s, a);
        return s.set(a, i), u ? nt(i, f) && Vt(s, "set", a, i) : Vt(s, "add", a, i), this;
      },
      delete(a) {
        const i = Oe(this), { has: s, get: o } = Dl(i);
        let r = s.call(i, a);
        r || (a = Oe(a), r = s.call(i, a)), o && o.call(i, a);
        const u = i.delete(a);
        return r && Vt(i, "delete", a, void 0), u;
      },
      clear() {
        const a = Oe(this), i = a.size !== 0, s = a.clear();
        return i && Vt(
          a,
          "clear",
          void 0,
          void 0
        ), s;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((a) => {
    l[a] = fo(a, e, t);
  }), l;
}
function ba(e, t) {
  const l = vo(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ie(l, a) && a in n ? l : n,
    a,
    i
  );
}
const mo = {
  get: /* @__PURE__ */ ba(!1, !1)
}, ho = {
  get: /* @__PURE__ */ ba(!1, !0)
}, po = {
  get: /* @__PURE__ */ ba(!0, !1)
};
const zi = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap(), go = /* @__PURE__ */ new WeakMap();
function bo(e) {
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
function yo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : bo(qs(e));
}
function ya(e) {
  return Ft(e) ? e : ka(
    e,
    !1,
    ro,
    mo,
    zi
  );
}
function ko(e) {
  return ka(
    e,
    !1,
    co,
    ho,
    Ki
  );
}
function Jn(e) {
  return ka(
    e,
    !0,
    uo,
    po,
    Hi
  );
}
function ka(e, t, l, n, a) {
  if (!Me(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = yo(e);
  if (i === 0)
    return e;
  const s = a.get(e);
  if (s)
    return s;
  const o = new Proxy(
    e,
    i === 2 ? n : l
  );
  return a.set(e, o), o;
}
function al(e) {
  return Ft(e) ? al(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Ft(e) {
  return !!(e && e.__v_isReadonly);
}
function rt(e) {
  return !!(e && e.__v_isShallow);
}
function wa(e) {
  return e ? !!e.__v_raw : !1;
}
function Oe(e) {
  const t = e && e.__v_raw;
  return t ? Oe(t) : e;
}
function wo(e) {
  return !Ie(e, "__v_skip") && Object.isExtensible(e) && Oi(e, "__v_skip", !0), e;
}
const Ke = (e) => Me(e) ? ya(e) : e, en = (e) => Me(e) ? Jn(e) : e;
function Xe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function x(e) {
  return Wi(e, !1);
}
function gl(e) {
  return Wi(e, !0);
}
function Wi(e, t) {
  return Xe(e) ? e : new Co(e, t);
}
class Co {
  constructor(t, l) {
    this.dep = new yn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Oe(t), this._value = l ? t : Ke(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || rt(t) || Ft(t);
    t = n ? t : Oe(t), nt(t, l) && (this._rawValue = t, this._value = n ? t : Ke(t), this.dep.trigger());
  }
}
function ue(e) {
  return Xe(e) ? e.value : e;
}
const So = {
  get: (e, t, l) => t === "__v_raw" ? e : ue(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return Xe(a) && !Xe(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function Ji(e) {
  return al(e) ? e : new Proxy(e, So);
}
class $o {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new yn(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function xo(e) {
  return new $o(e);
}
class To {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new yn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ol - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    je !== this)
      return Mi(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ni(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Vo(e, t, l = !1) {
  let n, a;
  return ke(e) ? n = e : (n = e.get, a = e.set), new To(n, a, l);
}
const Ll = {}, tn = /* @__PURE__ */ new WeakMap();
let Ht;
function Po(e, t = !1, l = Ht) {
  if (l) {
    let n = tn.get(l);
    n || tn.set(l, n = []), n.push(e);
  }
}
function Oo(e, t, l = Ve) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: r } = l, u = (I) => a ? I : rt(I) || a === !1 || a === 0 ? Pt(I, 1) : Pt(I);
  let f, h, v, b, k = !1, V = !1;
  if (Xe(e) ? (h = () => e.value, k = rt(e)) : al(e) ? (h = () => u(e), k = !0) : me(e) ? (V = !0, k = e.some((I) => al(I) || rt(I)), h = () => e.map((I) => {
    if (Xe(I))
      return I.value;
    if (al(I))
      return u(I);
    if (ke(I))
      return r ? r(I, 2) : I();
  })) : ke(e) ? t ? h = r ? () => r(e, 2) : e : h = () => {
    if (v) {
      It();
      try {
        v();
      } finally {
        At();
      }
    }
    const I = Ht;
    Ht = f;
    try {
      return r ? r(e, 3, [b]) : e(b);
    } finally {
      Ht = I;
    }
  } : h = kt, t && a) {
    const I = h, ae = a === !0 ? 1 / 0 : a;
    h = () => Pt(I(), ae);
  }
  const _ = eo(), F = () => {
    f.stop(), _ && _.active && fa(_.effects, f);
  };
  if (i && t) {
    const I = t;
    t = (...ae) => {
      I(...ae), F();
    };
  }
  let ee = V ? new Array(e.length).fill(Ll) : Ll;
  const W = (I) => {
    if (!(!(f.flags & 1) || !f.dirty && !I))
      if (t) {
        const ae = f.run();
        if (a || k || (V ? ae.some((oe, te) => nt(oe, ee[te])) : nt(ae, ee))) {
          v && v();
          const oe = Ht;
          Ht = f;
          try {
            const te = [
              ae,
              // pass undefined as the old value when it's changed for the first time
              ee === Ll ? void 0 : V && ee[0] === Ll ? [] : ee,
              b
            ];
            ee = ae, r ? r(t, 3, te) : (
              // @ts-expect-error
              t(...te)
            );
          } finally {
            Ht = oe;
          }
        }
      } else
        f.run();
  };
  return o && o(W), f = new _i(h), f.scheduler = s ? () => s(W, !1) : W, b = (I) => Po(I, !1, f), v = f.onStop = () => {
    const I = tn.get(f);
    if (I) {
      if (r)
        r(I, 4);
      else
        for (const ae of I) ae();
      tn.delete(f);
    }
  }, t ? n ? W(!0) : ee = f.run() : s ? s(W.bind(null, !0), !0) : f.run(), F.pause = f.pause.bind(f), F.resume = f.resume.bind(f), F.stop = F, F;
}
function Pt(e, t = 1 / 0, l) {
  if (t <= 0 || !Me(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, Xe(e))
    Pt(e.value, t, l);
  else if (me(e))
    for (let n = 0; n < e.length; n++)
      Pt(e[n], t, l);
  else if (fl(e) || nl(e))
    e.forEach((n) => {
      Pt(n, t, l);
    });
  else if (Pi(e)) {
    for (const n in e)
      Pt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Pt(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Rl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    wn(a, t, l);
  }
}
function wt(e, t, l, n) {
  if (ke(e)) {
    const a = Rl(e, t, l, n);
    return a && Ti(a) && a.catch((i) => {
      wn(i, t, l);
    }), a;
  }
  if (me(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(wt(e[i], t, l, n));
    return a;
  }
}
function wn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ve;
  if (t) {
    let o = t.parent;
    const r = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const f = o.ec;
      if (f) {
        for (let h = 0; h < f.length; h++)
          if (f[h](e, r, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      It(), Rl(i, null, 10, [
        e,
        r,
        u
      ]), At();
      return;
    }
  }
  Io(e, l, a, n, s);
}
function Io(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Qe = [];
let pt = -1;
const il = [];
let jt = null, Qt = 0;
const Gi = /* @__PURE__ */ Promise.resolve();
let ln = null;
function Cn(e) {
  const t = ln || Gi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ao(e) {
  let t = pt + 1, l = Qe.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = Qe[n], i = Al(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function Ca(e) {
  if (!(e.flags & 1)) {
    const t = Al(e), l = Qe[Qe.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Al(l) ? Qe.push(e) : Qe.splice(Ao(t), 0, e), e.flags |= 1, Xi();
  }
}
function Xi() {
  ln || (ln = Gi.then(Zi));
}
function Uo(e) {
  me(e) ? il.push(...e) : jt && e.id === -1 ? jt.splice(Qt + 1, 0, e) : e.flags & 1 || (il.push(e), e.flags |= 1), Xi();
}
function Na(e, t, l = pt + 1) {
  for (; l < Qe.length; l++) {
    const n = Qe[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      Qe.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Yi(e) {
  if (il.length) {
    const t = [...new Set(il)].sort(
      (l, n) => Al(l) - Al(n)
    );
    if (il.length = 0, jt) {
      jt.push(...t);
      return;
    }
    for (jt = t, Qt = 0; Qt < jt.length; Qt++) {
      const l = jt[Qt];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    jt = null, Qt = 0;
  }
}
const Al = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Zi(e) {
  try {
    for (pt = 0; pt < Qe.length; pt++) {
      const t = Qe[pt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Rl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; pt < Qe.length; pt++) {
      const t = Qe[pt];
      t && (t.flags &= -2);
    }
    pt = -1, Qe.length = 0, Yi(), ln = null, (Qe.length || il.length) && Zi();
  }
}
let He = null, Qi = null;
function nn(e) {
  const t = He;
  return He = e, Qi = e && e.type.__scopeId || null, t;
}
function De(e, t = He, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && rn(-1);
    const i = nn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      nn(i), n._d && rn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function fe(e, t) {
  if (He === null)
    return e;
  const l = Tn(He), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, r = Ve] = t[a];
    i && (ke(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Pt(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: r
    }));
  }
  return e;
}
function zt(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let r = o.dir[n];
    r && (It(), wt(r, l, 8, [
      e.el,
      o,
      e,
      t
    ]), At());
  }
}
const es = Symbol("_vte"), _o = (e) => e.__isTeleport, Cl = (e) => e && (e.disabled || e.disabled === ""), Da = (e) => e && (e.defer || e.defer === ""), Fa = (e) => typeof SVGElement < "u" && e instanceof SVGElement, La = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Gn = (e, t) => {
  const l = e && e.to;
  return Be(l) ? t ? t(l) : null : l;
}, ts = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, r, u) {
    const {
      mc: f,
      pc: h,
      pbc: v,
      o: { insert: b, querySelector: k, createText: V, createComment: _ }
    } = u, F = Cl(t.props);
    let { shapeFlag: ee, children: W, dynamicChildren: I } = t;
    if (e == null) {
      const ae = t.el = V(""), oe = t.anchor = V("");
      b(ae, l, n), b(oe, l, n);
      const te = (ye, Ce) => {
        ee & 16 && f(
          W,
          ye,
          Ce,
          a,
          i,
          s,
          o,
          r
        );
      }, be = () => {
        const ye = t.target = Gn(t.props, k), Ce = ls(ye, t, V, b);
        ye && (s !== "svg" && Fa(ye) ? s = "svg" : s !== "mathml" && La(ye) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ye), F || (te(ye, Ce), Jl(t, !1)));
      };
      F && (te(l, oe), Jl(t, !0)), Da(t.props) ? (t.el.__isMounted = !1, Ze(() => {
        be(), delete t.el.__isMounted;
      }, i)) : be();
    } else {
      if (Da(t.props) && e.el.__isMounted === !1) {
        Ze(() => {
          ts.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            r,
            u
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const ae = t.anchor = e.anchor, oe = t.target = e.target, te = t.targetAnchor = e.targetAnchor, be = Cl(e.props), ye = be ? l : oe, Ce = be ? ae : te;
      if (s === "svg" || Fa(oe) ? s = "svg" : (s === "mathml" || La(oe)) && (s = "mathml"), I ? (v(
        e.dynamicChildren,
        I,
        ye,
        a,
        i,
        s,
        o
      ), Ta(e, t, !0)) : r || h(
        e,
        t,
        ye,
        Ce,
        a,
        i,
        s,
        o,
        !1
      ), F)
        be ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Bl(
          t,
          l,
          ae,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const xe = t.target = Gn(
          t.props,
          k
        );
        xe && Bl(
          t,
          xe,
          null,
          u,
          0
        );
      } else be && Bl(
        t,
        oe,
        te,
        u,
        1
      );
      Jl(t, F);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: r,
      targetStart: u,
      targetAnchor: f,
      target: h,
      props: v
    } = e;
    if (h && (a(u), a(f)), i && a(r), s & 16) {
      const b = i || !Cl(v);
      for (let k = 0; k < o.length; k++) {
        const V = o[k];
        n(
          V,
          t,
          l,
          b,
          !!V.dynamicChildren
        );
      }
    }
  },
  move: Bl,
  hydrate: Eo
};
function Bl(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: r, children: u, props: f } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Cl(f)) && r & 16)
    for (let v = 0; v < u.length; v++)
      a(
        u[v],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function Eo(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: r, insert: u, createText: f }
}, h) {
  function v(V, _, F, ee) {
    _.anchor = h(
      s(V),
      _,
      o(V),
      l,
      n,
      a,
      i
    ), _.targetStart = F, _.targetAnchor = ee;
  }
  const b = t.target = Gn(
    t.props,
    r
  ), k = Cl(t.props);
  if (b) {
    const V = b._lpa || b.firstChild;
    if (t.shapeFlag & 16)
      if (k)
        v(
          e,
          t,
          V,
          V && s(V)
        );
      else {
        t.anchor = s(e);
        let _ = V;
        for (; _; ) {
          if (_ && _.nodeType === 8) {
            if (_.data === "teleport start anchor")
              t.targetStart = _;
            else if (_.data === "teleport anchor") {
              t.targetAnchor = _, b._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          _ = s(_);
        }
        t.targetAnchor || ls(b, t, f, u), h(
          V && s(V),
          t,
          b,
          l,
          n,
          a,
          i
        );
      }
    Jl(t, k);
  } else k && t.shapeFlag & 16 && v(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Mo = ts;
function Jl(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function ls(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[es] = i, e && (n(a, e), n(i, e)), i;
}
const Ro = Symbol("_leaveCb");
function Sa(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Sa(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Et(e, t) {
  return ke(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    We({ name: e.name }, t, { setup: e })
  ) : e;
}
function jl() {
  const e = Oa();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ns(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const an = /* @__PURE__ */ new WeakMap();
function Sl(e, t, l, n, a = !1) {
  if (me(e)) {
    e.forEach(
      (k, V) => Sl(
        k,
        t && (me(t) ? t[V] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (sl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Sl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Tn(n.component) : n.el, s = a ? null : i, { i: o, r } = e, u = t && t.r, f = o.refs === Ve ? o.refs = {} : o.refs, h = o.setupState, v = Oe(h), b = h === Ve ? xi : (k) => Ie(v, k);
  if (u != null && u !== r) {
    if (Ba(t), Be(u))
      f[u] = null, b(u) && (h[u] = null);
    else if (Xe(u)) {
      u.value = null;
      const k = t;
      k.k && (f[k.k] = null);
    }
  }
  if (ke(r))
    Rl(r, o, 12, [s, f]);
  else {
    const k = Be(r), V = Xe(r);
    if (k || V) {
      const _ = () => {
        if (e.f) {
          const F = k ? b(r) ? h[r] : f[r] : r.value;
          if (a)
            me(F) && fa(F, i);
          else if (me(F))
            F.includes(i) || F.push(i);
          else if (k)
            f[r] = [i], b(r) && (h[r] = f[r]);
          else {
            const ee = [i];
            r.value = ee, e.k && (f[e.k] = ee);
          }
        } else k ? (f[r] = s, b(r) && (h[r] = s)) : V && (r.value = s, e.k && (f[e.k] = s));
      };
      if (s) {
        const F = () => {
          _(), an.delete(e);
        };
        F.id = -1, an.set(e, F), Ze(F, l);
      } else
        Ba(e), _();
    }
  }
}
function Ba(e) {
  const t = an.get(e);
  t && (t.flags |= 8, an.delete(e));
}
bn().requestIdleCallback;
bn().cancelIdleCallback;
const sl = (e) => !!e.type.__asyncLoader, as = (e) => e.type.__isKeepAlive;
function jo(e, t) {
  is(e, "a", t);
}
function No(e, t) {
  is(e, "da", t);
}
function is(e, t, l = Ge) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Sn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      as(a.parent.vnode) && Do(n, t, l, a), a = a.parent;
  }
}
function Do(e, t, l, n) {
  const a = Sn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  vl(() => {
    fa(n[t], a);
  }, l);
}
function Sn(e, t, l = Ge, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      It();
      const o = Nl(l), r = wt(t, l, e, s);
      return o(), At(), r;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const Mt = (e) => (t, l = Ge) => {
  (!El || e === "sp") && Sn(e, (...n) => t(...n), l);
}, Fo = Mt("bm"), Bt = Mt("m"), Lo = Mt(
  "bu"
), Bo = Mt("u"), qo = Mt(
  "bum"
), vl = Mt("um"), zo = Mt(
  "sp"
), Ko = Mt("rtg"), Ho = Mt("rtc");
function Wo(e, t = Ge) {
  Sn("ec", e, t);
}
const Jo = "components";
function ss(e, t) {
  return Xo(Jo, e, !0, t) || e;
}
const Go = Symbol.for("v-ndc");
function Xo(e, t, l = !0, n = !1) {
  const a = He || Ge;
  if (a) {
    const i = a.type;
    {
      const o = jr(
        i,
        !1
      );
      if (o && (o === t || o === st(t) || o === gn(st(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      qa(a[e] || i[e], t) || // global registration
      qa(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function qa(e, t) {
  return e && (e[t] || e[st(t)] || e[gn(st(t))]);
}
function le(e, t, l, n) {
  let a;
  const i = l, s = me(e);
  if (s || Be(e)) {
    const o = s && al(e);
    let r = !1, u = !1;
    o && (r = !rt(e), u = Ft(e), e = kn(e)), a = new Array(e.length);
    for (let f = 0, h = e.length; f < h; f++)
      a[f] = t(
        r ? u ? en(Ke(e[f])) : Ke(e[f]) : e[f],
        f,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (Me(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, r) => t(o, r, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let r = 0, u = o.length; r < u; r++) {
        const f = o[r];
        a[r] = t(e[f], f, r, i);
      }
    }
  else
    a = [];
  return a;
}
function lt(e, t, l = {}, n, a) {
  if (He.ce || He.parent && sl(He.parent) && He.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), c(), Ue(
      R,
      null,
      [se("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), c();
  const s = i && os(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, r = Ue(
    R,
    {
      key: (o && !vt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return r.scopeId && (r.slotScopeIds = [r.scopeId + "-s"]), i && i._c && (i._d = !0), r;
}
function os(e) {
  return e.some((t) => _l(t) ? !(t.type === Ut || t.type === R && !os(t.children)) : !0) ? e : null;
}
const Xn = (e) => e ? Ts(e) ? Tn(e) : Xn(e.parent) : null, $l = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ We(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Xn(e.parent),
    $root: (e) => Xn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => us(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ca(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Cn.bind(e.proxy)),
    $watch: (e) => yr.bind(e)
  })
), Mn = (e, t) => e !== Ve && !e.__isScriptSetup && Ie(e, t), Yo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: r } = e;
    let u;
    if (t[0] !== "$") {
      const b = s[t];
      if (b !== void 0)
        switch (b) {
          case 1:
            return n[t];
          case 2:
            return a[t];
          case 4:
            return l[t];
          case 3:
            return i[t];
        }
      else {
        if (Mn(n, t))
          return s[t] = 1, n[t];
        if (a !== Ve && Ie(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Ie(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ve && Ie(l, t))
          return s[t] = 4, l[t];
        Yn && (s[t] = 0);
      }
    }
    const f = $l[t];
    let h, v;
    if (f)
      return t === "$attrs" && Je(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Ve && Ie(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      v = r.config.globalProperties, Ie(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return Mn(a, t) ? (a[t] = l, !0) : n !== Ve && Ie(n, t) ? (n[t] = l, !0) : Ie(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let r, u;
    return !!(l[o] || e !== Ve && o[0] !== "$" && Ie(e, o) || Mn(t, o) || (r = i[0]) && Ie(r, o) || Ie(n, o) || Ie($l, o) || Ie(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ie(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function sn(e) {
  return me(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : me(e) && me(t) ? e.concat(t) : We({}, sn(e), sn(t));
}
let Yn = !0;
function Zo(e) {
  const t = us(e), l = e.proxy, n = e.ctx;
  Yn = !1, t.beforeCreate && za(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: r,
    inject: u,
    // lifecycle
    created: f,
    beforeMount: h,
    mounted: v,
    beforeUpdate: b,
    updated: k,
    activated: V,
    deactivated: _,
    beforeDestroy: F,
    beforeUnmount: ee,
    destroyed: W,
    unmounted: I,
    render: ae,
    renderTracked: oe,
    renderTriggered: te,
    errorCaptured: be,
    serverPrefetch: ye,
    // public API
    expose: Ce,
    inheritAttrs: xe,
    // assets
    components: A,
    directives: j,
    filters: E
  } = t;
  if (u && Qo(u, n, null), s)
    for (const C in s) {
      const y = s[C];
      ke(y) && (n[C] = y.bind(l));
    }
  if (a) {
    const C = a.call(l, l);
    Me(C) && (e.data = ya(C));
  }
  if (Yn = !0, i)
    for (const C in i) {
      const y = i[C], S = ke(y) ? y.bind(l, l) : ke(y.get) ? y.get.bind(l, l) : kt, N = !ke(y) && ke(y.set) ? y.set.bind(l) : kt, ge = re({
        get: S,
        set: N
      });
      Object.defineProperty(n, C, {
        enumerable: !0,
        configurable: !0,
        get: () => ge.value,
        set: (Ne) => ge.value = Ne
      });
    }
  if (o)
    for (const C in o)
      rs(o[C], n, l, C);
  if (r) {
    const C = ke(r) ? r.call(l) : r;
    Reflect.ownKeys(C).forEach((y) => {
      ir(y, C[y]);
    });
  }
  f && za(f, e, "c");
  function D(C, y) {
    me(y) ? y.forEach((S) => C(S.bind(l))) : y && C(y.bind(l));
  }
  if (D(Fo, h), D(Bt, v), D(Lo, b), D(Bo, k), D(jo, V), D(No, _), D(Wo, be), D(Ho, oe), D(Ko, te), D(qo, ee), D(vl, I), D(zo, ye), me(Ce))
    if (Ce.length) {
      const C = e.exposed || (e.exposed = {});
      Ce.forEach((y) => {
        Object.defineProperty(C, y, {
          get: () => l[y],
          set: (S) => l[y] = S,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  ae && e.render === kt && (e.render = ae), xe != null && (e.inheritAttrs = xe), A && (e.components = A), j && (e.directives = j), ye && ns(e);
}
function Qo(e, t, l = kt) {
  me(e) && (e = Zn(e));
  for (const n in e) {
    const a = e[n];
    let i;
    Me(a) ? "default" in a ? i = Gl(
      a.from || n,
      a.default,
      !0
    ) : i = Gl(a.from || n) : i = Gl(a), Xe(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function za(e, t, l) {
  wt(
    me(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function rs(e, t, l, n) {
  let a = n.includes(".") ? ks(l, n) : () => l[n];
  if (Be(e)) {
    const i = t[e];
    ke(i) && Fe(a, i);
  } else if (ke(e))
    Fe(a, e.bind(l));
  else if (Me(e))
    if (me(e))
      e.forEach((i) => rs(i, t, l, n));
    else {
      const i = ke(e.handler) ? e.handler.bind(l) : t[e.handler];
      ke(i) && Fe(a, i, e);
    }
}
function us(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let r;
  return o ? r = o : !a.length && !l && !n ? r = t : (r = {}, a.length && a.forEach(
    (u) => on(r, u, s, !0)
  ), on(r, t, s)), Me(t) && i.set(t, r), r;
}
function on(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && on(e, i, l, !0), a && a.forEach(
    (s) => on(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = er[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const er = {
  data: Ka,
  props: Ha,
  emits: Ha,
  // objects
  methods: bl,
  computed: bl,
  // lifecycle
  beforeCreate: Ye,
  created: Ye,
  beforeMount: Ye,
  mounted: Ye,
  beforeUpdate: Ye,
  updated: Ye,
  beforeDestroy: Ye,
  beforeUnmount: Ye,
  destroyed: Ye,
  unmounted: Ye,
  activated: Ye,
  deactivated: Ye,
  errorCaptured: Ye,
  serverPrefetch: Ye,
  // assets
  components: bl,
  directives: bl,
  // watch
  watch: lr,
  // provide / inject
  provide: Ka,
  inject: tr
};
function Ka(e, t) {
  return t ? e ? function() {
    return We(
      ke(e) ? e.call(this, this) : e,
      ke(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function tr(e, t) {
  return bl(Zn(e), Zn(t));
}
function Zn(e) {
  if (me(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function Ye(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function bl(e, t) {
  return e ? We(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ha(e, t) {
  return e ? me(e) && me(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : We(
    /* @__PURE__ */ Object.create(null),
    sn(e),
    sn(t ?? {})
  ) : t;
}
function lr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = We(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = Ye(e[n], t[n]);
  return l;
}
function cs() {
  return {
    app: null,
    config: {
      isNativeTag: xi,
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
let nr = 0;
function ar(e, t) {
  return function(n, a = null) {
    ke(n) || (n = We({}, n)), a != null && !Me(a) && (a = null);
    const i = cs(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let r = !1;
    const u = i.app = {
      _uid: nr++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Dr,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...h) {
        return s.has(f) || (f && ke(f.install) ? (s.add(f), f.install(u, ...h)) : ke(f) && (s.add(f), f(u, ...h))), u;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), u;
      },
      component(f, h) {
        return h ? (i.components[f] = h, u) : i.components[f];
      },
      directive(f, h) {
        return h ? (i.directives[f] = h, u) : i.directives[f];
      },
      mount(f, h, v) {
        if (!r) {
          const b = u._ceVNode || se(n, a);
          return b.appContext = i, v === !0 ? v = "svg" : v === !1 && (v = void 0), e(b, f, v), r = !0, u._container = f, f.__vue_app__ = u, Tn(b.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        r && (wt(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(f, h) {
        return i.provides[f] = h, u;
      },
      runWithContext(f) {
        const h = ol;
        ol = u;
        try {
          return f();
        } finally {
          ol = h;
        }
      }
    };
    return u;
  };
}
let ol = null;
function ir(e, t) {
  if (Ge) {
    let l = Ge.provides;
    const n = Ge.parent && Ge.parent.provides;
    n === l && (l = Ge.provides = Object.create(n)), l[e] = t;
  }
}
function Gl(e, t, l = !1) {
  const n = Oa();
  if (n || ol) {
    let a = ol ? ol._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && ke(t) ? t.call(n && n.proxy) : t;
  }
}
const ds = {}, fs = () => Object.create(ds), vs = (e) => Object.getPrototypeOf(e) === ds;
function sr(e, t, l, n = !1) {
  const a = {}, i = fs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ms(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : ko(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function or(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Oe(a), [r] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const f = e.vnode.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        let v = f[h];
        if ($n(e.emitsOptions, v))
          continue;
        const b = t[v];
        if (r)
          if (Ie(i, v))
            b !== i[v] && (i[v] = b, u = !0);
          else {
            const k = st(v);
            a[k] = Qn(
              r,
              o,
              k,
              b,
              e,
              !1
            );
          }
        else
          b !== i[v] && (i[v] = b, u = !0);
      }
    }
  } else {
    ms(e, t, a, i) && (u = !0);
    let f;
    for (const h in o)
      (!t || // for camelCase
      !Ie(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = _t(h)) === h || !Ie(t, f))) && (r ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[f] !== void 0) && (a[h] = Qn(
        r,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Ie(t, h)) && (delete i[h], u = !0);
  }
  u && Vt(e.attrs, "set", "");
}
function ms(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let r in t) {
      if (yl(r))
        continue;
      const u = t[r];
      let f;
      a && Ie(a, f = st(r)) ? !i || !i.includes(f) ? l[f] = u : (o || (o = {}))[f] = u : $n(e.emitsOptions, r) || (!(r in n) || u !== n[r]) && (n[r] = u, s = !0);
    }
  if (i) {
    const r = Oe(l), u = o || Ve;
    for (let f = 0; f < i.length; f++) {
      const h = i[f];
      l[h] = Qn(
        a,
        r,
        h,
        u[h],
        e,
        !Ie(u, h)
      );
    }
  }
  return s;
}
function Qn(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ie(s, "default");
    if (o && n === void 0) {
      const r = s.default;
      if (s.type !== Function && !s.skipFactory && ke(r)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const f = Nl(a);
          n = u[l] = r.call(
            null,
            t
          ), f();
        }
      } else
        n = r;
      a.ce && a.ce._setProp(l, n);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === _t(l)) && (n = !0));
  }
  return n;
}
const rr = /* @__PURE__ */ new WeakMap();
function hs(e, t, l = !1) {
  const n = l ? rr : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let r = !1;
  if (!ke(e)) {
    const f = (h) => {
      r = !0;
      const [v, b] = hs(h, t, !0);
      We(s, v), b && o.push(...b);
    };
    !l && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!i && !r)
    return Me(e) && n.set(e, ll), ll;
  if (me(i))
    for (let f = 0; f < i.length; f++) {
      const h = st(i[f]);
      Wa(h) && (s[h] = Ve);
    }
  else if (i)
    for (const f in i) {
      const h = st(f);
      if (Wa(h)) {
        const v = i[f], b = s[h] = me(v) || ke(v) ? { type: v } : We({}, v), k = b.type;
        let V = !1, _ = !0;
        if (me(k))
          for (let F = 0; F < k.length; ++F) {
            const ee = k[F], W = ke(ee) && ee.name;
            if (W === "Boolean") {
              V = !0;
              break;
            } else W === "String" && (_ = !1);
          }
        else
          V = ke(k) && k.name === "Boolean";
        b[
          0
          /* shouldCast */
        ] = V, b[
          1
          /* shouldCastTrue */
        ] = _, (V || Ie(b, "default")) && o.push(h);
      }
    }
  const u = [s, o];
  return Me(e) && n.set(e, u), u;
}
function Wa(e) {
  return e[0] !== "$" && !yl(e);
}
const $a = (e) => e === "_" || e === "_ctx" || e === "$stable", xa = (e) => me(e) ? e.map(bt) : [bt(e)], ur = (e, t, l) => {
  if (t._n)
    return t;
  const n = De((...a) => xa(t(...a)), l);
  return n._c = !1, n;
}, ps = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if ($a(a)) continue;
    const i = e[a];
    if (ke(i))
      t[a] = ur(a, i, n);
    else if (i != null) {
      const s = xa(i);
      t[a] = () => s;
    }
  }
}, gs = (e, t) => {
  const l = xa(t);
  e.slots.default = () => l;
}, bs = (e, t, l) => {
  for (const n in t)
    (l || !$a(n)) && (e[n] = t[n]);
}, cr = (e, t, l) => {
  const n = e.slots = fs();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (bs(n, t, l), l && Oi(n, "_", a, !0)) : ps(t, n);
  } else t && gs(e, t);
}, dr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Ve;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : bs(a, t, l) : (i = !t.$stable, ps(t, a)), s = t;
  } else t && (gs(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !$a(o) && s[o] == null && delete a[o];
}, Ze = Tr;
function fr(e) {
  return vr(e);
}
function vr(e, t) {
  const l = bn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: r,
    setText: u,
    setElementText: f,
    parentNode: h,
    nextSibling: v,
    setScopeId: b = kt,
    insertStaticContent: k
  } = e, V = (g, w, T, B = null, L = null, M = null, G = void 0, J = null, H = !!w.dynamicChildren) => {
    if (g === w)
      return;
    g && !hl(g, w) && (B = ie(g), Ne(g, L, M, !0), g = null), w.patchFlag === -2 && (H = !1, w.dynamicChildren = null);
    const { type: z, ref: ve, shapeFlag: Q } = w;
    switch (z) {
      case xn:
        _(g, w, T, B);
        break;
      case Ut:
        F(g, w, T, B);
        break;
      case jn:
        g == null && ee(w, T, B, G);
        break;
      case R:
        A(
          g,
          w,
          T,
          B,
          L,
          M,
          G,
          J,
          H
        );
        break;
      default:
        Q & 1 ? ae(
          g,
          w,
          T,
          B,
          L,
          M,
          G,
          J,
          H
        ) : Q & 6 ? j(
          g,
          w,
          T,
          B,
          L,
          M,
          G,
          J,
          H
        ) : (Q & 64 || Q & 128) && z.process(
          g,
          w,
          T,
          B,
          L,
          M,
          G,
          J,
          H,
          ne
        );
    }
    ve != null && L ? Sl(ve, g && g.ref, M, w || g, !w) : ve == null && g && g.ref != null && Sl(g.ref, null, M, g, !0);
  }, _ = (g, w, T, B) => {
    if (g == null)
      n(
        w.el = o(w.children),
        T,
        B
      );
    else {
      const L = w.el = g.el;
      w.children !== g.children && u(L, w.children);
    }
  }, F = (g, w, T, B) => {
    g == null ? n(
      w.el = r(w.children || ""),
      T,
      B
    ) : w.el = g.el;
  }, ee = (g, w, T, B) => {
    [g.el, g.anchor] = k(
      g.children,
      w,
      T,
      B,
      g.el,
      g.anchor
    );
  }, W = ({ el: g, anchor: w }, T, B) => {
    let L;
    for (; g && g !== w; )
      L = v(g), n(g, T, B), g = L;
    n(w, T, B);
  }, I = ({ el: g, anchor: w }) => {
    let T;
    for (; g && g !== w; )
      T = v(g), a(g), g = T;
    a(w);
  }, ae = (g, w, T, B, L, M, G, J, H) => {
    w.type === "svg" ? G = "svg" : w.type === "math" && (G = "mathml"), g == null ? oe(
      w,
      T,
      B,
      L,
      M,
      G,
      J,
      H
    ) : ye(
      g,
      w,
      L,
      M,
      G,
      J,
      H
    );
  }, oe = (g, w, T, B, L, M, G, J) => {
    let H, z;
    const { props: ve, shapeFlag: Q, transition: ce, dirs: he } = g;
    if (H = g.el = s(
      g.type,
      M,
      ve && ve.is,
      ve
    ), Q & 8 ? f(H, g.children) : Q & 16 && be(
      g.children,
      H,
      null,
      B,
      L,
      Rn(g, M),
      G,
      J
    ), he && zt(g, null, B, "created"), te(H, g, g.scopeId, G, B), ve) {
      for (const Ae in ve)
        Ae !== "value" && !yl(Ae) && i(H, Ae, null, ve[Ae], M, B);
      "value" in ve && i(H, "value", null, ve.value, M), (z = ve.onVnodeBeforeMount) && mt(z, B, g);
    }
    he && zt(g, null, B, "beforeMount");
    const we = mr(L, ce);
    we && ce.beforeEnter(H), n(H, w, T), ((z = ve && ve.onVnodeMounted) || we || he) && Ze(() => {
      z && mt(z, B, g), we && ce.enter(H), he && zt(g, null, B, "mounted");
    }, L);
  }, te = (g, w, T, B, L) => {
    if (T && b(g, T), B)
      for (let M = 0; M < B.length; M++)
        b(g, B[M]);
    if (L) {
      let M = L.subTree;
      if (w === M || Ss(M.type) && (M.ssContent === w || M.ssFallback === w)) {
        const G = L.vnode;
        te(
          g,
          G,
          G.scopeId,
          G.slotScopeIds,
          L.parent
        );
      }
    }
  }, be = (g, w, T, B, L, M, G, J, H = 0) => {
    for (let z = H; z < g.length; z++) {
      const ve = g[z] = J ? Nt(g[z]) : bt(g[z]);
      V(
        null,
        ve,
        w,
        T,
        B,
        L,
        M,
        G,
        J
      );
    }
  }, ye = (g, w, T, B, L, M, G) => {
    const J = w.el = g.el;
    let { patchFlag: H, dynamicChildren: z, dirs: ve } = w;
    H |= g.patchFlag & 16;
    const Q = g.props || Ve, ce = w.props || Ve;
    let he;
    if (T && Kt(T, !1), (he = ce.onVnodeBeforeUpdate) && mt(he, T, w, g), ve && zt(w, g, T, "beforeUpdate"), T && Kt(T, !0), (Q.innerHTML && ce.innerHTML == null || Q.textContent && ce.textContent == null) && f(J, ""), z ? Ce(
      g.dynamicChildren,
      z,
      J,
      T,
      B,
      Rn(w, L),
      M
    ) : G || y(
      g,
      w,
      J,
      null,
      T,
      B,
      Rn(w, L),
      M,
      !1
    ), H > 0) {
      if (H & 16)
        xe(J, Q, ce, T, L);
      else if (H & 2 && Q.class !== ce.class && i(J, "class", null, ce.class, L), H & 4 && i(J, "style", Q.style, ce.style, L), H & 8) {
        const we = w.dynamicProps;
        for (let Ae = 0; Ae < we.length; Ae++) {
          const Se = we[Ae], q = Q[Se], O = ce[Se];
          (O !== q || Se === "value") && i(J, Se, q, O, L, T);
        }
      }
      H & 1 && g.children !== w.children && f(J, w.children);
    } else !G && z == null && xe(J, Q, ce, T, L);
    ((he = ce.onVnodeUpdated) || ve) && Ze(() => {
      he && mt(he, T, w, g), ve && zt(w, g, T, "updated");
    }, B);
  }, Ce = (g, w, T, B, L, M, G) => {
    for (let J = 0; J < w.length; J++) {
      const H = g[J], z = w[J], ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        H.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (H.type === R || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !hl(H, z) || // - In the case of a component, it could contain anything.
        H.shapeFlag & 198) ? h(H.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          T
        )
      );
      V(
        H,
        z,
        ve,
        null,
        B,
        L,
        M,
        G,
        !0
      );
    }
  }, xe = (g, w, T, B, L) => {
    if (w !== T) {
      if (w !== Ve)
        for (const M in w)
          !yl(M) && !(M in T) && i(
            g,
            M,
            w[M],
            null,
            L,
            B
          );
      for (const M in T) {
        if (yl(M)) continue;
        const G = T[M], J = w[M];
        G !== J && M !== "value" && i(g, M, J, G, L, B);
      }
      "value" in T && i(g, "value", w.value, T.value, L);
    }
  }, A = (g, w, T, B, L, M, G, J, H) => {
    const z = w.el = g ? g.el : o(""), ve = w.anchor = g ? g.anchor : o("");
    let { patchFlag: Q, dynamicChildren: ce, slotScopeIds: he } = w;
    he && (J = J ? J.concat(he) : he), g == null ? (n(z, T, B), n(ve, T, B), be(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      w.children || [],
      T,
      ve,
      L,
      M,
      G,
      J,
      H
    )) : Q > 0 && Q & 64 && ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    g.dynamicChildren ? (Ce(
      g.dynamicChildren,
      ce,
      T,
      L,
      M,
      G,
      J
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (w.key != null || L && w === L.subTree) && Ta(
      g,
      w,
      !0
      /* shallow */
    )) : y(
      g,
      w,
      T,
      ve,
      L,
      M,
      G,
      J,
      H
    );
  }, j = (g, w, T, B, L, M, G, J, H) => {
    w.slotScopeIds = J, g == null ? w.shapeFlag & 512 ? L.ctx.activate(
      w,
      T,
      B,
      G,
      H
    ) : E(
      w,
      T,
      B,
      L,
      M,
      G,
      H
    ) : K(g, w, H);
  }, E = (g, w, T, B, L, M, G) => {
    const J = g.component = Ur(
      g,
      B,
      L
    );
    if (as(g) && (J.ctx.renderer = ne), _r(J, !1, G), J.asyncDep) {
      if (L && L.registerDep(J, D, G), !g.el) {
        const H = J.subTree = se(Ut);
        F(null, H, w, T), g.placeholder = H.el;
      }
    } else
      D(
        J,
        g,
        w,
        T,
        L,
        M,
        G
      );
  }, K = (g, w, T) => {
    const B = w.component = g.component;
    if ($r(g, w, T))
      if (B.asyncDep && !B.asyncResolved) {
        C(B, w, T);
        return;
      } else
        B.next = w, B.update();
    else
      w.el = g.el, B.vnode = w;
  }, D = (g, w, T, B, L, M, G) => {
    const J = () => {
      if (g.isMounted) {
        let { next: Q, bu: ce, u: he, parent: we, vnode: Ae } = g;
        {
          const de = ys(g);
          if (de) {
            Q && (Q.el = Ae.el, C(g, Q, G)), de.asyncDep.then(() => {
              g.isUnmounted || J();
            });
            return;
          }
        }
        let Se = Q, q;
        Kt(g, !1), Q ? (Q.el = Ae.el, C(g, Q, G)) : Q = Ae, ce && Wl(ce), (q = Q.props && Q.props.onVnodeBeforeUpdate) && mt(q, we, Q, Ae), Kt(g, !0);
        const O = Ga(g), $ = g.subTree;
        g.subTree = O, V(
          $,
          O,
          // parent may have changed if it's in a teleport
          h($.el),
          // anchor may have changed if it's in a fragment
          ie($),
          g,
          L,
          M
        ), Q.el = O.el, Se === null && xr(g, O.el), he && Ze(he, L), (q = Q.props && Q.props.onVnodeUpdated) && Ze(
          () => mt(q, we, Q, Ae),
          L
        );
      } else {
        let Q;
        const { el: ce, props: he } = w, { bm: we, m: Ae, parent: Se, root: q, type: O } = g, $ = sl(w);
        Kt(g, !1), we && Wl(we), !$ && (Q = he && he.onVnodeBeforeMount) && mt(Q, Se, w), Kt(g, !0);
        {
          q.ce && // @ts-expect-error _def is private
          q.ce._def.shadowRoot !== !1 && q.ce._injectChildStyle(O);
          const de = g.subTree = Ga(g);
          V(
            null,
            de,
            T,
            B,
            g,
            L,
            M
          ), w.el = de.el;
        }
        if (Ae && Ze(Ae, L), !$ && (Q = he && he.onVnodeMounted)) {
          const de = w;
          Ze(
            () => mt(Q, Se, de),
            L
          );
        }
        (w.shapeFlag & 256 || Se && sl(Se.vnode) && Se.vnode.shapeFlag & 256) && g.a && Ze(g.a, L), g.isMounted = !0, w = T = B = null;
      }
    };
    g.scope.on();
    const H = g.effect = new _i(J);
    g.scope.off();
    const z = g.update = H.run.bind(H), ve = g.job = H.runIfDirty.bind(H);
    ve.i = g, ve.id = g.uid, H.scheduler = () => Ca(ve), Kt(g, !0), z();
  }, C = (g, w, T) => {
    w.component = g;
    const B = g.vnode.props;
    g.vnode = w, g.next = null, or(g, w.props, B, T), dr(g, w.children, T), It(), Na(g), At();
  }, y = (g, w, T, B, L, M, G, J, H = !1) => {
    const z = g && g.children, ve = g ? g.shapeFlag : 0, Q = w.children, { patchFlag: ce, shapeFlag: he } = w;
    if (ce > 0) {
      if (ce & 128) {
        N(
          z,
          Q,
          T,
          B,
          L,
          M,
          G,
          J,
          H
        );
        return;
      } else if (ce & 256) {
        S(
          z,
          Q,
          T,
          B,
          L,
          M,
          G,
          J,
          H
        );
        return;
      }
    }
    he & 8 ? (ve & 16 && X(z, L, M), Q !== z && f(T, Q)) : ve & 16 ? he & 16 ? N(
      z,
      Q,
      T,
      B,
      L,
      M,
      G,
      J,
      H
    ) : X(z, L, M, !0) : (ve & 8 && f(T, ""), he & 16 && be(
      Q,
      T,
      B,
      L,
      M,
      G,
      J,
      H
    ));
  }, S = (g, w, T, B, L, M, G, J, H) => {
    g = g || ll, w = w || ll;
    const z = g.length, ve = w.length, Q = Math.min(z, ve);
    let ce;
    for (ce = 0; ce < Q; ce++) {
      const he = w[ce] = H ? Nt(w[ce]) : bt(w[ce]);
      V(
        g[ce],
        he,
        T,
        null,
        L,
        M,
        G,
        J,
        H
      );
    }
    z > ve ? X(
      g,
      L,
      M,
      !0,
      !1,
      Q
    ) : be(
      w,
      T,
      B,
      L,
      M,
      G,
      J,
      H,
      Q
    );
  }, N = (g, w, T, B, L, M, G, J, H) => {
    let z = 0;
    const ve = w.length;
    let Q = g.length - 1, ce = ve - 1;
    for (; z <= Q && z <= ce; ) {
      const he = g[z], we = w[z] = H ? Nt(w[z]) : bt(w[z]);
      if (hl(he, we))
        V(
          he,
          we,
          T,
          null,
          L,
          M,
          G,
          J,
          H
        );
      else
        break;
      z++;
    }
    for (; z <= Q && z <= ce; ) {
      const he = g[Q], we = w[ce] = H ? Nt(w[ce]) : bt(w[ce]);
      if (hl(he, we))
        V(
          he,
          we,
          T,
          null,
          L,
          M,
          G,
          J,
          H
        );
      else
        break;
      Q--, ce--;
    }
    if (z > Q) {
      if (z <= ce) {
        const he = ce + 1, we = he < ve ? w[he].el : B;
        for (; z <= ce; )
          V(
            null,
            w[z] = H ? Nt(w[z]) : bt(w[z]),
            T,
            we,
            L,
            M,
            G,
            J,
            H
          ), z++;
      }
    } else if (z > ce)
      for (; z <= Q; )
        Ne(g[z], L, M, !0), z++;
    else {
      const he = z, we = z, Ae = /* @__PURE__ */ new Map();
      for (z = we; z <= ce; z++) {
        const Re = w[z] = H ? Nt(w[z]) : bt(w[z]);
        Re.key != null && Ae.set(Re.key, z);
      }
      let Se, q = 0;
      const O = ce - we + 1;
      let $ = !1, de = 0;
      const qe = new Array(O);
      for (z = 0; z < O; z++) qe[z] = 0;
      for (z = he; z <= Q; z++) {
        const Re = g[z];
        if (q >= O) {
          Ne(Re, L, M, !0);
          continue;
        }
        let ze;
        if (Re.key != null)
          ze = Ae.get(Re.key);
        else
          for (Se = we; Se <= ce; Se++)
            if (qe[Se - we] === 0 && hl(Re, w[Se])) {
              ze = Se;
              break;
            }
        ze === void 0 ? Ne(Re, L, M, !0) : (qe[ze - we] = z + 1, ze >= de ? de = ze : $ = !0, V(
          Re,
          w[ze],
          T,
          null,
          L,
          M,
          G,
          J,
          H
        ), q++);
      }
      const Ct = $ ? hr(qe) : ll;
      for (Se = Ct.length - 1, z = O - 1; z >= 0; z--) {
        const Re = we + z, ze = w[Re], Ua = w[Re + 1], _a = Re + 1 < ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ua.el || Ua.placeholder
        ) : B;
        qe[z] === 0 ? V(
          null,
          ze,
          T,
          _a,
          L,
          M,
          G,
          J,
          H
        ) : $ && (Se < 0 || z !== Ct[Se] ? ge(ze, T, _a, 2) : Se--);
      }
    }
  }, ge = (g, w, T, B, L = null) => {
    const { el: M, type: G, transition: J, children: H, shapeFlag: z } = g;
    if (z & 6) {
      ge(g.component.subTree, w, T, B);
      return;
    }
    if (z & 128) {
      g.suspense.move(w, T, B);
      return;
    }
    if (z & 64) {
      G.move(g, w, T, ne);
      return;
    }
    if (G === R) {
      n(M, w, T);
      for (let Q = 0; Q < H.length; Q++)
        ge(H[Q], w, T, B);
      n(g.anchor, w, T);
      return;
    }
    if (G === jn) {
      W(g, w, T);
      return;
    }
    if (B !== 2 && z & 1 && J)
      if (B === 0)
        J.beforeEnter(M), n(M, w, T), Ze(() => J.enter(M), L);
      else {
        const { leave: Q, delayLeave: ce, afterLeave: he } = J, we = () => {
          g.ctx.isUnmounted ? a(M) : n(M, w, T);
        }, Ae = () => {
          M._isLeaving && M[Ro](
            !0
            /* cancelled */
          ), Q(M, () => {
            we(), he && he();
          });
        };
        ce ? ce(M, we, Ae) : Ae();
      }
    else
      n(M, w, T);
  }, Ne = (g, w, T, B = !1, L = !1) => {
    const {
      type: M,
      props: G,
      ref: J,
      children: H,
      dynamicChildren: z,
      shapeFlag: ve,
      patchFlag: Q,
      dirs: ce,
      cacheIndex: he
    } = g;
    if (Q === -2 && (L = !1), J != null && (It(), Sl(J, null, T, g, !0), At()), he != null && (w.renderCache[he] = void 0), ve & 256) {
      w.ctx.deactivate(g);
      return;
    }
    const we = ve & 1 && ce, Ae = !sl(g);
    let Se;
    if (Ae && (Se = G && G.onVnodeBeforeUnmount) && mt(Se, w, g), ve & 6)
      U(g.component, T, B);
    else {
      if (ve & 128) {
        g.suspense.unmount(T, B);
        return;
      }
      we && zt(g, null, w, "beforeUnmount"), ve & 64 ? g.type.remove(
        g,
        w,
        T,
        ne,
        B
      ) : z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (M !== R || Q > 0 && Q & 64) ? X(
        z,
        w,
        T,
        !1,
        !0
      ) : (M === R && Q & 384 || !L && ve & 16) && X(H, w, T), B && qt(g);
    }
    (Ae && (Se = G && G.onVnodeUnmounted) || we) && Ze(() => {
      Se && mt(Se, w, g), we && zt(g, null, w, "unmounted");
    }, T);
  }, qt = (g) => {
    const { type: w, el: T, anchor: B, transition: L } = g;
    if (w === R) {
      dt(T, B);
      return;
    }
    if (w === jn) {
      I(g);
      return;
    }
    const M = () => {
      a(T), L && !L.persisted && L.afterLeave && L.afterLeave();
    };
    if (g.shapeFlag & 1 && L && !L.persisted) {
      const { leave: G, delayLeave: J } = L, H = () => G(T, M);
      J ? J(g.el, M, H) : H();
    } else
      M();
  }, dt = (g, w) => {
    let T;
    for (; g !== w; )
      T = v(g), a(g), g = T;
    a(w);
  }, U = (g, w, T) => {
    const { bum: B, scope: L, job: M, subTree: G, um: J, m: H, a: z } = g;
    Ja(H), Ja(z), B && Wl(B), L.stop(), M && (M.flags |= 8, Ne(G, g, w, T)), J && Ze(J, w), Ze(() => {
      g.isUnmounted = !0;
    }, w);
  }, X = (g, w, T, B = !1, L = !1, M = 0) => {
    for (let G = M; G < g.length; G++)
      Ne(g[G], w, T, B, L);
  }, ie = (g) => {
    if (g.shapeFlag & 6)
      return ie(g.component.subTree);
    if (g.shapeFlag & 128)
      return g.suspense.next();
    const w = v(g.anchor || g.el), T = w && w[es];
    return T ? v(T) : w;
  };
  let pe = !1;
  const Te = (g, w, T) => {
    g == null ? w._vnode && Ne(w._vnode, null, null, !0) : V(
      w._vnode || null,
      g,
      w,
      null,
      null,
      null,
      T
    ), w._vnode = g, pe || (pe = !0, Na(), Yi(), pe = !1);
  }, ne = {
    p: V,
    um: Ne,
    m: ge,
    r: qt,
    mt: E,
    mc: be,
    pc: y,
    pbc: Ce,
    n: ie,
    o: e
  };
  return {
    render: Te,
    hydrate: void 0,
    createApp: ar(Te)
  };
}
function Rn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function Kt({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function mr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ta(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (me(n) && me(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Nt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Ta(s, o)), o.type === xn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Ut && !o.el && (o.el = s.el);
    }
}
function hr(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const r = e.length;
  for (n = 0; n < r; n++) {
    const u = e[n];
    if (u !== 0) {
      if (a = l[l.length - 1], e[a] < u) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < u ? i = o + 1 : s = o;
      u < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function ys(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ys(t);
}
function Ja(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const pr = Symbol.for("v-scx"), gr = () => Gl(pr);
function br(e, t) {
  return Va(
    e,
    null,
    { flush: "sync" }
  );
}
function Fe(e, t, l) {
  return Va(e, t, l);
}
function Va(e, t, l = Ve) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = We({}, l), r = t && n || !t && i !== "post";
  let u;
  if (El) {
    if (i === "sync") {
      const b = gr();
      u = b.__watcherHandles || (b.__watcherHandles = []);
    } else if (!r) {
      const b = () => {
      };
      return b.stop = kt, b.resume = kt, b.pause = kt, b;
    }
  }
  const f = Ge;
  o.call = (b, k, V) => wt(b, f, k, V);
  let h = !1;
  i === "post" ? o.scheduler = (b) => {
    Ze(b, f && f.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (b, k) => {
    k ? b() : Ca(b);
  }), o.augmentJob = (b) => {
    t && (b.flags |= 4), h && (b.flags |= 2, f && (b.id = f.uid, b.i = f));
  };
  const v = Oo(e, t, o);
  return El && (u ? u.push(v) : r && v()), v;
}
function yr(e, t, l) {
  const n = this.proxy, a = Be(e) ? e.includes(".") ? ks(n, e) : () => n[e] : e.bind(n, n);
  let i;
  ke(t) ? i = t : (i = t.handler, l = t);
  const s = Nl(this), o = Va(a, i.bind(n), l);
  return s(), o;
}
function ks(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function Rt(e, t, l = Ve) {
  const n = Oa(), a = st(t), i = _t(t), s = ws(e, a), o = xo((r, u) => {
    let f, h = Ve, v;
    return br(() => {
      const b = e[a];
      nt(f, b) && (f = b, u());
    }), {
      get() {
        return r(), l.get ? l.get(f) : f;
      },
      set(b) {
        const k = l.set ? l.set(b) : b;
        if (!nt(k, f) && !(h !== Ve && nt(b, h)))
          return;
        const V = n.vnode.props;
        V && // check if parent has passed v-model
        (t in V || a in V || i in V) && (`onUpdate:${t}` in V || `onUpdate:${a}` in V || `onUpdate:${i}` in V) || (f = b, u()), n.emit(`update:${t}`, k), nt(b, k) && nt(b, h) && !nt(k, v) && u(), h = b, v = k;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let r = 0;
    return {
      next() {
        return r < 2 ? { value: r++ ? s || Ve : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const ws = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${st(t)}Modifiers`] || e[`${_t(t)}Modifiers`];
function kr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ve;
  let a = l;
  const i = t.startsWith("update:"), s = i && ws(n, t.slice(7));
  s && (s.trim && (a = l.map((f) => Be(f) ? f.trim() : f)), s.number && (a = l.map(Ql)));
  let o, r = n[o = In(t)] || // also try camelCase event handler (#2249)
  n[o = In(st(t))];
  !r && i && (r = n[o = In(_t(t))]), r && wt(
    r,
    e,
    6,
    a
  );
  const u = n[o + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, wt(
      u,
      e,
      6,
      a
    );
  }
}
const wr = /* @__PURE__ */ new WeakMap();
function Cs(e, t, l = !1) {
  const n = l ? wr : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!ke(e)) {
    const r = (u) => {
      const f = Cs(u, t, !0);
      f && (o = !0, We(s, f));
    };
    !l && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  return !i && !o ? (Me(e) && n.set(e, null), null) : (me(i) ? i.forEach((r) => s[r] = null) : We(s, i), Me(e) && n.set(e, s), s);
}
function $n(e, t) {
  return !e || !hn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ie(e, t[0].toLowerCase() + t.slice(1)) || Ie(e, _t(t)) || Ie(e, t));
}
function Ga(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: r,
    render: u,
    renderCache: f,
    props: h,
    data: v,
    setupState: b,
    ctx: k,
    inheritAttrs: V
  } = e, _ = nn(e);
  let F, ee;
  try {
    if (l.shapeFlag & 4) {
      const I = a || n, ae = I;
      F = bt(
        u.call(
          ae,
          I,
          f,
          h,
          b,
          v,
          k
        )
      ), ee = o;
    } else {
      const I = t;
      F = bt(
        I.length > 1 ? I(
          h,
          { attrs: o, slots: s, emit: r }
        ) : I(
          h,
          null
        )
      ), ee = t.props ? o : Cr(o);
    }
  } catch (I) {
    xl.length = 0, wn(I, e, 1), F = se(Ut);
  }
  let W = F;
  if (ee && V !== !1) {
    const I = Object.keys(ee), { shapeFlag: ae } = W;
    I.length && ae & 7 && (i && I.some(da) && (ee = Sr(
      ee,
      i
    )), W = ul(W, ee, !1, !0));
  }
  return l.dirs && (W = ul(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(l.dirs) : l.dirs), l.transition && Sa(W, l.transition), F = W, nn(_), F;
}
const Cr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || hn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Sr = (e, t) => {
  const l = {};
  for (const n in e)
    (!da(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function $r(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: r } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && r >= 0) {
    if (r & 1024)
      return !0;
    if (r & 16)
      return n ? Xa(n, s, u) : !!s;
    if (r & 8) {
      const f = t.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        const v = f[h];
        if (s[v] !== n[v] && !$n(u, v))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? Xa(n, s, u) : !0 : !!s;
  return !1;
}
function Xa(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !$n(l, i))
      return !0;
  }
  return !1;
}
function xr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Ss = (e) => e.__isSuspense;
function Tr(e, t) {
  t && t.pendingBranch ? me(e) ? t.effects.push(...e) : t.effects.push(e) : Uo(e);
}
const R = Symbol.for("v-fgt"), xn = Symbol.for("v-txt"), Ut = Symbol.for("v-cmt"), jn = Symbol.for("v-stc"), xl = [];
let it = null;
function c(e = !1) {
  xl.push(it = e ? null : []);
}
function Vr() {
  xl.pop(), it = xl[xl.length - 1] || null;
}
let Ul = 1;
function rn(e, t = !1) {
  Ul += e, e < 0 && it && t && (it.hasOnce = !0);
}
function $s(e) {
  return e.dynamicChildren = Ul > 0 ? it || ll : null, Vr(), Ul > 0 && it && it.push(e), e;
}
function d(e, t, l, n, a, i) {
  return $s(
    m(
      e,
      t,
      l,
      n,
      a,
      i,
      !0
    )
  );
}
function Ue(e, t, l, n, a) {
  return $s(
    se(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function _l(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function hl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const xs = ({ key: e }) => e ?? null, Xl = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Be(e) || Xe(e) || ke(e) ? { i: He, r: e, k: t, f: !!l } : e : null);
function m(e, t = null, l = null, n = 0, a = null, i = e === R ? 0 : 1, s = !1, o = !1) {
  const r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && xs(t),
    ref: t && Xl(t),
    scopeId: Qi,
    slotScopeIds: null,
    children: l,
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
    dynamicProps: a,
    dynamicChildren: null,
    appContext: null,
    ctx: He
  };
  return o ? (Pa(r, l), i & 128 && e.normalize(r)) : l && (r.shapeFlag |= Be(l) ? 8 : 16), Ul > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  it && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && it.push(r), r;
}
const se = Pr;
function Pr(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Go) && (e = Ut), _l(e)) {
    const o = ul(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Pa(o, l), Ul > 0 && !i && it && (o.shapeFlag & 6 ? it[it.indexOf(e)] = o : it.push(o)), o.patchFlag = -2, o;
  }
  if (Nr(e) && (e = e.__vccOpts), t) {
    t = Or(t);
    let { class: o, style: r } = t;
    o && !Be(o) && (t.class = ot(o)), Me(r) && (wa(r) && !me(r) && (r = We({}, r)), t.style = Pl(r));
  }
  const s = Be(e) ? 1 : Ss(e) ? 128 : _o(e) ? 64 : Me(e) ? 4 : ke(e) ? 2 : 0;
  return m(
    e,
    t,
    l,
    n,
    a,
    s,
    i,
    !0
  );
}
function Or(e) {
  return e ? wa(e) || vs(e) ? We({}, e) : e : null;
}
function ul(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: r } = e, u = t ? rl(a || {}, t) : a, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && xs(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? me(i) ? i.concat(Xl(t)) : [i, Xl(t)] : Xl(t)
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
    patchFlag: t && e.type !== R ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: r,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && ul(e.ssContent),
    ssFallback: e.ssFallback && ul(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && n && Sa(
    f,
    r.clone(f)
  ), f;
}
function Y(e = " ", t = 0) {
  return se(xn, null, e, t);
}
function P(e = "", t = !1) {
  return t ? (c(), Ue(Ut, null, e)) : se(Ut, null, e);
}
function bt(e) {
  return e == null || typeof e == "boolean" ? se(Ut) : me(e) ? se(
    R,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : _l(e) ? Nt(e) : se(xn, null, String(e));
}
function Nt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ul(e);
}
function Pa(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (me(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Pa(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !vs(t) ? t._ctx = He : a === 3 && He && (He.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ke(t) ? (t = { default: t, _ctx: He }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [Y(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function rl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = ot([t.class, n.class]));
      else if (a === "style")
        t.style = Pl([t.style, n.style]);
      else if (hn(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(me(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function mt(e, t, l, n = null) {
  wt(e, t, 7, [
    l,
    n
  ]);
}
const Ir = cs();
let Ar = 0;
function Ur(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Ir, i = {
    uid: Ar++,
    vnode: e,
    type: n,
    parent: t,
    appContext: a,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Qs(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(a.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: hs(n, a),
    emitsOptions: Cs(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ve,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Ve,
    data: Ve,
    props: Ve,
    attrs: Ve,
    slots: Ve,
    refs: Ve,
    setupState: Ve,
    setupContext: null,
    // suspense related
    suspense: l,
    suspenseId: l ? l.pendingId : 0,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = kr.bind(null, i), e.ce && e.ce(i), i;
}
let Ge = null;
const Oa = () => Ge || He;
let un, ea;
{
  const e = bn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  un = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => Ge = l
  ), ea = t(
    "__VUE_SSR_SETTERS__",
    (l) => El = l
  );
}
const Nl = (e) => {
  const t = Ge;
  return un(e), e.scope.on(), () => {
    e.scope.off(), un(t);
  };
}, Ya = () => {
  Ge && Ge.scope.off(), un(null);
};
function Ts(e) {
  return e.vnode.shapeFlag & 4;
}
let El = !1;
function _r(e, t = !1, l = !1) {
  t && ea(t);
  const { props: n, children: a } = e.vnode, i = Ts(e);
  sr(e, n, i, t), cr(e, a, l || t);
  const s = i ? Er(e, t) : void 0;
  return t && ea(!1), s;
}
function Er(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Yo);
  const { setup: n } = l;
  if (n) {
    It();
    const a = e.setupContext = n.length > 1 ? Rr(e) : null, i = Nl(e), s = Rl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Ti(s);
    if (At(), i(), (o || e.sp) && !sl(e) && ns(e), o) {
      if (s.then(Ya, Ya), t)
        return s.then((r) => {
          Za(e, r);
        }).catch((r) => {
          wn(r, e, 0);
        });
      e.asyncDep = s;
    } else
      Za(e, s);
  } else
    Vs(e);
}
function Za(e, t, l) {
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Me(t) && (e.setupState = Ji(t)), Vs(e);
}
function Vs(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || kt);
  {
    const a = Nl(e);
    It();
    try {
      Zo(e);
    } finally {
      At(), a();
    }
  }
}
const Mr = {
  get(e, t) {
    return Je(e, "get", ""), e[t];
  }
};
function Rr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Mr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Tn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ji(wo(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in $l)
        return $l[l](e);
    },
    has(t, l) {
      return l in t || l in $l;
    }
  })) : e.proxy;
}
function jr(e, t = !0) {
  return ke(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Nr(e) {
  return ke(e) && "__vccOpts" in e;
}
const re = (e, t) => Vo(e, t, El);
function Z(e, t, l) {
  try {
    rn(-1);
    const n = arguments.length;
    return n === 2 ? Me(t) && !me(t) ? _l(t) ? se(e, null, [t]) : se(e, t) : se(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && _l(l) && (l = [l]), se(e, t, l));
  } finally {
    rn(1);
  }
}
const Dr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ta;
const Qa = typeof window < "u" && window.trustedTypes;
if (Qa)
  try {
    ta = /* @__PURE__ */ Qa.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ps = ta ? (e) => ta.createHTML(e) : (e) => e, Fr = "http://www.w3.org/2000/svg", Lr = "http://www.w3.org/1998/Math/MathML", xt = typeof document < "u" ? document : null, ei = xt && /* @__PURE__ */ xt.createElement("template"), Br = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? xt.createElementNS(Fr, e) : t === "mathml" ? xt.createElementNS(Lr, e) : l ? xt.createElement(e, { is: l }) : xt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => xt.createTextNode(e),
  createComment: (e) => xt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => xt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, l, n, a, i) {
    const s = l ? l.previousSibling : t.lastChild;
    if (a && (a === i || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), l), !(a === i || !(a = a.nextSibling)); )
        ;
    else {
      ei.innerHTML = Ps(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = ei.content;
      if (n === "svg" || n === "mathml") {
        const r = o.firstChild;
        for (; r.firstChild; )
          o.appendChild(r.firstChild);
        o.removeChild(r);
      }
      t.insertBefore(o, l);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      l ? l.previousSibling : t.lastChild
    ];
  }
}, qr = Symbol("_vtc");
function zr(e, t, l) {
  const n = e[qr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const cn = Symbol("_vod"), Os = Symbol("_vsh"), Kr = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[cn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : pl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), pl(e, !0), n.enter(e)) : n.leave(e, () => {
      pl(e, !1);
    }) : pl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    pl(e, t);
  }
};
function pl(e, t) {
  e.style.display = t ? e[cn] : "none", e[Os] = !t;
}
const Hr = Symbol(""), Wr = /(?:^|;)\s*display\s*:/;
function Jr(e, t, l) {
  const n = e.style, a = Be(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Be(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && Yl(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && Yl(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), Yl(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[Hr];
      s && (l += ";" + s), n.cssText = l, i = Wr.test(l);
    }
  } else t && e.removeAttribute("style");
  cn in e && (e[cn] = i ? n.display : "", e[Os] && (n.display = "none"));
}
const ti = /\s*!important$/;
function Yl(e, t, l) {
  if (me(l))
    l.forEach((n) => Yl(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Gr(e, t);
    ti.test(l) ? e.setProperty(
      _t(n),
      l.replace(ti, ""),
      "important"
    ) : e[n] = l;
  }
}
const li = ["Webkit", "Moz", "ms"], Nn = {};
function Gr(e, t) {
  const l = Nn[t];
  if (l)
    return l;
  let n = st(t);
  if (n !== "filter" && n in e)
    return Nn[t] = n;
  n = gn(n);
  for (let a = 0; a < li.length; a++) {
    const i = li[a] + n;
    if (i in e)
      return Nn[t] = i;
  }
  return t;
}
const ni = "http://www.w3.org/1999/xlink";
function ai(e, t, l, n, a, i = Ys(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(ni, t.slice(6, t.length)) : e.setAttributeNS(ni, t, l) : l == null || i && !Ii(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : vt(l) ? String(l) : l
  );
}
function ii(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Ps(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, r = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== r || !("_value" in e)) && (e.value = r), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = Ii(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function Ot(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function Xr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const si = Symbol("_vei");
function Yr(e, t, l, n, a = null) {
  const i = e[si] || (e[si] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, r] = Zr(t);
    if (n) {
      const u = i[t] = tu(
        n,
        a
      );
      Ot(e, o, u, r);
    } else s && (Xr(e, o, s, r), i[t] = void 0);
  }
}
const oi = /(?:Once|Passive|Capture)$/;
function Zr(e) {
  let t;
  if (oi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(oi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : _t(e.slice(2)), t];
}
let Dn = 0;
const Qr = /* @__PURE__ */ Promise.resolve(), eu = () => Dn || (Qr.then(() => Dn = 0), Dn = Date.now());
function tu(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    wt(
      lu(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = eu(), l;
}
function lu(e, t) {
  if (me(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const ri = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, nu = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? zr(e, n, s) : t === "style" ? Jr(e, l, n) : hn(t) ? da(t) || Yr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : au(e, t, n, s)) ? (ii(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ai(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Be(n)) ? ii(e, st(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), ai(e, t, n, s));
};
function au(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ri(t) && ke(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return ri(t) && Be(l) ? !1 : t in e;
}
const Lt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return me(t) ? (l) => Wl(t, l) : t;
};
function iu(e) {
  e.target.composing = !0;
}
function ui(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ut = Symbol("_assign"), Ee = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[ut] = Lt(a);
    const i = n || a.props && a.props.type === "number";
    Ot(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Ql(o)), e[ut](o);
    }), l && Ot(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Ot(e, "compositionstart", iu), Ot(e, "compositionend", ui), Ot(e, "change", ui));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[ut] = Lt(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ql(e.value) : e.value, r = t ?? "";
    o !== r && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === r) || (e.value = r));
  }
}, cl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[ut] = Lt(l), Ot(e, "change", () => {
      const n = e._modelValue, a = dl(e), i = e.checked, s = e[ut];
      if (me(n)) {
        const o = ma(n, a), r = o !== -1;
        if (i && !r)
          s(n.concat(a));
        else if (!i && r) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (fl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(As(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ci,
  beforeUpdate(e, t, l) {
    e[ut] = Lt(l), ci(e, t, l);
  }
};
function ci(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (me(t))
    a = ma(t, n.props.value) > -1;
  else if (fl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = Xt(t, As(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const Is = {
  created(e, { value: t }, l) {
    e.checked = Xt(t, l.props.value), e[ut] = Lt(l), Ot(e, "change", () => {
      e[ut](dl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[ut] = Lt(n), t !== l && (e.checked = Xt(t, n.props.value));
  }
}, Le = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = fl(t);
    Ot(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? Ql(dl(s)) : dl(s)
      );
      e[ut](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Cn(() => {
        e._assigning = !1;
      });
    }), e[ut] = Lt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    di(e, t);
  },
  beforeUpdate(e, t, l) {
    e[ut] = Lt(l);
  },
  updated(e, { value: t }) {
    e._assigning || di(e, t);
  }
};
function di(e, t) {
  const l = e.multiple, n = me(t);
  if (!(l && !n && !fl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = dl(s);
      if (l)
        if (n) {
          const r = typeof o;
          r === "string" || r === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = ma(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Xt(dl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function dl(e) {
  return "_value" in e ? e._value : e.value;
}
function As(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Us = {
  created(e, t, l) {
    ql(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    ql(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    ql(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    ql(e, t, l, n, "updated");
  }
};
function su(e, t) {
  switch (e) {
    case "SELECT":
      return Le;
    case "TEXTAREA":
      return Ee;
    default:
      switch (t) {
        case "checkbox":
          return cl;
        case "radio":
          return Is;
        default:
          return Ee;
      }
  }
}
function ql(e, t, l, n, a) {
  const s = su(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const ou = ["ctrl", "shift", "alt", "meta"], ru = {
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
  exact: (e, t) => ou.some((l) => e[`${l}Key`] && !t.includes(l))
}, _e = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = ru[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, uu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Yt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = _t(a.key);
    if (t.some(
      (s) => s === i || uu[s] === i
    ))
      return e(a);
  }));
}, cu = /* @__PURE__ */ We({ patchProp: nu }, Br);
let fi;
function du() {
  return fi || (fi = fr(cu));
}
const fu = ((...e) => {
  const t = du().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = mu(n);
    if (!a) return;
    const i = t._component;
    !ke(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, vu(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function vu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function mu(e) {
  return Be(e) ? document.querySelector(e) : e;
}
const hu = ["width", "height", "innerHTML"], ht = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = icons;
    return (l, n) => (c(), d("svg", {
      "aria-hidden": "true",
      width: e.size,
      height: e.size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      innerHTML: ue(t)[e.name]
    }, null, 8, hu));
  }
}, pu = { class: "dt-photo" }, gu = ["src", "alt"], vi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = x(!1);
    return Fe(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (c(), d("span", pu, [
      e.src && !l.value ? (c(), d("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, gu)) : (c(), Ue(ht, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function bu(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = Tt(l), o = t.filter((h) => h.searchable !== !1), r = [];
  for (const { key: h, type: v } of t) {
    const b = n[h];
    if (b != null) {
      if (v === "number" || v === "date") {
        const k = v === "number" ? (V) => Number(
          String(V).replace(/[۰-۹٠-٩]/g, (_) => _.charCodeAt(0) & 15)
        ) : String;
        for (const V of ["min", "max"]) {
          if (b[V] == null || b[V] === "") continue;
          const _ = k(b[V]);
          r.push(
            (F) => F[h] != null && F[h] !== "" && (V === "min" ? k(F[h]) >= _ : k(F[h]) <= _)
          );
        }
      } else if (Array.isArray(b)) {
        if (b.length) {
          const k = new Set(b);
          r.push((V) => k.has(V[h]));
        }
      } else if (Tt(b)) {
        const k = Tt(b);
        r.push((V) => Tt(V[h]).includes(k));
      }
    }
  }
  const u = s || r.length ? e.filter(
    (h) => r.every((v) => v(h)) && (!s || o.some((v) => Tt(h[v.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const f = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((h, v) => {
    for (const { key: b, desc: k } of a) {
      const V = h[b], _ = v[b];
      if (V == null && _ == null) continue;
      if (V == null || _ == null) return V == null ? 1 : -1;
      const F = typeof V == "number" && typeof _ == "number" ? V - _ : f(V, _);
      if (F) return k ? -F : F;
    }
    return 0;
  });
}
function yu(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function ku(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function wu(e, t) {
  const l = (a) => {
    let i = String(a ?? "");
    return typeof a != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, n = (a) => a.map(l).join(",");
  return "\uFEFF" + [
    n(t.map((a) => a.label)),
    ...e.map((a) => n(t.map((i) => a[i.key])))
  ].join(`\r
`);
}
function zl(e, t = {}) {
  const l = e.map((i) => i.key), n = (i) => Array.isArray(i) ? [...new Set(i.filter((s) => l.includes(s)))] : [], a = n(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...n(t == null ? void 0 : t.order), ...l])],
    hidden: a.length === l.length ? [] : a,
    pin: l.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((i) => {
        var s;
        return [
          i.key,
          Math.min(
            600,
            Math.max(100, Number((s = t == null ? void 0 : t.widths) == null ? void 0 : s[i.key]) || i.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const Ia = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return Z(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && Z(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => n("dismiss")
        },
        "×"
      )
    ]
  );
};
Ia.props = { tone: String, toast: Boolean };
Ia.emits = ["dismiss"];
const la = ({ skeleton: e, label: t = "در حال بارگذاری" }) => Z("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  Z("span", { class: e ? "ck-hidden" : "ck-spin" }),
  Z("span", { class: e ? "ck-hidden" : "" }, t)
]);
la.props = { skeleton: Boolean, label: String };
const _s = ({ title: e }, { slots: t }) => {
  var l, n;
  return Z("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    Z("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
_s.props = ["title"];
const Aa = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (r, u) => Z(
    "button",
    {
      type: "button",
      "aria-label": u || "صفحهٔ " + r.toLocaleString(a),
      disabled: r < 1 || r > t || l && !!u && r === e,
      "aria-current": !u && e === r ? "page" : void 0,
      onClick: () => i("update:modelValue", r)
    },
    u || r.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return Z("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, "اول"),
    s(e - 1, "قبلی"),
    ...Array.from({ length: Math.min(3, t) }, (r, u) => s(o + u)),
    s(e + 1, "بعدی"),
    l && s(t, "آخر")
  ]);
};
Aa.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Aa.emits = ["update:modelValue"];
const Cu = ["aria-labelledby"], Su = { class: "between" }, $u = ["id"], Vn = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Rt(e, "modelValue"), l = x(), n = jl();
    return Fe(
      [t, l],
      ([a, i]) => {
        i && (a ? i.showModal() : i.close());
      },
      { flush: "post" }
    ), (a, i) => (c(), d("dialog", {
      ref_key: "el",
      ref: l,
      class: ot(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": ue(n),
      onClose: i[1] || (i[1] = (s) => t.value = !1),
      onClick: i[2] || (i[2] = _e((s) => l.value.close(), ["self"]))
    }, [
      m("div", null, [
        m("div", Su, [
          m("h2", { id: ue(n) }, p(e.title), 9, $u),
          m("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: i[0] || (i[0] = (s) => l.value.close())
          }, " × ")
        ]),
        lt(a.$slots, "default")
      ])
    ], 42, Cu));
  }
}, xu = { class: "ck-search" }, Tu = ["aria-label", "placeholder", "onKeydown"], Vu = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ct({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = Rt(e, "modelValue"), n = x(l.value);
    let a;
    Fe(l, (r) => {
      clearTimeout(a), n.value = r;
    });
    function i() {
      clearTimeout(a), l.value = n.value;
    }
    function s() {
      n.value = "", i();
    }
    function o() {
      clearTimeout(a), a = setTimeout(i, t.delay);
    }
    return vl(() => clearTimeout(a)), (r, u) => (c(), d("label", xu, [
      lt(r.$slots, "default"),
      fe(m("input", {
        type: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (f) => n.value = f),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Yt(_e(i, ["prevent"]), ["enter"]),
          Yt(_e(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Tu), [
        [Ee, n.value]
      ])
    ]));
  }
}, Pu = ["aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Ou = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, gt = {
  __name: "Button",
  props: {
    tone: { default: "primary" },
    variant: { default: "solid" },
    size: { default: "md" },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, l) => (c(), d("button", {
      type: "button",
      class: ot(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (c(), d("span", Ou)) : lt(t.$slots, "icon", { key: 1 }),
      lt(t.$slots, "default")
    ], 10, Pu));
  }
}, Iu = ["for"], Au = { class: "ck-entry" }, Uu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], _u = ["disabled"], Eu = ["aria-label", "disabled"], Mu = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Ru = ["role", "aria-label"], ju = { key: 0 }, Nu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Du = { "aria-hidden": "true" }, Fu = {
  key: 0,
  role: "status"
}, Lu = {
  key: 0,
  class: "ck-chips"
}, Bu = ["disabled", "aria-label", "onClick"], qu = {
  key: 1,
  "aria-live": "polite"
}, Es = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ct({
    label: { type: String, required: !0 },
    options: { type: Array, required: !0 },
    multiple: Boolean,
    searchable: Boolean,
    grouped: Boolean,
    clearable: Boolean,
    disabled: Boolean,
    loading: Boolean,
    max: Number,
    placeholder: { default: "انتخاب کنید" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = Rt(e, "modelValue"), a = t, i = jl(), s = x(), o = x(), r = x(!1), u = x(""), f = x(-1), h = re(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), v = re(
      () => l.options.map(
        (A) => typeof A == "string" ? { value: A, label: A } : A
      )
    ), b = re(
      () => new Map(v.value.map((A) => [A.value, A.label]))
    ), k = re(
      () => v.value.map((A) => {
        const j = l.grouped ? A.group || "سایر" : "";
        return {
          item: A,
          key: j,
          term: Tt(A.label + " " + j + " " + (A.keywords || ""))
        };
      })
    ), V = re(() => {
      const A = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const j = Tt(u.value);
      for (const { item: K, key: D, term: C } of k.value)
        C.includes(j) && (A.has(D) || A.set(D, []), A.get(D).push(K));
      let E = 0;
      return Array.from(A, ([K, D]) => ({
        name: K,
        rows: D.map((C) => ({ ...C, index: E++ }))
      }));
    }), _ = re(() => V.value.flatMap((A) => A.rows)), F = (A) => h.value.includes(A.value), ee = (A) => A.disabled || !F(A) && l.multiple && l.max != null && h.value.length >= l.max, W = re(() => _.value.filter((A) => !ee(A)));
    function I(A) {
      f.value = A, Cn(
        () => {
          var j, E;
          return (E = (j = s.value) == null ? void 0 : j.querySelector('[data-active="true"]')) == null ? void 0 : E.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function ae() {
      var A;
      I(((A = W.value.find(F) || W.value[0]) == null ? void 0 : A.index) ?? -1);
    }
    Fe(W, () => {
      r.value && ae();
    }), Fe(u, (A) => a("search", A)), Fe(
      () => l.disabled,
      (A) => {
        A && te();
      }
    );
    function oe() {
      l.disabled || r.value || (r.value = !0, ae());
    }
    function te() {
      r.value = !1, u.value = "", f.value = -1;
    }
    function be(A) {
      n.value = h.value.filter((j) => j !== A), o.value.focus();
    }
    function ye(A) {
      !A || ee(A) || (l.multiple ? (F(A) ? be(A.value) : n.value = [...h.value, A.value], u.value = "") : (n.value = A.value, te()), o.value.focus());
    }
    function Ce(A) {
      if (A.isComposing) return;
      if (A.key === "Backspace" && l.multiple && !u.value && h.value.length) {
        A.preventDefault(), be(h.value.at(-1));
        return;
      }
      if (A.key === "Escape" && r.value) {
        A.preventDefault(), A.stopPropagation(), te();
        return;
      }
      if (A.key === "Tab") {
        te();
        return;
      }
      if (A.key === "Enter" || !l.searchable && A.key === " ") {
        A.preventDefault(), r.value ? ye(_.value[f.value]) : oe();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(A.key) || l.searchable && ["Home", "End"].includes(A.key) && u.value)
        return;
      A.preventDefault();
      const j = W.value, E = r.value;
      if (oe(), !j.length) return;
      const K = j.findIndex((C) => C.index === f.value), D = A.key === "Home" ? 0 : A.key === "End" ? j.length - 1 : E ? (K + (A.key === "ArrowDown" ? 1 : -1) + j.length) % j.length : A.key === "ArrowUp" ? j.length - 1 : Math.max(K, 0);
      I(j[D].index);
    }
    function xe(A) {
      s.value.contains(A.target) || te();
    }
    return Bt(() => document.addEventListener("pointerdown", xe)), vl(() => document.removeEventListener("pointerdown", xe)), (A, j) => (c(), d("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: j[5] || (j[5] = (E) => {
        s.value.contains(E.relatedTarget) || te();
      })
    }, [
      m("label", { for: ue(i) }, p(e.label), 9, Iu),
      m("div", Au, [
        m("input", {
          role: "combobox",
          id: ue(i),
          "aria-expanded": r.value,
          "aria-controls": ue(i) + "-list",
          "aria-activedescendant": r.value && f.value >= 0 ? ue(i) + "-opt" + f.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : b.value.get(n.value) ?? n.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: Ce,
          onClick: oe,
          onInput: j[0] || (j[0] = (E) => {
            oe(), u.value = E.target.value;
          })
        }, null, 40, Uu),
        e.clearable && h.value.length ? (c(), d("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: j[1] || (j[1] = (E) => {
            n.value = e.multiple ? [] : null, te(), o.value.focus();
          })
        }, " × ", 8, _u)) : P("", !0),
        m("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: j[2] || (j[2] = _e(() => {
          }, ["prevent"])),
          onClick: j[3] || (j[3] = (E) => {
            o.value.focus(), r.value ? te() : oe();
          })
        }, " ⌄ ", 40, Eu)
      ]),
      fe(m("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: ue(i) + "-list",
        onMousedown: j[4] || (j[4] = _e(() => {
        }, ["prevent"]))
      }, [
        (c(!0), d(R, null, le(V.value, (E) => (c(), d("div", {
          key: E.name,
          role: E.name ? "group" : void 0,
          "aria-label": E.name || void 0
        }, [
          E.name ? (c(), d("strong", ju, p(E.name), 1)) : P("", !0),
          (c(!0), d(R, null, le(E.rows, (K) => (c(), d("div", {
            key: K.value,
            role: "option",
            id: ue(i) + "-opt" + K.index,
            "aria-selected": F(K),
            "aria-disabled": !!ee(K),
            "data-active": f.value === K.index,
            onClick: (D) => ye(K)
          }, [
            Y(p(K.label), 1),
            m("span", Du, p(F(K) ? "✓" : ""), 1)
          ], 8, Nu))), 128))
        ], 8, Ru))), 128)),
        _.value.length ? P("", !0) : (c(), d("p", Fu, p(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Mu), [
        [Kr, r.value]
      ]),
      e.multiple && h.value.length ? (c(), d("div", Lu, [
        (c(!0), d(R, null, le(h.value, (E) => (c(), d("span", {
          class: "pill",
          key: E
        }, [
          Y(p(b.value.get(E) ?? E), 1),
          m("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (b.value.get(E) ?? E),
            onClick: (K) => be(E)
          }, " × ", 8, Bu)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (c(), d("small", qu, p(h.value.length) + " از " + p(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Dt = 864e5, zu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Ku = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), tl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Pn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    zu.formatToParts(e * Dt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const na = (e) => new Date(e * Dt).toISOString().slice(0, 10), Kl = (e) => Date.parse(e + "T00:00:00Z") / Dt;
function Fn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Dt;
}
function Hu(e) {
  const { year: t, month: l, date: n } = Pn(e);
  return tl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function On(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Dt;
  return l - Pn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const mi = On(1200), hi = On(1600) - 1, Ln = (e) => (e % 7 + 12) % 7;
function Ms(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Wu(e) {
  const t = Ms(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = On(l, n) + a - 1;
  return Pn(i).month === n ? i : null;
}
const Ju = { months: Ku, parts: Pn, start: On, display: Hu, parse: Wu }, Rs = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Dt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Dt;
  },
  display(e) {
    return tl(na(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Ms(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Dt;
    return Rs.parts(i).month === n ? i : null;
  }
}, Gu = { class: "ck-field" }, Xu = ["for"], Yu = { class: "ck-date" }, Zu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Qu = ["aria-label", "disabled"], ec = ["id"], tc = ["aria-label"], lc = { class: "between" }, nc = { class: "ck-month" }, ac = ["disabled"], ic = ["value"], sc = ["value", "disabled"], oc = ["value"], rc = ["value"], uc = ["disabled"], cc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], dc = { class: "ck-actions" }, fc = ["disabled"], aa = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ct({
    label: { default: "تاریخ" },
    calendar: { default: "persian" },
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
    const t = e, l = re(
      () => t.calendar === "gregory" ? Rs : Ju
    ), n = (y) => l.value.parts(y), a = (y, S) => l.value.start(y, S), i = (y) => l.value.display(y), s = (y) => l.value.parse(y), o = re(() => l.value.months), r = Rt(e, "modelValue"), u = jl(), f = x(), h = x(), v = x(""), b = x(""), k = x(Fn()), V = x(Fn()), _ = re(
      () => t.min ? Math.max(mi, Kl(t.min)) : mi
    ), F = re(
      () => t.max ? Math.min(hi, Kl(t.max)) : hi
    ), ee = re(() => r.value ? Kl(r.value) : null), W = re(() => n(k.value)), I = re(() => a(W.value.year, W.value.month)), ae = re(
      () => W.value.month === 12 ? a(W.value.year + 1) : a(W.value.year, W.value.month + 1)
    ), oe = re(
      () => Array.from(
        { length: Math.max(0, n(F.value).year - n(_.value).year + 1) },
        (y, S) => n(_.value).year + S
      )
    );
    function te(y) {
      return y >= _.value && y <= F.value;
    }
    function be(y = "") {
      var S;
      b.value = y, (S = h.value) == null || S.setCustomValidity(y);
    }
    function ye(y) {
      be(
        y == null ? v.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : te(y) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Fe(
      [r, h, l],
      ([y]) => {
        const S = y ? Kl(y) : null;
        v.value = S === null ? "" : Number.isFinite(S) ? i(S) : y, y ? ye(S) : be();
      },
      { immediate: !0 }
    ), Fe([_, F], () => ye(s(v.value)));
    function Ce() {
      const y = s(v.value);
      ye(y), b.value || (r.value = y === null ? "" : na(y), y !== null && (v.value = i(y)));
    }
    function xe(y) {
      te(y) && (r.value = na(y), v.value = i(y), be(), f.value.close());
    }
    function A() {
      v.value = "", r.value = "", be(), f.value.close(), h.value.focus();
    }
    function j(y, S = !0) {
      k.value = Math.max(_.value, Math.min(F.value, y)), S && Cn(() => {
        var N;
        return (N = f.value.querySelector('[tabindex="0"]')) == null ? void 0 : N.focus();
      });
    }
    function E() {
      V.value = Fn(), f.value.showModal(), j(Number.isFinite(ee.value) ? ee.value : V.value);
    }
    function K(y, S, N = !1) {
      const ge = S === 12 ? a(y + 1) : a(y, S + 1);
      j(Math.min(a(y, S) + W.value.date - 1, ge - 1), N);
    }
    function D(y, S = !1) {
      const { year: N, month: ge } = n(y > 0 ? ae.value : I.value - 1);
      K(N, ge, S);
    }
    function C(y) {
      const S = k.value, N = getComputedStyle(f.value).direction === "rtl", ge = {
        ArrowLeft: N ? 1 : -1,
        ArrowRight: N ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -Ln(S),
        End: 6 - Ln(S)
      }[y.key];
      if (ge !== void 0) j(S + ge);
      else if (["PageUp", "PageDown"].includes(y.key)) {
        const Ne = y.key === "PageUp" ? -1 : 1;
        y.shiftKey ? K(W.value.year + Ne, W.value.month, !0) : D(Ne, !0);
      } else return;
      y.preventDefault();
    }
    return (y, S) => (c(), d("div", Gu, [
      m("label", { for: ue(u) }, p(e.label), 9, Xu),
      m("div", Yu, [
        fe(m("input", {
          ref_key: "input",
          ref: h,
          id: ue(u),
          "onUpdate:modelValue": S[0] || (S[0] = (N) => v.value = N),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!b.value,
          "aria-describedby": ue(u) + "hint",
          onInput: S[1] || (S[1] = (N) => be()),
          onInvalid: S[2] || (S[2] = (N) => ye(s(v.value))),
          onBlur: Ce,
          onKeydown: [
            Yt(_e(Ce, ["prevent"]), ["enter"]),
            Yt(_e(E, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Zu), [
          [Ee, v.value]
        ]),
        m("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > F.value,
          onClick: E
        }, [...S[10] || (S[10] = [
          m("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            m("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            m("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Qu)
      ]),
      m("small", {
        id: ue(u) + "hint",
        "aria-live": "polite",
        class: ot({ "ck-error": b.value })
      }, p(b.value || "سال / ماه / روز"), 11, ec),
      m("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: f,
        "aria-label": "انتخاب " + e.label,
        onClick: S[9] || (S[9] = _e((N) => f.value.close(), ["self"]))
      }, [
        m("div", null, [
          m("div", lc, [
            m("strong", null, p(e.label), 1),
            m("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: S[3] || (S[3] = (N) => f.value.close())
            }, " × ")
          ]),
          m("div", nc, [
            m("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: I.value <= _.value,
              onClick: S[4] || (S[4] = (N) => D(-1))
            }, " ‹ ", 8, ac),
            m("select", {
              "aria-label": "ماه",
              value: W.value.month,
              onChange: S[5] || (S[5] = (N) => K(W.value.year, +N.target.value))
            }, [
              (c(!0), d(R, null, le(o.value, (N, ge) => (c(), d("option", {
                key: N,
                value: ge + 1,
                disabled: ge + 1 < (W.value.year === n(_.value).year ? n(_.value).month : 1) || ge + 1 > (W.value.year === n(F.value).year ? n(F.value).month : 12)
              }, p(N), 9, sc))), 128))
            ], 40, ic),
            m("select", {
              "aria-label": "سال",
              value: W.value.year,
              onChange: S[6] || (S[6] = (N) => K(+N.target.value, W.value.month))
            }, [
              (c(!0), d(R, null, le(oe.value, (N) => (c(), d("option", {
                key: N,
                value: N
              }, p(ue(tl)(N)), 9, rc))), 128))
            ], 40, oc),
            m("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: ae.value > F.value,
              onClick: S[7] || (S[7] = (N) => D(1))
            }, " › ", 8, uc)
          ]),
          m("div", {
            class: "ck-grid",
            onKeydown: C
          }, [
            (c(), d(R, null, le(["ش", "ی", "د", "س", "چ", "پ", "ج"], (N) => m("small", { key: N }, p(N), 1)), 64)),
            (c(!0), d(R, null, le(ue(Ln)(I.value), (N) => (c(), d("span", {
              key: "pad" + N
            }))), 128)),
            (c(!0), d(R, null, le(ae.value - I.value, (N) => (c(), d("button", {
              type: "button",
              key: N,
              "aria-label": ue(tl)(N) + " " + o.value[W.value.month - 1] + " " + ue(tl)(W.value.year),
              tabindex: I.value + N - 1 === k.value ? 0 : -1,
              disabled: !te(I.value + N - 1),
              "aria-current": I.value + N - 1 === V.value ? "date" : void 0,
              "aria-pressed": I.value + N - 1 === ee.value,
              onClick: (ge) => xe(I.value + N - 1)
            }, p(ue(tl)(N)), 9, cc))), 128))
          ], 32),
          m("div", dc, [
            m("button", {
              type: "button",
              disabled: !te(V.value),
              onClick: S[8] || (S[8] = (N) => xe(V.value))
            }, " امروز", 8, fc),
            e.required ? P("", !0) : (c(), d("button", {
              key: 0,
              type: "button",
              onClick: A
            }, " پاک کردن "))
          ])
        ])
      ], 8, tc)
    ]));
  }
}, vc = { class: "ck-field" }, mc = ["for"], hc = ["id", "aria-describedby", "aria-invalid"], pc = ["value"], gc = ["id", "aria-describedby", "aria-invalid"], bc = ["id", "aria-describedby", "aria-invalid"], yc = ["id"], kc = { key: 0 }, at = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ct({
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
    const t = Rt(e, "modelValue"), l = jl();
    return (n, a) => (c(), d("div", vc, [
      m("label", { for: ue(l) }, p(e.label), 9, mc),
      e.options ? fe((c(), d("select", rl({ key: 0 }, n.$attrs, {
        id: ue(l),
        "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
        "aria-describedby": ue(l) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (c(!0), d(R, null, le(e.options, (i) => (c(), d("option", {
          key: i,
          value: i
        }, p(i), 9, pc))), 128))
      ], 16, hc)), [
        [Le, t.value]
      ]) : e.multiline ? fe((c(), d("textarea", rl({ key: 1 }, n.$attrs, {
        id: ue(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": ue(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, gc)), [
        [Ee, t.value]
      ]) : fe((c(), d("input", rl({ key: 2 }, n.$attrs, {
        id: ue(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": ue(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, bc)), [
        [Us, t.value]
      ]),
      m("small", {
        id: ue(l) + "-hint",
        "aria-live": "polite"
      }, [
        Y(p(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (c(), d("span", kc, p(String(t.value ?? "").length) + " از " + p(n.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
      ], 8, yc)
    ]));
  }
}), wc = { key: 1 }, Cc = { class: "row" }, Sc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = Rt(e, "modelValue"), a = t, i = x({});
    Fe(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((r) => [
          r.key,
          JSON.parse(
            JSON.stringify(
              l.filters[r.key] ?? (r.options ? [] : ["number", "date"].includes(r.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [r, u] of Object.entries(i.value))
        u != null && (typeof u == "object" ? Object.values(u).some((f) => f != null && f !== "") : String(u).trim()) && (o[r] = u);
      a("apply", o), n.value = !1;
    }
    return (o, r) => (c(), Ue(Vn, {
      title: "فیلتر ستون‌ها",
      drawer: "",
      modelValue: n.value,
      "onUpdate:modelValue": r[1] || (r[1] = (u) => n.value = u)
    }, {
      default: De(() => [
        n.value ? (c(), d("form", {
          key: 0,
          class: "dt-form",
          onSubmit: _e(s, ["prevent"])
        }, [
          (c(!0), d(R, null, le(e.columns, (u) => (c(), d(R, {
            key: u.key
          }, [
            u.options ? (c(), Ue(Es, {
              key: 0,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (f) => i.value[u.key] = f,
              label: u.label,
              options: u.options,
              searchable: "",
              multiple: "",
              clearable: ""
            }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (c(), d("fieldset", wc, [
              m("legend", null, p(u.label), 1),
              u.type === "date" ? (c(), d(R, { key: 0 }, [
                se(aa, {
                  label: "از تاریخ",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (f) => i.value[u.key].min = f
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                se(aa, {
                  label: "تا تاریخ",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (f) => i.value[u.key].max = f
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (c(), d(R, { key: 1 }, [
                se(at, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (f) => i.value[u.key].min = f
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                se(at, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (f) => i.value[u.key].max = f
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (c(), Ue(at, {
              key: 2,
              label: u.label,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (f) => i.value[u.key] = f
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          m("div", Cc, [
            se(gt, { type: "submit" }, {
              default: De(() => [...r[2] || (r[2] = [
                Y("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            se(gt, {
              variant: "ghost",
              onClick: r[0] || (r[0] = (u) => {
                a("apply", {}), n.value = !1;
              })
            }, {
              default: De(() => [...r[3] || (r[3] = [
                Y("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : P("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, $c = ["data-view", "data-density"], xc = { class: "dt-head" }, Tc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Vc = ["title", "aria-label", "aria-pressed", "onClick"], Pc = {
  key: 0,
  class: "dt-tools dt-primary"
}, Oc = { key: 0 }, Ic = ["aria-expanded"], Ac = {
  key: 1,
  class: "dt-tools"
}, Uc = ["onClick"], _c = {
  key: 2,
  class: "dt-tools dt-selection"
}, Ec = {
  key: 3,
  class: "dt-cardtools"
}, Mc = { key: 0 }, Rc = ["disabled", "checked", "indeterminate"], jc = ["value"], Nc = ["onClick"], Dc = {
  key: 4,
  class: "dt-records"
}, Fc = { class: "dt-record-top" }, Lc = ["type", "name", "aria-label", "checked", "onChange"], Bc = { class: "dt-record-title" }, qc = ["aria-expanded", "onClick"], zc = {
  key: 1,
  class: "dt-description"
}, Kc = ["aria-label", "aria-busy"], Hc = ["aria-label"], Wc = {
  key: 0,
  style: { width: "48px" }
}, Jc = {
  key: 1,
  style: { width: "48px" }
}, Gc = {
  key: 2,
  style: { width: "48px" }
}, Xc = {
  key: 0,
  scope: "col"
}, Yc = ["disabled", "checked", "indeterminate"], Zc = {
  key: 1,
  class: "ck-hidden"
}, Qc = {
  key: 1,
  scope: "col"
}, ed = ["aria-sort"], td = ["onClick", "title"], ld = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], nd = {
  key: 2,
  scope: "col"
}, ad = { key: 0 }, id = { key: 0 }, sd = ["type", "name", "aria-label", "checked", "onChange"], od = { key: 1 }, rd = ["aria-label", "aria-expanded", "onClick"], ud = { key: 2 }, cd = { key: 0 }, dd = ["colspan"], fd = {
  key: 6,
  class: "dt-message"
}, vd = {
  key: 7,
  class: "dt-message"
}, md = {
  key: 8,
  class: "dt-message"
}, hd = {
  key: 9,
  class: "dt-foot"
}, pd = { key: 0 }, gd = ["value"], bd = { "aria-live": "polite" }, yd = { class: "dt-form" }, kd = { key: 0 }, wd = { key: 1 }, Cd = ["checked", "disabled", "onChange"], Sd = ["aria-pressed", "aria-label", "onClick"], $d = ["disabled", "aria-label", "onClick"], xd = ["disabled", "aria-label", "onClick"], Td = { key: 2 }, Vd = {
  __name: "DataTable",
  props: /* @__PURE__ */ ct({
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
  emits: /* @__PURE__ */ ct(["retry", "loaded", "load-error"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = Rt(e, "selected"), i = re(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = x(!1), o = jl(), r = x(1), u = x(l.sizes[0]), f = x(""), h = x({}), v = x([]), b = x(/* @__PURE__ */ new Set()), k = x(!1), V = x(!1), _ = gl({ rows: [], total: 0 }), F = x(!1), ee = x(!1), W = x(0), I = re(() => l.loading || F.value), ae = re(
      () => l.error || (ee.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), oe = (q) => q.toLocaleString(l.locale), te = (q) => q[l.rowKey], be = re(
      () => l.columns.filter((q) => q.filterable !== !1)
    ), ye = re((q) => {
      const O = {
        locale: l.locale,
        search: i.value.search ? f.value : "",
        sort: i.value.sort ? v.value : [],
        filters: i.value.filters ? { ...h.value } : {}
      };
      return q && q.search === O.search && q.locale === O.locale && JSON.stringify(q.sort) === JSON.stringify(O.sort) && JSON.stringify(q.filters) === JSON.stringify(O.filters) ? q : O;
    }), Ce = re(() => i.value.pagination ? u.value : 0);
    Fe(
      [ye, Ce],
      () => {
        r.value = 1, b.value.clear();
      },
      { flush: "sync" }
    ), Fe(
      () => l.sizes,
      (q) => {
        q.includes(u.value) || (u.value = q[0]);
      }
    ), Fe(
      () => i.value.selection,
      () => a.value = []
    ), Fe(
      () => i.value.multiSort,
      (q) => {
        q || (v.value = v.value.slice(0, 1));
      }
    );
    const xe = re(
      () => l.loadPage ? _.value.rows : bu(l.rows, l.columns, ye.value)
    ), A = re(
      () => l.loadPage ? _.value.total : xe.value.length
    ), j = re(
      () => Ce.value ? Math.max(1, Math.ceil(A.value / Ce.value)) : 1
    );
    Fe([r], () => b.value.clear()), Fe(j, (q) => {
      r.value > q && (r.value = q);
    });
    const E = re(
      () => l.loadPage ? xe.value : yu(xe.value, r.value, Ce.value)
    );
    Fe(
      [() => l.loadPage, ye, r, Ce, W],
      async ([q, O, $, de], qe, Ct) => {
        if (F.value = !1, ee.value = !1, !q) return;
        const Re = new AbortController();
        Ct(() => Re.abort()), F.value = !0;
        try {
          const ze = await q(
            {
              ...O,
              sort: JSON.parse(JSON.stringify(O.sort)),
              filters: JSON.parse(JSON.stringify(O.filters)),
              page: $,
              size: de
            },
            Re.signal
          );
          if (Re.signal.aborted) return;
          if (!Array.isArray(ze.rows) || !Number.isSafeInteger(ze.total) || ze.total < 0)
            throw Error("Invalid page");
          _.value = ze, n("loaded", ze.total);
        } catch (ze) {
          Re.signal.aborted || (ee.value = !0, n("load-error", ze));
        } finally {
          Re.signal.aborted || (F.value = !1);
        }
      },
      { immediate: !0 }
    );
    function K() {
      W.value++, n("retry");
    }
    const D = re(() => new Set(a.value)), C = re(
      () => E.value.filter((q) => D.value.has(te(q))).length
    );
    function y(q) {
      const O = new Set(a.value);
      for (const $ of E.value)
        q ? O.add(te($)) : O.delete(te($));
      a.value = [...O];
    }
    function S(q, O) {
      const $ = te(q);
      a.value = i.value.selection === "single" ? [$] : O ? [...a.value, $] : a.value.filter((de) => de !== $);
    }
    function N(q) {
      b.value.has(q) ? b.value.delete(q) : b.value.add(q);
    }
    const ge = re(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Ne = x(!0);
    function qt() {
      try {
        return ge.value ? JSON.parse(localStorage.getItem(ge.value)) : null;
      } catch {
        return Ne.value = !1, null;
      }
    }
    const dt = qt();
    l.sizes.includes(dt == null ? void 0 : dt.size) && (u.value = dt.size);
    const U = x(zl(l.columns, dt));
    Fe(ge, () => {
      Ne.value = !0;
      const q = qt();
      U.value = zl(l.columns, q), u.value = l.sizes.includes(q == null ? void 0 : q.size) ? q.size : l.sizes[0];
    }), Fe(
      () => l.columns,
      (q) => U.value = zl(q, U.value)
    );
    const X = x(!1);
    Fe(
      [U, u, X],
      ([q, O, $]) => {
        if (ge.value && !$)
          try {
            localStorage.setItem(ge.value, JSON.stringify({ ...q, size: O })), Ne.value = !0;
          } catch {
            Ne.value = !1;
          }
      },
      { deep: !0 }
    );
    const ie = re(
      () => ["density", "hide", "reorder", "pin"].some((q) => i.value[q])
    ), pe = re(() => new Map(l.columns.map((q) => [q.key, q]))), Te = re(() => i.value.pin ? U.value.pin : null), ne = re(() => (i.value.reorder ? U.value.order : [...pe.value.keys()]).filter((O) => !i.value.hide || !U.value.hidden.includes(O)).map((O) => pe.value.get(O)).sort((O, $) => +($.key === Te.value) - +(O.key === Te.value))), Pe = re(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function g(q, O) {
      const $ = U.value.order;
      $.splice(q + O, 0, ...$.splice(q, 1));
    }
    function w(q) {
      return i.value.resize ? U.value.widths[q.key] : q.width || 150;
    }
    function T(q, O) {
      U.value.widths[q.key] = Math.max(100, Math.min(600, O));
    }
    function B(q) {
      return getComputedStyle(q).direction === "rtl";
    }
    function L(q, O) {
      const $ = q.currentTarget, de = B($) ? -1 : 1, qe = w(O), Ct = q.clientX;
      $.setPointerCapture(q.pointerId), X.value = !0, $.onpointermove = (Re) => T(O, qe + de * (Re.clientX - Ct)), $.onlostpointercapture = () => {
        $.onpointermove = null, X.value = !1;
      };
    }
    function M(q) {
      return ye.value.sort.find((O) => O.key === q.key);
    }
    function G(q, O) {
      v.value = ku(
        v.value,
        q.key,
        i.value.multiSort && (O.shiftKey || s.value)
      );
    }
    function J() {
      const q = wu(
        l.loadPage ? E.value : xe.value,
        ne.value.filter(($) => $.exportable !== !1)
      ), O = document.createElement("a");
      O.href = URL.createObjectURL(
        new Blob([q], { type: "text/csv;charset=utf-8" })
      ), O.download = l.title + ".csv", O.click(), setTimeout(() => URL.revokeObjectURL(O.href), 1e3);
    }
    const H = x(), z = x(!1), ve = x(""), Q = x(!1), ce = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, he = re(
      () => l.views.includes(ve.value) ? ve.value : z.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let we;
    Bt(() => {
      l.views.length > 1 && (we = new ResizeObserver(
        ([q]) => z.value = q.contentRect.width < 580
      ), we.observe(H.value));
    }), vl(() => we == null ? void 0 : we.disconnect());
    const Ae = re(() => l.imageKey && i.value.images !== !1), Se = x("");
    return (q, O) => (c(), d("section", {
      ref_key: "host",
      ref: H,
      class: ot(["dt", { "dt-more": Q.value }]),
      "data-view": he.value,
      "data-density": i.value.density ? U.value.density : "normal"
    }, [
      m("div", xc, [
        m("h2", null, [
          Y(p(e.title) + " ", 1),
          m("small", null, p(oe(A.value)), 1)
        ]),
        e.views.length > 1 ? (c(), d("div", Tc, [
          (c(!0), d(R, null, le(e.views, ($) => (c(), d("button", {
            type: "button",
            key: $,
            title: ce[$][0],
            "aria-label": ce[$][0],
            "aria-pressed": he.value === $,
            onClick: (de) => ve.value = $
          }, [
            se(ht, {
              name: ce[$][1],
              size: 17
            }, null, 8, ["name"]),
            m("span", null, p(ce[$][0]), 1)
          ], 8, Vc))), 128))
        ])) : P("", !0),
        lt(q.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || ie.value || i.value.csv || i.value.multiSort && i.value.sort ? (c(), d("div", Pc, [
        i.value.search ? (c(), Ue(Vu, {
          key: 0,
          delay: e.delay,
          modelValue: f.value,
          "onUpdate:modelValue": O[0] || (O[0] = ($) => f.value = $),
          label: "جست‌وجو در " + e.title
        }, {
          default: De(() => [
            se(ht, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : P("", !0),
        i.value.filters ? (c(), Ue(gt, {
          key: 1,
          size: "sm",
          variant: "outline",
          onClick: O[1] || (O[1] = ($) => V.value = !0)
        }, {
          default: De(() => [
            se(ht, {
              name: "funnel",
              size: 16
            }),
            O[20] || (O[20] = Y("فیلتر ", -1)),
            Object.keys(h.value).length ? (c(), d("span", Oc, p(oe(Object.keys(h.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        })) : P("", !0),
        ie.value || i.value.csv || i.value.sort && i.value.multiSort ? (c(), d("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Q.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: O[2] || (O[2] = ($) => Q.value = !Q.value)
        }, [
          se(ht, { name: "ellipsis" })
        ], 8, Ic)) : P("", !0),
        i.value.sort && i.value.multiSort ? (c(), Ue(gt, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: O[3] || (O[3] = ($) => s.value = !s.value)
        }, {
          default: De(() => [
            se(ht, {
              name: "list-filter",
              size: 16
            }),
            O[21] || (O[21] = Y("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])) : P("", !0),
        ie.value ? (c(), Ue(gt, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          onClick: O[4] || (O[4] = ($) => k.value = !0)
        }, {
          default: De(() => [
            se(ht, {
              name: "sliders-horizontal",
              size: 16
            }),
            O[22] || (O[22] = Y("نمایش", -1))
          ]),
          _: 1
        })) : P("", !0),
        i.value.csv ? (c(), Ue(gt, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: I.value || !!ae.value || !E.value.length,
          onClick: J
        }, {
          default: De(() => [
            se(ht, {
              name: "download",
              size: 16
            }),
            Y(p(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])) : P("", !0)
      ])) : P("", !0),
      Object.keys(ye.value.filters).length ? (c(), d("div", Ac, [
        (c(!0), d(R, null, le(Object.keys(ye.value.filters), ($) => {
          var de;
          return c(), d("button", {
            type: "button",
            class: "pill",
            key: $,
            onClick: (qe) => delete h.value[$]
          }, p((de = pe.value.get($)) == null ? void 0 : de.label) + " × ", 9, Uc);
        }), 128))
      ])) : P("", !0),
      a.value.length && i.value.selection ? (c(), d("div", _c, [
        m("strong", null, p(oe(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !I.value && !ae.value ? lt(q.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : P("", !0),
        m("button", {
          type: "button",
          onClick: O[5] || (O[5] = ($) => a.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      he.value !== "table" ? (c(), d("div", Ec, [
        i.value.selection === "multiple" ? (c(), d("label", Mc, [
          m("input", {
            type: "checkbox",
            disabled: I.value || !!ae.value || !E.value.length,
            checked: !!E.value.length && C.value === E.value.length,
            indeterminate: C.value > 0 && C.value < E.value.length,
            onChange: O[6] || (O[6] = ($) => y($.target.checked))
          }, null, 40, Rc),
          O[23] || (O[23] = Y(" انتخاب صفحه", -1))
        ])) : P("", !0),
        i.value.sort ? fe((c(), d("select", {
          key: 1,
          "aria-label": "مرتب‌سازی",
          "onUpdate:modelValue": O[7] || (O[7] = ($) => Se.value = $),
          onChange: O[8] || (O[8] = ($) => {
            Se.value ? G(pe.value.get(Se.value), $) : v.value = [], Se.value = "";
          })
        }, [
          O[24] || (O[24] = m("option", {
            disabled: "",
            value: ""
          }, "مرتب‌سازی", -1)),
          (c(!0), d(R, null, le(ne.value.filter(($) => $.sortable !== !1), ($) => (c(), d("option", {
            key: $.key,
            value: $.key
          }, p($.label) + " " + p(M($) ? M($).desc ? "↓" : "↑" : ""), 9, jc))), 128))
        ], 544)), [
          [Le, Se.value]
        ]) : P("", !0),
        (c(!0), d(R, null, le(ye.value.sort, ($) => (c(), d("button", {
          key: $.key,
          type: "button",
          class: "pill",
          onClick: (de) => G(pe.value.get($.key), de)
        }, p(pe.value.get($.key).label) + " " + p($.desc ? "↓" : "↑"), 9, Nc))), 128)),
        ye.value.sort.length ? (c(), d("button", {
          key: 2,
          type: "button",
          onClick: O[9] || (O[9] = ($) => v.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      he.value !== "table" && !I.value && !ae.value && E.value.length ? (c(), d("div", Dc, [
        (c(!0), d(R, null, le(E.value, ($) => (c(), d("article", {
          key: te($),
          class: ot({ "dt-chosen": D.value.has(te($)) })
        }, [
          m("div", Fc, [
            i.value.selection ? (c(), d("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: ue(o),
              "aria-label": "انتخاب " + te($),
              checked: D.value.has(te($)),
              onChange: (de) => S($, de.target.checked)
            }, null, 40, Lc)) : P("", !0),
            Ae.value ? (c(), Ue(vi, {
              key: 1,
              src: $[e.imageKey],
              alt: $[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            m("div", Bc, [
              lt(q.$slots, "heading", { row: $ }, () => [
                m("bdi", null, p($[ne.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? lt(q.$slots, "actions", {
              key: 2,
              row: $
            }) : P("", !0)
          ]),
          m("dl", null, [
            (c(!0), d(R, null, le(ne.value, (de) => (c(), d("div", {
              key: de.key
            }, [
              m("dt", null, p(de.label), 1),
              m("dd", null, [
                lt(q.$slots, "cell-" + de.key, {
                  row: $,
                  value: $[de.key]
                }, () => [
                  m("bdi", null, p(de.format ? de.format($[de.key]) : $[de.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (c(), d("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": b.value.has(te($)),
            onClick: (de) => N(te($))
          }, [
            Y(p(b.value.has(te($)) ? "بستن جزئیات" : "جزئیات"), 1),
            se(ht, {
              name: "chevron-down",
              size: 15
            })
          ], 8, qc)) : P("", !0),
          i.value.details && b.value.has(te($)) ? (c(), d("div", zc, [
            lt(q.$slots, "details", { row: $ })
          ])) : P("", !0)
        ], 2))), 128))
      ])) : P("", !0),
      he.value === "table" ? (c(), d("div", {
        key: 5,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": I.value
      }, [
        m("table", {
          "aria-label": e.title,
          class: ot({ "dt-sticky": i.value.sticky }),
          style: Pl({
            width: ne.value.reduce(($, de) => $ + w(de), Pe.value * 48) + "px"
          })
        }, [
          m("colgroup", null, [
            i.value.selection ? (c(), d("col", Wc)) : P("", !0),
            i.value.details ? (c(), d("col", Jc)) : P("", !0),
            (c(!0), d(R, null, le(ne.value, ($) => (c(), d("col", {
              key: $.key,
              style: Pl({ width: w($) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (c(), d("col", Gc)) : P("", !0)
          ]),
          m("thead", null, [
            m("tr", null, [
              i.value.selection ? (c(), d("th", Xc, [
                i.value.selection === "multiple" ? (c(), d("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: I.value || !!ae.value || !E.value.length,
                  checked: !!E.value.length && C.value === E.value.length,
                  indeterminate: C.value > 0 && C.value < E.value.length,
                  onChange: O[10] || (O[10] = ($) => y($.target.checked))
                }, null, 40, Yc)) : (c(), d("span", Zc, "انتخاب"))
              ])) : P("", !0),
              i.value.details ? (c(), d("th", Qc, [...O[25] || (O[25] = [
                m("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (c(!0), d(R, null, le(ne.value, ($) => {
                var de;
                return c(), d("th", {
                  key: $.key,
                  scope: "col",
                  class: ot({ "dt-pin": Te.value === $.key }),
                  "aria-sort": M($) && ((de = ye.value.sort[0]) == null ? void 0 : de.key) === $.key ? M($).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && $.sortable !== !1 ? (c(), d("button", {
                    key: 0,
                    type: "button",
                    onClick: (qe) => G($, qe),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : $.label
                  }, [
                    Y(p($.label) + " ", 1),
                    m("span", null, p(M($) ? M($).desc ? "↓" : "↑" : "↕") + p(M($) && v.value.length > 1 ? oe(v.value.indexOf(M($)) + 1) : ""), 1)
                  ], 8, td)) : (c(), d(R, { key: 1 }, [
                    Y(p($.label), 1)
                  ], 64)),
                  i.value.resize && $.resizable !== !1 ? (c(), d("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + $.label,
                    "aria-valuenow": w($),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: _e((qe) => L(qe, $), ["prevent"]),
                    onKeydown: [
                      Yt(_e((qe) => T($, w($) + (B(qe.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Yt(_e((qe) => T($, w($) + (B(qe.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, ld)) : P("", !0)
                ], 10, ed);
              }), 128)),
              i.value.actions ? (c(), d("th", nd, [...O[26] || (O[26] = [
                m("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !I.value && !ae.value ? (c(), d("tbody", ad, [
            (c(!0), d(R, null, le(E.value, ($) => (c(), d(R, {
              key: te($)
            }, [
              m("tr", {
                class: ot({ "dt-chosen": D.value.has(te($)) })
              }, [
                i.value.selection ? (c(), d("td", id, [
                  m("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: ue(o),
                    "aria-label": "انتخاب " + te($),
                    checked: D.value.has(te($)),
                    onChange: (de) => S($, de.target.checked)
                  }, null, 40, sd)
                ])) : P("", !0),
                i.value.details ? (c(), d("td", od, [
                  m("button", {
                    type: "button",
                    "aria-label": "جزئیات " + te($),
                    "aria-expanded": b.value.has(te($)),
                    onClick: (de) => N(te($))
                  }, [
                    se(ht, {
                      name: b.value.has(te($)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, rd)
                ])) : P("", !0),
                (c(!0), d(R, null, le(ne.value, (de) => (c(), d("td", {
                  key: de.key,
                  class: ot({ "dt-pin": Te.value === de.key })
                }, [
                  Ae.value && de.key === ne.value[0].key ? (c(), Ue(vi, {
                    key: 0,
                    src: $[e.imageKey],
                    alt: $[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  lt(q.$slots, "cell-" + de.key, {
                    row: $,
                    value: $[de.key]
                  }, () => [
                    m("bdi", null, p(de.format ? de.format($[de.key]) : $[de.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (c(), d("td", ud, [
                  lt(q.$slots, "actions", { row: $ })
                ])) : P("", !0)
              ], 2),
              i.value.details && b.value.has(te($)) ? (c(), d("tr", cd, [
                m("td", {
                  colspan: ne.value.length + Pe.value
                }, [
                  lt(q.$slots, "details", { row: $ })
                ], 8, dd)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, Hc)
      ], 8, Kc)) : P("", !0),
      I.value ? (c(), d("div", fd, [
        se(ue(la), { skeleton: "" }),
        se(ue(la))
      ])) : ae.value ? (c(), d("div", vd, [
        se(ue(Ia), { tone: "danger" }, {
          default: De(() => [
            Y(p(ae.value), 1)
          ]),
          _: 1
        }),
        se(gt, {
          size: "sm",
          onClick: K
        }, {
          default: De(() => [...O[27] || (O[27] = [
            Y("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : E.value.length ? P("", !0) : (c(), d("div", md, [
        se(ue(_s), { title: "نتیجه‌ای پیدا نشد" }, {
          default: De(() => [
            f.value || Object.keys(ye.value.filters).length ? (c(), Ue(gt, {
              key: 0,
              variant: "soft",
              onClick: O[11] || (O[11] = ($) => {
                h.value = {}, f.value = "";
              })
            }, {
              default: De(() => [...O[28] || (O[28] = [
                Y("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (c(), d("div", hd, [
        i.value.size ? (c(), d("label", pd, [
          O[29] || (O[29] = Y("ردیف ", -1)),
          fe(m("select", {
            "onUpdate:modelValue": O[12] || (O[12] = ($) => u.value = $),
            "aria-label": "تعداد ردیف"
          }, [
            (c(!0), d(R, null, le(e.sizes, ($) => (c(), d("option", {
              key: $,
              value: $
            }, p(oe($)), 9, gd))), 128))
          ], 512), [
            [Le, u.value]
          ])
        ])) : P("", !0),
        m("span", bd, p(oe(A.value ? (r.value - 1) * u.value + 1 : 0)) + " تا " + p(oe(Math.min(r.value * u.value, A.value))) + " از " + p(oe(A.value)), 1),
        j.value > 1 ? (c(), Ue(ue(Aa), {
          key: 1,
          total: j.value,
          modelValue: r.value,
          "onUpdate:modelValue": O[13] || (O[13] = ($) => r.value = $),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : P("", !0)
      ])) : P("", !0),
      i.value.filters ? (c(), Ue(Sc, {
        key: 10,
        modelValue: V.value,
        "onUpdate:modelValue": O[14] || (O[14] = ($) => V.value = $),
        columns: be.value,
        filters: h.value,
        onApply: O[15] || (O[15] = ($) => h.value = $)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      se(Vn, {
        modelValue: k.value,
        "onUpdate:modelValue": O[19] || (O[19] = ($) => k.value = $),
        title: "تنظیمات نمایش",
        drawer: ""
      }, {
        default: De(() => [
          m("div", yd, [
            i.value.density ? (c(), d("label", kd, [
              O[31] || (O[31] = Y("تراکم ردیف‌ها ", -1)),
              fe(m("select", {
                "onUpdate:modelValue": O[16] || (O[16] = ($) => U.value.density = $)
              }, [...O[30] || (O[30] = [
                m("option", { value: "compact" }, "فشرده", -1),
                m("option", { value: "normal" }, "معمولی", -1),
                m("option", { value: "comfortable" }, "باز", -1)
              ])], 512), [
                [Le, U.value.density]
              ])
            ])) : P("", !0),
            i.value.pin ? (c(), d("p", wd, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
            (c(!0), d(R, null, le(U.value.order, ($, de) => {
              var qe, Ct;
              return c(), d("div", {
                class: "dt-config",
                key: $
              }, [
                m("label", null, [
                  i.value.hide ? (c(), d("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !U.value.hidden.includes($),
                    disabled: ne.value.length === 1 && ne.value[0].key === $,
                    onChange: (Re) => U.value.hidden = Re.target.checked ? U.value.hidden.filter((ze) => ze !== $) : [...U.value.hidden, $]
                  }, null, 40, Cd)) : P("", !0),
                  Y(p((qe = pe.value.get($)) == null ? void 0 : qe.label), 1)
                ]),
                i.value.pin ? (c(), d("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": U.value.pin === $,
                  "aria-label": "ثابت کردن " + ((Ct = pe.value.get($)) == null ? void 0 : Ct.label),
                  onClick: (Re) => U.value.pin = U.value.pin === $ ? null : $
                }, p(U.value.pin === $ ? "آزاد" : "ثابت"), 9, Sd)) : P("", !0),
                i.value.reorder ? (c(), d(R, { key: 1 }, [
                  m("button", {
                    type: "button",
                    disabled: de === 0,
                    "aria-label": "بالا " + $,
                    onClick: (Re) => g(de, -1)
                  }, " ↑", 8, $d),
                  m("button", {
                    type: "button",
                    disabled: de === U.value.order.length - 1,
                    "aria-label": "پایین " + $,
                    onClick: (Re) => g(de, 1)
                  }, " ↓ ", 8, xd)
                ], 64)) : P("", !0)
              ]);
            }), 128)),
            Ne.value ? P("", !0) : (c(), d("p", Td, "ذخیرهٔ محلی در دسترس نیست.")),
            se(gt, {
              variant: "outline",
              onClick: O[17] || (O[17] = ($) => {
                U.value = ue(zl)(l.columns), u.value = e.sizes[0];
              })
            }, {
              default: De(() => [...O[32] || (O[32] = [
                Y("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            se(gt, {
              onClick: O[18] || (O[18] = ($) => k.value = !1)
            }, {
              default: De(() => [...O[33] || (O[33] = [
                Y("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ], 10, $c));
  }
}, Pd = {
  sort: "مرتب‌سازی",
  order: "ترتیب",
  includeInactive: "همراه غیرفعال‌ها",
  minPrice: "حداقل قیمت",
  maxPrice: "حداکثر قیمت",
  saleTypeIds: "انواع فروش",
  sku: "شناسه کالا",
  trackId: "شناسه پیگیری",
  brokerSellable: "فروش واسطه",
  codingGroupId: "گروه کدگذاری",
  consumerFee: "قیمت مصرف‌کننده",
  dutyRate: "نرخ عوارض",
  isSellable: "قابل فروش",
  isTaxExempt: "معاف از مالیات",
  isUnitRatioConstant: "ضریب ثابت",
  purchaseGroupId: "گروه خرید",
  saleGroupId: "گروه فروش",
  taxRate: "نرخ مالیات",
  type: "نوع",
  unitsRatio: "ضریب تبدیل",
  volume: "حجم",
  weight: "وزن",
  primaryUnitId: "واحد اصلی",
  secondaryUnitId: "واحد دوم",
  additionRate: "نرخ اضافات",
  canChangeInvoiceDiscount: "تغییر تخفیف فاکتور",
  canChangeInvoiceFee: "تغییر نرخ فاکتور",
  customerCategoryId: "گروه مشتری",
  lowerMargin: "حد پایین",
  tracingId: "شناسه ردیابی",
  upperMargin: "حد بالا",
  unitId: "واحد",
  market: "بازار",
  precisionCount: "دقت اعشار",
  isoCode: "کد ایزو",
  isPrimary: "اصلی",
  latitude: "عرض جغرافیایی",
  longitude: "طول جغرافیایی",
  city: "شهر",
  province: "استان",
  fromDate: "از تاریخ",
  toDate: "تا تاریخ",
  addressId: "شناسه نشانی",
  rate: "نرخ",
  invoices: "فاکتورها",
  drafts: "پیش‌نویس‌ها",
  idempotencyKey: "شناسه یکتای درخواست",
  maxDeviceGroups: "سقف گروه دستگاه",
  machineHash: "اثر انگشت دستگاه",
  keyId: "شناسه کلید",
  actions: "اقدام‌ها",
  badge: "نشان",
  data: "داده تکمیلی",
  icon: "آیکون",
  image: "تصویر",
  basketId: "شناسه سبد",
  billingAddress: "نشانی صورتحساب",
  billingCity: "شهر صورتحساب",
  billingPostcode: "کد پستی صورتحساب",
  billingState: "استان صورتحساب",
  customerCode: "کد مشتری",
  customerEmail: "ایمیل مشتری",
  customerFirstName: "نام مشتری",
  customerLastName: "نام خانوادگی مشتری",
  customerLookupFields: "اطلاعات جست‌وجوی مشتری",
  customerNationalId: "کد ملی مشتری",
  customerPhone: "تلفن مشتری",
  notes: "یادداشت",
  ids: "شناسه‌ها",
  provider: "درگاه",
  referenceNumber: "شماره مرجع",
  refNum: "شماره مرجع بانک",
  resNum: "شماره درخواست",
  purchaseId: "شناسه خرید",
  purchaseRef: "مرجع خرید",
  settlementRef: "مرجع تسویه",
  templateKey: "نام الگوی پیامک",
  parameters: "پارامترهای الگو",
  pushPhoneNumber: "موبایل پوش",
  pushUserId: "کاربر پوش",
  closed: "بسته",
  id: "شناسه",
  number: "شماره",
  name: "نام",
  title: "عنوان",
  subject: "موضوع",
  code: "کد",
  firstName: "نام",
  lastName: "نام خانوادگی",
  companyName: "شرکت",
  phone: "شماره همراه",
  phoneNumber: "تلفن",
  email: "ایمیل",
  categoryId: "گروه مشتری",
  nationalId: "کد ملی",
  economicCode: "کد اقتصادی",
  provinceId: "استان",
  cityId: "شهر",
  countryId: "کشور",
  address: "نشانی",
  postalCode: "کد پستی",
  isMain: "اصلی",
  description: "توضیحات",
  birthDate: "تاریخ تولد",
  customerName: "نام مشتری",
  customerId: "شناسه مشتری",
  amount: "مبلغ",
  netPrice: "مبلغ خالص",
  totalAmount: "مبلغ کل",
  price: "قیمت",
  quantity: "تعداد",
  fee: "نرخ",
  totalCount: "تعداد کل",
  status: "وضعیت",
  statusCode: "کد وضعیت",
  createdAtUtc: "زمان ایجاد",
  updatedAtUtc: "زمان تغییر",
  date: "تاریخ",
  orderId: "شناسه سفارش",
  paymentId: "شناسه پرداخت",
  invoiceId: "شناسه فاکتور",
  quotationId: "شناسه پیش‌فاکتور",
  isPaid: "پرداخت شده",
  isClosed: "بسته",
  deliveryMethod: "روش تحویل",
  paymentMethod: "روش پرداخت",
  pageNumber: "صفحه",
  pageSize: "تعداد در صفحه",
  query: "جست‌وجو",
  sortBy: "مرتب‌سازی بر اساس",
  sortDirection: "ترتیب",
  fresh: "دریافت تازه",
  exact: "تطابق دقیق",
  text: "متن پاسخ",
  isInternal: "یادداشت داخلی",
  attachment: "پیوست",
  priority: "اولویت",
  category: "دسته",
  ownerId: "شناسه صاحب تیکت",
  assigneeId: "شناسه مسئول",
  assigneeName: "نام مسئول",
  unassigned: "بدون مسئول",
  ticketId: "شناسه تیکت",
  tenantId: "فروشگاه",
  body: "متن",
  url: "پیوند",
  userId: "شناسه کاربر",
  broadcast: "ارسال همگانی",
  orders: "سفارش‌ها",
  news: "اخبار",
  discounts: "تخفیف‌ها",
  stock: "موجودی",
  scopes: "دسترسی‌ها",
  key: "کلید",
  token: "کلید محرمانه",
  disabled: "غیرفعال",
  kind: "نوع تخفیف",
  value: "مقدار",
  minSubtotal: "حداقل خرید",
  maxDiscount: "سقف تخفیف",
  maxRedemptions: "سقف مصرف",
  perCustomerLimit: "سقف هر مشتری",
  startsAtUtc: "شروع",
  endsAtUtc: "پایان",
  expiresAtUtc: "انقضا",
  itemId: "شناسه تنوع",
  productId: "شناسه محصول",
  itemTitle: "نام کالا",
  saleTypeId: "نوع فروش",
  stockId: "انبار",
  currencyId: "ارز",
  reason: "دلیل",
  features: "امکانات",
  active: "فعال",
  count: "تعداد",
  reward: "پاداش",
  commissionPercent: "درصد کمیسیون",
  referrerId: "شناسه معرف",
  activeSessions: "نشست‌های فعال مالک",
  activeSubscriptions: "اشتراک فعال",
  inactiveSubscriptions: "اشتراک غیرفعال",
  items: "اقلام",
  messages: "گفتگو",
  ticket: "تیکت",
  authorName: "فرستنده",
  displayName: "نام نمایشی",
  color: "رنگ",
  size: "اندازه",
  available: "موجود",
  discount: "تخفیف",
  tax: "مالیات",
  duty: "عوارض",
  addition: "اضافات",
  barcode: "بارکد",
  isActive: "فعال",
  isAvailable: "قابل عرضه",
  action: "عملیات",
  reference: "مرجع",
  licenseId: "شناسه مجوز",
  maxDevices: "سقف دستگاه",
  maxCompanies: "سقف شرکت",
  license: "مجوز",
  payment: "پرداخت",
  enabled: "فعال",
  total: "مجموع",
  actor: "عامل",
  version: "نسخه",
  file: "فایل",
  roleId: "نقش"
}, js = {
  Notifications: "پیامک",
  Customer: "مشتری",
  RealCustomer: "مشتری حقیقی",
  LegalCustomer: "مشتری حقوقی",
  Address: "نشانی",
  Phone: "تلفن",
  CustomerCategory: "گروه مشتری",
  City: "شهر",
  Province: "استان",
  Country: "کشور",
  Order: "سفارش",
  Invoice: "فاکتور",
  Payment: "پرداخت",
  Receipt: "رسید",
  Basket: "سبد",
  Coupons: "کد تخفیف",
  Item: "قلم کالا",
  Product: "محصول",
  Price: "قیمت",
  SaleType: "نوع فروش",
  Currency: "ارز",
  Stock: "انبار",
  Unit: "واحد",
  tickets: "تیکت",
  licenses: "مجوز",
  referrers: "معرف",
  attributions: "انتساب",
  "referrer-types": "نوع معرف",
  "ticket-events": "رویداد تیکت",
  "license-events": "رویداد مجوز",
  "signing-keys": "کلید امضا",
  integration: "اتصال",
  Push: "پوش",
  sessions: "نشست مالک",
  "popular-wishes": "محبوب‌ترین کالاها",
  Catalog: "کاتالوگ"
}, pi = {
  Business: "ارسال",
  Paged: "فهرست",
  search: "فهرست",
  find: "جزئیات",
  reply: "پاسخ یا یادداشت",
  triage: "اولویت و دسته",
  assign: "تخصیص",
  release: "آزادسازی",
  resolve: "حل",
  close: "بستن",
  reopen: "بازگشایی",
  stats: "آمار",
  upload: "بارگذاری پیوست",
  download: "دریافت پیوست",
  summary: "خلاصه",
  activate: "فعال‌سازی",
  suspend: "تعلیق",
  issue: "صدور",
  renew: "تمدید",
  amend: "اصلاح",
  resume: "فعال‌سازی مجدد",
  revoke: "لغو",
  unbind: "آزادسازی دستگاه",
  rotate: "تعویض",
  export: "خروجی",
  record: "ثبت",
  settle: "تسویه",
  cancel: "لغو",
  update: "ویرایش",
  create: "ایجاد",
  Refund: "بازپرداخت",
  Verify: "تأیید",
  Status: "تغییر وضعیت",
  Close: "بستن",
  Unclose: "بازکردن",
  CloseBatch: "بستن گروهی",
  UncloseBatch: "بازکردن گروهی",
  BasedOnOrder: "صدور از سفارش",
  BasedOnQuotation: "صدور از پیش‌فاکتور",
  BasedOnInvoice: "ثبت از فاکتور",
  ByQuotation: "یافتن از پیش‌فاکتور",
  Batch: "ثبت گروهی",
  ByPhone: "جست‌وجو با تلفن",
  Redemptions: "سوابق مصرف",
  Counts: "وضعیت اشتراک",
  Send: "ارسال",
  Preferences: "تنظیمات",
  others: "خروج سایر نشست‌ها",
  audit: "تاریخچه",
  keys: "کلیدها",
  ByCode: "یافتن با کد",
  WithoutImageExcel: "گزارش بدون تصویر",
  ValidateBatch: "اعتبارسنجی گروهی",
  ResolveBatch: "محاسبه گروهی",
  CheckAvailabilityBatch: "بررسی موجودی",
  CheckoutValidate: "اعتبار خرید"
}, Tl = (e, t) => t(Pd[e] || js[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2"));
function Od(e, t, l, n, a, i) {
  var o, r;
  const s = [];
  for (const [u, f] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [h, v] of Object.entries(f)) {
        if (!n && h !== "get") continue;
        const b = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((ae) => !ae.startsWith("{")), k = b[0], V = b.at(-1), _ = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], F = l(
          (pi[V] ? (["keys", "Preferences"].includes(V) ? _ + " " : "") + pi[V] : b.length > 1 ? _ + " " + V : _) + " " + (js[k] || k),
          h.toUpperCase() + " · " + b.join(" / ")
        ), ee = ((o = v.requestBody) == null ? void 0 : o.content) || {}, W = ia(e, ((r = ee["application/json"]) == null ? void 0 : r.schema) || {}), I = (v.parameters || []).filter(
          (ae) => ["path", "query"].includes(ae.in)
        );
        s.push({
          title: F,
          method: h,
          path: u,
          resource: k,
          params: I,
          schema: W,
          binary: !!v.requestBody && !ee["application/json"],
          key: h + " " + u
        });
      }
  return s;
}
function ia(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function sa(e) {
  return Array.isArray(e) ? e.map(sa) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, sa(l)])
  ) : e;
}
async function Jt(e, t = "get", l) {
  var s;
  const n = l instanceof File, a = await fetch(e, {
    method: t.toUpperCase(),
    cache: "no-store",
    redirect: "error",
    headers: {
      "X-Carvanak": "1",
      "Content-Type": n ? "application/octet-stream" : "application/json"
    },
    body: n ? l : l === void 0 ? void 0 : JSON.stringify(l)
  });
  if (!a.ok) {
    const o = await a.json().catch(() => ({}));
    throw Object.assign(
      new Error(o.detail || o.message || o.code || ""),
      { status: a.status }
    );
  }
  if (a.status === 204) return null;
  if (a.headers.get("content-disposition") || (s = a.headers.get("content-type")) != null && s.includes("spreadsheet")) {
    const o = document.createElement("a");
    return o.href = URL.createObjectURL(await a.blob()), o.download = "download", o.click(), setTimeout(() => URL.revokeObjectURL(o.href), 3e4), null;
  }
  const i = await a.text();
  if (!i) return null;
  try {
    return JSON.parse(i);
  } catch {
    return i;
  }
}
const Id = {
  key: 0,
  class: "wide"
}, Ad = ["checked", "onChange"], Ud = ["onClick"], _d = {
  key: 1,
  class: "wide"
}, Ed = {
  key: 1,
  class: "op-fields"
}, Md = { key: 2 }, Rd = ["name", "required"], jd = ["value"], Nd = ["name", "required"], Dd = { value: !0 }, Fd = { value: !1 }, Ld = ["name", "required"], Bd = ["name", "value", "required"], qd = ["name", "type", "step", "min", "max", "required", "maxlength"], Bn = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = Rt(e, "modelValue"), n = re(() => ia(t.doc, t.schema) || {}), a = re(
      () => n.value.enum || {
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), i = {
      Low: "کم",
      Normal: "معمولی",
      High: "زیاد",
      Urgent: "فوری",
      Technical: "فنی",
      Billing: "مالی",
      Training: "آموزش",
      Feature: "پیشنهاد",
      Other: "سایر",
      Open: "باز",
      AwaitingSupport: "منتظر پشتیبانی",
      AwaitingCustomer: "منتظر مشتری",
      Resolved: "حل‌شده",
      Closed: "بسته",
      percent: "درصد",
      fixed: "مبلغ ثابت",
      1: "پیش‌نویس",
      2: "در انتظار",
      3: "تأییدشده",
      4: "پرداخت ناموفق",
      5: "لغو شده"
    };
    function s() {
      var o;
      l.value = [
        ...l.value || [],
        ((o = ia(t.doc, n.value.items)) == null ? void 0 : o.type) === "object" ? {} : ""
      ];
    }
    return (o, r) => {
      var f;
      const u = ss("OpField", !0);
      return n.value.type === "array" ? (c(), d("fieldset", Id, [
        m("legend", null, p(ue(Tl)(e.field, e.t)), 1),
        (f = n.value.items) != null && f.enum ? (c(!0), d(R, { key: 0 }, le(n.value.items.enum, (h) => {
          var v;
          return c(), d("label", {
            key: h,
            class: "check"
          }, [
            m("input", {
              type: "checkbox",
              checked: (v = l.value) == null ? void 0 : v.includes(h),
              onChange: (b) => l.value = b.target.checked ? [...l.value || [], h] : l.value.filter((k) => k !== h)
            }, null, 40, Ad),
            Y(p(h), 1)
          ]);
        }), 128)) : (c(), d(R, { key: 1 }, [
          (c(!0), d(R, null, le(l.value, (h, v) => (c(), d("div", { key: v }, [
            se(u, {
              schema: n.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: l.value[v],
              "onUpdate:modelValue": (b) => l.value[v] = b,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            m("button", {
              type: "button",
              class: "link",
              onClick: (b) => l.value.splice(v, 1)
            }, p(e.t("حذف ردیف", "Remove row")), 9, Ud)
          ]))), 128)),
          m("button", {
            type: "button",
            class: "link",
            onClick: s
          }, p(e.t("افزودن ردیف", "Add row")), 1)
        ], 64))
      ])) : n.value.properties ? (c(), d("fieldset", _d, [
        m("legend", null, p(ue(Tl)(e.field, e.t)), 1),
        l.value ? (c(), d("div", Ed, [
          (c(!0), d(R, null, le(n.value.properties, (h, v) => (c(), Ue(u, {
            key: v,
            field: v,
            schema: h,
            doc: e.doc,
            t: e.t,
            path: e.path,
            modelValue: l.value[v],
            "onUpdate:modelValue": (b) => l.value[v] = b
          }, null, 8, ["field", "schema", "doc", "t", "path", "modelValue", "onUpdate:modelValue"]))), 128))
        ])) : (c(), d("button", {
          key: 0,
          type: "button",
          onClick: r[0] || (r[0] = (h) => l.value = {})
        }, p(e.t("افزودن", "Add")), 1))
      ])) : (c(), d("label", Md, [
        Y(p(ue(Tl)(e.field, e.t)) + p(e.required ? " *" : "") + " ", 1),
        a.value ? fe((c(), d("select", {
          key: 0,
          name: e.field,
          "onUpdate:modelValue": r[1] || (r[1] = (h) => l.value = h),
          required: e.required
        }, [
          r[6] || (r[6] = m("option", { value: "" }, "—", -1)),
          (c(!0), d(R, null, le(a.value, (h) => (c(), d("option", { value: h }, p(e.t(i[h] || h, h)), 9, jd))), 256))
        ], 8, Rd)), [
          [Le, l.value]
        ]) : n.value.type === "boolean" ? fe((c(), d("select", {
          key: 1,
          name: e.field,
          "onUpdate:modelValue": r[2] || (r[2] = (h) => l.value = h),
          required: e.required
        }, [
          r[7] || (r[7] = m("option", { value: "" }, "—", -1)),
          m("option", Dd, p(e.t("بله", "Yes")), 1),
          m("option", Fd, p(e.t("خیر", "No")), 1)
        ], 8, Nd)), [
          [Le, l.value]
        ]) : ["text", "body", "description", "reason"].includes(e.field) ? fe((c(), d("textarea", {
          key: 2,
          name: e.field,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": r[3] || (r[3] = (h) => l.value = h),
          required: e.required
        }, null, 8, Ld)), [
          [Ee, l.value]
        ]) : n.value.format === "date-time" ? (c(), d("input", {
          key: 3,
          name: e.field,
          type: "datetime-local",
          value: l.value ? new Date(
            Date.parse(l.value) - new Date(l.value).getTimezoneOffset() * 6e4
          ).toISOString().slice(0, 16) : "",
          onChange: r[4] || (r[4] = (h) => l.value = h.target.value ? new Date(h.target.value).toISOString() : ""),
          required: e.required
        }, null, 40, Bd)) : fe((c(), d("input", {
          key: 4,
          name: e.field,
          type: ["integer", "number"].includes(n.value.type) ? "number" : n.value.format === "date" ? "date" : "text",
          step: n.value.type === "integer" ? 1 : "any",
          min: n.value.minimum,
          max: n.value.maximum,
          required: e.required,
          maxlength: n.value.maxLength,
          dir: "auto",
          "onUpdate:modelValue": r[5] || (r[5] = (h) => l.value = h)
        }, null, 8, qd)), [
          [Us, l.value]
        ])
      ]));
    };
  }
}, zd = { key: 0 }, Kd = { key: 1 }, Hd = { key: 2 }, Wd = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = ss("OpValue", !0);
      return Array.isArray(e.value) ? (c(), d("ol", zd, [
        (c(!0), d(R, null, le(e.value, (a, i) => (c(), d("li", { key: i }, [
          se(n, {
            value: a,
            t: e.t
          }, null, 8, ["value", "t"])
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (c(), d("dl", Kd, [
        (c(!0), d(R, null, le(e.value, (a, i) => (c(), d(R, null, [
          a != null && a !== "" ? (c(), d(R, { key: 0 }, [
            m("dt", null, p(ue(Tl)(i, e.t)), 1),
            m("dd", null, [
              se(n, {
                value: a,
                t: e.t
              }, null, 8, ["value", "t"])
            ])
          ], 64)) : P("", !0)
        ], 64))), 256))
      ])) : (c(), d("bdi", Hd, p(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Jd = {
  key: 0,
  role: "alert"
}, Gd = {
  key: 1,
  class: "team"
}, Xd = { class: "op-actions" }, Yd = ["disabled"], Zd = { class: "op-fields" }, Qd = ["value"], ef = ["disabled"], tf = ["required"], lf = ["value"], nf = { class: "check" }, af = ["disabled"], sf = ["onClick"], of = ["disabled", "onClick"], rf = { class: "op-actions" }, uf = ["onClick"], cf = { key: 2 }, df = { class: "op-actions" }, gi = "/admin/api/team", ff = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = x(), l = x(), n = x(), a = x(""), i = x(""), s = x(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await Jt(gi, "post", h), l.value = n.value = null, a.value = "", t.value = await Jt(gi);
        } catch (v) {
          i.value = v.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function r(h) {
      n.value = { ...h }, a.value = "", l.value = null;
    }
    function u(h) {
      confirm(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
    }
    const f = {
      catalog: "کاتالوگ",
      basket: "سبد",
      customer: "مشتری",
      discount: "تخفیف",
      order: "سفارش",
      payment: "پرداخت",
      invoice: "فاکتور",
      media: "رسانه",
      ticketing: "پشتیبانی",
      licensing: "مجوز",
      notification: "اعلان",
      referral: "ارجاع",
      content: "محتوا",
      navigation: "منو",
      reviews: "دیدگاه",
      ratings: "امتیاز",
      wishlist: "علاقه‌مندی"
    };
    return Bt(() => o()), (h, v) => {
      var b;
      return c(), d(R, null, [
        i.value ? (c(), d("p", Jd, p(i.value), 1)) : P("", !0),
        t.value ? (c(), d("div", Gd, [
          m("p", null, p(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          m("div", Xd, [
            m("button", {
              onClick: v[0] || (v[0] = (k) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, p(e.t("نقش جدید", "New role")), 1),
            m("button", {
              disabled: !t.value.roles.length,
              onClick: v[1] || (v[1] = (k) => r({ email: "", roleId: "", active: !0 }))
            }, p(e.t("همکار جدید", "Add staff")), 9, Yd)
          ]),
          l.value ? (c(), d("form", {
            key: 0,
            onSubmit: v[5] || (v[5] = _e((k) => o({ role: l.value }), ["prevent"]))
          }, [
            m("label", null, [
              Y(p(e.t("نام نقش", "Role name")), 1),
              fe(m("input", {
                required: "",
                "onUpdate:modelValue": v[2] || (v[2] = (k) => l.value.name = k),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Ee,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            m("div", Zd, [
              (c(!0), d(R, null, le(t.value.available, (k) => (c(), d("label", {
                class: "check",
                key: k
              }, [
                fe(m("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": v[3] || (v[3] = (V) => l.value.scopes = V),
                  value: k
                }, null, 8, Qd), [
                  [cl, l.value.scopes]
                ]),
                Y(p(e.t(
                  (k.endsWith(".read") ? "خواندن " : "نوشتن ") + (f[k.split(".")[0]] || k),
                  k
                )), 1)
              ]))), 128))
            ]),
            (c(!0), d(R, null, le(l.value.scopes.filter((k) => !t.value.available.includes(k)), (k) => (c(), d("small", null, p(k) + " · " + p(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            m("button", {
              disabled: s.value || !l.value.scopes.length
            }, p(e.t("ذخیره نقش", "Save role")), 9, ef),
            m("button", {
              type: "button",
              class: "link",
              onClick: v[4] || (v[4] = (k) => l.value = null)
            }, p(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          n.value ? (c(), d("form", {
            key: 1,
            onSubmit: v[11] || (v[11] = _e((k) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            m("label", null, [
              Y(p(e.t("ایمیل همکار", "Staff email")), 1),
              fe(m("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": v[6] || (v[6] = (k) => n.value.email = k)
              }, null, 512), [
                [
                  Ee,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            m("label", null, [
              Y(p(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              fe(m("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": v[7] || (v[7] = (k) => a.value = k)
              }, null, 8, tf), [
                [Ee, a.value]
              ])
            ]),
            m("label", null, [
              Y(p(e.t("نقش", "Role")), 1),
              fe(m("select", {
                name: "roleId",
                "onUpdate:modelValue": v[8] || (v[8] = (k) => n.value.roleId = k),
                required: ""
              }, [
                v[12] || (v[12] = m("option", { value: "" }, "—", -1)),
                (c(!0), d(R, null, le(t.value.roles, (k) => (c(), d("option", {
                  value: k.id
                }, p(k.name), 9, lf))), 256))
              ], 512), [
                [Le, n.value.roleId]
              ])
            ]),
            m("label", nf, [
              fe(m("input", {
                type: "checkbox",
                "onUpdate:modelValue": v[9] || (v[9] = (k) => n.value.active = k)
              }, null, 512), [
                [cl, n.value.active]
              ]),
              Y(p(e.t("دسترسی فعال", "Enabled")), 1)
            ]),
            m("button", { disabled: s.value }, p(e.t("ذخیره همکار", "Save staff")), 9, af),
            m("button", {
              type: "button",
              class: "link",
              onClick: v[10] || (v[10] = (k) => {
                n.value = null, a.value = "";
              })
            }, p(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          (c(!0), d(R, null, le(t.value.roles, (k) => (c(), d("div", {
            key: k.id,
            class: "op-actions"
          }, [
            m("strong", null, p(k.name), 1),
            m("button", {
              class: "link",
              onClick: (V) => {
                l.value = { ...k, scopes: [...k.scopes] }, n.value = null, a.value = "";
              }
            }, p(e.t("ویرایش نقش", "Edit role")), 9, sf),
            m("button", {
              class: "link",
              disabled: s.value || t.value.members.some((V) => V.roleId === k.id),
              onClick: (V) => u(k)
            }, p(e.t("حذف نقش", "Remove role")), 9, of)
          ]))), 128)),
          (c(!0), d(R, null, le(t.value.members, (k) => {
            var V;
            return c(), d("div", rf, [
              m("bdi", null, p(k.email), 1),
              Y(p((V = t.value.roles.find((_) => _.id === k.roleId)) == null ? void 0 : V.name) + " · " + p(k.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              m("button", {
                class: "link",
                onClick: (_) => r(k)
              }, p(e.t("ویرایش همکار", "Edit staff")), 9, uf)
            ]);
          }), 256)),
          (b = t.value.events) != null && b.length ? (c(), d("details", cf, [
            m("summary", null, p(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (c(!0), d(R, null, le(t.value.events, (k) => {
              var V;
              return c(), d("div", df, [
                m("time", null, p(new Date(k.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                m("bdi", null, p(k.actor === "owner" ? e.t("مالک", "Owner") : ((V = t.value.members.find((_) => _.id === k.actor)) == null ? void 0 : V.email) || k.actor), 1),
                m("bdi", null, p(k.operation), 1),
                m("strong", null, p(k.status), 1)
              ]);
            }), 256))
          ])) : P("", !0)
        ])) : P("", !0)
      ], 64);
    };
  }
}, vf = ["id"], mf = { key: 0 }, hf = {
  key: 1,
  role: "alert"
}, pf = {
  key: 2,
  role: "status"
}, gf = { class: "op-actions" }, bf = ["disabled"], yf = ["href"], kf = ["value", "disabled"], wf = ["value"], Cf = ["disabled"], Sf = { key: 1 }, $f = ["required"], xf = { key: 0 }, Tf = ["disabled"], Vf = ["disabled", "aria-label", "onClick"], Pf = { key: 1 }, Of = {
  key: 2,
  class: "op-actions"
}, If = ["disabled"], Af = ["disabled"], Uf = {
  key: 1,
  class: "op-actions"
}, _f = ["onClick"], Ef = {
  key: 2,
  role: "status"
}, Mf = ["href"], Rf = {
  key: 5,
  class: "op-actions"
}, jf = ["disabled", "onClick"], Nf = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = gl(), a = gl([]), i = x(""), s = x({}), o = x({}), r = gl(), u = gl(), f = x(!1), h = x(""), v = x(""), b = x(!1), k = x(), V = x(), _ = x(), F = document.querySelector("#app").dataset.grants.split(" "), ee = F.includes("owner"), W = ee || F.includes(t.module + ".write"), I = re(() => a.value.find((U) => U.key === i.value)), ae = re(() => {
      var Te, ne;
      const U = dt.value;
      if (!U) return [];
      const X = U.orderId || (t.module === "order" ? U.id : null), ie = U.invoiceId || (t.module === "invoice" ? U.id : null), pe = U.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          X,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          pe,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          ie,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          X,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((ne = (Te = I.value) == null ? void 0 : Te.resource) != null && ne.endsWith("Customer")) ? U.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Pe, , , g]) => g && Pe !== t.anchor && document.getElementById(Pe));
    });
    let oe;
    function te([U, X, ie, pe]) {
      const Te = document.getElementById(U);
      Te && (Te.dispatchEvent(
        new CustomEvent("record", { detail: { path: X, key: ie, value: pe } })
      ), Te.scrollIntoView({ block: "start" }));
    }
    function be() {
      if (!oe || f.value) return;
      const { path: U, key: X, value: ie } = oe;
      oe = null;
      const pe = a.value.find((Te) => Te.method === "get" && Te.path === U);
      pe && (y(pe), s.value[X] = ie, ge());
    }
    function ye(U) {
      f.value || (oe = U.detail, _.value.open ? be() : _.value.open = !0);
    }
    Bt(() => _.value.addEventListener("record", ye)), vl(() => {
      oe = null;
    });
    const Ce = re(() => {
      const U = r.value;
      return Array.isArray(U) ? U : Array.isArray(U == null ? void 0 : U.items) && !U.id && !U.ticket ? U.items : Array.isArray(U == null ? void 0 : U.keys) ? U.keys : null;
    }), xe = re(
      () => {
        var U;
        return ((U = Ce.value) == null ? void 0 : U.map((X, ie) => ({ ...X, _idx: ie }))) || [];
      }
    ), A = re(() => {
      const U = Object.keys(xe.value[0] || {}).filter(
        (ie) => ie !== "_idx" && xe.value.some((pe) => pe[ie] != null && typeof pe[ie] != "object")
      ), X = [
        "number",
        "subject",
        "title",
        "name",
        "firstName",
        "lastName",
        "companyName",
        "code",
        "amount",
        "netPrice",
        "status",
        "count",
        "active",
        "value",
        "isPaid",
        "isClosed",
        "phoneNumber",
        "createdAtUtc",
        "id"
      ];
      return [...new Set(X.concat(U))].filter((ie) => U.includes(ie)).slice(0, 5).map((ie) => ({
        key: ie,
        label: Tl(ie, l),
        width: 150,
        type: typeof xe.value[0][ie] == "number" ? "number" : "text",
        format: (pe) => typeof pe == "boolean" ? pe ? l("بله", "Yes") : l("خیر", "No") : pe
      }));
    }), j = re(() => {
      var U, X, ie;
      return ((ie = (X = (U = n.value) == null ? void 0 : U.servers) == null ? void 0 : X[0]) == null ? void 0 : ie.url) || "";
    }), E = re(
      () => a.value.filter(
        (U) => {
          var X, ie, pe;
          return U.resource === ((X = I.value) == null ? void 0 : X.resource) && U !== I.value && (U.path.includes("{") || U.params.some((Te) => Te.name === "id") || ((ie = U.schema.properties) == null ? void 0 : ie.id) || ((pe = U.schema.properties) == null ? void 0 : pe.paymentId)) && !U.path.endsWith("/upload") && !U.path.endsWith("/download");
        }
      )
    ), K = re(() => Number(s.value.pageNumber) || 1), D = re(
      () => {
        var U;
        return (U = I.value) == null ? void 0 : U.params.some((X) => X.name === "pageNumber");
      }
    ), C = re(
      () => {
        var U, X, ie;
        return ((U = r.value) == null ? void 0 : U.hasNext) ?? (((X = r.value) == null ? void 0 : X.totalCount) != null ? K.value * (r.value.pageSize || s.value.pageSize || 20) < r.value.totalCount : ((ie = Ce.value) == null ? void 0 : ie.length) >= (s.value.pageSize || 20));
      }
    );
    function y(U, X) {
      var ie, pe, Te;
      if (U) {
        i.value = U.key, s.value = {}, o.value = U.schema.type === "array" ? [] : {}, r.value = u.value = V.value = k.value = void 0, h.value = v.value = "";
        for (const ne of U.params) {
          const Pe = (X == null ? void 0 : X[ne.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[ne.name];
          Pe != null && (s.value[ne.name] = Pe);
        }
        if ((ie = U.schema.properties) != null && ie.tenantId && (o.value.tenantId = "local"), X) {
          if (U.method === "put" && !U.path.endsWith("/Status"))
            for (const ne in U.schema.properties)
              X[ne] != null && (o.value[ne] = JSON.parse(JSON.stringify(X[ne])));
          (pe = U.schema.properties) != null && pe.id && (o.value.id = X.id), (Te = U.schema.properties) != null && Te.paymentId && (o.value.paymentId = X.id), U.path === "/tickets/reply" && (V.value = X.id), U.method === "get" && U.params.every((ne) => !ne.required || s.value[ne.name]) && ge(), _.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function S(U) {
      if (b.value = U.target.open, !b.value) {
        u.value = r.value = void 0, k.value = null, s.value = {}, o.value = {};
        return;
      }
      if (f.value) return;
      if (!n.value)
        try {
          n.value = await Jt("/admin/docs/" + t.module + "/openapi.json"), a.value = Od(n.value, t.module, l, W, ee, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (oe) {
        be();
        return;
      }
      const X = a.value.find((ie) => ie.path === t.home && ie.method === "get") || a.value.find((ie) => ie.method === "get");
      y(X), X && await ge();
    }
    function N(U) {
      let X = U.path;
      const ie = new URLSearchParams();
      for (const pe of U.params) {
        const Te = s.value[pe.name];
        if (pe.in === "path") {
          if (!Te || [".", ".."].includes(Te) || /[/?#\\]/.test(Te))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          X = X.replace("{" + pe.name + "}", encodeURIComponent(Te));
        } else Te != null && Te !== "" && ie.set(pe.name, Te);
      }
      return j.value + X + (ie.size ? "?" + ie : "");
    }
    async function ge() {
      if (f.value) return;
      const U = I.value;
      if (!(U.method !== "get" && !confirm(
        [
          U.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · ")
      ))) {
        f.value = !0, h.value = v.value = "", r.value = u.value = void 0;
        try {
          let X = sa(o.value);
          if (U.binary && (X = k.value), U.path === "/tickets/reply" && k.value) {
            const pe = await Jt(
              j.value + "/tickets/upload?" + new URLSearchParams({ id: X.id, name: k.value.name }),
              "post",
              k.value
            );
            X.attachment = "media:" + pe.id;
          }
          const ie = await Jt(
            N(U),
            U.method,
            U.method === "get" ? void 0 : X
          );
          if (!b.value) return;
          r.value = ie, U.method !== "get" && (v.value = l("عملیات انجام شد.", "Saved."), U.path === "/tickets/reply" ? (y(a.value.find((pe) => pe.path === "/tickets/find")), s.value.id = X.id, r.value = await Jt(N(I.value))) : ie || (y(
            a.value.find((pe) => pe.path === t.home && pe.method === "get") || a.value.find((pe) => pe.method === "get")
          ), r.value = await Jt(N(I.value)), v.value = l("تغییر ثبت شد.", "Saved.")));
        } catch (X) {
          h.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[X.status] || X.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          f.value = !1;
        }
      }
    }
    function Ne(U) {
      s.value.pageNumber = K.value + U, ge();
    }
    function qt(U) {
      u.value = Ce.value[U._idx];
      const X = E.value.find(
        (ie) => ie.method === "get" && (ie.path.endsWith("/{id}") || ie.path.endsWith("/find"))
      );
      X && u.value.id && y(X, u.value);
    }
    const dt = re(
      () => {
        var U, X, ie;
        return u.value || ((U = r.value) == null ? void 0 : U.ticket) || ((X = r.value) != null && X.id || (ie = r.value) != null && ie.code ? r.value : null);
      }
    );
    return (U, X) => {
      var ie, pe, Te;
      return c(), d("details", {
        ref_key: "root",
        ref: _,
        class: "op",
        id: e.anchor,
        onToggle: _e(S, ["self"])
      }, [
        m("summary", null, [
          Y(p(e.title) + " ", 1),
          ue(W) ? P("", !0) : (c(), d("small", mf, p(ue(l)("فقط خواندن", "Read only")), 1))
        ]),
        b.value ? (c(), d(R, { key: 0 }, [
          e.module === "identity" ? (c(), Ue(ff, {
            key: 0,
            t: ue(l)
          }, null, 8, ["t"])) : P("", !0),
          h.value ? (c(), d("p", hf, p(h.value), 1)) : P("", !0),
          v.value ? (c(), d("p", pf, p(v.value), 1)) : P("", !0),
          I.value ? (c(), d(R, { key: 3 }, [
            m("div", gf, [
              m("button", {
                disabled: f.value,
                class: "link",
                onClick: X[0] || (X[0] = (ne) => {
                  y(
                    a.value.find((Pe) => Pe.path === e.home && Pe.method === "get") || a.value.find((Pe) => Pe.method === "get")
                  ), ge();
                })
              }, p(ue(l)("بازگشت به فهرست", "Back to list")), 9, bf),
              m("a", {
                href: "/admin/docs/" + e.module
              }, "Scalar ↗", 8, yf)
            ]),
            m("form", {
              onSubmit: _e(ge, ["prevent"])
            }, [
              m("label", null, [
                Y(p(ue(l)("عملیات", "Action")), 1),
                m("select", {
                  value: i.value,
                  disabled: f.value,
                  onChange: X[1] || (X[1] = (ne) => y(a.value.find((Pe) => Pe.key === ne.target.value)))
                }, [
                  (c(!0), d(R, null, le(a.value, (ne) => (c(), d("option", {
                    key: ne.key,
                    value: ne.key
                  }, p(ne.title), 9, wf))), 128))
                ], 40, kf)
              ]),
              (c(), d("fieldset", {
                key: i.value,
                disabled: f.value,
                class: "op-fields"
              }, [
                (c(!0), d(R, null, le(I.value.params, (ne) => (c(), Ue(Bn, {
                  key: ne.name,
                  schema: ne.schema,
                  doc: n.value,
                  field: ne.name,
                  modelValue: s.value[ne.name],
                  "onUpdate:modelValue": (Pe) => s.value[ne.name] = Pe,
                  required: ne.required,
                  path: I.value.path,
                  t: ue(l)
                }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                (c(!0), d(R, null, le(I.value.schema.properties, (ne, Pe) => {
                  var g;
                  return c(), Ue(Bn, {
                    key: "b" + Pe,
                    schema: ne,
                    doc: n.value,
                    field: Pe,
                    modelValue: o.value[Pe],
                    "onUpdate:modelValue": (w) => o.value[Pe] = w,
                    required: (g = I.value.schema.required) == null ? void 0 : g.includes(Pe),
                    path: I.value.path,
                    t: ue(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]);
                }), 128)),
                I.value.schema.type === "array" ? (c(), Ue(Bn, {
                  key: 0,
                  schema: I.value.schema,
                  doc: n.value,
                  field: "items",
                  modelValue: o.value,
                  "onUpdate:modelValue": X[2] || (X[2] = (ne) => o.value = ne),
                  path: I.value.path,
                  t: ue(l)
                }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                I.value.binary || I.value.path === "/tickets/reply" ? (c(), d("label", Sf, [
                  Y(p(ue(l)("پیوست خصوصی", "Private attachment")), 1),
                  m("input", {
                    type: "file",
                    required: I.value.binary,
                    onChange: X[3] || (X[3] = (ne) => k.value = ne.target.files[0])
                  }, null, 40, $f)
                ])) : P("", !0)
              ], 8, Cf)),
              I.value.method !== "get" ? (c(), d("small", xf, p(ue(l)(
                "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                "Amounts in IRR. Review before submitting."
              )), 1)) : P("", !0),
              m("button", { disabled: f.value }, p(f.value ? ue(l)("در حال اجرا…", "Working…") : I.value.title), 9, Tf)
            ], 32),
            Ce.value ? (c(), d(R, { key: 0 }, [
              A.value.length ? (c(), Ue(Vd, {
                key: i.value + K.value,
                title: e.title,
                columns: A.value,
                rows: xe.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0 },
                locale: ue(l)("fa", "en")
              }, {
                actions: De(({ row: ne }) => [
                  m("button", {
                    type: "button",
                    class: "link",
                    disabled: f.value,
                    "aria-label": ue(l)("جزئیات", "Details"),
                    onClick: (Pe) => qt(ne)
                  }, " ••• ", 8, Vf)
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "locale"])) : (c(), d("p", Pf, p(ue(l)("هنوز رکوردی وجود ندارد.", "No records yet.")), 1)),
              D.value ? (c(), d("div", Of, [
                m("button", {
                  disabled: f.value || K.value <= 1,
                  onClick: X[4] || (X[4] = (ne) => Ne(-1))
                }, p(ue(l)("قبلی", "Previous")), 9, If),
                Y(p(K.value), 1),
                m("button", {
                  disabled: f.value || !C.value,
                  onClick: X[5] || (X[5] = (ne) => Ne(1))
                }, p(ue(l)("بعدی", "Next")), 9, Af)
              ])) : P("", !0)
            ], 64)) : P("", !0),
            ae.value.length ? (c(), d("div", Uf, [
              (c(!0), d(R, null, le(ae.value, (ne) => (c(), d("button", {
                class: "link",
                onClick: (Pe) => te(ne)
              }, p(ne[4]), 9, _f))), 256))
            ])) : P("", !0),
            (ie = r.value) != null && ie.token || (pe = r.value) != null && pe.activationKey ? (c(), d("p", Ef, p(ue(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            u.value || !Ce.value && r.value ? (c(), Ue(Wd, {
              key: 3,
              value: u.value || r.value,
              t: ue(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (Te = r.value) != null && Te.ticket ? (c(!0), d(R, { key: 4 }, le(r.value.messages, (ne) => {
              var Pe;
              return c(), d(R, null, [
                (Pe = ne.attachment) != null && Pe.startsWith("media:") ? (c(), d("a", {
                  key: 0,
                  href: j.value + "/tickets/download?id=" + encodeURIComponent(r.value.ticket.id) + "&file=" + encodeURIComponent(ne.attachment.slice(6)),
                  download: ""
                }, p(ue(l)("دریافت پیوست", "Download attachment")) + " · " + p(ne.authorName), 9, Mf)) : P("", !0)
              ], 64);
            }), 256)) : P("", !0),
            dt.value ? (c(), d("div", Rf, [
              (c(!0), d(R, null, le(E.value, (ne) => (c(), d("button", {
                key: ne.key,
                disabled: f.value,
                onClick: (Pe) => y(ne, dt.value)
              }, p(ne.title), 9, jf))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, vf);
    };
  }
};
function et(e, t, l, n, a) {
  return (i) => () => Z(Nf, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const Df = et("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Ff = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Df
}, Symbol.toStringTag, { value: "Module" })), Lf = et("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Bf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lf
}, Symbol.toStringTag, { value: "Module" })), qf = { class: "ck-choice" }, zf = ["value"], Kf = ["indeterminate", "role"], Zl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ct({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Rt(e, "modelValue");
    return (l, n) => (c(), d("label", qf, [
      e.kind === "radio" ? fe((c(), d("input", rl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, zf)), [
        [Is, t.value]
      ]) : fe((c(), d("input", rl({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Kf)), [
        [cl, t.value]
      ]),
      lt(l.$slots, "default")
    ]));
  }
}), Hf = { class: "library" }, Wf = { class: "media-space" }, Jf = ["max", "value", "aria-label"], Gf = ["accept"], Xf = ["disabled"], Yf = { value: "" }, Zf = ["disabled"], Qf = {
  key: 0,
  role: "alert"
}, ev = { role: "status" }, tv = { class: "media-cards" }, lv = ["onClick"], nv = ["src", "alt"], av = { key: 1 }, iv = { key: 1 }, sv = {
  key: 2,
  class: "pair"
}, ov = ["disabled"], rv = ["disabled"], uv = ["src", "alt"], cv = ["href"], dv = {
  key: 1,
  role: "alert"
}, fv = ["disabled"], vv = ["disabled"], Ns = /* @__PURE__ */ Et({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = x([]), a = x([]), i = x(0), s = x(0), o = x(0), r = x(0), u = x(""), f = x(""), h = x(!1), v = x(!1), b = x(""), k = x(""), V = x(!1), _ = x(), F = x(), ee = x(""), W = x(!!e.picker), I = (A) => "/media/library/" + A;
    function ae(A) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        A >= 1073741824 ? A / 1073741824 : A >= 1048576 ? A / 1048576 : A / 1024
      ) + (A >= 1073741824 ? " GiB" : A >= 1048576 ? " MiB" : " KiB");
    }
    async function oe(A, j = "GET", E) {
      const K = await fetch("/api/v1/media" + A, {
        method: j,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": E instanceof File ? "application/octet-stream" : "application/json"
        },
        body: E,
        cache: "no-store"
      });
      if (!K.ok) throw K.status;
      if (K.status !== 204) return K.json();
    }
    async function te(A) {
      if (!v.value) {
        v.value = !0, b.value = "", k.value = "";
        try {
          await A();
        } catch (j) {
          const E = {
            409: e.t(
              "فایل در حال استفاده، تکراری با دسترسی متفاوت یا نسخه قدیمی است.",
              "In use, different access for duplicate or stale version."
            ),
            413: e.t(
              "حجم یا ابعاد فایل بیش از حد مجاز است.",
              "Size or dimensions exceeded."
            ),
            507: e.t("فضای رسانه کافی نیست.", "Quota exceeded."),
            429: e.t("پردازشگر مشغول است. دوباره تلاش کنید.", "Busy. Try again."),
            400: e.t(
              "نام، مسیر پوشه یا محتوای فایل معتبر نیست.",
              "Invalid name, folder or file."
            )
          };
          b.value = E[Number(j)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          v.value = !1;
        }
      }
    }
    async function be(A = 0) {
      const j = await oe(
        "?" + new URLSearchParams({
          q: u.value,
          folder: f.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(A)
        })
      );
      n.value = j.files, a.value = j.folders, i.value = j.used, s.value = j.quota, o.value = j.total, r.value = A;
    }
    Bt(() => te(() => be()));
    function ye() {
      var j, E;
      const A = (E = (j = F.value) == null ? void 0 : j.files) == null ? void 0 : E[0];
      A && te(async () => {
        const K = await oe(
          "?" + new URLSearchParams({
            name: A.name,
            imageOnly: String(!!e.picker),
            public: String(W.value),
            folder: ee.value
          }),
          "POST",
          A
        );
        u.value = "", f.value = "", h.value = !1, F.value.value = "", await be(), k.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + K.name, e.picker && K.thumbnail && l("pick", K.id);
      });
    }
    function Ce(A) {
      b.value = "", _.value = { ...A }, V.value = !0;
    }
    function xe(A = !1) {
      const j = _.value;
      A && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + j.name) || te(async () => {
        await oe(
          "/" + j.id,
          A ? "DELETE" : "PUT",
          JSON.stringify({
            name: j.name,
            folder: j.folder,
            public: j.public,
            alt: j.alt,
            revision: j.revision
          })
        ), V.value = !1, await be(), k.value = e.t("انجام شد.", "Done.");
      });
    }
    return (A, j) => (c(), d("div", Hf, [
      m("div", Wf, [
        m("strong", null, p(e.t("فضای مصرف‌شده", "Storage used")), 1),
        m("bdi", null, p(ae(i.value)) + " / " + p(ae(s.value)), 1),
        m("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, Jf)
      ]),
      m("form", {
        class: "media-tools",
        onSubmit: _e(ye, ["prevent"])
      }, [
        m("label", null, [
          Y(p(e.t("فایل", "File")), 1),
          m("input", {
            ref_key: "input",
            ref: F,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, Gf)
        ]),
        se(at, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: ee.value,
          "onUpdate:modelValue": j[0] || (j[0] = (E) => ee.value = E),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (c(), Ue(Zl, {
          key: 0,
          kind: "switch",
          modelValue: W.value,
          "onUpdate:modelValue": j[1] || (j[1] = (E) => W.value = E)
        }, {
          default: De(() => [
            Y(p(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        m("button", { disabled: v.value }, p(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Xf)
      ], 32),
      m("small", null, p(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      m("form", {
        class: "media-tools",
        onSubmit: j[5] || (j[5] = _e((E) => te(() => be()), ["prevent"]))
      }, [
        se(at, {
          modelValue: u.value,
          "onUpdate:modelValue": j[2] || (j[2] = (E) => u.value = E),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        m("label", null, [
          Y(p(e.t("پوشه", "Folder")), 1),
          fe(m("select", {
            "onUpdate:modelValue": j[3] || (j[3] = (E) => f.value = E)
          }, [
            m("option", Yf, p(e.t("همه", "All")), 1),
            (c(!0), d(R, null, le(a.value, (E) => (c(), d("option", { key: E }, p(E), 1))), 128))
          ], 512), [
            [Le, f.value]
          ])
        ]),
        se(Zl, {
          modelValue: h.value,
          "onUpdate:modelValue": j[4] || (j[4] = (E) => h.value = E)
        }, {
          default: De(() => [
            Y(p(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        m("button", { disabled: v.value }, p(e.t("جست‌وجو در رسانه", "Find media")), 9, Zf)
      ], 32),
      b.value && !V.value ? (c(), d("p", Qf, p(b.value), 1)) : P("", !0),
      m("p", ev, p(v.value ? e.t("در حال پردازش…", "Working…") : k.value), 1),
      m("div", tv, [
        (c(!0), d(R, null, le(n.value, (E) => (c(), d("button", {
          key: E.id,
          type: "button",
          class: "asset",
          onClick: (K) => e.picker ? l("pick", E.id) : Ce(E)
        }, [
          E.thumbnail ? (c(), d("img", {
            key: 0,
            src: I(E.id) + "?thumb=1",
            alt: E.alt,
            loading: "lazy"
          }, null, 8, nv)) : (c(), d("bdi", av, p(E.mime), 1)),
          j[15] || (j[15] = Y()),
          m("bdi", null, p(E.name), 1),
          m("small", null, p(E.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + p(ae(E.size + E.thumbnail)) + " · " + p(E.references) + " " + p(e.t("ارجاع", "links")), 1)
        ], 8, lv))), 128))
      ]),
      !o.value && !v.value ? (c(), d("p", iv, p(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (c(), d("div", sv, [
        m("button", {
          type: "button",
          disabled: !r.value,
          onClick: j[6] || (j[6] = (E) => te(() => be(r.value - 30)))
        }, p(e.t("قبلی", "Previous")), 9, ov),
        m("button", {
          type: "button",
          disabled: r.value + 30 >= o.value,
          onClick: j[7] || (j[7] = (E) => te(() => be(r.value + 30)))
        }, p(e.t("بعدی", "Next")), 9, rv)
      ])) : P("", !0),
      se(Vn, {
        modelValue: V.value,
        "onUpdate:modelValue": j[14] || (j[14] = (E) => V.value = E),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: De(() => [
          _.value ? (c(), d("form", {
            key: 0,
            onSubmit: j[13] || (j[13] = _e((E) => xe(), ["prevent"]))
          }, [
            m("bdi", null, p(_.value.id), 1),
            _.value.thumbnail ? (c(), d("img", {
              key: 0,
              src: I(_.value.id) + "?thumb=1",
              alt: _.value.alt
            }, null, 8, uv)) : P("", !0),
            se(at, {
              required: "",
              modelValue: _.value.name,
              "onUpdate:modelValue": j[8] || (j[8] = (E) => _.value.name = E),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            se(at, {
              modelValue: _.value.folder,
              "onUpdate:modelValue": j[9] || (j[9] = (E) => _.value.folder = E),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            se(at, {
              modelValue: _.value.alt,
              "onUpdate:modelValue": j[10] || (j[10] = (E) => _.value.alt = E),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            se(Zl, {
              modelValue: _.value.public,
              "onUpdate:modelValue": j[11] || (j[11] = (E) => _.value.public = E),
              disabled: !!_.value.references
            }, {
              default: De(() => [
                Y(p(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            m("a", {
              href: I(_.value.id) + "?download=1"
            }, p(e.t("دریافت فایل", "Download")), 9, cv),
            b.value ? (c(), d("p", dv, p(b.value), 1)) : P("", !0),
            m("button", { disabled: v.value }, p(e.t("ذخیرهٔ فایل", "Save file")), 9, fv),
            m("button", {
              class: "link",
              type: "button",
              disabled: v.value || !!_.value.references,
              onClick: j[12] || (j[12] = (E) => xe(!0))
            }, p(e.t("حذف فایل", "Delete file")), 9, vv)
          ], 32)) : P("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), dn = /* @__PURE__ */ Et({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = x(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (c(), d(R, { key: 0 }, [
      m("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, p(e.label), 1),
      (c(), Ue(Mo, { to: "body" }, [
        se(Vn, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: De(() => [
            l.value ? (c(), Ue(Ns, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : P("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : P("", !0);
  }
}), mv = ["id"], hv = ["aria-pressed", "onClick"], pv = { class: "pub-grid" }, gv = ["placeholder", "aria-label"], bv = { class: "pub-line" }, yv = { key: 0 }, kv = ["onClick", "aria-pressed"], wv = ["value"], Cv = { key: 0 }, Sv = { key: 0 }, $v = { key: 2 }, xv = { value: "" }, Tv = ["value"], Vv = { class: "pub-line" }, Pv = ["aria-label"], Ov = ["value"], Iv = {
  key: 0,
  class: "pub-check"
}, Av = ["onUpdate:modelValue"], Uv = ["value"], _v = { class: "pub-line" }, Ev = ["src"], Mv = ["onClick"], Rv = { key: 6 }, jv = { class: "pub-line" }, Nv = ["onUpdate:modelValue", "aria-label"], Dv = { class: "pub-check" }, Fv = ["disabled"], Lv = ["href"], Bv = ["disabled"], qv = {
  role: "status",
  "aria-live": "polite"
}, Ds = /* @__PURE__ */ Et({
  __name: "Publishing",
  props: {
    t: { type: Function },
    module: {}
  },
  setup(e) {
    const t = e.module === "navigation", l = "/api/v1/" + e.module, n = {
      page: e.t("صفحه", "Page"),
      article: e.t("مقاله", "Article"),
      category: t ? e.t("دستهٔ کالا", "Product category") : e.t("دستهٔ مقاله", "Topic"),
      collection: e.t("مجموعه", "Collection"),
      ...t ? {
        product: e.t("کالا", "Product"),
        brand: e.t("برند", "Brand"),
        topic: e.t("دستهٔ مجله", "Journal topic"),
        link: e.t("پیوند", "Link"),
        group: e.t("گروه", "Group")
      } : { banner: e.t("بنر", "Banner") }
    }, a = {
      header: e.t("بالای سایت", "Header"),
      mobile: e.t("موبایل", "Mobile"),
      account: e.t("حساب", "Account"),
      footer: e.t("پایین سایت", "Footer")
    }, i = x([]), s = x([]), o = x([]), r = x([]), u = x({}), f = x("page"), h = x("header"), v = x(!1), b = x(""), k = x(""), V = x(""), _ = x(""), F = x({}), ee = x({}), W = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function I(C) {
      const y = C ? { ...C } : t ? {
        location: h.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: f.value,
        products: [],
        tags: [],
        brand: "",
        category: "",
        maxPrice: 0
      };
      u.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...y
      }, _.value = (y.tags || []).join("، ");
      for (const S of Object.keys(W)) {
        const N = y[S] ? new Date(y[S]) : null, ge = N ? new Date(N.getTime() - N.getTimezoneOffset() * 6e4).toISOString() : "";
        F.value[S] = ge.slice(0, 10), ee.value[S] = ge.slice(11, 16) || "00:00";
      }
    }
    I();
    async function ae(C, y = "GET", S) {
      const N = await fetch(C, {
        method: y,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: S ? JSON.stringify(S) : void 0
      });
      if (!N.ok)
        throw new Error(
          N.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : N.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return N.status === 204 ? null : N.json();
    }
    async function oe(C) {
      if (!v.value) {
        v.value = !0, b.value = "";
        try {
          await C();
        } catch (y) {
          b.value = y.message;
        } finally {
          v.value = !1;
        }
      }
    }
    async function te() {
      const [C, y, S] = await Promise.all([
        ae(l),
        ae("/api/v1/catalog/taxonomy"),
        t ? ae("/api/v1/content") : null
      ]);
      i.value = C, o.value = y.terms, s.value = S || C, await be();
    }
    async function be() {
      const C = await ae(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(V.value)
      ), y = r.value.filter(
        (S) => {
          var N;
          return u.value.target === S.id || ((N = u.value.products) == null ? void 0 : N.includes(S.id));
        }
      );
      r.value = [
        ...new Map([...y, ...C].map((S) => [S.id, S])).values()
      ];
    }
    function ye(C) {
      t ? h.value = C : f.value = C, k.value = "", b.value = "", I();
    }
    const Ce = re(
      () => i.value.filter(
        (C) => t ? C.location === h.value : C.kind === f.value
      )
    );
    function xe(C, y) {
      const S = [C.title || C.name];
      let N = C.parent;
      for (; N && S.length < 10; ) {
        const ge = y.find((Ne) => Ne.id === N);
        if (!ge) break;
        S.unshift(ge.title || ge.name), N = ge.parent;
      }
      return S.join(" / ");
    }
    const A = re(
      () => (t ? Ce.value : i.value.filter((C) => C.kind === "category")).filter(
        (C) => C.id !== u.value.id
      )
    ), j = re(
      () => Ce.value.filter((C) => C.title.includes(k.value)).map((C) => ({ ...C, label: xe(C, t ? Ce.value : i.value) })).sort((C, y) => C.label.localeCompare(y.label))
    );
    function E(C) {
      const y = C === "product" ? r.value : C === "brand" || C === "category" ? o.value.filter((N) => N.kind === C) : s.value.filter(
        (N) => N.kind === (C === "topic" ? "category" : C)
      ), S = y.map((N) => ({ value: N.id, label: xe(N, y) }));
      if (C === "product")
        for (const N of t ? [u.value.target] : u.value.products || [])
          N && !S.some((ge) => ge.value === N) && S.push({
            value: N,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + N.slice(0, 8)
          });
      return S;
    }
    function K(C = !1) {
      if (!C && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        b.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const y = { ...u.value };
      delete y.label, !(C && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && oe(async () => {
        if (!t) {
          y.tags = _.value.split(/[,،]/).map((S) => S.trim()).filter(Boolean);
          for (const S of Object.keys(W))
            y[S] = F.value[S] ? (/* @__PURE__ */ new Date(
              F.value[S] + "T" + (ee.value[S] || "00:00")
            )).toISOString() : null;
        }
        await ae(
          l + (y.id ? "/" + y.id : ""),
          C ? "DELETE" : y.id ? "PUT" : "POST",
          C ? { revision: y.revision } : y
        ), I(), await te(), b.value = C ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function D(C) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[C.kind] + "/" + encodeURIComponent(C.slug);
    }
    return (C, y) => (c(), d("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: y[25] || (y[25] = _e((S) => S.target.open && oe(te), ["self"]))
    }, [
      m("summary", null, p(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      m("nav", null, [
        (c(!0), d(R, null, le(t ? a : n, (S, N) => (c(), d("button", {
          "aria-pressed": N === (t ? h.value : f.value),
          onClick: (ge) => ye(String(N))
        }, p(S), 9, hv))), 256))
      ]),
      m("div", pv, [
        m("div", null, [
          fe(m("input", {
            type: "search",
            "onUpdate:modelValue": y[0] || (y[0] = (S) => k.value = S),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, gv), [
            [Ee, k.value]
          ]),
          m("div", bv, [
            m("button", {
              class: "link",
              onClick: y[1] || (y[1] = (S) => I())
            }, p(e.t("＋ مورد جدید", "New entry")), 1),
            m("button", {
              class: "link",
              onClick: y[2] || (y[2] = (S) => oe(te))
            }, p(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !j.value.length && !v.value ? (c(), d("p", yv, p(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          m("ul", null, [
            (c(!0), d(R, null, le(j.value, (S) => (c(), d("li", {
              key: S.id
            }, [
              m("button", {
                type: "button",
                class: "link",
                onClick: (N) => I(S),
                "aria-pressed": u.value.id === S.id
              }, [
                m("bdi", null, p(S.label), 1),
                m("small", null, p(S.published ? S.start && Date.parse(S.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : S.end && Date.parse(S.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, kv)
            ]))), 128))
          ])
        ]),
        (c(), d("form", {
          onSubmit: y[24] || (y[24] = _e((S) => K(), ["prevent"])),
          key: u.value.id || f.value + h.value
        }, [
          m("label", null, [
            Y(p(e.t("عنوان", "Title")), 1),
            fe(m("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": y[3] || (y[3] = (S) => u.value.title = S),
              dir: "auto"
            }, null, 512), [
              [Ee, u.value.title]
            ])
          ]),
          t ? (c(), d(R, { key: 0 }, [
            m("label", null, [
              Y(p(e.t("نوع مقصد", "Destination type")), 1),
              fe(m("select", {
                name: "destination",
                "onUpdate:modelValue": y[4] || (y[4] = (S) => u.value.kind = S),
                onChange: y[5] || (y[5] = (S) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (c(), d(R, null, le(n, (S, N) => m("option", { value: N }, p(S), 9, wv)), 64))
              ], 544), [
                [Le, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (c(), d("label", Cv, [
              Y(p(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              fe(m("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": y[6] || (y[6] = (S) => u.value.target = S),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Ee, u.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (c(), d(R, { key: 1 }, [
            m("label", null, [
              Y(p(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              fe(m("input", {
                name: "slug",
                "onUpdate:modelValue": y[7] || (y[7] = (S) => u.value.slug = S),
                dir: "auto"
              }, null, 512), [
                [Ee, u.value.slug]
              ])
            ]),
            f.value === "banner" ? (c(), d("label", Sv, [
              Y(p(e.t("پیوند بنر", "Banner URL")), 1),
              fe(m("input", {
                dir: "ltr",
                "onUpdate:modelValue": y[8] || (y[8] = (S) => u.value.link = S)
              }, null, 512), [
                [Ee, u.value.link]
              ])
            ])) : (c(), d(R, { key: 1 }, [
              m("label", null, [
                Y(p(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                fe(m("textarea", {
                  "onUpdate:modelValue": y[9] || (y[9] = (S) => u.value.summary = S),
                  rows: "2"
                }, null, 512), [
                  [Ee, u.value.summary]
                ])
              ]),
              m("label", null, [
                Y(p(e.t("متن", "Body")), 1),
                fe(m("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": y[10] || (y[10] = (S) => u.value.body = S),
                  rows: "6"
                }, null, 512), [
                  [Ee, u.value.body]
                ])
              ])
            ], 64)),
            f.value === "article" ? (c(), d(R, { key: 2 }, [
              m("label", null, [
                Y(p(e.t("نویسنده", "Author")), 1),
                fe(m("input", {
                  "onUpdate:modelValue": y[11] || (y[11] = (S) => u.value.author = S)
                }, null, 512), [
                  [Ee, u.value.author]
                ])
              ]),
              m("label", null, [
                Y(p(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                fe(m("input", {
                  "onUpdate:modelValue": y[12] || (y[12] = (S) => _.value = S)
                }, null, 512), [
                  [Ee, _.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || f.value === "category" || f.value === "article" ? (c(), d("label", $v, [
            Y(p(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            fe(m("select", {
              name: "parent",
              "onUpdate:modelValue": y[13] || (y[13] = (S) => u.value.parent = S)
            }, [
              m("option", xv, p(e.t("ریشه", "Root")), 1),
              (c(!0), d(R, null, le(A.value, (S) => (c(), d("option", {
                value: S.id
              }, p(xe(S, A.value)), 9, Tv))), 256))
            ], 512), [
              [Le, u.value.parent]
            ])
          ])) : P("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(f.value)) ? (c(), d(R, { key: 3 }, [
            m("div", Vv, [
              fe(m("input", {
                "onUpdate:modelValue": y[14] || (y[14] = (S) => V.value = S),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: y[15] || (y[15] = Yt(_e((S) => oe(be), ["prevent"]), ["enter"]))
              }, null, 40, Pv), [
                [Ee, V.value]
              ]),
              m("button", {
                type: "button",
                class: "link",
                onClick: y[16] || (y[16] = (S) => oe(be))
              }, p(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (c(), Ue(Es, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": y[17] || (y[17] = (S) => u.value.products = S),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: E("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (c(), d(R, { key: 4 }, [
            m("label", null, [
              Y(p(e.t("مقصد", "Destination")), 1),
              fe(m("select", {
                required: "",
                "onUpdate:modelValue": y[18] || (y[18] = (S) => u.value.target = S),
                name: "target"
              }, [
                y[26] || (y[26] = m("option", { value: "" }, "—", -1)),
                (c(!0), d(R, null, le(E(u.value.kind), (S) => (c(), d("option", {
                  value: S.value
                }, p(S.label), 9, Ov))), 256))
              ], 512), [
                [Le, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (c(), d("label", Iv, [
              fe(m("input", {
                type: "checkbox",
                "onUpdate:modelValue": y[19] || (y[19] = (S) => u.value.auto = S)
              }, null, 512), [
                [cl, u.value.auto]
              ]),
              Y(p(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && f.value === "collection" ? (c(), d(R, { key: 5 }, [
            (c(), d(R, null, le(["category", "brand"], (S) => m("label", null, [
              Y(p(S === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              fe(m("select", {
                "onUpdate:modelValue": (N) => u.value[S] = N
              }, [
                y[27] || (y[27] = m("option", { value: "" }, "—", -1)),
                (c(!0), d(R, null, le(E(S), (N) => (c(), d("option", {
                  value: N.value
                }, p(N.label), 9, Uv))), 256))
              ], 8, Av), [
                [Le, u.value[S]]
              ])
            ])), 64)),
            m("label", null, [
              Y(p(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              fe(m("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": y[20] || (y[20] = (S) => u.value.maxPrice = S)
              }, null, 512), [
                [
                  Ee,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (c(!0), d(R, null, le(t ? ["image", "icon"] : f.value === "banner" ? ["image", "mobile"] : ["image"], (S) => (c(), d("div", _v, [
            u.value[S] ? (c(), d("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[S] + "?thumb=1",
              alt: ""
            }, null, 8, Ev)) : P("", !0),
            se(dn, {
              t: e.t,
              label: S === "icon" ? e.t("انتخاب آیکون", "Pick icon") : S === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (N) => u.value[S] = N
            }, null, 8, ["t", "label", "onPick"]),
            u.value[S] ? (c(), d("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (N) => u.value[S] = ""
            }, p(e.t("برداشتن", "Remove")), 9, Mv)) : P("", !0)
          ]))), 256)),
          m("label", null, [
            Y(p(e.t("ترتیب", "Position")), 1),
            fe(m("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": y[21] || (y[21] = (S) => u.value.position = S),
              required: ""
            }, null, 512), [
              [
                Ee,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? P("", !0) : (c(), d("details", Rv, [
            m("summary", null, p(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (c(), d(R, null, le(W, (S, N) => m("div", jv, [
              se(aa, {
                modelValue: F.value[N],
                "onUpdate:modelValue": (ge) => F.value[N] = ge,
                label: S,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              fe(m("input", {
                type: "time",
                "onUpdate:modelValue": (ge) => ee.value[N] = ge,
                "aria-label": S
              }, null, 8, Nv), [
                [Ee, ee.value[N]]
              ])
            ])), 64))
          ])),
          m("label", Dv, [
            fe(m("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": y[22] || (y[22] = (S) => u.value.published = S)
            }, null, 512), [
              [cl, u.value.published]
            ]),
            Y(p(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          m("button", { disabled: v.value }, p(e.t("ذخیره تغییرها", "Save entry")), 9, Fv),
          !t && u.value.id && u.value.published && f.value !== "banner" ? (c(), d("a", {
            key: 7,
            href: D(u.value),
            target: "_blank",
            rel: "noopener"
          }, p(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Lv)) : P("", !0),
          u.value.id ? (c(), d("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: v.value,
            onClick: y[23] || (y[23] = (S) => K(!0))
          }, p(e.t("حذف مورد", "Delete entry")), 9, Bv)) : P("", !0),
          m("p", qv, p(v.value ? e.t("در حال دریافت…", "Loading…") : b.value), 1)
        ], 32))
      ])
    ], 40, mv));
  }
}), zv = (e) => () => Z(Ds, { t: e, module: "content" }), Kv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zv
}, Symbol.toStringTag, { value: "Module" })), Hv = et("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Wv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hv
}, Symbol.toStringTag, { value: "Module" })), Jv = et("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), Gv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jv
}, Symbol.toStringTag, { value: "Module" })), Xv = et("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Yv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xv
}, Symbol.toStringTag, { value: "Module" })), Zv = et("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Qv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zv
}, Symbol.toStringTag, { value: "Module" })), em = (e) => {
  const t = x(!1);
  return () => Z("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    Z("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? Z(Ns, { t: e }) : null
  ]);
}, tm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: em
}, Symbol.toStringTag, { value: "Module" })), lm = et("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lm
}, Symbol.toStringTag, { value: "Module" })), am = ["disabled"], im = { value: "" }, sm = ["value"], om = { key: 0 }, rm = ["disabled"], um = { value: "" }, cm = ["value"], dm = { key: 1 }, fm = ["disabled"], vm = ["disabled"], mm = { role: "status" }, hm = /* @__PURE__ */ Et({
  __name: "Locations",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = x(!1), l = x([]), n = x([]), a = x([]), i = x(""), s = x(""), o = x(""), r = x("");
    async function u(h, v) {
      const b = await fetch("/v1/api/" + h, {
        method: v ? "POST" : "GET",
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: v ? JSON.stringify(v) : void 0
      });
      if (!b.ok) throw Error();
      return b.json();
    }
    async function f(h = !1) {
      if (!t.value) {
        t.value = !0, r.value = "";
        try {
          if (h) {
            const v = o.value.trim();
            if (!v) throw Error();
            const b = { name: v, countryId: i.value };
            i.value ? s.value ? await u("City", { ...b, provinceId: s.value }) : s.value = (await u("Province", b)).id : i.value = (await u("Country", { name: v })).id, o.value = "";
          }
          l.value = await u("Country"), n.value = i.value ? await u("Province/ByCountry/" + i.value) : [], a.value = s.value ? await u("City/ByProvince/" + s.value) : [];
        } catch {
          r.value = e.t(
            "نام یا دسترسی را بررسی کنید.",
            "Check the name or permissions."
          );
        } finally {
          t.value = !1;
        }
      }
    }
    return (h, v) => (c(), d("details", {
      id: "locations",
      class: "tax",
      onToggle: v[6] || (v[6] = (b) => b.target.open && f())
    }, [
      m("summary", null, p(e.t("کشور، استان و شهر", "Address locations")), 1),
      m("form", {
        onSubmit: v[5] || (v[5] = _e((b) => f(!0), ["prevent"]))
      }, [
        m("label", null, [
          Y(p(e.t("کشور", "Country")), 1),
          fe(m("select", {
            disabled: t.value,
            "onUpdate:modelValue": v[0] || (v[0] = (b) => i.value = b),
            onChange: v[1] || (v[1] = (b) => {
              s.value = "", f();
            })
          }, [
            m("option", im, p(e.t("کشور جدید", "New country")), 1),
            (c(!0), d(R, null, le(l.value, (b) => (c(), d("option", {
              key: b.id,
              value: b.id
            }, p(b.name), 9, sm))), 128))
          ], 40, am), [
            [Le, i.value]
          ])
        ]),
        i.value ? (c(), d("label", om, [
          Y(p(e.t("استان", "Province")), 1),
          fe(m("select", {
            disabled: t.value,
            "onUpdate:modelValue": v[2] || (v[2] = (b) => s.value = b),
            onChange: v[3] || (v[3] = (b) => f())
          }, [
            m("option", um, p(e.t("استان جدید", "New province")), 1),
            (c(!0), d(R, null, le(n.value, (b) => (c(), d("option", {
              key: b.id,
              value: b.id
            }, p(b.name), 9, cm))), 128))
          ], 40, rm), [
            [Le, s.value]
          ])
        ])) : P("", !0),
        a.value.length ? (c(), d("p", dm, p(a.value.map((b) => b.name).join("، ")), 1)) : P("", !0),
        m("label", null, [
          Y(p(s.value ? e.t("نام شهر", "City name") : i.value ? e.t("نام استان", "Province name") : e.t("نام کشور", "Country name")), 1),
          fe(m("input", {
            required: "",
            maxlength: "100",
            "onUpdate:modelValue": v[4] || (v[4] = (b) => o.value = b),
            disabled: t.value
          }, null, 8, fm), [
            [Ee, o.value]
          ])
        ]),
        m("button", { disabled: t.value }, p(e.t("ثبت موقعیت", "Save location")), 9, vm),
        m("p", mm, p(r.value), 1)
      ], 32)
    ], 32));
  }
}), pm = (e) => () => Z(hm, { t: e }), gm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pm
}, Symbol.toStringTag, { value: "Module" })), bm = et("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), ym = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bm
}, Symbol.toStringTag, { value: "Module" })), km = (e) => () => Z(Ds, { t: e, module: "navigation" }), wm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: km
}, Symbol.toStringTag, { value: "Module" })), Cm = et("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Sm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cm
}, Symbol.toStringTag, { value: "Module" })), $m = et("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), xm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $m
}, Symbol.toStringTag, { value: "Module" })), Tm = et("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Vm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tm
}, Symbol.toStringTag, { value: "Module" }));
function Pm(e) {
  const t = x(), l = x([]), n = x([]), a = x(""), i = x(), s = x(""), o = x(!1);
  async function r() {
    const h = await fetch("/api/v1/catalog/variants");
    if (!h.ok) throw Error();
    const v = await h.json();
    l.value = v.rows, n.value = v.units;
  }
  r().catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(h) {
    h.preventDefault();
    const v = i.value;
    if (!v || o.value) return;
    const b = new FormData(h.target), k = (_) => b.get(_) === "" ? null : Number(b.get(_)), V = {
      Media: t.value,
      Revision: v.revision,
      Code: b.get("code"),
      Barcode: b.get("barcode") || null,
      IsActive: b.has("active"),
      IsSellable: b.has("sellable"),
      Price: k("price"),
      Stock: k("stock"),
      TaxRate: k("tax"),
      DutyRate: k("duty"),
      PrimaryUnitId: b.get("primary") || null,
      SecondaryUnitId: b.get("secondary") || null,
      UnitsRatio: k("ratio"),
      ConsumerFee: v.item.consumerFee,
      Weight: v.item.weight,
      Volume: v.item.volume
    };
    o.value = !0;
    try {
      const _ = await fetch("/api/v1/catalog/variants/" + v.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(V) });
      if (_.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!_.ok) throw Error();
      await r(), i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function f(h) {
    var _;
    const v = h.item, b = (F, ee, W, I = "number", ae = {}) => Z("label", [F, Z("input", { type: I, name: ee, value: W, dir: "ltr", min: 0, step: "any", ...ae })]), k = (F, ee, W) => Z("label", [F, Z("select", { name: ee, value: (W == null ? void 0 : W.id) || "" }, [Z("option", { value: "" }, "—"), ...n.value.map((I) => Z("option", { value: I.id }, I.title))])]), V = (F, ee, W) => Z("label", { class: "check" }, [Z("input", { type: "checkbox", name: F, checked: W }), ee]);
    return Z("form", { key: v.id, onSubmit: u }, [
      Z("h2", v.title),
      document.body.dataset.media === "false" ? null : Z("div", { class: "gallery" }, (t.value ?? ((_ = h.images) == null ? void 0 : _.map((F) => F.url)) ?? []).map((F, ee, W) => Z("div", { key: F }, [
        Z("img", { src: F, alt: v.title, width: 72, height: 72 }),
        Z("button", { type: "button", class: "link", disabled: ee === 0, onClick: () => t.value = [F, ...W.filter((I) => I !== F)] }, e("تصویر اصلی", "Cover")),
        Z("button", { type: "button", class: "link", onClick: () => t.value = W.filter((I) => I !== F) }, e("برداشتن", "Remove"))
      ]))),
      Z(dn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (F) => {
        var W;
        const ee = t.value ?? ((W = h.images) == null ? void 0 : W.map((I) => I.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...ee, "/media/library/" + F]));
      } }),
      Z("div", { class: "pair" }, [b(e("کد کالا", "SKU"), "code", v.code, "text", { required: !0 }), b(e("بارکد", "Barcode"), "barcode", v.barcode, "text")]),
      Z("div", { class: "pair" }, [b(e("قیمت به ریال", "Price in IRR"), "price", h.price, "number", { required: !0, min: 1, step: 1 }), b(e("موجودی", "Stock"), "stock", v.totalInventory, "number", { required: !0, step: 1 })]),
      Z("div", { class: "pair" }, [k(e("واحد اصلی", "Primary unit"), "primary", v.primaryUnit), k(e("واحد دوم", "Secondary unit"), "secondary", v.secondaryUnit)]),
      b(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", v.unitsRatio),
      Z("div", { class: "pair" }, [b(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", v.taxRate), b(e("نرخ عوارض", "Duty rate"), "duty", v.dutyRate)]),
      Z("div", { class: "pair" }, [V("active", e("فعال", "Active"), v.isActive), V("sellable", e("قابل فروش", "Sellable"), v.isSellable)]),
      Z("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      Z("button", { type: "button", class: "link", onClick: () => {
        i.value = void 0, s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const h = l.value.filter((v) => (v.item.title + " " + v.item.code).toLowerCase().includes(a.value.toLowerCase()));
    return Z("aside", { id: "products" }, [
      Z("h2", e("مدیریت کالاها", "Manage products")),
      s.value ? Z("p", { role: "status" }, s.value) : null,
      i.value ? f(i.value) : Z("div", [
        Z("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: a.value, onInput: (v) => a.value = v.target.value }),
        Z("p", e("تعداد اقلام", "Items") + " · " + h.length),
        ...h.slice(0, 100).map((v) => Z("button", { key: v.item.id, class: "variant", onClick: () => {
          t.value = void 0, i.value = v, s.value = "";
        } }, [
          Z("strong", v.item.title),
          Z("bdi", v.item.code),
          Z("span", v.item.isActive && v.item.isSellable ? e("موجودی ", "Stock ") + v.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        h.length > 100 ? Z("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const Om = "after", Im = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pm,
  placement: Om
}, Symbol.toStringTag, { value: "Module" })), Am = { id: "ratings" }, Um = ["disabled"], _m = { role: "status" }, Em = ["disabled", "onClick"], Mm = ["disabled", "onClick"], Rm = /* @__PURE__ */ Et({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = x([]), l = x(!1), n = x("");
    async function a(i = "", s = !1) {
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          const o = "/checkout/api/ratings/pending";
          if (i && !(await fetch(o + "/" + i, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: s })
          })).ok)
            throw Error();
          const r = await fetch(o);
          if (!r.ok) throw Error();
          const u = await r.json();
          t.value = u, t.value.length || (n.value = e.t("امتیازی در صف نیست.", "Queue empty."));
        } catch {
          n.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          l.value = !1;
        }
      }
    }
    return (i, s) => (c(), d("section", Am, [
      m("h2", null, p(e.t("بررسی امتیازها", "Rating moderation")), 1),
      m("button", {
        disabled: l.value,
        onClick: s[0] || (s[0] = (o) => a())
      }, p(e.t("دریافت امتیازها", "Load pending ratings")), 9, Um),
      m("p", _m, p(n.value), 1),
      (c(!0), d(R, null, le(t.value, (o, r) => (c(), d("div", {
        key: o.id
      }, [
        m("b", null, [
          Y(p(o.kind === "seller" ? e.t("فروشگاه", "Store") : o.kind === "product" ? e.t("کالا", "Product") : o.kind) + " · ", 1),
          m("bdi", null, p(o.key), 1),
          Y(" · " + p("★".repeat(o.stars)), 1)
        ]),
        m("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !0)
        }, p(e.t("انتشار", "Publish")), 9, Em),
        m("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !1)
        }, p(e.t("رد", "Decline")), 9, Mm)
      ]))), 128))
    ]));
  }
}), jm = (e) => () => Z(Rm, { t: e }), Nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jm
}, Symbol.toStringTag, { value: "Module" })), Dm = et("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Fm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dm
}, Symbol.toStringTag, { value: "Module" })), Lm = { id: "reviews" }, Bm = ["disabled"], qm = { role: "status" }, zm = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, Km = ["disabled", "onClick"], Hm = ["disabled", "onClick"], Wm = /* @__PURE__ */ Et({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = x([]), l = x([]), n = x(!1), a = x("");
    async function i(s = "", o = !1) {
      if (!n.value) {
        n.value = !0, a.value = "";
        try {
          const r = "/checkout/api/moderation";
          if (s && !(await fetch(r + "/" + s, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: o })
          })).ok)
            throw Error();
          const u = await fetch(r);
          if (!u.ok) throw Error();
          const f = await u.json();
          t.value = f.reviews, l.value = f.items, t.value.length || (a.value = e.t("صف بررسی خالی است.", "Queue empty."));
        } catch {
          a.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (s, o) => (c(), d("section", Lm, [
      m("h2", null, p(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      m("button", {
        disabled: n.value,
        onClick: o[0] || (o[0] = (r) => i())
      }, p(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, Bm),
      m("p", qm, p(a.value), 1),
      (c(!0), d(R, null, le(t.value, (r, u) => {
        var f, h;
        return c(), d("div", {
          key: r.id
        }, [
          m("b", null, p((f = l.value[u]) == null ? void 0 : f.name) + " · " + p((h = l.value[u]) == null ? void 0 : h.code), 1),
          m("p", zm, p(r.text), 1),
          m("button", {
            disabled: n.value,
            onClick: (v) => i(r.id, !0)
          }, p(e.t("انتشار", "Publish")), 9, Km),
          m("button", {
            disabled: n.value,
            onClick: (v) => i(r.id, !1)
          }, p(e.t("رد", "Decline")), 9, Hm)
        ]);
      }), 128))
    ]));
  }
}), Jm = (e) => () => Z(Wm, { t: e }), Gm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jm
}, Symbol.toStringTag, { value: "Module" })), Xm = et("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Ym = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xm
}, Symbol.toStringTag, { value: "Module" })), Zm = ["disabled", "aria-pressed", "onClick"], Qm = {
  key: 0,
  role: "alert"
}, eh = {
  key: 1,
  role: "status"
}, th = ["inert"], lh = ["aria-pressed", "onClick"], nh = { key: 0 }, ah = { value: "" }, ih = ["disabled", "value"], sh = {
  key: 1,
  class: "pair"
}, oh = {
  key: 0,
  class: "tax-asset"
}, rh = {
  key: 1,
  class: "tax-asset"
}, uh = ["value"], ch = { key: 0 }, dh = { key: 1 }, fh = ["aria-pressed", "onClick"], vh = { key: 0 }, mh = ["value"], hh = { key: 0 }, ph = { key: 1 }, gh = ["value"], bh = ["onUpdate:modelValue"], yh = ["value"], kh = ["onUpdate:modelValue", "inputmode"], wh = /* @__PURE__ */ Et({
  __name: "Taxonomy",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = [
      ["category", e.t("دسته‌بندی", "Categories")],
      ["brand", e.t("برند", "Brands")],
      ["attribute", e.t("ویژگی", "Attributes")],
      ["group", e.t("اتصال به محصول", "Assign products")]
    ], l = [
      ["text", e.t("متن", "Text")],
      ["number", e.t("عدد", "Number")],
      ["choice", e.t("گزینه‌ای", "Choice")],
      ["boolean", e.t("بله یا خیر", "Boolean")]
    ], n = x("category"), a = x([]), i = x([]), s = x(), o = x(""), r = x(!1), u = x(""), f = x(""), h = x(!1), v = x([]), b = x(), k = x(), V = x(""), _ = x(""), F = re(() => {
      const K = [];
      function D(C, y) {
        for (const S of C) {
          const N = y + S.name;
          K.push({ id: S.id, name: N }), D(S.children || [], N + " / ");
        }
      }
      return D(i.value, ""), K;
    }), ee = re(() => a.value.filter((K) => K.kind === "brand")), W = re(() => a.value.filter((K) => K.kind === "attribute")), I = re(
      () => n.value === "category" ? F.value : n.value === "brand" ? ee.value : W.value
    );
    async function ae(K, D = "GET", C) {
      const y = await fetch("/api/v1/catalog/" + K, {
        method: D,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(C),
        cache: "no-store"
      });
      if (!y.ok) throw y.status;
      if (y.status !== 204) return y.json();
    }
    async function oe(K) {
      if (!r.value) {
        r.value = !0, u.value = "", f.value = "";
        try {
          await K();
        } catch (D) {
          f.value = D === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : D === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : D === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          r.value = !1;
        }
      }
    }
    async function te() {
      const K = await ae("taxonomy");
      a.value = K.terms, i.value = K.tree, h.value = !0;
    }
    function be(K = "") {
      var C;
      const D = a.value.find((y) => y.id === K);
      s.value = D ? { ...D, parent: D.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((C = D == null ? void 0 : D.options) == null ? void 0 : C.join(`
`)) || "";
    }
    function ye(K) {
      oe(async () => {
        n.value = K, s.value = void 0, b.value = void 0, k.value = void 0, await te(), K === "group" && await A("");
      });
    }
    function Ce() {
      oe(async () => {
        const K = { ...s.value };
        K.kind === "attribute" && (K.options = K.type === "choice" ? o.value.split(/\r?\n/).map((D) => D.trim()).filter(Boolean) : []), await ae(K.id ? "terms/" + K.id : "terms", K.id ? "PUT" : "POST", K), s.value = void 0, await te(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function xe() {
      const K = s.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + K.name) && oe(async () => {
        await ae("terms/" + K.id, "DELETE", { revision: K.revision }), s.value = void 0, await te(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function A(K) {
      const D = await ae(
        "groups?" + (K ? "after=" + K + "&" : "") + "q=" + encodeURIComponent(V.value)
      );
      v.value = D, _.value = K, b.value = void 0, k.value = void 0;
    }
    function j(K) {
      oe(async () => {
        const D = await ae("groups/" + K.id);
        b.value = K, k.value = D;
      });
    }
    function E() {
      oe(async () => {
        const K = k.value, D = Object.fromEntries(
          Object.entries(K.values).filter(([, C]) => C == null ? void 0 : C.trim())
        );
        await ae("groups/" + b.value.id, "PUT", {
          ...K,
          values: D,
          primary: K.categories.length === 1 ? K.categories[0] : K.categories.length ? K.primary : ""
        }), K.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (K, D) => (c(), d("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: D[18] || (D[18] = (C) => {
        C.target.open && !h.value && ye("category");
      })
    }, [
      m("summary", null, p(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      m("nav", null, [
        (c(), d(R, null, le(t, ([C, y]) => m("button", {
          key: C,
          type: "button",
          disabled: r.value,
          "aria-pressed": n.value === C,
          onClick: (S) => ye(C)
        }, p(y), 9, Zm)), 64))
      ]),
      f.value ? (c(), d("p", Qm, p(f.value), 1)) : P("", !0),
      u.value ? (c(), d("p", eh, p(u.value), 1)) : P("", !0),
      h.value ? (c(), d("div", {
        key: 2,
        class: "tax-grid",
        inert: r.value
      }, [
        n.value !== "group" ? (c(), d(R, { key: 0 }, [
          m("div", null, [
            m("button", {
              type: "button",
              onClick: D[0] || (D[0] = (C) => be())
            }, p(e.t("افزودن", "Add")), 1),
            m("ul", null, [
              (c(!0), d(R, null, le(I.value, (C) => {
                var y;
                return c(), d("li", {
                  key: C.id
                }, [
                  m("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": C.id === ((y = s.value) == null ? void 0 : y.id),
                    onClick: (S) => be(C.id)
                  }, p(C.name), 9, lh)
                ]);
              }), 128))
            ])
          ]),
          s.value ? (c(), d("form", {
            key: s.value.id,
            onSubmit: _e(Ce, ["prevent"])
          }, [
            se(at, {
              modelValue: s.value.name,
              "onUpdate:modelValue": D[1] || (D[1] = (C) => s.value.name = C),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            se(at, {
              modelValue: s.value.slug,
              "onUpdate:modelValue": D[2] || (D[2] = (C) => s.value.slug = C),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            se(at, {
              modelValue: s.value.position,
              "onUpdate:modelValue": D[3] || (D[3] = (C) => s.value.position = C),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            n.value === "category" ? (c(), d("label", nh, [
              Y(p(e.t("والد", "Parent")), 1),
              fe(m("select", {
                "onUpdate:modelValue": D[4] || (D[4] = (C) => s.value.parent = C)
              }, [
                m("option", ah, p(e.t("ریشه", "Root")), 1),
                (c(!0), d(R, null, le(F.value, (C) => (c(), d("option", {
                  key: C.id,
                  disabled: C.id === s.value.id,
                  value: C.id
                }, p(C.name), 9, ih))), 128))
              ], 512), [
                [Le, s.value.parent]
              ])
            ])) : P("", !0),
            n.value !== "attribute" ? (c(), d("div", sh, [
              se(at, {
                modelValue: s.value.image,
                "onUpdate:modelValue": D[5] || (D[5] = (C) => s.value.image = C),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              se(at, {
                modelValue: s.value.icon,
                "onUpdate:modelValue": D[6] || (D[6] = (C) => s.value.icon = C),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              se(dn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: D[7] || (D[7] = (C) => {
                  s.value && (s.value.image = C);
                })
              }, null, 8, ["t", "label"]),
              se(dn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: D[8] || (D[8] = (C) => {
                  s.value && (s.value.icon = C);
                })
              }, null, 8, ["t", "label"]),
              s.value.image ? (c(), d("small", oh, "media/taxonomy/" + p(s.value.image) + ".webp", 1)) : P("", !0),
              s.value.icon ? (c(), d("small", rh, "media/icons/" + p(s.value.icon) + ".webp", 1)) : P("", !0)
            ])) : (c(), d(R, { key: 2 }, [
              m("label", null, [
                Y(p(e.t("نوع مقدار", "Value type")), 1),
                fe(m("select", {
                  "onUpdate:modelValue": D[9] || (D[9] = (C) => s.value.type = C)
                }, [
                  (c(), d(R, null, le(l, ([C, y]) => m("option", {
                    key: C,
                    value: C
                  }, p(y), 9, uh)), 64))
                ], 512), [
                  [Le, s.value.type]
                ])
              ]),
              s.value.type === "choice" ? (c(), d("label", ch, [
                Y(p(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                fe(m("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": D[10] || (D[10] = (C) => o.value = C)
                }, null, 512), [
                  [Ee, o.value]
                ])
              ])) : P("", !0)
            ], 64)),
            m("button", null, p(e.t("ذخیره", "Save")), 1),
            s.value.id ? (c(), d("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: xe
            }, p(e.t("حذف", "Delete")), 1)) : P("", !0)
          ], 32)) : (c(), d("p", dh, p(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (c(), d(R, { key: 1 }, [
          m("div", null, [
            m("form", {
              class: "tax-search",
              onSubmit: D[12] || (D[12] = _e((C) => oe(() => A("")), ["prevent"]))
            }, [
              se(at, {
                modelValue: V.value,
                "onUpdate:modelValue": D[11] || (D[11] = (C) => V.value = C),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              m("button", null, p(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            m("ul", null, [
              (c(!0), d(R, null, le(v.value, (C) => {
                var y;
                return c(), d("li", {
                  key: C.id
                }, [
                  m("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": C.id === ((y = b.value) == null ? void 0 : y.id),
                    onClick: (S) => j(C)
                  }, p(C.name) + " · " + p(C.id), 9, fh)
                ]);
              }), 128))
            ]),
            v.value.length ? P("", !0) : (c(), d("p", vh, p(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            _.value ? (c(), d("button", {
              key: 1,
              class: "link",
              onClick: D[13] || (D[13] = (C) => oe(() => A("")))
            }, p(e.t("از ابتدا", "First page")), 1)) : P("", !0),
            v.value.length === 50 ? (c(), d("button", {
              key: 2,
              onClick: D[14] || (D[14] = (C) => oe(() => A(v.value.at(-1).id)))
            }, p(e.t("ادامه", "More")), 1)) : P("", !0)
          ]),
          k.value && b.value ? (c(), d("form", {
            key: 0,
            onSubmit: _e(E, ["prevent"])
          }, [
            m("h2", null, p(b.value.name), 1),
            m("label", null, [
              Y(p(e.t("برند", "Brand")), 1),
              fe(m("select", {
                "onUpdate:modelValue": D[15] || (D[15] = (C) => k.value.brand = C)
              }, [
                D[19] || (D[19] = m("option", { value: "" }, "—", -1)),
                (c(!0), d(R, null, le(ee.value, (C) => (c(), d("option", {
                  key: C.id,
                  value: C.id
                }, p(C.name), 9, mh))), 128))
              ], 512), [
                [Le, k.value.brand]
              ])
            ]),
            F.value.length ? (c(), d("fieldset", hh, [
              m("legend", null, p(e.t("دسته‌ها", "Categories")), 1),
              (c(!0), d(R, null, le(F.value, (C) => (c(), Ue(Zl, {
                key: C.id,
                value: C.id,
                modelValue: k.value.categories,
                "onUpdate:modelValue": D[16] || (D[16] = (y) => k.value.categories = y)
              }, {
                default: De(() => [
                  Y(p(C.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : P("", !0),
            k.value.categories.length > 1 ? (c(), d("label", ph, [
              Y(p(e.t("دستهٔ اصلی", "Primary category")), 1),
              fe(m("select", {
                required: "",
                "onUpdate:modelValue": D[17] || (D[17] = (C) => k.value.primary = C)
              }, [
                (c(!0), d(R, null, le(F.value.filter(
                  (C) => k.value.categories.includes(C.id)
                ), (C) => (c(), d("option", {
                  key: C.id,
                  value: C.id
                }, p(C.name), 9, gh))), 128))
              ], 512), [
                [Le, k.value.primary]
              ])
            ])) : P("", !0),
            (c(!0), d(R, null, le(W.value, (C) => (c(), d("label", {
              key: C.id
            }, [
              Y(p(C.name) + " ", 1),
              C.type === "choice" || C.type === "boolean" ? fe((c(), d("select", {
                key: 0,
                "onUpdate:modelValue": (y) => k.value.values[C.id] = y
              }, [
                D[20] || (D[20] = m("option", { value: "" }, "—", -1)),
                (c(!0), d(R, null, le(C.type === "choice" ? C.options : ["true", "false"], (y) => (c(), d("option", {
                  key: y,
                  value: y
                }, p(C.type === "boolean" ? y === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : y), 9, yh))), 128))
              ], 8, bh)), [
                [Le, k.value.values[C.id]]
              ]) : fe((c(), d("input", {
                key: 1,
                "onUpdate:modelValue": (y) => k.value.values[C.id] = y,
                inputmode: C.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, kh)), [
                [Ee, k.value.values[C.id]]
              ])
            ]))), 128)),
            m("button", null, p(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : P("", !0)
        ], 64))
      ], 8, th)) : P("", !0)
    ], 32));
  }
}), Ch = (e) => () => Z(wh, { t: e }), Sh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ch
}, Symbol.toStringTag, { value: "Module" })), $h = et("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), xh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $h
}, Symbol.toStringTag, { value: "Module" })), Th = { class: "home-editor" }, Vh = ["disabled"], Ph = ["onUpdate:modelValue"], Oh = ["onUpdate:modelValue"], Ih = { key: 0 }, Ah = ["onUpdate:modelValue", "required"], Uh = { value: "" }, _h = ["value"], Eh = ["value"], Mh = ["disabled", "onClick"], Rh = ["disabled", "onClick"], jh = ["onClick"], Nh = ["disabled", "onClick"], Dh = ["onClick"], Fh = ["value"], Lh = ["disabled"], Bh = { role: "status" }, qh = ["disabled"], bi = "/api/v1/themes/home", zh = /* @__PURE__ */ Et({
  __name: "HomeSections",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = {
      banner: e.t("بنر", "Banner"),
      category: e.t("دسته‌ها", "Categories"),
      products: e.t("کالاها", "Products"),
      brand: e.t("برندها", "Brands"),
      showcase: e.t("کالاهای یک مجموعه", "Collection products"),
      collection: e.t("مجموعه‌ها", "Collections"),
      article: e.t("مجله", "Journal")
    }, l = x(), n = x([]), a = x("banner"), i = x(""), s = x(!1);
    async function o() {
      s.value = !0;
      try {
        const [f, h] = await Promise.all([
          fetch(bi),
          fetch("/api/v1/content")
        ]);
        if (!f.ok || !h.ok) throw Error();
        l.value = await f.json(), n.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function r() {
      s.value = !0;
      try {
        const f = await fetch(bi, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (f.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!f.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function u(f, h) {
      const v = l.value.sections;
      v.splice(f + h, 0, v.splice(f, 1)[0]);
    }
    return Bt(o), (f, h) => (c(), d("details", Th, [
      m("summary", null, p(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      m("p", null, p(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (c(), d("form", {
        key: 0,
        onSubmit: _e(r, ["prevent"])
      }, [
        m("fieldset", { disabled: s.value }, [
          (c(!0), d(R, null, le(l.value.sections, (v, b) => (c(), d("div", {
            key: b,
            class: "section-row"
          }, [
            m("strong", null, p(b + 1) + " · " + p(t[v.kind]), 1),
            m("label", null, [
              Y(p(e.t("عنوان دلخواه", "Heading")), 1),
              fe(m("input", {
                "onUpdate:modelValue": (k) => v.heading = k,
                maxlength: "90"
              }, null, 8, Ph), [
                [Ee, v.heading]
              ])
            ]),
            m("label", null, [
              Y(p(v.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              fe(m("input", {
                type: "number",
                "onUpdate:modelValue": (k) => v.limit = k,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Oh), [
                [
                  Ee,
                  v.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(v.kind) ? (c(), d("label", Ih, [
              Y(p(e.t("منبع", "Source")) + " ", 1),
              fe(m("select", {
                "onUpdate:modelValue": (k) => v.target = k,
                required: v.kind === "showcase"
              }, [
                m("option", Uh, p(v.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (c(!0), d(R, null, le(n.value.filter(
                  (k) => k.kind === (v.kind === "showcase" ? "collection" : v.kind)
                ), (k) => (c(), d("option", {
                  key: k.id,
                  value: k.id
                }, p(k.title), 9, _h))), 128)),
                v.target && !n.value.some((k) => k.id === v.target) ? (c(), d("option", {
                  key: 0,
                  value: v.target,
                  disabled: ""
                }, p(e.t("حذف شده", "Deleted")), 9, Eh)) : P("", !0)
              ], 8, Ah), [
                [Le, v.target]
              ])
            ])) : P("", !0),
            m("nav", null, [
              m("button", {
                class: "link",
                type: "button",
                disabled: !b,
                onClick: (k) => u(b, -1)
              }, p(e.t("بالاتر", "Up")), 9, Mh),
              m("button", {
                class: "link",
                type: "button",
                disabled: b === l.value.sections.length - 1,
                onClick: (k) => u(b, 1)
              }, p(e.t("پایین‌تر", "Down")), 9, Rh),
              v.kind !== "products" ? (c(), d(R, { key: 0 }, [
                m("button", {
                  class: "link",
                  type: "button",
                  onClick: (k) => v.hidden = !v.hidden
                }, p(v.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, jh),
                m("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (k) => l.value.sections.splice(b + 1, 0, { ...v })
                }, p(e.t("تکثیر", "Duplicate")), 9, Nh),
                m("button", {
                  class: "link",
                  type: "button",
                  onClick: (k) => l.value.sections.splice(b, 1)
                }, p(e.t("حذف", "Delete")), 9, Dh)
              ], 64)) : P("", !0)
            ])
          ]))), 128)),
          m("label", null, [
            Y(p(e.t("بخش جدید", "New section")), 1),
            fe(m("select", {
              "onUpdate:modelValue": h[0] || (h[0] = (v) => a.value = v)
            }, [
              (c(!0), d(R, null, le(Object.keys(t).filter((v) => v !== "products"), (v) => (c(), d("option", {
                key: v,
                value: v
              }, p(t[v]), 9, Fh))), 128))
            ], 512), [
              [Le, a.value]
            ])
          ]),
          m("nav", null, [
            m("button", {
              type: "button",
              class: "link",
              disabled: l.value.sections.length >= 16,
              onClick: h[1] || (h[1] = (v) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, p(e.t("افزودن بخش", "Add section")), 9, Lh),
            m("button", null, p(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Vh)
      ], 32)) : P("", !0),
      m("p", Bh, p(i.value), 1),
      m("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, p(e.t("بازخوانی", "Reload")), 9, qh)
    ]));
  }
}), Kh = { class: "theme-panel" }, Hh = ["disabled"], Wh = { role: "status" }, Jh = { key: 0 }, Gh = ["href"], Xh = ["disabled"], Yh = ["disabled", "onClick"], yi = "/api/v1/themes", Zh = /* @__PURE__ */ Et({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = x(), l = x(!1), n = x(""), a = x(), i = re(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(yi);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, f) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const v = await fetch(yi + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": f ? "application/zip" : "application/json"
              },
              body: f ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (v.status === 409)
              n.value = f ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (v.status === 400 || v.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (v.ok) n.value = f ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), f && a.value && (a.value.value = "");
            else
              throw Error();
          }
          await s();
        } catch {
          n.value = e.t(
            "دریافت وضعیت یا انجام عملیات ممکن نشد.",
            "Could not load or update themes."
          );
        } finally {
          l.value = !1;
        }
      }
    }
    function r() {
      var f, h;
      const u = (h = (f = a.value) == null ? void 0 : f.files) == null ? void 0 : h[0];
      u && o("", u);
    }
    return Bt(() => o()), (u, f) => (c(), d("div", Kh, [
      se(zh, { t: e.t }, null, 8, ["t"]),
      m("form", {
        onSubmit: _e(r, ["prevent"])
      }, [
        m("label", null, [
          Y(p(e.t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB"
          )), 1),
          m("input", {
            ref_key: "upload",
            ref: a,
            type: "file",
            accept: ".zip",
            required: ""
          }, null, 512)
        ]),
        m("button", { disabled: l.value }, p(e.t("نصب قالب", "Install theme")), 9, Hh)
      ], 32),
      m("p", Wh, p(n.value), 1),
      t.value ? (c(!0), d(R, { key: 0 }, le(i.value, (h) => (c(), d("div", {
        class: "theme-version",
        key: h.id
      }, [
        m("strong", null, [
          m("bdi", null, p(h.name), 1),
          f[2] || (f[2] = Y()),
          m("bdi", null, p(h.version), 1)
        ]),
        t.value.active === h.id ? (c(), d("small", Jh, p(e.t("فعال", "Active")), 1)) : P("", !0),
        m("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, p(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Gh),
        t.value.previous === h.id ? (c(), d("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: f[0] || (f[0] = (v) => o("/rollback"))
        }, p(e.t("بازگشت به این نسخه", "Restore this version")), 9, Xh)) : t.value.active !== h.id ? (c(), d("button", {
          key: 2,
          disabled: l.value,
          onClick: (v) => o("/" + h.id + "/activate")
        }, p(e.t("فعال‌سازی", "Activate")), 9, Yh)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (c(), d("button", {
        key: 1,
        onClick: f[1] || (f[1] = (h) => o())
      }, p(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Qh = (e) => {
  const t = x(!1);
  return () => Z("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    Z("summary", e("قالب فروشگاه", "Themes")),
    t.value ? Z(Zh, { t: e }) : null
  ]);
}, ep = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qh
}, Symbol.toStringTag, { value: "Module" })), tp = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Ff, "./pages/connections.ts": Bf, "./pages/content.ts": Kv, "./pages/coupons.ts": Wv, "./pages/customers.ts": Gv, "./pages/inventory.ts": Yv, "./pages/invoices.ts": Qv, "./pages/library.ts": tm, "./pages/licenses.ts": nm, "./pages/locations.ts": gm, "./pages/messages.ts": ym, "./pages/navigation.ts": wm, "./pages/orders.ts": Sm, "./pages/payments.ts": xm, "./pages/popular.ts": Vm, "./pages/products.ts": Im, "./pages/ratings.ts": Nm, "./pages/referrals.ts": Fm, "./pages/reviews.ts": Gm, "./pages/support.ts": Ym, "./pages/taxonomy.ts": Sh, "./pages/team.ts": xh, "./pages/themes.ts": ep });
function lp(e, t) {
  var s, o;
  const l = ((o = (s = document.getElementById("app")) == null ? void 0 : s.dataset.grants) == null ? void 0 : o.split(" ")) || [], n = {
    taxonomy: ["catalog", "طبقه‌بندی", "Taxonomy", "/api/v1/catalog/taxonomy"],
    products: ["catalog", "محصولات", "Products", "/api/v1/catalog/variants"],
    locations: ["customer", "مناطق", "Locations", "/v1/api/Country/Paged"],
    library: ["media", "کتابخانه", "Library", "/api/v1/media"],
    content: ["content", "محتوا", "Content", "/api/v1/content"],
    navigation: ["navigation", "منوها", "Navigation", "/api/v1/navigation"],
    reviews: ["reviews", "دیدگاه‌ها", "Reviews", "/checkout/api/moderation"],
    ratings: ["ratings", "امتیازها", "Ratings", "/checkout/api/ratings/pending"]
  }, a = [], i = [];
  for (const r of e) {
    const u = tp["./pages/" + r + ".ts"];
    if (!u) continue;
    const f = u.placement === "after" ? i : a, h = n[r];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? f.push(et(h[0], r, h[1], h[2], h[3])(t)) : f.push(u.default(t));
  }
  return { before: a, after: i };
}
const { mode: Fs, unit: np, name: ap } = document.body.dataset, Wt = Fs === "setup", yt = Fs === "admin", oa = x(document.documentElement.lang), $e = (e, t) => oa.value === "fa" ? e : t, Vl = x(""), fn = x(!1), Ls = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), el = x([Ls()]), vn = x(np || "IRT");
function $t(e, t, l = "text", n = {}) {
  return Z("label", [e, Z("input", { name: t, type: l, required: !0, ...n })]);
}
async function mn(e, t) {
  fn.value = !0, Vl.value = "";
  try {
    const l = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (l.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (yt && l.status === 401) {
      location.reload();
      return;
    }
    Vl.value = l.status === 429 ? $e("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : yt ? $e("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : $e("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Vl.value = $e("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    fn.value = !1;
  }
}
function ip(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (yt) {
    const l = el.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (vn.value === "IRT" ? 10 : 1) }));
    return mn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  mn(Wt ? "/setup" : "/login", Object.fromEntries(t));
}
function qn(e, t, l, n, a) {
  return Z("label", [e, Z("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => Z("option", { value: i }, s)))]);
}
const sp = () => vn.value === "IRT" ? $e("تومان", "Toman") : $e("ریال", "Rial"), Hl = document.querySelector("#workspace-search");
if (Hl) {
  const e = Array.from(document.querySelectorAll(".workbar a"));
  Hl.addEventListener("input", () => {
    for (const t of e) t.hidden = !Tt(t.textContent + " " + t.hash + (t.hash === "#support" ? " تیکت" : "")).includes(Tt(Hl.value));
  }), Hl.addEventListener("keydown", (t) => {
    var l;
    t.key === "Enter" && ((l = e.find((n) => !n.hidden)) == null || l.click());
  });
  for (const t of e) t.addEventListener("click", () => {
    location.hash === t.hash && ua();
  });
}
var wi, Ci;
const ra = new Set((Ci = (wi = document.getElementById("app")) == null ? void 0 : wi.dataset.pages) == null ? void 0 : Ci.trim().split(/\s+/));
var Si, $i;
const ki = (($i = (Si = document.getElementById("app")) == null ? void 0 : Si.dataset.grants) == null ? void 0 : $i.split(" ")) || [], op = ki.includes("owner") || ki.includes("catalog.write");
fu({ setup() {
  const e = lp(ra, $e);
  return () => [...e.before.map((t) => t()), yt && (!ra.has("products") || !op) ? Z("button", { type: "button", onClick: () => mn("/logout", {}) }, $e("خروج", "Sign out")) : Z("form", { onSubmit: ip }, [
    Z("small", Wt ? "CARVANAK   /   01" : ap),
    Z("h1", yt ? $e("افزودن کالا", "New product") : Wt ? $e("فروشگاه‌تان را بسازید", "Create your store") : $e("ورود مدیر", "Admin sign in")),
    ...Wt ? [
      qn($e("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], oa.value, (t) => {
        oa.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      $t($e("نام فروشگاه", "Store name"), "Name"),
      Z("div", { class: "pair" }, [qn($e("نوع فروشگاه", "Store type"), "Kind", [["physical", $e("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), qn($e("واحد نمایش", "Display currency"), "Unit", [["IRT", $e("تومان", "Toman")], ["IRR", $e("ریال", "Rial")]], vn.value, (t) => vn.value = t)]),
      $t($e("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...yt ? [
      $t($e("نام کالا", "Product name"), "Name"),
      ...el.value.map((t, l) => Z("fieldset", { key: l }, [
        Z("legend", $e("قلم ", "Item ") + (l + 1)),
        Z("div", { class: "pair" }, [$t($e("رنگ", "Color"), "color" + l, "text", { required: !1 }), $t($e("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        Z("div", { class: "pair" }, [$t($e("قیمت", "Price") + " (" + sp() + ")", "price" + l, "number", { min: 1 }), $t($e("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      Z("button", { type: "button", class: "link", disabled: el.value.length >= 100, onClick: () => el.value.push(Ls()) }, $e("+ افزودن تنوع", "+ Add variant")),
      el.value.length > 1 ? Z("button", { type: "button", class: "link", onClick: () => el.value.pop() }, $e("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [$t($e("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), $t(Wt ? $e("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : $e("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Wt ? "new-password" : "current-password" })],
    Vl.value ? Z("span", { role: "alert" }, Vl.value) : null,
    Z("button", { disabled: fn.value }, fn.value ? "…" : yt ? $e("انتشار کالا", "Publish product") : Wt ? $e("ساخت فروشگاه", "Create store") : $e("ورود", "Sign in")),
    yt ? Z("button", { class: "link", type: "button", onClick: () => mn("/logout", {}) }, $e("خروج", "Sign out")) : null
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function ua() {
  const e = location.hash.slice(1);
  if (!yt || !ra.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
yt && (ua(), window.addEventListener("hashchange", ua));
