/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Fl(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const de = {}, It = [], et = () => {
}, Ji = () => !1, Wn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), _l = (e) => e.startsWith("onUpdate:"), $e = Object.assign, jl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ho = Object.prototype.hasOwnProperty, ve = (e, t) => ho.call(e, t), J = Array.isArray, Ut = (e) => dn(e) === "[object Map]", Ht = (e) => dn(e) === "[object Set]", ci = (e) => dn(e) === "[object Date]", ne = (e) => typeof e == "function", Se = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", pe = (e) => e !== null && typeof e == "object", Yi = (e) => (pe(e) || ne(e)) && ne(e.then) && ne(e.catch), Zi = Object.prototype.toString, dn = (e) => Zi.call(e), vo = (e) => dn(e).slice(8, -1), Xi = (e) => dn(e) === "[object Object]", Nl = (e) => Se(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ Fl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), zn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, mo = /-\w/g, ct = zn(
  (e) => e.replace(mo, (t) => t.slice(1).toUpperCase())
), po = /\B([A-Z])/g, vt = zn(
  (e) => e.replace(po, "-$1").toLowerCase()
), Qi = zn((e) => e.charAt(0).toUpperCase() + e.slice(1)), al = zn(
  (e) => e ? `on${Qi(e)}` : ""
), je = (e, t) => !Object.is(e, t), Tn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, es = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, Mn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let fi;
const Gn = () => fi || (fi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ll(e) {
  if (J(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], i = Se(l) ? xo(l) : Ll(l);
      if (i)
        for (const s in i)
          t[s] = i[s];
    }
    return t;
  } else if (Se(e) || pe(e))
    return e;
}
const go = /;(?![^(]*\))/g, bo = /:([^]+)/, yo = /\/\*[^]*?\*\//g;
function xo(e) {
  const t = {};
  return e.replace(yo, "").split(go).forEach((n) => {
    if (n) {
      const l = n.split(bo);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function hn(e) {
  let t = "";
  if (Se(e))
    t = e;
  else if (J(e))
    for (let n = 0; n < e.length; n++) {
      const l = hn(e[n]);
      l && (t += l + " ");
    }
  else if (pe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const ko = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", wo = /* @__PURE__ */ Fl(ko);
function ts(e) {
  return !!e || e === "";
}
function So(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Vt(e[l], t[l]);
  return n;
}
function Vt(e, t) {
  if (e === t) return !0;
  let n = ci(e), l = ci(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = ze(e), l = ze(t), n || l)
    return e === t;
  if (n = J(e), l = J(t), n || l)
    return n && l ? So(e, t) : !1;
  if (n = pe(e), l = pe(t), n || l) {
    if (!n || !l)
      return !1;
    const i = Object.keys(e).length, s = Object.keys(t).length;
    if (i !== s)
      return !1;
    for (const o in e) {
      const r = e.hasOwnProperty(o), a = t.hasOwnProperty(o);
      if (r && !a || !r && a || !Vt(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Bl(e, t) {
  return e.findIndex((n) => Vt(n, t));
}
const ns = (e) => !!(e && e.__v_isRef === !0), k = (e) => Se(e) ? e : e == null ? "" : J(e) || pe(e) && (e.toString === Zi || !ne(e.toString)) ? ns(e) ? k(e.value) : JSON.stringify(e, ls, 2) : String(e), ls = (e, t) => ns(t) ? ls(e, t.value) : Ut(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, i], s) => (n[ul(l, s) + " =>"] = i, n),
    {}
  )
} : Ht(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ul(n))
} : ze(t) ? ul(t) : pe(t) && !J(t) && !Xi(t) ? String(t) : t, ul = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ze(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let _e;
class Co {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = _e, !t && _e && (this.index = (_e.scopes || (_e.scopes = [])).push(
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
      const n = _e;
      try {
        return _e = this, t();
      } finally {
        _e = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = _e, _e = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (_e = this.prevScope, this.prevScope = void 0);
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
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function To() {
  return _e;
}
let ye;
const cl = /* @__PURE__ */ new WeakSet();
class is {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _e && _e.active && _e.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, cl.has(this) && (cl.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || os(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, di(this), rs(this);
    const t = ye, n = We;
    ye = this, We = !0;
    try {
      return this.fn();
    } finally {
      as(this), ye = t, We = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ql(t);
      this.deps = this.depsTail = void 0, di(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? cl.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    kl(this) && this.run();
  }
  get dirty() {
    return kl(this);
  }
}
let ss = 0, Xt, Qt;
function os(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Qt, Qt = e;
    return;
  }
  e.next = Xt, Xt = e;
}
function Hl() {
  ss++;
}
function Kl() {
  if (--ss > 0)
    return;
  if (Qt) {
    let t = Qt;
    for (Qt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Xt; ) {
    let t = Xt;
    for (Xt = void 0; t; ) {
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
function rs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function as(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const i = l.prevDep;
    l.version === -1 ? (l === n && (n = i), ql(l), $o(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = i;
  }
  e.deps = t, e.depsTail = n;
}
function kl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (us(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function us(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === on) || (e.globalVersion = on, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !kl(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ye, l = We;
  ye = e, We = !0;
  try {
    rs(e);
    const i = e.fn(e._value);
    (t.version === 0 || je(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ye = n, We = l, as(e), e.flags &= -3;
  }
}
function ql(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: i } = e;
  if (l && (l.nextSub = i, e.prevSub = void 0), i && (i.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      ql(s, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function $o(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let We = !0;
const cs = [];
function ft() {
  cs.push(We), We = !1;
}
function dt() {
  const e = cs.pop();
  We = e === void 0 ? !0 : e;
}
function di(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ye;
    ye = void 0;
    try {
      t();
    } finally {
      ye = n;
    }
  }
}
let on = 0;
class Po {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Jn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ye || !We || ye === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ye)
      n = this.activeLink = new Po(ye, this), ye.deps ? (n.prevDep = ye.depsTail, ye.depsTail.nextDep = n, ye.depsTail = n) : ye.deps = ye.depsTail = n, fs(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = ye.depsTail, n.nextDep = void 0, ye.depsTail.nextDep = n, ye.depsTail = n, ye.deps === n && (ye.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, on++, this.notify(t);
  }
  notify(t) {
    Hl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Kl();
    }
  }
}
function fs(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        fs(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const wl = /* @__PURE__ */ new WeakMap(), Pt = Symbol(
  ""
), Sl = Symbol(
  ""
), rn = Symbol(
  ""
);
function Pe(e, t, n) {
  if (We && ye) {
    let l = wl.get(e);
    l || wl.set(e, l = /* @__PURE__ */ new Map());
    let i = l.get(n);
    i || (l.set(n, i = new Jn()), i.map = l, i.key = n), i.track();
  }
}
function st(e, t, n, l, i, s) {
  const o = wl.get(e);
  if (!o) {
    on++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (Hl(), t === "clear")
    o.forEach(r);
  else {
    const a = J(e), u = a && Nl(n);
    if (a && n === "length") {
      const c = Number(l);
      o.forEach((v, g) => {
        (g === "length" || g === rn || !ze(g) && g >= c) && r(v);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), u && r(o.get(rn)), t) {
        case "add":
          a ? u && r(o.get("length")) : (r(o.get(Pt)), Ut(e) && r(o.get(Sl)));
          break;
        case "delete":
          a || (r(o.get(Pt)), Ut(e) && r(o.get(Sl)));
          break;
        case "set":
          Ut(e) && r(o.get(Pt));
          break;
      }
  }
  Kl();
}
function At(e) {
  const t = he(e);
  return t === e ? t : (Pe(t, "iterate", rn), He(e) ? t : t.map(Te));
}
function Yn(e) {
  return Pe(e = he(e), "iterate", rn), e;
}
const Vo = {
  __proto__: null,
  [Symbol.iterator]() {
    return fl(this, Symbol.iterator, Te);
  },
  concat(...e) {
    return At(this).concat(
      ...e.map((t) => J(t) ? At(t) : t)
    );
  },
  entries() {
    return fl(this, "entries", (e) => (e[1] = Te(e[1]), e));
  },
  every(e, t) {
    return nt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return nt(this, "filter", e, t, (n) => n.map(Te), arguments);
  },
  find(e, t) {
    return nt(this, "find", e, t, Te, arguments);
  },
  findIndex(e, t) {
    return nt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return nt(this, "findLast", e, t, Te, arguments);
  },
  findLastIndex(e, t) {
    return nt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return nt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return dl(this, "includes", e);
  },
  indexOf(...e) {
    return dl(this, "indexOf", e);
  },
  join(e) {
    return At(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return dl(this, "lastIndexOf", e);
  },
  map(e, t) {
    return nt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return zt(this, "pop");
  },
  push(...e) {
    return zt(this, "push", e);
  },
  reduce(e, ...t) {
    return hi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return hi(this, "reduceRight", e, t);
  },
  shift() {
    return zt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return nt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return zt(this, "splice", e);
  },
  toReversed() {
    return At(this).toReversed();
  },
  toSorted(e) {
    return At(this).toSorted(e);
  },
  toSpliced(...e) {
    return At(this).toSpliced(...e);
  },
  unshift(...e) {
    return zt(this, "unshift", e);
  },
  values() {
    return fl(this, "values", Te);
  }
};
function fl(e, t, n) {
  const l = Yn(e), i = l[t]();
  return l !== e && !He(e) && (i._next = i.next, i.next = () => {
    const s = i._next();
    return s.done || (s.value = n(s.value)), s;
  }), i;
}
const Ao = Array.prototype;
function nt(e, t, n, l, i, s) {
  const o = Yn(e), r = o !== e && !He(e), a = o[t];
  if (a !== Ao[t]) {
    const v = a.apply(e, s);
    return r ? Te(v) : v;
  }
  let u = n;
  o !== e && (r ? u = function(v, g) {
    return n.call(this, Te(v), g, e);
  } : n.length > 2 && (u = function(v, g) {
    return n.call(this, v, g, e);
  }));
  const c = a.call(o, u, l);
  return r && i ? i(c) : c;
}
function hi(e, t, n, l) {
  const i = Yn(e);
  let s = n;
  return i !== e && (He(e) ? n.length > 3 && (s = function(o, r, a) {
    return n.call(this, o, r, a, e);
  }) : s = function(o, r, a) {
    return n.call(this, o, Te(r), a, e);
  }), i[t](s, ...l);
}
function dl(e, t, n) {
  const l = he(e);
  Pe(l, "iterate", rn);
  const i = l[t](...n);
  return (i === -1 || i === !1) && Jl(n[0]) ? (n[0] = he(n[0]), l[t](...n)) : i;
}
function zt(e, t, n = []) {
  ft(), Hl();
  const l = he(e)[t].apply(e, n);
  return Kl(), dt(), l;
}
const Eo = /* @__PURE__ */ Fl("__proto__,__v_isRef,__isVue"), ds = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function Mo(e) {
  ze(e) || (e = String(e));
  const t = he(this);
  return Pe(t, "has", e), t.hasOwnProperty(e);
}
class hs {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, l) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, s = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return s;
    if (n === "__v_raw")
      return l === (i ? s ? Lo : gs : s ? ps : ms).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = J(t);
    if (!i) {
      let a;
      if (o && (a = Vo[n]))
        return a;
      if (n === "hasOwnProperty")
        return Mo;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ae(t) ? t : l
    );
    if ((ze(n) ? ds.has(n) : Eo(n)) || (i || Pe(t, "get", n), s))
      return r;
    if (Ae(r)) {
      const a = o && Nl(n) ? r : r.value;
      return i && pe(a) ? Tl(a) : a;
    }
    return pe(r) ? i ? Tl(r) : zl(r) : r;
  }
}
class vs extends hs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, i) {
    let s = t[n];
    if (!this._isShallow) {
      const a = yt(s);
      if (!He(l) && !yt(l) && (s = he(s), l = he(l)), !J(t) && Ae(s) && !Ae(l))
        return a || (s.value = l), !0;
    }
    const o = J(t) && Nl(n) ? Number(n) < t.length : ve(t, n), r = Reflect.set(
      t,
      n,
      l,
      Ae(t) ? t : i
    );
    return t === he(i) && (o ? je(l, s) && st(t, "set", n, l) : st(t, "add", n, l)), r;
  }
  deleteProperty(t, n) {
    const l = ve(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && l && st(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!ze(n) || !ds.has(n)) && Pe(t, "has", n), l;
  }
  ownKeys(t) {
    return Pe(
      t,
      "iterate",
      J(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Oo extends hs {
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
const Io = /* @__PURE__ */ new vs(), Uo = /* @__PURE__ */ new Oo(), Ro = /* @__PURE__ */ new vs(!0);
const Cl = (e) => e, yn = (e) => Reflect.getPrototypeOf(e);
function Do(e, t, n) {
  return function(...l) {
    const i = this.__v_raw, s = he(i), o = Ut(s), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, u = i[e](...l), c = n ? Cl : t ? On : Te;
    return !t && Pe(
      s,
      "iterate",
      a ? Sl : Pt
    ), {
      // iterator protocol
      next() {
        const { value: v, done: g } = u.next();
        return g ? { value: v, done: g } : {
          value: r ? [c(v[0]), c(v[1])] : c(v),
          done: g
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function xn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Fo(e, t) {
  const n = {
    get(i) {
      const s = this.__v_raw, o = he(s), r = he(i);
      e || (je(i, r) && Pe(o, "get", i), Pe(o, "get", r));
      const { has: a } = yn(o), u = t ? Cl : e ? On : Te;
      if (a.call(o, i))
        return u(s.get(i));
      if (a.call(o, r))
        return u(s.get(r));
      s !== o && s.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Pe(he(i), "iterate", Pt), i.size;
    },
    has(i) {
      const s = this.__v_raw, o = he(s), r = he(i);
      return e || (je(i, r) && Pe(o, "has", i), Pe(o, "has", r)), i === r ? s.has(i) : s.has(i) || s.has(r);
    },
    forEach(i, s) {
      const o = this, r = o.__v_raw, a = he(r), u = t ? Cl : e ? On : Te;
      return !e && Pe(a, "iterate", Pt), r.forEach((c, v) => i.call(s, u(c), u(v), o));
    }
  };
  return $e(
    n,
    e ? {
      add: xn("add"),
      set: xn("set"),
      delete: xn("delete"),
      clear: xn("clear")
    } : {
      add(i) {
        !t && !He(i) && !yt(i) && (i = he(i));
        const s = he(this);
        return yn(s).has.call(s, i) || (s.add(i), st(s, "add", i, i)), this;
      },
      set(i, s) {
        !t && !He(s) && !yt(s) && (s = he(s));
        const o = he(this), { has: r, get: a } = yn(o);
        let u = r.call(o, i);
        u || (i = he(i), u = r.call(o, i));
        const c = a.call(o, i);
        return o.set(i, s), u ? je(s, c) && st(o, "set", i, s) : st(o, "add", i, s), this;
      },
      delete(i) {
        const s = he(this), { has: o, get: r } = yn(s);
        let a = o.call(s, i);
        a || (i = he(i), a = o.call(s, i)), r && r.call(s, i);
        const u = s.delete(i);
        return a && st(s, "delete", i, void 0), u;
      },
      clear() {
        const i = he(this), s = i.size !== 0, o = i.clear();
        return s && st(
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
    n[i] = Do(i, e, t);
  }), n;
}
function Wl(e, t) {
  const n = Fo(e, t);
  return (l, i, s) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? l : Reflect.get(
    ve(n, i) && i in l ? n : l,
    i,
    s
  );
}
const _o = {
  get: /* @__PURE__ */ Wl(!1, !1)
}, jo = {
  get: /* @__PURE__ */ Wl(!1, !0)
}, No = {
  get: /* @__PURE__ */ Wl(!0, !1)
};
const ms = /* @__PURE__ */ new WeakMap(), ps = /* @__PURE__ */ new WeakMap(), gs = /* @__PURE__ */ new WeakMap(), Lo = /* @__PURE__ */ new WeakMap();
function Bo(e) {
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
function Ho(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Bo(vo(e));
}
function zl(e) {
  return yt(e) ? e : Gl(
    e,
    !1,
    Io,
    _o,
    ms
  );
}
function Ko(e) {
  return Gl(
    e,
    !1,
    Ro,
    jo,
    ps
  );
}
function Tl(e) {
  return Gl(
    e,
    !0,
    Uo,
    No,
    gs
  );
}
function Gl(e, t, n, l, i) {
  if (!pe(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const s = Ho(e);
  if (s === 0)
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const r = new Proxy(
    e,
    s === 2 ? l : n
  );
  return i.set(e, r), r;
}
function Rt(e) {
  return yt(e) ? Rt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function yt(e) {
  return !!(e && e.__v_isReadonly);
}
function He(e) {
  return !!(e && e.__v_isShallow);
}
function Jl(e) {
  return e ? !!e.__v_raw : !1;
}
function he(e) {
  const t = e && e.__v_raw;
  return t ? he(t) : e;
}
function qo(e) {
  return !ve(e, "__v_skip") && Object.isExtensible(e) && es(e, "__v_skip", !0), e;
}
const Te = (e) => pe(e) ? zl(e) : e, On = (e) => pe(e) ? Tl(e) : e;
function Ae(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function L(e) {
  return Wo(e, !1);
}
function Wo(e, t) {
  return Ae(e) ? e : new zo(e, t);
}
class zo {
  constructor(t, n) {
    this.dep = new Jn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : he(t), this._value = n ? t : Te(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || He(t) || yt(t);
    t = l ? t : he(t), je(t, n) && (this._rawValue = t, this._value = l ? t : Te(t), this.dep.trigger());
  }
}
function xe(e) {
  return Ae(e) ? e.value : e;
}
const Go = {
  get: (e, t, n) => t === "__v_raw" ? e : xe(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const i = e[t];
    return Ae(i) && !Ae(n) ? (i.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function bs(e) {
  return Rt(e) ? e : new Proxy(e, Go);
}
class Jo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Jn(), { get: l, set: i } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Yo(e) {
  return new Jo(e);
}
class Zo {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Jn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = on - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ye !== this)
      return os(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return us(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Xo(e, t, n = !1) {
  let l, i;
  return ne(e) ? l = e : (l = e.get, i = e.set), new Zo(l, i, n);
}
const kn = {}, In = /* @__PURE__ */ new WeakMap();
let Ct;
function Qo(e, t = !1, n = Ct) {
  if (n) {
    let l = In.get(n);
    l || In.set(n, l = []), l.push(e);
  }
}
function er(e, t, n = de) {
  const { immediate: l, deep: i, once: s, scheduler: o, augmentJob: r, call: a } = n, u = (D) => i ? D : He(D) || i === !1 || i === 0 ? ot(D, 1) : ot(D);
  let c, v, g, x, E = !1, U = !1;
  if (Ae(e) ? (v = () => e.value, E = He(e)) : Rt(e) ? (v = () => u(e), E = !0) : J(e) ? (U = !0, E = e.some((D) => Rt(D) || He(D)), v = () => e.map((D) => {
    if (Ae(D))
      return D.value;
    if (Rt(D))
      return u(D);
    if (ne(D))
      return a ? a(D, 2) : D();
  })) : ne(e) ? t ? v = a ? () => a(e, 2) : e : v = () => {
    if (g) {
      ft();
      try {
        g();
      } finally {
        dt();
      }
    }
    const D = Ct;
    Ct = c;
    try {
      return a ? a(e, 3, [x]) : e(x);
    } finally {
      Ct = D;
    }
  } : v = et, t && i) {
    const D = v, Y = i === !0 ? 1 / 0 : i;
    v = () => ot(D(), Y);
  }
  const _ = To(), R = () => {
    c.stop(), _ && _.active && jl(_.effects, c);
  };
  if (s && t) {
    const D = t;
    t = (...Y) => {
      D(...Y), R();
    };
  }
  let W = U ? new Array(e.length).fill(kn) : kn;
  const H = (D) => {
    if (!(!(c.flags & 1) || !c.dirty && !D))
      if (t) {
        const Y = c.run();
        if (i || E || (U ? Y.some((te, Q) => je(te, W[Q])) : je(Y, W))) {
          g && g();
          const te = Ct;
          Ct = c;
          try {
            const Q = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              W === kn ? void 0 : U && W[0] === kn ? [] : W,
              x
            ];
            W = Y, a ? a(t, 3, Q) : (
              // @ts-expect-error
              t(...Q)
            );
          } finally {
            Ct = te;
          }
        }
      } else
        c.run();
  };
  return r && r(H), c = new is(v), c.scheduler = o ? () => o(H, !1) : H, x = (D) => Qo(D, !1, c), g = c.onStop = () => {
    const D = In.get(c);
    if (D) {
      if (a)
        a(D, 4);
      else
        for (const Y of D) Y();
      In.delete(c);
    }
  }, t ? l ? H(!0) : W = c.run() : o ? o(H.bind(null, !0), !0) : c.run(), R.pause = c.pause.bind(c), R.resume = c.resume.bind(c), R.stop = R, R;
}
function ot(e, t = 1 / 0, n) {
  if (t <= 0 || !pe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Ae(e))
    ot(e.value, t, n);
  else if (J(e))
    for (let l = 0; l < e.length; l++)
      ot(e[l], t, n);
  else if (Ht(e) || Ut(e))
    e.forEach((l) => {
      ot(l, t, n);
    });
  else if (Xi(e)) {
    for (const l in e)
      ot(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && ot(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function vn(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (i) {
    Zn(i, t, n);
  }
}
function tt(e, t, n, l) {
  if (ne(e)) {
    const i = vn(e, t, n, l);
    return i && Yi(i) && i.catch((s) => {
      Zn(s, t, n);
    }), i;
  }
  if (J(e)) {
    const i = [];
    for (let s = 0; s < e.length; s++)
      i.push(tt(e[s], t, n, l));
    return i;
  }
}
function Zn(e, t, n, l = !0) {
  const i = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: o } = t && t.appContext.config || de;
  if (t) {
    let r = t.parent;
    const a = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; r; ) {
      const c = r.ec;
      if (c) {
        for (let v = 0; v < c.length; v++)
          if (c[v](e, a, u) === !1)
            return;
      }
      r = r.parent;
    }
    if (s) {
      ft(), vn(s, null, 10, [
        e,
        a,
        u
      ]), dt();
      return;
    }
  }
  tr(e, n, i, l, o);
}
function tr(e, t, n, l = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ue = [];
let Xe = -1;
const Dt = [];
let pt = null, Et = 0;
const ys = /* @__PURE__ */ Promise.resolve();
let Un = null;
function Xn(e) {
  const t = Un || ys;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function nr(e) {
  let t = Xe + 1, n = Ue.length;
  for (; t < n; ) {
    const l = t + n >>> 1, i = Ue[l], s = an(i);
    s < e || s === e && i.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Yl(e) {
  if (!(e.flags & 1)) {
    const t = an(e), n = Ue[Ue.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= an(n) ? Ue.push(e) : Ue.splice(nr(t), 0, e), e.flags |= 1, xs();
  }
}
function xs() {
  Un || (Un = ys.then(ws));
}
function lr(e) {
  J(e) ? Dt.push(...e) : pt && e.id === -1 ? pt.splice(Et + 1, 0, e) : e.flags & 1 || (Dt.push(e), e.flags |= 1), xs();
}
function vi(e, t, n = Xe + 1) {
  for (; n < Ue.length; n++) {
    const l = Ue[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Ue.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function ks(e) {
  if (Dt.length) {
    const t = [...new Set(Dt)].sort(
      (n, l) => an(n) - an(l)
    );
    if (Dt.length = 0, pt) {
      pt.push(...t);
      return;
    }
    for (pt = t, Et = 0; Et < pt.length; Et++) {
      const n = pt[Et];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    pt = null, Et = 0;
  }
}
const an = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ws(e) {
  try {
    for (Xe = 0; Xe < Ue.length; Xe++) {
      const t = Ue[Xe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), vn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Xe < Ue.length; Xe++) {
      const t = Ue[Xe];
      t && (t.flags &= -2);
    }
    Xe = -1, Ue.length = 0, ks(), Un = null, (Ue.length || Dt.length) && ws();
  }
}
let Ve = null, Ss = null;
function Rn(e) {
  const t = Ve;
  return Ve = e, Ss = e && e.type.__scopeId || null, t;
}
function $t(e, t = Ve, n) {
  if (!t || e._n)
    return e;
  const l = (...i) => {
    l._d && jn(-1);
    const s = Rn(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Rn(s), l._d && jn(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function re(e, t) {
  if (Ve === null)
    return e;
  const n = il(Ve), l = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [s, o, r, a = de] = t[i];
    s && (ne(s) && (s = {
      mounted: s,
      updated: s
    }), s.deep && ot(o), l.push({
      dir: s,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: r,
      modifiers: a
    }));
  }
  return e;
}
function wt(e, t, n, l) {
  const i = e.dirs, s = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const r = i[o];
    s && (r.oldValue = s[o].value);
    let a = r.dir[l];
    a && (ft(), tt(a, n, 8, [
      e.el,
      r,
      e,
      t
    ]), dt());
  }
}
const Cs = Symbol("_vte"), ir = (e) => e.__isTeleport, en = (e) => e && (e.disabled || e.disabled === ""), mi = (e) => e && (e.defer || e.defer === ""), pi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, gi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, $l = (e, t) => {
  const n = e && e.to;
  return Se(n) ? t ? t(n) : null : n;
}, Ts = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, i, s, o, r, a, u) {
    const {
      mc: c,
      pc: v,
      pbc: g,
      o: { insert: x, querySelector: E, createText: U, createComment: _ }
    } = u, R = en(t.props);
    let { shapeFlag: W, children: H, dynamicChildren: D } = t;
    if (e == null) {
      const Y = t.el = U(""), te = t.anchor = U("");
      x(Y, n, l), x(te, n, l);
      const Q = (ce, ge) => {
        W & 16 && c(
          H,
          ce,
          ge,
          i,
          s,
          o,
          r,
          a
        );
      }, le = () => {
        const ce = t.target = $l(t.props, E), ge = $s(ce, t, U, x);
        ce && (o !== "svg" && pi(ce) ? o = "svg" : o !== "mathml" && gi(ce) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ce), R || (Q(ce, ge), $n(t, !1)));
      };
      R && (Q(n, te), $n(t, !0)), mi(t.props) ? (t.el.__isMounted = !1, Ie(() => {
        le(), delete t.el.__isMounted;
      }, s)) : le();
    } else {
      if (mi(t.props) && e.el.__isMounted === !1) {
        Ie(() => {
          Ts.process(
            e,
            t,
            n,
            l,
            i,
            s,
            o,
            r,
            a,
            u
          );
        }, s);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const Y = t.anchor = e.anchor, te = t.target = e.target, Q = t.targetAnchor = e.targetAnchor, le = en(e.props), ce = le ? n : te, ge = le ? Y : Q;
      if (o === "svg" || pi(te) ? o = "svg" : (o === "mathml" || gi(te)) && (o = "mathml"), D ? (g(
        e.dynamicChildren,
        D,
        ce,
        i,
        s,
        o,
        r
      ), ti(e, t, !0)) : a || v(
        e,
        t,
        ce,
        ge,
        i,
        s,
        o,
        r,
        !1
      ), R)
        le ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : wn(
          t,
          n,
          Y,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const we = t.target = $l(
          t.props,
          E
        );
        we && wn(
          t,
          we,
          null,
          u,
          0
        );
      } else le && wn(
        t,
        te,
        Q,
        u,
        1
      );
      $n(t, R);
    }
  },
  remove(e, t, n, { um: l, o: { remove: i } }, s) {
    const {
      shapeFlag: o,
      children: r,
      anchor: a,
      targetStart: u,
      targetAnchor: c,
      target: v,
      props: g
    } = e;
    if (v && (i(u), i(c)), s && i(a), o & 16) {
      const x = s || !en(g);
      for (let E = 0; E < r.length; E++) {
        const U = r[E];
        l(
          U,
          t,
          n,
          x,
          !!U.dynamicChildren
        );
      }
    }
  },
  move: wn,
  hydrate: sr
};
function wn(e, t, n, { o: { insert: l }, m: i }, s = 2) {
  s === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: r, shapeFlag: a, children: u, props: c } = e, v = s === 2;
  if (v && l(o, t, n), (!v || en(c)) && a & 16)
    for (let g = 0; g < u.length; g++)
      i(
        u[g],
        t,
        n,
        2
      );
  v && l(r, t, n);
}
function sr(e, t, n, l, i, s, {
  o: { nextSibling: o, parentNode: r, querySelector: a, insert: u, createText: c }
}, v) {
  function g(U, _, R, W) {
    _.anchor = v(
      o(U),
      _,
      r(U),
      n,
      l,
      i,
      s
    ), _.targetStart = R, _.targetAnchor = W;
  }
  const x = t.target = $l(
    t.props,
    a
  ), E = en(t.props);
  if (x) {
    const U = x._lpa || x.firstChild;
    if (t.shapeFlag & 16)
      if (E)
        g(
          e,
          t,
          U,
          U && o(U)
        );
      else {
        t.anchor = o(e);
        let _ = U;
        for (; _; ) {
          if (_ && _.nodeType === 8) {
            if (_.data === "teleport start anchor")
              t.targetStart = _;
            else if (_.data === "teleport anchor") {
              t.targetAnchor = _, x._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          _ = o(_);
        }
        t.targetAnchor || $s(x, t, c, u), v(
          U && o(U),
          t,
          x,
          n,
          l,
          i,
          s
        );
      }
    $n(t, E);
  } else E && t.shapeFlag & 16 && g(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const or = Ts;
function $n(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, i;
    for (t ? (l = e.el, i = e.anchor) : (l = e.targetStart, i = e.targetAnchor); l && l !== i; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function $s(e, t, n, l) {
  const i = t.targetStart = n(""), s = t.targetAnchor = n("");
  return i[Cs] = s, e && (l(i, e), l(s, e)), s;
}
const rr = Symbol("_leaveCb");
function Zl(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Zl(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function mn(e, t) {
  return ne(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    $e({ name: e.name }, t, { setup: e })
  ) : e;
}
function Qn() {
  const e = ii();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ps(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Dn = /* @__PURE__ */ new WeakMap();
function tn(e, t, n, l, i = !1) {
  if (J(e)) {
    e.forEach(
      (E, U) => tn(
        E,
        t && (J(t) ? t[U] : t),
        n,
        l,
        i
      )
    );
    return;
  }
  if (Ft(l) && !i) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && tn(e, t, n, l.component.subTree);
    return;
  }
  const s = l.shapeFlag & 4 ? il(l.component) : l.el, o = i ? null : s, { i: r, r: a } = e, u = t && t.r, c = r.refs === de ? r.refs = {} : r.refs, v = r.setupState, g = he(v), x = v === de ? Ji : (E) => ve(g, E);
  if (u != null && u !== a) {
    if (bi(t), Se(u))
      c[u] = null, x(u) && (v[u] = null);
    else if (Ae(u)) {
      u.value = null;
      const E = t;
      E.k && (c[E.k] = null);
    }
  }
  if (ne(a))
    vn(a, r, 12, [o, c]);
  else {
    const E = Se(a), U = Ae(a);
    if (E || U) {
      const _ = () => {
        if (e.f) {
          const R = E ? x(a) ? v[a] : c[a] : a.value;
          if (i)
            J(R) && jl(R, s);
          else if (J(R))
            R.includes(s) || R.push(s);
          else if (E)
            c[a] = [s], x(a) && (v[a] = c[a]);
          else {
            const W = [s];
            a.value = W, e.k && (c[e.k] = W);
          }
        } else E ? (c[a] = o, x(a) && (v[a] = o)) : U && (a.value = o, e.k && (c[e.k] = o));
      };
      if (o) {
        const R = () => {
          _(), Dn.delete(e);
        };
        R.id = -1, Dn.set(e, R), Ie(R, n);
      } else
        bi(e), _();
    }
  }
}
function bi(e) {
  const t = Dn.get(e);
  t && (t.flags |= 8, Dn.delete(e));
}
Gn().requestIdleCallback;
Gn().cancelIdleCallback;
const Ft = (e) => !!e.type.__asyncLoader, Vs = (e) => e.type.__isKeepAlive;
function ar(e, t) {
  As(e, "a", t);
}
function ur(e, t) {
  As(e, "da", t);
}
function As(e, t, n = Re) {
  const l = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (el(t, l, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      Vs(i.parent.vnode) && cr(l, t, n, i), i = i.parent;
  }
}
function cr(e, t, n, l) {
  const i = el(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  Xl(() => {
    jl(l[t], i);
  }, n);
}
function el(e, t, n = Re, l = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...o) => {
      ft();
      const r = gn(n), a = tt(t, n, e, o);
      return r(), dt(), a;
    });
    return l ? i.unshift(s) : i.push(s), s;
  }
}
const mt = (e) => (t, n = Re) => {
  (!fn || e === "sp") && el(e, (...l) => t(...l), n);
}, fr = mt("bm"), tl = mt("m"), dr = mt(
  "bu"
), hr = mt("u"), vr = mt(
  "bum"
), Xl = mt("um"), mr = mt(
  "sp"
), pr = mt("rtg"), gr = mt("rtc");
function br(e, t = Re) {
  el("ec", e, t);
}
const yr = Symbol.for("v-ndc");
function fe(e, t, n, l) {
  let i;
  const s = n, o = J(e);
  if (o || Se(e)) {
    const r = o && Rt(e);
    let a = !1, u = !1;
    r && (a = !He(e), u = yt(e), e = Yn(e)), i = new Array(e.length);
    for (let c = 0, v = e.length; c < v; c++)
      i[c] = t(
        a ? u ? On(Te(e[c])) : Te(e[c]) : e[c],
        c,
        void 0,
        s
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let r = 0; r < e; r++)
      i[r] = t(r + 1, r, void 0, s);
  } else if (pe(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (r, a) => t(r, a, void 0, s)
      );
    else {
      const r = Object.keys(e);
      i = new Array(r.length);
      for (let a = 0, u = r.length; a < u; a++) {
        const c = r[a];
        i[a] = t(e[c], c, a, s);
      }
    }
  else
    i = [];
  return i;
}
function Es(e, t, n = {}, l, i) {
  if (Ve.ce || Ve.parent && Ft(Ve.parent) && Ve.parent.ce) {
    const u = Object.keys(n).length > 0;
    return y(), xt(
      z,
      null,
      [ue("slot", n, l)],
      u ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), y();
  const o = s && Ms(s(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, a = xt(
    z,
    {
      key: (r && !ze(r) ? r : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && l ? "_fb" : "")
    },
    o || [],
    o && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), s && s._c && (s._d = !0), a;
}
function Ms(e) {
  return e.some((t) => cn(t) ? !(t.type === ht || t.type === z && !Ms(t.children)) : !0) ? e : null;
}
const Pl = (e) => e ? Ys(e) ? il(e) : Pl(e.parent) : null, nn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ $e(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Pl(e.parent),
    $root: (e) => Pl(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Is(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Yl(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Xn.bind(e.proxy)),
    $watch: (e) => Br.bind(e)
  })
), hl = (e, t) => e !== de && !e.__isScriptSetup && ve(e, t), xr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: i, props: s, accessCache: o, type: r, appContext: a } = e;
    let u;
    if (t[0] !== "$") {
      const x = o[t];
      if (x !== void 0)
        switch (x) {
          case 1:
            return l[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return s[t];
        }
      else {
        if (hl(l, t))
          return o[t] = 1, l[t];
        if (i !== de && ve(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && ve(u, t)
        )
          return o[t] = 3, s[t];
        if (n !== de && ve(n, t))
          return o[t] = 4, n[t];
        Vl && (o[t] = 0);
      }
    }
    const c = nn[t];
    let v, g;
    if (c)
      return t === "$attrs" && Pe(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (v = r.__cssModules) && (v = v[t])
    )
      return v;
    if (n !== de && ve(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      g = a.config.globalProperties, ve(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: i, ctx: s } = e;
    return hl(i, t) ? (i[t] = n, !0) : l !== de && ve(l, t) ? (l[t] = n, !0) : ve(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: i, propsOptions: s, type: o }
  }, r) {
    let a, u;
    return !!(n[r] || e !== de && r[0] !== "$" && ve(e, r) || hl(t, r) || (a = s[0]) && ve(a, r) || ve(l, r) || ve(nn, r) || ve(i.config.globalProperties, r) || (u = o.__cssModules) && u[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ve(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Fn(e) {
  return J(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Nt(e, t) {
  return !e || !t ? e || t : J(e) && J(t) ? e.concat(t) : $e({}, Fn(e), Fn(t));
}
let Vl = !0;
function kr(e) {
  const t = Is(e), n = e.proxy, l = e.ctx;
  Vl = !1, t.beforeCreate && yi(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: s,
    methods: o,
    watch: r,
    provide: a,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: v,
    mounted: g,
    beforeUpdate: x,
    updated: E,
    activated: U,
    deactivated: _,
    beforeDestroy: R,
    beforeUnmount: W,
    destroyed: H,
    unmounted: D,
    render: Y,
    renderTracked: te,
    renderTriggered: Q,
    errorCaptured: le,
    serverPrefetch: ce,
    // public API
    expose: ge,
    inheritAttrs: we,
    // assets
    components: C,
    directives: P,
    filters: I
  } = t;
  if (u && wr(u, l, null), o)
    for (const m in o) {
      const d = o[m];
      ne(d) && (l[m] = d.bind(n));
    }
  if (i) {
    const m = i.call(n, n);
    pe(m) && (e.data = zl(m));
  }
  if (Vl = !0, s)
    for (const m in s) {
      const d = s[m], p = ne(d) ? d.bind(n, n) : ne(d.get) ? d.get.bind(n, n) : et, T = !ne(d) && ne(d.set) ? d.set.bind(n) : et, se = ke({
        get: p,
        set: T
      });
      Object.defineProperty(l, m, {
        enumerable: !0,
        configurable: !0,
        get: () => se.value,
        set: (Me) => se.value = Me
      });
    }
  if (r)
    for (const m in r)
      Os(r[m], l, n, m);
  if (a) {
    const m = ne(a) ? a.call(n) : a;
    Reflect.ownKeys(m).forEach((d) => {
      Vr(d, m[d]);
    });
  }
  c && yi(c, e, "c");
  function A(m, d) {
    J(d) ? d.forEach((p) => m(p.bind(n))) : d && m(d.bind(n));
  }
  if (A(fr, v), A(tl, g), A(dr, x), A(hr, E), A(ar, U), A(ur, _), A(br, le), A(gr, te), A(pr, Q), A(vr, W), A(Xl, D), A(mr, ce), J(ge))
    if (ge.length) {
      const m = e.exposed || (e.exposed = {});
      ge.forEach((d) => {
        Object.defineProperty(m, d, {
          get: () => n[d],
          set: (p) => n[d] = p,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Y && e.render === et && (e.render = Y), we != null && (e.inheritAttrs = we), C && (e.components = C), P && (e.directives = P), ce && Ps(e);
}
function wr(e, t, n = et) {
  J(e) && (e = Al(e));
  for (const l in e) {
    const i = e[l];
    let s;
    pe(i) ? "default" in i ? s = Pn(
      i.from || l,
      i.default,
      !0
    ) : s = Pn(i.from || l) : s = Pn(i), Ae(s) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => s.value,
      set: (o) => s.value = o
    }) : t[l] = s;
  }
}
function yi(e, t, n) {
  tt(
    J(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Os(e, t, n, l) {
  let i = l.includes(".") ? Ks(n, l) : () => n[l];
  if (Se(e)) {
    const s = t[e];
    ne(s) && ut(i, s);
  } else if (ne(e))
    ut(i, e.bind(n));
  else if (pe(e))
    if (J(e))
      e.forEach((s) => Os(s, t, n, l));
    else {
      const s = ne(e.handler) ? e.handler.bind(n) : t[e.handler];
      ne(s) && ut(i, s, e);
    }
}
function Is(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: i,
    optionsCache: s,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = s.get(t);
  let a;
  return r ? a = r : !i.length && !n && !l ? a = t : (a = {}, i.length && i.forEach(
    (u) => _n(a, u, o, !0)
  ), _n(a, t, o)), pe(t) && s.set(t, a), a;
}
function _n(e, t, n, l = !1) {
  const { mixins: i, extends: s } = t;
  s && _n(e, s, n, !0), i && i.forEach(
    (o) => _n(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const r = Sr[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const Sr = {
  data: xi,
  props: ki,
  emits: ki,
  // objects
  methods: Yt,
  computed: Yt,
  // lifecycle
  beforeCreate: Oe,
  created: Oe,
  beforeMount: Oe,
  mounted: Oe,
  beforeUpdate: Oe,
  updated: Oe,
  beforeDestroy: Oe,
  beforeUnmount: Oe,
  destroyed: Oe,
  unmounted: Oe,
  activated: Oe,
  deactivated: Oe,
  errorCaptured: Oe,
  serverPrefetch: Oe,
  // assets
  components: Yt,
  directives: Yt,
  // watch
  watch: Tr,
  // provide / inject
  provide: xi,
  inject: Cr
};
function xi(e, t) {
  return t ? e ? function() {
    return $e(
      ne(e) ? e.call(this, this) : e,
      ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Cr(e, t) {
  return Yt(Al(e), Al(t));
}
function Al(e) {
  if (J(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Oe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Yt(e, t) {
  return e ? $e(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ki(e, t) {
  return e ? J(e) && J(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : $e(
    /* @__PURE__ */ Object.create(null),
    Fn(e),
    Fn(t ?? {})
  ) : t;
}
function Tr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = $e(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = Oe(e[l], t[l]);
  return n;
}
function Us() {
  return {
    app: null,
    config: {
      isNativeTag: Ji,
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
let $r = 0;
function Pr(e, t) {
  return function(l, i = null) {
    ne(l) || (l = $e({}, l)), i != null && !pe(i) && (i = null);
    const s = Us(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const u = s.app = {
      _uid: $r++,
      _component: l,
      _props: i,
      _container: null,
      _context: s,
      _instance: null,
      version: ra,
      get config() {
        return s.config;
      },
      set config(c) {
      },
      use(c, ...v) {
        return o.has(c) || (c && ne(c.install) ? (o.add(c), c.install(u, ...v)) : ne(c) && (o.add(c), c(u, ...v))), u;
      },
      mixin(c) {
        return s.mixins.includes(c) || s.mixins.push(c), u;
      },
      component(c, v) {
        return v ? (s.components[c] = v, u) : s.components[c];
      },
      directive(c, v) {
        return v ? (s.directives[c] = v, u) : s.directives[c];
      },
      mount(c, v, g) {
        if (!a) {
          const x = u._ceVNode || ue(l, i);
          return x.appContext = s, g === !0 ? g = "svg" : g === !1 && (g = void 0), e(x, c, g), a = !0, u._container = c, c.__vue_app__ = u, il(x.component);
        }
      },
      onUnmount(c) {
        r.push(c);
      },
      unmount() {
        a && (tt(
          r,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, v) {
        return s.provides[c] = v, u;
      },
      runWithContext(c) {
        const v = _t;
        _t = u;
        try {
          return c();
        } finally {
          _t = v;
        }
      }
    };
    return u;
  };
}
let _t = null;
function Vr(e, t) {
  if (Re) {
    let n = Re.provides;
    const l = Re.parent && Re.parent.provides;
    l === n && (n = Re.provides = Object.create(l)), n[e] = t;
  }
}
function Pn(e, t, n = !1) {
  const l = ii();
  if (l || _t) {
    let i = _t ? _t._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && ne(t) ? t.call(l && l.proxy) : t;
  }
}
const Rs = {}, Ds = () => Object.create(Rs), Fs = (e) => Object.getPrototypeOf(e) === Rs;
function Ar(e, t, n, l = !1) {
  const i = {}, s = Ds();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), _s(e, t, i, s);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = l ? i : Ko(i) : e.type.props ? e.props = i : e.props = s, e.attrs = s;
}
function Er(e, t, n, l) {
  const {
    props: i,
    attrs: s,
    vnode: { patchFlag: o }
  } = e, r = he(i), [a] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const c = e.vnode.dynamicProps;
      for (let v = 0; v < c.length; v++) {
        let g = c[v];
        if (nl(e.emitsOptions, g))
          continue;
        const x = t[g];
        if (a)
          if (ve(s, g))
            x !== s[g] && (s[g] = x, u = !0);
          else {
            const E = ct(g);
            i[E] = El(
              a,
              r,
              E,
              x,
              e,
              !1
            );
          }
        else
          x !== s[g] && (s[g] = x, u = !0);
      }
    }
  } else {
    _s(e, t, i, s) && (u = !0);
    let c;
    for (const v in r)
      (!t || // for camelCase
      !ve(t, v) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = vt(v)) === v || !ve(t, c))) && (a ? n && // for camelCase
      (n[v] !== void 0 || // for kebab-case
      n[c] !== void 0) && (i[v] = El(
        a,
        r,
        v,
        void 0,
        e,
        !0
      )) : delete i[v]);
    if (s !== r)
      for (const v in s)
        (!t || !ve(t, v)) && (delete s[v], u = !0);
  }
  u && st(e.attrs, "set", "");
}
function _s(e, t, n, l) {
  const [i, s] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (Zt(a))
        continue;
      const u = t[a];
      let c;
      i && ve(i, c = ct(a)) ? !s || !s.includes(c) ? n[c] = u : (r || (r = {}))[c] = u : nl(e.emitsOptions, a) || (!(a in l) || u !== l[a]) && (l[a] = u, o = !0);
    }
  if (s) {
    const a = he(n), u = r || de;
    for (let c = 0; c < s.length; c++) {
      const v = s[c];
      n[v] = El(
        i,
        a,
        v,
        u[v],
        e,
        !ve(u, v)
      );
    }
  }
  return o;
}
function El(e, t, n, l, i, s) {
  const o = e[n];
  if (o != null) {
    const r = ve(o, "default");
    if (r && l === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && ne(a)) {
        const { propsDefaults: u } = i;
        if (n in u)
          l = u[n];
        else {
          const c = gn(i);
          l = u[n] = a.call(
            null,
            t
          ), c();
        }
      } else
        l = a;
      i.ce && i.ce._setProp(n, l);
    }
    o[
      0
      /* shouldCast */
    ] && (s && !r ? l = !1 : o[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === vt(n)) && (l = !0));
  }
  return l;
}
const Mr = /* @__PURE__ */ new WeakMap();
function js(e, t, n = !1) {
  const l = n ? Mr : t.propsCache, i = l.get(e);
  if (i)
    return i;
  const s = e.props, o = {}, r = [];
  let a = !1;
  if (!ne(e)) {
    const c = (v) => {
      a = !0;
      const [g, x] = js(v, t, !0);
      $e(o, g), x && r.push(...x);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!s && !a)
    return pe(e) && l.set(e, It), It;
  if (J(s))
    for (let c = 0; c < s.length; c++) {
      const v = ct(s[c]);
      wi(v) && (o[v] = de);
    }
  else if (s)
    for (const c in s) {
      const v = ct(c);
      if (wi(v)) {
        const g = s[c], x = o[v] = J(g) || ne(g) ? { type: g } : $e({}, g), E = x.type;
        let U = !1, _ = !0;
        if (J(E))
          for (let R = 0; R < E.length; ++R) {
            const W = E[R], H = ne(W) && W.name;
            if (H === "Boolean") {
              U = !0;
              break;
            } else H === "String" && (_ = !1);
          }
        else
          U = ne(E) && E.name === "Boolean";
        x[
          0
          /* shouldCast */
        ] = U, x[
          1
          /* shouldCastTrue */
        ] = _, (U || ve(x, "default")) && r.push(v);
      }
    }
  const u = [o, r];
  return pe(e) && l.set(e, u), u;
}
function wi(e) {
  return e[0] !== "$" && !Zt(e);
}
const Ql = (e) => e === "_" || e === "_ctx" || e === "$stable", ei = (e) => J(e) ? e.map(Qe) : [Qe(e)], Or = (e, t, n) => {
  if (t._n)
    return t;
  const l = $t((...i) => ei(t(...i)), n);
  return l._c = !1, l;
}, Ns = (e, t, n) => {
  const l = e._ctx;
  for (const i in e) {
    if (Ql(i)) continue;
    const s = e[i];
    if (ne(s))
      t[i] = Or(i, s, l);
    else if (s != null) {
      const o = ei(s);
      t[i] = () => o;
    }
  }
}, Ls = (e, t) => {
  const n = ei(t);
  e.slots.default = () => n;
}, Bs = (e, t, n) => {
  for (const l in t)
    (n || !Ql(l)) && (e[l] = t[l]);
}, Ir = (e, t, n) => {
  const l = e.slots = Ds();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Bs(l, t, n), n && es(l, "_", i, !0)) : Ns(t, l);
  } else t && Ls(e, t);
}, Ur = (e, t, n) => {
  const { vnode: l, slots: i } = e;
  let s = !0, o = de;
  if (l.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? s = !1 : Bs(i, t, n) : (s = !t.$stable, Ns(t, i)), o = t;
  } else t && (Ls(e, t), o = { default: 1 });
  if (s)
    for (const r in i)
      !Ql(r) && o[r] == null && delete i[r];
}, Ie = Jr;
function Rr(e) {
  return Dr(e);
}
function Dr(e, t) {
  const n = Gn();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: i,
    patchProp: s,
    createElement: o,
    createText: r,
    createComment: a,
    setText: u,
    setElementText: c,
    parentNode: v,
    nextSibling: g,
    setScopeId: x = et,
    insertStaticContent: E
  } = e, U = (f, h, S, M = null, $ = null, V = null, B = void 0, N = null, j = !!h.dynamicChildren) => {
    if (f === h)
      return;
    f && !Gt(f, h) && (M = bn(f), Me(f, $, V, !0), f = null), h.patchFlag === -2 && (j = !1, h.dynamicChildren = null);
    const { type: O, ref: Z, shapeFlag: K } = h;
    switch (O) {
      case ll:
        _(f, h, S, M);
        break;
      case ht:
        R(f, h, S, M);
        break;
      case ml:
        f == null && W(h, S, M, B);
        break;
      case z:
        C(
          f,
          h,
          S,
          M,
          $,
          V,
          B,
          N,
          j
        );
        break;
      default:
        K & 1 ? Y(
          f,
          h,
          S,
          M,
          $,
          V,
          B,
          N,
          j
        ) : K & 6 ? P(
          f,
          h,
          S,
          M,
          $,
          V,
          B,
          N,
          j
        ) : (K & 64 || K & 128) && O.process(
          f,
          h,
          S,
          M,
          $,
          V,
          B,
          N,
          j,
          qt
        );
    }
    Z != null && $ ? tn(Z, f && f.ref, V, h || f, !h) : Z == null && f && f.ref != null && tn(f.ref, null, V, f, !0);
  }, _ = (f, h, S, M) => {
    if (f == null)
      l(
        h.el = r(h.children),
        S,
        M
      );
    else {
      const $ = h.el = f.el;
      h.children !== f.children && u($, h.children);
    }
  }, R = (f, h, S, M) => {
    f == null ? l(
      h.el = a(h.children || ""),
      S,
      M
    ) : h.el = f.el;
  }, W = (f, h, S, M) => {
    [f.el, f.anchor] = E(
      f.children,
      h,
      S,
      M,
      f.el,
      f.anchor
    );
  }, H = ({ el: f, anchor: h }, S, M) => {
    let $;
    for (; f && f !== h; )
      $ = g(f), l(f, S, M), f = $;
    l(h, S, M);
  }, D = ({ el: f, anchor: h }) => {
    let S;
    for (; f && f !== h; )
      S = g(f), i(f), f = S;
    i(h);
  }, Y = (f, h, S, M, $, V, B, N, j) => {
    h.type === "svg" ? B = "svg" : h.type === "math" && (B = "mathml"), f == null ? te(
      h,
      S,
      M,
      $,
      V,
      B,
      N,
      j
    ) : ce(
      f,
      h,
      $,
      V,
      B,
      N,
      j
    );
  }, te = (f, h, S, M, $, V, B, N) => {
    let j, O;
    const { props: Z, shapeFlag: K, transition: G, dirs: ee } = f;
    if (j = f.el = o(
      f.type,
      V,
      Z && Z.is,
      Z
    ), K & 8 ? c(j, f.children) : K & 16 && le(
      f.children,
      j,
      null,
      M,
      $,
      vl(f, V),
      B,
      N
    ), ee && wt(f, null, M, "created"), Q(j, f, f.scopeId, B, M), Z) {
      for (const be in Z)
        be !== "value" && !Zt(be) && s(j, be, null, Z[be], V, M);
      "value" in Z && s(j, "value", null, Z.value, V), (O = Z.onVnodeBeforeMount) && Ze(O, M, f);
    }
    ee && wt(f, null, M, "beforeMount");
    const oe = Fr($, G);
    oe && G.beforeEnter(j), l(j, h, S), ((O = Z && Z.onVnodeMounted) || oe || ee) && Ie(() => {
      O && Ze(O, M, f), oe && G.enter(j), ee && wt(f, null, M, "mounted");
    }, $);
  }, Q = (f, h, S, M, $) => {
    if (S && x(f, S), M)
      for (let V = 0; V < M.length; V++)
        x(f, M[V]);
    if ($) {
      let V = $.subTree;
      if (h === V || zs(V.type) && (V.ssContent === h || V.ssFallback === h)) {
        const B = $.vnode;
        Q(
          f,
          B,
          B.scopeId,
          B.slotScopeIds,
          $.parent
        );
      }
    }
  }, le = (f, h, S, M, $, V, B, N, j = 0) => {
    for (let O = j; O < f.length; O++) {
      const Z = f[O] = N ? gt(f[O]) : Qe(f[O]);
      U(
        null,
        Z,
        h,
        S,
        M,
        $,
        V,
        B,
        N
      );
    }
  }, ce = (f, h, S, M, $, V, B) => {
    const N = h.el = f.el;
    let { patchFlag: j, dynamicChildren: O, dirs: Z } = h;
    j |= f.patchFlag & 16;
    const K = f.props || de, G = h.props || de;
    let ee;
    if (S && St(S, !1), (ee = G.onVnodeBeforeUpdate) && Ze(ee, S, h, f), Z && wt(h, f, S, "beforeUpdate"), S && St(S, !0), (K.innerHTML && G.innerHTML == null || K.textContent && G.textContent == null) && c(N, ""), O ? ge(
      f.dynamicChildren,
      O,
      N,
      S,
      M,
      vl(h, $),
      V
    ) : B || d(
      f,
      h,
      N,
      null,
      S,
      M,
      vl(h, $),
      V,
      !1
    ), j > 0) {
      if (j & 16)
        we(N, K, G, S, $);
      else if (j & 2 && K.class !== G.class && s(N, "class", null, G.class, $), j & 4 && s(N, "style", K.style, G.style, $), j & 8) {
        const oe = h.dynamicProps;
        for (let be = 0; be < oe.length; be++) {
          const me = oe[be], De = K[me], Fe = G[me];
          (Fe !== De || me === "value") && s(N, me, De, Fe, $, S);
        }
      }
      j & 1 && f.children !== h.children && c(N, h.children);
    } else !B && O == null && we(N, K, G, S, $);
    ((ee = G.onVnodeUpdated) || Z) && Ie(() => {
      ee && Ze(ee, S, h, f), Z && wt(h, f, S, "updated");
    }, M);
  }, ge = (f, h, S, M, $, V, B) => {
    for (let N = 0; N < h.length; N++) {
      const j = f[N], O = h[N], Z = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        j.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (j.type === z || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Gt(j, O) || // - In the case of a component, it could contain anything.
        j.shapeFlag & 198) ? v(j.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      U(
        j,
        O,
        Z,
        null,
        M,
        $,
        V,
        B,
        !0
      );
    }
  }, we = (f, h, S, M, $) => {
    if (h !== S) {
      if (h !== de)
        for (const V in h)
          !Zt(V) && !(V in S) && s(
            f,
            V,
            h[V],
            null,
            $,
            M
          );
      for (const V in S) {
        if (Zt(V)) continue;
        const B = S[V], N = h[V];
        B !== N && V !== "value" && s(f, V, N, B, $, M);
      }
      "value" in S && s(f, "value", h.value, S.value, $);
    }
  }, C = (f, h, S, M, $, V, B, N, j) => {
    const O = h.el = f ? f.el : r(""), Z = h.anchor = f ? f.anchor : r("");
    let { patchFlag: K, dynamicChildren: G, slotScopeIds: ee } = h;
    ee && (N = N ? N.concat(ee) : ee), f == null ? (l(O, S, M), l(Z, S, M), le(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      S,
      Z,
      $,
      V,
      B,
      N,
      j
    )) : K > 0 && K & 64 && G && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren ? (ge(
      f.dynamicChildren,
      G,
      S,
      $,
      V,
      B,
      N
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || $ && h === $.subTree) && ti(
      f,
      h,
      !0
      /* shallow */
    )) : d(
      f,
      h,
      S,
      Z,
      $,
      V,
      B,
      N,
      j
    );
  }, P = (f, h, S, M, $, V, B, N, j) => {
    h.slotScopeIds = N, f == null ? h.shapeFlag & 512 ? $.ctx.activate(
      h,
      S,
      M,
      B,
      j
    ) : I(
      h,
      S,
      M,
      $,
      V,
      B,
      j
    ) : F(f, h, j);
  }, I = (f, h, S, M, $, V, B) => {
    const N = f.component = ta(
      f,
      M,
      $
    );
    if (Vs(f) && (N.ctx.renderer = qt), na(N, !1, B), N.asyncDep) {
      if ($ && $.registerDep(N, A, B), !f.el) {
        const j = N.subTree = ue(ht);
        R(null, j, h, S), f.placeholder = j.el;
      }
    } else
      A(
        N,
        f,
        h,
        S,
        $,
        V,
        B
      );
  }, F = (f, h, S) => {
    const M = h.component = f.component;
    if (zr(f, h, S))
      if (M.asyncDep && !M.asyncResolved) {
        m(M, h, S);
        return;
      } else
        M.next = h, M.update();
    else
      h.el = f.el, M.vnode = h;
  }, A = (f, h, S, M, $, V, B) => {
    const N = () => {
      if (f.isMounted) {
        let { next: K, bu: G, u: ee, parent: oe, vnode: be } = f;
        {
          const Je = Hs(f);
          if (Je) {
            K && (K.el = be.el, m(f, K, B)), Je.asyncDep.then(() => {
              f.isUnmounted || N();
            });
            return;
          }
        }
        let me = K, De;
        St(f, !1), K ? (K.el = be.el, m(f, K, B)) : K = be, G && Tn(G), (De = K.props && K.props.onVnodeBeforeUpdate) && Ze(De, oe, K, be), St(f, !0);
        const Fe = Ci(f), Ge = f.subTree;
        f.subTree = Fe, U(
          Ge,
          Fe,
          // parent may have changed if it's in a teleport
          v(Ge.el),
          // anchor may have changed if it's in a fragment
          bn(Ge),
          f,
          $,
          V
        ), K.el = Fe.el, me === null && Gr(f, Fe.el), ee && Ie(ee, $), (De = K.props && K.props.onVnodeUpdated) && Ie(
          () => Ze(De, oe, K, be),
          $
        );
      } else {
        let K;
        const { el: G, props: ee } = h, { bm: oe, m: be, parent: me, root: De, type: Fe } = f, Ge = Ft(h);
        St(f, !1), oe && Tn(oe), !Ge && (K = ee && ee.onVnodeBeforeMount) && Ze(K, me, h), St(f, !0);
        {
          De.ce && // @ts-expect-error _def is private
          De.ce._def.shadowRoot !== !1 && De.ce._injectChildStyle(Fe);
          const Je = f.subTree = Ci(f);
          U(
            null,
            Je,
            S,
            M,
            f,
            $,
            V
          ), h.el = Je.el;
        }
        if (be && Ie(be, $), !Ge && (K = ee && ee.onVnodeMounted)) {
          const Je = h;
          Ie(
            () => Ze(K, me, Je),
            $
          );
        }
        (h.shapeFlag & 256 || me && Ft(me.vnode) && me.vnode.shapeFlag & 256) && f.a && Ie(f.a, $), f.isMounted = !0, h = S = M = null;
      }
    };
    f.scope.on();
    const j = f.effect = new is(N);
    f.scope.off();
    const O = f.update = j.run.bind(j), Z = f.job = j.runIfDirty.bind(j);
    Z.i = f, Z.id = f.uid, j.scheduler = () => Yl(Z), St(f, !0), O();
  }, m = (f, h, S) => {
    h.component = f;
    const M = f.vnode.props;
    f.vnode = h, f.next = null, Er(f, h.props, M, S), Ur(f, h.children, S), ft(), vi(f), dt();
  }, d = (f, h, S, M, $, V, B, N, j = !1) => {
    const O = f && f.children, Z = f ? f.shapeFlag : 0, K = h.children, { patchFlag: G, shapeFlag: ee } = h;
    if (G > 0) {
      if (G & 128) {
        T(
          O,
          K,
          S,
          M,
          $,
          V,
          B,
          N,
          j
        );
        return;
      } else if (G & 256) {
        p(
          O,
          K,
          S,
          M,
          $,
          V,
          B,
          N,
          j
        );
        return;
      }
    }
    ee & 8 ? (Z & 16 && Kt(O, $, V), K !== O && c(S, K)) : Z & 16 ? ee & 16 ? T(
      O,
      K,
      S,
      M,
      $,
      V,
      B,
      N,
      j
    ) : Kt(O, $, V, !0) : (Z & 8 && c(S, ""), ee & 16 && le(
      K,
      S,
      M,
      $,
      V,
      B,
      N,
      j
    ));
  }, p = (f, h, S, M, $, V, B, N, j) => {
    f = f || It, h = h || It;
    const O = f.length, Z = h.length, K = Math.min(O, Z);
    let G;
    for (G = 0; G < K; G++) {
      const ee = h[G] = j ? gt(h[G]) : Qe(h[G]);
      U(
        f[G],
        ee,
        S,
        null,
        $,
        V,
        B,
        N,
        j
      );
    }
    O > Z ? Kt(
      f,
      $,
      V,
      !0,
      !1,
      K
    ) : le(
      h,
      S,
      M,
      $,
      V,
      B,
      N,
      j,
      K
    );
  }, T = (f, h, S, M, $, V, B, N, j) => {
    let O = 0;
    const Z = h.length;
    let K = f.length - 1, G = Z - 1;
    for (; O <= K && O <= G; ) {
      const ee = f[O], oe = h[O] = j ? gt(h[O]) : Qe(h[O]);
      if (Gt(ee, oe))
        U(
          ee,
          oe,
          S,
          null,
          $,
          V,
          B,
          N,
          j
        );
      else
        break;
      O++;
    }
    for (; O <= K && O <= G; ) {
      const ee = f[K], oe = h[G] = j ? gt(h[G]) : Qe(h[G]);
      if (Gt(ee, oe))
        U(
          ee,
          oe,
          S,
          null,
          $,
          V,
          B,
          N,
          j
        );
      else
        break;
      K--, G--;
    }
    if (O > K) {
      if (O <= G) {
        const ee = G + 1, oe = ee < Z ? h[ee].el : M;
        for (; O <= G; )
          U(
            null,
            h[O] = j ? gt(h[O]) : Qe(h[O]),
            S,
            oe,
            $,
            V,
            B,
            N,
            j
          ), O++;
      }
    } else if (O > G)
      for (; O <= K; )
        Me(f[O], $, V, !0), O++;
    else {
      const ee = O, oe = O, be = /* @__PURE__ */ new Map();
      for (O = oe; O <= G; O++) {
        const Ne = h[O] = j ? gt(h[O]) : Qe(h[O]);
        Ne.key != null && be.set(Ne.key, O);
      }
      let me, De = 0;
      const Fe = G - oe + 1;
      let Ge = !1, Je = 0;
      const Wt = new Array(Fe);
      for (O = 0; O < Fe; O++) Wt[O] = 0;
      for (O = ee; O <= K; O++) {
        const Ne = f[O];
        if (De >= Fe) {
          Me(Ne, $, V, !0);
          continue;
        }
        let Ye;
        if (Ne.key != null)
          Ye = be.get(Ne.key);
        else
          for (me = oe; me <= G; me++)
            if (Wt[me - oe] === 0 && Gt(Ne, h[me])) {
              Ye = me;
              break;
            }
        Ye === void 0 ? Me(Ne, $, V, !0) : (Wt[Ye - oe] = O + 1, Ye >= Je ? Je = Ye : Ge = !0, U(
          Ne,
          h[Ye],
          S,
          null,
          $,
          V,
          B,
          N,
          j
        ), De++);
      }
      const ri = Ge ? _r(Wt) : It;
      for (me = ri.length - 1, O = Fe - 1; O >= 0; O--) {
        const Ne = oe + O, Ye = h[Ne], ai = h[Ne + 1], ui = Ne + 1 < Z ? (
          // #13559, fallback to el placeholder for unresolved async component
          ai.el || ai.placeholder
        ) : M;
        Wt[O] === 0 ? U(
          null,
          Ye,
          S,
          ui,
          $,
          V,
          B,
          N,
          j
        ) : Ge && (me < 0 || O !== ri[me] ? se(Ye, S, ui, 2) : me--);
      }
    }
  }, se = (f, h, S, M, $ = null) => {
    const { el: V, type: B, transition: N, children: j, shapeFlag: O } = f;
    if (O & 6) {
      se(f.component.subTree, h, S, M);
      return;
    }
    if (O & 128) {
      f.suspense.move(h, S, M);
      return;
    }
    if (O & 64) {
      B.move(f, h, S, qt);
      return;
    }
    if (B === z) {
      l(V, h, S);
      for (let K = 0; K < j.length; K++)
        se(j[K], h, S, M);
      l(f.anchor, h, S);
      return;
    }
    if (B === ml) {
      H(f, h, S);
      return;
    }
    if (M !== 2 && O & 1 && N)
      if (M === 0)
        N.beforeEnter(V), l(V, h, S), Ie(() => N.enter(V), $);
      else {
        const { leave: K, delayLeave: G, afterLeave: ee } = N, oe = () => {
          f.ctx.isUnmounted ? i(V) : l(V, h, S);
        }, be = () => {
          V._isLeaving && V[rr](
            !0
            /* cancelled */
          ), K(V, () => {
            oe(), ee && ee();
          });
        };
        G ? G(V, oe, be) : be();
      }
    else
      l(V, h, S);
  }, Me = (f, h, S, M = !1, $ = !1) => {
    const {
      type: V,
      props: B,
      ref: N,
      children: j,
      dynamicChildren: O,
      shapeFlag: Z,
      patchFlag: K,
      dirs: G,
      cacheIndex: ee
    } = f;
    if (K === -2 && ($ = !1), N != null && (ft(), tn(N, null, S, f, !0), dt()), ee != null && (h.renderCache[ee] = void 0), Z & 256) {
      h.ctx.deactivate(f);
      return;
    }
    const oe = Z & 1 && G, be = !Ft(f);
    let me;
    if (be && (me = B && B.onVnodeBeforeUnmount) && Ze(me, h, f), Z & 6)
      fo(f.component, S, M);
    else {
      if (Z & 128) {
        f.suspense.unmount(S, M);
        return;
      }
      oe && wt(f, null, h, "beforeUnmount"), Z & 64 ? f.type.remove(
        f,
        h,
        S,
        qt,
        M
      ) : O && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !O.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (V !== z || K > 0 && K & 64) ? Kt(
        O,
        h,
        S,
        !1,
        !0
      ) : (V === z && K & 384 || !$ && Z & 16) && Kt(j, h, S), M && si(f);
    }
    (be && (me = B && B.onVnodeUnmounted) || oe) && Ie(() => {
      me && Ze(me, h, f), oe && wt(f, null, h, "unmounted");
    }, S);
  }, si = (f) => {
    const { type: h, el: S, anchor: M, transition: $ } = f;
    if (h === z) {
      co(S, M);
      return;
    }
    if (h === ml) {
      D(f);
      return;
    }
    const V = () => {
      i(S), $ && !$.persisted && $.afterLeave && $.afterLeave();
    };
    if (f.shapeFlag & 1 && $ && !$.persisted) {
      const { leave: B, delayLeave: N } = $, j = () => B(S, V);
      N ? N(f.el, V, j) : j();
    } else
      V();
  }, co = (f, h) => {
    let S;
    for (; f !== h; )
      S = g(f), i(f), f = S;
    i(h);
  }, fo = (f, h, S) => {
    const { bum: M, scope: $, job: V, subTree: B, um: N, m: j, a: O } = f;
    Si(j), Si(O), M && Tn(M), $.stop(), V && (V.flags |= 8, Me(B, f, h, S)), N && Ie(N, h), Ie(() => {
      f.isUnmounted = !0;
    }, h);
  }, Kt = (f, h, S, M = !1, $ = !1, V = 0) => {
    for (let B = V; B < f.length; B++)
      Me(f[B], h, S, M, $);
  }, bn = (f) => {
    if (f.shapeFlag & 6)
      return bn(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const h = g(f.anchor || f.el), S = h && h[Cs];
    return S ? g(S) : h;
  };
  let rl = !1;
  const oi = (f, h, S) => {
    f == null ? h._vnode && Me(h._vnode, null, null, !0) : U(
      h._vnode || null,
      f,
      h,
      null,
      null,
      null,
      S
    ), h._vnode = f, rl || (rl = !0, vi(), ks(), rl = !1);
  }, qt = {
    p: U,
    um: Me,
    m: se,
    r: si,
    mt: I,
    mc: le,
    pc: d,
    pbc: ge,
    n: bn,
    o: e
  };
  return {
    render: oi,
    hydrate: void 0,
    createApp: Pr(oi)
  };
}
function vl({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function St({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Fr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ti(e, t, n = !1) {
  const l = e.children, i = t.children;
  if (J(l) && J(i))
    for (let s = 0; s < l.length; s++) {
      const o = l[s];
      let r = i[s];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = i[s] = gt(i[s]), r.el = o.el), !n && r.patchFlag !== -2 && ti(o, r)), r.type === ll && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = o.el), r.type === ht && !r.el && (r.el = o.el);
    }
}
function _r(e) {
  const t = e.slice(), n = [0];
  let l, i, s, o, r;
  const a = e.length;
  for (l = 0; l < a; l++) {
    const u = e[l];
    if (u !== 0) {
      if (i = n[n.length - 1], e[i] < u) {
        t[l] = i, n.push(l);
        continue;
      }
      for (s = 0, o = n.length - 1; s < o; )
        r = s + o >> 1, e[n[r]] < u ? s = r + 1 : o = r;
      u < e[n[s]] && (s > 0 && (t[l] = n[s - 1]), n[s] = l);
    }
  }
  for (s = n.length, o = n[s - 1]; s-- > 0; )
    n[s] = o, o = t[o];
  return n;
}
function Hs(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Hs(t);
}
function Si(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const jr = Symbol.for("v-scx"), Nr = () => Pn(jr);
function Lr(e, t) {
  return ni(
    e,
    null,
    { flush: "sync" }
  );
}
function ut(e, t, n) {
  return ni(e, t, n);
}
function ni(e, t, n = de) {
  const { immediate: l, deep: i, flush: s, once: o } = n, r = $e({}, n), a = t && l || !t && s !== "post";
  let u;
  if (fn) {
    if (s === "sync") {
      const x = Nr();
      u = x.__watcherHandles || (x.__watcherHandles = []);
    } else if (!a) {
      const x = () => {
      };
      return x.stop = et, x.resume = et, x.pause = et, x;
    }
  }
  const c = Re;
  r.call = (x, E, U) => tt(x, c, E, U);
  let v = !1;
  s === "post" ? r.scheduler = (x) => {
    Ie(x, c && c.suspense);
  } : s !== "sync" && (v = !0, r.scheduler = (x, E) => {
    E ? x() : Yl(x);
  }), r.augmentJob = (x) => {
    t && (x.flags |= 4), v && (x.flags |= 2, c && (x.id = c.uid, x.i = c));
  };
  const g = er(e, t, r);
  return fn && (u ? u.push(g) : a && g()), g;
}
function Br(e, t, n) {
  const l = this.proxy, i = Se(e) ? e.includes(".") ? Ks(l, e) : () => l[e] : e.bind(l, l);
  let s;
  ne(t) ? s = t : (s = t.handler, n = t);
  const o = gn(this), r = ni(i, s.bind(l), n);
  return o(), r;
}
function Ks(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let i = 0; i < n.length && l; i++)
      l = l[n[i]];
    return l;
  };
}
function pn(e, t, n = de) {
  const l = ii(), i = ct(t), s = vt(t), o = qs(e, i), r = Yo((a, u) => {
    let c, v = de, g;
    return Lr(() => {
      const x = e[i];
      je(c, x) && (c = x, u());
    }), {
      get() {
        return a(), n.get ? n.get(c) : c;
      },
      set(x) {
        const E = n.set ? n.set(x) : x;
        if (!je(E, c) && !(v !== de && je(x, v)))
          return;
        const U = l.vnode.props;
        U && // check if parent has passed v-model
        (t in U || i in U || s in U) && (`onUpdate:${t}` in U || `onUpdate:${i}` in U || `onUpdate:${s}` in U) || (c = x, u()), l.emit(`update:${t}`, E), je(x, E) && je(x, v) && !je(E, g) && u(), v = x, g = E;
      }
    };
  });
  return r[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? o || de : r, done: !1 } : { done: !0 };
      }
    };
  }, r;
}
const qs = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ct(t)}Modifiers`] || e[`${vt(t)}Modifiers`];
function Hr(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || de;
  let i = n;
  const s = t.startsWith("update:"), o = s && qs(l, t.slice(7));
  o && (o.trim && (i = n.map((c) => Se(c) ? c.trim() : c)), o.number && (i = n.map(Mn)));
  let r, a = l[r = al(t)] || // also try camelCase event handler (#2249)
  l[r = al(ct(t))];
  !a && s && (a = l[r = al(vt(t))]), a && tt(
    a,
    e,
    6,
    i
  );
  const u = l[r + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, tt(
      u,
      e,
      6,
      i
    );
  }
}
const Kr = /* @__PURE__ */ new WeakMap();
function Ws(e, t, n = !1) {
  const l = n ? Kr : t.emitsCache, i = l.get(e);
  if (i !== void 0)
    return i;
  const s = e.emits;
  let o = {}, r = !1;
  if (!ne(e)) {
    const a = (u) => {
      const c = Ws(u, t, !0);
      c && (r = !0, $e(o, c));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !s && !r ? (pe(e) && l.set(e, null), null) : (J(s) ? s.forEach((a) => o[a] = null) : $e(o, s), pe(e) && l.set(e, o), o);
}
function nl(e, t) {
  return !e || !Wn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ve(e, t[0].toLowerCase() + t.slice(1)) || ve(e, vt(t)) || ve(e, t));
}
function Ci(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: i,
    propsOptions: [s],
    slots: o,
    attrs: r,
    emit: a,
    render: u,
    renderCache: c,
    props: v,
    data: g,
    setupState: x,
    ctx: E,
    inheritAttrs: U
  } = e, _ = Rn(e);
  let R, W;
  try {
    if (n.shapeFlag & 4) {
      const D = i || l, Y = D;
      R = Qe(
        u.call(
          Y,
          D,
          c,
          v,
          x,
          g,
          E
        )
      ), W = r;
    } else {
      const D = t;
      R = Qe(
        D.length > 1 ? D(
          v,
          { attrs: r, slots: o, emit: a }
        ) : D(
          v,
          null
        )
      ), W = t.props ? r : qr(r);
    }
  } catch (D) {
    ln.length = 0, Zn(D, e, 1), R = ue(ht);
  }
  let H = R;
  if (W && U !== !1) {
    const D = Object.keys(W), { shapeFlag: Y } = H;
    D.length && Y & 7 && (s && D.some(_l) && (W = Wr(
      W,
      s
    )), H = Lt(H, W, !1, !0));
  }
  return n.dirs && (H = Lt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Zl(H, n.transition), R = H, Rn(_), R;
}
const qr = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Wn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Wr = (e, t) => {
  const n = {};
  for (const l in e)
    (!_l(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function zr(e, t, n) {
  const { props: l, children: i, component: s } = e, { props: o, children: r, patchFlag: a } = t, u = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return l ? Ti(l, o, u) : !!o;
    if (a & 8) {
      const c = t.dynamicProps;
      for (let v = 0; v < c.length; v++) {
        const g = c[v];
        if (o[g] !== l[g] && !nl(u, g))
          return !0;
      }
    }
  } else
    return (i || r) && (!r || !r.$stable) ? !0 : l === o ? !1 : l ? o ? Ti(l, o, u) : !0 : !!o;
  return !1;
}
function Ti(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < l.length; i++) {
    const s = l[i];
    if (t[s] !== e[s] && !nl(n, s))
      return !0;
  }
  return !1;
}
function Gr({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const zs = (e) => e.__isSuspense;
function Jr(e, t) {
  t && t.pendingBranch ? J(e) ? t.effects.push(...e) : t.effects.push(e) : lr(e);
}
const z = Symbol.for("v-fgt"), ll = Symbol.for("v-txt"), ht = Symbol.for("v-cmt"), ml = Symbol.for("v-stc"), ln = [];
let Le = null;
function y(e = !1) {
  ln.push(Le = e ? null : []);
}
function Yr() {
  ln.pop(), Le = ln[ln.length - 1] || null;
}
let un = 1;
function jn(e, t = !1) {
  un += e, e < 0 && Le && t && (Le.hasOnce = !0);
}
function Gs(e) {
  return e.dynamicChildren = un > 0 ? Le || It : null, Yr(), un > 0 && Le && Le.push(e), e;
}
function w(e, t, n, l, i, s) {
  return Gs(
    b(
      e,
      t,
      n,
      l,
      i,
      s,
      !0
    )
  );
}
function xt(e, t, n, l, i) {
  return Gs(
    ue(
      e,
      t,
      n,
      l,
      i,
      !0
    )
  );
}
function cn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Gt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Js = ({ key: e }) => e ?? null, Vn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Se(e) || Ae(e) || ne(e) ? { i: Ve, r: e, k: t, f: !!n } : e : null);
function b(e, t = null, n = null, l = 0, i = null, s = e === z ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Js(t),
    ref: t && Vn(t),
    scopeId: Ss,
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
    shapeFlag: s,
    patchFlag: l,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Ve
  };
  return r ? (li(a, n), s & 128 && e.normalize(a)) : n && (a.shapeFlag |= Se(n) ? 8 : 16), un > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Le && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Le.push(a), a;
}
const ue = Zr;
function Zr(e, t = null, n = null, l = 0, i = null, s = !1) {
  if ((!e || e === yr) && (e = ht), cn(e)) {
    const r = Lt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && li(r, n), un > 0 && !s && Le && (r.shapeFlag & 6 ? Le[Le.indexOf(e)] = r : Le.push(r)), r.patchFlag = -2, r;
  }
  if (oa(e) && (e = e.__vccOpts), t) {
    t = Xr(t);
    let { class: r, style: a } = t;
    r && !Se(r) && (t.class = hn(r)), pe(a) && (Jl(a) && !J(a) && (a = $e({}, a)), t.style = Ll(a));
  }
  const o = Se(e) ? 1 : zs(e) ? 128 : ir(e) ? 64 : pe(e) ? 4 : ne(e) ? 2 : 0;
  return b(
    e,
    t,
    n,
    l,
    i,
    o,
    s,
    !0
  );
}
function Xr(e) {
  return e ? Jl(e) || Fs(e) ? $e({}, e) : e : null;
}
function Lt(e, t, n = !1, l = !1) {
  const { props: i, ref: s, patchFlag: o, children: r, transition: a } = e, u = t ? jt(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Js(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? J(s) ? s.concat(Vn(t)) : [s, Vn(t)] : Vn(t)
    ) : s,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: r,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== z ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Lt(e.ssContent),
    ssFallback: e.ssFallback && Lt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && l && Zl(
    c,
    a.clone(c)
  ), c;
}
function ie(e = " ", t = 0) {
  return ue(ll, null, e, t);
}
function X(e = "", t = !1) {
  return t ? (y(), xt(ht, null, e)) : ue(ht, null, e);
}
function Qe(e) {
  return e == null || typeof e == "boolean" ? ue(ht) : J(e) ? ue(
    z,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : cn(e) ? gt(e) : ue(ll, null, String(e));
}
function gt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Lt(e);
}
function li(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (J(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), li(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !Fs(t) ? t._ctx = Ve : i === 3 && Ve && (Ve.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ne(t) ? (t = { default: t, _ctx: Ve }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [ie(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function jt(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const i in l)
      if (i === "class")
        t.class !== l.class && (t.class = hn([t.class, l.class]));
      else if (i === "style")
        t.style = Ll([t.style, l.style]);
      else if (Wn(i)) {
        const s = t[i], o = l[i];
        o && s !== o && !(J(s) && s.includes(o)) && (t[i] = s ? [].concat(s, o) : o);
      } else i !== "" && (t[i] = l[i]);
  }
  return t;
}
function Ze(e, t, n, l = null) {
  tt(e, t, 7, [
    n,
    l
  ]);
}
const Qr = Us();
let ea = 0;
function ta(e, t, n) {
  const l = e.type, i = (t ? t.appContext : e.appContext) || Qr, s = {
    uid: ea++,
    vnode: e,
    type: l,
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
    scope: new Co(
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
    propsOptions: js(l, i),
    emitsOptions: Ws(l, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: de,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: de,
    data: de,
    props: de,
    attrs: de,
    slots: de,
    refs: de,
    setupState: de,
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
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = Hr.bind(null, s), e.ce && e.ce(s), s;
}
let Re = null;
const ii = () => Re || Ve;
let Nn, Ml;
{
  const e = Gn(), t = (n, l) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(l), (s) => {
      i.length > 1 ? i.forEach((o) => o(s)) : i[0](s);
    };
  };
  Nn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Re = n
  ), Ml = t(
    "__VUE_SSR_SETTERS__",
    (n) => fn = n
  );
}
const gn = (e) => {
  const t = Re;
  return Nn(e), e.scope.on(), () => {
    e.scope.off(), Nn(t);
  };
}, $i = () => {
  Re && Re.scope.off(), Nn(null);
};
function Ys(e) {
  return e.vnode.shapeFlag & 4;
}
let fn = !1;
function na(e, t = !1, n = !1) {
  t && Ml(t);
  const { props: l, children: i } = e.vnode, s = Ys(e);
  Ar(e, l, s, t), Ir(e, i, n || t);
  const o = s ? la(e, t) : void 0;
  return t && Ml(!1), o;
}
function la(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, xr);
  const { setup: l } = n;
  if (l) {
    ft();
    const i = e.setupContext = l.length > 1 ? sa(e) : null, s = gn(e), o = vn(
      l,
      e,
      0,
      [
        e.props,
        i
      ]
    ), r = Yi(o);
    if (dt(), s(), (r || e.sp) && !Ft(e) && Ps(e), r) {
      if (o.then($i, $i), t)
        return o.then((a) => {
          Pi(e, a);
        }).catch((a) => {
          Zn(a, e, 0);
        });
      e.asyncDep = o;
    } else
      Pi(e, o);
  } else
    Zs(e);
}
function Pi(e, t, n) {
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : pe(t) && (e.setupState = bs(t)), Zs(e);
}
function Zs(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || et);
  {
    const i = gn(e);
    ft();
    try {
      kr(e);
    } finally {
      dt(), i();
    }
  }
}
const ia = {
  get(e, t) {
    return Pe(e, "get", ""), e[t];
  }
};
function sa(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, ia),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function il(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(bs(qo(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in nn)
        return nn[n](e);
    },
    has(t, n) {
      return n in t || n in nn;
    }
  })) : e.proxy;
}
function oa(e) {
  return ne(e) && "__vccOpts" in e;
}
const ke = (e, t) => Xo(e, t, fn);
function q(e, t, n) {
  try {
    jn(-1);
    const l = arguments.length;
    return l === 2 ? pe(t) && !J(t) ? cn(t) ? ue(e, null, [t]) : ue(e, t) : ue(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && cn(n) && (n = [n]), ue(e, t, n));
  } finally {
    jn(1);
  }
}
const ra = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ol;
const Vi = typeof window < "u" && window.trustedTypes;
if (Vi)
  try {
    Ol = /* @__PURE__ */ Vi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Xs = Ol ? (e) => Ol.createHTML(e) : (e) => e, aa = "http://www.w3.org/2000/svg", ua = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, Ai = it && /* @__PURE__ */ it.createElement("template"), ca = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const i = t === "svg" ? it.createElementNS(aa, e) : t === "mathml" ? it.createElementNS(ua, e) : n ? it.createElement(e, { is: n }) : it.createElement(e);
    return e === "select" && l && l.multiple != null && i.setAttribute("multiple", l.multiple), i;
  },
  createText: (e) => it.createTextNode(e),
  createComment: (e) => it.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => it.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, l, i, s) {
    const o = n ? n.previousSibling : t.lastChild;
    if (i && (i === s || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === s || !(i = i.nextSibling)); )
        ;
    else {
      Ai.innerHTML = Xs(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Ai.content;
      if (l === "svg" || l === "mathml") {
        const a = r.firstChild;
        for (; a.firstChild; )
          r.appendChild(a.firstChild);
        r.removeChild(a);
      }
      t.insertBefore(r, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, fa = Symbol("_vtc");
function da(e, t, n) {
  const l = e[fa];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ln = Symbol("_vod"), Qs = Symbol("_vsh"), ha = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Ln] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Jt(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), Jt(e, !0), l.enter(e)) : l.leave(e, () => {
      Jt(e, !1);
    }) : Jt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Jt(e, t);
  }
};
function Jt(e, t) {
  e.style.display = t ? e[Ln] : "none", e[Qs] = !t;
}
const va = Symbol(""), ma = /(?:^|;)\s*display\s*:/;
function pa(e, t, n) {
  const l = e.style, i = Se(n);
  let s = !1;
  if (n && !i) {
    if (t)
      if (Se(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && An(l, r, "");
        }
      else
        for (const o in t)
          n[o] == null && An(l, o, "");
    for (const o in n)
      o === "display" && (s = !0), An(l, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = l[va];
      o && (n += ";" + o), l.cssText = n, s = ma.test(n);
    }
  } else t && e.removeAttribute("style");
  Ln in e && (e[Ln] = s ? l.display : "", e[Qs] && (l.display = "none"));
}
const Ei = /\s*!important$/;
function An(e, t, n) {
  if (J(n))
    n.forEach((l) => An(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = ga(e, t);
    Ei.test(n) ? e.setProperty(
      vt(l),
      n.replace(Ei, ""),
      "important"
    ) : e[l] = n;
  }
}
const Mi = ["Webkit", "Moz", "ms"], pl = {};
function ga(e, t) {
  const n = pl[t];
  if (n)
    return n;
  let l = ct(t);
  if (l !== "filter" && l in e)
    return pl[t] = l;
  l = Qi(l);
  for (let i = 0; i < Mi.length; i++) {
    const s = Mi[i] + l;
    if (s in e)
      return pl[t] = s;
  }
  return t;
}
const Oi = "http://www.w3.org/1999/xlink";
function Ii(e, t, n, l, i, s = wo(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Oi, t.slice(6, t.length)) : e.setAttributeNS(Oi, t, n) : n == null || s && !ts(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : ze(n) ? String(n) : n
  );
}
function Ui(e, t, n, l, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Xs(n) : n);
    return;
  }
  const s = e.tagName;
  if (t === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    const r = s === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const r = typeof e[t];
    r === "boolean" ? n = ts(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function rt(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function ba(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Ri = Symbol("_vei");
function ya(e, t, n, l, i = null) {
  const s = e[Ri] || (e[Ri] = {}), o = s[t];
  if (l && o)
    o.value = l;
  else {
    const [r, a] = xa(t);
    if (l) {
      const u = s[t] = Sa(
        l,
        i
      );
      rt(e, r, u, a);
    } else o && (ba(e, r, o, a), s[t] = void 0);
  }
}
const Di = /(?:Once|Passive|Capture)$/;
function xa(e) {
  let t;
  if (Di.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Di); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : vt(e.slice(2)), t];
}
let gl = 0;
const ka = /* @__PURE__ */ Promise.resolve(), wa = () => gl || (ka.then(() => gl = 0), gl = Date.now());
function Sa(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    tt(
      Ca(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = wa(), n;
}
function Ca(e, t) {
  if (J(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (i) => !i._stopped && l && l(i)
    );
  } else
    return t;
}
const Fi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ta = (e, t, n, l, i, s) => {
  const o = i === "svg";
  t === "class" ? da(e, l, o) : t === "style" ? pa(e, n, l) : Wn(t) ? _l(t) || ya(e, t, n, l, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : $a(e, t, l, o)) ? (Ui(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ii(e, t, l, o, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Se(l)) ? Ui(e, ct(t), l, s, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Ii(e, t, l, o));
};
function $a(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Fi(t) && ne(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Fi(t) && Se(n) ? !1 : t in e;
}
const kt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return J(t) ? (n) => Tn(t, n) : t;
};
function Pa(e) {
  e.target.composing = !0;
}
function _i(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ke = Symbol("_assign"), Ce = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, i) {
    e[Ke] = kt(i);
    const s = l || i.props && i.props.type === "number";
    rt(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let r = e.value;
      n && (r = r.trim()), s && (r = Mn(r)), e[Ke](r);
    }), n && rt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (rt(e, "compositionstart", Pa), rt(e, "compositionend", _i), rt(e, "change", _i));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: i, number: s } }, o) {
    if (e[Ke] = kt(o), e.composing) return;
    const r = (s || e.type === "number") && !/^0\d/.test(e.value) ? Mn(e.value) : e.value, a = t ?? "";
    r !== a && (document.activeElement === e && e.type !== "range" && (l && t === n || i && e.value.trim() === a) || (e.value = a));
  }
}, Bn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ke] = kt(n), rt(e, "change", () => {
      const l = e._modelValue, i = Bt(e), s = e.checked, o = e[Ke];
      if (J(l)) {
        const r = Bl(l, i), a = r !== -1;
        if (s && !a)
          o(l.concat(i));
        else if (!s && a) {
          const u = [...l];
          u.splice(r, 1), o(u);
        }
      } else if (Ht(l)) {
        const r = new Set(l);
        s ? r.add(i) : r.delete(i), o(r);
      } else
        o(to(e, s));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ji,
  beforeUpdate(e, t, n) {
    e[Ke] = kt(n), ji(e, t, n);
  }
};
function ji(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let i;
  if (J(t))
    i = Bl(t, l.props.value) > -1;
  else if (Ht(t))
    i = t.has(l.props.value);
  else {
    if (t === n) return;
    i = Vt(t, to(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const eo = {
  created(e, { value: t }, n) {
    e.checked = Vt(t, n.props.value), e[Ke] = kt(n), rt(e, "change", () => {
      e[Ke](Bt(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Ke] = kt(l), t !== n && (e.checked = Vt(t, l.props.value));
  }
}, Be = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const i = Ht(t);
    rt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? Mn(Bt(o)) : Bt(o)
      );
      e[Ke](
        e.multiple ? i ? new Set(s) : s : s[0]
      ), e._assigning = !0, Xn(() => {
        e._assigning = !1;
      });
    }), e[Ke] = kt(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Ni(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Ke] = kt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Ni(e, t);
  }
};
function Ni(e, t) {
  const n = e.multiple, l = J(t);
  if (!(n && !l && !Ht(t))) {
    for (let i = 0, s = e.options.length; i < s; i++) {
      const o = e.options[i], r = Bt(o);
      if (n)
        if (l) {
          const a = typeof r;
          a === "string" || a === "number" ? o.selected = t.some((u) => String(u) === String(r)) : o.selected = Bl(t, r) > -1;
        } else
          o.selected = t.has(r);
      else if (Vt(Bt(o), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Bt(e) {
  return "_value" in e ? e._value : e.value;
}
function to(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Va = {
  created(e, t, n) {
    Sn(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Sn(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    Sn(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    Sn(e, t, n, l, "updated");
  }
};
function Aa(e, t) {
  switch (e) {
    case "SELECT":
      return Be;
    case "TEXTAREA":
      return Ce;
    default:
      switch (t) {
        case "checkbox":
          return Bn;
        case "radio":
          return eo;
        default:
          return Ce;
      }
  }
}
function Sn(e, t, n, l, i) {
  const o = Aa(
    e.tagName,
    n.props && n.props.type
  )[i];
  o && o(e, t, n, l);
}
const Ea = ["ctrl", "shift", "alt", "meta"], Ma = {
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
  exact: (e, t) => Ea.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ee = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((i, ...s) => {
    for (let o = 0; o < t.length; o++) {
      const r = Ma[t[o]];
      if (r && r(i, t)) return;
    }
    return e(i, ...s);
  }));
}, Oa = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Il = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((i) => {
    if (!("key" in i))
      return;
    const s = vt(i.key);
    if (t.some(
      (o) => o === s || Oa[o] === s
    ))
      return e(i);
  }));
}, Ia = /* @__PURE__ */ $e({ patchProp: Ta }, ca);
let Li;
function Ua() {
  return Li || (Li = Rr(Ia));
}
const Ra = ((...e) => {
  const t = Ua().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const i = Fa(l);
    if (!i) return;
    const s = t._component;
    !ne(s) && !s.render && !s.template && (s.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Da(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Da(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Fa(e) {
  return Se(e) ? document.querySelector(e) : e;
}
const _a = ["aria-labelledby"], ja = { class: "between" }, Na = ["id"], no = {
  __name: "Overlay",
  props: /* @__PURE__ */ Nt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = pn(e, "modelValue"), n = L(), l = Qn();
    return ut(
      [t, n],
      ([i, s]) => {
        s && (i ? s.showModal() : s.close());
      },
      { flush: "post" }
    ), (i, s) => (y(), w("dialog", {
      ref_key: "el",
      ref: n,
      class: hn(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": xe(l),
      onClose: s[1] || (s[1] = (o) => t.value = !1),
      onClick: s[2] || (s[2] = Ee((o) => n.value.close(), ["self"]))
    }, [
      b("div", null, [
        b("div", ja, [
          b("h2", { id: xe(l) }, k(e.title), 9, Na),
          b("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = (o) => n.value.close())
          }, " × ")
        ]),
        Es(i.$slots, "default")
      ])
    ], 42, _a));
  }
}, La = { class: "ck-field" }, Ba = ["for"], Ha = ["id", "aria-describedby", "aria-invalid"], Ka = ["value"], qa = ["id", "aria-describedby", "aria-invalid"], Wa = ["id", "aria-describedby", "aria-invalid"], za = ["id"], Ga = { key: 0 }, qe = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Nt({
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
    const t = pn(e, "modelValue"), n = Qn();
    return (l, i) => (y(), w("div", La, [
      b("label", { for: xe(n) }, k(e.label), 9, Ba),
      e.options ? re((y(), w("select", jt({ key: 0 }, l.$attrs, {
        id: xe(n),
        "onUpdate:modelValue": i[0] || (i[0] = (s) => t.value = s),
        "aria-describedby": xe(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (y(!0), w(z, null, fe(e.options, (s) => (y(), w("option", {
          key: s,
          value: s
        }, k(s), 9, Ka))), 128))
      ], 16, Ha)), [
        [Be, t.value]
      ]) : e.multiline ? re((y(), w("textarea", jt({ key: 1 }, l.$attrs, {
        id: xe(n),
        "onUpdate:modelValue": i[1] || (i[1] = (s) => t.value = s),
        "aria-describedby": xe(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, qa)), [
        [Ce, t.value]
      ]) : re((y(), w("input", jt({ key: 2 }, l.$attrs, {
        id: xe(n),
        "onUpdate:modelValue": i[2] || (i[2] = (s) => t.value = s),
        "aria-describedby": xe(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Wa)), [
        [Va, t.value]
      ]),
      b("small", {
        id: xe(n) + "-hint",
        "aria-live": "polite"
      }, [
        ie(k(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (y(), w("span", Ga, k(String(t.value ?? "").length) + " از " + k(l.$attrs.maxlength) + " نویسه", 1)) : X("", !0)
      ], 8, za)
    ]));
  }
}), Ja = { class: "ck-choice" }, Ya = ["value"], Za = ["indeterminate", "role"], En = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Nt({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = pn(e, "modelValue");
    return (n, l) => (y(), w("label", Ja, [
      e.kind === "radio" ? re((y(), w("input", jt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
        value: e.option
      }, n.$attrs), null, 16, Ya)), [
        [eo, t.value]
      ]) : re((y(), w("input", jt({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, Za)), [
        [Bn, t.value]
      ]),
      Es(n.$slots, "default")
    ]));
  }
}), Xa = { class: "library" }, Qa = { class: "media-space" }, eu = ["max", "value", "aria-label"], tu = ["accept"], nu = ["disabled"], lu = { value: "" }, iu = ["disabled"], su = {
  key: 0,
  role: "alert"
}, ou = { role: "status" }, ru = { class: "media-cards" }, au = ["onClick"], uu = ["src", "alt"], cu = { key: 1 }, fu = { key: 1 }, du = {
  key: 2,
  class: "pair"
}, hu = ["disabled"], vu = ["disabled"], mu = ["src", "alt"], pu = ["href"], gu = {
  key: 1,
  role: "alert"
}, bu = ["disabled"], yu = ["disabled"], lo = /* @__PURE__ */ mn({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = L([]), i = L([]), s = L(0), o = L(0), r = L(0), a = L(0), u = L(""), c = L(""), v = L(!1), g = L(!1), x = L(""), E = L(""), U = L(!1), _ = L(), R = L(), W = L(""), H = L(!!e.picker), D = (C) => "/media/library/" + C;
    function Y(C) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        C >= 1073741824 ? C / 1073741824 : C >= 1048576 ? C / 1048576 : C / 1024
      ) + (C >= 1073741824 ? " GiB" : C >= 1048576 ? " MiB" : " KiB");
    }
    async function te(C, P = "GET", I) {
      const F = await fetch("/api/v1/media" + C, {
        method: P,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": I instanceof File ? "application/octet-stream" : "application/json"
        },
        body: I,
        cache: "no-store"
      });
      if (!F.ok) throw F.status;
      if (F.status !== 204) return F.json();
    }
    async function Q(C) {
      if (!g.value) {
        g.value = !0, x.value = "", E.value = "";
        try {
          await C();
        } catch (P) {
          const I = {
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
          x.value = I[Number(P)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          g.value = !1;
        }
      }
    }
    async function le(C = 0) {
      const P = await te(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: v.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(C)
        })
      );
      l.value = P.files, i.value = P.folders, s.value = P.used, o.value = P.quota, r.value = P.total, a.value = C;
    }
    tl(() => Q(() => le()));
    function ce() {
      var P, I;
      const C = (I = (P = R.value) == null ? void 0 : P.files) == null ? void 0 : I[0];
      C && Q(async () => {
        const F = await te(
          "?" + new URLSearchParams({
            name: C.name,
            imageOnly: String(!!e.picker),
            public: String(H.value),
            folder: W.value
          }),
          "POST",
          C
        );
        u.value = "", c.value = "", v.value = !1, R.value.value = "", await le(), E.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + F.name, e.picker && F.thumbnail && n("pick", F.id);
      });
    }
    function ge(C) {
      x.value = "", _.value = { ...C }, U.value = !0;
    }
    function we(C = !1) {
      const P = _.value;
      C && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + P.name) || Q(async () => {
        await te(
          "/" + P.id,
          C ? "DELETE" : "PUT",
          JSON.stringify({
            name: P.name,
            folder: P.folder,
            public: P.public,
            alt: P.alt,
            revision: P.revision
          })
        ), U.value = !1, await le(), E.value = e.t("انجام شد.", "Done.");
      });
    }
    return (C, P) => (y(), w("div", Xa, [
      b("div", Qa, [
        b("strong", null, k(e.t("فضای مصرف‌شده", "Storage used")), 1),
        b("bdi", null, k(Y(s.value)) + " / " + k(Y(o.value)), 1),
        b("progress", {
          max: o.value || 1,
          value: s.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, eu)
      ]),
      b("form", {
        class: "media-tools",
        onSubmit: Ee(ce, ["prevent"])
      }, [
        b("label", null, [
          ie(k(e.t("فایل", "File")), 1),
          b("input", {
            ref_key: "input",
            ref: R,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, tu)
        ]),
        ue(qe, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: W.value,
          "onUpdate:modelValue": P[0] || (P[0] = (I) => W.value = I),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? X("", !0) : (y(), xt(En, {
          key: 0,
          kind: "switch",
          modelValue: H.value,
          "onUpdate:modelValue": P[1] || (P[1] = (I) => H.value = I)
        }, {
          default: $t(() => [
            ie(k(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        b("button", { disabled: g.value }, k(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, nu)
      ], 32),
      b("small", null, k(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      b("form", {
        class: "media-tools",
        onSubmit: P[5] || (P[5] = Ee((I) => Q(() => le()), ["prevent"]))
      }, [
        ue(qe, {
          modelValue: u.value,
          "onUpdate:modelValue": P[2] || (P[2] = (I) => u.value = I),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        b("label", null, [
          ie(k(e.t("پوشه", "Folder")), 1),
          re(b("select", {
            "onUpdate:modelValue": P[3] || (P[3] = (I) => c.value = I)
          }, [
            b("option", lu, k(e.t("همه", "All")), 1),
            (y(!0), w(z, null, fe(i.value, (I) => (y(), w("option", { key: I }, k(I), 1))), 128))
          ], 512), [
            [Be, c.value]
          ])
        ]),
        ue(En, {
          modelValue: v.value,
          "onUpdate:modelValue": P[4] || (P[4] = (I) => v.value = I)
        }, {
          default: $t(() => [
            ie(k(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        b("button", { disabled: g.value }, k(e.t("جست‌وجو در رسانه", "Find media")), 9, iu)
      ], 32),
      x.value && !U.value ? (y(), w("p", su, k(x.value), 1)) : X("", !0),
      b("p", ou, k(g.value ? e.t("در حال پردازش…", "Working…") : E.value), 1),
      b("div", ru, [
        (y(!0), w(z, null, fe(l.value, (I) => (y(), w("button", {
          key: I.id,
          type: "button",
          class: "asset",
          onClick: (F) => e.picker ? n("pick", I.id) : ge(I)
        }, [
          I.thumbnail ? (y(), w("img", {
            key: 0,
            src: D(I.id) + "?thumb=1",
            alt: I.alt,
            loading: "lazy"
          }, null, 8, uu)) : (y(), w("bdi", cu, k(I.mime), 1)),
          P[15] || (P[15] = ie()),
          b("bdi", null, k(I.name), 1),
          b("small", null, k(I.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + k(Y(I.size + I.thumbnail)) + " · " + k(I.references) + " " + k(e.t("ارجاع", "links")), 1)
        ], 8, au))), 128))
      ]),
      !r.value && !g.value ? (y(), w("p", fu, k(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : X("", !0),
      r.value > 30 ? (y(), w("div", du, [
        b("button", {
          type: "button",
          disabled: !a.value,
          onClick: P[6] || (P[6] = (I) => Q(() => le(a.value - 30)))
        }, k(e.t("قبلی", "Previous")), 9, hu),
        b("button", {
          type: "button",
          disabled: a.value + 30 >= r.value,
          onClick: P[7] || (P[7] = (I) => Q(() => le(a.value + 30)))
        }, k(e.t("بعدی", "Next")), 9, vu)
      ])) : X("", !0),
      ue(no, {
        modelValue: U.value,
        "onUpdate:modelValue": P[14] || (P[14] = (I) => U.value = I),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: $t(() => [
          _.value ? (y(), w("form", {
            key: 0,
            onSubmit: P[13] || (P[13] = Ee((I) => we(), ["prevent"]))
          }, [
            b("bdi", null, k(_.value.id), 1),
            _.value.thumbnail ? (y(), w("img", {
              key: 0,
              src: D(_.value.id) + "?thumb=1",
              alt: _.value.alt
            }, null, 8, mu)) : X("", !0),
            ue(qe, {
              required: "",
              modelValue: _.value.name,
              "onUpdate:modelValue": P[8] || (P[8] = (I) => _.value.name = I),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: _.value.folder,
              "onUpdate:modelValue": P[9] || (P[9] = (I) => _.value.folder = I),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: _.value.alt,
              "onUpdate:modelValue": P[10] || (P[10] = (I) => _.value.alt = I),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            ue(En, {
              modelValue: _.value.public,
              "onUpdate:modelValue": P[11] || (P[11] = (I) => _.value.public = I),
              disabled: !!_.value.references
            }, {
              default: $t(() => [
                ie(k(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            b("a", {
              href: D(_.value.id) + "?download=1"
            }, k(e.t("دریافت فایل", "Download")), 9, pu),
            x.value ? (y(), w("p", gu, k(x.value), 1)) : X("", !0),
            b("button", { disabled: g.value }, k(e.t("ذخیرهٔ فایل", "Save file")), 9, bu),
            b("button", {
              class: "link",
              type: "button",
              disabled: g.value || !!_.value.references,
              onClick: P[12] || (P[12] = (I) => we(!0))
            }, k(e.t("حذف فایل", "Delete file")), 9, yu)
          ], 32)) : X("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Hn = /* @__PURE__ */ mn({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = L(!1), l = t;
    return (i, s) => (y(), w(z, null, [
      b("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => n.value = !0)
      }, k(e.label), 1),
      (y(), xt(or, { to: "body" }, [
        ue(no, {
          modelValue: n.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => n.value = o),
          title: e.label
        }, {
          default: $t(() => [
            n.value ? (y(), xt(lo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                l("pick", o), n.value = !1;
              })
            }, null, 8, ["t"])) : X("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64));
  }
}), bt = 864e5, xu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), ku = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ot = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function sl(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    xu.formatToParts(e * bt).map((i) => [i.type, Number(i.value)])
  );
  return { year: l, month: t, date: n };
}
const Ul = (e) => new Date(e * bt).toISOString().slice(0, 10), Cn = (e) => Date.parse(e + "T00:00:00Z") / bt;
function bl() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / bt;
}
function wu(e) {
  const { year: t, month: n, date: l } = sl(e);
  return Ot(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function ol(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / bt;
  return n - sl(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Bi = ol(1200), Hi = ol(1600) - 1, yl = (e) => (e % 7 + 12) % 7;
function io(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Su(e) {
  const t = io(e);
  if (!t) return null;
  const [n, l, i] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || i < 1 || i > 31) return null;
  const s = ol(n, l) + i - 1;
  return sl(s).month === l ? s : null;
}
const Cu = { months: ku, parts: sl, start: ol, display: wu, parse: Su }, so = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * bt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / bt;
  },
  display(e) {
    return Ot(Ul(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = io(e);
    if (!t) return null;
    const [n, l, i] = t;
    if (n < 1e3 || l < 1 || l > 12 || i < 1 || i > 31) return null;
    const s = Date.UTC(n, l - 1, i) / bt;
    return so.parts(s).month === l ? s : null;
  }
}, Tu = { class: "ck-field" }, $u = ["for"], Pu = { class: "ck-date" }, Vu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Au = ["aria-label", "disabled"], Eu = ["id"], Mu = ["aria-label"], Ou = { class: "between" }, Iu = { class: "ck-month" }, Uu = ["disabled"], Ru = ["value"], Du = ["value", "disabled"], Fu = ["value"], _u = ["value"], ju = ["disabled"], Nu = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Lu = { class: "ck-actions" }, Bu = ["disabled"], Hu = {
  __name: "DatePicker",
  props: /* @__PURE__ */ Nt({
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
    const t = e, n = ke(
      () => t.calendar === "gregory" ? so : Cu
    ), l = (d) => n.value.parts(d), i = (d, p) => n.value.start(d, p), s = (d) => n.value.display(d), o = (d) => n.value.parse(d), r = ke(() => n.value.months), a = pn(e, "modelValue"), u = Qn(), c = L(), v = L(), g = L(""), x = L(""), E = L(bl()), U = L(bl()), _ = ke(
      () => t.min ? Math.max(Bi, Cn(t.min)) : Bi
    ), R = ke(
      () => t.max ? Math.min(Hi, Cn(t.max)) : Hi
    ), W = ke(() => a.value ? Cn(a.value) : null), H = ke(() => l(E.value)), D = ke(() => i(H.value.year, H.value.month)), Y = ke(
      () => H.value.month === 12 ? i(H.value.year + 1) : i(H.value.year, H.value.month + 1)
    ), te = ke(
      () => Array.from(
        { length: Math.max(0, l(R.value).year - l(_.value).year + 1) },
        (d, p) => l(_.value).year + p
      )
    );
    function Q(d) {
      return d >= _.value && d <= R.value;
    }
    function le(d = "") {
      var p;
      x.value = d, (p = v.value) == null || p.setCustomValidity(d);
    }
    function ce(d) {
      le(
        d == null ? g.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : Q(d) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ut(
      [a, v, n],
      ([d]) => {
        const p = d ? Cn(d) : null;
        g.value = p === null ? "" : Number.isFinite(p) ? s(p) : d, d ? ce(p) : le();
      },
      { immediate: !0 }
    ), ut([_, R], () => ce(o(g.value)));
    function ge() {
      const d = o(g.value);
      ce(d), x.value || (a.value = d === null ? "" : Ul(d), d !== null && (g.value = s(d)));
    }
    function we(d) {
      Q(d) && (a.value = Ul(d), g.value = s(d), le(), c.value.close());
    }
    function C() {
      g.value = "", a.value = "", le(), c.value.close(), v.value.focus();
    }
    function P(d, p = !0) {
      E.value = Math.max(_.value, Math.min(R.value, d)), p && Xn(() => {
        var T;
        return (T = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : T.focus();
      });
    }
    function I() {
      U.value = bl(), c.value.showModal(), P(Number.isFinite(W.value) ? W.value : U.value);
    }
    function F(d, p, T = !1) {
      const se = p === 12 ? i(d + 1) : i(d, p + 1);
      P(Math.min(i(d, p) + H.value.date - 1, se - 1), T);
    }
    function A(d, p = !1) {
      const { year: T, month: se } = l(d > 0 ? Y.value : D.value - 1);
      F(T, se, p);
    }
    function m(d) {
      const p = E.value, T = getComputedStyle(c.value).direction === "rtl", se = {
        ArrowLeft: T ? 1 : -1,
        ArrowRight: T ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -yl(p),
        End: 6 - yl(p)
      }[d.key];
      if (se !== void 0) P(p + se);
      else if (["PageUp", "PageDown"].includes(d.key)) {
        const Me = d.key === "PageUp" ? -1 : 1;
        d.shiftKey ? F(H.value.year + Me, H.value.month, !0) : A(Me, !0);
      } else return;
      d.preventDefault();
    }
    return (d, p) => (y(), w("div", Tu, [
      b("label", { for: xe(u) }, k(e.label), 9, $u),
      b("div", Pu, [
        re(b("input", {
          ref_key: "input",
          ref: v,
          id: xe(u),
          "onUpdate:modelValue": p[0] || (p[0] = (T) => g.value = T),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!x.value,
          "aria-describedby": xe(u) + "hint",
          onInput: p[1] || (p[1] = (T) => le()),
          onInvalid: p[2] || (p[2] = (T) => ce(o(g.value))),
          onBlur: ge,
          onKeydown: [
            Il(Ee(ge, ["prevent"]), ["enter"]),
            Il(Ee(I, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Vu), [
          [Ce, g.value]
        ]),
        b("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > R.value,
          onClick: I
        }, [...p[10] || (p[10] = [
          b("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            b("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            b("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Au)
      ]),
      b("small", {
        id: xe(u) + "hint",
        "aria-live": "polite",
        class: hn({ "ck-error": x.value })
      }, k(x.value || "سال / ماه / روز"), 11, Eu),
      b("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: p[9] || (p[9] = Ee((T) => c.value.close(), ["self"]))
      }, [
        b("div", null, [
          b("div", Ou, [
            b("strong", null, k(e.label), 1),
            b("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: p[3] || (p[3] = (T) => c.value.close())
            }, " × ")
          ]),
          b("div", Iu, [
            b("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: D.value <= _.value,
              onClick: p[4] || (p[4] = (T) => A(-1))
            }, " ‹ ", 8, Uu),
            b("select", {
              "aria-label": "ماه",
              value: H.value.month,
              onChange: p[5] || (p[5] = (T) => F(H.value.year, +T.target.value))
            }, [
              (y(!0), w(z, null, fe(r.value, (T, se) => (y(), w("option", {
                key: T,
                value: se + 1,
                disabled: se + 1 < (H.value.year === l(_.value).year ? l(_.value).month : 1) || se + 1 > (H.value.year === l(R.value).year ? l(R.value).month : 12)
              }, k(T), 9, Du))), 128))
            ], 40, Ru),
            b("select", {
              "aria-label": "سال",
              value: H.value.year,
              onChange: p[6] || (p[6] = (T) => F(+T.target.value, H.value.month))
            }, [
              (y(!0), w(z, null, fe(te.value, (T) => (y(), w("option", {
                key: T,
                value: T
              }, k(xe(Ot)(T)), 9, _u))), 128))
            ], 40, Fu),
            b("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: Y.value > R.value,
              onClick: p[7] || (p[7] = (T) => A(1))
            }, " › ", 8, ju)
          ]),
          b("div", {
            class: "ck-grid",
            onKeydown: m
          }, [
            (y(), w(z, null, fe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (T) => b("small", { key: T }, k(T), 1)), 64)),
            (y(!0), w(z, null, fe(xe(yl)(D.value), (T) => (y(), w("span", {
              key: "pad" + T
            }))), 128)),
            (y(!0), w(z, null, fe(Y.value - D.value, (T) => (y(), w("button", {
              type: "button",
              key: T,
              "aria-label": xe(Ot)(T) + " " + r.value[H.value.month - 1] + " " + xe(Ot)(H.value.year),
              tabindex: D.value + T - 1 === E.value ? 0 : -1,
              disabled: !Q(D.value + T - 1),
              "aria-current": D.value + T - 1 === U.value ? "date" : void 0,
              "aria-pressed": D.value + T - 1 === W.value,
              onClick: (se) => we(D.value + T - 1)
            }, k(xe(Ot)(T)), 9, Nu))), 128))
          ], 32),
          b("div", Lu, [
            b("button", {
              type: "button",
              disabled: !Q(U.value),
              onClick: p[8] || (p[8] = (T) => we(U.value))
            }, " امروز", 8, Bu),
            e.required ? X("", !0) : (y(), w("button", {
              key: 0,
              type: "button",
              onClick: C
            }, " پاک کردن "))
          ])
        ])
      ], 8, Mu)
    ]));
  }
};
function Ki(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Ku = ["for"], qu = { class: "ck-entry" }, Wu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], zu = ["disabled"], Gu = ["aria-label", "disabled"], Ju = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Yu = ["role", "aria-label"], Zu = { key: 0 }, Xu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Qu = { "aria-hidden": "true" }, ec = {
  key: 0,
  role: "status"
}, tc = {
  key: 0,
  class: "ck-chips"
}, nc = ["disabled", "aria-label", "onClick"], lc = {
  key: 1,
  "aria-live": "polite"
}, ic = {
  __name: "ComboBox",
  props: /* @__PURE__ */ Nt({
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
  emits: /* @__PURE__ */ Nt(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = pn(e, "modelValue"), i = t, s = Qn(), o = L(), r = L(), a = L(!1), u = L(""), c = L(-1), v = ke(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), g = ke(
      () => n.options.map(
        (C) => typeof C == "string" ? { value: C, label: C } : C
      )
    ), x = ke(
      () => new Map(g.value.map((C) => [C.value, C.label]))
    ), E = ke(
      () => g.value.map((C) => {
        const P = n.grouped ? C.group || "سایر" : "";
        return {
          item: C,
          key: P,
          term: Ki(C.label + " " + P + " " + (C.keywords || ""))
        };
      })
    ), U = ke(() => {
      const C = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const P = Ki(u.value);
      for (const { item: F, key: A, term: m } of E.value)
        m.includes(P) && (C.has(A) || C.set(A, []), C.get(A).push(F));
      let I = 0;
      return Array.from(C, ([F, A]) => ({
        name: F,
        rows: A.map((m) => ({ ...m, index: I++ }))
      }));
    }), _ = ke(() => U.value.flatMap((C) => C.rows)), R = (C) => v.value.includes(C.value), W = (C) => C.disabled || !R(C) && n.multiple && n.max != null && v.value.length >= n.max, H = ke(() => _.value.filter((C) => !W(C)));
    function D(C) {
      c.value = C, Xn(
        () => {
          var P, I;
          return (I = (P = o.value) == null ? void 0 : P.querySelector('[data-active="true"]')) == null ? void 0 : I.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function Y() {
      var C;
      D(((C = H.value.find(R) || H.value[0]) == null ? void 0 : C.index) ?? -1);
    }
    ut(H, () => {
      a.value && Y();
    }), ut(u, (C) => i("search", C)), ut(
      () => n.disabled,
      (C) => {
        C && Q();
      }
    );
    function te() {
      n.disabled || a.value || (a.value = !0, Y());
    }
    function Q() {
      a.value = !1, u.value = "", c.value = -1;
    }
    function le(C) {
      l.value = v.value.filter((P) => P !== C), r.value.focus();
    }
    function ce(C) {
      !C || W(C) || (n.multiple ? (R(C) ? le(C.value) : l.value = [...v.value, C.value], u.value = "") : (l.value = C.value, Q()), r.value.focus());
    }
    function ge(C) {
      if (C.isComposing) return;
      if (C.key === "Backspace" && n.multiple && !u.value && v.value.length) {
        C.preventDefault(), le(v.value.at(-1));
        return;
      }
      if (C.key === "Escape" && a.value) {
        C.preventDefault(), C.stopPropagation(), Q();
        return;
      }
      if (C.key === "Tab") {
        Q();
        return;
      }
      if (C.key === "Enter" || !n.searchable && C.key === " ") {
        C.preventDefault(), a.value ? ce(_.value[c.value]) : te();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(C.key) || n.searchable && ["Home", "End"].includes(C.key) && u.value)
        return;
      C.preventDefault();
      const P = H.value, I = a.value;
      if (te(), !P.length) return;
      const F = P.findIndex((m) => m.index === c.value), A = C.key === "Home" ? 0 : C.key === "End" ? P.length - 1 : I ? (F + (C.key === "ArrowDown" ? 1 : -1) + P.length) % P.length : C.key === "ArrowUp" ? P.length - 1 : Math.max(F, 0);
      D(P[A].index);
    }
    function we(C) {
      o.value.contains(C.target) || Q();
    }
    return tl(() => document.addEventListener("pointerdown", we)), Xl(() => document.removeEventListener("pointerdown", we)), (C, P) => (y(), w("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: P[5] || (P[5] = (I) => {
        o.value.contains(I.relatedTarget) || Q();
      })
    }, [
      b("label", { for: xe(s) }, k(e.label), 9, Ku),
      b("div", qu, [
        b("input", {
          role: "combobox",
          id: xe(s),
          "aria-expanded": a.value,
          "aria-controls": xe(s) + "-list",
          "aria-activedescendant": a.value && c.value >= 0 ? xe(s) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value ? u.value : e.multiple ? "" : x.value.get(l.value) ?? l.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ge,
          onClick: te,
          onInput: P[0] || (P[0] = (I) => {
            te(), u.value = I.target.value;
          })
        }, null, 40, Wu),
        e.clearable && v.value.length ? (y(), w("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: P[1] || (P[1] = (I) => {
            l.value = e.multiple ? [] : null, Q(), r.value.focus();
          })
        }, " × ", 8, zu)) : X("", !0),
        b("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: P[2] || (P[2] = Ee(() => {
          }, ["prevent"])),
          onClick: P[3] || (P[3] = (I) => {
            r.value.focus(), a.value ? Q() : te();
          })
        }, " ⌄ ", 40, Gu)
      ]),
      re(b("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: xe(s) + "-list",
        onMousedown: P[4] || (P[4] = Ee(() => {
        }, ["prevent"]))
      }, [
        (y(!0), w(z, null, fe(U.value, (I) => (y(), w("div", {
          key: I.name,
          role: I.name ? "group" : void 0,
          "aria-label": I.name || void 0
        }, [
          I.name ? (y(), w("strong", Zu, k(I.name), 1)) : X("", !0),
          (y(!0), w(z, null, fe(I.rows, (F) => (y(), w("div", {
            key: F.value,
            role: "option",
            id: xe(s) + "-opt" + F.index,
            "aria-selected": R(F),
            "aria-disabled": !!W(F),
            "data-active": c.value === F.index,
            onClick: (A) => ce(F)
          }, [
            ie(k(F.label), 1),
            b("span", Qu, k(R(F) ? "✓" : ""), 1)
          ], 8, Xu))), 128))
        ], 8, Yu))), 128)),
        _.value.length ? X("", !0) : (y(), w("p", ec, k(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Ju), [
        [ha, a.value]
      ]),
      e.multiple && v.value.length ? (y(), w("div", tc, [
        (y(!0), w(z, null, fe(v.value, (I) => (y(), w("span", {
          class: "pill",
          key: I
        }, [
          ie(k(x.value.get(I) ?? I), 1),
          b("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (x.value.get(I) ?? I),
            onClick: (F) => le(I)
          }, " × ", 8, nc)
        ]))), 128))
      ])) : X("", !0),
      e.multiple && e.max != null ? (y(), w("small", lc, k(v.value.length) + " از " + k(e.max) + " انتخاب شده", 1)) : X("", !0)
    ], 544));
  }
}, sc = ["id"], oc = ["aria-pressed", "onClick"], rc = { class: "pub-grid" }, ac = ["placeholder", "aria-label"], uc = { class: "pub-line" }, cc = { key: 0 }, fc = ["onClick", "aria-pressed"], dc = ["value"], hc = { key: 0 }, vc = { key: 0 }, mc = { key: 2 }, pc = { value: "" }, gc = ["value"], bc = { class: "pub-line" }, yc = ["aria-label"], xc = ["value"], kc = {
  key: 0,
  class: "pub-check"
}, wc = ["onUpdate:modelValue"], Sc = ["value"], Cc = { class: "pub-line" }, Tc = ["src"], $c = ["onClick"], Pc = { key: 6 }, Vc = { class: "pub-line" }, Ac = ["onUpdate:modelValue", "aria-label"], Ec = { class: "pub-check" }, Mc = ["disabled"], Oc = ["href"], Ic = ["disabled"], Uc = {
  role: "status",
  "aria-live": "polite"
}, oo = /* @__PURE__ */ mn({
  __name: "Publishing",
  props: {
    t: { type: Function },
    module: {}
  },
  setup(e) {
    const t = e.module === "navigation", n = "/api/v1/" + e.module, l = {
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
    }, i = {
      header: e.t("بالای سایت", "Header"),
      mobile: e.t("موبایل", "Mobile"),
      account: e.t("حساب", "Account"),
      footer: e.t("پایین سایت", "Footer")
    }, s = L([]), o = L([]), r = L([]), a = L([]), u = L({}), c = L("page"), v = L("header"), g = L(!1), x = L(""), E = L(""), U = L(""), _ = L(""), R = L({}), W = L({}), H = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function D(m) {
      const d = m ? { ...m } : t ? {
        location: v.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: c.value,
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
        ...d
      }, _.value = (d.tags || []).join("، ");
      for (const p of Object.keys(H)) {
        const T = d[p] ? new Date(d[p]) : null, se = T ? new Date(T.getTime() - T.getTimezoneOffset() * 6e4).toISOString() : "";
        R.value[p] = se.slice(0, 10), W.value[p] = se.slice(11, 16) || "00:00";
      }
    }
    D();
    async function Y(m, d = "GET", p) {
      const T = await fetch(m, {
        method: d,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: p ? JSON.stringify(p) : void 0
      });
      if (!T.ok)
        throw new Error(
          T.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : T.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return T.status === 204 ? null : T.json();
    }
    async function te(m) {
      if (!g.value) {
        g.value = !0, x.value = "";
        try {
          await m();
        } catch (d) {
          x.value = d.message;
        } finally {
          g.value = !1;
        }
      }
    }
    async function Q() {
      const [m, d, p] = await Promise.all([
        Y(n),
        Y("/api/v1/catalog/taxonomy"),
        t ? Y("/api/v1/content") : null
      ]);
      s.value = m, r.value = d.terms, o.value = p || m, await le();
    }
    async function le() {
      const m = await Y(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(U.value)
      ), d = a.value.filter(
        (p) => {
          var T;
          return u.value.target === p.id || ((T = u.value.products) == null ? void 0 : T.includes(p.id));
        }
      );
      a.value = [
        ...new Map([...d, ...m].map((p) => [p.id, p])).values()
      ];
    }
    function ce(m) {
      t ? v.value = m : c.value = m, E.value = "", x.value = "", D();
    }
    const ge = ke(
      () => s.value.filter(
        (m) => t ? m.location === v.value : m.kind === c.value
      )
    );
    function we(m, d) {
      const p = [m.title || m.name];
      let T = m.parent;
      for (; T && p.length < 10; ) {
        const se = d.find((Me) => Me.id === T);
        if (!se) break;
        p.unshift(se.title || se.name), T = se.parent;
      }
      return p.join(" / ");
    }
    const C = ke(
      () => (t ? ge.value : s.value.filter((m) => m.kind === "category")).filter(
        (m) => m.id !== u.value.id
      )
    ), P = ke(
      () => ge.value.filter((m) => m.title.includes(E.value)).map((m) => ({ ...m, label: we(m, t ? ge.value : s.value) })).sort((m, d) => m.label.localeCompare(d.label))
    );
    function I(m) {
      const d = m === "product" ? a.value : m === "brand" || m === "category" ? r.value.filter((T) => T.kind === m) : o.value.filter(
        (T) => T.kind === (m === "topic" ? "category" : m)
      ), p = d.map((T) => ({ value: T.id, label: we(T, d) }));
      if (m === "product")
        for (const T of t ? [u.value.target] : u.value.products || [])
          T && !p.some((se) => se.value === T) && p.push({
            value: T,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + T.slice(0, 8)
          });
      return p;
    }
    function F(m = !1) {
      if (!m && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        x.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const d = { ...u.value };
      delete d.label, !(m && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && te(async () => {
        if (!t) {
          d.tags = _.value.split(/[,،]/).map((p) => p.trim()).filter(Boolean);
          for (const p of Object.keys(H))
            d[p] = R.value[p] ? (/* @__PURE__ */ new Date(
              R.value[p] + "T" + (W.value[p] || "00:00")
            )).toISOString() : null;
        }
        await Y(
          n + (d.id ? "/" + d.id : ""),
          m ? "DELETE" : d.id ? "PUT" : "POST",
          m ? { revision: d.revision } : d
        ), D(), await Q(), x.value = m ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function A(m) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[m.kind] + "/" + encodeURIComponent(m.slug);
    }
    return (m, d) => (y(), w("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: d[25] || (d[25] = Ee((p) => p.target.open && te(Q), ["self"]))
    }, [
      b("summary", null, k(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      b("nav", null, [
        (y(!0), w(z, null, fe(t ? i : l, (p, T) => (y(), w("button", {
          "aria-pressed": T === (t ? v.value : c.value),
          onClick: (se) => ce(String(T))
        }, k(p), 9, oc))), 256))
      ]),
      b("div", rc, [
        b("div", null, [
          re(b("input", {
            type: "search",
            "onUpdate:modelValue": d[0] || (d[0] = (p) => E.value = p),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, ac), [
            [Ce, E.value]
          ]),
          b("div", uc, [
            b("button", {
              class: "link",
              onClick: d[1] || (d[1] = (p) => D())
            }, k(e.t("＋ مورد جدید", "New entry")), 1),
            b("button", {
              class: "link",
              onClick: d[2] || (d[2] = (p) => te(Q))
            }, k(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !P.value.length && !g.value ? (y(), w("p", cc, k(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : X("", !0),
          b("ul", null, [
            (y(!0), w(z, null, fe(P.value, (p) => (y(), w("li", {
              key: p.id
            }, [
              b("button", {
                type: "button",
                class: "link",
                onClick: (T) => D(p),
                "aria-pressed": u.value.id === p.id
              }, [
                b("bdi", null, k(p.label), 1),
                b("small", null, k(p.published ? p.start && Date.parse(p.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : p.end && Date.parse(p.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, fc)
            ]))), 128))
          ])
        ]),
        (y(), w("form", {
          onSubmit: d[24] || (d[24] = Ee((p) => F(), ["prevent"])),
          key: u.value.id || c.value + v.value
        }, [
          b("label", null, [
            ie(k(e.t("عنوان", "Title")), 1),
            re(b("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": d[3] || (d[3] = (p) => u.value.title = p),
              dir: "auto"
            }, null, 512), [
              [Ce, u.value.title]
            ])
          ]),
          t ? (y(), w(z, { key: 0 }, [
            b("label", null, [
              ie(k(e.t("نوع مقصد", "Destination type")), 1),
              re(b("select", {
                name: "destination",
                "onUpdate:modelValue": d[4] || (d[4] = (p) => u.value.kind = p),
                onChange: d[5] || (d[5] = (p) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (y(), w(z, null, fe(l, (p, T) => b("option", { value: T }, k(p), 9, dc)), 64))
              ], 544), [
                [Be, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (y(), w("label", hc, [
              ie(k(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              re(b("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": d[6] || (d[6] = (p) => u.value.target = p),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Ce, u.value.target]
              ])
            ])) : X("", !0)
          ], 64)) : (y(), w(z, { key: 1 }, [
            b("label", null, [
              ie(k(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              re(b("input", {
                name: "slug",
                "onUpdate:modelValue": d[7] || (d[7] = (p) => u.value.slug = p),
                dir: "auto"
              }, null, 512), [
                [Ce, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (y(), w("label", vc, [
              ie(k(e.t("پیوند بنر", "Banner URL")), 1),
              re(b("input", {
                dir: "ltr",
                "onUpdate:modelValue": d[8] || (d[8] = (p) => u.value.link = p)
              }, null, 512), [
                [Ce, u.value.link]
              ])
            ])) : (y(), w(z, { key: 1 }, [
              b("label", null, [
                ie(k(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                re(b("textarea", {
                  "onUpdate:modelValue": d[9] || (d[9] = (p) => u.value.summary = p),
                  rows: "2"
                }, null, 512), [
                  [Ce, u.value.summary]
                ])
              ]),
              b("label", null, [
                ie(k(e.t("متن", "Body")), 1),
                re(b("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": d[10] || (d[10] = (p) => u.value.body = p),
                  rows: "6"
                }, null, 512), [
                  [Ce, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (y(), w(z, { key: 2 }, [
              b("label", null, [
                ie(k(e.t("نویسنده", "Author")), 1),
                re(b("input", {
                  "onUpdate:modelValue": d[11] || (d[11] = (p) => u.value.author = p)
                }, null, 512), [
                  [Ce, u.value.author]
                ])
              ]),
              b("label", null, [
                ie(k(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                re(b("input", {
                  "onUpdate:modelValue": d[12] || (d[12] = (p) => _.value = p)
                }, null, 512), [
                  [Ce, _.value]
                ])
              ])
            ], 64)) : X("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (y(), w("label", mc, [
            ie(k(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            re(b("select", {
              name: "parent",
              "onUpdate:modelValue": d[13] || (d[13] = (p) => u.value.parent = p)
            }, [
              b("option", pc, k(e.t("ریشه", "Root")), 1),
              (y(!0), w(z, null, fe(C.value, (p) => (y(), w("option", {
                value: p.id
              }, k(we(p, C.value)), 9, gc))), 256))
            ], 512), [
              [Be, u.value.parent]
            ])
          ])) : X("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (y(), w(z, { key: 3 }, [
            b("div", bc, [
              re(b("input", {
                "onUpdate:modelValue": d[14] || (d[14] = (p) => U.value = p),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: d[15] || (d[15] = Il(Ee((p) => te(le), ["prevent"]), ["enter"]))
              }, null, 40, yc), [
                [Ce, U.value]
              ]),
              b("button", {
                type: "button",
                class: "link",
                onClick: d[16] || (d[16] = (p) => te(le))
              }, k(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? X("", !0) : (y(), xt(ic, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": d[17] || (d[17] = (p) => u.value.products = p),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: I("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : X("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (y(), w(z, { key: 4 }, [
            b("label", null, [
              ie(k(e.t("مقصد", "Destination")), 1),
              re(b("select", {
                required: "",
                "onUpdate:modelValue": d[18] || (d[18] = (p) => u.value.target = p),
                name: "target"
              }, [
                d[26] || (d[26] = b("option", { value: "" }, "—", -1)),
                (y(!0), w(z, null, fe(I(u.value.kind), (p) => (y(), w("option", {
                  value: p.value
                }, k(p.label), 9, xc))), 256))
              ], 512), [
                [Be, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (y(), w("label", kc, [
              re(b("input", {
                type: "checkbox",
                "onUpdate:modelValue": d[19] || (d[19] = (p) => u.value.auto = p)
              }, null, 512), [
                [Bn, u.value.auto]
              ]),
              ie(k(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : X("", !0)
          ], 64)) : X("", !0),
          !t && c.value === "collection" ? (y(), w(z, { key: 5 }, [
            (y(), w(z, null, fe(["category", "brand"], (p) => b("label", null, [
              ie(k(p === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              re(b("select", {
                "onUpdate:modelValue": (T) => u.value[p] = T
              }, [
                d[27] || (d[27] = b("option", { value: "" }, "—", -1)),
                (y(!0), w(z, null, fe(I(p), (T) => (y(), w("option", {
                  value: T.value
                }, k(T.label), 9, Sc))), 256))
              ], 8, wc), [
                [Be, u.value[p]]
              ])
            ])), 64)),
            b("label", null, [
              ie(k(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              re(b("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": d[20] || (d[20] = (p) => u.value.maxPrice = p)
              }, null, 512), [
                [
                  Ce,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : X("", !0),
          (y(!0), w(z, null, fe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (p) => (y(), w("div", Cc, [
            u.value[p] ? (y(), w("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[p] + "?thumb=1",
              alt: ""
            }, null, 8, Tc)) : X("", !0),
            ue(Hn, {
              t: e.t,
              label: p === "icon" ? e.t("انتخاب آیکون", "Pick icon") : p === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (T) => u.value[p] = T
            }, null, 8, ["t", "label", "onPick"]),
            u.value[p] ? (y(), w("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (T) => u.value[p] = ""
            }, k(e.t("برداشتن", "Remove")), 9, $c)) : X("", !0)
          ]))), 256)),
          b("label", null, [
            ie(k(e.t("ترتیب", "Position")), 1),
            re(b("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": d[21] || (d[21] = (p) => u.value.position = p),
              required: ""
            }, null, 512), [
              [
                Ce,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? X("", !0) : (y(), w("details", Pc, [
            b("summary", null, k(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (y(), w(z, null, fe(H, (p, T) => b("div", Vc, [
              ue(Hu, {
                modelValue: R.value[T],
                "onUpdate:modelValue": (se) => R.value[T] = se,
                label: p,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              re(b("input", {
                type: "time",
                "onUpdate:modelValue": (se) => W.value[T] = se,
                "aria-label": p
              }, null, 8, Ac), [
                [Ce, W.value[T]]
              ])
            ])), 64))
          ])),
          b("label", Ec, [
            re(b("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": d[22] || (d[22] = (p) => u.value.published = p)
            }, null, 512), [
              [Bn, u.value.published]
            ]),
            ie(k(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          b("button", { disabled: g.value }, k(e.t("ذخیره تغییرها", "Save entry")), 9, Mc),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (y(), w("a", {
            key: 7,
            href: A(u.value),
            target: "_blank",
            rel: "noopener"
          }, k(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Oc)) : X("", !0),
          u.value.id ? (y(), w("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: g.value,
            onClick: d[23] || (d[23] = (p) => F(!0))
          }, k(e.t("حذف مورد", "Delete entry")), 9, Ic)) : X("", !0),
          b("p", Uc, k(g.value ? e.t("در حال دریافت…", "Loading…") : x.value), 1)
        ], 32))
      ])
    ], 40, sc));
  }
}), Rc = (e) => () => q(oo, { t: e, module: "content" }), Dc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rc
}, Symbol.toStringTag, { value: "Module" })), Fc = (e) => {
  const t = L(!1);
  return () => q("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? q(lo, { t: e }) : null
  ]);
}, _c = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fc
}, Symbol.toStringTag, { value: "Module" })), jc = (e) => () => q(oo, { t: e, module: "navigation" }), Nc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jc
}, Symbol.toStringTag, { value: "Module" }));
function Lc(e) {
  const t = L(), n = L([]), l = L([]), i = L(""), s = L(), o = L(""), r = L(!1);
  async function a() {
    const v = await fetch("/api/v1/catalog/variants");
    if (!v.ok) throw Error();
    const g = await v.json();
    n.value = g.rows, l.value = g.units;
  }
  a().catch(() => o.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(v) {
    v.preventDefault();
    const g = s.value;
    if (!g || r.value) return;
    const x = new FormData(v.target), E = (_) => x.get(_) === "" ? null : Number(x.get(_)), U = {
      Media: t.value,
      Revision: g.revision,
      Code: x.get("code"),
      Barcode: x.get("barcode") || null,
      IsActive: x.has("active"),
      IsSellable: x.has("sellable"),
      Price: E("price"),
      Stock: E("stock"),
      TaxRate: E("tax"),
      DutyRate: E("duty"),
      PrimaryUnitId: x.get("primary") || null,
      SecondaryUnitId: x.get("secondary") || null,
      UnitsRatio: E("ratio"),
      ConsumerFee: g.item.consumerFee,
      Weight: g.item.weight,
      Volume: g.item.volume
    };
    r.value = !0;
    try {
      const _ = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(U) });
      if (_.status === 409) {
        o.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!_.ok) throw Error();
      await a(), s.value = void 0, o.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      o.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      r.value = !1;
    }
  }
  function c(v) {
    var _;
    const g = v.item, x = (R, W, H, D = "number", Y = {}) => q("label", [R, q("input", { type: D, name: W, value: H, dir: "ltr", min: 0, step: "any", ...Y })]), E = (R, W, H) => q("label", [R, q("select", { name: W, value: (H == null ? void 0 : H.id) || "" }, [q("option", { value: "" }, "—"), ...l.value.map((D) => q("option", { value: D.id }, D.title))])]), U = (R, W, H) => q("label", { class: "check" }, [q("input", { type: "checkbox", name: R, checked: H }), W]);
    return q("form", { key: g.id, onSubmit: u }, [
      q("h2", g.title),
      q("div", { class: "gallery" }, (t.value ?? ((_ = v.images) == null ? void 0 : _.map((R) => R.url)) ?? []).map((R, W, H) => q("div", { key: R }, [
        q("img", { src: R, alt: g.title, width: 72, height: 72 }),
        q("button", { type: "button", class: "link", disabled: W === 0, onClick: () => t.value = [R, ...H.filter((D) => D !== R)] }, e("تصویر اصلی", "Cover")),
        q("button", { type: "button", class: "link", onClick: () => t.value = H.filter((D) => D !== R) }, e("برداشتن", "Remove"))
      ]))),
      q(Hn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (R) => {
        var H;
        const W = t.value ?? ((H = v.images) == null ? void 0 : H.map((D) => D.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...W, "/media/library/" + R]));
      } }),
      q("div", { class: "pair" }, [x(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), x(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      q("div", { class: "pair" }, [x(e("قیمت به ریال", "Price in IRR"), "price", v.price, "number", { required: !0, min: 1, step: 1 }), x(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      q("div", { class: "pair" }, [E(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), E(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      x(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      q("div", { class: "pair" }, [x(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), x(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      q("div", { class: "pair" }, [U("active", e("فعال", "Active"), g.isActive), U("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      q("button", { disabled: r.value }, e("ذخیره تغییرات", "Save changes")),
      q("button", { type: "button", class: "link", onClick: () => {
        s.value = void 0, o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const v = n.value.filter((g) => (g.item.title + " " + g.item.code).toLowerCase().includes(i.value.toLowerCase()));
    return q("aside", { id: "products" }, [
      q("h2", e("مدیریت کالاها", "Manage products")),
      o.value ? q("p", { role: "status" }, o.value) : null,
      s.value ? c(s.value) : q("div", [
        q("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: i.value, onInput: (g) => i.value = g.target.value }),
        q("p", e("تعداد اقلام", "Items") + " · " + v.length),
        ...v.slice(0, 100).map((g) => q("button", { key: g.item.id, class: "variant", onClick: () => {
          t.value = void 0, s.value = g, o.value = "";
        } }, [
          q("strong", g.item.title),
          q("bdi", g.item.code),
          q("span", g.item.isActive && g.item.isSellable ? e("موجودی ", "Stock ") + g.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        v.length > 100 ? q("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const Bc = "after", Hc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lc,
  placement: Bc
}, Symbol.toStringTag, { value: "Module" })), Kc = ["disabled", "aria-pressed", "onClick"], qc = {
  key: 0,
  role: "alert"
}, Wc = {
  key: 1,
  role: "status"
}, zc = ["inert"], Gc = ["aria-pressed", "onClick"], Jc = { key: 0 }, Yc = { value: "" }, Zc = ["disabled", "value"], Xc = {
  key: 1,
  class: "pair"
}, Qc = {
  key: 0,
  class: "tax-asset"
}, ef = {
  key: 1,
  class: "tax-asset"
}, tf = ["value"], nf = { key: 0 }, lf = { key: 1 }, sf = ["aria-pressed", "onClick"], of = { key: 0 }, rf = ["value"], af = { key: 0 }, uf = { key: 1 }, cf = ["value"], ff = ["onUpdate:modelValue"], df = ["value"], hf = ["onUpdate:modelValue", "inputmode"], vf = /* @__PURE__ */ mn({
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
    ], n = [
      ["text", e.t("متن", "Text")],
      ["number", e.t("عدد", "Number")],
      ["choice", e.t("گزینه‌ای", "Choice")],
      ["boolean", e.t("بله یا خیر", "Boolean")]
    ], l = L("category"), i = L([]), s = L([]), o = L(), r = L(""), a = L(!1), u = L(""), c = L(""), v = L(!1), g = L([]), x = L(), E = L(), U = L(""), _ = L(""), R = ke(() => {
      const F = [];
      function A(m, d) {
        for (const p of m) {
          const T = d + p.name;
          F.push({ id: p.id, name: T }), A(p.children || [], T + " / ");
        }
      }
      return A(s.value, ""), F;
    }), W = ke(() => i.value.filter((F) => F.kind === "brand")), H = ke(() => i.value.filter((F) => F.kind === "attribute")), D = ke(
      () => l.value === "category" ? R.value : l.value === "brand" ? W.value : H.value
    );
    async function Y(F, A = "GET", m) {
      const d = await fetch("/api/v1/catalog/" + F, {
        method: A,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(m),
        cache: "no-store"
      });
      if (!d.ok) throw d.status;
      if (d.status !== 204) return d.json();
    }
    async function te(F) {
      if (!a.value) {
        a.value = !0, u.value = "", c.value = "";
        try {
          await F();
        } catch (A) {
          c.value = A === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : A === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : A === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          a.value = !1;
        }
      }
    }
    async function Q() {
      const F = await Y("taxonomy");
      i.value = F.terms, s.value = F.tree, v.value = !0;
    }
    function le(F = "") {
      var m;
      const A = i.value.find((d) => d.id === F);
      o.value = A ? { ...A, parent: A.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, r.value = ((m = A == null ? void 0 : A.options) == null ? void 0 : m.join(`
`)) || "";
    }
    function ce(F) {
      te(async () => {
        l.value = F, o.value = void 0, x.value = void 0, E.value = void 0, await Q(), F === "group" && await C("");
      });
    }
    function ge() {
      te(async () => {
        const F = { ...o.value };
        F.kind === "attribute" && (F.options = F.type === "choice" ? r.value.split(/\r?\n/).map((A) => A.trim()).filter(Boolean) : []), await Y(F.id ? "terms/" + F.id : "terms", F.id ? "PUT" : "POST", F), o.value = void 0, await Q(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function we() {
      const F = o.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + F.name) && te(async () => {
        await Y("terms/" + F.id, "DELETE", { revision: F.revision }), o.value = void 0, await Q(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function C(F) {
      const A = await Y(
        "groups?" + (F ? "after=" + F + "&" : "") + "q=" + encodeURIComponent(U.value)
      );
      g.value = A, _.value = F, x.value = void 0, E.value = void 0;
    }
    function P(F) {
      te(async () => {
        const A = await Y("groups/" + F.id);
        x.value = F, E.value = A;
      });
    }
    function I() {
      te(async () => {
        const F = E.value, A = Object.fromEntries(
          Object.entries(F.values).filter(([, m]) => m == null ? void 0 : m.trim())
        );
        await Y("groups/" + x.value.id, "PUT", {
          ...F,
          values: A,
          primary: F.categories.length === 1 ? F.categories[0] : F.categories.length ? F.primary : ""
        }), F.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (F, A) => (y(), w("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: A[18] || (A[18] = (m) => {
        m.target.open && !v.value && ce("category");
      })
    }, [
      b("summary", null, k(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      b("nav", null, [
        (y(), w(z, null, fe(t, ([m, d]) => b("button", {
          key: m,
          type: "button",
          disabled: a.value,
          "aria-pressed": l.value === m,
          onClick: (p) => ce(m)
        }, k(d), 9, Kc)), 64))
      ]),
      c.value ? (y(), w("p", qc, k(c.value), 1)) : X("", !0),
      u.value ? (y(), w("p", Wc, k(u.value), 1)) : X("", !0),
      v.value ? (y(), w("div", {
        key: 2,
        class: "tax-grid",
        inert: a.value
      }, [
        l.value !== "group" ? (y(), w(z, { key: 0 }, [
          b("div", null, [
            b("button", {
              type: "button",
              onClick: A[0] || (A[0] = (m) => le())
            }, k(e.t("افزودن", "Add")), 1),
            b("ul", null, [
              (y(!0), w(z, null, fe(D.value, (m) => {
                var d;
                return y(), w("li", {
                  key: m.id
                }, [
                  b("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": m.id === ((d = o.value) == null ? void 0 : d.id),
                    onClick: (p) => le(m.id)
                  }, k(m.name), 9, Gc)
                ]);
              }), 128))
            ])
          ]),
          o.value ? (y(), w("form", {
            key: o.value.id,
            onSubmit: Ee(ge, ["prevent"])
          }, [
            ue(qe, {
              modelValue: o.value.name,
              "onUpdate:modelValue": A[1] || (A[1] = (m) => o.value.name = m),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: o.value.slug,
              "onUpdate:modelValue": A[2] || (A[2] = (m) => o.value.slug = m),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            ue(qe, {
              modelValue: o.value.position,
              "onUpdate:modelValue": A[3] || (A[3] = (m) => o.value.position = m),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            l.value === "category" ? (y(), w("label", Jc, [
              ie(k(e.t("والد", "Parent")), 1),
              re(b("select", {
                "onUpdate:modelValue": A[4] || (A[4] = (m) => o.value.parent = m)
              }, [
                b("option", Yc, k(e.t("ریشه", "Root")), 1),
                (y(!0), w(z, null, fe(R.value, (m) => (y(), w("option", {
                  key: m.id,
                  disabled: m.id === o.value.id,
                  value: m.id
                }, k(m.name), 9, Zc))), 128))
              ], 512), [
                [Be, o.value.parent]
              ])
            ])) : X("", !0),
            l.value !== "attribute" ? (y(), w("div", Xc, [
              ue(qe, {
                modelValue: o.value.image,
                "onUpdate:modelValue": A[5] || (A[5] = (m) => o.value.image = m),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              ue(qe, {
                modelValue: o.value.icon,
                "onUpdate:modelValue": A[6] || (A[6] = (m) => o.value.icon = m),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              ue(Hn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: A[7] || (A[7] = (m) => {
                  o.value && (o.value.image = m);
                })
              }, null, 8, ["t", "label"]),
              ue(Hn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: A[8] || (A[8] = (m) => {
                  o.value && (o.value.icon = m);
                })
              }, null, 8, ["t", "label"]),
              o.value.image ? (y(), w("small", Qc, "media/taxonomy/" + k(o.value.image) + ".webp", 1)) : X("", !0),
              o.value.icon ? (y(), w("small", ef, "media/icons/" + k(o.value.icon) + ".webp", 1)) : X("", !0)
            ])) : (y(), w(z, { key: 2 }, [
              b("label", null, [
                ie(k(e.t("نوع مقدار", "Value type")), 1),
                re(b("select", {
                  "onUpdate:modelValue": A[9] || (A[9] = (m) => o.value.type = m)
                }, [
                  (y(), w(z, null, fe(n, ([m, d]) => b("option", {
                    key: m,
                    value: m
                  }, k(d), 9, tf)), 64))
                ], 512), [
                  [Be, o.value.type]
                ])
              ]),
              o.value.type === "choice" ? (y(), w("label", nf, [
                ie(k(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                re(b("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": A[10] || (A[10] = (m) => r.value = m)
                }, null, 512), [
                  [Ce, r.value]
                ])
              ])) : X("", !0)
            ], 64)),
            b("button", null, k(e.t("ذخیره", "Save")), 1),
            o.value.id ? (y(), w("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: we
            }, k(e.t("حذف", "Delete")), 1)) : X("", !0)
          ], 32)) : (y(), w("p", lf, k(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (y(), w(z, { key: 1 }, [
          b("div", null, [
            b("form", {
              class: "tax-search",
              onSubmit: A[12] || (A[12] = Ee((m) => te(() => C("")), ["prevent"]))
            }, [
              ue(qe, {
                modelValue: U.value,
                "onUpdate:modelValue": A[11] || (A[11] = (m) => U.value = m),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              b("button", null, k(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            b("ul", null, [
              (y(!0), w(z, null, fe(g.value, (m) => {
                var d;
                return y(), w("li", {
                  key: m.id
                }, [
                  b("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": m.id === ((d = x.value) == null ? void 0 : d.id),
                    onClick: (p) => P(m)
                  }, k(m.name) + " · " + k(m.id), 9, sf)
                ]);
              }), 128))
            ]),
            g.value.length ? X("", !0) : (y(), w("p", of, k(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            _.value ? (y(), w("button", {
              key: 1,
              class: "link",
              onClick: A[13] || (A[13] = (m) => te(() => C("")))
            }, k(e.t("از ابتدا", "First page")), 1)) : X("", !0),
            g.value.length === 50 ? (y(), w("button", {
              key: 2,
              onClick: A[14] || (A[14] = (m) => te(() => C(g.value.at(-1).id)))
            }, k(e.t("ادامه", "More")), 1)) : X("", !0)
          ]),
          E.value && x.value ? (y(), w("form", {
            key: 0,
            onSubmit: Ee(I, ["prevent"])
          }, [
            b("h2", null, k(x.value.name), 1),
            b("label", null, [
              ie(k(e.t("برند", "Brand")), 1),
              re(b("select", {
                "onUpdate:modelValue": A[15] || (A[15] = (m) => E.value.brand = m)
              }, [
                A[19] || (A[19] = b("option", { value: "" }, "—", -1)),
                (y(!0), w(z, null, fe(W.value, (m) => (y(), w("option", {
                  key: m.id,
                  value: m.id
                }, k(m.name), 9, rf))), 128))
              ], 512), [
                [Be, E.value.brand]
              ])
            ]),
            R.value.length ? (y(), w("fieldset", af, [
              b("legend", null, k(e.t("دسته‌ها", "Categories")), 1),
              (y(!0), w(z, null, fe(R.value, (m) => (y(), xt(En, {
                key: m.id,
                value: m.id,
                modelValue: E.value.categories,
                "onUpdate:modelValue": A[16] || (A[16] = (d) => E.value.categories = d)
              }, {
                default: $t(() => [
                  ie(k(m.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : X("", !0),
            E.value.categories.length > 1 ? (y(), w("label", uf, [
              ie(k(e.t("دستهٔ اصلی", "Primary category")), 1),
              re(b("select", {
                required: "",
                "onUpdate:modelValue": A[17] || (A[17] = (m) => E.value.primary = m)
              }, [
                (y(!0), w(z, null, fe(R.value.filter(
                  (m) => E.value.categories.includes(m.id)
                ), (m) => (y(), w("option", {
                  key: m.id,
                  value: m.id
                }, k(m.name), 9, cf))), 128))
              ], 512), [
                [Be, E.value.primary]
              ])
            ])) : X("", !0),
            (y(!0), w(z, null, fe(H.value, (m) => (y(), w("label", {
              key: m.id
            }, [
              ie(k(m.name) + " ", 1),
              m.type === "choice" || m.type === "boolean" ? re((y(), w("select", {
                key: 0,
                "onUpdate:modelValue": (d) => E.value.values[m.id] = d
              }, [
                A[20] || (A[20] = b("option", { value: "" }, "—", -1)),
                (y(!0), w(z, null, fe(m.type === "choice" ? m.options : ["true", "false"], (d) => (y(), w("option", {
                  key: d,
                  value: d
                }, k(m.type === "boolean" ? d === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : d), 9, df))), 128))
              ], 8, ff)), [
                [Be, E.value.values[m.id]]
              ]) : re((y(), w("input", {
                key: 1,
                "onUpdate:modelValue": (d) => E.value.values[m.id] = d,
                inputmode: m.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, hf)), [
                [Ce, E.value.values[m.id]]
              ])
            ]))), 128)),
            b("button", null, k(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : X("", !0)
        ], 64))
      ], 8, zc)) : X("", !0)
    ], 32));
  }
}), mf = (e) => () => q(vf, { t: e }), pf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mf
}, Symbol.toStringTag, { value: "Module" })), gf = { class: "theme-panel" }, bf = ["disabled"], yf = { role: "status" }, xf = { key: 0 }, kf = ["href"], wf = ["disabled"], Sf = ["disabled", "onClick"], qi = "/api/v1/themes", Cf = /* @__PURE__ */ mn({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = L(), n = L(!1), l = L(""), i = L(), s = ke(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function o() {
      const u = await fetch(qi);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function r(u, c) {
      var v;
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          if (u !== void 0) {
            const g = await fetch(qi + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (v = t.value) == null ? void 0 : v.revision })
            });
            if (g.status === 409)
              l.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (g.status === 400 || g.status === 413)
              l.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (g.ok) l.value = c ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), c && i.value && (i.value.value = "");
            else
              throw Error();
          }
          await o();
        } catch {
          l.value = e.t(
            "دریافت وضعیت یا انجام عملیات ممکن نشد.",
            "Could not load or update themes."
          );
        } finally {
          n.value = !1;
        }
      }
    }
    function a() {
      var c, v;
      const u = (v = (c = i.value) == null ? void 0 : c.files) == null ? void 0 : v[0];
      u && r("", u);
    }
    return tl(() => r()), (u, c) => (y(), w("div", gf, [
      b("form", {
        onSubmit: Ee(a, ["prevent"])
      }, [
        b("label", null, [
          ie(k(e.t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB"
          )), 1),
          b("input", {
            ref_key: "upload",
            ref: i,
            type: "file",
            accept: ".zip",
            required: ""
          }, null, 512)
        ]),
        b("button", { disabled: n.value }, k(e.t("نصب قالب", "Install theme")), 9, bf)
      ], 32),
      b("p", yf, k(l.value), 1),
      t.value ? (y(!0), w(z, { key: 0 }, fe(s.value, (v) => (y(), w("div", {
        class: "theme-version",
        key: v.id
      }, [
        b("strong", null, [
          b("bdi", null, k(v.name), 1),
          c[2] || (c[2] = ie()),
          b("bdi", null, k(v.version), 1)
        ]),
        t.value.active === v.id ? (y(), w("small", xf, k(e.t("فعال", "Active")), 1)) : X("", !0),
        b("a", {
          href: "/?theme_preview=" + v.id,
          target: "_blank",
          rel: "noopener"
        }, k(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, kf),
        t.value.previous === v.id ? (y(), w("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: c[0] || (c[0] = (g) => r("/rollback"))
        }, k(e.t("بازگشت به این نسخه", "Restore this version")), 9, wf)) : t.value.active !== v.id ? (y(), w("button", {
          key: 2,
          disabled: n.value,
          onClick: (g) => r("/" + v.id + "/activate")
        }, k(e.t("فعال‌سازی", "Activate")), 9, Sf)) : X("", !0)
      ]))), 128)) : n.value ? X("", !0) : (y(), w("button", {
        key: 1,
        onClick: c[1] || (c[1] = (v) => r())
      }, k(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Tf = (e) => {
  const t = L(!1);
  return () => q("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("قالب فروشگاه", "Themes")),
    t.value ? q(Cf, { t: e }) : null
  ]);
}, $f = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tf
}, Symbol.toStringTag, { value: "Module" })), Pf = /* @__PURE__ */ Object.assign({ "./pages/content.ts": Dc, "./pages/library.ts": _c, "./pages/navigation.ts": Nc, "./pages/products.ts": Hc, "./pages/taxonomy.ts": pf, "./pages/themes.ts": $f });
function Vf(e, t) {
  const n = [], l = [];
  for (const i of e) {
    const s = Pf["./pages/" + i + ".ts"];
    if (!s) continue;
    (s.placement === "after" ? l : n).push(s.default(t));
  }
  return { before: n, after: l };
}
const { mode: ro, unit: Af, name: Ef } = document.body.dataset, Tt = ro === "setup", at = ro === "admin", Rl = L(document.documentElement.lang), ae = (e, t) => Rl.value === "fa" ? e : t, sn = L(""), Kn = L(!1), ao = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Mt = L([ao()]), qn = L(Af || "IRT");
function lt(e, t, n = "text", l = {}) {
  return q("label", [e, q("input", { name: t, type: n, required: !0, ...l })]);
}
async function Dl(e, t) {
  Kn.value = !0, sn.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (at && n.status === 401) {
      location.reload();
      return;
    }
    sn.value = n.status === 429 ? ae("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : at ? ae("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : ae("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    sn.value = ae("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Kn.value = !1;
  }
}
function Mf(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (at) {
    const n = Mt.value.map((l, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (qn.value === "IRT" ? 10 : 1) }));
    return Dl("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Dl(Tt ? "/setup" : "/login", Object.fromEntries(t));
}
function xl(e, t, n, l, i) {
  return q("label", [e, q("select", { name: t, value: l, onChange: (s) => i(s.target.value) }, n.map(([s, o]) => q("option", { value: s }, o)))]);
}
const Of = () => qn.value === "IRT" ? ae("تومان", "Toman") : ae("ریال", "Rial");
var zi, Gi;
const uo = new Set((Gi = (zi = document.getElementById("app")) == null ? void 0 : zi.dataset.pages) == null ? void 0 : Gi.trim().split(/\s+/));
Ra({ setup() {
  const e = Vf(uo, ae);
  return () => [...e.before.map((t) => t()), q("form", { onSubmit: Mf }, [
    q("small", Tt ? "CARVANAK   /   01" : Ef),
    q("h1", at ? ae("افزودن کالا", "New product") : Tt ? ae("فروشگاه‌تان را بسازید", "Create your store") : ae("ورود مدیر", "Admin sign in")),
    ...Tt ? [
      xl(ae("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Rl.value, (t) => {
        Rl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      lt(ae("نام فروشگاه", "Store name"), "Name"),
      q("div", { class: "pair" }, [xl(ae("نوع فروشگاه", "Store type"), "Kind", [["physical", ae("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), xl(ae("واحد نمایش", "Display currency"), "Unit", [["IRT", ae("تومان", "Toman")], ["IRR", ae("ریال", "Rial")]], qn.value, (t) => qn.value = t)]),
      lt(ae("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...at ? [
      lt(ae("نام کالا", "Product name"), "Name"),
      ...Mt.value.map((t, n) => q("fieldset", { key: n }, [
        q("legend", ae("قلم ", "Item ") + (n + 1)),
        q("div", { class: "pair" }, [lt(ae("رنگ", "Color"), "color" + n, "text", { required: !1 }), lt(ae("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        q("div", { class: "pair" }, [lt(ae("قیمت", "Price") + " (" + Of() + ")", "price" + n, "number", { min: 1 }), lt(ae("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      q("button", { type: "button", class: "link", disabled: Mt.value.length >= 100, onClick: () => Mt.value.push(ao()) }, ae("+ افزودن تنوع", "+ Add variant")),
      Mt.value.length > 1 ? q("button", { type: "button", class: "link", onClick: () => Mt.value.pop() }, ae("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [lt(ae("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), lt(Tt ? ae("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : ae("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Tt ? "new-password" : "current-password" })],
    sn.value ? q("span", { role: "alert" }, sn.value) : null,
    q("button", { disabled: Kn.value }, Kn.value ? "…" : at ? ae("انتشار کالا", "Publish product") : Tt ? ae("ساخت فروشگاه", "Create store") : ae("ورود", "Sign in")),
    at ? q("button", { class: "link", type: "button", onClick: () => Dl("/logout", {}) }, ae("خروج", "Sign out")) : null
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Wi() {
  const e = location.hash.slice(1);
  if (!at || !uo.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
at && (Wi(), window.addEventListener("hashchange", Wi));
