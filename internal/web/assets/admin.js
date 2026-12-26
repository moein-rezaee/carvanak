/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Dl(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const fe = {}, Ut = [], et = () => {
}, Gi = () => !1, qn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Fl = (e) => e.startsWith("onUpdate:"), $e = Object.assign, _l = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, fo = Object.prototype.hasOwnProperty, he = (e, t) => fo.call(e, t), J = Array.isArray, It = (e) => dn(e) === "[object Map]", Ht = (e) => dn(e) === "[object Set]", ci = (e) => dn(e) === "[object Date]", ne = (e) => typeof e == "function", Se = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", Ji = (e) => (me(e) || ne(e)) && ne(e.then) && ne(e.catch), Yi = Object.prototype.toString, dn = (e) => Yi.call(e), ho = (e) => dn(e).slice(8, -1), Xi = (e) => dn(e) === "[object Object]", jl = (e) => Se(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Xt = /* @__PURE__ */ Dl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Wn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, vo = /-\w/g, ct = Wn(
  (e) => e.replace(vo, (t) => t.slice(1).toUpperCase())
), po = /\B([A-Z])/g, vt = Wn(
  (e) => e.replace(po, "-$1").toLowerCase()
), Zi = Wn((e) => e.charAt(0).toUpperCase() + e.slice(1)), rl = Wn(
  (e) => e ? `on${Zi(e)}` : ""
), je = (e, t) => !Object.is(e, t), Cn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Qi = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, An = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let fi;
const zn = () => fi || (fi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Nl(e) {
  if (J(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], i = Se(l) ? yo(l) : Nl(l);
      if (i)
        for (const s in i)
          t[s] = i[s];
    }
    return t;
  } else if (Se(e) || me(e))
    return e;
}
const mo = /;(?![^(]*\))/g, go = /:([^]+)/, bo = /\/\*[^]*?\*\//g;
function yo(e) {
  const t = {};
  return e.replace(bo, "").split(mo).forEach((n) => {
    if (n) {
      const l = n.split(go);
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
  else if (me(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const xo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", wo = /* @__PURE__ */ Dl(xo);
function es(e) {
  return !!e || e === "";
}
function ko(e, t) {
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
    return n && l ? ko(e, t) : !1;
  if (n = me(e), l = me(t), n || l) {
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
function Ll(e, t) {
  return e.findIndex((n) => Vt(n, t));
}
const ts = (e) => !!(e && e.__v_isRef === !0), S = (e) => Se(e) ? e : e == null ? "" : J(e) || me(e) && (e.toString === Yi || !ne(e.toString)) ? ts(e) ? S(e.value) : JSON.stringify(e, ns, 2) : String(e), ns = (e, t) => ts(t) ? ns(e, t.value) : It(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, i], s) => (n[al(l, s) + " =>"] = i, n),
    {}
  )
} : Ht(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => al(n))
} : ze(t) ? al(t) : me(t) && !J(t) && !Xi(t) ? String(t) : t, al = (e, t = "") => {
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
class So {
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
function Co() {
  return _e;
}
let ye;
const ul = /* @__PURE__ */ new WeakSet();
class ls {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _e && _e.active && _e.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ul.has(this) && (ul.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ss(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, di(this), os(this);
    const t = ye, n = We;
    ye = this, We = !0;
    try {
      return this.fn();
    } finally {
      rs(this), ye = t, We = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Kl(t);
      this.deps = this.depsTail = void 0, di(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ul.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    xl(this) && this.run();
  }
  get dirty() {
    return xl(this);
  }
}
let is = 0, Zt, Qt;
function ss(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Qt, Qt = e;
    return;
  }
  e.next = Zt, Zt = e;
}
function Bl() {
  is++;
}
function Hl() {
  if (--is > 0)
    return;
  if (Qt) {
    let t = Qt;
    for (Qt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Zt; ) {
    let t = Zt;
    for (Zt = void 0; t; ) {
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
function os(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function rs(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const i = l.prevDep;
    l.version === -1 ? (l === n && (n = i), Kl(l), To(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = i;
  }
  e.deps = t, e.depsTail = n;
}
function xl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (as(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function as(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === on) || (e.globalVersion = on, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !xl(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ye, l = We;
  ye = e, We = !0;
  try {
    os(e);
    const i = e.fn(e._value);
    (t.version === 0 || je(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ye = n, We = l, rs(e), e.flags &= -3;
  }
}
function Kl(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: i } = e;
  if (l && (l.nextSub = i, e.prevSub = void 0), i && (i.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      Kl(s, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function To(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let We = !0;
const us = [];
function ft() {
  us.push(We), We = !1;
}
function dt() {
  const e = us.pop();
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
class $o {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Gn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ye || !We || ye === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ye)
      n = this.activeLink = new $o(ye, this), ye.deps ? (n.prevDep = ye.depsTail, ye.depsTail.nextDep = n, ye.depsTail = n) : ye.deps = ye.depsTail = n, cs(n);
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
    Bl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Hl();
    }
  }
}
function cs(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        cs(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const wl = /* @__PURE__ */ new WeakMap(), Pt = Symbol(
  ""
), kl = Symbol(
  ""
), rn = Symbol(
  ""
);
function Pe(e, t, n) {
  if (We && ye) {
    let l = wl.get(e);
    l || wl.set(e, l = /* @__PURE__ */ new Map());
    let i = l.get(n);
    i || (l.set(n, i = new Gn()), i.map = l, i.key = n), i.track();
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
  if (Bl(), t === "clear")
    o.forEach(r);
  else {
    const a = J(e), u = a && jl(n);
    if (a && n === "length") {
      const f = Number(l);
      o.forEach((m, g) => {
        (g === "length" || g === rn || !ze(g) && g >= f) && r(m);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), u && r(o.get(rn)), t) {
        case "add":
          a ? u && r(o.get("length")) : (r(o.get(Pt)), It(e) && r(o.get(kl)));
          break;
        case "delete":
          a || (r(o.get(Pt)), It(e) && r(o.get(kl)));
          break;
        case "set":
          It(e) && r(o.get(Pt));
          break;
      }
  }
  Hl();
}
function Et(e) {
  const t = de(e);
  return t === e ? t : (Pe(t, "iterate", rn), He(e) ? t : t.map(Te));
}
function Jn(e) {
  return Pe(e = de(e), "iterate", rn), e;
}
const Po = {
  __proto__: null,
  [Symbol.iterator]() {
    return cl(this, Symbol.iterator, Te);
  },
  concat(...e) {
    return Et(this).concat(
      ...e.map((t) => J(t) ? Et(t) : t)
    );
  },
  entries() {
    return cl(this, "entries", (e) => (e[1] = Te(e[1]), e));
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
    return fl(this, "includes", e);
  },
  indexOf(...e) {
    return fl(this, "indexOf", e);
  },
  join(e) {
    return Et(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return fl(this, "lastIndexOf", e);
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
    return Et(this).toReversed();
  },
  toSorted(e) {
    return Et(this).toSorted(e);
  },
  toSpliced(...e) {
    return Et(this).toSpliced(...e);
  },
  unshift(...e) {
    return zt(this, "unshift", e);
  },
  values() {
    return cl(this, "values", Te);
  }
};
function cl(e, t, n) {
  const l = Jn(e), i = l[t]();
  return l !== e && !He(e) && (i._next = i.next, i.next = () => {
    const s = i._next();
    return s.done || (s.value = n(s.value)), s;
  }), i;
}
const Vo = Array.prototype;
function nt(e, t, n, l, i, s) {
  const o = Jn(e), r = o !== e && !He(e), a = o[t];
  if (a !== Vo[t]) {
    const m = a.apply(e, s);
    return r ? Te(m) : m;
  }
  let u = n;
  o !== e && (r ? u = function(m, g) {
    return n.call(this, Te(m), g, e);
  } : n.length > 2 && (u = function(m, g) {
    return n.call(this, m, g, e);
  }));
  const f = a.call(o, u, l);
  return r && i ? i(f) : f;
}
function hi(e, t, n, l) {
  const i = Jn(e);
  let s = n;
  return i !== e && (He(e) ? n.length > 3 && (s = function(o, r, a) {
    return n.call(this, o, r, a, e);
  }) : s = function(o, r, a) {
    return n.call(this, o, Te(r), a, e);
  }), i[t](s, ...l);
}
function fl(e, t, n) {
  const l = de(e);
  Pe(l, "iterate", rn);
  const i = l[t](...n);
  return (i === -1 || i === !1) && Gl(n[0]) ? (n[0] = de(n[0]), l[t](...n)) : i;
}
function zt(e, t, n = []) {
  ft(), Bl();
  const l = de(e)[t].apply(e, n);
  return Hl(), dt(), l;
}
const Eo = /* @__PURE__ */ Dl("__proto__,__v_isRef,__isVue"), fs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function Ao(e) {
  ze(e) || (e = String(e));
  const t = de(this);
  return Pe(t, "has", e), t.hasOwnProperty(e);
}
class ds {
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
      return l === (i ? s ? No : ms : s ? ps : vs).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = J(t);
    if (!i) {
      let a;
      if (o && (a = Po[n]))
        return a;
      if (n === "hasOwnProperty")
        return Ao;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ee(t) ? t : l
    );
    if ((ze(n) ? fs.has(n) : Eo(n)) || (i || Pe(t, "get", n), s))
      return r;
    if (Ee(r)) {
      const a = o && jl(n) ? r : r.value;
      return i && me(a) ? Cl(a) : a;
    }
    return me(r) ? i ? Cl(r) : Wl(r) : r;
  }
}
class hs extends ds {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, i) {
    let s = t[n];
    if (!this._isShallow) {
      const a = yt(s);
      if (!He(l) && !yt(l) && (s = de(s), l = de(l)), !J(t) && Ee(s) && !Ee(l))
        return a || (s.value = l), !0;
    }
    const o = J(t) && jl(n) ? Number(n) < t.length : he(t, n), r = Reflect.set(
      t,
      n,
      l,
      Ee(t) ? t : i
    );
    return t === de(i) && (o ? je(l, s) && st(t, "set", n, l) : st(t, "add", n, l)), r;
  }
  deleteProperty(t, n) {
    const l = he(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && l && st(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!ze(n) || !fs.has(n)) && Pe(t, "has", n), l;
  }
  ownKeys(t) {
    return Pe(
      t,
      "iterate",
      J(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Mo extends ds {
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
const Oo = /* @__PURE__ */ new hs(), Uo = /* @__PURE__ */ new Mo(), Io = /* @__PURE__ */ new hs(!0);
const Sl = (e) => e, bn = (e) => Reflect.getPrototypeOf(e);
function Ro(e, t, n) {
  return function(...l) {
    const i = this.__v_raw, s = de(i), o = It(s), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, u = i[e](...l), f = n ? Sl : t ? Mn : Te;
    return !t && Pe(
      s,
      "iterate",
      a ? kl : Pt
    ), {
      // iterator protocol
      next() {
        const { value: m, done: g } = u.next();
        return g ? { value: m, done: g } : {
          value: r ? [f(m[0]), f(m[1])] : f(m),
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
function yn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Do(e, t) {
  const n = {
    get(i) {
      const s = this.__v_raw, o = de(s), r = de(i);
      e || (je(i, r) && Pe(o, "get", i), Pe(o, "get", r));
      const { has: a } = bn(o), u = t ? Sl : e ? Mn : Te;
      if (a.call(o, i))
        return u(s.get(i));
      if (a.call(o, r))
        return u(s.get(r));
      s !== o && s.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Pe(de(i), "iterate", Pt), i.size;
    },
    has(i) {
      const s = this.__v_raw, o = de(s), r = de(i);
      return e || (je(i, r) && Pe(o, "has", i), Pe(o, "has", r)), i === r ? s.has(i) : s.has(i) || s.has(r);
    },
    forEach(i, s) {
      const o = this, r = o.__v_raw, a = de(r), u = t ? Sl : e ? Mn : Te;
      return !e && Pe(a, "iterate", Pt), r.forEach((f, m) => i.call(s, u(f), u(m), o));
    }
  };
  return $e(
    n,
    e ? {
      add: yn("add"),
      set: yn("set"),
      delete: yn("delete"),
      clear: yn("clear")
    } : {
      add(i) {
        !t && !He(i) && !yt(i) && (i = de(i));
        const s = de(this);
        return bn(s).has.call(s, i) || (s.add(i), st(s, "add", i, i)), this;
      },
      set(i, s) {
        !t && !He(s) && !yt(s) && (s = de(s));
        const o = de(this), { has: r, get: a } = bn(o);
        let u = r.call(o, i);
        u || (i = de(i), u = r.call(o, i));
        const f = a.call(o, i);
        return o.set(i, s), u ? je(s, f) && st(o, "set", i, s) : st(o, "add", i, s), this;
      },
      delete(i) {
        const s = de(this), { has: o, get: r } = bn(s);
        let a = o.call(s, i);
        a || (i = de(i), a = o.call(s, i)), r && r.call(s, i);
        const u = s.delete(i);
        return a && st(s, "delete", i, void 0), u;
      },
      clear() {
        const i = de(this), s = i.size !== 0, o = i.clear();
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
    n[i] = Ro(i, e, t);
  }), n;
}
function ql(e, t) {
  const n = Do(e, t);
  return (l, i, s) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? l : Reflect.get(
    he(n, i) && i in l ? n : l,
    i,
    s
  );
}
const Fo = {
  get: /* @__PURE__ */ ql(!1, !1)
}, _o = {
  get: /* @__PURE__ */ ql(!1, !0)
}, jo = {
  get: /* @__PURE__ */ ql(!0, !1)
};
const vs = /* @__PURE__ */ new WeakMap(), ps = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), No = /* @__PURE__ */ new WeakMap();
function Lo(e) {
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
function Bo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Lo(ho(e));
}
function Wl(e) {
  return yt(e) ? e : zl(
    e,
    !1,
    Oo,
    Fo,
    vs
  );
}
function Ho(e) {
  return zl(
    e,
    !1,
    Io,
    _o,
    ps
  );
}
function Cl(e) {
  return zl(
    e,
    !0,
    Uo,
    jo,
    ms
  );
}
function zl(e, t, n, l, i) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const s = Bo(e);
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
function Gl(e) {
  return e ? !!e.__v_raw : !1;
}
function de(e) {
  const t = e && e.__v_raw;
  return t ? de(t) : e;
}
function Ko(e) {
  return !he(e, "__v_skip") && Object.isExtensible(e) && Qi(e, "__v_skip", !0), e;
}
const Te = (e) => me(e) ? Wl(e) : e, Mn = (e) => me(e) ? Cl(e) : e;
function Ee(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function H(e) {
  return qo(e, !1);
}
function qo(e, t) {
  return Ee(e) ? e : new Wo(e, t);
}
class Wo {
  constructor(t, n) {
    this.dep = new Gn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : de(t), this._value = n ? t : Te(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || He(t) || yt(t);
    t = l ? t : de(t), je(t, n) && (this._rawValue = t, this._value = l ? t : Te(t), this.dep.trigger());
  }
}
function xe(e) {
  return Ee(e) ? e.value : e;
}
const zo = {
  get: (e, t, n) => t === "__v_raw" ? e : xe(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const i = e[t];
    return Ee(i) && !Ee(n) ? (i.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function gs(e) {
  return Rt(e) ? e : new Proxy(e, zo);
}
class Go {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Gn(), { get: l, set: i } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Jo(e) {
  return new Go(e);
}
class Yo {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Gn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = on - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ye !== this)
      return ss(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return as(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Xo(e, t, n = !1) {
  let l, i;
  return ne(e) ? l = e : (l = e.get, i = e.set), new Yo(l, i, n);
}
const xn = {}, On = /* @__PURE__ */ new WeakMap();
let Ct;
function Zo(e, t = !1, n = Ct) {
  if (n) {
    let l = On.get(n);
    l || On.set(n, l = []), l.push(e);
  }
}
function Qo(e, t, n = fe) {
  const { immediate: l, deep: i, once: s, scheduler: o, augmentJob: r, call: a } = n, u = (D) => i ? D : He(D) || i === !1 || i === 0 ? ot(D, 1) : ot(D);
  let f, m, g, y, A = !1, I = !1;
  if (Ee(e) ? (m = () => e.value, A = He(e)) : Rt(e) ? (m = () => u(e), A = !0) : J(e) ? (I = !0, A = e.some((D) => Rt(D) || He(D)), m = () => e.map((D) => {
    if (Ee(D))
      return D.value;
    if (Rt(D))
      return u(D);
    if (ne(D))
      return a ? a(D, 2) : D();
  })) : ne(e) ? t ? m = a ? () => a(e, 2) : e : m = () => {
    if (g) {
      ft();
      try {
        g();
      } finally {
        dt();
      }
    }
    const D = Ct;
    Ct = f;
    try {
      return a ? a(e, 3, [y]) : e(y);
    } finally {
      Ct = D;
    }
  } : m = et, t && i) {
    const D = m, Y = i === !0 ? 1 / 0 : i;
    m = () => ot(D(), Y);
  }
  const _ = Co(), R = () => {
    f.stop(), _ && _.active && _l(_.effects, f);
  };
  if (s && t) {
    const D = t;
    t = (...Y) => {
      D(...Y), R();
    };
  }
  let q = I ? new Array(e.length).fill(xn) : xn;
  const B = (D) => {
    if (!(!(f.flags & 1) || !f.dirty && !D))
      if (t) {
        const Y = f.run();
        if (i || A || (I ? Y.some((ee, Z) => je(ee, q[Z])) : je(Y, q))) {
          g && g();
          const ee = Ct;
          Ct = f;
          try {
            const Z = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              q === xn ? void 0 : I && q[0] === xn ? [] : q,
              y
            ];
            q = Y, a ? a(t, 3, Z) : (
              // @ts-expect-error
              t(...Z)
            );
          } finally {
            Ct = ee;
          }
        }
      } else
        f.run();
  };
  return r && r(B), f = new ls(m), f.scheduler = o ? () => o(B, !1) : B, y = (D) => Zo(D, !1, f), g = f.onStop = () => {
    const D = On.get(f);
    if (D) {
      if (a)
        a(D, 4);
      else
        for (const Y of D) Y();
      On.delete(f);
    }
  }, t ? l ? B(!0) : q = f.run() : o ? o(B.bind(null, !0), !0) : f.run(), R.pause = f.pause.bind(f), R.resume = f.resume.bind(f), R.stop = R, R;
}
function ot(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Ee(e))
    ot(e.value, t, n);
  else if (J(e))
    for (let l = 0; l < e.length; l++)
      ot(e[l], t, n);
  else if (Ht(e) || It(e))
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
    Yn(i, t, n);
  }
}
function tt(e, t, n, l) {
  if (ne(e)) {
    const i = vn(e, t, n, l);
    return i && Ji(i) && i.catch((s) => {
      Yn(s, t, n);
    }), i;
  }
  if (J(e)) {
    const i = [];
    for (let s = 0; s < e.length; s++)
      i.push(tt(e[s], t, n, l));
    return i;
  }
}
function Yn(e, t, n, l = !0) {
  const i = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: o } = t && t.appContext.config || fe;
  if (t) {
    let r = t.parent;
    const a = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; r; ) {
      const f = r.ec;
      if (f) {
        for (let m = 0; m < f.length; m++)
          if (f[m](e, a, u) === !1)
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
  er(e, n, i, l, o);
}
function er(e, t, n, l = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ue = [];
let Ze = -1;
const Dt = [];
let mt = null, At = 0;
const bs = /* @__PURE__ */ Promise.resolve();
let Un = null;
function Xn(e) {
  const t = Un || bs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function tr(e) {
  let t = Ze + 1, n = Ue.length;
  for (; t < n; ) {
    const l = t + n >>> 1, i = Ue[l], s = an(i);
    s < e || s === e && i.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Jl(e) {
  if (!(e.flags & 1)) {
    const t = an(e), n = Ue[Ue.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= an(n) ? Ue.push(e) : Ue.splice(tr(t), 0, e), e.flags |= 1, ys();
  }
}
function ys() {
  Un || (Un = bs.then(ws));
}
function nr(e) {
  J(e) ? Dt.push(...e) : mt && e.id === -1 ? mt.splice(At + 1, 0, e) : e.flags & 1 || (Dt.push(e), e.flags |= 1), ys();
}
function vi(e, t, n = Ze + 1) {
  for (; n < Ue.length; n++) {
    const l = Ue[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Ue.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function xs(e) {
  if (Dt.length) {
    const t = [...new Set(Dt)].sort(
      (n, l) => an(n) - an(l)
    );
    if (Dt.length = 0, mt) {
      mt.push(...t);
      return;
    }
    for (mt = t, At = 0; At < mt.length; At++) {
      const n = mt[At];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    mt = null, At = 0;
  }
}
const an = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ws(e) {
  try {
    for (Ze = 0; Ze < Ue.length; Ze++) {
      const t = Ue[Ze];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), vn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ze < Ue.length; Ze++) {
      const t = Ue[Ze];
      t && (t.flags &= -2);
    }
    Ze = -1, Ue.length = 0, xs(), Un = null, (Ue.length || Dt.length) && ws();
  }
}
let Ve = null, ks = null;
function In(e) {
  const t = Ve;
  return Ve = e, ks = e && e.type.__scopeId || null, t;
}
function $t(e, t = Ve, n) {
  if (!t || e._n)
    return e;
  const l = (...i) => {
    l._d && _n(-1);
    const s = In(t);
    let o;
    try {
      o = e(...i);
    } finally {
      In(s), l._d && _n(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function oe(e, t) {
  if (Ve === null)
    return e;
  const n = ll(Ve), l = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [s, o, r, a = fe] = t[i];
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
function kt(e, t, n, l) {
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
const Ss = Symbol("_vte"), lr = (e) => e.__isTeleport, en = (e) => e && (e.disabled || e.disabled === ""), pi = (e) => e && (e.defer || e.defer === ""), mi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, gi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Tl = (e, t) => {
  const n = e && e.to;
  return Se(n) ? t ? t(n) : null : n;
}, Cs = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, i, s, o, r, a, u) {
    const {
      mc: f,
      pc: m,
      pbc: g,
      o: { insert: y, querySelector: A, createText: I, createComment: _ }
    } = u, R = en(t.props);
    let { shapeFlag: q, children: B, dynamicChildren: D } = t;
    if (e == null) {
      const Y = t.el = I(""), ee = t.anchor = I("");
      y(Y, n, l), y(ee, n, l);
      const Z = (ce, ge) => {
        q & 16 && f(
          B,
          ce,
          ge,
          i,
          s,
          o,
          r,
          a
        );
      }, le = () => {
        const ce = t.target = Tl(t.props, A), ge = Ts(ce, t, I, y);
        ce && (o !== "svg" && mi(ce) ? o = "svg" : o !== "mathml" && gi(ce) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ce), R || (Z(ce, ge), Tn(t, !1)));
      };
      R && (Z(n, ee), Tn(t, !0)), pi(t.props) ? (t.el.__isMounted = !1, Oe(() => {
        le(), delete t.el.__isMounted;
      }, s)) : le();
    } else {
      if (pi(t.props) && e.el.__isMounted === !1) {
        Oe(() => {
          Cs.process(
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
      const Y = t.anchor = e.anchor, ee = t.target = e.target, Z = t.targetAnchor = e.targetAnchor, le = en(e.props), ce = le ? n : ee, ge = le ? Y : Z;
      if (o === "svg" || mi(ee) ? o = "svg" : (o === "mathml" || gi(ee)) && (o = "mathml"), D ? (g(
        e.dynamicChildren,
        D,
        ce,
        i,
        s,
        o,
        r
      ), ti(e, t, !0)) : a || m(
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
        const ke = t.target = Tl(
          t.props,
          A
        );
        ke && wn(
          t,
          ke,
          null,
          u,
          0
        );
      } else le && wn(
        t,
        ee,
        Z,
        u,
        1
      );
      Tn(t, R);
    }
  },
  remove(e, t, n, { um: l, o: { remove: i } }, s) {
    const {
      shapeFlag: o,
      children: r,
      anchor: a,
      targetStart: u,
      targetAnchor: f,
      target: m,
      props: g
    } = e;
    if (m && (i(u), i(f)), s && i(a), o & 16) {
      const y = s || !en(g);
      for (let A = 0; A < r.length; A++) {
        const I = r[A];
        l(
          I,
          t,
          n,
          y,
          !!I.dynamicChildren
        );
      }
    }
  },
  move: wn,
  hydrate: ir
};
function wn(e, t, n, { o: { insert: l }, m: i }, s = 2) {
  s === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: r, shapeFlag: a, children: u, props: f } = e, m = s === 2;
  if (m && l(o, t, n), (!m || en(f)) && a & 16)
    for (let g = 0; g < u.length; g++)
      i(
        u[g],
        t,
        n,
        2
      );
  m && l(r, t, n);
}
function ir(e, t, n, l, i, s, {
  o: { nextSibling: o, parentNode: r, querySelector: a, insert: u, createText: f }
}, m) {
  function g(I, _, R, q) {
    _.anchor = m(
      o(I),
      _,
      r(I),
      n,
      l,
      i,
      s
    ), _.targetStart = R, _.targetAnchor = q;
  }
  const y = t.target = Tl(
    t.props,
    a
  ), A = en(t.props);
  if (y) {
    const I = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (A)
        g(
          e,
          t,
          I,
          I && o(I)
        );
      else {
        t.anchor = o(e);
        let _ = I;
        for (; _; ) {
          if (_ && _.nodeType === 8) {
            if (_.data === "teleport start anchor")
              t.targetStart = _;
            else if (_.data === "teleport anchor") {
              t.targetAnchor = _, y._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          _ = o(_);
        }
        t.targetAnchor || Ts(y, t, f, u), m(
          I && o(I),
          t,
          y,
          n,
          l,
          i,
          s
        );
      }
    Tn(t, A);
  } else A && t.shapeFlag & 16 && g(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const sr = Cs;
function Tn(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, i;
    for (t ? (l = e.el, i = e.anchor) : (l = e.targetStart, i = e.targetAnchor); l && l !== i; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function Ts(e, t, n, l) {
  const i = t.targetStart = n(""), s = t.targetAnchor = n("");
  return i[Ss] = s, e && (l(i, e), l(s, e)), s;
}
const or = Symbol("_leaveCb");
function Yl(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Yl(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Zn(e, t) {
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
function $s(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Rn = /* @__PURE__ */ new WeakMap();
function tn(e, t, n, l, i = !1) {
  if (J(e)) {
    e.forEach(
      (A, I) => tn(
        A,
        t && (J(t) ? t[I] : t),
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
  const s = l.shapeFlag & 4 ? ll(l.component) : l.el, o = i ? null : s, { i: r, r: a } = e, u = t && t.r, f = r.refs === fe ? r.refs = {} : r.refs, m = r.setupState, g = de(m), y = m === fe ? Gi : (A) => he(g, A);
  if (u != null && u !== a) {
    if (bi(t), Se(u))
      f[u] = null, y(u) && (m[u] = null);
    else if (Ee(u)) {
      u.value = null;
      const A = t;
      A.k && (f[A.k] = null);
    }
  }
  if (ne(a))
    vn(a, r, 12, [o, f]);
  else {
    const A = Se(a), I = Ee(a);
    if (A || I) {
      const _ = () => {
        if (e.f) {
          const R = A ? y(a) ? m[a] : f[a] : a.value;
          if (i)
            J(R) && _l(R, s);
          else if (J(R))
            R.includes(s) || R.push(s);
          else if (A)
            f[a] = [s], y(a) && (m[a] = f[a]);
          else {
            const q = [s];
            a.value = q, e.k && (f[e.k] = q);
          }
        } else A ? (f[a] = o, y(a) && (m[a] = o)) : I && (a.value = o, e.k && (f[e.k] = o));
      };
      if (o) {
        const R = () => {
          _(), Rn.delete(e);
        };
        R.id = -1, Rn.set(e, R), Oe(R, n);
      } else
        bi(e), _();
    }
  }
}
function bi(e) {
  const t = Rn.get(e);
  t && (t.flags |= 8, Rn.delete(e));
}
zn().requestIdleCallback;
zn().cancelIdleCallback;
const Ft = (e) => !!e.type.__asyncLoader, Ps = (e) => e.type.__isKeepAlive;
function rr(e, t) {
  Vs(e, "a", t);
}
function ar(e, t) {
  Vs(e, "da", t);
}
function Vs(e, t, n = Ie) {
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
      Ps(i.parent.vnode) && ur(l, t, n, i), i = i.parent;
  }
}
function ur(e, t, n, l) {
  const i = el(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  Zl(() => {
    _l(l[t], i);
  }, n);
}
function el(e, t, n = Ie, l = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...o) => {
      ft();
      const r = mn(n), a = tt(t, n, e, o);
      return r(), dt(), a;
    });
    return l ? i.unshift(s) : i.push(s), s;
  }
}
const pt = (e) => (t, n = Ie) => {
  (!fn || e === "sp") && el(e, (...l) => t(...l), n);
}, cr = pt("bm"), Xl = pt("m"), fr = pt(
  "bu"
), dr = pt("u"), hr = pt(
  "bum"
), Zl = pt("um"), vr = pt(
  "sp"
), pr = pt("rtg"), mr = pt("rtc");
function gr(e, t = Ie) {
  el("ec", e, t);
}
const br = Symbol.for("v-ndc");
function ve(e, t, n, l) {
  let i;
  const s = n, o = J(e);
  if (o || Se(e)) {
    const r = o && Rt(e);
    let a = !1, u = !1;
    r && (a = !He(e), u = yt(e), e = Jn(e)), i = new Array(e.length);
    for (let f = 0, m = e.length; f < m; f++)
      i[f] = t(
        a ? u ? Mn(Te(e[f])) : Te(e[f]) : e[f],
        f,
        void 0,
        s
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let r = 0; r < e; r++)
      i[r] = t(r + 1, r, void 0, s);
  } else if (me(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (r, a) => t(r, a, void 0, s)
      );
    else {
      const r = Object.keys(e);
      i = new Array(r.length);
      for (let a = 0, u = r.length; a < u; a++) {
        const f = r[a];
        i[a] = t(e[f], f, a, s);
      }
    }
  else
    i = [];
  return i;
}
function Es(e, t, n = {}, l, i) {
  if (Ve.ce || Ve.parent && Ft(Ve.parent) && Ve.parent.ce) {
    const u = Object.keys(n).length > 0;
    return x(), xt(
      z,
      null,
      [ue("slot", n, l)],
      u ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), x();
  const o = s && As(s(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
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
function As(e) {
  return e.some((t) => cn(t) ? !(t.type === ht || t.type === z && !As(t.children)) : !0) ? e : null;
}
const $l = (e) => e ? Js(e) ? ll(e) : $l(e.parent) : null, nn = (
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
    $parent: (e) => $l(e.parent),
    $root: (e) => $l(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Os(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Jl(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Xn.bind(e.proxy)),
    $watch: (e) => Lr.bind(e)
  })
), dl = (e, t) => e !== fe && !e.__isScriptSetup && he(e, t), yr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: i, props: s, accessCache: o, type: r, appContext: a } = e;
    let u;
    if (t[0] !== "$") {
      const y = o[t];
      if (y !== void 0)
        switch (y) {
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
        if (dl(l, t))
          return o[t] = 1, l[t];
        if (i !== fe && he(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && he(u, t)
        )
          return o[t] = 3, s[t];
        if (n !== fe && he(n, t))
          return o[t] = 4, n[t];
        Pl && (o[t] = 0);
      }
    }
    const f = nn[t];
    let m, g;
    if (f)
      return t === "$attrs" && Pe(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (m = r.__cssModules) && (m = m[t])
    )
      return m;
    if (n !== fe && he(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      g = a.config.globalProperties, he(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: i, ctx: s } = e;
    return dl(i, t) ? (i[t] = n, !0) : l !== fe && he(l, t) ? (l[t] = n, !0) : he(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: i, propsOptions: s, type: o }
  }, r) {
    let a, u;
    return !!(n[r] || e !== fe && r[0] !== "$" && he(e, r) || dl(t, r) || (a = s[0]) && he(a, r) || he(l, r) || he(nn, r) || he(i.config.globalProperties, r) || (u = o.__cssModules) && u[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : he(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Dn(e) {
  return J(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Nt(e, t) {
  return !e || !t ? e || t : J(e) && J(t) ? e.concat(t) : $e({}, Dn(e), Dn(t));
}
let Pl = !0;
function xr(e) {
  const t = Os(e), n = e.proxy, l = e.ctx;
  Pl = !1, t.beforeCreate && yi(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: s,
    methods: o,
    watch: r,
    provide: a,
    inject: u,
    // lifecycle
    created: f,
    beforeMount: m,
    mounted: g,
    beforeUpdate: y,
    updated: A,
    activated: I,
    deactivated: _,
    beforeDestroy: R,
    beforeUnmount: q,
    destroyed: B,
    unmounted: D,
    render: Y,
    renderTracked: ee,
    renderTriggered: Z,
    errorCaptured: le,
    serverPrefetch: ce,
    // public API
    expose: ge,
    inheritAttrs: ke,
    // assets
    components: C,
    directives: P,
    filters: U
  } = t;
  if (u && wr(u, l, null), o)
    for (const v in o) {
      const d = o[v];
      ne(d) && (l[v] = d.bind(n));
    }
  if (i) {
    const v = i.call(n, n);
    me(v) && (e.data = Wl(v));
  }
  if (Pl = !0, s)
    for (const v in s) {
      const d = s[v], p = ne(d) ? d.bind(n, n) : ne(d.get) ? d.get.bind(n, n) : et, T = !ne(d) && ne(d.set) ? d.set.bind(n) : et, ie = we({
        get: p,
        set: T
      });
      Object.defineProperty(l, v, {
        enumerable: !0,
        configurable: !0,
        get: () => ie.value,
        set: (Ae) => ie.value = Ae
      });
    }
  if (r)
    for (const v in r)
      Ms(r[v], l, n, v);
  if (a) {
    const v = ne(a) ? a.call(n) : a;
    Reflect.ownKeys(v).forEach((d) => {
      Pr(d, v[d]);
    });
  }
  f && yi(f, e, "c");
  function E(v, d) {
    J(d) ? d.forEach((p) => v(p.bind(n))) : d && v(d.bind(n));
  }
  if (E(cr, m), E(Xl, g), E(fr, y), E(dr, A), E(rr, I), E(ar, _), E(gr, le), E(mr, ee), E(pr, Z), E(hr, q), E(Zl, D), E(vr, ce), J(ge))
    if (ge.length) {
      const v = e.exposed || (e.exposed = {});
      ge.forEach((d) => {
        Object.defineProperty(v, d, {
          get: () => n[d],
          set: (p) => n[d] = p,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Y && e.render === et && (e.render = Y), ke != null && (e.inheritAttrs = ke), C && (e.components = C), P && (e.directives = P), ce && $s(e);
}
function wr(e, t, n = et) {
  J(e) && (e = Vl(e));
  for (const l in e) {
    const i = e[l];
    let s;
    me(i) ? "default" in i ? s = $n(
      i.from || l,
      i.default,
      !0
    ) : s = $n(i.from || l) : s = $n(i), Ee(s) ? Object.defineProperty(t, l, {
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
function Ms(e, t, n, l) {
  let i = l.includes(".") ? Hs(n, l) : () => n[l];
  if (Se(e)) {
    const s = t[e];
    ne(s) && ut(i, s);
  } else if (ne(e))
    ut(i, e.bind(n));
  else if (me(e))
    if (J(e))
      e.forEach((s) => Ms(s, t, n, l));
    else {
      const s = ne(e.handler) ? e.handler.bind(n) : t[e.handler];
      ne(s) && ut(i, s, e);
    }
}
function Os(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: i,
    optionsCache: s,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = s.get(t);
  let a;
  return r ? a = r : !i.length && !n && !l ? a = t : (a = {}, i.length && i.forEach(
    (u) => Fn(a, u, o, !0)
  ), Fn(a, t, o)), me(t) && s.set(t, a), a;
}
function Fn(e, t, n, l = !1) {
  const { mixins: i, extends: s } = t;
  s && Fn(e, s, n, !0), i && i.forEach(
    (o) => Fn(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const r = kr[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const kr = {
  data: xi,
  props: wi,
  emits: wi,
  // objects
  methods: Yt,
  computed: Yt,
  // lifecycle
  beforeCreate: Me,
  created: Me,
  beforeMount: Me,
  mounted: Me,
  beforeUpdate: Me,
  updated: Me,
  beforeDestroy: Me,
  beforeUnmount: Me,
  destroyed: Me,
  unmounted: Me,
  activated: Me,
  deactivated: Me,
  errorCaptured: Me,
  serverPrefetch: Me,
  // assets
  components: Yt,
  directives: Yt,
  // watch
  watch: Cr,
  // provide / inject
  provide: xi,
  inject: Sr
};
function xi(e, t) {
  return t ? e ? function() {
    return $e(
      ne(e) ? e.call(this, this) : e,
      ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Sr(e, t) {
  return Yt(Vl(e), Vl(t));
}
function Vl(e) {
  if (J(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Me(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Yt(e, t) {
  return e ? $e(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function wi(e, t) {
  return e ? J(e) && J(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : $e(
    /* @__PURE__ */ Object.create(null),
    Dn(e),
    Dn(t ?? {})
  ) : t;
}
function Cr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = $e(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = Me(e[l], t[l]);
  return n;
}
function Us() {
  return {
    app: null,
    config: {
      isNativeTag: Gi,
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
let Tr = 0;
function $r(e, t) {
  return function(l, i = null) {
    ne(l) || (l = $e({}, l)), i != null && !me(i) && (i = null);
    const s = Us(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const u = s.app = {
      _uid: Tr++,
      _component: l,
      _props: i,
      _container: null,
      _context: s,
      _instance: null,
      version: oa,
      get config() {
        return s.config;
      },
      set config(f) {
      },
      use(f, ...m) {
        return o.has(f) || (f && ne(f.install) ? (o.add(f), f.install(u, ...m)) : ne(f) && (o.add(f), f(u, ...m))), u;
      },
      mixin(f) {
        return s.mixins.includes(f) || s.mixins.push(f), u;
      },
      component(f, m) {
        return m ? (s.components[f] = m, u) : s.components[f];
      },
      directive(f, m) {
        return m ? (s.directives[f] = m, u) : s.directives[f];
      },
      mount(f, m, g) {
        if (!a) {
          const y = u._ceVNode || ue(l, i);
          return y.appContext = s, g === !0 ? g = "svg" : g === !1 && (g = void 0), e(y, f, g), a = !0, u._container = f, f.__vue_app__ = u, ll(y.component);
        }
      },
      onUnmount(f) {
        r.push(f);
      },
      unmount() {
        a && (tt(
          r,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(f, m) {
        return s.provides[f] = m, u;
      },
      runWithContext(f) {
        const m = _t;
        _t = u;
        try {
          return f();
        } finally {
          _t = m;
        }
      }
    };
    return u;
  };
}
let _t = null;
function Pr(e, t) {
  if (Ie) {
    let n = Ie.provides;
    const l = Ie.parent && Ie.parent.provides;
    l === n && (n = Ie.provides = Object.create(l)), n[e] = t;
  }
}
function $n(e, t, n = !1) {
  const l = ii();
  if (l || _t) {
    let i = _t ? _t._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && ne(t) ? t.call(l && l.proxy) : t;
  }
}
const Is = {}, Rs = () => Object.create(Is), Ds = (e) => Object.getPrototypeOf(e) === Is;
function Vr(e, t, n, l = !1) {
  const i = {}, s = Rs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Fs(e, t, i, s);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = l ? i : Ho(i) : e.type.props ? e.props = i : e.props = s, e.attrs = s;
}
function Er(e, t, n, l) {
  const {
    props: i,
    attrs: s,
    vnode: { patchFlag: o }
  } = e, r = de(i), [a] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        let g = f[m];
        if (tl(e.emitsOptions, g))
          continue;
        const y = t[g];
        if (a)
          if (he(s, g))
            y !== s[g] && (s[g] = y, u = !0);
          else {
            const A = ct(g);
            i[A] = El(
              a,
              r,
              A,
              y,
              e,
              !1
            );
          }
        else
          y !== s[g] && (s[g] = y, u = !0);
      }
    }
  } else {
    Fs(e, t, i, s) && (u = !0);
    let f;
    for (const m in r)
      (!t || // for camelCase
      !he(t, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = vt(m)) === m || !he(t, f))) && (a ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[m] = El(
        a,
        r,
        m,
        void 0,
        e,
        !0
      )) : delete i[m]);
    if (s !== r)
      for (const m in s)
        (!t || !he(t, m)) && (delete s[m], u = !0);
  }
  u && st(e.attrs, "set", "");
}
function Fs(e, t, n, l) {
  const [i, s] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (Xt(a))
        continue;
      const u = t[a];
      let f;
      i && he(i, f = ct(a)) ? !s || !s.includes(f) ? n[f] = u : (r || (r = {}))[f] = u : tl(e.emitsOptions, a) || (!(a in l) || u !== l[a]) && (l[a] = u, o = !0);
    }
  if (s) {
    const a = de(n), u = r || fe;
    for (let f = 0; f < s.length; f++) {
      const m = s[f];
      n[m] = El(
        i,
        a,
        m,
        u[m],
        e,
        !he(u, m)
      );
    }
  }
  return o;
}
function El(e, t, n, l, i, s) {
  const o = e[n];
  if (o != null) {
    const r = he(o, "default");
    if (r && l === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && ne(a)) {
        const { propsDefaults: u } = i;
        if (n in u)
          l = u[n];
        else {
          const f = mn(i);
          l = u[n] = a.call(
            null,
            t
          ), f();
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
const Ar = /* @__PURE__ */ new WeakMap();
function _s(e, t, n = !1) {
  const l = n ? Ar : t.propsCache, i = l.get(e);
  if (i)
    return i;
  const s = e.props, o = {}, r = [];
  let a = !1;
  if (!ne(e)) {
    const f = (m) => {
      a = !0;
      const [g, y] = _s(m, t, !0);
      $e(o, g), y && r.push(...y);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!s && !a)
    return me(e) && l.set(e, Ut), Ut;
  if (J(s))
    for (let f = 0; f < s.length; f++) {
      const m = ct(s[f]);
      ki(m) && (o[m] = fe);
    }
  else if (s)
    for (const f in s) {
      const m = ct(f);
      if (ki(m)) {
        const g = s[f], y = o[m] = J(g) || ne(g) ? { type: g } : $e({}, g), A = y.type;
        let I = !1, _ = !0;
        if (J(A))
          for (let R = 0; R < A.length; ++R) {
            const q = A[R], B = ne(q) && q.name;
            if (B === "Boolean") {
              I = !0;
              break;
            } else B === "String" && (_ = !1);
          }
        else
          I = ne(A) && A.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = I, y[
          1
          /* shouldCastTrue */
        ] = _, (I || he(y, "default")) && r.push(m);
      }
    }
  const u = [o, r];
  return me(e) && l.set(e, u), u;
}
function ki(e) {
  return e[0] !== "$" && !Xt(e);
}
const Ql = (e) => e === "_" || e === "_ctx" || e === "$stable", ei = (e) => J(e) ? e.map(Qe) : [Qe(e)], Mr = (e, t, n) => {
  if (t._n)
    return t;
  const l = $t((...i) => ei(t(...i)), n);
  return l._c = !1, l;
}, js = (e, t, n) => {
  const l = e._ctx;
  for (const i in e) {
    if (Ql(i)) continue;
    const s = e[i];
    if (ne(s))
      t[i] = Mr(i, s, l);
    else if (s != null) {
      const o = ei(s);
      t[i] = () => o;
    }
  }
}, Ns = (e, t) => {
  const n = ei(t);
  e.slots.default = () => n;
}, Ls = (e, t, n) => {
  for (const l in t)
    (n || !Ql(l)) && (e[l] = t[l]);
}, Or = (e, t, n) => {
  const l = e.slots = Rs();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Ls(l, t, n), n && Qi(l, "_", i, !0)) : js(t, l);
  } else t && Ns(e, t);
}, Ur = (e, t, n) => {
  const { vnode: l, slots: i } = e;
  let s = !0, o = fe;
  if (l.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? s = !1 : Ls(i, t, n) : (s = !t.$stable, js(t, i)), o = t;
  } else t && (Ns(e, t), o = { default: 1 });
  if (s)
    for (const r in i)
      !Ql(r) && o[r] == null && delete i[r];
}, Oe = Gr;
function Ir(e) {
  return Rr(e);
}
function Rr(e, t) {
  const n = zn();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: i,
    patchProp: s,
    createElement: o,
    createText: r,
    createComment: a,
    setText: u,
    setElementText: f,
    parentNode: m,
    nextSibling: g,
    setScopeId: y = et,
    insertStaticContent: A
  } = e, I = (c, h, w, M = null, $ = null, V = null, L = void 0, N = null, j = !!h.dynamicChildren) => {
    if (c === h)
      return;
    c && !Gt(c, h) && (M = gn(c), Ae(c, $, V, !0), c = null), h.patchFlag === -2 && (j = !1, h.dynamicChildren = null);
    const { type: O, ref: X, shapeFlag: K } = h;
    switch (O) {
      case nl:
        _(c, h, w, M);
        break;
      case ht:
        R(c, h, w, M);
        break;
      case vl:
        c == null && q(h, w, M, L);
        break;
      case z:
        C(
          c,
          h,
          w,
          M,
          $,
          V,
          L,
          N,
          j
        );
        break;
      default:
        K & 1 ? Y(
          c,
          h,
          w,
          M,
          $,
          V,
          L,
          N,
          j
        ) : K & 6 ? P(
          c,
          h,
          w,
          M,
          $,
          V,
          L,
          N,
          j
        ) : (K & 64 || K & 128) && O.process(
          c,
          h,
          w,
          M,
          $,
          V,
          L,
          N,
          j,
          qt
        );
    }
    X != null && $ ? tn(X, c && c.ref, V, h || c, !h) : X == null && c && c.ref != null && tn(c.ref, null, V, c, !0);
  }, _ = (c, h, w, M) => {
    if (c == null)
      l(
        h.el = r(h.children),
        w,
        M
      );
    else {
      const $ = h.el = c.el;
      h.children !== c.children && u($, h.children);
    }
  }, R = (c, h, w, M) => {
    c == null ? l(
      h.el = a(h.children || ""),
      w,
      M
    ) : h.el = c.el;
  }, q = (c, h, w, M) => {
    [c.el, c.anchor] = A(
      c.children,
      h,
      w,
      M,
      c.el,
      c.anchor
    );
  }, B = ({ el: c, anchor: h }, w, M) => {
    let $;
    for (; c && c !== h; )
      $ = g(c), l(c, w, M), c = $;
    l(h, w, M);
  }, D = ({ el: c, anchor: h }) => {
    let w;
    for (; c && c !== h; )
      w = g(c), i(c), c = w;
    i(h);
  }, Y = (c, h, w, M, $, V, L, N, j) => {
    h.type === "svg" ? L = "svg" : h.type === "math" && (L = "mathml"), c == null ? ee(
      h,
      w,
      M,
      $,
      V,
      L,
      N,
      j
    ) : ce(
      c,
      h,
      $,
      V,
      L,
      N,
      j
    );
  }, ee = (c, h, w, M, $, V, L, N) => {
    let j, O;
    const { props: X, shapeFlag: K, transition: G, dirs: Q } = c;
    if (j = c.el = o(
      c.type,
      V,
      X && X.is,
      X
    ), K & 8 ? f(j, c.children) : K & 16 && le(
      c.children,
      j,
      null,
      M,
      $,
      hl(c, V),
      L,
      N
    ), Q && kt(c, null, M, "created"), Z(j, c, c.scopeId, L, M), X) {
      for (const be in X)
        be !== "value" && !Xt(be) && s(j, be, null, X[be], V, M);
      "value" in X && s(j, "value", null, X.value, V), (O = X.onVnodeBeforeMount) && Xe(O, M, c);
    }
    Q && kt(c, null, M, "beforeMount");
    const se = Dr($, G);
    se && G.beforeEnter(j), l(j, h, w), ((O = X && X.onVnodeMounted) || se || Q) && Oe(() => {
      O && Xe(O, M, c), se && G.enter(j), Q && kt(c, null, M, "mounted");
    }, $);
  }, Z = (c, h, w, M, $) => {
    if (w && y(c, w), M)
      for (let V = 0; V < M.length; V++)
        y(c, M[V]);
    if ($) {
      let V = $.subTree;
      if (h === V || Ws(V.type) && (V.ssContent === h || V.ssFallback === h)) {
        const L = $.vnode;
        Z(
          c,
          L,
          L.scopeId,
          L.slotScopeIds,
          $.parent
        );
      }
    }
  }, le = (c, h, w, M, $, V, L, N, j = 0) => {
    for (let O = j; O < c.length; O++) {
      const X = c[O] = N ? gt(c[O]) : Qe(c[O]);
      I(
        null,
        X,
        h,
        w,
        M,
        $,
        V,
        L,
        N
      );
    }
  }, ce = (c, h, w, M, $, V, L) => {
    const N = h.el = c.el;
    let { patchFlag: j, dynamicChildren: O, dirs: X } = h;
    j |= c.patchFlag & 16;
    const K = c.props || fe, G = h.props || fe;
    let Q;
    if (w && St(w, !1), (Q = G.onVnodeBeforeUpdate) && Xe(Q, w, h, c), X && kt(h, c, w, "beforeUpdate"), w && St(w, !0), (K.innerHTML && G.innerHTML == null || K.textContent && G.textContent == null) && f(N, ""), O ? ge(
      c.dynamicChildren,
      O,
      N,
      w,
      M,
      hl(h, $),
      V
    ) : L || d(
      c,
      h,
      N,
      null,
      w,
      M,
      hl(h, $),
      V,
      !1
    ), j > 0) {
      if (j & 16)
        ke(N, K, G, w, $);
      else if (j & 2 && K.class !== G.class && s(N, "class", null, G.class, $), j & 4 && s(N, "style", K.style, G.style, $), j & 8) {
        const se = h.dynamicProps;
        for (let be = 0; be < se.length; be++) {
          const pe = se[be], De = K[pe], Fe = G[pe];
          (Fe !== De || pe === "value") && s(N, pe, De, Fe, $, w);
        }
      }
      j & 1 && c.children !== h.children && f(N, h.children);
    } else !L && O == null && ke(N, K, G, w, $);
    ((Q = G.onVnodeUpdated) || X) && Oe(() => {
      Q && Xe(Q, w, h, c), X && kt(h, c, w, "updated");
    }, M);
  }, ge = (c, h, w, M, $, V, L) => {
    for (let N = 0; N < h.length; N++) {
      const j = c[N], O = h[N], X = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        j.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (j.type === z || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Gt(j, O) || // - In the case of a component, it could contain anything.
        j.shapeFlag & 198) ? m(j.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          w
        )
      );
      I(
        j,
        O,
        X,
        null,
        M,
        $,
        V,
        L,
        !0
      );
    }
  }, ke = (c, h, w, M, $) => {
    if (h !== w) {
      if (h !== fe)
        for (const V in h)
          !Xt(V) && !(V in w) && s(
            c,
            V,
            h[V],
            null,
            $,
            M
          );
      for (const V in w) {
        if (Xt(V)) continue;
        const L = w[V], N = h[V];
        L !== N && V !== "value" && s(c, V, N, L, $, M);
      }
      "value" in w && s(c, "value", h.value, w.value, $);
    }
  }, C = (c, h, w, M, $, V, L, N, j) => {
    const O = h.el = c ? c.el : r(""), X = h.anchor = c ? c.anchor : r("");
    let { patchFlag: K, dynamicChildren: G, slotScopeIds: Q } = h;
    Q && (N = N ? N.concat(Q) : Q), c == null ? (l(O, w, M), l(X, w, M), le(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      w,
      X,
      $,
      V,
      L,
      N,
      j
    )) : K > 0 && K & 64 && G && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (ge(
      c.dynamicChildren,
      G,
      w,
      $,
      V,
      L,
      N
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || $ && h === $.subTree) && ti(
      c,
      h,
      !0
      /* shallow */
    )) : d(
      c,
      h,
      w,
      X,
      $,
      V,
      L,
      N,
      j
    );
  }, P = (c, h, w, M, $, V, L, N, j) => {
    h.slotScopeIds = N, c == null ? h.shapeFlag & 512 ? $.ctx.activate(
      h,
      w,
      M,
      L,
      j
    ) : U(
      h,
      w,
      M,
      $,
      V,
      L,
      j
    ) : F(c, h, j);
  }, U = (c, h, w, M, $, V, L) => {
    const N = c.component = ea(
      c,
      M,
      $
    );
    if (Ps(c) && (N.ctx.renderer = qt), ta(N, !1, L), N.asyncDep) {
      if ($ && $.registerDep(N, E, L), !c.el) {
        const j = N.subTree = ue(ht);
        R(null, j, h, w), c.placeholder = j.el;
      }
    } else
      E(
        N,
        c,
        h,
        w,
        $,
        V,
        L
      );
  }, F = (c, h, w) => {
    const M = h.component = c.component;
    if (Wr(c, h, w))
      if (M.asyncDep && !M.asyncResolved) {
        v(M, h, w);
        return;
      } else
        M.next = h, M.update();
    else
      h.el = c.el, M.vnode = h;
  }, E = (c, h, w, M, $, V, L) => {
    const N = () => {
      if (c.isMounted) {
        let { next: K, bu: G, u: Q, parent: se, vnode: be } = c;
        {
          const Je = Bs(c);
          if (Je) {
            K && (K.el = be.el, v(c, K, L)), Je.asyncDep.then(() => {
              c.isUnmounted || N();
            });
            return;
          }
        }
        let pe = K, De;
        St(c, !1), K ? (K.el = be.el, v(c, K, L)) : K = be, G && Cn(G), (De = K.props && K.props.onVnodeBeforeUpdate) && Xe(De, se, K, be), St(c, !0);
        const Fe = Ci(c), Ge = c.subTree;
        c.subTree = Fe, I(
          Ge,
          Fe,
          // parent may have changed if it's in a teleport
          m(Ge.el),
          // anchor may have changed if it's in a fragment
          gn(Ge),
          c,
          $,
          V
        ), K.el = Fe.el, pe === null && zr(c, Fe.el), Q && Oe(Q, $), (De = K.props && K.props.onVnodeUpdated) && Oe(
          () => Xe(De, se, K, be),
          $
        );
      } else {
        let K;
        const { el: G, props: Q } = h, { bm: se, m: be, parent: pe, root: De, type: Fe } = c, Ge = Ft(h);
        St(c, !1), se && Cn(se), !Ge && (K = Q && Q.onVnodeBeforeMount) && Xe(K, pe, h), St(c, !0);
        {
          De.ce && // @ts-expect-error _def is private
          De.ce._def.shadowRoot !== !1 && De.ce._injectChildStyle(Fe);
          const Je = c.subTree = Ci(c);
          I(
            null,
            Je,
            w,
            M,
            c,
            $,
            V
          ), h.el = Je.el;
        }
        if (be && Oe(be, $), !Ge && (K = Q && Q.onVnodeMounted)) {
          const Je = h;
          Oe(
            () => Xe(K, pe, Je),
            $
          );
        }
        (h.shapeFlag & 256 || pe && Ft(pe.vnode) && pe.vnode.shapeFlag & 256) && c.a && Oe(c.a, $), c.isMounted = !0, h = w = M = null;
      }
    };
    c.scope.on();
    const j = c.effect = new ls(N);
    c.scope.off();
    const O = c.update = j.run.bind(j), X = c.job = j.runIfDirty.bind(j);
    X.i = c, X.id = c.uid, j.scheduler = () => Jl(X), St(c, !0), O();
  }, v = (c, h, w) => {
    h.component = c;
    const M = c.vnode.props;
    c.vnode = h, c.next = null, Er(c, h.props, M, w), Ur(c, h.children, w), ft(), vi(c), dt();
  }, d = (c, h, w, M, $, V, L, N, j = !1) => {
    const O = c && c.children, X = c ? c.shapeFlag : 0, K = h.children, { patchFlag: G, shapeFlag: Q } = h;
    if (G > 0) {
      if (G & 128) {
        T(
          O,
          K,
          w,
          M,
          $,
          V,
          L,
          N,
          j
        );
        return;
      } else if (G & 256) {
        p(
          O,
          K,
          w,
          M,
          $,
          V,
          L,
          N,
          j
        );
        return;
      }
    }
    Q & 8 ? (X & 16 && Kt(O, $, V), K !== O && f(w, K)) : X & 16 ? Q & 16 ? T(
      O,
      K,
      w,
      M,
      $,
      V,
      L,
      N,
      j
    ) : Kt(O, $, V, !0) : (X & 8 && f(w, ""), Q & 16 && le(
      K,
      w,
      M,
      $,
      V,
      L,
      N,
      j
    ));
  }, p = (c, h, w, M, $, V, L, N, j) => {
    c = c || Ut, h = h || Ut;
    const O = c.length, X = h.length, K = Math.min(O, X);
    let G;
    for (G = 0; G < K; G++) {
      const Q = h[G] = j ? gt(h[G]) : Qe(h[G]);
      I(
        c[G],
        Q,
        w,
        null,
        $,
        V,
        L,
        N,
        j
      );
    }
    O > X ? Kt(
      c,
      $,
      V,
      !0,
      !1,
      K
    ) : le(
      h,
      w,
      M,
      $,
      V,
      L,
      N,
      j,
      K
    );
  }, T = (c, h, w, M, $, V, L, N, j) => {
    let O = 0;
    const X = h.length;
    let K = c.length - 1, G = X - 1;
    for (; O <= K && O <= G; ) {
      const Q = c[O], se = h[O] = j ? gt(h[O]) : Qe(h[O]);
      if (Gt(Q, se))
        I(
          Q,
          se,
          w,
          null,
          $,
          V,
          L,
          N,
          j
        );
      else
        break;
      O++;
    }
    for (; O <= K && O <= G; ) {
      const Q = c[K], se = h[G] = j ? gt(h[G]) : Qe(h[G]);
      if (Gt(Q, se))
        I(
          Q,
          se,
          w,
          null,
          $,
          V,
          L,
          N,
          j
        );
      else
        break;
      K--, G--;
    }
    if (O > K) {
      if (O <= G) {
        const Q = G + 1, se = Q < X ? h[Q].el : M;
        for (; O <= G; )
          I(
            null,
            h[O] = j ? gt(h[O]) : Qe(h[O]),
            w,
            se,
            $,
            V,
            L,
            N,
            j
          ), O++;
      }
    } else if (O > G)
      for (; O <= K; )
        Ae(c[O], $, V, !0), O++;
    else {
      const Q = O, se = O, be = /* @__PURE__ */ new Map();
      for (O = se; O <= G; O++) {
        const Ne = h[O] = j ? gt(h[O]) : Qe(h[O]);
        Ne.key != null && be.set(Ne.key, O);
      }
      let pe, De = 0;
      const Fe = G - se + 1;
      let Ge = !1, Je = 0;
      const Wt = new Array(Fe);
      for (O = 0; O < Fe; O++) Wt[O] = 0;
      for (O = Q; O <= K; O++) {
        const Ne = c[O];
        if (De >= Fe) {
          Ae(Ne, $, V, !0);
          continue;
        }
        let Ye;
        if (Ne.key != null)
          Ye = be.get(Ne.key);
        else
          for (pe = se; pe <= G; pe++)
            if (Wt[pe - se] === 0 && Gt(Ne, h[pe])) {
              Ye = pe;
              break;
            }
        Ye === void 0 ? Ae(Ne, $, V, !0) : (Wt[Ye - se] = O + 1, Ye >= Je ? Je = Ye : Ge = !0, I(
          Ne,
          h[Ye],
          w,
          null,
          $,
          V,
          L,
          N,
          j
        ), De++);
      }
      const ri = Ge ? Fr(Wt) : Ut;
      for (pe = ri.length - 1, O = Fe - 1; O >= 0; O--) {
        const Ne = se + O, Ye = h[Ne], ai = h[Ne + 1], ui = Ne + 1 < X ? (
          // #13559, fallback to el placeholder for unresolved async component
          ai.el || ai.placeholder
        ) : M;
        Wt[O] === 0 ? I(
          null,
          Ye,
          w,
          ui,
          $,
          V,
          L,
          N,
          j
        ) : Ge && (pe < 0 || O !== ri[pe] ? ie(Ye, w, ui, 2) : pe--);
      }
    }
  }, ie = (c, h, w, M, $ = null) => {
    const { el: V, type: L, transition: N, children: j, shapeFlag: O } = c;
    if (O & 6) {
      ie(c.component.subTree, h, w, M);
      return;
    }
    if (O & 128) {
      c.suspense.move(h, w, M);
      return;
    }
    if (O & 64) {
      L.move(c, h, w, qt);
      return;
    }
    if (L === z) {
      l(V, h, w);
      for (let K = 0; K < j.length; K++)
        ie(j[K], h, w, M);
      l(c.anchor, h, w);
      return;
    }
    if (L === vl) {
      B(c, h, w);
      return;
    }
    if (M !== 2 && O & 1 && N)
      if (M === 0)
        N.beforeEnter(V), l(V, h, w), Oe(() => N.enter(V), $);
      else {
        const { leave: K, delayLeave: G, afterLeave: Q } = N, se = () => {
          c.ctx.isUnmounted ? i(V) : l(V, h, w);
        }, be = () => {
          V._isLeaving && V[or](
            !0
            /* cancelled */
          ), K(V, () => {
            se(), Q && Q();
          });
        };
        G ? G(V, se, be) : be();
      }
    else
      l(V, h, w);
  }, Ae = (c, h, w, M = !1, $ = !1) => {
    const {
      type: V,
      props: L,
      ref: N,
      children: j,
      dynamicChildren: O,
      shapeFlag: X,
      patchFlag: K,
      dirs: G,
      cacheIndex: Q
    } = c;
    if (K === -2 && ($ = !1), N != null && (ft(), tn(N, null, w, c, !0), dt()), Q != null && (h.renderCache[Q] = void 0), X & 256) {
      h.ctx.deactivate(c);
      return;
    }
    const se = X & 1 && G, be = !Ft(c);
    let pe;
    if (be && (pe = L && L.onVnodeBeforeUnmount) && Xe(pe, h, c), X & 6)
      co(c.component, w, M);
    else {
      if (X & 128) {
        c.suspense.unmount(w, M);
        return;
      }
      se && kt(c, null, h, "beforeUnmount"), X & 64 ? c.type.remove(
        c,
        h,
        w,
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
        w,
        !1,
        !0
      ) : (V === z && K & 384 || !$ && X & 16) && Kt(j, h, w), M && si(c);
    }
    (be && (pe = L && L.onVnodeUnmounted) || se) && Oe(() => {
      pe && Xe(pe, h, c), se && kt(c, null, h, "unmounted");
    }, w);
  }, si = (c) => {
    const { type: h, el: w, anchor: M, transition: $ } = c;
    if (h === z) {
      uo(w, M);
      return;
    }
    if (h === vl) {
      D(c);
      return;
    }
    const V = () => {
      i(w), $ && !$.persisted && $.afterLeave && $.afterLeave();
    };
    if (c.shapeFlag & 1 && $ && !$.persisted) {
      const { leave: L, delayLeave: N } = $, j = () => L(w, V);
      N ? N(c.el, V, j) : j();
    } else
      V();
  }, uo = (c, h) => {
    let w;
    for (; c !== h; )
      w = g(c), i(c), c = w;
    i(h);
  }, co = (c, h, w) => {
    const { bum: M, scope: $, job: V, subTree: L, um: N, m: j, a: O } = c;
    Si(j), Si(O), M && Cn(M), $.stop(), V && (V.flags |= 8, Ae(L, c, h, w)), N && Oe(N, h), Oe(() => {
      c.isUnmounted = !0;
    }, h);
  }, Kt = (c, h, w, M = !1, $ = !1, V = 0) => {
    for (let L = V; L < c.length; L++)
      Ae(c[L], h, w, M, $);
  }, gn = (c) => {
    if (c.shapeFlag & 6)
      return gn(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const h = g(c.anchor || c.el), w = h && h[Ss];
    return w ? g(w) : h;
  };
  let ol = !1;
  const oi = (c, h, w) => {
    c == null ? h._vnode && Ae(h._vnode, null, null, !0) : I(
      h._vnode || null,
      c,
      h,
      null,
      null,
      null,
      w
    ), h._vnode = c, ol || (ol = !0, vi(), xs(), ol = !1);
  }, qt = {
    p: I,
    um: Ae,
    m: ie,
    r: si,
    mt: U,
    mc: le,
    pc: d,
    pbc: ge,
    n: gn,
    o: e
  };
  return {
    render: oi,
    hydrate: void 0,
    createApp: $r(oi)
  };
}
function hl({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function St({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Dr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ti(e, t, n = !1) {
  const l = e.children, i = t.children;
  if (J(l) && J(i))
    for (let s = 0; s < l.length; s++) {
      const o = l[s];
      let r = i[s];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = i[s] = gt(i[s]), r.el = o.el), !n && r.patchFlag !== -2 && ti(o, r)), r.type === nl && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = o.el), r.type === ht && !r.el && (r.el = o.el);
    }
}
function Fr(e) {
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
function Bs(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Bs(t);
}
function Si(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const _r = Symbol.for("v-scx"), jr = () => $n(_r);
function Nr(e, t) {
  return ni(
    e,
    null,
    { flush: "sync" }
  );
}
function ut(e, t, n) {
  return ni(e, t, n);
}
function ni(e, t, n = fe) {
  const { immediate: l, deep: i, flush: s, once: o } = n, r = $e({}, n), a = t && l || !t && s !== "post";
  let u;
  if (fn) {
    if (s === "sync") {
      const y = jr();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!a) {
      const y = () => {
      };
      return y.stop = et, y.resume = et, y.pause = et, y;
    }
  }
  const f = Ie;
  r.call = (y, A, I) => tt(y, f, A, I);
  let m = !1;
  s === "post" ? r.scheduler = (y) => {
    Oe(y, f && f.suspense);
  } : s !== "sync" && (m = !0, r.scheduler = (y, A) => {
    A ? y() : Jl(y);
  }), r.augmentJob = (y) => {
    t && (y.flags |= 4), m && (y.flags |= 2, f && (y.id = f.uid, y.i = f));
  };
  const g = Qo(e, t, r);
  return fn && (u ? u.push(g) : a && g()), g;
}
function Lr(e, t, n) {
  const l = this.proxy, i = Se(e) ? e.includes(".") ? Hs(l, e) : () => l[e] : e.bind(l, l);
  let s;
  ne(t) ? s = t : (s = t.handler, n = t);
  const o = mn(this), r = ni(i, s.bind(l), n);
  return o(), r;
}
function Hs(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let i = 0; i < n.length && l; i++)
      l = l[n[i]];
    return l;
  };
}
function pn(e, t, n = fe) {
  const l = ii(), i = ct(t), s = vt(t), o = Ks(e, i), r = Jo((a, u) => {
    let f, m = fe, g;
    return Nr(() => {
      const y = e[i];
      je(f, y) && (f = y, u());
    }), {
      get() {
        return a(), n.get ? n.get(f) : f;
      },
      set(y) {
        const A = n.set ? n.set(y) : y;
        if (!je(A, f) && !(m !== fe && je(y, m)))
          return;
        const I = l.vnode.props;
        I && // check if parent has passed v-model
        (t in I || i in I || s in I) && (`onUpdate:${t}` in I || `onUpdate:${i}` in I || `onUpdate:${s}` in I) || (f = y, u()), l.emit(`update:${t}`, A), je(y, A) && je(y, m) && !je(A, g) && u(), m = y, g = A;
      }
    };
  });
  return r[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? o || fe : r, done: !1 } : { done: !0 };
      }
    };
  }, r;
}
const Ks = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ct(t)}Modifiers`] || e[`${vt(t)}Modifiers`];
function Br(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || fe;
  let i = n;
  const s = t.startsWith("update:"), o = s && Ks(l, t.slice(7));
  o && (o.trim && (i = n.map((f) => Se(f) ? f.trim() : f)), o.number && (i = n.map(An)));
  let r, a = l[r = rl(t)] || // also try camelCase event handler (#2249)
  l[r = rl(ct(t))];
  !a && s && (a = l[r = rl(vt(t))]), a && tt(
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
const Hr = /* @__PURE__ */ new WeakMap();
function qs(e, t, n = !1) {
  const l = n ? Hr : t.emitsCache, i = l.get(e);
  if (i !== void 0)
    return i;
  const s = e.emits;
  let o = {}, r = !1;
  if (!ne(e)) {
    const a = (u) => {
      const f = qs(u, t, !0);
      f && (r = !0, $e(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !s && !r ? (me(e) && l.set(e, null), null) : (J(s) ? s.forEach((a) => o[a] = null) : $e(o, s), me(e) && l.set(e, o), o);
}
function tl(e, t) {
  return !e || !qn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), he(e, t[0].toLowerCase() + t.slice(1)) || he(e, vt(t)) || he(e, t));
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
    renderCache: f,
    props: m,
    data: g,
    setupState: y,
    ctx: A,
    inheritAttrs: I
  } = e, _ = In(e);
  let R, q;
  try {
    if (n.shapeFlag & 4) {
      const D = i || l, Y = D;
      R = Qe(
        u.call(
          Y,
          D,
          f,
          m,
          y,
          g,
          A
        )
      ), q = r;
    } else {
      const D = t;
      R = Qe(
        D.length > 1 ? D(
          m,
          { attrs: r, slots: o, emit: a }
        ) : D(
          m,
          null
        )
      ), q = t.props ? r : Kr(r);
    }
  } catch (D) {
    ln.length = 0, Yn(D, e, 1), R = ue(ht);
  }
  let B = R;
  if (q && I !== !1) {
    const D = Object.keys(q), { shapeFlag: Y } = B;
    D.length && Y & 7 && (s && D.some(Fl) && (q = qr(
      q,
      s
    )), B = Lt(B, q, !1, !0));
  }
  return n.dirs && (B = Lt(B, null, !1, !0), B.dirs = B.dirs ? B.dirs.concat(n.dirs) : n.dirs), n.transition && Yl(B, n.transition), R = B, In(_), R;
}
const Kr = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || qn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, qr = (e, t) => {
  const n = {};
  for (const l in e)
    (!Fl(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Wr(e, t, n) {
  const { props: l, children: i, component: s } = e, { props: o, children: r, patchFlag: a } = t, u = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return l ? Ti(l, o, u) : !!o;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        const g = f[m];
        if (o[g] !== l[g] && !tl(u, g))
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
    if (t[s] !== e[s] && !tl(n, s))
      return !0;
  }
  return !1;
}
function zr({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ws = (e) => e.__isSuspense;
function Gr(e, t) {
  t && t.pendingBranch ? J(e) ? t.effects.push(...e) : t.effects.push(e) : nr(e);
}
const z = Symbol.for("v-fgt"), nl = Symbol.for("v-txt"), ht = Symbol.for("v-cmt"), vl = Symbol.for("v-stc"), ln = [];
let Le = null;
function x(e = !1) {
  ln.push(Le = e ? null : []);
}
function Jr() {
  ln.pop(), Le = ln[ln.length - 1] || null;
}
let un = 1;
function _n(e, t = !1) {
  un += e, e < 0 && Le && t && (Le.hasOnce = !0);
}
function zs(e) {
  return e.dynamicChildren = un > 0 ? Le || Ut : null, Jr(), un > 0 && Le && Le.push(e), e;
}
function k(e, t, n, l, i, s) {
  return zs(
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
  return zs(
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
const Gs = ({ key: e }) => e ?? null, Pn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Se(e) || Ee(e) || ne(e) ? { i: Ve, r: e, k: t, f: !!n } : e : null);
function b(e, t = null, n = null, l = 0, i = null, s = e === z ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Gs(t),
    ref: t && Pn(t),
    scopeId: ks,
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
const ue = Yr;
function Yr(e, t = null, n = null, l = 0, i = null, s = !1) {
  if ((!e || e === br) && (e = ht), cn(e)) {
    const r = Lt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && li(r, n), un > 0 && !s && Le && (r.shapeFlag & 6 ? Le[Le.indexOf(e)] = r : Le.push(r)), r.patchFlag = -2, r;
  }
  if (sa(e) && (e = e.__vccOpts), t) {
    t = Xr(t);
    let { class: r, style: a } = t;
    r && !Se(r) && (t.class = hn(r)), me(a) && (Gl(a) && !J(a) && (a = $e({}, a)), t.style = Nl(a));
  }
  const o = Se(e) ? 1 : Ws(e) ? 128 : lr(e) ? 64 : me(e) ? 4 : ne(e) ? 2 : 0;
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
  return e ? Gl(e) || Ds(e) ? $e({}, e) : e : null;
}
function Lt(e, t, n = !1, l = !1) {
  const { props: i, ref: s, patchFlag: o, children: r, transition: a } = e, u = t ? jt(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Gs(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? J(s) ? s.concat(Pn(t)) : [s, Pn(t)] : Pn(t)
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
  return a && l && Yl(
    f,
    a.clone(f)
  ), f;
}
function ae(e = " ", t = 0) {
  return ue(nl, null, e, t);
}
function te(e = "", t = !1) {
  return t ? (x(), xt(ht, null, e)) : ue(ht, null, e);
}
function Qe(e) {
  return e == null || typeof e == "boolean" ? ue(ht) : J(e) ? ue(
    z,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : cn(e) ? gt(e) : ue(nl, null, String(e));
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
      !i && !Ds(t) ? t._ctx = Ve : i === 3 && Ve && (Ve.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ne(t) ? (t = { default: t, _ctx: Ve }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [ae(t)]) : n = 8);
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
        t.style = Nl([t.style, l.style]);
      else if (qn(i)) {
        const s = t[i], o = l[i];
        o && s !== o && !(J(s) && s.includes(o)) && (t[i] = s ? [].concat(s, o) : o);
      } else i !== "" && (t[i] = l[i]);
  }
  return t;
}
function Xe(e, t, n, l = null) {
  tt(e, t, 7, [
    n,
    l
  ]);
}
const Zr = Us();
let Qr = 0;
function ea(e, t, n) {
  const l = e.type, i = (t ? t.appContext : e.appContext) || Zr, s = {
    uid: Qr++,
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
    scope: new So(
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
    propsOptions: _s(l, i),
    emitsOptions: qs(l, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: fe,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: fe,
    data: fe,
    props: fe,
    attrs: fe,
    slots: fe,
    refs: fe,
    setupState: fe,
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
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = Br.bind(null, s), e.ce && e.ce(s), s;
}
let Ie = null;
const ii = () => Ie || Ve;
let jn, Al;
{
  const e = zn(), t = (n, l) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(l), (s) => {
      i.length > 1 ? i.forEach((o) => o(s)) : i[0](s);
    };
  };
  jn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ie = n
  ), Al = t(
    "__VUE_SSR_SETTERS__",
    (n) => fn = n
  );
}
const mn = (e) => {
  const t = Ie;
  return jn(e), e.scope.on(), () => {
    e.scope.off(), jn(t);
  };
}, $i = () => {
  Ie && Ie.scope.off(), jn(null);
};
function Js(e) {
  return e.vnode.shapeFlag & 4;
}
let fn = !1;
function ta(e, t = !1, n = !1) {
  t && Al(t);
  const { props: l, children: i } = e.vnode, s = Js(e);
  Vr(e, l, s, t), Or(e, i, n || t);
  const o = s ? na(e, t) : void 0;
  return t && Al(!1), o;
}
function na(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, yr);
  const { setup: l } = n;
  if (l) {
    ft();
    const i = e.setupContext = l.length > 1 ? ia(e) : null, s = mn(e), o = vn(
      l,
      e,
      0,
      [
        e.props,
        i
      ]
    ), r = Ji(o);
    if (dt(), s(), (r || e.sp) && !Ft(e) && $s(e), r) {
      if (o.then($i, $i), t)
        return o.then((a) => {
          Pi(e, a);
        }).catch((a) => {
          Yn(a, e, 0);
        });
      e.asyncDep = o;
    } else
      Pi(e, o);
  } else
    Ys(e);
}
function Pi(e, t, n) {
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = gs(t)), Ys(e);
}
function Ys(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || et);
  {
    const i = mn(e);
    ft();
    try {
      xr(e);
    } finally {
      dt(), i();
    }
  }
}
const la = {
  get(e, t) {
    return Pe(e, "get", ""), e[t];
  }
};
function ia(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, la),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ll(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(gs(Ko(e.exposed)), {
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
function sa(e) {
  return ne(e) && "__vccOpts" in e;
}
const we = (e, t) => Xo(e, t, fn);
function W(e, t, n) {
  try {
    _n(-1);
    const l = arguments.length;
    return l === 2 ? me(t) && !J(t) ? cn(t) ? ue(e, null, [t]) : ue(e, t) : ue(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && cn(n) && (n = [n]), ue(e, t, n));
  } finally {
    _n(1);
  }
}
const oa = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ml;
const Vi = typeof window < "u" && window.trustedTypes;
if (Vi)
  try {
    Ml = /* @__PURE__ */ Vi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Xs = Ml ? (e) => Ml.createHTML(e) : (e) => e, ra = "http://www.w3.org/2000/svg", aa = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, Ei = it && /* @__PURE__ */ it.createElement("template"), ua = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const i = t === "svg" ? it.createElementNS(ra, e) : t === "mathml" ? it.createElementNS(aa, e) : n ? it.createElement(e, { is: n }) : it.createElement(e);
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
      Ei.innerHTML = Xs(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Ei.content;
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
}, ca = Symbol("_vtc");
function fa(e, t, n) {
  const l = e[ca];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Nn = Symbol("_vod"), Zs = Symbol("_vsh"), da = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Nn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Jt(e, t);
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
  e.style.display = t ? e[Nn] : "none", e[Zs] = !t;
}
const ha = Symbol(""), va = /(?:^|;)\s*display\s*:/;
function pa(e, t, n) {
  const l = e.style, i = Se(n);
  let s = !1;
  if (n && !i) {
    if (t)
      if (Se(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && Vn(l, r, "");
        }
      else
        for (const o in t)
          n[o] == null && Vn(l, o, "");
    for (const o in n)
      o === "display" && (s = !0), Vn(l, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = l[ha];
      o && (n += ";" + o), l.cssText = n, s = va.test(n);
    }
  } else t && e.removeAttribute("style");
  Nn in e && (e[Nn] = s ? l.display : "", e[Zs] && (l.display = "none"));
}
const Ai = /\s*!important$/;
function Vn(e, t, n) {
  if (J(n))
    n.forEach((l) => Vn(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = ma(e, t);
    Ai.test(n) ? e.setProperty(
      vt(l),
      n.replace(Ai, ""),
      "important"
    ) : e[l] = n;
  }
}
const Mi = ["Webkit", "Moz", "ms"], pl = {};
function ma(e, t) {
  const n = pl[t];
  if (n)
    return n;
  let l = ct(t);
  if (l !== "filter" && l in e)
    return pl[t] = l;
  l = Zi(l);
  for (let i = 0; i < Mi.length; i++) {
    const s = Mi[i] + l;
    if (s in e)
      return pl[t] = s;
  }
  return t;
}
const Oi = "http://www.w3.org/1999/xlink";
function Ui(e, t, n, l, i, s = wo(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Oi, t.slice(6, t.length)) : e.setAttributeNS(Oi, t, n) : n == null || s && !es(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : ze(n) ? String(n) : n
  );
}
function Ii(e, t, n, l, i) {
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
    r === "boolean" ? n = es(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
function ga(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Ri = Symbol("_vei");
function ba(e, t, n, l, i = null) {
  const s = e[Ri] || (e[Ri] = {}), o = s[t];
  if (l && o)
    o.value = l;
  else {
    const [r, a] = ya(t);
    if (l) {
      const u = s[t] = ka(
        l,
        i
      );
      rt(e, r, u, a);
    } else o && (ga(e, r, o, a), s[t] = void 0);
  }
}
const Di = /(?:Once|Passive|Capture)$/;
function ya(e) {
  let t;
  if (Di.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Di); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : vt(e.slice(2)), t];
}
let ml = 0;
const xa = /* @__PURE__ */ Promise.resolve(), wa = () => ml || (xa.then(() => ml = 0), ml = Date.now());
function ka(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    tt(
      Sa(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = wa(), n;
}
function Sa(e, t) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ca = (e, t, n, l, i, s) => {
  const o = i === "svg";
  t === "class" ? fa(e, l, o) : t === "style" ? pa(e, n, l) : qn(t) ? Fl(t) || ba(e, t, n, l, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ta(e, t, l, o)) ? (Ii(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ui(e, t, l, o, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Se(l)) ? Ii(e, ct(t), l, s, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Ui(e, t, l, o));
};
function Ta(e, t, n, l) {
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
const wt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return J(t) ? (n) => Cn(t, n) : t;
};
function $a(e) {
  e.target.composing = !0;
}
function _i(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ke = Symbol("_assign"), Ce = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, i) {
    e[Ke] = wt(i);
    const s = l || i.props && i.props.type === "number";
    rt(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let r = e.value;
      n && (r = r.trim()), s && (r = An(r)), e[Ke](r);
    }), n && rt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (rt(e, "compositionstart", $a), rt(e, "compositionend", _i), rt(e, "change", _i));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: i, number: s } }, o) {
    if (e[Ke] = wt(o), e.composing) return;
    const r = (s || e.type === "number") && !/^0\d/.test(e.value) ? An(e.value) : e.value, a = t ?? "";
    r !== a && (document.activeElement === e && e.type !== "range" && (l && t === n || i && e.value.trim() === a) || (e.value = a));
  }
}, Ln = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ke] = wt(n), rt(e, "change", () => {
      const l = e._modelValue, i = Bt(e), s = e.checked, o = e[Ke];
      if (J(l)) {
        const r = Ll(l, i), a = r !== -1;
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
        o(eo(e, s));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ji,
  beforeUpdate(e, t, n) {
    e[Ke] = wt(n), ji(e, t, n);
  }
};
function ji(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let i;
  if (J(t))
    i = Ll(t, l.props.value) > -1;
  else if (Ht(t))
    i = t.has(l.props.value);
  else {
    if (t === n) return;
    i = Vt(t, eo(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const Qs = {
  created(e, { value: t }, n) {
    e.checked = Vt(t, n.props.value), e[Ke] = wt(n), rt(e, "change", () => {
      e[Ke](Bt(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Ke] = wt(l), t !== n && (e.checked = Vt(t, l.props.value));
  }
}, Be = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const i = Ht(t);
    rt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? An(Bt(o)) : Bt(o)
      );
      e[Ke](
        e.multiple ? i ? new Set(s) : s : s[0]
      ), e._assigning = !0, Xn(() => {
        e._assigning = !1;
      });
    }), e[Ke] = wt(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Ni(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Ke] = wt(n);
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
          a === "string" || a === "number" ? o.selected = t.some((u) => String(u) === String(r)) : o.selected = Ll(t, r) > -1;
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
function eo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Pa = {
  created(e, t, n) {
    kn(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    kn(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    kn(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    kn(e, t, n, l, "updated");
  }
};
function Va(e, t) {
  switch (e) {
    case "SELECT":
      return Be;
    case "TEXTAREA":
      return Ce;
    default:
      switch (t) {
        case "checkbox":
          return Ln;
        case "radio":
          return Qs;
        default:
          return Ce;
      }
  }
}
function kn(e, t, n, l, i) {
  const o = Va(
    e.tagName,
    n.props && n.props.type
  )[i];
  o && o(e, t, n, l);
}
const Ea = ["ctrl", "shift", "alt", "meta"], Aa = {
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
}, Re = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((i, ...s) => {
    for (let o = 0; o < t.length; o++) {
      const r = Aa[t[o]];
      if (r && r(i, t)) return;
    }
    return e(i, ...s);
  }));
}, Ma = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ol = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((i) => {
    if (!("key" in i))
      return;
    const s = vt(i.key);
    if (t.some(
      (o) => o === s || Ma[o] === s
    ))
      return e(i);
  }));
}, Oa = /* @__PURE__ */ $e({ patchProp: Ca }, ua);
let Li;
function Ua() {
  return Li || (Li = Ir(Oa));
}
const Ia = ((...e) => {
  const t = Ua().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const i = Da(l);
    if (!i) return;
    const s = t._component;
    !ne(s) && !s.render && !s.template && (s.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Ra(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Ra(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Da(e) {
  return Se(e) ? document.querySelector(e) : e;
}
const Fa = ["aria-labelledby"], _a = { class: "between" }, ja = ["id"], to = {
  __name: "Overlay",
  props: /* @__PURE__ */ Nt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = pn(e, "modelValue"), n = H(), l = Qn();
    return ut(
      [t, n],
      ([i, s]) => {
        s && (i ? s.showModal() : s.close());
      },
      { flush: "post" }
    ), (i, s) => (x(), k("dialog", {
      ref_key: "el",
      ref: n,
      class: hn(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": xe(l),
      onClose: s[1] || (s[1] = (o) => t.value = !1),
      onClick: s[2] || (s[2] = Re((o) => n.value.close(), ["self"]))
    }, [
      b("div", null, [
        b("div", _a, [
          b("h2", { id: xe(l) }, S(e.title), 9, ja),
          b("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = (o) => n.value.close())
          }, " × ")
        ]),
        Es(i.$slots, "default")
      ])
    ], 42, Fa));
  }
}, Na = { class: "ck-field" }, La = ["for"], Ba = ["id", "aria-describedby", "aria-invalid"], Ha = ["value"], Ka = ["id", "aria-describedby", "aria-invalid"], qa = ["id", "aria-describedby", "aria-invalid"], Wa = ["id"], za = { key: 0 }, qe = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (l, i) => (x(), k("div", Na, [
      b("label", { for: xe(n) }, S(e.label), 9, La),
      e.options ? oe((x(), k("select", jt({ key: 0 }, l.$attrs, {
        id: xe(n),
        "onUpdate:modelValue": i[0] || (i[0] = (s) => t.value = s),
        "aria-describedby": xe(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (x(!0), k(z, null, ve(e.options, (s) => (x(), k("option", {
          key: s,
          value: s
        }, S(s), 9, Ha))), 128))
      ], 16, Ba)), [
        [Be, t.value]
      ]) : e.multiline ? oe((x(), k("textarea", jt({ key: 1 }, l.$attrs, {
        id: xe(n),
        "onUpdate:modelValue": i[1] || (i[1] = (s) => t.value = s),
        "aria-describedby": xe(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Ka)), [
        [Ce, t.value]
      ]) : oe((x(), k("input", jt({ key: 2 }, l.$attrs, {
        id: xe(n),
        "onUpdate:modelValue": i[2] || (i[2] = (s) => t.value = s),
        "aria-describedby": xe(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, qa)), [
        [Pa, t.value]
      ]),
      b("small", {
        id: xe(n) + "-hint",
        "aria-live": "polite"
      }, [
        ae(S(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (x(), k("span", za, S(String(t.value ?? "").length) + " از " + S(l.$attrs.maxlength) + " نویسه", 1)) : te("", !0)
      ], 8, Wa)
    ]));
  }
}), Ga = { class: "ck-choice" }, Ja = ["value"], Ya = ["indeterminate", "role"], En = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (n, l) => (x(), k("label", Ga, [
      e.kind === "radio" ? oe((x(), k("input", jt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
        value: e.option
      }, n.$attrs), null, 16, Ja)), [
        [Qs, t.value]
      ]) : oe((x(), k("input", jt({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, Ya)), [
        [Ln, t.value]
      ]),
      Es(n.$slots, "default")
    ]));
  }
}), Xa = { class: "library" }, Za = { class: "media-space" }, Qa = ["max", "value", "aria-label"], eu = ["accept"], tu = ["disabled"], nu = { value: "" }, lu = ["disabled"], iu = {
  key: 0,
  role: "alert"
}, su = { role: "status" }, ou = { class: "media-cards" }, ru = ["onClick"], au = ["src", "alt"], uu = { key: 1 }, cu = { key: 1 }, fu = {
  key: 2,
  class: "pair"
}, du = ["disabled"], hu = ["disabled"], vu = ["src", "alt"], pu = ["href"], mu = {
  key: 1,
  role: "alert"
}, gu = ["disabled"], bu = ["disabled"], no = /* @__PURE__ */ Zn({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = H([]), i = H([]), s = H(0), o = H(0), r = H(0), a = H(0), u = H(""), f = H(""), m = H(!1), g = H(!1), y = H(""), A = H(""), I = H(!1), _ = H(), R = H(), q = H(""), B = H(!!e.picker), D = (C) => "/media/library/" + C;
    function Y(C) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        C >= 1073741824 ? C / 1073741824 : C >= 1048576 ? C / 1048576 : C / 1024
      ) + (C >= 1073741824 ? " GiB" : C >= 1048576 ? " MiB" : " KiB");
    }
    async function ee(C, P = "GET", U) {
      const F = await fetch("/api/v1/media" + C, {
        method: P,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": U instanceof File ? "application/octet-stream" : "application/json"
        },
        body: U,
        cache: "no-store"
      });
      if (!F.ok) throw F.status;
      if (F.status !== 204) return F.json();
    }
    async function Z(C) {
      if (!g.value) {
        g.value = !0, y.value = "", A.value = "";
        try {
          await C();
        } catch (P) {
          const U = {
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
          y.value = U[Number(P)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          g.value = !1;
        }
      }
    }
    async function le(C = 0) {
      const P = await ee(
        "?" + new URLSearchParams({
          q: u.value,
          folder: f.value,
          unused: m.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(C)
        })
      );
      l.value = P.files, i.value = P.folders, s.value = P.used, o.value = P.quota, r.value = P.total, a.value = C;
    }
    Xl(() => Z(() => le()));
    function ce() {
      var P, U;
      const C = (U = (P = R.value) == null ? void 0 : P.files) == null ? void 0 : U[0];
      C && Z(async () => {
        const F = await ee(
          "?" + new URLSearchParams({
            name: C.name,
            imageOnly: String(!!e.picker),
            public: String(B.value),
            folder: q.value
          }),
          "POST",
          C
        );
        u.value = "", f.value = "", m.value = !1, R.value.value = "", await le(), A.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + F.name, e.picker && F.thumbnail && n("pick", F.id);
      });
    }
    function ge(C) {
      y.value = "", _.value = { ...C }, I.value = !0;
    }
    function ke(C = !1) {
      const P = _.value;
      C && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + P.name) || Z(async () => {
        await ee(
          "/" + P.id,
          C ? "DELETE" : "PUT",
          JSON.stringify({
            name: P.name,
            folder: P.folder,
            public: P.public,
            alt: P.alt,
            revision: P.revision
          })
        ), I.value = !1, await le(), A.value = e.t("انجام شد.", "Done.");
      });
    }
    return (C, P) => (x(), k("div", Xa, [
      b("div", Za, [
        b("strong", null, S(e.t("فضای مصرف‌شده", "Storage used")), 1),
        b("bdi", null, S(Y(s.value)) + " / " + S(Y(o.value)), 1),
        b("progress", {
          max: o.value || 1,
          value: s.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, Qa)
      ]),
      b("form", {
        class: "media-tools",
        onSubmit: Re(ce, ["prevent"])
      }, [
        b("label", null, [
          ae(S(e.t("فایل", "File")), 1),
          b("input", {
            ref_key: "input",
            ref: R,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, eu)
        ]),
        ue(qe, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: q.value,
          "onUpdate:modelValue": P[0] || (P[0] = (U) => q.value = U),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? te("", !0) : (x(), xt(En, {
          key: 0,
          kind: "switch",
          modelValue: B.value,
          "onUpdate:modelValue": P[1] || (P[1] = (U) => B.value = U)
        }, {
          default: $t(() => [
            ae(S(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        b("button", { disabled: g.value }, S(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, tu)
      ], 32),
      b("small", null, S(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      b("form", {
        class: "media-tools",
        onSubmit: P[5] || (P[5] = Re((U) => Z(() => le()), ["prevent"]))
      }, [
        ue(qe, {
          modelValue: u.value,
          "onUpdate:modelValue": P[2] || (P[2] = (U) => u.value = U),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        b("label", null, [
          ae(S(e.t("پوشه", "Folder")), 1),
          oe(b("select", {
            "onUpdate:modelValue": P[3] || (P[3] = (U) => f.value = U)
          }, [
            b("option", nu, S(e.t("همه", "All")), 1),
            (x(!0), k(z, null, ve(i.value, (U) => (x(), k("option", { key: U }, S(U), 1))), 128))
          ], 512), [
            [Be, f.value]
          ])
        ]),
        ue(En, {
          modelValue: m.value,
          "onUpdate:modelValue": P[4] || (P[4] = (U) => m.value = U)
        }, {
          default: $t(() => [
            ae(S(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        b("button", { disabled: g.value }, S(e.t("جست‌وجو در رسانه", "Find media")), 9, lu)
      ], 32),
      y.value && !I.value ? (x(), k("p", iu, S(y.value), 1)) : te("", !0),
      b("p", su, S(g.value ? e.t("در حال پردازش…", "Working…") : A.value), 1),
      b("div", ou, [
        (x(!0), k(z, null, ve(l.value, (U) => (x(), k("button", {
          key: U.id,
          type: "button",
          class: "asset",
          onClick: (F) => e.picker ? n("pick", U.id) : ge(U)
        }, [
          U.thumbnail ? (x(), k("img", {
            key: 0,
            src: D(U.id) + "?thumb=1",
            alt: U.alt,
            loading: "lazy"
          }, null, 8, au)) : (x(), k("bdi", uu, S(U.mime), 1)),
          P[15] || (P[15] = ae()),
          b("bdi", null, S(U.name), 1),
          b("small", null, S(U.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + S(Y(U.size + U.thumbnail)) + " · " + S(U.references) + " " + S(e.t("ارجاع", "links")), 1)
        ], 8, ru))), 128))
      ]),
      !r.value && !g.value ? (x(), k("p", cu, S(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : te("", !0),
      r.value > 30 ? (x(), k("div", fu, [
        b("button", {
          type: "button",
          disabled: !a.value,
          onClick: P[6] || (P[6] = (U) => Z(() => le(a.value - 30)))
        }, S(e.t("قبلی", "Previous")), 9, du),
        b("button", {
          type: "button",
          disabled: a.value + 30 >= r.value,
          onClick: P[7] || (P[7] = (U) => Z(() => le(a.value + 30)))
        }, S(e.t("بعدی", "Next")), 9, hu)
      ])) : te("", !0),
      ue(to, {
        modelValue: I.value,
        "onUpdate:modelValue": P[14] || (P[14] = (U) => I.value = U),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: $t(() => [
          _.value ? (x(), k("form", {
            key: 0,
            onSubmit: P[13] || (P[13] = Re((U) => ke(), ["prevent"]))
          }, [
            b("bdi", null, S(_.value.id), 1),
            _.value.thumbnail ? (x(), k("img", {
              key: 0,
              src: D(_.value.id) + "?thumb=1",
              alt: _.value.alt
            }, null, 8, vu)) : te("", !0),
            ue(qe, {
              required: "",
              modelValue: _.value.name,
              "onUpdate:modelValue": P[8] || (P[8] = (U) => _.value.name = U),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: _.value.folder,
              "onUpdate:modelValue": P[9] || (P[9] = (U) => _.value.folder = U),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: _.value.alt,
              "onUpdate:modelValue": P[10] || (P[10] = (U) => _.value.alt = U),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            ue(En, {
              modelValue: _.value.public,
              "onUpdate:modelValue": P[11] || (P[11] = (U) => _.value.public = U),
              disabled: !!_.value.references
            }, {
              default: $t(() => [
                ae(S(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            b("a", {
              href: D(_.value.id) + "?download=1"
            }, S(e.t("دریافت فایل", "Download")), 9, pu),
            y.value ? (x(), k("p", mu, S(y.value), 1)) : te("", !0),
            b("button", { disabled: g.value }, S(e.t("ذخیرهٔ فایل", "Save file")), 9, gu),
            b("button", {
              class: "link",
              type: "button",
              disabled: g.value || !!_.value.references,
              onClick: P[12] || (P[12] = (U) => ke(!0))
            }, S(e.t("حذف فایل", "Delete file")), 9, bu)
          ], 32)) : te("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Bn = /* @__PURE__ */ Zn({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = H(!1), l = t;
    return (i, s) => (x(), k(z, null, [
      b("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => n.value = !0)
      }, S(e.label), 1),
      (x(), xt(sr, { to: "body" }, [
        ue(to, {
          modelValue: n.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => n.value = o),
          title: e.label
        }, {
          default: $t(() => [
            n.value ? (x(), xt(no, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                l("pick", o), n.value = !1;
              })
            }, null, 8, ["t"])) : te("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64));
  }
}), bt = 864e5, yu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), xu = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ot = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function il(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    yu.formatToParts(e * bt).map((i) => [i.type, Number(i.value)])
  );
  return { year: l, month: t, date: n };
}
const Ul = (e) => new Date(e * bt).toISOString().slice(0, 10), Sn = (e) => Date.parse(e + "T00:00:00Z") / bt;
function gl() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / bt;
}
function wu(e) {
  const { year: t, month: n, date: l } = il(e);
  return Ot(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function sl(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / bt;
  return n - il(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Bi = sl(1200), Hi = sl(1600) - 1, bl = (e) => (e % 7 + 12) % 7;
function lo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function ku(e) {
  const t = lo(e);
  if (!t) return null;
  const [n, l, i] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || i < 1 || i > 31) return null;
  const s = sl(n, l) + i - 1;
  return il(s).month === l ? s : null;
}
const Su = { months: xu, parts: il, start: sl, display: wu, parse: ku }, io = {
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
    const t = lo(e);
    if (!t) return null;
    const [n, l, i] = t;
    if (n < 1e3 || l < 1 || l > 12 || i < 1 || i > 31) return null;
    const s = Date.UTC(n, l - 1, i) / bt;
    return io.parts(s).month === l ? s : null;
  }
}, Cu = { class: "ck-field" }, Tu = ["for"], $u = { class: "ck-date" }, Pu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Vu = ["aria-label", "disabled"], Eu = ["id"], Au = ["aria-label"], Mu = { class: "between" }, Ou = { class: "ck-month" }, Uu = ["disabled"], Iu = ["value"], Ru = ["value", "disabled"], Du = ["value"], Fu = ["value"], _u = ["disabled"], ju = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Nu = { class: "ck-actions" }, Lu = ["disabled"], Bu = {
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
    const t = e, n = we(
      () => t.calendar === "gregory" ? io : Su
    ), l = (d) => n.value.parts(d), i = (d, p) => n.value.start(d, p), s = (d) => n.value.display(d), o = (d) => n.value.parse(d), r = we(() => n.value.months), a = pn(e, "modelValue"), u = Qn(), f = H(), m = H(), g = H(""), y = H(""), A = H(gl()), I = H(gl()), _ = we(
      () => t.min ? Math.max(Bi, Sn(t.min)) : Bi
    ), R = we(
      () => t.max ? Math.min(Hi, Sn(t.max)) : Hi
    ), q = we(() => a.value ? Sn(a.value) : null), B = we(() => l(A.value)), D = we(() => i(B.value.year, B.value.month)), Y = we(
      () => B.value.month === 12 ? i(B.value.year + 1) : i(B.value.year, B.value.month + 1)
    ), ee = we(
      () => Array.from(
        { length: Math.max(0, l(R.value).year - l(_.value).year + 1) },
        (d, p) => l(_.value).year + p
      )
    );
    function Z(d) {
      return d >= _.value && d <= R.value;
    }
    function le(d = "") {
      var p;
      y.value = d, (p = m.value) == null || p.setCustomValidity(d);
    }
    function ce(d) {
      le(
        d == null ? g.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : Z(d) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ut(
      [a, m, n],
      ([d]) => {
        const p = d ? Sn(d) : null;
        g.value = p === null ? "" : Number.isFinite(p) ? s(p) : d, d ? ce(p) : le();
      },
      { immediate: !0 }
    ), ut([_, R], () => ce(o(g.value)));
    function ge() {
      const d = o(g.value);
      ce(d), y.value || (a.value = d === null ? "" : Ul(d), d !== null && (g.value = s(d)));
    }
    function ke(d) {
      Z(d) && (a.value = Ul(d), g.value = s(d), le(), f.value.close());
    }
    function C() {
      g.value = "", a.value = "", le(), f.value.close(), m.value.focus();
    }
    function P(d, p = !0) {
      A.value = Math.max(_.value, Math.min(R.value, d)), p && Xn(() => {
        var T;
        return (T = f.value.querySelector('[tabindex="0"]')) == null ? void 0 : T.focus();
      });
    }
    function U() {
      I.value = gl(), f.value.showModal(), P(Number.isFinite(q.value) ? q.value : I.value);
    }
    function F(d, p, T = !1) {
      const ie = p === 12 ? i(d + 1) : i(d, p + 1);
      P(Math.min(i(d, p) + B.value.date - 1, ie - 1), T);
    }
    function E(d, p = !1) {
      const { year: T, month: ie } = l(d > 0 ? Y.value : D.value - 1);
      F(T, ie, p);
    }
    function v(d) {
      const p = A.value, T = getComputedStyle(f.value).direction === "rtl", ie = {
        ArrowLeft: T ? 1 : -1,
        ArrowRight: T ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -bl(p),
        End: 6 - bl(p)
      }[d.key];
      if (ie !== void 0) P(p + ie);
      else if (["PageUp", "PageDown"].includes(d.key)) {
        const Ae = d.key === "PageUp" ? -1 : 1;
        d.shiftKey ? F(B.value.year + Ae, B.value.month, !0) : E(Ae, !0);
      } else return;
      d.preventDefault();
    }
    return (d, p) => (x(), k("div", Cu, [
      b("label", { for: xe(u) }, S(e.label), 9, Tu),
      b("div", $u, [
        oe(b("input", {
          ref_key: "input",
          ref: m,
          id: xe(u),
          "onUpdate:modelValue": p[0] || (p[0] = (T) => g.value = T),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": xe(u) + "hint",
          onInput: p[1] || (p[1] = (T) => le()),
          onInvalid: p[2] || (p[2] = (T) => ce(o(g.value))),
          onBlur: ge,
          onKeydown: [
            Ol(Re(ge, ["prevent"]), ["enter"]),
            Ol(Re(U, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Pu), [
          [Ce, g.value]
        ]),
        b("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > R.value,
          onClick: U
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
        ])], 8, Vu)
      ]),
      b("small", {
        id: xe(u) + "hint",
        "aria-live": "polite",
        class: hn({ "ck-error": y.value })
      }, S(y.value || "سال / ماه / روز"), 11, Eu),
      b("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: f,
        "aria-label": "انتخاب " + e.label,
        onClick: p[9] || (p[9] = Re((T) => f.value.close(), ["self"]))
      }, [
        b("div", null, [
          b("div", Mu, [
            b("strong", null, S(e.label), 1),
            b("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: p[3] || (p[3] = (T) => f.value.close())
            }, " × ")
          ]),
          b("div", Ou, [
            b("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: D.value <= _.value,
              onClick: p[4] || (p[4] = (T) => E(-1))
            }, " ‹ ", 8, Uu),
            b("select", {
              "aria-label": "ماه",
              value: B.value.month,
              onChange: p[5] || (p[5] = (T) => F(B.value.year, +T.target.value))
            }, [
              (x(!0), k(z, null, ve(r.value, (T, ie) => (x(), k("option", {
                key: T,
                value: ie + 1,
                disabled: ie + 1 < (B.value.year === l(_.value).year ? l(_.value).month : 1) || ie + 1 > (B.value.year === l(R.value).year ? l(R.value).month : 12)
              }, S(T), 9, Ru))), 128))
            ], 40, Iu),
            b("select", {
              "aria-label": "سال",
              value: B.value.year,
              onChange: p[6] || (p[6] = (T) => F(+T.target.value, B.value.month))
            }, [
              (x(!0), k(z, null, ve(ee.value, (T) => (x(), k("option", {
                key: T,
                value: T
              }, S(xe(Ot)(T)), 9, Fu))), 128))
            ], 40, Du),
            b("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: Y.value > R.value,
              onClick: p[7] || (p[7] = (T) => E(1))
            }, " › ", 8, _u)
          ]),
          b("div", {
            class: "ck-grid",
            onKeydown: v
          }, [
            (x(), k(z, null, ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (T) => b("small", { key: T }, S(T), 1)), 64)),
            (x(!0), k(z, null, ve(xe(bl)(D.value), (T) => (x(), k("span", {
              key: "pad" + T
            }))), 128)),
            (x(!0), k(z, null, ve(Y.value - D.value, (T) => (x(), k("button", {
              type: "button",
              key: T,
              "aria-label": xe(Ot)(T) + " " + r.value[B.value.month - 1] + " " + xe(Ot)(B.value.year),
              tabindex: D.value + T - 1 === A.value ? 0 : -1,
              disabled: !Z(D.value + T - 1),
              "aria-current": D.value + T - 1 === I.value ? "date" : void 0,
              "aria-pressed": D.value + T - 1 === q.value,
              onClick: (ie) => ke(D.value + T - 1)
            }, S(xe(Ot)(T)), 9, ju))), 128))
          ], 32),
          b("div", Nu, [
            b("button", {
              type: "button",
              disabled: !Z(I.value),
              onClick: p[8] || (p[8] = (T) => ke(I.value))
            }, " امروز", 8, Lu),
            e.required ? te("", !0) : (x(), k("button", {
              key: 0,
              type: "button",
              onClick: C
            }, " پاک کردن "))
          ])
        ])
      ], 8, Au)
    ]));
  }
};
function Ki(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Hu = ["for"], Ku = { class: "ck-entry" }, qu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Wu = ["disabled"], zu = ["aria-label", "disabled"], Gu = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Ju = ["role", "aria-label"], Yu = { key: 0 }, Xu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Zu = { "aria-hidden": "true" }, Qu = {
  key: 0,
  role: "status"
}, ec = {
  key: 0,
  class: "ck-chips"
}, tc = ["disabled", "aria-label", "onClick"], nc = {
  key: 1,
  "aria-live": "polite"
}, lc = {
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
    const n = e, l = pn(e, "modelValue"), i = t, s = Qn(), o = H(), r = H(), a = H(!1), u = H(""), f = H(-1), m = we(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), g = we(
      () => n.options.map(
        (C) => typeof C == "string" ? { value: C, label: C } : C
      )
    ), y = we(
      () => new Map(g.value.map((C) => [C.value, C.label]))
    ), A = we(
      () => g.value.map((C) => {
        const P = n.grouped ? C.group || "سایر" : "";
        return {
          item: C,
          key: P,
          term: Ki(C.label + " " + P + " " + (C.keywords || ""))
        };
      })
    ), I = we(() => {
      const C = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const P = Ki(u.value);
      for (const { item: F, key: E, term: v } of A.value)
        v.includes(P) && (C.has(E) || C.set(E, []), C.get(E).push(F));
      let U = 0;
      return Array.from(C, ([F, E]) => ({
        name: F,
        rows: E.map((v) => ({ ...v, index: U++ }))
      }));
    }), _ = we(() => I.value.flatMap((C) => C.rows)), R = (C) => m.value.includes(C.value), q = (C) => C.disabled || !R(C) && n.multiple && n.max != null && m.value.length >= n.max, B = we(() => _.value.filter((C) => !q(C)));
    function D(C) {
      f.value = C, Xn(
        () => {
          var P, U;
          return (U = (P = o.value) == null ? void 0 : P.querySelector('[data-active="true"]')) == null ? void 0 : U.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function Y() {
      var C;
      D(((C = B.value.find(R) || B.value[0]) == null ? void 0 : C.index) ?? -1);
    }
    ut(B, () => {
      a.value && Y();
    }), ut(u, (C) => i("search", C)), ut(
      () => n.disabled,
      (C) => {
        C && Z();
      }
    );
    function ee() {
      n.disabled || a.value || (a.value = !0, Y());
    }
    function Z() {
      a.value = !1, u.value = "", f.value = -1;
    }
    function le(C) {
      l.value = m.value.filter((P) => P !== C), r.value.focus();
    }
    function ce(C) {
      !C || q(C) || (n.multiple ? (R(C) ? le(C.value) : l.value = [...m.value, C.value], u.value = "") : (l.value = C.value, Z()), r.value.focus());
    }
    function ge(C) {
      if (C.isComposing) return;
      if (C.key === "Backspace" && n.multiple && !u.value && m.value.length) {
        C.preventDefault(), le(m.value.at(-1));
        return;
      }
      if (C.key === "Escape" && a.value) {
        C.preventDefault(), C.stopPropagation(), Z();
        return;
      }
      if (C.key === "Tab") {
        Z();
        return;
      }
      if (C.key === "Enter" || !n.searchable && C.key === " ") {
        C.preventDefault(), a.value ? ce(_.value[f.value]) : ee();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(C.key) || n.searchable && ["Home", "End"].includes(C.key) && u.value)
        return;
      C.preventDefault();
      const P = B.value, U = a.value;
      if (ee(), !P.length) return;
      const F = P.findIndex((v) => v.index === f.value), E = C.key === "Home" ? 0 : C.key === "End" ? P.length - 1 : U ? (F + (C.key === "ArrowDown" ? 1 : -1) + P.length) % P.length : C.key === "ArrowUp" ? P.length - 1 : Math.max(F, 0);
      D(P[E].index);
    }
    function ke(C) {
      o.value.contains(C.target) || Z();
    }
    return Xl(() => document.addEventListener("pointerdown", ke)), Zl(() => document.removeEventListener("pointerdown", ke)), (C, P) => (x(), k("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: P[5] || (P[5] = (U) => {
        o.value.contains(U.relatedTarget) || Z();
      })
    }, [
      b("label", { for: xe(s) }, S(e.label), 9, Hu),
      b("div", Ku, [
        b("input", {
          role: "combobox",
          id: xe(s),
          "aria-expanded": a.value,
          "aria-controls": xe(s) + "-list",
          "aria-activedescendant": a.value && f.value >= 0 ? xe(s) + "-opt" + f.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value ? u.value : e.multiple ? "" : y.value.get(l.value) ?? l.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ge,
          onClick: ee,
          onInput: P[0] || (P[0] = (U) => {
            ee(), u.value = U.target.value;
          })
        }, null, 40, qu),
        e.clearable && m.value.length ? (x(), k("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: P[1] || (P[1] = (U) => {
            l.value = e.multiple ? [] : null, Z(), r.value.focus();
          })
        }, " × ", 8, Wu)) : te("", !0),
        b("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: P[2] || (P[2] = Re(() => {
          }, ["prevent"])),
          onClick: P[3] || (P[3] = (U) => {
            r.value.focus(), a.value ? Z() : ee();
          })
        }, " ⌄ ", 40, zu)
      ]),
      oe(b("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: xe(s) + "-list",
        onMousedown: P[4] || (P[4] = Re(() => {
        }, ["prevent"]))
      }, [
        (x(!0), k(z, null, ve(I.value, (U) => (x(), k("div", {
          key: U.name,
          role: U.name ? "group" : void 0,
          "aria-label": U.name || void 0
        }, [
          U.name ? (x(), k("strong", Yu, S(U.name), 1)) : te("", !0),
          (x(!0), k(z, null, ve(U.rows, (F) => (x(), k("div", {
            key: F.value,
            role: "option",
            id: xe(s) + "-opt" + F.index,
            "aria-selected": R(F),
            "aria-disabled": !!q(F),
            "data-active": f.value === F.index,
            onClick: (E) => ce(F)
          }, [
            ae(S(F.label), 1),
            b("span", Zu, S(R(F) ? "✓" : ""), 1)
          ], 8, Xu))), 128))
        ], 8, Ju))), 128)),
        _.value.length ? te("", !0) : (x(), k("p", Qu, S(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Gu), [
        [da, a.value]
      ]),
      e.multiple && m.value.length ? (x(), k("div", ec, [
        (x(!0), k(z, null, ve(m.value, (U) => (x(), k("span", {
          class: "pill",
          key: U
        }, [
          ae(S(y.value.get(U) ?? U), 1),
          b("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(U) ?? U),
            onClick: (F) => le(U)
          }, " × ", 8, tc)
        ]))), 128))
      ])) : te("", !0),
      e.multiple && e.max != null ? (x(), k("small", nc, S(m.value.length) + " از " + S(e.max) + " انتخاب شده", 1)) : te("", !0)
    ], 544));
  }
}, ic = ["id"], sc = ["aria-pressed", "onClick"], oc = { class: "pub-grid" }, rc = ["placeholder", "aria-label"], ac = { class: "pub-line" }, uc = { key: 0 }, cc = ["onClick", "aria-pressed"], fc = ["value"], dc = { key: 0 }, hc = { key: 0 }, vc = { key: 2 }, pc = { value: "" }, mc = ["value"], gc = { class: "pub-line" }, bc = ["aria-label"], yc = ["value"], xc = {
  key: 0,
  class: "pub-check"
}, wc = ["onUpdate:modelValue"], kc = ["value"], Sc = { class: "pub-line" }, Cc = ["src"], Tc = ["onClick"], $c = { key: 6 }, Pc = { class: "pub-line" }, Vc = ["onUpdate:modelValue", "aria-label"], Ec = { class: "pub-check" }, Ac = ["disabled"], Mc = ["href"], Oc = ["disabled"], Uc = {
  role: "status",
  "aria-live": "polite"
}, so = /* @__PURE__ */ Zn({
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
    }, s = H([]), o = H([]), r = H([]), a = H([]), u = H({}), f = H("page"), m = H("header"), g = H(!1), y = H(""), A = H(""), I = H(""), _ = H(""), R = H({}), q = H({}), B = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function D(v) {
      const d = v ? { ...v } : t ? {
        location: m.value,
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
        ...d
      }, _.value = (d.tags || []).join("، ");
      for (const p of Object.keys(B)) {
        const T = d[p] ? new Date(d[p]) : null, ie = T ? new Date(T.getTime() - T.getTimezoneOffset() * 6e4).toISOString() : "";
        R.value[p] = ie.slice(0, 10), q.value[p] = ie.slice(11, 16) || "00:00";
      }
    }
    D();
    async function Y(v, d = "GET", p) {
      const T = await fetch(v, {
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
    async function ee(v) {
      if (!g.value) {
        g.value = !0, y.value = "";
        try {
          await v();
        } catch (d) {
          y.value = d.message;
        } finally {
          g.value = !1;
        }
      }
    }
    async function Z() {
      const [v, d, p] = await Promise.all([
        Y(n),
        Y("/api/v1/catalog/taxonomy"),
        t ? Y("/api/v1/content") : null
      ]);
      s.value = v, r.value = d.terms, o.value = p || v, await le();
    }
    async function le() {
      const v = await Y(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(I.value)
      ), d = a.value.filter(
        (p) => {
          var T;
          return u.value.target === p.id || ((T = u.value.products) == null ? void 0 : T.includes(p.id));
        }
      );
      a.value = [
        ...new Map([...d, ...v].map((p) => [p.id, p])).values()
      ];
    }
    function ce(v) {
      t ? m.value = v : f.value = v, A.value = "", y.value = "", D();
    }
    const ge = we(
      () => s.value.filter(
        (v) => t ? v.location === m.value : v.kind === f.value
      )
    );
    function ke(v, d) {
      const p = [v.title || v.name];
      let T = v.parent;
      for (; T && p.length < 10; ) {
        const ie = d.find((Ae) => Ae.id === T);
        if (!ie) break;
        p.unshift(ie.title || ie.name), T = ie.parent;
      }
      return p.join(" / ");
    }
    const C = we(
      () => (t ? ge.value : s.value.filter((v) => v.kind === "category")).filter(
        (v) => v.id !== u.value.id
      )
    ), P = we(
      () => ge.value.filter((v) => v.title.includes(A.value)).map((v) => ({ ...v, label: ke(v, t ? ge.value : s.value) })).sort((v, d) => v.label.localeCompare(d.label))
    );
    function U(v) {
      const d = v === "product" ? a.value : v === "brand" || v === "category" ? r.value.filter((T) => T.kind === v) : o.value.filter(
        (T) => T.kind === (v === "topic" ? "category" : v)
      ), p = d.map((T) => ({ value: T.id, label: ke(T, d) }));
      if (v === "product")
        for (const T of t ? [u.value.target] : u.value.products || [])
          T && !p.some((ie) => ie.value === T) && p.push({
            value: T,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + T.slice(0, 8)
          });
      return p;
    }
    function F(v = !1) {
      if (!v && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const d = { ...u.value };
      delete d.label, !(v && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && ee(async () => {
        if (!t) {
          d.tags = _.value.split(/[,،]/).map((p) => p.trim()).filter(Boolean);
          for (const p of Object.keys(B))
            d[p] = R.value[p] ? (/* @__PURE__ */ new Date(
              R.value[p] + "T" + (q.value[p] || "00:00")
            )).toISOString() : null;
        }
        await Y(
          n + (d.id ? "/" + d.id : ""),
          v ? "DELETE" : d.id ? "PUT" : "POST",
          v ? { revision: d.revision } : d
        ), D(), await Z(), y.value = v ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function E(v) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[v.kind] + "/" + encodeURIComponent(v.slug);
    }
    return (v, d) => (x(), k("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: d[25] || (d[25] = Re((p) => p.target.open && ee(Z), ["self"]))
    }, [
      b("summary", null, S(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      b("nav", null, [
        (x(!0), k(z, null, ve(t ? i : l, (p, T) => (x(), k("button", {
          "aria-pressed": T === (t ? m.value : f.value),
          onClick: (ie) => ce(String(T))
        }, S(p), 9, sc))), 256))
      ]),
      b("div", oc, [
        b("div", null, [
          oe(b("input", {
            type: "search",
            "onUpdate:modelValue": d[0] || (d[0] = (p) => A.value = p),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, rc), [
            [Ce, A.value]
          ]),
          b("div", ac, [
            b("button", {
              class: "link",
              onClick: d[1] || (d[1] = (p) => D())
            }, S(e.t("＋ مورد جدید", "New entry")), 1),
            b("button", {
              class: "link",
              onClick: d[2] || (d[2] = (p) => ee(Z))
            }, S(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !P.value.length && !g.value ? (x(), k("p", uc, S(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : te("", !0),
          b("ul", null, [
            (x(!0), k(z, null, ve(P.value, (p) => (x(), k("li", {
              key: p.id
            }, [
              b("button", {
                type: "button",
                class: "link",
                onClick: (T) => D(p),
                "aria-pressed": u.value.id === p.id
              }, [
                b("bdi", null, S(p.label), 1),
                b("small", null, S(p.published ? p.start && Date.parse(p.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : p.end && Date.parse(p.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, cc)
            ]))), 128))
          ])
        ]),
        (x(), k("form", {
          onSubmit: d[24] || (d[24] = Re((p) => F(), ["prevent"])),
          key: u.value.id || f.value + m.value
        }, [
          b("label", null, [
            ae(S(e.t("عنوان", "Title")), 1),
            oe(b("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": d[3] || (d[3] = (p) => u.value.title = p),
              dir: "auto"
            }, null, 512), [
              [Ce, u.value.title]
            ])
          ]),
          t ? (x(), k(z, { key: 0 }, [
            b("label", null, [
              ae(S(e.t("نوع مقصد", "Destination type")), 1),
              oe(b("select", {
                name: "destination",
                "onUpdate:modelValue": d[4] || (d[4] = (p) => u.value.kind = p),
                onChange: d[5] || (d[5] = (p) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (x(), k(z, null, ve(l, (p, T) => b("option", { value: T }, S(p), 9, fc)), 64))
              ], 544), [
                [Be, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (x(), k("label", dc, [
              ae(S(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              oe(b("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": d[6] || (d[6] = (p) => u.value.target = p),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Ce, u.value.target]
              ])
            ])) : te("", !0)
          ], 64)) : (x(), k(z, { key: 1 }, [
            b("label", null, [
              ae(S(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              oe(b("input", {
                name: "slug",
                "onUpdate:modelValue": d[7] || (d[7] = (p) => u.value.slug = p),
                dir: "auto"
              }, null, 512), [
                [Ce, u.value.slug]
              ])
            ]),
            f.value === "banner" ? (x(), k("label", hc, [
              ae(S(e.t("پیوند بنر", "Banner URL")), 1),
              oe(b("input", {
                dir: "ltr",
                "onUpdate:modelValue": d[8] || (d[8] = (p) => u.value.link = p)
              }, null, 512), [
                [Ce, u.value.link]
              ])
            ])) : (x(), k(z, { key: 1 }, [
              b("label", null, [
                ae(S(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                oe(b("textarea", {
                  "onUpdate:modelValue": d[9] || (d[9] = (p) => u.value.summary = p),
                  rows: "2"
                }, null, 512), [
                  [Ce, u.value.summary]
                ])
              ]),
              b("label", null, [
                ae(S(e.t("متن", "Body")), 1),
                oe(b("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": d[10] || (d[10] = (p) => u.value.body = p),
                  rows: "6"
                }, null, 512), [
                  [Ce, u.value.body]
                ])
              ])
            ], 64)),
            f.value === "article" ? (x(), k(z, { key: 2 }, [
              b("label", null, [
                ae(S(e.t("نویسنده", "Author")), 1),
                oe(b("input", {
                  "onUpdate:modelValue": d[11] || (d[11] = (p) => u.value.author = p)
                }, null, 512), [
                  [Ce, u.value.author]
                ])
              ]),
              b("label", null, [
                ae(S(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                oe(b("input", {
                  "onUpdate:modelValue": d[12] || (d[12] = (p) => _.value = p)
                }, null, 512), [
                  [Ce, _.value]
                ])
              ])
            ], 64)) : te("", !0)
          ], 64)),
          t || f.value === "category" || f.value === "article" ? (x(), k("label", vc, [
            ae(S(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            oe(b("select", {
              name: "parent",
              "onUpdate:modelValue": d[13] || (d[13] = (p) => u.value.parent = p)
            }, [
              b("option", pc, S(e.t("ریشه", "Root")), 1),
              (x(!0), k(z, null, ve(C.value, (p) => (x(), k("option", {
                value: p.id
              }, S(ke(p, C.value)), 9, mc))), 256))
            ], 512), [
              [Be, u.value.parent]
            ])
          ])) : te("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(f.value)) ? (x(), k(z, { key: 3 }, [
            b("div", gc, [
              oe(b("input", {
                "onUpdate:modelValue": d[14] || (d[14] = (p) => I.value = p),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: d[15] || (d[15] = Ol(Re((p) => ee(le), ["prevent"]), ["enter"]))
              }, null, 40, bc), [
                [Ce, I.value]
              ]),
              b("button", {
                type: "button",
                class: "link",
                onClick: d[16] || (d[16] = (p) => ee(le))
              }, S(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? te("", !0) : (x(), xt(lc, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": d[17] || (d[17] = (p) => u.value.products = p),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: U("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : te("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (x(), k(z, { key: 4 }, [
            b("label", null, [
              ae(S(e.t("مقصد", "Destination")), 1),
              oe(b("select", {
                required: "",
                "onUpdate:modelValue": d[18] || (d[18] = (p) => u.value.target = p),
                name: "target"
              }, [
                d[26] || (d[26] = b("option", { value: "" }, "—", -1)),
                (x(!0), k(z, null, ve(U(u.value.kind), (p) => (x(), k("option", {
                  value: p.value
                }, S(p.label), 9, yc))), 256))
              ], 512), [
                [Be, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (x(), k("label", xc, [
              oe(b("input", {
                type: "checkbox",
                "onUpdate:modelValue": d[19] || (d[19] = (p) => u.value.auto = p)
              }, null, 512), [
                [Ln, u.value.auto]
              ]),
              ae(S(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : te("", !0)
          ], 64)) : te("", !0),
          !t && f.value === "collection" ? (x(), k(z, { key: 5 }, [
            (x(), k(z, null, ve(["category", "brand"], (p) => b("label", null, [
              ae(S(p === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              oe(b("select", {
                "onUpdate:modelValue": (T) => u.value[p] = T
              }, [
                d[27] || (d[27] = b("option", { value: "" }, "—", -1)),
                (x(!0), k(z, null, ve(U(p), (T) => (x(), k("option", {
                  value: T.value
                }, S(T.label), 9, kc))), 256))
              ], 8, wc), [
                [Be, u.value[p]]
              ])
            ])), 64)),
            b("label", null, [
              ae(S(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              oe(b("input", {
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
          ], 64)) : te("", !0),
          (x(!0), k(z, null, ve(t ? ["image", "icon"] : f.value === "banner" ? ["image", "mobile"] : ["image"], (p) => (x(), k("div", Sc, [
            u.value[p] ? (x(), k("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[p] + "?thumb=1",
              alt: ""
            }, null, 8, Cc)) : te("", !0),
            ue(Bn, {
              t: e.t,
              label: p === "icon" ? e.t("انتخاب آیکون", "Pick icon") : p === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (T) => u.value[p] = T
            }, null, 8, ["t", "label", "onPick"]),
            u.value[p] ? (x(), k("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (T) => u.value[p] = ""
            }, S(e.t("برداشتن", "Remove")), 9, Tc)) : te("", !0)
          ]))), 256)),
          b("label", null, [
            ae(S(e.t("ترتیب", "Position")), 1),
            oe(b("input", {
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
          t ? te("", !0) : (x(), k("details", $c, [
            b("summary", null, S(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (x(), k(z, null, ve(B, (p, T) => b("div", Pc, [
              ue(Bu, {
                modelValue: R.value[T],
                "onUpdate:modelValue": (ie) => R.value[T] = ie,
                label: p,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              oe(b("input", {
                type: "time",
                "onUpdate:modelValue": (ie) => q.value[T] = ie,
                "aria-label": p
              }, null, 8, Vc), [
                [Ce, q.value[T]]
              ])
            ])), 64))
          ])),
          b("label", Ec, [
            oe(b("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": d[22] || (d[22] = (p) => u.value.published = p)
            }, null, 512), [
              [Ln, u.value.published]
            ]),
            ae(S(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          b("button", { disabled: g.value }, S(e.t("ذخیره تغییرها", "Save entry")), 9, Ac),
          !t && u.value.id && u.value.published && f.value !== "banner" ? (x(), k("a", {
            key: 7,
            href: E(u.value),
            target: "_blank",
            rel: "noopener"
          }, S(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Mc)) : te("", !0),
          u.value.id ? (x(), k("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: g.value,
            onClick: d[23] || (d[23] = (p) => F(!0))
          }, S(e.t("حذف مورد", "Delete entry")), 9, Oc)) : te("", !0),
          b("p", Uc, S(g.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, ic));
  }
}), Ic = (e) => () => W(so, { t: e, module: "content" }), Rc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ic
}, Symbol.toStringTag, { value: "Module" })), Dc = (e) => {
  const t = H(!1);
  return () => W("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    W("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? W(no, { t: e }) : null
  ]);
}, Fc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dc
}, Symbol.toStringTag, { value: "Module" })), _c = (e) => () => W(so, { t: e, module: "navigation" }), jc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _c
}, Symbol.toStringTag, { value: "Module" }));
function Nc(e) {
  const t = H(), n = H([]), l = H([]), i = H(""), s = H(), o = H(""), r = H(!1);
  async function a() {
    const m = await fetch("/api/v1/catalog/variants");
    if (!m.ok) throw Error();
    const g = await m.json();
    n.value = g.rows, l.value = g.units;
  }
  a().catch(() => o.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(m) {
    m.preventDefault();
    const g = s.value;
    if (!g || r.value) return;
    const y = new FormData(m.target), A = (_) => y.get(_) === "" ? null : Number(y.get(_)), I = {
      Media: t.value,
      Revision: g.revision,
      Code: y.get("code"),
      Barcode: y.get("barcode") || null,
      IsActive: y.has("active"),
      IsSellable: y.has("sellable"),
      Price: A("price"),
      Stock: A("stock"),
      TaxRate: A("tax"),
      DutyRate: A("duty"),
      PrimaryUnitId: y.get("primary") || null,
      SecondaryUnitId: y.get("secondary") || null,
      UnitsRatio: A("ratio"),
      ConsumerFee: g.item.consumerFee,
      Weight: g.item.weight,
      Volume: g.item.volume
    };
    r.value = !0;
    try {
      const _ = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(I) });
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
  function f(m) {
    var _;
    const g = m.item, y = (R, q, B, D = "number", Y = {}) => W("label", [R, W("input", { type: D, name: q, value: B, dir: "ltr", min: 0, step: "any", ...Y })]), A = (R, q, B) => W("label", [R, W("select", { name: q, value: (B == null ? void 0 : B.id) || "" }, [W("option", { value: "" }, "—"), ...l.value.map((D) => W("option", { value: D.id }, D.title))])]), I = (R, q, B) => W("label", { class: "check" }, [W("input", { type: "checkbox", name: R, checked: B }), q]);
    return W("form", { key: g.id, onSubmit: u }, [
      W("h2", g.title),
      W("div", { class: "gallery" }, (t.value ?? ((_ = m.images) == null ? void 0 : _.map((R) => R.url)) ?? []).map((R, q, B) => W("div", { key: R }, [
        W("img", { src: R, alt: g.title, width: 72, height: 72 }),
        W("button", { type: "button", class: "link", disabled: q === 0, onClick: () => t.value = [R, ...B.filter((D) => D !== R)] }, e("تصویر اصلی", "Cover")),
        W("button", { type: "button", class: "link", onClick: () => t.value = B.filter((D) => D !== R) }, e("برداشتن", "Remove"))
      ]))),
      W(Bn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (R) => {
        var B;
        const q = t.value ?? ((B = m.images) == null ? void 0 : B.map((D) => D.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...q, "/media/library/" + R]));
      } }),
      W("div", { class: "pair" }, [y(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), y(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      W("div", { class: "pair" }, [y(e("قیمت به ریال", "Price in IRR"), "price", m.price, "number", { required: !0, min: 1, step: 1 }), y(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      W("div", { class: "pair" }, [A(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), A(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      y(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      W("div", { class: "pair" }, [y(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), y(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      W("div", { class: "pair" }, [I("active", e("فعال", "Active"), g.isActive), I("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      W("button", { disabled: r.value }, e("ذخیره تغییرات", "Save changes")),
      W("button", { type: "button", class: "link", onClick: () => {
        s.value = void 0, o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const m = n.value.filter((g) => (g.item.title + " " + g.item.code).toLowerCase().includes(i.value.toLowerCase()));
    return W("aside", { id: "products" }, [
      W("h2", e("مدیریت کالاها", "Manage products")),
      o.value ? W("p", { role: "status" }, o.value) : null,
      s.value ? f(s.value) : W("div", [
        W("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: i.value, onInput: (g) => i.value = g.target.value }),
        W("p", e("تعداد اقلام", "Items") + " · " + m.length),
        ...m.slice(0, 100).map((g) => W("button", { key: g.item.id, class: "variant", onClick: () => {
          t.value = void 0, s.value = g, o.value = "";
        } }, [
          W("strong", g.item.title),
          W("bdi", g.item.code),
          W("span", g.item.isActive && g.item.isSellable ? e("موجودی ", "Stock ") + g.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        m.length > 100 ? W("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const Lc = "after", Bc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nc,
  placement: Lc
}, Symbol.toStringTag, { value: "Module" })), Hc = ["disabled", "aria-pressed", "onClick"], Kc = {
  key: 0,
  role: "alert"
}, qc = {
  key: 1,
  role: "status"
}, Wc = ["inert"], zc = ["aria-pressed", "onClick"], Gc = { key: 0 }, Jc = { value: "" }, Yc = ["disabled", "value"], Xc = {
  key: 1,
  class: "pair"
}, Zc = {
  key: 0,
  class: "tax-asset"
}, Qc = {
  key: 1,
  class: "tax-asset"
}, ef = ["value"], tf = { key: 0 }, nf = { key: 1 }, lf = ["aria-pressed", "onClick"], sf = { key: 0 }, of = ["value"], rf = { key: 0 }, af = { key: 1 }, uf = ["value"], cf = ["onUpdate:modelValue"], ff = ["value"], df = ["onUpdate:modelValue", "inputmode"], hf = /* @__PURE__ */ Zn({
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
    ], l = H("category"), i = H([]), s = H([]), o = H(), r = H(""), a = H(!1), u = H(""), f = H(""), m = H(!1), g = H([]), y = H(), A = H(), I = H(""), _ = H(""), R = we(() => {
      const F = [];
      function E(v, d) {
        for (const p of v) {
          const T = d + p.name;
          F.push({ id: p.id, name: T }), E(p.children || [], T + " / ");
        }
      }
      return E(s.value, ""), F;
    }), q = we(() => i.value.filter((F) => F.kind === "brand")), B = we(() => i.value.filter((F) => F.kind === "attribute")), D = we(
      () => l.value === "category" ? R.value : l.value === "brand" ? q.value : B.value
    );
    async function Y(F, E = "GET", v) {
      const d = await fetch("/api/v1/catalog/" + F, {
        method: E,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(v),
        cache: "no-store"
      });
      if (!d.ok) throw d.status;
      if (d.status !== 204) return d.json();
    }
    async function ee(F) {
      if (!a.value) {
        a.value = !0, u.value = "", f.value = "";
        try {
          await F();
        } catch (E) {
          f.value = E === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : E === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : E === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          a.value = !1;
        }
      }
    }
    async function Z() {
      const F = await Y("taxonomy");
      i.value = F.terms, s.value = F.tree, m.value = !0;
    }
    function le(F = "") {
      var v;
      const E = i.value.find((d) => d.id === F);
      o.value = E ? { ...E, parent: E.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, r.value = ((v = E == null ? void 0 : E.options) == null ? void 0 : v.join(`
`)) || "";
    }
    function ce(F) {
      ee(async () => {
        l.value = F, o.value = void 0, y.value = void 0, A.value = void 0, await Z(), F === "group" && await C("");
      });
    }
    function ge() {
      ee(async () => {
        const F = { ...o.value };
        F.kind === "attribute" && (F.options = F.type === "choice" ? r.value.split(/\r?\n/).map((E) => E.trim()).filter(Boolean) : []), await Y(F.id ? "terms/" + F.id : "terms", F.id ? "PUT" : "POST", F), o.value = void 0, await Z(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function ke() {
      const F = o.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + F.name) && ee(async () => {
        await Y("terms/" + F.id, "DELETE", { revision: F.revision }), o.value = void 0, await Z(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function C(F) {
      const E = await Y(
        "groups?" + (F ? "after=" + F + "&" : "") + "q=" + encodeURIComponent(I.value)
      );
      g.value = E, _.value = F, y.value = void 0, A.value = void 0;
    }
    function P(F) {
      ee(async () => {
        const E = await Y("groups/" + F.id);
        y.value = F, A.value = E;
      });
    }
    function U() {
      ee(async () => {
        const F = A.value, E = Object.fromEntries(
          Object.entries(F.values).filter(([, v]) => v == null ? void 0 : v.trim())
        );
        await Y("groups/" + y.value.id, "PUT", {
          ...F,
          values: E,
          primary: F.categories.length === 1 ? F.categories[0] : F.categories.length ? F.primary : ""
        }), F.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (F, E) => (x(), k("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: E[18] || (E[18] = (v) => {
        v.target.open && !m.value && ce("category");
      })
    }, [
      b("summary", null, S(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      b("nav", null, [
        (x(), k(z, null, ve(t, ([v, d]) => b("button", {
          key: v,
          type: "button",
          disabled: a.value,
          "aria-pressed": l.value === v,
          onClick: (p) => ce(v)
        }, S(d), 9, Hc)), 64))
      ]),
      f.value ? (x(), k("p", Kc, S(f.value), 1)) : te("", !0),
      u.value ? (x(), k("p", qc, S(u.value), 1)) : te("", !0),
      m.value ? (x(), k("div", {
        key: 2,
        class: "tax-grid",
        inert: a.value
      }, [
        l.value !== "group" ? (x(), k(z, { key: 0 }, [
          b("div", null, [
            b("button", {
              type: "button",
              onClick: E[0] || (E[0] = (v) => le())
            }, S(e.t("افزودن", "Add")), 1),
            b("ul", null, [
              (x(!0), k(z, null, ve(D.value, (v) => {
                var d;
                return x(), k("li", {
                  key: v.id
                }, [
                  b("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": v.id === ((d = o.value) == null ? void 0 : d.id),
                    onClick: (p) => le(v.id)
                  }, S(v.name), 9, zc)
                ]);
              }), 128))
            ])
          ]),
          o.value ? (x(), k("form", {
            key: o.value.id,
            onSubmit: Re(ge, ["prevent"])
          }, [
            ue(qe, {
              modelValue: o.value.name,
              "onUpdate:modelValue": E[1] || (E[1] = (v) => o.value.name = v),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: o.value.slug,
              "onUpdate:modelValue": E[2] || (E[2] = (v) => o.value.slug = v),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            ue(qe, {
              modelValue: o.value.position,
              "onUpdate:modelValue": E[3] || (E[3] = (v) => o.value.position = v),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            l.value === "category" ? (x(), k("label", Gc, [
              ae(S(e.t("والد", "Parent")), 1),
              oe(b("select", {
                "onUpdate:modelValue": E[4] || (E[4] = (v) => o.value.parent = v)
              }, [
                b("option", Jc, S(e.t("ریشه", "Root")), 1),
                (x(!0), k(z, null, ve(R.value, (v) => (x(), k("option", {
                  key: v.id,
                  disabled: v.id === o.value.id,
                  value: v.id
                }, S(v.name), 9, Yc))), 128))
              ], 512), [
                [Be, o.value.parent]
              ])
            ])) : te("", !0),
            l.value !== "attribute" ? (x(), k("div", Xc, [
              ue(qe, {
                modelValue: o.value.image,
                "onUpdate:modelValue": E[5] || (E[5] = (v) => o.value.image = v),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              ue(qe, {
                modelValue: o.value.icon,
                "onUpdate:modelValue": E[6] || (E[6] = (v) => o.value.icon = v),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              ue(Bn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: E[7] || (E[7] = (v) => {
                  o.value && (o.value.image = v);
                })
              }, null, 8, ["t", "label"]),
              ue(Bn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: E[8] || (E[8] = (v) => {
                  o.value && (o.value.icon = v);
                })
              }, null, 8, ["t", "label"]),
              o.value.image ? (x(), k("small", Zc, "media/taxonomy/" + S(o.value.image) + ".webp", 1)) : te("", !0),
              o.value.icon ? (x(), k("small", Qc, "media/icons/" + S(o.value.icon) + ".webp", 1)) : te("", !0)
            ])) : (x(), k(z, { key: 2 }, [
              b("label", null, [
                ae(S(e.t("نوع مقدار", "Value type")), 1),
                oe(b("select", {
                  "onUpdate:modelValue": E[9] || (E[9] = (v) => o.value.type = v)
                }, [
                  (x(), k(z, null, ve(n, ([v, d]) => b("option", {
                    key: v,
                    value: v
                  }, S(d), 9, ef)), 64))
                ], 512), [
                  [Be, o.value.type]
                ])
              ]),
              o.value.type === "choice" ? (x(), k("label", tf, [
                ae(S(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                oe(b("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": E[10] || (E[10] = (v) => r.value = v)
                }, null, 512), [
                  [Ce, r.value]
                ])
              ])) : te("", !0)
            ], 64)),
            b("button", null, S(e.t("ذخیره", "Save")), 1),
            o.value.id ? (x(), k("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: ke
            }, S(e.t("حذف", "Delete")), 1)) : te("", !0)
          ], 32)) : (x(), k("p", nf, S(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (x(), k(z, { key: 1 }, [
          b("div", null, [
            b("form", {
              class: "tax-search",
              onSubmit: E[12] || (E[12] = Re((v) => ee(() => C("")), ["prevent"]))
            }, [
              ue(qe, {
                modelValue: I.value,
                "onUpdate:modelValue": E[11] || (E[11] = (v) => I.value = v),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              b("button", null, S(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            b("ul", null, [
              (x(!0), k(z, null, ve(g.value, (v) => {
                var d;
                return x(), k("li", {
                  key: v.id
                }, [
                  b("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": v.id === ((d = y.value) == null ? void 0 : d.id),
                    onClick: (p) => P(v)
                  }, S(v.name) + " · " + S(v.id), 9, lf)
                ]);
              }), 128))
            ]),
            g.value.length ? te("", !0) : (x(), k("p", sf, S(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            _.value ? (x(), k("button", {
              key: 1,
              class: "link",
              onClick: E[13] || (E[13] = (v) => ee(() => C("")))
            }, S(e.t("از ابتدا", "First page")), 1)) : te("", !0),
            g.value.length === 50 ? (x(), k("button", {
              key: 2,
              onClick: E[14] || (E[14] = (v) => ee(() => C(g.value.at(-1).id)))
            }, S(e.t("ادامه", "More")), 1)) : te("", !0)
          ]),
          A.value && y.value ? (x(), k("form", {
            key: 0,
            onSubmit: Re(U, ["prevent"])
          }, [
            b("h2", null, S(y.value.name), 1),
            b("label", null, [
              ae(S(e.t("برند", "Brand")), 1),
              oe(b("select", {
                "onUpdate:modelValue": E[15] || (E[15] = (v) => A.value.brand = v)
              }, [
                E[19] || (E[19] = b("option", { value: "" }, "—", -1)),
                (x(!0), k(z, null, ve(q.value, (v) => (x(), k("option", {
                  key: v.id,
                  value: v.id
                }, S(v.name), 9, of))), 128))
              ], 512), [
                [Be, A.value.brand]
              ])
            ]),
            R.value.length ? (x(), k("fieldset", rf, [
              b("legend", null, S(e.t("دسته‌ها", "Categories")), 1),
              (x(!0), k(z, null, ve(R.value, (v) => (x(), xt(En, {
                key: v.id,
                value: v.id,
                modelValue: A.value.categories,
                "onUpdate:modelValue": E[16] || (E[16] = (d) => A.value.categories = d)
              }, {
                default: $t(() => [
                  ae(S(v.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : te("", !0),
            A.value.categories.length > 1 ? (x(), k("label", af, [
              ae(S(e.t("دستهٔ اصلی", "Primary category")), 1),
              oe(b("select", {
                required: "",
                "onUpdate:modelValue": E[17] || (E[17] = (v) => A.value.primary = v)
              }, [
                (x(!0), k(z, null, ve(R.value.filter(
                  (v) => A.value.categories.includes(v.id)
                ), (v) => (x(), k("option", {
                  key: v.id,
                  value: v.id
                }, S(v.name), 9, uf))), 128))
              ], 512), [
                [Be, A.value.primary]
              ])
            ])) : te("", !0),
            (x(!0), k(z, null, ve(B.value, (v) => (x(), k("label", {
              key: v.id
            }, [
              ae(S(v.name) + " ", 1),
              v.type === "choice" || v.type === "boolean" ? oe((x(), k("select", {
                key: 0,
                "onUpdate:modelValue": (d) => A.value.values[v.id] = d
              }, [
                E[20] || (E[20] = b("option", { value: "" }, "—", -1)),
                (x(!0), k(z, null, ve(v.type === "choice" ? v.options : ["true", "false"], (d) => (x(), k("option", {
                  key: d,
                  value: d
                }, S(v.type === "boolean" ? d === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : d), 9, ff))), 128))
              ], 8, cf)), [
                [Be, A.value.values[v.id]]
              ]) : oe((x(), k("input", {
                key: 1,
                "onUpdate:modelValue": (d) => A.value.values[v.id] = d,
                inputmode: v.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, df)), [
                [Ce, A.value.values[v.id]]
              ])
            ]))), 128)),
            b("button", null, S(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : te("", !0)
        ], 64))
      ], 8, Wc)) : te("", !0)
    ], 32));
  }
}), vf = (e) => () => W(hf, { t: e }), pf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vf
}, Symbol.toStringTag, { value: "Module" })), mf = /* @__PURE__ */ Object.assign({ "./pages/content.ts": Rc, "./pages/library.ts": Fc, "./pages/navigation.ts": jc, "./pages/products.ts": Bc, "./pages/taxonomy.ts": pf });
function gf(e, t) {
  const n = [], l = [];
  for (const i of e) {
    const s = mf["./pages/" + i + ".ts"];
    if (!s) continue;
    (s.placement === "after" ? l : n).push(s.default(t));
  }
  return { before: n, after: l };
}
const { mode: oo, unit: bf, name: yf } = document.body.dataset, Tt = oo === "setup", at = oo === "admin", Il = H(document.documentElement.lang), re = (e, t) => Il.value === "fa" ? e : t, sn = H(""), Hn = H(!1), ro = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Mt = H([ro()]), Kn = H(bf || "IRT");
function lt(e, t, n = "text", l = {}) {
  return W("label", [e, W("input", { name: t, type: n, required: !0, ...l })]);
}
async function Rl(e, t) {
  Hn.value = !0, sn.value = "";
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
    sn.value = n.status === 429 ? re("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : at ? re("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : re("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    sn.value = re("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Hn.value = !1;
  }
}
function xf(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (at) {
    const n = Mt.value.map((l, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (Kn.value === "IRT" ? 10 : 1) }));
    return Rl("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Rl(Tt ? "/setup" : "/login", Object.fromEntries(t));
}
function yl(e, t, n, l, i) {
  return W("label", [e, W("select", { name: t, value: l, onChange: (s) => i(s.target.value) }, n.map(([s, o]) => W("option", { value: s }, o)))]);
}
const wf = () => Kn.value === "IRT" ? re("تومان", "Toman") : re("ریال", "Rial");
var Wi, zi;
const ao = new Set((zi = (Wi = document.getElementById("app")) == null ? void 0 : Wi.dataset.pages) == null ? void 0 : zi.trim().split(/\s+/));
Ia({ setup() {
  const e = gf(ao, re);
  return () => [...e.before.map((t) => t()), W("form", { onSubmit: xf }, [
    W("small", Tt ? "CARVANAK   /   01" : yf),
    W("h1", at ? re("افزودن کالا", "New product") : Tt ? re("فروشگاه‌تان را بسازید", "Create your store") : re("ورود مدیر", "Admin sign in")),
    ...Tt ? [
      yl(re("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Il.value, (t) => {
        Il.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      lt(re("نام فروشگاه", "Store name"), "Name"),
      W("div", { class: "pair" }, [yl(re("نوع فروشگاه", "Store type"), "Kind", [["physical", re("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), yl(re("واحد نمایش", "Display currency"), "Unit", [["IRT", re("تومان", "Toman")], ["IRR", re("ریال", "Rial")]], Kn.value, (t) => Kn.value = t)]),
      lt(re("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...at ? [
      lt(re("نام کالا", "Product name"), "Name"),
      ...Mt.value.map((t, n) => W("fieldset", { key: n }, [
        W("legend", re("قلم ", "Item ") + (n + 1)),
        W("div", { class: "pair" }, [lt(re("رنگ", "Color"), "color" + n, "text", { required: !1 }), lt(re("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        W("div", { class: "pair" }, [lt(re("قیمت", "Price") + " (" + wf() + ")", "price" + n, "number", { min: 1 }), lt(re("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      W("button", { type: "button", class: "link", disabled: Mt.value.length >= 100, onClick: () => Mt.value.push(ro()) }, re("+ افزودن تنوع", "+ Add variant")),
      Mt.value.length > 1 ? W("button", { type: "button", class: "link", onClick: () => Mt.value.pop() }, re("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [lt(re("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), lt(Tt ? re("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : re("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Tt ? "new-password" : "current-password" })],
    sn.value ? W("span", { role: "alert" }, sn.value) : null,
    W("button", { disabled: Hn.value }, Hn.value ? "…" : at ? re("انتشار کالا", "Publish product") : Tt ? re("ساخت فروشگاه", "Create store") : re("ورود", "Sign in")),
    at ? W("button", { class: "link", type: "button", onClick: () => Rl("/logout", {}) }, re("خروج", "Sign out")) : null
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function qi() {
  const e = location.hash.slice(1);
  if (!at || !ao.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
at && (qi(), window.addEventListener("hashchange", qi));
