/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function _l(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const fe = {}, It = [], tt = () => {
}, Yi = () => !1, Jn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), jl = (e) => e.startsWith("onUpdate:"), Pe = Object.assign, Nl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ho = Object.prototype.hasOwnProperty, he = (e, t) => ho.call(e, t), X = Array.isArray, Rt = (e) => vn(e) === "[object Map]", Kt = (e) => vn(e) === "[object Set]", di = (e) => vn(e) === "[object Date]", le = (e) => typeof e == "function", Ce = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", pe = (e) => e !== null && typeof e == "object", Zi = (e) => (pe(e) || le(e)) && le(e.then) && le(e.catch), Qi = Object.prototype.toString, vn = (e) => Qi.call(e), mo = (e) => vn(e).slice(8, -1), es = (e) => vn(e) === "[object Object]", Ll = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ _l(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Gn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, po = /-\w/g, ct = Gn(
  (e) => e.replace(po, (t) => t.slice(1).toUpperCase())
), go = /\B([A-Z])/g, ht = Gn(
  (e) => e.replace(go, "-$1").toLowerCase()
), ts = Gn((e) => e.charAt(0).toUpperCase() + e.slice(1)), ul = Gn(
  (e) => e ? `on${ts(e)}` : ""
), Ne = (e, t) => !Object.is(e, t), Tn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, ns = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, On = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let fi;
const Xn = () => fi || (fi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Bl(e) {
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], i = Ce(l) ? wo(l) : Bl(l);
      if (i)
        for (const s in i)
          t[s] = i[s];
    }
    return t;
  } else if (Ce(e) || pe(e))
    return e;
}
const bo = /;(?![^(]*\))/g, yo = /:([^]+)/, ko = /\/\*[^]*?\*\//g;
function wo(e) {
  const t = {};
  return e.replace(ko, "").split(bo).forEach((n) => {
    if (n) {
      const l = n.split(yo);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function hn(e) {
  let t = "";
  if (Ce(e))
    t = e;
  else if (X(e))
    for (let n = 0; n < e.length; n++) {
      const l = hn(e[n]);
      l && (t += l + " ");
    }
  else if (pe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const xo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", So = /* @__PURE__ */ _l(xo);
function ls(e) {
  return !!e || e === "";
}
function Co(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Et(e[l], t[l]);
  return n;
}
function Et(e, t) {
  if (e === t) return !0;
  let n = di(e), l = di(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = ze(e), l = ze(t), n || l)
    return e === t;
  if (n = X(e), l = X(t), n || l)
    return n && l ? Co(e, t) : !1;
  if (n = pe(e), l = pe(t), n || l) {
    if (!n || !l)
      return !1;
    const i = Object.keys(e).length, s = Object.keys(t).length;
    if (i !== s)
      return !1;
    for (const o in e) {
      const a = e.hasOwnProperty(o), r = t.hasOwnProperty(o);
      if (a && !r || !a && r || !Et(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Hl(e, t) {
  return e.findIndex((n) => Et(n, t));
}
const is = (e) => !!(e && e.__v_isRef === !0), g = (e) => Ce(e) ? e : e == null ? "" : X(e) || pe(e) && (e.toString === Qi || !le(e.toString)) ? is(e) ? g(e.value) : JSON.stringify(e, ss, 2) : String(e), ss = (e, t) => is(t) ? ss(e, t.value) : Rt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, i], s) => (n[cl(l, s) + " =>"] = i, n),
    {}
  )
} : Kt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => cl(n))
} : ze(t) ? cl(t) : pe(t) && !X(t) && !es(t) ? String(t) : t, cl = (e, t = "") => {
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
let je;
class $o {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = je, !t && je && (this.index = (je.scopes || (je.scopes = [])).push(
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
      const n = je;
      try {
        return je = this, t();
      } finally {
        je = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = je, je = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (je = this.prevScope, this.prevScope = void 0);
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
  return je;
}
let ye;
const dl = /* @__PURE__ */ new WeakSet();
class os {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, je && je.active && je.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, dl.has(this) && (dl.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || rs(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, vi(this), us(this);
    const t = ye, n = We;
    ye = this, We = !0;
    try {
      return this.fn();
    } finally {
      cs(this), ye = t, We = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Wl(t);
      this.deps = this.depsTail = void 0, vi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? dl.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let as = 0, Qt, en;
function rs(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = en, en = e;
    return;
  }
  e.next = Qt, Qt = e;
}
function Kl() {
  as++;
}
function ql() {
  if (--as > 0)
    return;
  if (en) {
    let t = en;
    for (en = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Qt; ) {
    let t = Qt;
    for (Qt = void 0; t; ) {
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
function us(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function cs(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const i = l.prevDep;
    l.version === -1 ? (l === n && (n = i), Wl(l), Po(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = i;
  }
  e.deps = t, e.depsTail = n;
}
function xl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ds(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ds(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === an) || (e.globalVersion = an, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !xl(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ye, l = We;
  ye = e, We = !0;
  try {
    us(e);
    const i = e.fn(e._value);
    (t.version === 0 || Ne(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ye = n, We = l, cs(e), e.flags &= -3;
  }
}
function Wl(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: i } = e;
  if (l && (l.nextSub = i, e.prevSub = void 0), i && (i.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      Wl(s, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Po(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let We = !0;
const fs = [];
function dt() {
  fs.push(We), We = !1;
}
function ft() {
  const e = fs.pop();
  We = e === void 0 ? !0 : e;
}
function vi(e) {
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
let an = 0;
class Vo {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Yn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ye || !We || ye === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ye)
      n = this.activeLink = new Vo(ye, this), ye.deps ? (n.prevDep = ye.depsTail, ye.depsTail.nextDep = n, ye.depsTail = n) : ye.deps = ye.depsTail = n, vs(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = ye.depsTail, n.nextDep = void 0, ye.depsTail.nextDep = n, ye.depsTail = n, ye.deps === n && (ye.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, an++, this.notify(t);
  }
  notify(t) {
    Kl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ql();
    }
  }
}
function vs(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        vs(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Sl = /* @__PURE__ */ new WeakMap(), Vt = Symbol(
  ""
), Cl = Symbol(
  ""
), rn = Symbol(
  ""
);
function Ve(e, t, n) {
  if (We && ye) {
    let l = Sl.get(e);
    l || Sl.set(e, l = /* @__PURE__ */ new Map());
    let i = l.get(n);
    i || (l.set(n, i = new Yn()), i.map = l, i.key = n), i.track();
  }
}
function ot(e, t, n, l, i, s) {
  const o = Sl.get(e);
  if (!o) {
    an++;
    return;
  }
  const a = (r) => {
    r && r.trigger();
  };
  if (Kl(), t === "clear")
    o.forEach(a);
  else {
    const r = X(e), u = r && Ll(n);
    if (r && n === "length") {
      const c = Number(l);
      o.forEach((v, d) => {
        (d === "length" || d === rn || !ze(d) && d >= c) && a(v);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), u && a(o.get(rn)), t) {
        case "add":
          r ? u && a(o.get("length")) : (a(o.get(Vt)), Rt(e) && a(o.get(Cl)));
          break;
        case "delete":
          r || (a(o.get(Vt)), Rt(e) && a(o.get(Cl)));
          break;
        case "set":
          Rt(e) && a(o.get(Vt));
          break;
      }
  }
  ql();
}
function At(e) {
  const t = ve(e);
  return t === e ? t : (Ve(t, "iterate", rn), He(e) ? t : t.map(Te));
}
function Zn(e) {
  return Ve(e = ve(e), "iterate", rn), e;
}
const Eo = {
  __proto__: null,
  [Symbol.iterator]() {
    return fl(this, Symbol.iterator, Te);
  },
  concat(...e) {
    return At(this).concat(
      ...e.map((t) => X(t) ? At(t) : t)
    );
  },
  entries() {
    return fl(this, "entries", (e) => (e[1] = Te(e[1]), e));
  },
  every(e, t) {
    return lt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return lt(this, "filter", e, t, (n) => n.map(Te), arguments);
  },
  find(e, t) {
    return lt(this, "find", e, t, Te, arguments);
  },
  findIndex(e, t) {
    return lt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return lt(this, "findLast", e, t, Te, arguments);
  },
  findLastIndex(e, t) {
    return lt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return lt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return vl(this, "includes", e);
  },
  indexOf(...e) {
    return vl(this, "indexOf", e);
  },
  join(e) {
    return At(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return vl(this, "lastIndexOf", e);
  },
  map(e, t) {
    return lt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Jt(this, "pop");
  },
  push(...e) {
    return Jt(this, "push", e);
  },
  reduce(e, ...t) {
    return hi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return hi(this, "reduceRight", e, t);
  },
  shift() {
    return Jt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return lt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Jt(this, "splice", e);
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
    return Jt(this, "unshift", e);
  },
  values() {
    return fl(this, "values", Te);
  }
};
function fl(e, t, n) {
  const l = Zn(e), i = l[t]();
  return l !== e && !He(e) && (i._next = i.next, i.next = () => {
    const s = i._next();
    return s.done || (s.value = n(s.value)), s;
  }), i;
}
const Ao = Array.prototype;
function lt(e, t, n, l, i, s) {
  const o = Zn(e), a = o !== e && !He(e), r = o[t];
  if (r !== Ao[t]) {
    const v = r.apply(e, s);
    return a ? Te(v) : v;
  }
  let u = n;
  o !== e && (a ? u = function(v, d) {
    return n.call(this, Te(v), d, e);
  } : n.length > 2 && (u = function(v, d) {
    return n.call(this, v, d, e);
  }));
  const c = r.call(o, u, l);
  return a && i ? i(c) : c;
}
function hi(e, t, n, l) {
  const i = Zn(e);
  let s = n;
  return i !== e && (He(e) ? n.length > 3 && (s = function(o, a, r) {
    return n.call(this, o, a, r, e);
  }) : s = function(o, a, r) {
    return n.call(this, o, Te(a), r, e);
  }), i[t](s, ...l);
}
function vl(e, t, n) {
  const l = ve(e);
  Ve(l, "iterate", rn);
  const i = l[t](...n);
  return (i === -1 || i === !1) && Xl(n[0]) ? (n[0] = ve(n[0]), l[t](...n)) : i;
}
function Jt(e, t, n = []) {
  dt(), Kl();
  const l = ve(e)[t].apply(e, n);
  return ql(), ft(), l;
}
const Mo = /* @__PURE__ */ _l("__proto__,__v_isRef,__isVue"), hs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function Oo(e) {
  ze(e) || (e = String(e));
  const t = ve(this);
  return Ve(t, "has", e), t.hasOwnProperty(e);
}
class ms {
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
      return l === (i ? s ? Bo : ys : s ? bs : gs).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = X(t);
    if (!i) {
      let r;
      if (o && (r = Eo[n]))
        return r;
      if (n === "hasOwnProperty")
        return Oo;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Me(t) ? t : l
    );
    if ((ze(n) ? hs.has(n) : Mo(n)) || (i || Ve(t, "get", n), s))
      return a;
    if (Me(a)) {
      const r = o && Ll(n) ? a : a.value;
      return i && pe(r) ? Tl(r) : r;
    }
    return pe(a) ? i ? Tl(a) : Jl(a) : a;
  }
}
class ps extends ms {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, i) {
    let s = t[n];
    if (!this._isShallow) {
      const r = kt(s);
      if (!He(l) && !kt(l) && (s = ve(s), l = ve(l)), !X(t) && Me(s) && !Me(l))
        return r || (s.value = l), !0;
    }
    const o = X(t) && Ll(n) ? Number(n) < t.length : he(t, n), a = Reflect.set(
      t,
      n,
      l,
      Me(t) ? t : i
    );
    return t === ve(i) && (o ? Ne(l, s) && ot(t, "set", n, l) : ot(t, "add", n, l)), a;
  }
  deleteProperty(t, n) {
    const l = he(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && l && ot(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!ze(n) || !hs.has(n)) && Ve(t, "has", n), l;
  }
  ownKeys(t) {
    return Ve(
      t,
      "iterate",
      X(t) ? "length" : Vt
    ), Reflect.ownKeys(t);
  }
}
class Uo extends ms {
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
const Io = /* @__PURE__ */ new ps(), Ro = /* @__PURE__ */ new Uo(), Do = /* @__PURE__ */ new ps(!0);
const $l = (e) => e, kn = (e) => Reflect.getPrototypeOf(e);
function Fo(e, t, n) {
  return function(...l) {
    const i = this.__v_raw, s = ve(i), o = Rt(s), a = e === "entries" || e === Symbol.iterator && o, r = e === "keys" && o, u = i[e](...l), c = n ? $l : t ? Un : Te;
    return !t && Ve(
      s,
      "iterate",
      r ? Cl : Vt
    ), {
      // iterator protocol
      next() {
        const { value: v, done: d } = u.next();
        return d ? { value: v, done: d } : {
          value: a ? [c(v[0]), c(v[1])] : c(v),
          done: d
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function wn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function _o(e, t) {
  const n = {
    get(i) {
      const s = this.__v_raw, o = ve(s), a = ve(i);
      e || (Ne(i, a) && Ve(o, "get", i), Ve(o, "get", a));
      const { has: r } = kn(o), u = t ? $l : e ? Un : Te;
      if (r.call(o, i))
        return u(s.get(i));
      if (r.call(o, a))
        return u(s.get(a));
      s !== o && s.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ve(ve(i), "iterate", Vt), i.size;
    },
    has(i) {
      const s = this.__v_raw, o = ve(s), a = ve(i);
      return e || (Ne(i, a) && Ve(o, "has", i), Ve(o, "has", a)), i === a ? s.has(i) : s.has(i) || s.has(a);
    },
    forEach(i, s) {
      const o = this, a = o.__v_raw, r = ve(a), u = t ? $l : e ? Un : Te;
      return !e && Ve(r, "iterate", Vt), a.forEach((c, v) => i.call(s, u(c), u(v), o));
    }
  };
  return Pe(
    n,
    e ? {
      add: wn("add"),
      set: wn("set"),
      delete: wn("delete"),
      clear: wn("clear")
    } : {
      add(i) {
        !t && !He(i) && !kt(i) && (i = ve(i));
        const s = ve(this);
        return kn(s).has.call(s, i) || (s.add(i), ot(s, "add", i, i)), this;
      },
      set(i, s) {
        !t && !He(s) && !kt(s) && (s = ve(s));
        const o = ve(this), { has: a, get: r } = kn(o);
        let u = a.call(o, i);
        u || (i = ve(i), u = a.call(o, i));
        const c = r.call(o, i);
        return o.set(i, s), u ? Ne(s, c) && ot(o, "set", i, s) : ot(o, "add", i, s), this;
      },
      delete(i) {
        const s = ve(this), { has: o, get: a } = kn(s);
        let r = o.call(s, i);
        r || (i = ve(i), r = o.call(s, i)), a && a.call(s, i);
        const u = s.delete(i);
        return r && ot(s, "delete", i, void 0), u;
      },
      clear() {
        const i = ve(this), s = i.size !== 0, o = i.clear();
        return s && ot(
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
    n[i] = Fo(i, e, t);
  }), n;
}
function zl(e, t) {
  const n = _o(e, t);
  return (l, i, s) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? l : Reflect.get(
    he(n, i) && i in l ? n : l,
    i,
    s
  );
}
const jo = {
  get: /* @__PURE__ */ zl(!1, !1)
}, No = {
  get: /* @__PURE__ */ zl(!1, !0)
}, Lo = {
  get: /* @__PURE__ */ zl(!0, !1)
};
const gs = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), ys = /* @__PURE__ */ new WeakMap(), Bo = /* @__PURE__ */ new WeakMap();
function Ho(e) {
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
function Ko(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Ho(mo(e));
}
function Jl(e) {
  return kt(e) ? e : Gl(
    e,
    !1,
    Io,
    jo,
    gs
  );
}
function qo(e) {
  return Gl(
    e,
    !1,
    Do,
    No,
    bs
  );
}
function Tl(e) {
  return Gl(
    e,
    !0,
    Ro,
    Lo,
    ys
  );
}
function Gl(e, t, n, l, i) {
  if (!pe(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const s = Ko(e);
  if (s === 0)
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const a = new Proxy(
    e,
    s === 2 ? l : n
  );
  return i.set(e, a), a;
}
function Dt(e) {
  return kt(e) ? Dt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function kt(e) {
  return !!(e && e.__v_isReadonly);
}
function He(e) {
  return !!(e && e.__v_isShallow);
}
function Xl(e) {
  return e ? !!e.__v_raw : !1;
}
function ve(e) {
  const t = e && e.__v_raw;
  return t ? ve(t) : e;
}
function Wo(e) {
  return !he(e, "__v_skip") && Object.isExtensible(e) && ns(e, "__v_skip", !0), e;
}
const Te = (e) => pe(e) ? Jl(e) : e, Un = (e) => pe(e) ? Tl(e) : e;
function Me(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function M(e) {
  return zo(e, !1);
}
function zo(e, t) {
  return Me(e) ? e : new Jo(e, t);
}
class Jo {
  constructor(t, n) {
    this.dep = new Yn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : ve(t), this._value = n ? t : Te(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || He(t) || kt(t);
    t = l ? t : ve(t), Ne(t, n) && (this._rawValue = t, this._value = l ? t : Te(t), this.dep.trigger());
  }
}
function ke(e) {
  return Me(e) ? e.value : e;
}
const Go = {
  get: (e, t, n) => t === "__v_raw" ? e : ke(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const i = e[t];
    return Me(i) && !Me(n) ? (i.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function ks(e) {
  return Dt(e) ? e : new Proxy(e, Go);
}
class Xo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Yn(), { get: l, set: i } = t(n.track.bind(n), n.trigger.bind(n));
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
  return new Xo(e);
}
class Zo {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Yn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = an - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ye !== this)
      return rs(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ds(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Qo(e, t, n = !1) {
  let l, i;
  return le(e) ? l = e : (l = e.get, i = e.set), new Zo(l, i, n);
}
const xn = {}, In = /* @__PURE__ */ new WeakMap();
let $t;
function ea(e, t = !1, n = $t) {
  if (n) {
    let l = In.get(n);
    l || In.set(n, l = []), l.push(e);
  }
}
function ta(e, t, n = fe) {
  const { immediate: l, deep: i, once: s, scheduler: o, augmentJob: a, call: r } = n, u = (F) => i ? F : He(F) || i === !1 || i === 0 ? at(F, 1) : at(F);
  let c, v, d, k, C = !1, R = !1;
  if (Me(e) ? (v = () => e.value, C = He(e)) : Dt(e) ? (v = () => u(e), C = !0) : X(e) ? (R = !0, C = e.some((F) => Dt(F) || He(F)), v = () => e.map((F) => {
    if (Me(F))
      return F.value;
    if (Dt(F))
      return u(F);
    if (le(F))
      return r ? r(F, 2) : F();
  })) : le(e) ? t ? v = r ? () => r(e, 2) : e : v = () => {
    if (d) {
      dt();
      try {
        d();
      } finally {
        ft();
      }
    }
    const F = $t;
    $t = c;
    try {
      return r ? r(e, 3, [k]) : e(k);
    } finally {
      $t = F;
    }
  } : v = tt, t && i) {
    const F = v, Y = i === !0 ? 1 / 0 : i;
    v = () => at(F(), Y);
  }
  const j = To(), D = () => {
    c.stop(), j && j.active && Nl(j.effects, c);
  };
  if (s && t) {
    const F = t;
    t = (...Y) => {
      F(...Y), D();
    };
  }
  let z = R ? new Array(e.length).fill(xn) : xn;
  const H = (F) => {
    if (!(!(c.flags & 1) || !c.dirty && !F))
      if (t) {
        const Y = c.run();
        if (i || C || (R ? Y.some((ne, Q) => Ne(ne, z[Q])) : Ne(Y, z))) {
          d && d();
          const ne = $t;
          $t = c;
          try {
            const Q = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              z === xn ? void 0 : R && z[0] === xn ? [] : z,
              k
            ];
            z = Y, r ? r(t, 3, Q) : (
              // @ts-expect-error
              t(...Q)
            );
          } finally {
            $t = ne;
          }
        }
      } else
        c.run();
  };
  return a && a(H), c = new os(v), c.scheduler = o ? () => o(H, !1) : H, k = (F) => ea(F, !1, c), d = c.onStop = () => {
    const F = In.get(c);
    if (F) {
      if (r)
        r(F, 4);
      else
        for (const Y of F) Y();
      In.delete(c);
    }
  }, t ? l ? H(!0) : z = c.run() : o ? o(H.bind(null, !0), !0) : c.run(), D.pause = c.pause.bind(c), D.resume = c.resume.bind(c), D.stop = D, D;
}
function at(e, t = 1 / 0, n) {
  if (t <= 0 || !pe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Me(e))
    at(e.value, t, n);
  else if (X(e))
    for (let l = 0; l < e.length; l++)
      at(e[l], t, n);
  else if (Kt(e) || Rt(e))
    e.forEach((l) => {
      at(l, t, n);
    });
  else if (es(e)) {
    for (const l in e)
      at(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && at(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function mn(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (i) {
    Qn(i, t, n);
  }
}
function nt(e, t, n, l) {
  if (le(e)) {
    const i = mn(e, t, n, l);
    return i && Zi(i) && i.catch((s) => {
      Qn(s, t, n);
    }), i;
  }
  if (X(e)) {
    const i = [];
    for (let s = 0; s < e.length; s++)
      i.push(nt(e[s], t, n, l));
    return i;
  }
}
function Qn(e, t, n, l = !0) {
  const i = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: o } = t && t.appContext.config || fe;
  if (t) {
    let a = t.parent;
    const r = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const c = a.ec;
      if (c) {
        for (let v = 0; v < c.length; v++)
          if (c[v](e, r, u) === !1)
            return;
      }
      a = a.parent;
    }
    if (s) {
      dt(), mn(s, null, 10, [
        e,
        r,
        u
      ]), ft();
      return;
    }
  }
  na(e, n, i, l, o);
}
function na(e, t, n, l = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Re = [];
let Ze = -1;
const Ft = [];
let gt = null, Mt = 0;
const ws = /* @__PURE__ */ Promise.resolve();
let Rn = null;
function el(e) {
  const t = Rn || ws;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function la(e) {
  let t = Ze + 1, n = Re.length;
  for (; t < n; ) {
    const l = t + n >>> 1, i = Re[l], s = un(i);
    s < e || s === e && i.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Yl(e) {
  if (!(e.flags & 1)) {
    const t = un(e), n = Re[Re.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= un(n) ? Re.push(e) : Re.splice(la(t), 0, e), e.flags |= 1, xs();
  }
}
function xs() {
  Rn || (Rn = ws.then(Cs));
}
function ia(e) {
  X(e) ? Ft.push(...e) : gt && e.id === -1 ? gt.splice(Mt + 1, 0, e) : e.flags & 1 || (Ft.push(e), e.flags |= 1), xs();
}
function mi(e, t, n = Ze + 1) {
  for (; n < Re.length; n++) {
    const l = Re[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Re.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Ss(e) {
  if (Ft.length) {
    const t = [...new Set(Ft)].sort(
      (n, l) => un(n) - un(l)
    );
    if (Ft.length = 0, gt) {
      gt.push(...t);
      return;
    }
    for (gt = t, Mt = 0; Mt < gt.length; Mt++) {
      const n = gt[Mt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    gt = null, Mt = 0;
  }
}
const un = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Cs(e) {
  try {
    for (Ze = 0; Ze < Re.length; Ze++) {
      const t = Re[Ze];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), mn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ze < Re.length; Ze++) {
      const t = Re[Ze];
      t && (t.flags &= -2);
    }
    Ze = -1, Re.length = 0, Ss(), Rn = null, (Re.length || Ft.length) && Cs();
  }
}
let Ae = null, $s = null;
function Dn(e) {
  const t = Ae;
  return Ae = e, $s = e && e.type.__scopeId || null, t;
}
function Pt(e, t = Ae, n) {
  if (!t || e._n)
    return e;
  const l = (...i) => {
    l._d && Nn(-1);
    const s = Dn(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Dn(s), l._d && Nn(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function ie(e, t) {
  if (Ae === null)
    return e;
  const n = sl(Ae), l = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [s, o, a, r = fe] = t[i];
    s && (le(s) && (s = {
      mounted: s,
      updated: s
    }), s.deep && at(o), l.push({
      dir: s,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: a,
      modifiers: r
    }));
  }
  return e;
}
function St(e, t, n, l) {
  const i = e.dirs, s = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const a = i[o];
    s && (a.oldValue = s[o].value);
    let r = a.dir[l];
    r && (dt(), nt(r, n, 8, [
      e.el,
      a,
      e,
      t
    ]), ft());
  }
}
const Ts = Symbol("_vte"), sa = (e) => e.__isTeleport, tn = (e) => e && (e.disabled || e.disabled === ""), pi = (e) => e && (e.defer || e.defer === ""), gi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, bi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pl = (e, t) => {
  const n = e && e.to;
  return Ce(n) ? t ? t(n) : null : n;
}, Ps = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, i, s, o, a, r, u) {
    const {
      mc: c,
      pc: v,
      pbc: d,
      o: { insert: k, querySelector: C, createText: R, createComment: j }
    } = u, D = tn(t.props);
    let { shapeFlag: z, children: H, dynamicChildren: F } = t;
    if (e == null) {
      const Y = t.el = R(""), ne = t.anchor = R("");
      k(Y, n, l), k(ne, n, l);
      const Q = (de, ge) => {
        z & 16 && c(
          H,
          de,
          ge,
          i,
          s,
          o,
          a,
          r
        );
      }, se = () => {
        const de = t.target = Pl(t.props, C), ge = Vs(de, t, R, k);
        de && (o !== "svg" && gi(de) ? o = "svg" : o !== "mathml" && bi(de) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(de), D || (Q(de, ge), Pn(t, !1)));
      };
      D && (Q(n, ne), Pn(t, !0)), pi(t.props) ? (t.el.__isMounted = !1, Ie(() => {
        se(), delete t.el.__isMounted;
      }, s)) : se();
    } else {
      if (pi(t.props) && e.el.__isMounted === !1) {
        Ie(() => {
          Ps.process(
            e,
            t,
            n,
            l,
            i,
            s,
            o,
            a,
            r,
            u
          );
        }, s);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const Y = t.anchor = e.anchor, ne = t.target = e.target, Q = t.targetAnchor = e.targetAnchor, se = tn(e.props), de = se ? n : ne, ge = se ? Y : Q;
      if (o === "svg" || gi(ne) ? o = "svg" : (o === "mathml" || bi(ne)) && (o = "mathml"), F ? (d(
        e.dynamicChildren,
        F,
        de,
        i,
        s,
        o,
        a
      ), ni(e, t, !0)) : r || v(
        e,
        t,
        de,
        ge,
        i,
        s,
        o,
        a,
        !1
      ), D)
        se ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Sn(
          t,
          n,
          Y,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const xe = t.target = Pl(
          t.props,
          C
        );
        xe && Sn(
          t,
          xe,
          null,
          u,
          0
        );
      } else se && Sn(
        t,
        ne,
        Q,
        u,
        1
      );
      Pn(t, D);
    }
  },
  remove(e, t, n, { um: l, o: { remove: i } }, s) {
    const {
      shapeFlag: o,
      children: a,
      anchor: r,
      targetStart: u,
      targetAnchor: c,
      target: v,
      props: d
    } = e;
    if (v && (i(u), i(c)), s && i(r), o & 16) {
      const k = s || !tn(d);
      for (let C = 0; C < a.length; C++) {
        const R = a[C];
        l(
          R,
          t,
          n,
          k,
          !!R.dynamicChildren
        );
      }
    }
  },
  move: Sn,
  hydrate: oa
};
function Sn(e, t, n, { o: { insert: l }, m: i }, s = 2) {
  s === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: a, shapeFlag: r, children: u, props: c } = e, v = s === 2;
  if (v && l(o, t, n), (!v || tn(c)) && r & 16)
    for (let d = 0; d < u.length; d++)
      i(
        u[d],
        t,
        n,
        2
      );
  v && l(a, t, n);
}
function oa(e, t, n, l, i, s, {
  o: { nextSibling: o, parentNode: a, querySelector: r, insert: u, createText: c }
}, v) {
  function d(R, j, D, z) {
    j.anchor = v(
      o(R),
      j,
      a(R),
      n,
      l,
      i,
      s
    ), j.targetStart = D, j.targetAnchor = z;
  }
  const k = t.target = Pl(
    t.props,
    r
  ), C = tn(t.props);
  if (k) {
    const R = k._lpa || k.firstChild;
    if (t.shapeFlag & 16)
      if (C)
        d(
          e,
          t,
          R,
          R && o(R)
        );
      else {
        t.anchor = o(e);
        let j = R;
        for (; j; ) {
          if (j && j.nodeType === 8) {
            if (j.data === "teleport start anchor")
              t.targetStart = j;
            else if (j.data === "teleport anchor") {
              t.targetAnchor = j, k._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          j = o(j);
        }
        t.targetAnchor || Vs(k, t, c, u), v(
          R && o(R),
          t,
          k,
          n,
          l,
          i,
          s
        );
      }
    Pn(t, C);
  } else C && t.shapeFlag & 16 && d(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const aa = Ps;
function Pn(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, i;
    for (t ? (l = e.el, i = e.anchor) : (l = e.targetStart, i = e.targetAnchor); l && l !== i; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function Vs(e, t, n, l) {
  const i = t.targetStart = n(""), s = t.targetAnchor = n("");
  return i[Ts] = s, e && (l(i, e), l(s, e)), s;
}
const ra = Symbol("_leaveCb");
function Zl(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Zl(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function mt(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Pe({ name: e.name }, t, { setup: e })
  ) : e;
}
function tl() {
  const e = si();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Es(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Fn = /* @__PURE__ */ new WeakMap();
function nn(e, t, n, l, i = !1) {
  if (X(e)) {
    e.forEach(
      (C, R) => nn(
        C,
        t && (X(t) ? t[R] : t),
        n,
        l,
        i
      )
    );
    return;
  }
  if (_t(l) && !i) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && nn(e, t, n, l.component.subTree);
    return;
  }
  const s = l.shapeFlag & 4 ? sl(l.component) : l.el, o = i ? null : s, { i: a, r } = e, u = t && t.r, c = a.refs === fe ? a.refs = {} : a.refs, v = a.setupState, d = ve(v), k = v === fe ? Yi : (C) => he(d, C);
  if (u != null && u !== r) {
    if (yi(t), Ce(u))
      c[u] = null, k(u) && (v[u] = null);
    else if (Me(u)) {
      u.value = null;
      const C = t;
      C.k && (c[C.k] = null);
    }
  }
  if (le(r))
    mn(r, a, 12, [o, c]);
  else {
    const C = Ce(r), R = Me(r);
    if (C || R) {
      const j = () => {
        if (e.f) {
          const D = C ? k(r) ? v[r] : c[r] : r.value;
          if (i)
            X(D) && Nl(D, s);
          else if (X(D))
            D.includes(s) || D.push(s);
          else if (C)
            c[r] = [s], k(r) && (v[r] = c[r]);
          else {
            const z = [s];
            r.value = z, e.k && (c[e.k] = z);
          }
        } else C ? (c[r] = o, k(r) && (v[r] = o)) : R && (r.value = o, e.k && (c[e.k] = o));
      };
      if (o) {
        const D = () => {
          j(), Fn.delete(e);
        };
        D.id = -1, Fn.set(e, D), Ie(D, n);
      } else
        yi(e), j();
    }
  }
}
function yi(e) {
  const t = Fn.get(e);
  t && (t.flags |= 8, Fn.delete(e));
}
Xn().requestIdleCallback;
Xn().cancelIdleCallback;
const _t = (e) => !!e.type.__asyncLoader, As = (e) => e.type.__isKeepAlive;
function ua(e, t) {
  Ms(e, "a", t);
}
function ca(e, t) {
  Ms(e, "da", t);
}
function Ms(e, t, n = De) {
  const l = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (nl(t, l, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      As(i.parent.vnode) && da(l, t, n, i), i = i.parent;
  }
}
function da(e, t, n, l) {
  const i = nl(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  Ql(() => {
    Nl(l[t], i);
  }, n);
}
function nl(e, t, n = De, l = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...o) => {
      dt();
      const a = bn(n), r = nt(t, n, e, o);
      return a(), ft(), r;
    });
    return l ? i.unshift(s) : i.push(s), s;
  }
}
const pt = (e) => (t, n = De) => {
  (!fn || e === "sp") && nl(e, (...l) => t(...l), n);
}, fa = pt("bm"), pn = pt("m"), va = pt(
  "bu"
), ha = pt("u"), ma = pt(
  "bum"
), Ql = pt("um"), pa = pt(
  "sp"
), ga = pt("rtg"), ba = pt("rtc");
function ya(e, t = De) {
  nl("ec", e, t);
}
const ka = Symbol.for("v-ndc");
function oe(e, t, n, l) {
  let i;
  const s = n, o = X(e);
  if (o || Ce(e)) {
    const a = o && Dt(e);
    let r = !1, u = !1;
    a && (r = !He(e), u = kt(e), e = Zn(e)), i = new Array(e.length);
    for (let c = 0, v = e.length; c < v; c++)
      i[c] = t(
        r ? u ? Un(Te(e[c])) : Te(e[c]) : e[c],
        c,
        void 0,
        s
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let a = 0; a < e; a++)
      i[a] = t(a + 1, a, void 0, s);
  } else if (pe(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (a, r) => t(a, r, void 0, s)
      );
    else {
      const a = Object.keys(e);
      i = new Array(a.length);
      for (let r = 0, u = a.length; r < u; r++) {
        const c = a[r];
        i[r] = t(e[c], c, r, s);
      }
    }
  else
    i = [];
  return i;
}
function Os(e, t, n = {}, l, i) {
  if (Ae.ce || Ae.parent && _t(Ae.parent) && Ae.parent.ce) {
    const u = Object.keys(n).length > 0;
    return w(), wt(
      W,
      null,
      [ce("slot", n, l)],
      u ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), w();
  const o = s && Us(s(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, r = wt(
    W,
    {
      key: (a && !ze(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && l ? "_fb" : "")
    },
    o || [],
    o && e._ === 1 ? 64 : -2
  );
  return r.scopeId && (r.slotScopeIds = [r.scopeId + "-s"]), s && s._c && (s._d = !0), r;
}
function Us(e) {
  return e.some((t) => dn(t) ? !(t.type === vt || t.type === W && !Us(t.children)) : !0) ? e : null;
}
const Vl = (e) => e ? Zs(e) ? sl(e) : Vl(e.parent) : null, ln = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Pe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Vl(e.parent),
    $root: (e) => Vl(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Rs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Yl(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = el.bind(e.proxy)),
    $watch: (e) => Ha.bind(e)
  })
), hl = (e, t) => e !== fe && !e.__isScriptSetup && he(e, t), wa = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: i, props: s, accessCache: o, type: a, appContext: r } = e;
    let u;
    if (t[0] !== "$") {
      const k = o[t];
      if (k !== void 0)
        switch (k) {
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
        El && (o[t] = 0);
      }
    }
    const c = ln[t];
    let v, d;
    if (c)
      return t === "$attrs" && Ve(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (v = a.__cssModules) && (v = v[t])
    )
      return v;
    if (n !== fe && he(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      d = r.config.globalProperties, he(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: i, ctx: s } = e;
    return hl(i, t) ? (i[t] = n, !0) : l !== fe && he(l, t) ? (l[t] = n, !0) : he(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: i, propsOptions: s, type: o }
  }, a) {
    let r, u;
    return !!(n[a] || e !== fe && a[0] !== "$" && he(e, a) || hl(t, a) || (r = s[0]) && he(r, a) || he(l, a) || he(ln, a) || he(i.config.globalProperties, a) || (u = o.__cssModules) && u[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : he(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function _n(e) {
  return X(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Lt(e, t) {
  return !e || !t ? e || t : X(e) && X(t) ? e.concat(t) : Pe({}, _n(e), _n(t));
}
let El = !0;
function xa(e) {
  const t = Rs(e), n = e.proxy, l = e.ctx;
  El = !1, t.beforeCreate && ki(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: s,
    methods: o,
    watch: a,
    provide: r,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: v,
    mounted: d,
    beforeUpdate: k,
    updated: C,
    activated: R,
    deactivated: j,
    beforeDestroy: D,
    beforeUnmount: z,
    destroyed: H,
    unmounted: F,
    render: Y,
    renderTracked: ne,
    renderTriggered: Q,
    errorCaptured: se,
    serverPrefetch: de,
    // public API
    expose: ge,
    inheritAttrs: xe,
    // assets
    components: $,
    directives: V,
    filters: I
  } = t;
  if (u && Sa(u, l, null), o)
    for (const b in o) {
      const m = o[b];
      le(m) && (l[b] = m.bind(n));
    }
  if (i) {
    const b = i.call(n, n);
    pe(b) && (e.data = Jl(b));
  }
  if (El = !0, s)
    for (const b in s) {
      const m = s[b], y = le(m) ? m.bind(n, n) : le(m.get) ? m.get.bind(n, n) : tt, T = !le(m) && le(m.set) ? m.set.bind(n) : tt, ae = we({
        get: y,
        set: T
      });
      Object.defineProperty(l, b, {
        enumerable: !0,
        configurable: !0,
        get: () => ae.value,
        set: (Oe) => ae.value = Oe
      });
    }
  if (a)
    for (const b in a)
      Is(a[b], l, n, b);
  if (r) {
    const b = le(r) ? r.call(n) : r;
    Reflect.ownKeys(b).forEach((m) => {
      Ea(m, b[m]);
    });
  }
  c && ki(c, e, "c");
  function A(b, m) {
    X(m) ? m.forEach((y) => b(y.bind(n))) : m && b(m.bind(n));
  }
  if (A(fa, v), A(pn, d), A(va, k), A(ha, C), A(ua, R), A(ca, j), A(ya, se), A(ba, ne), A(ga, Q), A(ma, z), A(Ql, F), A(pa, de), X(ge))
    if (ge.length) {
      const b = e.exposed || (e.exposed = {});
      ge.forEach((m) => {
        Object.defineProperty(b, m, {
          get: () => n[m],
          set: (y) => n[m] = y,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Y && e.render === tt && (e.render = Y), xe != null && (e.inheritAttrs = xe), $ && (e.components = $), V && (e.directives = V), de && Es(e);
}
function Sa(e, t, n = tt) {
  X(e) && (e = Al(e));
  for (const l in e) {
    const i = e[l];
    let s;
    pe(i) ? "default" in i ? s = Vn(
      i.from || l,
      i.default,
      !0
    ) : s = Vn(i.from || l) : s = Vn(i), Me(s) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => s.value,
      set: (o) => s.value = o
    }) : t[l] = s;
  }
}
function ki(e, t, n) {
  nt(
    X(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Is(e, t, n, l) {
  let i = l.includes(".") ? Ws(n, l) : () => n[l];
  if (Ce(e)) {
    const s = t[e];
    le(s) && ut(i, s);
  } else if (le(e))
    ut(i, e.bind(n));
  else if (pe(e))
    if (X(e))
      e.forEach((s) => Is(s, t, n, l));
    else {
      const s = le(e.handler) ? e.handler.bind(n) : t[e.handler];
      le(s) && ut(i, s, e);
    }
}
function Rs(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: i,
    optionsCache: s,
    config: { optionMergeStrategies: o }
  } = e.appContext, a = s.get(t);
  let r;
  return a ? r = a : !i.length && !n && !l ? r = t : (r = {}, i.length && i.forEach(
    (u) => jn(r, u, o, !0)
  ), jn(r, t, o)), pe(t) && s.set(t, r), r;
}
function jn(e, t, n, l = !1) {
  const { mixins: i, extends: s } = t;
  s && jn(e, s, n, !0), i && i.forEach(
    (o) => jn(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const a = Ca[o] || n && n[o];
      e[o] = a ? a(e[o], t[o]) : t[o];
    }
  return e;
}
const Ca = {
  data: wi,
  props: xi,
  emits: xi,
  // objects
  methods: Yt,
  computed: Yt,
  // lifecycle
  beforeCreate: Ue,
  created: Ue,
  beforeMount: Ue,
  mounted: Ue,
  beforeUpdate: Ue,
  updated: Ue,
  beforeDestroy: Ue,
  beforeUnmount: Ue,
  destroyed: Ue,
  unmounted: Ue,
  activated: Ue,
  deactivated: Ue,
  errorCaptured: Ue,
  serverPrefetch: Ue,
  // assets
  components: Yt,
  directives: Yt,
  // watch
  watch: Ta,
  // provide / inject
  provide: wi,
  inject: $a
};
function wi(e, t) {
  return t ? e ? function() {
    return Pe(
      le(e) ? e.call(this, this) : e,
      le(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function $a(e, t) {
  return Yt(Al(e), Al(t));
}
function Al(e) {
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ue(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Yt(e, t) {
  return e ? Pe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function xi(e, t) {
  return e ? X(e) && X(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Pe(
    /* @__PURE__ */ Object.create(null),
    _n(e),
    _n(t ?? {})
  ) : t;
}
function Ta(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Pe(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = Ue(e[l], t[l]);
  return n;
}
function Ds() {
  return {
    app: null,
    config: {
      isNativeTag: Yi,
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
let Pa = 0;
function Va(e, t) {
  return function(l, i = null) {
    le(l) || (l = Pe({}, l)), i != null && !pe(i) && (i = null);
    const s = Ds(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let r = !1;
    const u = s.app = {
      _uid: Pa++,
      _component: l,
      _props: i,
      _container: null,
      _context: s,
      _instance: null,
      version: rr,
      get config() {
        return s.config;
      },
      set config(c) {
      },
      use(c, ...v) {
        return o.has(c) || (c && le(c.install) ? (o.add(c), c.install(u, ...v)) : le(c) && (o.add(c), c(u, ...v))), u;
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
      mount(c, v, d) {
        if (!r) {
          const k = u._ceVNode || ce(l, i);
          return k.appContext = s, d === !0 ? d = "svg" : d === !1 && (d = void 0), e(k, c, d), r = !0, u._container = c, c.__vue_app__ = u, sl(k.component);
        }
      },
      onUnmount(c) {
        a.push(c);
      },
      unmount() {
        r && (nt(
          a,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, v) {
        return s.provides[c] = v, u;
      },
      runWithContext(c) {
        const v = jt;
        jt = u;
        try {
          return c();
        } finally {
          jt = v;
        }
      }
    };
    return u;
  };
}
let jt = null;
function Ea(e, t) {
  if (De) {
    let n = De.provides;
    const l = De.parent && De.parent.provides;
    l === n && (n = De.provides = Object.create(l)), n[e] = t;
  }
}
function Vn(e, t, n = !1) {
  const l = si();
  if (l || jt) {
    let i = jt ? jt._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(l && l.proxy) : t;
  }
}
const Fs = {}, _s = () => Object.create(Fs), js = (e) => Object.getPrototypeOf(e) === Fs;
function Aa(e, t, n, l = !1) {
  const i = {}, s = _s();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ns(e, t, i, s);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = l ? i : qo(i) : e.type.props ? e.props = i : e.props = s, e.attrs = s;
}
function Ma(e, t, n, l) {
  const {
    props: i,
    attrs: s,
    vnode: { patchFlag: o }
  } = e, a = ve(i), [r] = e.propsOptions;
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
        let d = c[v];
        if (ll(e.emitsOptions, d))
          continue;
        const k = t[d];
        if (r)
          if (he(s, d))
            k !== s[d] && (s[d] = k, u = !0);
          else {
            const C = ct(d);
            i[C] = Ml(
              r,
              a,
              C,
              k,
              e,
              !1
            );
          }
        else
          k !== s[d] && (s[d] = k, u = !0);
      }
    }
  } else {
    Ns(e, t, i, s) && (u = !0);
    let c;
    for (const v in a)
      (!t || // for camelCase
      !he(t, v) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = ht(v)) === v || !he(t, c))) && (r ? n && // for camelCase
      (n[v] !== void 0 || // for kebab-case
      n[c] !== void 0) && (i[v] = Ml(
        r,
        a,
        v,
        void 0,
        e,
        !0
      )) : delete i[v]);
    if (s !== a)
      for (const v in s)
        (!t || !he(t, v)) && (delete s[v], u = !0);
  }
  u && ot(e.attrs, "set", "");
}
function Ns(e, t, n, l) {
  const [i, s] = e.propsOptions;
  let o = !1, a;
  if (t)
    for (let r in t) {
      if (Zt(r))
        continue;
      const u = t[r];
      let c;
      i && he(i, c = ct(r)) ? !s || !s.includes(c) ? n[c] = u : (a || (a = {}))[c] = u : ll(e.emitsOptions, r) || (!(r in l) || u !== l[r]) && (l[r] = u, o = !0);
    }
  if (s) {
    const r = ve(n), u = a || fe;
    for (let c = 0; c < s.length; c++) {
      const v = s[c];
      n[v] = Ml(
        i,
        r,
        v,
        u[v],
        e,
        !he(u, v)
      );
    }
  }
  return o;
}
function Ml(e, t, n, l, i, s) {
  const o = e[n];
  if (o != null) {
    const a = he(o, "default");
    if (a && l === void 0) {
      const r = o.default;
      if (o.type !== Function && !o.skipFactory && le(r)) {
        const { propsDefaults: u } = i;
        if (n in u)
          l = u[n];
        else {
          const c = bn(i);
          l = u[n] = r.call(
            null,
            t
          ), c();
        }
      } else
        l = r;
      i.ce && i.ce._setProp(n, l);
    }
    o[
      0
      /* shouldCast */
    ] && (s && !a ? l = !1 : o[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === ht(n)) && (l = !0));
  }
  return l;
}
const Oa = /* @__PURE__ */ new WeakMap();
function Ls(e, t, n = !1) {
  const l = n ? Oa : t.propsCache, i = l.get(e);
  if (i)
    return i;
  const s = e.props, o = {}, a = [];
  let r = !1;
  if (!le(e)) {
    const c = (v) => {
      r = !0;
      const [d, k] = Ls(v, t, !0);
      Pe(o, d), k && a.push(...k);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!s && !r)
    return pe(e) && l.set(e, It), It;
  if (X(s))
    for (let c = 0; c < s.length; c++) {
      const v = ct(s[c]);
      Si(v) && (o[v] = fe);
    }
  else if (s)
    for (const c in s) {
      const v = ct(c);
      if (Si(v)) {
        const d = s[c], k = o[v] = X(d) || le(d) ? { type: d } : Pe({}, d), C = k.type;
        let R = !1, j = !0;
        if (X(C))
          for (let D = 0; D < C.length; ++D) {
            const z = C[D], H = le(z) && z.name;
            if (H === "Boolean") {
              R = !0;
              break;
            } else H === "String" && (j = !1);
          }
        else
          R = le(C) && C.name === "Boolean";
        k[
          0
          /* shouldCast */
        ] = R, k[
          1
          /* shouldCastTrue */
        ] = j, (R || he(k, "default")) && a.push(v);
      }
    }
  const u = [o, a];
  return pe(e) && l.set(e, u), u;
}
function Si(e) {
  return e[0] !== "$" && !Zt(e);
}
const ei = (e) => e === "_" || e === "_ctx" || e === "$stable", ti = (e) => X(e) ? e.map(Qe) : [Qe(e)], Ua = (e, t, n) => {
  if (t._n)
    return t;
  const l = Pt((...i) => ti(t(...i)), n);
  return l._c = !1, l;
}, Bs = (e, t, n) => {
  const l = e._ctx;
  for (const i in e) {
    if (ei(i)) continue;
    const s = e[i];
    if (le(s))
      t[i] = Ua(i, s, l);
    else if (s != null) {
      const o = ti(s);
      t[i] = () => o;
    }
  }
}, Hs = (e, t) => {
  const n = ti(t);
  e.slots.default = () => n;
}, Ks = (e, t, n) => {
  for (const l in t)
    (n || !ei(l)) && (e[l] = t[l]);
}, Ia = (e, t, n) => {
  const l = e.slots = _s();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Ks(l, t, n), n && ns(l, "_", i, !0)) : Bs(t, l);
  } else t && Hs(e, t);
}, Ra = (e, t, n) => {
  const { vnode: l, slots: i } = e;
  let s = !0, o = fe;
  if (l.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? s = !1 : Ks(i, t, n) : (s = !t.$stable, Bs(t, i)), o = t;
  } else t && (Hs(e, t), o = { default: 1 });
  if (s)
    for (const a in i)
      !ei(a) && o[a] == null && delete i[a];
}, Ie = Xa;
function Da(e) {
  return Fa(e);
}
function Fa(e, t) {
  const n = Xn();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: i,
    patchProp: s,
    createElement: o,
    createText: a,
    createComment: r,
    setText: u,
    setElementText: c,
    parentNode: v,
    nextSibling: d,
    setScopeId: k = tt,
    insertStaticContent: C
  } = e, R = (f, p, S, O = null, P = null, E = null, B = void 0, L = null, N = !!p.dynamicChildren) => {
    if (f === p)
      return;
    f && !Gt(f, p) && (O = yn(f), Oe(f, P, E, !0), f = null), p.patchFlag === -2 && (N = !1, p.dynamicChildren = null);
    const { type: U, ref: Z, shapeFlag: K } = p;
    switch (U) {
      case il:
        j(f, p, S, O);
        break;
      case vt:
        D(f, p, S, O);
        break;
      case pl:
        f == null && z(p, S, O, B);
        break;
      case W:
        $(
          f,
          p,
          S,
          O,
          P,
          E,
          B,
          L,
          N
        );
        break;
      default:
        K & 1 ? Y(
          f,
          p,
          S,
          O,
          P,
          E,
          B,
          L,
          N
        ) : K & 6 ? V(
          f,
          p,
          S,
          O,
          P,
          E,
          B,
          L,
          N
        ) : (K & 64 || K & 128) && U.process(
          f,
          p,
          S,
          O,
          P,
          E,
          B,
          L,
          N,
          Wt
        );
    }
    Z != null && P ? nn(Z, f && f.ref, E, p || f, !p) : Z == null && f && f.ref != null && nn(f.ref, null, E, f, !0);
  }, j = (f, p, S, O) => {
    if (f == null)
      l(
        p.el = a(p.children),
        S,
        O
      );
    else {
      const P = p.el = f.el;
      p.children !== f.children && u(P, p.children);
    }
  }, D = (f, p, S, O) => {
    f == null ? l(
      p.el = r(p.children || ""),
      S,
      O
    ) : p.el = f.el;
  }, z = (f, p, S, O) => {
    [f.el, f.anchor] = C(
      f.children,
      p,
      S,
      O,
      f.el,
      f.anchor
    );
  }, H = ({ el: f, anchor: p }, S, O) => {
    let P;
    for (; f && f !== p; )
      P = d(f), l(f, S, O), f = P;
    l(p, S, O);
  }, F = ({ el: f, anchor: p }) => {
    let S;
    for (; f && f !== p; )
      S = d(f), i(f), f = S;
    i(p);
  }, Y = (f, p, S, O, P, E, B, L, N) => {
    p.type === "svg" ? B = "svg" : p.type === "math" && (B = "mathml"), f == null ? ne(
      p,
      S,
      O,
      P,
      E,
      B,
      L,
      N
    ) : de(
      f,
      p,
      P,
      E,
      B,
      L,
      N
    );
  }, ne = (f, p, S, O, P, E, B, L) => {
    let N, U;
    const { props: Z, shapeFlag: K, transition: G, dirs: ee } = f;
    if (N = f.el = o(
      f.type,
      E,
      Z && Z.is,
      Z
    ), K & 8 ? c(N, f.children) : K & 16 && se(
      f.children,
      N,
      null,
      O,
      P,
      ml(f, E),
      B,
      L
    ), ee && St(f, null, O, "created"), Q(N, f, f.scopeId, B, O), Z) {
      for (const be in Z)
        be !== "value" && !Zt(be) && s(N, be, null, Z[be], E, O);
      "value" in Z && s(N, "value", null, Z.value, E), (U = Z.onVnodeBeforeMount) && Ye(U, O, f);
    }
    ee && St(f, null, O, "beforeMount");
    const re = _a(P, G);
    re && G.beforeEnter(N), l(N, p, S), ((U = Z && Z.onVnodeMounted) || re || ee) && Ie(() => {
      U && Ye(U, O, f), re && G.enter(N), ee && St(f, null, O, "mounted");
    }, P);
  }, Q = (f, p, S, O, P) => {
    if (S && k(f, S), O)
      for (let E = 0; E < O.length; E++)
        k(f, O[E]);
    if (P) {
      let E = P.subTree;
      if (p === E || Gs(E.type) && (E.ssContent === p || E.ssFallback === p)) {
        const B = P.vnode;
        Q(
          f,
          B,
          B.scopeId,
          B.slotScopeIds,
          P.parent
        );
      }
    }
  }, se = (f, p, S, O, P, E, B, L, N = 0) => {
    for (let U = N; U < f.length; U++) {
      const Z = f[U] = L ? bt(f[U]) : Qe(f[U]);
      R(
        null,
        Z,
        p,
        S,
        O,
        P,
        E,
        B,
        L
      );
    }
  }, de = (f, p, S, O, P, E, B) => {
    const L = p.el = f.el;
    let { patchFlag: N, dynamicChildren: U, dirs: Z } = p;
    N |= f.patchFlag & 16;
    const K = f.props || fe, G = p.props || fe;
    let ee;
    if (S && Ct(S, !1), (ee = G.onVnodeBeforeUpdate) && Ye(ee, S, p, f), Z && St(p, f, S, "beforeUpdate"), S && Ct(S, !0), (K.innerHTML && G.innerHTML == null || K.textContent && G.textContent == null) && c(L, ""), U ? ge(
      f.dynamicChildren,
      U,
      L,
      S,
      O,
      ml(p, P),
      E
    ) : B || m(
      f,
      p,
      L,
      null,
      S,
      O,
      ml(p, P),
      E,
      !1
    ), N > 0) {
      if (N & 16)
        xe(L, K, G, S, P);
      else if (N & 2 && K.class !== G.class && s(L, "class", null, G.class, P), N & 4 && s(L, "style", K.style, G.style, P), N & 8) {
        const re = p.dynamicProps;
        for (let be = 0; be < re.length; be++) {
          const me = re[be], Fe = K[me], _e = G[me];
          (_e !== Fe || me === "value") && s(L, me, Fe, _e, P, S);
        }
      }
      N & 1 && f.children !== p.children && c(L, p.children);
    } else !B && U == null && xe(L, K, G, S, P);
    ((ee = G.onVnodeUpdated) || Z) && Ie(() => {
      ee && Ye(ee, S, p, f), Z && St(p, f, S, "updated");
    }, O);
  }, ge = (f, p, S, O, P, E, B) => {
    for (let L = 0; L < p.length; L++) {
      const N = f[L], U = p[L], Z = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        N.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (N.type === W || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Gt(N, U) || // - In the case of a component, it could contain anything.
        N.shapeFlag & 198) ? v(N.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      R(
        N,
        U,
        Z,
        null,
        O,
        P,
        E,
        B,
        !0
      );
    }
  }, xe = (f, p, S, O, P) => {
    if (p !== S) {
      if (p !== fe)
        for (const E in p)
          !Zt(E) && !(E in S) && s(
            f,
            E,
            p[E],
            null,
            P,
            O
          );
      for (const E in S) {
        if (Zt(E)) continue;
        const B = S[E], L = p[E];
        B !== L && E !== "value" && s(f, E, L, B, P, O);
      }
      "value" in S && s(f, "value", p.value, S.value, P);
    }
  }, $ = (f, p, S, O, P, E, B, L, N) => {
    const U = p.el = f ? f.el : a(""), Z = p.anchor = f ? f.anchor : a("");
    let { patchFlag: K, dynamicChildren: G, slotScopeIds: ee } = p;
    ee && (L = L ? L.concat(ee) : ee), f == null ? (l(U, S, O), l(Z, S, O), se(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      S,
      Z,
      P,
      E,
      B,
      L,
      N
    )) : K > 0 && K & 64 && G && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren ? (ge(
      f.dynamicChildren,
      G,
      S,
      P,
      E,
      B,
      L
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (p.key != null || P && p === P.subTree) && ni(
      f,
      p,
      !0
      /* shallow */
    )) : m(
      f,
      p,
      S,
      Z,
      P,
      E,
      B,
      L,
      N
    );
  }, V = (f, p, S, O, P, E, B, L, N) => {
    p.slotScopeIds = L, f == null ? p.shapeFlag & 512 ? P.ctx.activate(
      p,
      S,
      O,
      B,
      N
    ) : I(
      p,
      S,
      O,
      P,
      E,
      B,
      N
    ) : _(f, p, N);
  }, I = (f, p, S, O, P, E, B) => {
    const L = f.component = nr(
      f,
      O,
      P
    );
    if (As(f) && (L.ctx.renderer = Wt), lr(L, !1, B), L.asyncDep) {
      if (P && P.registerDep(L, A, B), !f.el) {
        const N = L.subTree = ce(vt);
        D(null, N, p, S), f.placeholder = N.el;
      }
    } else
      A(
        L,
        f,
        p,
        S,
        P,
        E,
        B
      );
  }, _ = (f, p, S) => {
    const O = p.component = f.component;
    if (Ja(f, p, S))
      if (O.asyncDep && !O.asyncResolved) {
        b(O, p, S);
        return;
      } else
        O.next = p, O.update();
    else
      p.el = f.el, O.vnode = p;
  }, A = (f, p, S, O, P, E, B) => {
    const L = () => {
      if (f.isMounted) {
        let { next: K, bu: G, u: ee, parent: re, vnode: be } = f;
        {
          const Ge = qs(f);
          if (Ge) {
            K && (K.el = be.el, b(f, K, B)), Ge.asyncDep.then(() => {
              f.isUnmounted || L();
            });
            return;
          }
        }
        let me = K, Fe;
        Ct(f, !1), K ? (K.el = be.el, b(f, K, B)) : K = be, G && Tn(G), (Fe = K.props && K.props.onVnodeBeforeUpdate) && Ye(Fe, re, K, be), Ct(f, !0);
        const _e = $i(f), Je = f.subTree;
        f.subTree = _e, R(
          Je,
          _e,
          // parent may have changed if it's in a teleport
          v(Je.el),
          // anchor may have changed if it's in a fragment
          yn(Je),
          f,
          P,
          E
        ), K.el = _e.el, me === null && Ga(f, _e.el), ee && Ie(ee, P), (Fe = K.props && K.props.onVnodeUpdated) && Ie(
          () => Ye(Fe, re, K, be),
          P
        );
      } else {
        let K;
        const { el: G, props: ee } = p, { bm: re, m: be, parent: me, root: Fe, type: _e } = f, Je = _t(p);
        Ct(f, !1), re && Tn(re), !Je && (K = ee && ee.onVnodeBeforeMount) && Ye(K, me, p), Ct(f, !0);
        {
          Fe.ce && // @ts-expect-error _def is private
          Fe.ce._def.shadowRoot !== !1 && Fe.ce._injectChildStyle(_e);
          const Ge = f.subTree = $i(f);
          R(
            null,
            Ge,
            S,
            O,
            f,
            P,
            E
          ), p.el = Ge.el;
        }
        if (be && Ie(be, P), !Je && (K = ee && ee.onVnodeMounted)) {
          const Ge = p;
          Ie(
            () => Ye(K, me, Ge),
            P
          );
        }
        (p.shapeFlag & 256 || me && _t(me.vnode) && me.vnode.shapeFlag & 256) && f.a && Ie(f.a, P), f.isMounted = !0, p = S = O = null;
      }
    };
    f.scope.on();
    const N = f.effect = new os(L);
    f.scope.off();
    const U = f.update = N.run.bind(N), Z = f.job = N.runIfDirty.bind(N);
    Z.i = f, Z.id = f.uid, N.scheduler = () => Yl(Z), Ct(f, !0), U();
  }, b = (f, p, S) => {
    p.component = f;
    const O = f.vnode.props;
    f.vnode = p, f.next = null, Ma(f, p.props, O, S), Ra(f, p.children, S), dt(), mi(f), ft();
  }, m = (f, p, S, O, P, E, B, L, N = !1) => {
    const U = f && f.children, Z = f ? f.shapeFlag : 0, K = p.children, { patchFlag: G, shapeFlag: ee } = p;
    if (G > 0) {
      if (G & 128) {
        T(
          U,
          K,
          S,
          O,
          P,
          E,
          B,
          L,
          N
        );
        return;
      } else if (G & 256) {
        y(
          U,
          K,
          S,
          O,
          P,
          E,
          B,
          L,
          N
        );
        return;
      }
    }
    ee & 8 ? (Z & 16 && qt(U, P, E), K !== U && c(S, K)) : Z & 16 ? ee & 16 ? T(
      U,
      K,
      S,
      O,
      P,
      E,
      B,
      L,
      N
    ) : qt(U, P, E, !0) : (Z & 8 && c(S, ""), ee & 16 && se(
      K,
      S,
      O,
      P,
      E,
      B,
      L,
      N
    ));
  }, y = (f, p, S, O, P, E, B, L, N) => {
    f = f || It, p = p || It;
    const U = f.length, Z = p.length, K = Math.min(U, Z);
    let G;
    for (G = 0; G < K; G++) {
      const ee = p[G] = N ? bt(p[G]) : Qe(p[G]);
      R(
        f[G],
        ee,
        S,
        null,
        P,
        E,
        B,
        L,
        N
      );
    }
    U > Z ? qt(
      f,
      P,
      E,
      !0,
      !1,
      K
    ) : se(
      p,
      S,
      O,
      P,
      E,
      B,
      L,
      N,
      K
    );
  }, T = (f, p, S, O, P, E, B, L, N) => {
    let U = 0;
    const Z = p.length;
    let K = f.length - 1, G = Z - 1;
    for (; U <= K && U <= G; ) {
      const ee = f[U], re = p[U] = N ? bt(p[U]) : Qe(p[U]);
      if (Gt(ee, re))
        R(
          ee,
          re,
          S,
          null,
          P,
          E,
          B,
          L,
          N
        );
      else
        break;
      U++;
    }
    for (; U <= K && U <= G; ) {
      const ee = f[K], re = p[G] = N ? bt(p[G]) : Qe(p[G]);
      if (Gt(ee, re))
        R(
          ee,
          re,
          S,
          null,
          P,
          E,
          B,
          L,
          N
        );
      else
        break;
      K--, G--;
    }
    if (U > K) {
      if (U <= G) {
        const ee = G + 1, re = ee < Z ? p[ee].el : O;
        for (; U <= G; )
          R(
            null,
            p[U] = N ? bt(p[U]) : Qe(p[U]),
            S,
            re,
            P,
            E,
            B,
            L,
            N
          ), U++;
      }
    } else if (U > G)
      for (; U <= K; )
        Oe(f[U], P, E, !0), U++;
    else {
      const ee = U, re = U, be = /* @__PURE__ */ new Map();
      for (U = re; U <= G; U++) {
        const Le = p[U] = N ? bt(p[U]) : Qe(p[U]);
        Le.key != null && be.set(Le.key, U);
      }
      let me, Fe = 0;
      const _e = G - re + 1;
      let Je = !1, Ge = 0;
      const zt = new Array(_e);
      for (U = 0; U < _e; U++) zt[U] = 0;
      for (U = ee; U <= K; U++) {
        const Le = f[U];
        if (Fe >= _e) {
          Oe(Le, P, E, !0);
          continue;
        }
        let Xe;
        if (Le.key != null)
          Xe = be.get(Le.key);
        else
          for (me = re; me <= G; me++)
            if (zt[me - re] === 0 && Gt(Le, p[me])) {
              Xe = me;
              break;
            }
        Xe === void 0 ? Oe(Le, P, E, !0) : (zt[Xe - re] = U + 1, Xe >= Ge ? Ge = Xe : Je = !0, R(
          Le,
          p[Xe],
          S,
          null,
          P,
          E,
          B,
          L,
          N
        ), Fe++);
      }
      const ri = Je ? ja(zt) : It;
      for (me = ri.length - 1, U = _e - 1; U >= 0; U--) {
        const Le = re + U, Xe = p[Le], ui = p[Le + 1], ci = Le + 1 < Z ? (
          // #13559, fallback to el placeholder for unresolved async component
          ui.el || ui.placeholder
        ) : O;
        zt[U] === 0 ? R(
          null,
          Xe,
          S,
          ci,
          P,
          E,
          B,
          L,
          N
        ) : Je && (me < 0 || U !== ri[me] ? ae(Xe, S, ci, 2) : me--);
      }
    }
  }, ae = (f, p, S, O, P = null) => {
    const { el: E, type: B, transition: L, children: N, shapeFlag: U } = f;
    if (U & 6) {
      ae(f.component.subTree, p, S, O);
      return;
    }
    if (U & 128) {
      f.suspense.move(p, S, O);
      return;
    }
    if (U & 64) {
      B.move(f, p, S, Wt);
      return;
    }
    if (B === W) {
      l(E, p, S);
      for (let K = 0; K < N.length; K++)
        ae(N[K], p, S, O);
      l(f.anchor, p, S);
      return;
    }
    if (B === pl) {
      H(f, p, S);
      return;
    }
    if (O !== 2 && U & 1 && L)
      if (O === 0)
        L.beforeEnter(E), l(E, p, S), Ie(() => L.enter(E), P);
      else {
        const { leave: K, delayLeave: G, afterLeave: ee } = L, re = () => {
          f.ctx.isUnmounted ? i(E) : l(E, p, S);
        }, be = () => {
          E._isLeaving && E[ra](
            !0
            /* cancelled */
          ), K(E, () => {
            re(), ee && ee();
          });
        };
        G ? G(E, re, be) : be();
      }
    else
      l(E, p, S);
  }, Oe = (f, p, S, O = !1, P = !1) => {
    const {
      type: E,
      props: B,
      ref: L,
      children: N,
      dynamicChildren: U,
      shapeFlag: Z,
      patchFlag: K,
      dirs: G,
      cacheIndex: ee
    } = f;
    if (K === -2 && (P = !1), L != null && (dt(), nn(L, null, S, f, !0), ft()), ee != null && (p.renderCache[ee] = void 0), Z & 256) {
      p.ctx.deactivate(f);
      return;
    }
    const re = Z & 1 && G, be = !_t(f);
    let me;
    if (be && (me = B && B.onVnodeBeforeUnmount) && Ye(me, p, f), Z & 6)
      vo(f.component, S, O);
    else {
      if (Z & 128) {
        f.suspense.unmount(S, O);
        return;
      }
      re && St(f, null, p, "beforeUnmount"), Z & 64 ? f.type.remove(
        f,
        p,
        S,
        Wt,
        O
      ) : U && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !U.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (E !== W || K > 0 && K & 64) ? qt(
        U,
        p,
        S,
        !1,
        !0
      ) : (E === W && K & 384 || !P && Z & 16) && qt(N, p, S), O && oi(f);
    }
    (be && (me = B && B.onVnodeUnmounted) || re) && Ie(() => {
      me && Ye(me, p, f), re && St(f, null, p, "unmounted");
    }, S);
  }, oi = (f) => {
    const { type: p, el: S, anchor: O, transition: P } = f;
    if (p === W) {
      fo(S, O);
      return;
    }
    if (p === pl) {
      F(f);
      return;
    }
    const E = () => {
      i(S), P && !P.persisted && P.afterLeave && P.afterLeave();
    };
    if (f.shapeFlag & 1 && P && !P.persisted) {
      const { leave: B, delayLeave: L } = P, N = () => B(S, E);
      L ? L(f.el, E, N) : N();
    } else
      E();
  }, fo = (f, p) => {
    let S;
    for (; f !== p; )
      S = d(f), i(f), f = S;
    i(p);
  }, vo = (f, p, S) => {
    const { bum: O, scope: P, job: E, subTree: B, um: L, m: N, a: U } = f;
    Ci(N), Ci(U), O && Tn(O), P.stop(), E && (E.flags |= 8, Oe(B, f, p, S)), L && Ie(L, p), Ie(() => {
      f.isUnmounted = !0;
    }, p);
  }, qt = (f, p, S, O = !1, P = !1, E = 0) => {
    for (let B = E; B < f.length; B++)
      Oe(f[B], p, S, O, P);
  }, yn = (f) => {
    if (f.shapeFlag & 6)
      return yn(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const p = d(f.anchor || f.el), S = p && p[Ts];
    return S ? d(S) : p;
  };
  let rl = !1;
  const ai = (f, p, S) => {
    f == null ? p._vnode && Oe(p._vnode, null, null, !0) : R(
      p._vnode || null,
      f,
      p,
      null,
      null,
      null,
      S
    ), p._vnode = f, rl || (rl = !0, mi(), Ss(), rl = !1);
  }, Wt = {
    p: R,
    um: Oe,
    m: ae,
    r: oi,
    mt: I,
    mc: se,
    pc: m,
    pbc: ge,
    n: yn,
    o: e
  };
  return {
    render: ai,
    hydrate: void 0,
    createApp: Va(ai)
  };
}
function ml({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ct({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function _a(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ni(e, t, n = !1) {
  const l = e.children, i = t.children;
  if (X(l) && X(i))
    for (let s = 0; s < l.length; s++) {
      const o = l[s];
      let a = i[s];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[s] = bt(i[s]), a.el = o.el), !n && a.patchFlag !== -2 && ni(o, a)), a.type === il && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = o.el), a.type === vt && !a.el && (a.el = o.el);
    }
}
function ja(e) {
  const t = e.slice(), n = [0];
  let l, i, s, o, a;
  const r = e.length;
  for (l = 0; l < r; l++) {
    const u = e[l];
    if (u !== 0) {
      if (i = n[n.length - 1], e[i] < u) {
        t[l] = i, n.push(l);
        continue;
      }
      for (s = 0, o = n.length - 1; s < o; )
        a = s + o >> 1, e[n[a]] < u ? s = a + 1 : o = a;
      u < e[n[s]] && (s > 0 && (t[l] = n[s - 1]), n[s] = l);
    }
  }
  for (s = n.length, o = n[s - 1]; s-- > 0; )
    n[s] = o, o = t[o];
  return n;
}
function qs(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : qs(t);
}
function Ci(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Na = Symbol.for("v-scx"), La = () => Vn(Na);
function Ba(e, t) {
  return li(
    e,
    null,
    { flush: "sync" }
  );
}
function ut(e, t, n) {
  return li(e, t, n);
}
function li(e, t, n = fe) {
  const { immediate: l, deep: i, flush: s, once: o } = n, a = Pe({}, n), r = t && l || !t && s !== "post";
  let u;
  if (fn) {
    if (s === "sync") {
      const k = La();
      u = k.__watcherHandles || (k.__watcherHandles = []);
    } else if (!r) {
      const k = () => {
      };
      return k.stop = tt, k.resume = tt, k.pause = tt, k;
    }
  }
  const c = De;
  a.call = (k, C, R) => nt(k, c, C, R);
  let v = !1;
  s === "post" ? a.scheduler = (k) => {
    Ie(k, c && c.suspense);
  } : s !== "sync" && (v = !0, a.scheduler = (k, C) => {
    C ? k() : Yl(k);
  }), a.augmentJob = (k) => {
    t && (k.flags |= 4), v && (k.flags |= 2, c && (k.id = c.uid, k.i = c));
  };
  const d = ta(e, t, a);
  return fn && (u ? u.push(d) : r && d()), d;
}
function Ha(e, t, n) {
  const l = this.proxy, i = Ce(e) ? e.includes(".") ? Ws(l, e) : () => l[e] : e.bind(l, l);
  let s;
  le(t) ? s = t : (s = t.handler, n = t);
  const o = bn(this), a = li(i, s.bind(l), n);
  return o(), a;
}
function Ws(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let i = 0; i < n.length && l; i++)
      l = l[n[i]];
    return l;
  };
}
function gn(e, t, n = fe) {
  const l = si(), i = ct(t), s = ht(t), o = zs(e, i), a = Yo((r, u) => {
    let c, v = fe, d;
    return Ba(() => {
      const k = e[i];
      Ne(c, k) && (c = k, u());
    }), {
      get() {
        return r(), n.get ? n.get(c) : c;
      },
      set(k) {
        const C = n.set ? n.set(k) : k;
        if (!Ne(C, c) && !(v !== fe && Ne(k, v)))
          return;
        const R = l.vnode.props;
        R && // check if parent has passed v-model
        (t in R || i in R || s in R) && (`onUpdate:${t}` in R || `onUpdate:${i}` in R || `onUpdate:${s}` in R) || (c = k, u()), l.emit(`update:${t}`, C), Ne(k, C) && Ne(k, v) && !Ne(C, d) && u(), v = k, d = C;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let r = 0;
    return {
      next() {
        return r < 2 ? { value: r++ ? o || fe : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const zs = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ct(t)}Modifiers`] || e[`${ht(t)}Modifiers`];
function Ka(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || fe;
  let i = n;
  const s = t.startsWith("update:"), o = s && zs(l, t.slice(7));
  o && (o.trim && (i = n.map((c) => Ce(c) ? c.trim() : c)), o.number && (i = n.map(On)));
  let a, r = l[a = ul(t)] || // also try camelCase event handler (#2249)
  l[a = ul(ct(t))];
  !r && s && (r = l[a = ul(ht(t))]), r && nt(
    r,
    e,
    6,
    i
  );
  const u = l[a + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, nt(
      u,
      e,
      6,
      i
    );
  }
}
const qa = /* @__PURE__ */ new WeakMap();
function Js(e, t, n = !1) {
  const l = n ? qa : t.emitsCache, i = l.get(e);
  if (i !== void 0)
    return i;
  const s = e.emits;
  let o = {}, a = !1;
  if (!le(e)) {
    const r = (u) => {
      const c = Js(u, t, !0);
      c && (a = !0, Pe(o, c));
    };
    !n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  return !s && !a ? (pe(e) && l.set(e, null), null) : (X(s) ? s.forEach((r) => o[r] = null) : Pe(o, s), pe(e) && l.set(e, o), o);
}
function ll(e, t) {
  return !e || !Jn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), he(e, t[0].toLowerCase() + t.slice(1)) || he(e, ht(t)) || he(e, t));
}
function $i(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: i,
    propsOptions: [s],
    slots: o,
    attrs: a,
    emit: r,
    render: u,
    renderCache: c,
    props: v,
    data: d,
    setupState: k,
    ctx: C,
    inheritAttrs: R
  } = e, j = Dn(e);
  let D, z;
  try {
    if (n.shapeFlag & 4) {
      const F = i || l, Y = F;
      D = Qe(
        u.call(
          Y,
          F,
          c,
          v,
          k,
          d,
          C
        )
      ), z = a;
    } else {
      const F = t;
      D = Qe(
        F.length > 1 ? F(
          v,
          { attrs: a, slots: o, emit: r }
        ) : F(
          v,
          null
        )
      ), z = t.props ? a : Wa(a);
    }
  } catch (F) {
    sn.length = 0, Qn(F, e, 1), D = ce(vt);
  }
  let H = D;
  if (z && R !== !1) {
    const F = Object.keys(z), { shapeFlag: Y } = H;
    F.length && Y & 7 && (s && F.some(jl) && (z = za(
      z,
      s
    )), H = Bt(H, z, !1, !0));
  }
  return n.dirs && (H = Bt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Zl(H, n.transition), D = H, Dn(j), D;
}
const Wa = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Jn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, za = (e, t) => {
  const n = {};
  for (const l in e)
    (!jl(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Ja(e, t, n) {
  const { props: l, children: i, component: s } = e, { props: o, children: a, patchFlag: r } = t, u = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && r >= 0) {
    if (r & 1024)
      return !0;
    if (r & 16)
      return l ? Ti(l, o, u) : !!o;
    if (r & 8) {
      const c = t.dynamicProps;
      for (let v = 0; v < c.length; v++) {
        const d = c[v];
        if (o[d] !== l[d] && !ll(u, d))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : l === o ? !1 : l ? o ? Ti(l, o, u) : !0 : !!o;
  return !1;
}
function Ti(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < l.length; i++) {
    const s = l[i];
    if (t[s] !== e[s] && !ll(n, s))
      return !0;
  }
  return !1;
}
function Ga({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Gs = (e) => e.__isSuspense;
function Xa(e, t) {
  t && t.pendingBranch ? X(e) ? t.effects.push(...e) : t.effects.push(e) : ia(e);
}
const W = Symbol.for("v-fgt"), il = Symbol.for("v-txt"), vt = Symbol.for("v-cmt"), pl = Symbol.for("v-stc"), sn = [];
let Be = null;
function w(e = !1) {
  sn.push(Be = e ? null : []);
}
function Ya() {
  sn.pop(), Be = sn[sn.length - 1] || null;
}
let cn = 1;
function Nn(e, t = !1) {
  cn += e, e < 0 && Be && t && (Be.hasOnce = !0);
}
function Xs(e) {
  return e.dynamicChildren = cn > 0 ? Be || It : null, Ya(), cn > 0 && Be && Be.push(e), e;
}
function x(e, t, n, l, i, s) {
  return Xs(
    h(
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
function wt(e, t, n, l, i) {
  return Xs(
    ce(
      e,
      t,
      n,
      l,
      i,
      !0
    )
  );
}
function dn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Gt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ys = ({ key: e }) => e ?? null, En = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || Me(e) || le(e) ? { i: Ae, r: e, k: t, f: !!n } : e : null);
function h(e, t = null, n = null, l = 0, i = null, s = e === W ? 0 : 1, o = !1, a = !1) {
  const r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ys(t),
    ref: t && En(t),
    scopeId: $s,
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
    ctx: Ae
  };
  return a ? (ii(r, n), s & 128 && e.normalize(r)) : n && (r.shapeFlag |= Ce(n) ? 8 : 16), cn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Be && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && Be.push(r), r;
}
const ce = Za;
function Za(e, t = null, n = null, l = 0, i = null, s = !1) {
  if ((!e || e === ka) && (e = vt), dn(e)) {
    const a = Bt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ii(a, n), cn > 0 && !s && Be && (a.shapeFlag & 6 ? Be[Be.indexOf(e)] = a : Be.push(a)), a.patchFlag = -2, a;
  }
  if (ar(e) && (e = e.__vccOpts), t) {
    t = Qa(t);
    let { class: a, style: r } = t;
    a && !Ce(a) && (t.class = hn(a)), pe(r) && (Xl(r) && !X(r) && (r = Pe({}, r)), t.style = Bl(r));
  }
  const o = Ce(e) ? 1 : Gs(e) ? 128 : sa(e) ? 64 : pe(e) ? 4 : le(e) ? 2 : 0;
  return h(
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
function Qa(e) {
  return e ? Xl(e) || js(e) ? Pe({}, e) : e : null;
}
function Bt(e, t, n = !1, l = !1) {
  const { props: i, ref: s, patchFlag: o, children: a, transition: r } = e, u = t ? Nt(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Ys(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? X(s) ? s.concat(En(t)) : [s, En(t)] : En(t)
    ) : s,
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
    patchFlag: t && e.type !== W ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Bt(e.ssContent),
    ssFallback: e.ssFallback && Bt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && l && Zl(
    c,
    r.clone(c)
  ), c;
}
function te(e = " ", t = 0) {
  return ce(il, null, e, t);
}
function J(e = "", t = !1) {
  return t ? (w(), wt(vt, null, e)) : ce(vt, null, e);
}
function Qe(e) {
  return e == null || typeof e == "boolean" ? ce(vt) : X(e) ? ce(
    W,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : dn(e) ? bt(e) : ce(il, null, String(e));
}
function bt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Bt(e);
}
function ii(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (X(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), ii(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !js(t) ? t._ctx = Ae : i === 3 && Ae && (Ae.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else le(t) ? (t = { default: t, _ctx: Ae }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [te(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Nt(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const i in l)
      if (i === "class")
        t.class !== l.class && (t.class = hn([t.class, l.class]));
      else if (i === "style")
        t.style = Bl([t.style, l.style]);
      else if (Jn(i)) {
        const s = t[i], o = l[i];
        o && s !== o && !(X(s) && s.includes(o)) && (t[i] = s ? [].concat(s, o) : o);
      } else i !== "" && (t[i] = l[i]);
  }
  return t;
}
function Ye(e, t, n, l = null) {
  nt(e, t, 7, [
    n,
    l
  ]);
}
const er = Ds();
let tr = 0;
function nr(e, t, n) {
  const l = e.type, i = (t ? t.appContext : e.appContext) || er, s = {
    uid: tr++,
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
    scope: new $o(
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
    propsOptions: Ls(l, i),
    emitsOptions: Js(l, i),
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
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = Ka.bind(null, s), e.ce && e.ce(s), s;
}
let De = null;
const si = () => De || Ae;
let Ln, Ol;
{
  const e = Xn(), t = (n, l) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(l), (s) => {
      i.length > 1 ? i.forEach((o) => o(s)) : i[0](s);
    };
  };
  Ln = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => De = n
  ), Ol = t(
    "__VUE_SSR_SETTERS__",
    (n) => fn = n
  );
}
const bn = (e) => {
  const t = De;
  return Ln(e), e.scope.on(), () => {
    e.scope.off(), Ln(t);
  };
}, Pi = () => {
  De && De.scope.off(), Ln(null);
};
function Zs(e) {
  return e.vnode.shapeFlag & 4;
}
let fn = !1;
function lr(e, t = !1, n = !1) {
  t && Ol(t);
  const { props: l, children: i } = e.vnode, s = Zs(e);
  Aa(e, l, s, t), Ia(e, i, n || t);
  const o = s ? ir(e, t) : void 0;
  return t && Ol(!1), o;
}
function ir(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, wa);
  const { setup: l } = n;
  if (l) {
    dt();
    const i = e.setupContext = l.length > 1 ? or(e) : null, s = bn(e), o = mn(
      l,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = Zi(o);
    if (ft(), s(), (a || e.sp) && !_t(e) && Es(e), a) {
      if (o.then(Pi, Pi), t)
        return o.then((r) => {
          Vi(e, r);
        }).catch((r) => {
          Qn(r, e, 0);
        });
      e.asyncDep = o;
    } else
      Vi(e, o);
  } else
    Qs(e);
}
function Vi(e, t, n) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : pe(t) && (e.setupState = ks(t)), Qs(e);
}
function Qs(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || tt);
  {
    const i = bn(e);
    dt();
    try {
      xa(e);
    } finally {
      ft(), i();
    }
  }
}
const sr = {
  get(e, t) {
    return Ve(e, "get", ""), e[t];
  }
};
function or(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, sr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function sl(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ks(Wo(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ln)
        return ln[n](e);
    },
    has(t, n) {
      return n in t || n in ln;
    }
  })) : e.proxy;
}
function ar(e) {
  return le(e) && "__vccOpts" in e;
}
const we = (e, t) => Qo(e, t, fn);
function q(e, t, n) {
  try {
    Nn(-1);
    const l = arguments.length;
    return l === 2 ? pe(t) && !X(t) ? dn(t) ? ce(e, null, [t]) : ce(e, t) : ce(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && dn(n) && (n = [n]), ce(e, t, n));
  } finally {
    Nn(1);
  }
}
const rr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ul;
const Ei = typeof window < "u" && window.trustedTypes;
if (Ei)
  try {
    Ul = /* @__PURE__ */ Ei.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const eo = Ul ? (e) => Ul.createHTML(e) : (e) => e, ur = "http://www.w3.org/2000/svg", cr = "http://www.w3.org/1998/Math/MathML", st = typeof document < "u" ? document : null, Ai = st && /* @__PURE__ */ st.createElement("template"), dr = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const i = t === "svg" ? st.createElementNS(ur, e) : t === "mathml" ? st.createElementNS(cr, e) : n ? st.createElement(e, { is: n }) : st.createElement(e);
    return e === "select" && l && l.multiple != null && i.setAttribute("multiple", l.multiple), i;
  },
  createText: (e) => st.createTextNode(e),
  createComment: (e) => st.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => st.querySelector(e),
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
      Ai.innerHTML = eo(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Ai.content;
      if (l === "svg" || l === "mathml") {
        const r = a.firstChild;
        for (; r.firstChild; )
          a.appendChild(r.firstChild);
        a.removeChild(r);
      }
      t.insertBefore(a, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, fr = Symbol("_vtc");
function vr(e, t, n) {
  const l = e[fr];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Bn = Symbol("_vod"), to = Symbol("_vsh"), hr = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Bn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Xt(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), Xt(e, !0), l.enter(e)) : l.leave(e, () => {
      Xt(e, !1);
    }) : Xt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Xt(e, t);
  }
};
function Xt(e, t) {
  e.style.display = t ? e[Bn] : "none", e[to] = !t;
}
const mr = Symbol(""), pr = /(?:^|;)\s*display\s*:/;
function gr(e, t, n) {
  const l = e.style, i = Ce(n);
  let s = !1;
  if (n && !i) {
    if (t)
      if (Ce(t))
        for (const o of t.split(";")) {
          const a = o.slice(0, o.indexOf(":")).trim();
          n[a] == null && An(l, a, "");
        }
      else
        for (const o in t)
          n[o] == null && An(l, o, "");
    for (const o in n)
      o === "display" && (s = !0), An(l, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = l[mr];
      o && (n += ";" + o), l.cssText = n, s = pr.test(n);
    }
  } else t && e.removeAttribute("style");
  Bn in e && (e[Bn] = s ? l.display : "", e[to] && (l.display = "none"));
}
const Mi = /\s*!important$/;
function An(e, t, n) {
  if (X(n))
    n.forEach((l) => An(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = br(e, t);
    Mi.test(n) ? e.setProperty(
      ht(l),
      n.replace(Mi, ""),
      "important"
    ) : e[l] = n;
  }
}
const Oi = ["Webkit", "Moz", "ms"], gl = {};
function br(e, t) {
  const n = gl[t];
  if (n)
    return n;
  let l = ct(t);
  if (l !== "filter" && l in e)
    return gl[t] = l;
  l = ts(l);
  for (let i = 0; i < Oi.length; i++) {
    const s = Oi[i] + l;
    if (s in e)
      return gl[t] = s;
  }
  return t;
}
const Ui = "http://www.w3.org/1999/xlink";
function Ii(e, t, n, l, i, s = So(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ui, t.slice(6, t.length)) : e.setAttributeNS(Ui, t, n) : n == null || s && !ls(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : ze(n) ? String(n) : n
  );
}
function Ri(e, t, n, l, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? eo(n) : n);
    return;
  }
  const s = e.tagName;
  if (t === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    const a = s === "OPTION" ? e.getAttribute("value") || "" : e.value, r = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== r || !("_value" in e)) && (e.value = r), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = ls(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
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
function yr(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Di = Symbol("_vei");
function kr(e, t, n, l, i = null) {
  const s = e[Di] || (e[Di] = {}), o = s[t];
  if (l && o)
    o.value = l;
  else {
    const [a, r] = wr(t);
    if (l) {
      const u = s[t] = Cr(
        l,
        i
      );
      rt(e, a, u, r);
    } else o && (yr(e, a, o, r), s[t] = void 0);
  }
}
const Fi = /(?:Once|Passive|Capture)$/;
function wr(e) {
  let t;
  if (Fi.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Fi); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ht(e.slice(2)), t];
}
let bl = 0;
const xr = /* @__PURE__ */ Promise.resolve(), Sr = () => bl || (xr.then(() => bl = 0), bl = Date.now());
function Cr(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    nt(
      $r(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Sr(), n;
}
function $r(e, t) {
  if (X(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (i) => !i._stopped && l && l(i)
    );
  } else
    return t;
}
const _i = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Tr = (e, t, n, l, i, s) => {
  const o = i === "svg";
  t === "class" ? vr(e, l, o) : t === "style" ? gr(e, n, l) : Jn(t) ? jl(t) || kr(e, t, n, l, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Pr(e, t, l, o)) ? (Ri(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ii(e, t, l, o, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ce(l)) ? Ri(e, ct(t), l, s, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Ii(e, t, l, o));
};
function Pr(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && _i(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return _i(t) && Ce(n) ? !1 : t in e;
}
const xt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return X(t) ? (n) => Tn(t, n) : t;
};
function Vr(e) {
  e.target.composing = !0;
}
function ji(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ke = Symbol("_assign"), Se = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, i) {
    e[Ke] = xt(i);
    const s = l || i.props && i.props.type === "number";
    rt(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), s && (a = On(a)), e[Ke](a);
    }), n && rt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (rt(e, "compositionstart", Vr), rt(e, "compositionend", ji), rt(e, "change", ji));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: i, number: s } }, o) {
    if (e[Ke] = xt(o), e.composing) return;
    const a = (s || e.type === "number") && !/^0\d/.test(e.value) ? On(e.value) : e.value, r = t ?? "";
    a !== r && (document.activeElement === e && e.type !== "range" && (l && t === n || i && e.value.trim() === r) || (e.value = r));
  }
}, Hn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ke] = xt(n), rt(e, "change", () => {
      const l = e._modelValue, i = Ht(e), s = e.checked, o = e[Ke];
      if (X(l)) {
        const a = Hl(l, i), r = a !== -1;
        if (s && !r)
          o(l.concat(i));
        else if (!s && r) {
          const u = [...l];
          u.splice(a, 1), o(u);
        }
      } else if (Kt(l)) {
        const a = new Set(l);
        s ? a.add(i) : a.delete(i), o(a);
      } else
        o(lo(e, s));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ni,
  beforeUpdate(e, t, n) {
    e[Ke] = xt(n), Ni(e, t, n);
  }
};
function Ni(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let i;
  if (X(t))
    i = Hl(t, l.props.value) > -1;
  else if (Kt(t))
    i = t.has(l.props.value);
  else {
    if (t === n) return;
    i = Et(t, lo(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const no = {
  created(e, { value: t }, n) {
    e.checked = Et(t, n.props.value), e[Ke] = xt(n), rt(e, "change", () => {
      e[Ke](Ht(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Ke] = xt(l), t !== n && (e.checked = Et(t, l.props.value));
  }
}, Ee = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const i = Kt(t);
    rt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? On(Ht(o)) : Ht(o)
      );
      e[Ke](
        e.multiple ? i ? new Set(s) : s : s[0]
      ), e._assigning = !0, el(() => {
        e._assigning = !1;
      });
    }), e[Ke] = xt(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Li(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Ke] = xt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Li(e, t);
  }
};
function Li(e, t) {
  const n = e.multiple, l = X(t);
  if (!(n && !l && !Kt(t))) {
    for (let i = 0, s = e.options.length; i < s; i++) {
      const o = e.options[i], a = Ht(o);
      if (n)
        if (l) {
          const r = typeof a;
          r === "string" || r === "number" ? o.selected = t.some((u) => String(u) === String(a)) : o.selected = Hl(t, a) > -1;
        } else
          o.selected = t.has(a);
      else if (Et(Ht(o), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Ht(e) {
  return "_value" in e ? e._value : e.value;
}
function lo(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Er = {
  created(e, t, n) {
    Cn(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Cn(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    Cn(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    Cn(e, t, n, l, "updated");
  }
};
function Ar(e, t) {
  switch (e) {
    case "SELECT":
      return Ee;
    case "TEXTAREA":
      return Se;
    default:
      switch (t) {
        case "checkbox":
          return Hn;
        case "radio":
          return no;
        default:
          return Se;
      }
  }
}
function Cn(e, t, n, l, i) {
  const o = Ar(
    e.tagName,
    n.props && n.props.type
  )[i];
  o && o(e, t, n, l);
}
const Mr = ["ctrl", "shift", "alt", "meta"], Or = {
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
  exact: (e, t) => Mr.some((n) => e[`${n}Key`] && !t.includes(n))
}, $e = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((i, ...s) => {
    for (let o = 0; o < t.length; o++) {
      const a = Or[t[o]];
      if (a && a(i, t)) return;
    }
    return e(i, ...s);
  }));
}, Ur = {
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
    const s = ht(i.key);
    if (t.some(
      (o) => o === s || Ur[o] === s
    ))
      return e(i);
  }));
}, Ir = /* @__PURE__ */ Pe({ patchProp: Tr }, dr);
let Bi;
function Rr() {
  return Bi || (Bi = Da(Ir));
}
const Dr = ((...e) => {
  const t = Rr().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const i = _r(l);
    if (!i) return;
    const s = t._component;
    !le(s) && !s.render && !s.template && (s.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Fr(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Fr(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function _r(e) {
  return Ce(e) ? document.querySelector(e) : e;
}
const jr = ["aria-labelledby"], Nr = { class: "between" }, Lr = ["id"], io = {
  __name: "Overlay",
  props: /* @__PURE__ */ Lt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = gn(e, "modelValue"), n = M(), l = tl();
    return ut(
      [t, n],
      ([i, s]) => {
        s && (i ? s.showModal() : s.close());
      },
      { flush: "post" }
    ), (i, s) => (w(), x("dialog", {
      ref_key: "el",
      ref: n,
      class: hn(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": ke(l),
      onClose: s[1] || (s[1] = (o) => t.value = !1),
      onClick: s[2] || (s[2] = $e((o) => n.value.close(), ["self"]))
    }, [
      h("div", null, [
        h("div", Nr, [
          h("h2", { id: ke(l) }, g(e.title), 9, Lr),
          h("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = (o) => n.value.close())
          }, " × ")
        ]),
        Os(i.$slots, "default")
      ])
    ], 42, jr));
  }
}, Br = { class: "ck-field" }, Hr = ["for"], Kr = ["id", "aria-describedby", "aria-invalid"], qr = ["value"], Wr = ["id", "aria-describedby", "aria-invalid"], zr = ["id", "aria-describedby", "aria-invalid"], Jr = ["id"], Gr = { key: 0 }, qe = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Lt({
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
    const t = gn(e, "modelValue"), n = tl();
    return (l, i) => (w(), x("div", Br, [
      h("label", { for: ke(n) }, g(e.label), 9, Hr),
      e.options ? ie((w(), x("select", Nt({ key: 0 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[0] || (i[0] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (w(!0), x(W, null, oe(e.options, (s) => (w(), x("option", {
          key: s,
          value: s
        }, g(s), 9, qr))), 128))
      ], 16, Kr)), [
        [Ee, t.value]
      ]) : e.multiline ? ie((w(), x("textarea", Nt({ key: 1 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[1] || (i[1] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Wr)), [
        [Se, t.value]
      ]) : ie((w(), x("input", Nt({ key: 2 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[2] || (i[2] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, zr)), [
        [Er, t.value]
      ]),
      h("small", {
        id: ke(n) + "-hint",
        "aria-live": "polite"
      }, [
        te(g(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (w(), x("span", Gr, g(String(t.value ?? "").length) + " از " + g(l.$attrs.maxlength) + " نویسه", 1)) : J("", !0)
      ], 8, Jr)
    ]));
  }
}), Xr = { class: "ck-choice" }, Yr = ["value"], Zr = ["indeterminate", "role"], Mn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Lt({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = gn(e, "modelValue");
    return (n, l) => (w(), x("label", Xr, [
      e.kind === "radio" ? ie((w(), x("input", Nt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
        value: e.option
      }, n.$attrs), null, 16, Yr)), [
        [no, t.value]
      ]) : ie((w(), x("input", Nt({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, Zr)), [
        [Hn, t.value]
      ]),
      Os(n.$slots, "default")
    ]));
  }
}), Qr = { class: "library" }, eu = { class: "media-space" }, tu = ["max", "value", "aria-label"], nu = ["accept"], lu = ["disabled"], iu = { value: "" }, su = ["disabled"], ou = {
  key: 0,
  role: "alert"
}, au = { role: "status" }, ru = { class: "media-cards" }, uu = ["onClick"], cu = ["src", "alt"], du = { key: 1 }, fu = { key: 1 }, vu = {
  key: 2,
  class: "pair"
}, hu = ["disabled"], mu = ["disabled"], pu = ["src", "alt"], gu = ["href"], bu = {
  key: 1,
  role: "alert"
}, yu = ["disabled"], ku = ["disabled"], so = /* @__PURE__ */ mt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = M([]), i = M([]), s = M(0), o = M(0), a = M(0), r = M(0), u = M(""), c = M(""), v = M(!1), d = M(!1), k = M(""), C = M(""), R = M(!1), j = M(), D = M(), z = M(""), H = M(!!e.picker), F = ($) => "/media/library/" + $;
    function Y($) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        $ >= 1073741824 ? $ / 1073741824 : $ >= 1048576 ? $ / 1048576 : $ / 1024
      ) + ($ >= 1073741824 ? " GiB" : $ >= 1048576 ? " MiB" : " KiB");
    }
    async function ne($, V = "GET", I) {
      const _ = await fetch("/api/v1/media" + $, {
        method: V,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": I instanceof File ? "application/octet-stream" : "application/json"
        },
        body: I,
        cache: "no-store"
      });
      if (!_.ok) throw _.status;
      if (_.status !== 204) return _.json();
    }
    async function Q($) {
      if (!d.value) {
        d.value = !0, k.value = "", C.value = "";
        try {
          await $();
        } catch (V) {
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
          k.value = I[Number(V)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          d.value = !1;
        }
      }
    }
    async function se($ = 0) {
      const V = await ne(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: v.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String($)
        })
      );
      l.value = V.files, i.value = V.folders, s.value = V.used, o.value = V.quota, a.value = V.total, r.value = $;
    }
    pn(() => Q(() => se()));
    function de() {
      var V, I;
      const $ = (I = (V = D.value) == null ? void 0 : V.files) == null ? void 0 : I[0];
      $ && Q(async () => {
        const _ = await ne(
          "?" + new URLSearchParams({
            name: $.name,
            imageOnly: String(!!e.picker),
            public: String(H.value),
            folder: z.value
          }),
          "POST",
          $
        );
        u.value = "", c.value = "", v.value = !1, D.value.value = "", await se(), C.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + _.name, e.picker && _.thumbnail && n("pick", _.id);
      });
    }
    function ge($) {
      k.value = "", j.value = { ...$ }, R.value = !0;
    }
    function xe($ = !1) {
      const V = j.value;
      $ && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + V.name) || Q(async () => {
        await ne(
          "/" + V.id,
          $ ? "DELETE" : "PUT",
          JSON.stringify({
            name: V.name,
            folder: V.folder,
            public: V.public,
            alt: V.alt,
            revision: V.revision
          })
        ), R.value = !1, await se(), C.value = e.t("انجام شد.", "Done.");
      });
    }
    return ($, V) => (w(), x("div", Qr, [
      h("div", eu, [
        h("strong", null, g(e.t("فضای مصرف‌شده", "Storage used")), 1),
        h("bdi", null, g(Y(s.value)) + " / " + g(Y(o.value)), 1),
        h("progress", {
          max: o.value || 1,
          value: s.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, tu)
      ]),
      h("form", {
        class: "media-tools",
        onSubmit: $e(de, ["prevent"])
      }, [
        h("label", null, [
          te(g(e.t("فایل", "File")), 1),
          h("input", {
            ref_key: "input",
            ref: D,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, nu)
        ]),
        ce(qe, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: z.value,
          "onUpdate:modelValue": V[0] || (V[0] = (I) => z.value = I),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? J("", !0) : (w(), wt(Mn, {
          key: 0,
          kind: "switch",
          modelValue: H.value,
          "onUpdate:modelValue": V[1] || (V[1] = (I) => H.value = I)
        }, {
          default: Pt(() => [
            te(g(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        h("button", { disabled: d.value }, g(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, lu)
      ], 32),
      h("small", null, g(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      h("form", {
        class: "media-tools",
        onSubmit: V[5] || (V[5] = $e((I) => Q(() => se()), ["prevent"]))
      }, [
        ce(qe, {
          modelValue: u.value,
          "onUpdate:modelValue": V[2] || (V[2] = (I) => u.value = I),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        h("label", null, [
          te(g(e.t("پوشه", "Folder")), 1),
          ie(h("select", {
            "onUpdate:modelValue": V[3] || (V[3] = (I) => c.value = I)
          }, [
            h("option", iu, g(e.t("همه", "All")), 1),
            (w(!0), x(W, null, oe(i.value, (I) => (w(), x("option", { key: I }, g(I), 1))), 128))
          ], 512), [
            [Ee, c.value]
          ])
        ]),
        ce(Mn, {
          modelValue: v.value,
          "onUpdate:modelValue": V[4] || (V[4] = (I) => v.value = I)
        }, {
          default: Pt(() => [
            te(g(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        h("button", { disabled: d.value }, g(e.t("جست‌وجو در رسانه", "Find media")), 9, su)
      ], 32),
      k.value && !R.value ? (w(), x("p", ou, g(k.value), 1)) : J("", !0),
      h("p", au, g(d.value ? e.t("در حال پردازش…", "Working…") : C.value), 1),
      h("div", ru, [
        (w(!0), x(W, null, oe(l.value, (I) => (w(), x("button", {
          key: I.id,
          type: "button",
          class: "asset",
          onClick: (_) => e.picker ? n("pick", I.id) : ge(I)
        }, [
          I.thumbnail ? (w(), x("img", {
            key: 0,
            src: F(I.id) + "?thumb=1",
            alt: I.alt,
            loading: "lazy"
          }, null, 8, cu)) : (w(), x("bdi", du, g(I.mime), 1)),
          V[15] || (V[15] = te()),
          h("bdi", null, g(I.name), 1),
          h("small", null, g(I.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + g(Y(I.size + I.thumbnail)) + " · " + g(I.references) + " " + g(e.t("ارجاع", "links")), 1)
        ], 8, uu))), 128))
      ]),
      !a.value && !d.value ? (w(), x("p", fu, g(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : J("", !0),
      a.value > 30 ? (w(), x("div", vu, [
        h("button", {
          type: "button",
          disabled: !r.value,
          onClick: V[6] || (V[6] = (I) => Q(() => se(r.value - 30)))
        }, g(e.t("قبلی", "Previous")), 9, hu),
        h("button", {
          type: "button",
          disabled: r.value + 30 >= a.value,
          onClick: V[7] || (V[7] = (I) => Q(() => se(r.value + 30)))
        }, g(e.t("بعدی", "Next")), 9, mu)
      ])) : J("", !0),
      ce(io, {
        modelValue: R.value,
        "onUpdate:modelValue": V[14] || (V[14] = (I) => R.value = I),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: Pt(() => [
          j.value ? (w(), x("form", {
            key: 0,
            onSubmit: V[13] || (V[13] = $e((I) => xe(), ["prevent"]))
          }, [
            h("bdi", null, g(j.value.id), 1),
            j.value.thumbnail ? (w(), x("img", {
              key: 0,
              src: F(j.value.id) + "?thumb=1",
              alt: j.value.alt
            }, null, 8, pu)) : J("", !0),
            ce(qe, {
              required: "",
              modelValue: j.value.name,
              "onUpdate:modelValue": V[8] || (V[8] = (I) => j.value.name = I),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            ce(qe, {
              modelValue: j.value.folder,
              "onUpdate:modelValue": V[9] || (V[9] = (I) => j.value.folder = I),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            ce(qe, {
              modelValue: j.value.alt,
              "onUpdate:modelValue": V[10] || (V[10] = (I) => j.value.alt = I),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            ce(Mn, {
              modelValue: j.value.public,
              "onUpdate:modelValue": V[11] || (V[11] = (I) => j.value.public = I),
              disabled: !!j.value.references
            }, {
              default: Pt(() => [
                te(g(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            h("a", {
              href: F(j.value.id) + "?download=1"
            }, g(e.t("دریافت فایل", "Download")), 9, gu),
            k.value ? (w(), x("p", bu, g(k.value), 1)) : J("", !0),
            h("button", { disabled: d.value }, g(e.t("ذخیرهٔ فایل", "Save file")), 9, yu),
            h("button", {
              class: "link",
              type: "button",
              disabled: d.value || !!j.value.references,
              onClick: V[12] || (V[12] = (I) => xe(!0))
            }, g(e.t("حذف فایل", "Delete file")), 9, ku)
          ], 32)) : J("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Kn = /* @__PURE__ */ mt({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = M(!1), l = t, i = document.body.dataset.media !== "false";
    return (s, o) => i ? (w(), x(W, { key: 0 }, [
      h("button", {
        type: "button",
        class: "link",
        onClick: o[0] || (o[0] = (a) => n.value = !0)
      }, g(e.label), 1),
      (w(), wt(aa, { to: "body" }, [
        ce(io, {
          modelValue: n.value,
          "onUpdate:modelValue": o[2] || (o[2] = (a) => n.value = a),
          title: e.label
        }, {
          default: Pt(() => [
            n.value ? (w(), wt(so, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: o[1] || (o[1] = (a) => {
                l("pick", a), n.value = !1;
              })
            }, null, 8, ["t"])) : J("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : J("", !0);
  }
}), yt = 864e5, wu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), xu = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ut = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function ol(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    wu.formatToParts(e * yt).map((i) => [i.type, Number(i.value)])
  );
  return { year: l, month: t, date: n };
}
const Rl = (e) => new Date(e * yt).toISOString().slice(0, 10), $n = (e) => Date.parse(e + "T00:00:00Z") / yt;
function yl() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / yt;
}
function Su(e) {
  const { year: t, month: n, date: l } = ol(e);
  return Ut(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function al(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / yt;
  return n - ol(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Hi = al(1200), Ki = al(1600) - 1, kl = (e) => (e % 7 + 12) % 7;
function oo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Cu(e) {
  const t = oo(e);
  if (!t) return null;
  const [n, l, i] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || i < 1 || i > 31) return null;
  const s = al(n, l) + i - 1;
  return ol(s).month === l ? s : null;
}
const $u = { months: xu, parts: ol, start: al, display: Su, parse: Cu }, ao = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * yt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / yt;
  },
  display(e) {
    return Ut(Rl(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = oo(e);
    if (!t) return null;
    const [n, l, i] = t;
    if (n < 1e3 || l < 1 || l > 12 || i < 1 || i > 31) return null;
    const s = Date.UTC(n, l - 1, i) / yt;
    return ao.parts(s).month === l ? s : null;
  }
}, Tu = { class: "ck-field" }, Pu = ["for"], Vu = { class: "ck-date" }, Eu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Au = ["aria-label", "disabled"], Mu = ["id"], Ou = ["aria-label"], Uu = { class: "between" }, Iu = { class: "ck-month" }, Ru = ["disabled"], Du = ["value"], Fu = ["value", "disabled"], _u = ["value"], ju = ["value"], Nu = ["disabled"], Lu = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Bu = { class: "ck-actions" }, Hu = ["disabled"], Ku = {
  __name: "DatePicker",
  props: /* @__PURE__ */ Lt({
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
      () => t.calendar === "gregory" ? ao : $u
    ), l = (m) => n.value.parts(m), i = (m, y) => n.value.start(m, y), s = (m) => n.value.display(m), o = (m) => n.value.parse(m), a = we(() => n.value.months), r = gn(e, "modelValue"), u = tl(), c = M(), v = M(), d = M(""), k = M(""), C = M(yl()), R = M(yl()), j = we(
      () => t.min ? Math.max(Hi, $n(t.min)) : Hi
    ), D = we(
      () => t.max ? Math.min(Ki, $n(t.max)) : Ki
    ), z = we(() => r.value ? $n(r.value) : null), H = we(() => l(C.value)), F = we(() => i(H.value.year, H.value.month)), Y = we(
      () => H.value.month === 12 ? i(H.value.year + 1) : i(H.value.year, H.value.month + 1)
    ), ne = we(
      () => Array.from(
        { length: Math.max(0, l(D.value).year - l(j.value).year + 1) },
        (m, y) => l(j.value).year + y
      )
    );
    function Q(m) {
      return m >= j.value && m <= D.value;
    }
    function se(m = "") {
      var y;
      k.value = m, (y = v.value) == null || y.setCustomValidity(m);
    }
    function de(m) {
      se(
        m == null ? d.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : Q(m) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ut(
      [r, v, n],
      ([m]) => {
        const y = m ? $n(m) : null;
        d.value = y === null ? "" : Number.isFinite(y) ? s(y) : m, m ? de(y) : se();
      },
      { immediate: !0 }
    ), ut([j, D], () => de(o(d.value)));
    function ge() {
      const m = o(d.value);
      de(m), k.value || (r.value = m === null ? "" : Rl(m), m !== null && (d.value = s(m)));
    }
    function xe(m) {
      Q(m) && (r.value = Rl(m), d.value = s(m), se(), c.value.close());
    }
    function $() {
      d.value = "", r.value = "", se(), c.value.close(), v.value.focus();
    }
    function V(m, y = !0) {
      C.value = Math.max(j.value, Math.min(D.value, m)), y && el(() => {
        var T;
        return (T = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : T.focus();
      });
    }
    function I() {
      R.value = yl(), c.value.showModal(), V(Number.isFinite(z.value) ? z.value : R.value);
    }
    function _(m, y, T = !1) {
      const ae = y === 12 ? i(m + 1) : i(m, y + 1);
      V(Math.min(i(m, y) + H.value.date - 1, ae - 1), T);
    }
    function A(m, y = !1) {
      const { year: T, month: ae } = l(m > 0 ? Y.value : F.value - 1);
      _(T, ae, y);
    }
    function b(m) {
      const y = C.value, T = getComputedStyle(c.value).direction === "rtl", ae = {
        ArrowLeft: T ? 1 : -1,
        ArrowRight: T ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kl(y),
        End: 6 - kl(y)
      }[m.key];
      if (ae !== void 0) V(y + ae);
      else if (["PageUp", "PageDown"].includes(m.key)) {
        const Oe = m.key === "PageUp" ? -1 : 1;
        m.shiftKey ? _(H.value.year + Oe, H.value.month, !0) : A(Oe, !0);
      } else return;
      m.preventDefault();
    }
    return (m, y) => (w(), x("div", Tu, [
      h("label", { for: ke(u) }, g(e.label), 9, Pu),
      h("div", Vu, [
        ie(h("input", {
          ref_key: "input",
          ref: v,
          id: ke(u),
          "onUpdate:modelValue": y[0] || (y[0] = (T) => d.value = T),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!k.value,
          "aria-describedby": ke(u) + "hint",
          onInput: y[1] || (y[1] = (T) => se()),
          onInvalid: y[2] || (y[2] = (T) => de(o(d.value))),
          onBlur: ge,
          onKeydown: [
            Il($e(ge, ["prevent"]), ["enter"]),
            Il($e(I, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Eu), [
          [Se, d.value]
        ]),
        h("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || j.value > D.value,
          onClick: I
        }, [...y[10] || (y[10] = [
          h("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            h("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            h("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Au)
      ]),
      h("small", {
        id: ke(u) + "hint",
        "aria-live": "polite",
        class: hn({ "ck-error": k.value })
      }, g(k.value || "سال / ماه / روز"), 11, Mu),
      h("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: y[9] || (y[9] = $e((T) => c.value.close(), ["self"]))
      }, [
        h("div", null, [
          h("div", Uu, [
            h("strong", null, g(e.label), 1),
            h("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: y[3] || (y[3] = (T) => c.value.close())
            }, " × ")
          ]),
          h("div", Iu, [
            h("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: F.value <= j.value,
              onClick: y[4] || (y[4] = (T) => A(-1))
            }, " ‹ ", 8, Ru),
            h("select", {
              "aria-label": "ماه",
              value: H.value.month,
              onChange: y[5] || (y[5] = (T) => _(H.value.year, +T.target.value))
            }, [
              (w(!0), x(W, null, oe(a.value, (T, ae) => (w(), x("option", {
                key: T,
                value: ae + 1,
                disabled: ae + 1 < (H.value.year === l(j.value).year ? l(j.value).month : 1) || ae + 1 > (H.value.year === l(D.value).year ? l(D.value).month : 12)
              }, g(T), 9, Fu))), 128))
            ], 40, Du),
            h("select", {
              "aria-label": "سال",
              value: H.value.year,
              onChange: y[6] || (y[6] = (T) => _(+T.target.value, H.value.month))
            }, [
              (w(!0), x(W, null, oe(ne.value, (T) => (w(), x("option", {
                key: T,
                value: T
              }, g(ke(Ut)(T)), 9, ju))), 128))
            ], 40, _u),
            h("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: Y.value > D.value,
              onClick: y[7] || (y[7] = (T) => A(1))
            }, " › ", 8, Nu)
          ]),
          h("div", {
            class: "ck-grid",
            onKeydown: b
          }, [
            (w(), x(W, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (T) => h("small", { key: T }, g(T), 1)), 64)),
            (w(!0), x(W, null, oe(ke(kl)(F.value), (T) => (w(), x("span", {
              key: "pad" + T
            }))), 128)),
            (w(!0), x(W, null, oe(Y.value - F.value, (T) => (w(), x("button", {
              type: "button",
              key: T,
              "aria-label": ke(Ut)(T) + " " + a.value[H.value.month - 1] + " " + ke(Ut)(H.value.year),
              tabindex: F.value + T - 1 === C.value ? 0 : -1,
              disabled: !Q(F.value + T - 1),
              "aria-current": F.value + T - 1 === R.value ? "date" : void 0,
              "aria-pressed": F.value + T - 1 === z.value,
              onClick: (ae) => xe(F.value + T - 1)
            }, g(ke(Ut)(T)), 9, Lu))), 128))
          ], 32),
          h("div", Bu, [
            h("button", {
              type: "button",
              disabled: !Q(R.value),
              onClick: y[8] || (y[8] = (T) => xe(R.value))
            }, " امروز", 8, Hu),
            e.required ? J("", !0) : (w(), x("button", {
              key: 0,
              type: "button",
              onClick: $
            }, " پاک کردن "))
          ])
        ])
      ], 8, Ou)
    ]));
  }
};
function qi(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const qu = ["for"], Wu = { class: "ck-entry" }, zu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Ju = ["disabled"], Gu = ["aria-label", "disabled"], Xu = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Yu = ["role", "aria-label"], Zu = { key: 0 }, Qu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], ec = { "aria-hidden": "true" }, tc = {
  key: 0,
  role: "status"
}, nc = {
  key: 0,
  class: "ck-chips"
}, lc = ["disabled", "aria-label", "onClick"], ic = {
  key: 1,
  "aria-live": "polite"
}, sc = {
  __name: "ComboBox",
  props: /* @__PURE__ */ Lt({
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
  emits: /* @__PURE__ */ Lt(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = gn(e, "modelValue"), i = t, s = tl(), o = M(), a = M(), r = M(!1), u = M(""), c = M(-1), v = we(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), d = we(
      () => n.options.map(
        ($) => typeof $ == "string" ? { value: $, label: $ } : $
      )
    ), k = we(
      () => new Map(d.value.map(($) => [$.value, $.label]))
    ), C = we(
      () => d.value.map(($) => {
        const V = n.grouped ? $.group || "سایر" : "";
        return {
          item: $,
          key: V,
          term: qi($.label + " " + V + " " + ($.keywords || ""))
        };
      })
    ), R = we(() => {
      const $ = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const V = qi(u.value);
      for (const { item: _, key: A, term: b } of C.value)
        b.includes(V) && ($.has(A) || $.set(A, []), $.get(A).push(_));
      let I = 0;
      return Array.from($, ([_, A]) => ({
        name: _,
        rows: A.map((b) => ({ ...b, index: I++ }))
      }));
    }), j = we(() => R.value.flatMap(($) => $.rows)), D = ($) => v.value.includes($.value), z = ($) => $.disabled || !D($) && n.multiple && n.max != null && v.value.length >= n.max, H = we(() => j.value.filter(($) => !z($)));
    function F($) {
      c.value = $, el(
        () => {
          var V, I;
          return (I = (V = o.value) == null ? void 0 : V.querySelector('[data-active="true"]')) == null ? void 0 : I.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function Y() {
      var $;
      F((($ = H.value.find(D) || H.value[0]) == null ? void 0 : $.index) ?? -1);
    }
    ut(H, () => {
      r.value && Y();
    }), ut(u, ($) => i("search", $)), ut(
      () => n.disabled,
      ($) => {
        $ && Q();
      }
    );
    function ne() {
      n.disabled || r.value || (r.value = !0, Y());
    }
    function Q() {
      r.value = !1, u.value = "", c.value = -1;
    }
    function se($) {
      l.value = v.value.filter((V) => V !== $), a.value.focus();
    }
    function de($) {
      !$ || z($) || (n.multiple ? (D($) ? se($.value) : l.value = [...v.value, $.value], u.value = "") : (l.value = $.value, Q()), a.value.focus());
    }
    function ge($) {
      if ($.isComposing) return;
      if ($.key === "Backspace" && n.multiple && !u.value && v.value.length) {
        $.preventDefault(), se(v.value.at(-1));
        return;
      }
      if ($.key === "Escape" && r.value) {
        $.preventDefault(), $.stopPropagation(), Q();
        return;
      }
      if ($.key === "Tab") {
        Q();
        return;
      }
      if ($.key === "Enter" || !n.searchable && $.key === " ") {
        $.preventDefault(), r.value ? de(j.value[c.value]) : ne();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes($.key) || n.searchable && ["Home", "End"].includes($.key) && u.value)
        return;
      $.preventDefault();
      const V = H.value, I = r.value;
      if (ne(), !V.length) return;
      const _ = V.findIndex((b) => b.index === c.value), A = $.key === "Home" ? 0 : $.key === "End" ? V.length - 1 : I ? (_ + ($.key === "ArrowDown" ? 1 : -1) + V.length) % V.length : $.key === "ArrowUp" ? V.length - 1 : Math.max(_, 0);
      F(V[A].index);
    }
    function xe($) {
      o.value.contains($.target) || Q();
    }
    return pn(() => document.addEventListener("pointerdown", xe)), Ql(() => document.removeEventListener("pointerdown", xe)), ($, V) => (w(), x("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: V[5] || (V[5] = (I) => {
        o.value.contains(I.relatedTarget) || Q();
      })
    }, [
      h("label", { for: ke(s) }, g(e.label), 9, qu),
      h("div", Wu, [
        h("input", {
          role: "combobox",
          id: ke(s),
          "aria-expanded": r.value,
          "aria-controls": ke(s) + "-list",
          "aria-activedescendant": r.value && c.value >= 0 ? ke(s) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : k.value.get(l.value) ?? l.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ge,
          onClick: ne,
          onInput: V[0] || (V[0] = (I) => {
            ne(), u.value = I.target.value;
          })
        }, null, 40, zu),
        e.clearable && v.value.length ? (w(), x("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: V[1] || (V[1] = (I) => {
            l.value = e.multiple ? [] : null, Q(), a.value.focus();
          })
        }, " × ", 8, Ju)) : J("", !0),
        h("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: V[2] || (V[2] = $e(() => {
          }, ["prevent"])),
          onClick: V[3] || (V[3] = (I) => {
            a.value.focus(), r.value ? Q() : ne();
          })
        }, " ⌄ ", 40, Gu)
      ]),
      ie(h("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: ke(s) + "-list",
        onMousedown: V[4] || (V[4] = $e(() => {
        }, ["prevent"]))
      }, [
        (w(!0), x(W, null, oe(R.value, (I) => (w(), x("div", {
          key: I.name,
          role: I.name ? "group" : void 0,
          "aria-label": I.name || void 0
        }, [
          I.name ? (w(), x("strong", Zu, g(I.name), 1)) : J("", !0),
          (w(!0), x(W, null, oe(I.rows, (_) => (w(), x("div", {
            key: _.value,
            role: "option",
            id: ke(s) + "-opt" + _.index,
            "aria-selected": D(_),
            "aria-disabled": !!z(_),
            "data-active": c.value === _.index,
            onClick: (A) => de(_)
          }, [
            te(g(_.label), 1),
            h("span", ec, g(D(_) ? "✓" : ""), 1)
          ], 8, Qu))), 128))
        ], 8, Yu))), 128)),
        j.value.length ? J("", !0) : (w(), x("p", tc, g(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Xu), [
        [hr, r.value]
      ]),
      e.multiple && v.value.length ? (w(), x("div", nc, [
        (w(!0), x(W, null, oe(v.value, (I) => (w(), x("span", {
          class: "pill",
          key: I
        }, [
          te(g(k.value.get(I) ?? I), 1),
          h("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (k.value.get(I) ?? I),
            onClick: (_) => se(I)
          }, " × ", 8, lc)
        ]))), 128))
      ])) : J("", !0),
      e.multiple && e.max != null ? (w(), x("small", ic, g(v.value.length) + " از " + g(e.max) + " انتخاب شده", 1)) : J("", !0)
    ], 544));
  }
}, oc = ["id"], ac = ["aria-pressed", "onClick"], rc = { class: "pub-grid" }, uc = ["placeholder", "aria-label"], cc = { class: "pub-line" }, dc = { key: 0 }, fc = ["onClick", "aria-pressed"], vc = ["value"], hc = { key: 0 }, mc = { key: 0 }, pc = { key: 2 }, gc = { value: "" }, bc = ["value"], yc = { class: "pub-line" }, kc = ["aria-label"], wc = ["value"], xc = {
  key: 0,
  class: "pub-check"
}, Sc = ["onUpdate:modelValue"], Cc = ["value"], $c = { class: "pub-line" }, Tc = ["src"], Pc = ["onClick"], Vc = { key: 6 }, Ec = { class: "pub-line" }, Ac = ["onUpdate:modelValue", "aria-label"], Mc = { class: "pub-check" }, Oc = ["disabled"], Uc = ["href"], Ic = ["disabled"], Rc = {
  role: "status",
  "aria-live": "polite"
}, ro = /* @__PURE__ */ mt({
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
    }, s = M([]), o = M([]), a = M([]), r = M([]), u = M({}), c = M("page"), v = M("header"), d = M(!1), k = M(""), C = M(""), R = M(""), j = M(""), D = M({}), z = M({}), H = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function F(b) {
      const m = b ? { ...b } : t ? {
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
        ...m
      }, j.value = (m.tags || []).join("، ");
      for (const y of Object.keys(H)) {
        const T = m[y] ? new Date(m[y]) : null, ae = T ? new Date(T.getTime() - T.getTimezoneOffset() * 6e4).toISOString() : "";
        D.value[y] = ae.slice(0, 10), z.value[y] = ae.slice(11, 16) || "00:00";
      }
    }
    F();
    async function Y(b, m = "GET", y) {
      const T = await fetch(b, {
        method: m,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: y ? JSON.stringify(y) : void 0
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
    async function ne(b) {
      if (!d.value) {
        d.value = !0, k.value = "";
        try {
          await b();
        } catch (m) {
          k.value = m.message;
        } finally {
          d.value = !1;
        }
      }
    }
    async function Q() {
      const [b, m, y] = await Promise.all([
        Y(n),
        Y("/api/v1/catalog/taxonomy"),
        t ? Y("/api/v1/content") : null
      ]);
      s.value = b, a.value = m.terms, o.value = y || b, await se();
    }
    async function se() {
      const b = await Y(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(R.value)
      ), m = r.value.filter(
        (y) => {
          var T;
          return u.value.target === y.id || ((T = u.value.products) == null ? void 0 : T.includes(y.id));
        }
      );
      r.value = [
        ...new Map([...m, ...b].map((y) => [y.id, y])).values()
      ];
    }
    function de(b) {
      t ? v.value = b : c.value = b, C.value = "", k.value = "", F();
    }
    const ge = we(
      () => s.value.filter(
        (b) => t ? b.location === v.value : b.kind === c.value
      )
    );
    function xe(b, m) {
      const y = [b.title || b.name];
      let T = b.parent;
      for (; T && y.length < 10; ) {
        const ae = m.find((Oe) => Oe.id === T);
        if (!ae) break;
        y.unshift(ae.title || ae.name), T = ae.parent;
      }
      return y.join(" / ");
    }
    const $ = we(
      () => (t ? ge.value : s.value.filter((b) => b.kind === "category")).filter(
        (b) => b.id !== u.value.id
      )
    ), V = we(
      () => ge.value.filter((b) => b.title.includes(C.value)).map((b) => ({ ...b, label: xe(b, t ? ge.value : s.value) })).sort((b, m) => b.label.localeCompare(m.label))
    );
    function I(b) {
      const m = b === "product" ? r.value : b === "brand" || b === "category" ? a.value.filter((T) => T.kind === b) : o.value.filter(
        (T) => T.kind === (b === "topic" ? "category" : b)
      ), y = m.map((T) => ({ value: T.id, label: xe(T, m) }));
      if (b === "product")
        for (const T of t ? [u.value.target] : u.value.products || [])
          T && !y.some((ae) => ae.value === T) && y.push({
            value: T,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + T.slice(0, 8)
          });
      return y;
    }
    function _(b = !1) {
      if (!b && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        k.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const m = { ...u.value };
      delete m.label, !(b && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && ne(async () => {
        if (!t) {
          m.tags = j.value.split(/[,،]/).map((y) => y.trim()).filter(Boolean);
          for (const y of Object.keys(H))
            m[y] = D.value[y] ? (/* @__PURE__ */ new Date(
              D.value[y] + "T" + (z.value[y] || "00:00")
            )).toISOString() : null;
        }
        await Y(
          n + (m.id ? "/" + m.id : ""),
          b ? "DELETE" : m.id ? "PUT" : "POST",
          b ? { revision: m.revision } : m
        ), F(), await Q(), k.value = b ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function A(b) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[b.kind] + "/" + encodeURIComponent(b.slug);
    }
    return (b, m) => (w(), x("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: m[25] || (m[25] = $e((y) => y.target.open && ne(Q), ["self"]))
    }, [
      h("summary", null, g(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      h("nav", null, [
        (w(!0), x(W, null, oe(t ? i : l, (y, T) => (w(), x("button", {
          "aria-pressed": T === (t ? v.value : c.value),
          onClick: (ae) => de(String(T))
        }, g(y), 9, ac))), 256))
      ]),
      h("div", rc, [
        h("div", null, [
          ie(h("input", {
            type: "search",
            "onUpdate:modelValue": m[0] || (m[0] = (y) => C.value = y),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, uc), [
            [Se, C.value]
          ]),
          h("div", cc, [
            h("button", {
              class: "link",
              onClick: m[1] || (m[1] = (y) => F())
            }, g(e.t("＋ مورد جدید", "New entry")), 1),
            h("button", {
              class: "link",
              onClick: m[2] || (m[2] = (y) => ne(Q))
            }, g(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !V.value.length && !d.value ? (w(), x("p", dc, g(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : J("", !0),
          h("ul", null, [
            (w(!0), x(W, null, oe(V.value, (y) => (w(), x("li", {
              key: y.id
            }, [
              h("button", {
                type: "button",
                class: "link",
                onClick: (T) => F(y),
                "aria-pressed": u.value.id === y.id
              }, [
                h("bdi", null, g(y.label), 1),
                h("small", null, g(y.published ? y.start && Date.parse(y.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : y.end && Date.parse(y.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, fc)
            ]))), 128))
          ])
        ]),
        (w(), x("form", {
          onSubmit: m[24] || (m[24] = $e((y) => _(), ["prevent"])),
          key: u.value.id || c.value + v.value
        }, [
          h("label", null, [
            te(g(e.t("عنوان", "Title")), 1),
            ie(h("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": m[3] || (m[3] = (y) => u.value.title = y),
              dir: "auto"
            }, null, 512), [
              [Se, u.value.title]
            ])
          ]),
          t ? (w(), x(W, { key: 0 }, [
            h("label", null, [
              te(g(e.t("نوع مقصد", "Destination type")), 1),
              ie(h("select", {
                name: "destination",
                "onUpdate:modelValue": m[4] || (m[4] = (y) => u.value.kind = y),
                onChange: m[5] || (m[5] = (y) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (w(), x(W, null, oe(l, (y, T) => h("option", { value: T }, g(y), 9, vc)), 64))
              ], 544), [
                [Ee, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (w(), x("label", hc, [
              te(g(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ie(h("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": m[6] || (m[6] = (y) => u.value.target = y),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Se, u.value.target]
              ])
            ])) : J("", !0)
          ], 64)) : (w(), x(W, { key: 1 }, [
            h("label", null, [
              te(g(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ie(h("input", {
                name: "slug",
                "onUpdate:modelValue": m[7] || (m[7] = (y) => u.value.slug = y),
                dir: "auto"
              }, null, 512), [
                [Se, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (w(), x("label", mc, [
              te(g(e.t("پیوند بنر", "Banner URL")), 1),
              ie(h("input", {
                dir: "ltr",
                "onUpdate:modelValue": m[8] || (m[8] = (y) => u.value.link = y)
              }, null, 512), [
                [Se, u.value.link]
              ])
            ])) : (w(), x(W, { key: 1 }, [
              h("label", null, [
                te(g(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ie(h("textarea", {
                  "onUpdate:modelValue": m[9] || (m[9] = (y) => u.value.summary = y),
                  rows: "2"
                }, null, 512), [
                  [Se, u.value.summary]
                ])
              ]),
              h("label", null, [
                te(g(e.t("متن", "Body")), 1),
                ie(h("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": m[10] || (m[10] = (y) => u.value.body = y),
                  rows: "6"
                }, null, 512), [
                  [Se, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (w(), x(W, { key: 2 }, [
              h("label", null, [
                te(g(e.t("نویسنده", "Author")), 1),
                ie(h("input", {
                  "onUpdate:modelValue": m[11] || (m[11] = (y) => u.value.author = y)
                }, null, 512), [
                  [Se, u.value.author]
                ])
              ]),
              h("label", null, [
                te(g(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ie(h("input", {
                  "onUpdate:modelValue": m[12] || (m[12] = (y) => j.value = y)
                }, null, 512), [
                  [Se, j.value]
                ])
              ])
            ], 64)) : J("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (w(), x("label", pc, [
            te(g(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            ie(h("select", {
              name: "parent",
              "onUpdate:modelValue": m[13] || (m[13] = (y) => u.value.parent = y)
            }, [
              h("option", gc, g(e.t("ریشه", "Root")), 1),
              (w(!0), x(W, null, oe($.value, (y) => (w(), x("option", {
                value: y.id
              }, g(xe(y, $.value)), 9, bc))), 256))
            ], 512), [
              [Ee, u.value.parent]
            ])
          ])) : J("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (w(), x(W, { key: 3 }, [
            h("div", yc, [
              ie(h("input", {
                "onUpdate:modelValue": m[14] || (m[14] = (y) => R.value = y),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: m[15] || (m[15] = Il($e((y) => ne(se), ["prevent"]), ["enter"]))
              }, null, 40, kc), [
                [Se, R.value]
              ]),
              h("button", {
                type: "button",
                class: "link",
                onClick: m[16] || (m[16] = (y) => ne(se))
              }, g(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? J("", !0) : (w(), wt(sc, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": m[17] || (m[17] = (y) => u.value.products = y),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: I("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : J("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (w(), x(W, { key: 4 }, [
            h("label", null, [
              te(g(e.t("مقصد", "Destination")), 1),
              ie(h("select", {
                required: "",
                "onUpdate:modelValue": m[18] || (m[18] = (y) => u.value.target = y),
                name: "target"
              }, [
                m[26] || (m[26] = h("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(I(u.value.kind), (y) => (w(), x("option", {
                  value: y.value
                }, g(y.label), 9, wc))), 256))
              ], 512), [
                [Ee, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (w(), x("label", xc, [
              ie(h("input", {
                type: "checkbox",
                "onUpdate:modelValue": m[19] || (m[19] = (y) => u.value.auto = y)
              }, null, 512), [
                [Hn, u.value.auto]
              ]),
              te(g(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : J("", !0)
          ], 64)) : J("", !0),
          !t && c.value === "collection" ? (w(), x(W, { key: 5 }, [
            (w(), x(W, null, oe(["category", "brand"], (y) => h("label", null, [
              te(g(y === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              ie(h("select", {
                "onUpdate:modelValue": (T) => u.value[y] = T
              }, [
                m[27] || (m[27] = h("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(I(y), (T) => (w(), x("option", {
                  value: T.value
                }, g(T.label), 9, Cc))), 256))
              ], 8, Sc), [
                [Ee, u.value[y]]
              ])
            ])), 64)),
            h("label", null, [
              te(g(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ie(h("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": m[20] || (m[20] = (y) => u.value.maxPrice = y)
              }, null, 512), [
                [
                  Se,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : J("", !0),
          (w(!0), x(W, null, oe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (y) => (w(), x("div", $c, [
            u.value[y] ? (w(), x("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[y] + "?thumb=1",
              alt: ""
            }, null, 8, Tc)) : J("", !0),
            ce(Kn, {
              t: e.t,
              label: y === "icon" ? e.t("انتخاب آیکون", "Pick icon") : y === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (T) => u.value[y] = T
            }, null, 8, ["t", "label", "onPick"]),
            u.value[y] ? (w(), x("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (T) => u.value[y] = ""
            }, g(e.t("برداشتن", "Remove")), 9, Pc)) : J("", !0)
          ]))), 256)),
          h("label", null, [
            te(g(e.t("ترتیب", "Position")), 1),
            ie(h("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": m[21] || (m[21] = (y) => u.value.position = y),
              required: ""
            }, null, 512), [
              [
                Se,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? J("", !0) : (w(), x("details", Vc, [
            h("summary", null, g(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (w(), x(W, null, oe(H, (y, T) => h("div", Ec, [
              ce(Ku, {
                modelValue: D.value[T],
                "onUpdate:modelValue": (ae) => D.value[T] = ae,
                label: y,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ie(h("input", {
                type: "time",
                "onUpdate:modelValue": (ae) => z.value[T] = ae,
                "aria-label": y
              }, null, 8, Ac), [
                [Se, z.value[T]]
              ])
            ])), 64))
          ])),
          h("label", Mc, [
            ie(h("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": m[22] || (m[22] = (y) => u.value.published = y)
            }, null, 512), [
              [Hn, u.value.published]
            ]),
            te(g(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          h("button", { disabled: d.value }, g(e.t("ذخیره تغییرها", "Save entry")), 9, Oc),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (w(), x("a", {
            key: 7,
            href: A(u.value),
            target: "_blank",
            rel: "noopener"
          }, g(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Uc)) : J("", !0),
          u.value.id ? (w(), x("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: d.value,
            onClick: m[23] || (m[23] = (y) => _(!0))
          }, g(e.t("حذف مورد", "Delete entry")), 9, Ic)) : J("", !0),
          h("p", Rc, g(d.value ? e.t("در حال دریافت…", "Loading…") : k.value), 1)
        ], 32))
      ])
    ], 40, oc));
  }
}), Dc = (e) => () => q(ro, { t: e, module: "content" }), Fc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dc
}, Symbol.toStringTag, { value: "Module" })), _c = (e) => {
  const t = M(!1);
  return () => q("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? q(so, { t: e }) : null
  ]);
}, jc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _c
}, Symbol.toStringTag, { value: "Module" })), Nc = ["disabled"], Lc = { value: "" }, Bc = ["value"], Hc = { key: 0 }, Kc = ["disabled"], qc = { value: "" }, Wc = ["value"], zc = { key: 1 }, Jc = ["disabled"], Gc = ["disabled"], Xc = { role: "status" }, Yc = /* @__PURE__ */ mt({
  __name: "Locations",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = M(!1), n = M([]), l = M([]), i = M([]), s = M(""), o = M(""), a = M(""), r = M("");
    async function u(v, d) {
      const k = await fetch("/v1/api/" + v, {
        method: d ? "POST" : "GET",
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: d ? JSON.stringify(d) : void 0
      });
      if (!k.ok) throw Error();
      return k.json();
    }
    async function c(v = !1) {
      if (!t.value) {
        t.value = !0, r.value = "";
        try {
          if (v) {
            const d = a.value.trim();
            if (!d) throw Error();
            const k = { name: d, countryId: s.value };
            s.value ? o.value ? await u("City", { ...k, provinceId: o.value }) : o.value = (await u("Province", k)).id : s.value = (await u("Country", { name: d })).id, a.value = "";
          }
          n.value = await u("Country"), l.value = s.value ? await u("Province/ByCountry/" + s.value) : [], i.value = o.value ? await u("City/ByProvince/" + o.value) : [];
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
    return (v, d) => (w(), x("details", {
      id: "locations",
      class: "tax",
      onToggle: d[6] || (d[6] = (k) => k.target.open && c())
    }, [
      h("summary", null, g(e.t("کشور، استان و شهر", "Address locations")), 1),
      h("form", {
        onSubmit: d[5] || (d[5] = $e((k) => c(!0), ["prevent"]))
      }, [
        h("label", null, [
          te(g(e.t("کشور", "Country")), 1),
          ie(h("select", {
            disabled: t.value,
            "onUpdate:modelValue": d[0] || (d[0] = (k) => s.value = k),
            onChange: d[1] || (d[1] = (k) => {
              o.value = "", c();
            })
          }, [
            h("option", Lc, g(e.t("کشور جدید", "New country")), 1),
            (w(!0), x(W, null, oe(n.value, (k) => (w(), x("option", {
              key: k.id,
              value: k.id
            }, g(k.name), 9, Bc))), 128))
          ], 40, Nc), [
            [Ee, s.value]
          ])
        ]),
        s.value ? (w(), x("label", Hc, [
          te(g(e.t("استان", "Province")), 1),
          ie(h("select", {
            disabled: t.value,
            "onUpdate:modelValue": d[2] || (d[2] = (k) => o.value = k),
            onChange: d[3] || (d[3] = (k) => c())
          }, [
            h("option", qc, g(e.t("استان جدید", "New province")), 1),
            (w(!0), x(W, null, oe(l.value, (k) => (w(), x("option", {
              key: k.id,
              value: k.id
            }, g(k.name), 9, Wc))), 128))
          ], 40, Kc), [
            [Ee, o.value]
          ])
        ])) : J("", !0),
        i.value.length ? (w(), x("p", zc, g(i.value.map((k) => k.name).join("، ")), 1)) : J("", !0),
        h("label", null, [
          te(g(o.value ? e.t("نام شهر", "City name") : s.value ? e.t("نام استان", "Province name") : e.t("نام کشور", "Country name")), 1),
          ie(h("input", {
            required: "",
            maxlength: "100",
            "onUpdate:modelValue": d[4] || (d[4] = (k) => a.value = k),
            disabled: t.value
          }, null, 8, Jc), [
            [Se, a.value]
          ])
        ]),
        h("button", { disabled: t.value }, g(e.t("ثبت موقعیت", "Save location")), 9, Gc),
        h("p", Xc, g(r.value), 1)
      ], 32)
    ], 32));
  }
}), Zc = (e) => () => q(Yc, { t: e }), Qc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zc
}, Symbol.toStringTag, { value: "Module" })), ed = (e) => () => q(ro, { t: e, module: "navigation" }), td = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ed
}, Symbol.toStringTag, { value: "Module" }));
function nd(e) {
  const t = M(), n = M([]), l = M([]), i = M(""), s = M(), o = M(""), a = M(!1);
  async function r() {
    const v = await fetch("/api/v1/catalog/variants");
    if (!v.ok) throw Error();
    const d = await v.json();
    n.value = d.rows, l.value = d.units;
  }
  r().catch(() => o.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(v) {
    v.preventDefault();
    const d = s.value;
    if (!d || a.value) return;
    const k = new FormData(v.target), C = (j) => k.get(j) === "" ? null : Number(k.get(j)), R = {
      Media: t.value,
      Revision: d.revision,
      Code: k.get("code"),
      Barcode: k.get("barcode") || null,
      IsActive: k.has("active"),
      IsSellable: k.has("sellable"),
      Price: C("price"),
      Stock: C("stock"),
      TaxRate: C("tax"),
      DutyRate: C("duty"),
      PrimaryUnitId: k.get("primary") || null,
      SecondaryUnitId: k.get("secondary") || null,
      UnitsRatio: C("ratio"),
      ConsumerFee: d.item.consumerFee,
      Weight: d.item.weight,
      Volume: d.item.volume
    };
    a.value = !0;
    try {
      const j = await fetch("/api/v1/catalog/variants/" + d.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(R) });
      if (j.status === 409) {
        o.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!j.ok) throw Error();
      await r(), s.value = void 0, o.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      o.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      a.value = !1;
    }
  }
  function c(v) {
    var j;
    const d = v.item, k = (D, z, H, F = "number", Y = {}) => q("label", [D, q("input", { type: F, name: z, value: H, dir: "ltr", min: 0, step: "any", ...Y })]), C = (D, z, H) => q("label", [D, q("select", { name: z, value: (H == null ? void 0 : H.id) || "" }, [q("option", { value: "" }, "—"), ...l.value.map((F) => q("option", { value: F.id }, F.title))])]), R = (D, z, H) => q("label", { class: "check" }, [q("input", { type: "checkbox", name: D, checked: H }), z]);
    return q("form", { key: d.id, onSubmit: u }, [
      q("h2", d.title),
      document.body.dataset.media === "false" ? null : q("div", { class: "gallery" }, (t.value ?? ((j = v.images) == null ? void 0 : j.map((D) => D.url)) ?? []).map((D, z, H) => q("div", { key: D }, [
        q("img", { src: D, alt: d.title, width: 72, height: 72 }),
        q("button", { type: "button", class: "link", disabled: z === 0, onClick: () => t.value = [D, ...H.filter((F) => F !== D)] }, e("تصویر اصلی", "Cover")),
        q("button", { type: "button", class: "link", onClick: () => t.value = H.filter((F) => F !== D) }, e("برداشتن", "Remove"))
      ]))),
      q(Kn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (D) => {
        var H;
        const z = t.value ?? ((H = v.images) == null ? void 0 : H.map((F) => F.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...z, "/media/library/" + D]));
      } }),
      q("div", { class: "pair" }, [k(e("کد کالا", "SKU"), "code", d.code, "text", { required: !0 }), k(e("بارکد", "Barcode"), "barcode", d.barcode, "text")]),
      q("div", { class: "pair" }, [k(e("قیمت به ریال", "Price in IRR"), "price", v.price, "number", { required: !0, min: 1, step: 1 }), k(e("موجودی", "Stock"), "stock", d.totalInventory, "number", { required: !0, step: 1 })]),
      q("div", { class: "pair" }, [C(e("واحد اصلی", "Primary unit"), "primary", d.primaryUnit), C(e("واحد دوم", "Secondary unit"), "secondary", d.secondaryUnit)]),
      k(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", d.unitsRatio),
      q("div", { class: "pair" }, [k(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", d.taxRate), k(e("نرخ عوارض", "Duty rate"), "duty", d.dutyRate)]),
      q("div", { class: "pair" }, [R("active", e("فعال", "Active"), d.isActive), R("sellable", e("قابل فروش", "Sellable"), d.isSellable)]),
      q("button", { disabled: a.value }, e("ذخیره تغییرات", "Save changes")),
      q("button", { type: "button", class: "link", onClick: () => {
        s.value = void 0, o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const v = n.value.filter((d) => (d.item.title + " " + d.item.code).toLowerCase().includes(i.value.toLowerCase()));
    return q("aside", { id: "products" }, [
      q("h2", e("مدیریت کالاها", "Manage products")),
      o.value ? q("p", { role: "status" }, o.value) : null,
      s.value ? c(s.value) : q("div", [
        q("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: i.value, onInput: (d) => i.value = d.target.value }),
        q("p", e("تعداد اقلام", "Items") + " · " + v.length),
        ...v.slice(0, 100).map((d) => q("button", { key: d.item.id, class: "variant", onClick: () => {
          t.value = void 0, s.value = d, o.value = "";
        } }, [
          q("strong", d.item.title),
          q("bdi", d.item.code),
          q("span", d.item.isActive && d.item.isSellable ? e("موجودی ", "Stock ") + d.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        v.length > 100 ? q("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const ld = "after", id = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: nd,
  placement: ld
}, Symbol.toStringTag, { value: "Module" })), sd = { id: "ratings" }, od = ["disabled"], ad = { role: "status" }, rd = ["disabled", "onClick"], ud = ["disabled", "onClick"], cd = /* @__PURE__ */ mt({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = M([]), n = M(!1), l = M("");
    async function i(s = "", o = !1) {
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          const a = "/checkout/api/ratings/pending";
          if (s && !(await fetch(a + "/" + s, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: o })
          })).ok)
            throw Error();
          const r = await fetch(a);
          if (!r.ok) throw Error();
          const u = await r.json();
          t.value = u, t.value.length || (l.value = e.t("امتیازی در صف نیست.", "Queue empty."));
        } catch {
          l.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (s, o) => (w(), x("section", sd, [
      h("h2", null, g(e.t("بررسی امتیازها", "Rating moderation")), 1),
      h("button", {
        disabled: n.value,
        onClick: o[0] || (o[0] = (a) => i())
      }, g(e.t("دریافت امتیازها", "Load pending ratings")), 9, od),
      h("p", ad, g(l.value), 1),
      (w(!0), x(W, null, oe(t.value, (a, r) => (w(), x("div", {
        key: a.id
      }, [
        h("b", null, [
          te(g(a.kind === "seller" ? e.t("فروشگاه", "Store") : a.kind === "product" ? e.t("کالا", "Product") : a.kind) + " · ", 1),
          h("bdi", null, g(a.key), 1),
          te(" · " + g("★".repeat(a.stars)), 1)
        ]),
        h("button", {
          disabled: n.value,
          onClick: (u) => i(a.id, !0)
        }, g(e.t("انتشار", "Publish")), 9, rd),
        h("button", {
          disabled: n.value,
          onClick: (u) => i(a.id, !1)
        }, g(e.t("رد", "Decline")), 9, ud)
      ]))), 128))
    ]));
  }
}), dd = (e) => () => q(cd, { t: e }), fd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dd
}, Symbol.toStringTag, { value: "Module" })), vd = { id: "reviews" }, hd = ["disabled"], md = { role: "status" }, pd = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, gd = ["disabled", "onClick"], bd = ["disabled", "onClick"], yd = /* @__PURE__ */ mt({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = M([]), n = M([]), l = M(!1), i = M("");
    async function s(o = "", a = !1) {
      if (!l.value) {
        l.value = !0, i.value = "";
        try {
          const r = "/checkout/api/moderation";
          if (o && !(await fetch(r + "/" + o, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: a })
          })).ok)
            throw Error();
          const u = await fetch(r);
          if (!u.ok) throw Error();
          const c = await u.json();
          t.value = c.reviews, n.value = c.items, t.value.length || (i.value = e.t("صف بررسی خالی است.", "Queue empty."));
        } catch {
          i.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          l.value = !1;
        }
      }
    }
    return (o, a) => (w(), x("section", vd, [
      h("h2", null, g(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      h("button", {
        disabled: l.value,
        onClick: a[0] || (a[0] = (r) => s())
      }, g(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, hd),
      h("p", md, g(i.value), 1),
      (w(!0), x(W, null, oe(t.value, (r, u) => {
        var c, v;
        return w(), x("div", {
          key: r.id
        }, [
          h("b", null, g((c = n.value[u]) == null ? void 0 : c.name) + " · " + g((v = n.value[u]) == null ? void 0 : v.code), 1),
          h("p", pd, g(r.text), 1),
          h("button", {
            disabled: l.value,
            onClick: (d) => s(r.id, !0)
          }, g(e.t("انتشار", "Publish")), 9, gd),
          h("button", {
            disabled: l.value,
            onClick: (d) => s(r.id, !1)
          }, g(e.t("رد", "Decline")), 9, bd)
        ]);
      }), 128))
    ]));
  }
}), kd = (e) => () => q(yd, { t: e }), wd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: kd
}, Symbol.toStringTag, { value: "Module" })), xd = ["disabled", "aria-pressed", "onClick"], Sd = {
  key: 0,
  role: "alert"
}, Cd = {
  key: 1,
  role: "status"
}, $d = ["inert"], Td = ["aria-pressed", "onClick"], Pd = { key: 0 }, Vd = { value: "" }, Ed = ["disabled", "value"], Ad = {
  key: 1,
  class: "pair"
}, Md = {
  key: 0,
  class: "tax-asset"
}, Od = {
  key: 1,
  class: "tax-asset"
}, Ud = ["value"], Id = { key: 0 }, Rd = { key: 1 }, Dd = ["aria-pressed", "onClick"], Fd = { key: 0 }, _d = ["value"], jd = { key: 0 }, Nd = { key: 1 }, Ld = ["value"], Bd = ["onUpdate:modelValue"], Hd = ["value"], Kd = ["onUpdate:modelValue", "inputmode"], qd = /* @__PURE__ */ mt({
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
    ], l = M("category"), i = M([]), s = M([]), o = M(), a = M(""), r = M(!1), u = M(""), c = M(""), v = M(!1), d = M([]), k = M(), C = M(), R = M(""), j = M(""), D = we(() => {
      const _ = [];
      function A(b, m) {
        for (const y of b) {
          const T = m + y.name;
          _.push({ id: y.id, name: T }), A(y.children || [], T + " / ");
        }
      }
      return A(s.value, ""), _;
    }), z = we(() => i.value.filter((_) => _.kind === "brand")), H = we(() => i.value.filter((_) => _.kind === "attribute")), F = we(
      () => l.value === "category" ? D.value : l.value === "brand" ? z.value : H.value
    );
    async function Y(_, A = "GET", b) {
      const m = await fetch("/api/v1/catalog/" + _, {
        method: A,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(b),
        cache: "no-store"
      });
      if (!m.ok) throw m.status;
      if (m.status !== 204) return m.json();
    }
    async function ne(_) {
      if (!r.value) {
        r.value = !0, u.value = "", c.value = "";
        try {
          await _();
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
          r.value = !1;
        }
      }
    }
    async function Q() {
      const _ = await Y("taxonomy");
      i.value = _.terms, s.value = _.tree, v.value = !0;
    }
    function se(_ = "") {
      var b;
      const A = i.value.find((m) => m.id === _);
      o.value = A ? { ...A, parent: A.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, a.value = ((b = A == null ? void 0 : A.options) == null ? void 0 : b.join(`
`)) || "";
    }
    function de(_) {
      ne(async () => {
        l.value = _, o.value = void 0, k.value = void 0, C.value = void 0, await Q(), _ === "group" && await $("");
      });
    }
    function ge() {
      ne(async () => {
        const _ = { ...o.value };
        _.kind === "attribute" && (_.options = _.type === "choice" ? a.value.split(/\r?\n/).map((A) => A.trim()).filter(Boolean) : []), await Y(_.id ? "terms/" + _.id : "terms", _.id ? "PUT" : "POST", _), o.value = void 0, await Q(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function xe() {
      const _ = o.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + _.name) && ne(async () => {
        await Y("terms/" + _.id, "DELETE", { revision: _.revision }), o.value = void 0, await Q(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function $(_) {
      const A = await Y(
        "groups?" + (_ ? "after=" + _ + "&" : "") + "q=" + encodeURIComponent(R.value)
      );
      d.value = A, j.value = _, k.value = void 0, C.value = void 0;
    }
    function V(_) {
      ne(async () => {
        const A = await Y("groups/" + _.id);
        k.value = _, C.value = A;
      });
    }
    function I() {
      ne(async () => {
        const _ = C.value, A = Object.fromEntries(
          Object.entries(_.values).filter(([, b]) => b == null ? void 0 : b.trim())
        );
        await Y("groups/" + k.value.id, "PUT", {
          ..._,
          values: A,
          primary: _.categories.length === 1 ? _.categories[0] : _.categories.length ? _.primary : ""
        }), _.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (_, A) => (w(), x("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: A[18] || (A[18] = (b) => {
        b.target.open && !v.value && de("category");
      })
    }, [
      h("summary", null, g(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      h("nav", null, [
        (w(), x(W, null, oe(t, ([b, m]) => h("button", {
          key: b,
          type: "button",
          disabled: r.value,
          "aria-pressed": l.value === b,
          onClick: (y) => de(b)
        }, g(m), 9, xd)), 64))
      ]),
      c.value ? (w(), x("p", Sd, g(c.value), 1)) : J("", !0),
      u.value ? (w(), x("p", Cd, g(u.value), 1)) : J("", !0),
      v.value ? (w(), x("div", {
        key: 2,
        class: "tax-grid",
        inert: r.value
      }, [
        l.value !== "group" ? (w(), x(W, { key: 0 }, [
          h("div", null, [
            h("button", {
              type: "button",
              onClick: A[0] || (A[0] = (b) => se())
            }, g(e.t("افزودن", "Add")), 1),
            h("ul", null, [
              (w(!0), x(W, null, oe(F.value, (b) => {
                var m;
                return w(), x("li", {
                  key: b.id
                }, [
                  h("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": b.id === ((m = o.value) == null ? void 0 : m.id),
                    onClick: (y) => se(b.id)
                  }, g(b.name), 9, Td)
                ]);
              }), 128))
            ])
          ]),
          o.value ? (w(), x("form", {
            key: o.value.id,
            onSubmit: $e(ge, ["prevent"])
          }, [
            ce(qe, {
              modelValue: o.value.name,
              "onUpdate:modelValue": A[1] || (A[1] = (b) => o.value.name = b),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            ce(qe, {
              modelValue: o.value.slug,
              "onUpdate:modelValue": A[2] || (A[2] = (b) => o.value.slug = b),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            ce(qe, {
              modelValue: o.value.position,
              "onUpdate:modelValue": A[3] || (A[3] = (b) => o.value.position = b),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            l.value === "category" ? (w(), x("label", Pd, [
              te(g(e.t("والد", "Parent")), 1),
              ie(h("select", {
                "onUpdate:modelValue": A[4] || (A[4] = (b) => o.value.parent = b)
              }, [
                h("option", Vd, g(e.t("ریشه", "Root")), 1),
                (w(!0), x(W, null, oe(D.value, (b) => (w(), x("option", {
                  key: b.id,
                  disabled: b.id === o.value.id,
                  value: b.id
                }, g(b.name), 9, Ed))), 128))
              ], 512), [
                [Ee, o.value.parent]
              ])
            ])) : J("", !0),
            l.value !== "attribute" ? (w(), x("div", Ad, [
              ce(qe, {
                modelValue: o.value.image,
                "onUpdate:modelValue": A[5] || (A[5] = (b) => o.value.image = b),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              ce(qe, {
                modelValue: o.value.icon,
                "onUpdate:modelValue": A[6] || (A[6] = (b) => o.value.icon = b),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              ce(Kn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: A[7] || (A[7] = (b) => {
                  o.value && (o.value.image = b);
                })
              }, null, 8, ["t", "label"]),
              ce(Kn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: A[8] || (A[8] = (b) => {
                  o.value && (o.value.icon = b);
                })
              }, null, 8, ["t", "label"]),
              o.value.image ? (w(), x("small", Md, "media/taxonomy/" + g(o.value.image) + ".webp", 1)) : J("", !0),
              o.value.icon ? (w(), x("small", Od, "media/icons/" + g(o.value.icon) + ".webp", 1)) : J("", !0)
            ])) : (w(), x(W, { key: 2 }, [
              h("label", null, [
                te(g(e.t("نوع مقدار", "Value type")), 1),
                ie(h("select", {
                  "onUpdate:modelValue": A[9] || (A[9] = (b) => o.value.type = b)
                }, [
                  (w(), x(W, null, oe(n, ([b, m]) => h("option", {
                    key: b,
                    value: b
                  }, g(m), 9, Ud)), 64))
                ], 512), [
                  [Ee, o.value.type]
                ])
              ]),
              o.value.type === "choice" ? (w(), x("label", Id, [
                te(g(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                ie(h("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": A[10] || (A[10] = (b) => a.value = b)
                }, null, 512), [
                  [Se, a.value]
                ])
              ])) : J("", !0)
            ], 64)),
            h("button", null, g(e.t("ذخیره", "Save")), 1),
            o.value.id ? (w(), x("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: xe
            }, g(e.t("حذف", "Delete")), 1)) : J("", !0)
          ], 32)) : (w(), x("p", Rd, g(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (w(), x(W, { key: 1 }, [
          h("div", null, [
            h("form", {
              class: "tax-search",
              onSubmit: A[12] || (A[12] = $e((b) => ne(() => $("")), ["prevent"]))
            }, [
              ce(qe, {
                modelValue: R.value,
                "onUpdate:modelValue": A[11] || (A[11] = (b) => R.value = b),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              h("button", null, g(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            h("ul", null, [
              (w(!0), x(W, null, oe(d.value, (b) => {
                var m;
                return w(), x("li", {
                  key: b.id
                }, [
                  h("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": b.id === ((m = k.value) == null ? void 0 : m.id),
                    onClick: (y) => V(b)
                  }, g(b.name) + " · " + g(b.id), 9, Dd)
                ]);
              }), 128))
            ]),
            d.value.length ? J("", !0) : (w(), x("p", Fd, g(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            j.value ? (w(), x("button", {
              key: 1,
              class: "link",
              onClick: A[13] || (A[13] = (b) => ne(() => $("")))
            }, g(e.t("از ابتدا", "First page")), 1)) : J("", !0),
            d.value.length === 50 ? (w(), x("button", {
              key: 2,
              onClick: A[14] || (A[14] = (b) => ne(() => $(d.value.at(-1).id)))
            }, g(e.t("ادامه", "More")), 1)) : J("", !0)
          ]),
          C.value && k.value ? (w(), x("form", {
            key: 0,
            onSubmit: $e(I, ["prevent"])
          }, [
            h("h2", null, g(k.value.name), 1),
            h("label", null, [
              te(g(e.t("برند", "Brand")), 1),
              ie(h("select", {
                "onUpdate:modelValue": A[15] || (A[15] = (b) => C.value.brand = b)
              }, [
                A[19] || (A[19] = h("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(z.value, (b) => (w(), x("option", {
                  key: b.id,
                  value: b.id
                }, g(b.name), 9, _d))), 128))
              ], 512), [
                [Ee, C.value.brand]
              ])
            ]),
            D.value.length ? (w(), x("fieldset", jd, [
              h("legend", null, g(e.t("دسته‌ها", "Categories")), 1),
              (w(!0), x(W, null, oe(D.value, (b) => (w(), wt(Mn, {
                key: b.id,
                value: b.id,
                modelValue: C.value.categories,
                "onUpdate:modelValue": A[16] || (A[16] = (m) => C.value.categories = m)
              }, {
                default: Pt(() => [
                  te(g(b.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : J("", !0),
            C.value.categories.length > 1 ? (w(), x("label", Nd, [
              te(g(e.t("دستهٔ اصلی", "Primary category")), 1),
              ie(h("select", {
                required: "",
                "onUpdate:modelValue": A[17] || (A[17] = (b) => C.value.primary = b)
              }, [
                (w(!0), x(W, null, oe(D.value.filter(
                  (b) => C.value.categories.includes(b.id)
                ), (b) => (w(), x("option", {
                  key: b.id,
                  value: b.id
                }, g(b.name), 9, Ld))), 128))
              ], 512), [
                [Ee, C.value.primary]
              ])
            ])) : J("", !0),
            (w(!0), x(W, null, oe(H.value, (b) => (w(), x("label", {
              key: b.id
            }, [
              te(g(b.name) + " ", 1),
              b.type === "choice" || b.type === "boolean" ? ie((w(), x("select", {
                key: 0,
                "onUpdate:modelValue": (m) => C.value.values[b.id] = m
              }, [
                A[20] || (A[20] = h("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(b.type === "choice" ? b.options : ["true", "false"], (m) => (w(), x("option", {
                  key: m,
                  value: m
                }, g(b.type === "boolean" ? m === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : m), 9, Hd))), 128))
              ], 8, Bd)), [
                [Ee, C.value.values[b.id]]
              ]) : ie((w(), x("input", {
                key: 1,
                "onUpdate:modelValue": (m) => C.value.values[b.id] = m,
                inputmode: b.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, Kd)), [
                [Se, C.value.values[b.id]]
              ])
            ]))), 128)),
            h("button", null, g(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : J("", !0)
        ], 64))
      ], 8, $d)) : J("", !0)
    ], 32));
  }
}), Wd = (e) => () => q(qd, { t: e }), zd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wd
}, Symbol.toStringTag, { value: "Module" })), Jd = { class: "home-editor" }, Gd = ["disabled"], Xd = ["onUpdate:modelValue"], Yd = ["onUpdate:modelValue"], Zd = { key: 0 }, Qd = ["onUpdate:modelValue", "required"], ef = { value: "" }, tf = ["value"], nf = ["value"], lf = ["disabled", "onClick"], sf = ["disabled", "onClick"], of = ["onClick"], af = ["disabled", "onClick"], rf = ["onClick"], uf = ["value"], cf = ["disabled"], df = { role: "status" }, ff = ["disabled"], Wi = "/api/v1/themes/home", vf = /* @__PURE__ */ mt({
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
    }, n = M(), l = M([]), i = M("banner"), s = M(""), o = M(!1);
    async function a() {
      o.value = !0;
      try {
        const [c, v] = await Promise.all([
          fetch(Wi),
          fetch("/api/v1/content")
        ]);
        if (!c.ok || !v.ok) throw Error();
        n.value = await c.json(), l.value = await v.json(), s.value = "";
      } catch {
        s.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        o.value = !1;
      }
    }
    async function r() {
      o.value = !0;
      try {
        const c = await fetch(Wi, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(n.value)
        });
        if (c.status === 409) {
          s.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!c.ok || !n.value) throw Error();
        n.value.revision++, s.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        s.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        o.value = !1;
      }
    }
    function u(c, v) {
      const d = n.value.sections;
      d.splice(c + v, 0, d.splice(c, 1)[0]);
    }
    return pn(a), (c, v) => (w(), x("details", Jd, [
      h("summary", null, g(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      h("p", null, g(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (w(), x("form", {
        key: 0,
        onSubmit: $e(r, ["prevent"])
      }, [
        h("fieldset", { disabled: o.value }, [
          (w(!0), x(W, null, oe(n.value.sections, (d, k) => (w(), x("div", {
            key: k,
            class: "section-row"
          }, [
            h("strong", null, g(k + 1) + " · " + g(t[d.kind]), 1),
            h("label", null, [
              te(g(e.t("عنوان دلخواه", "Heading")), 1),
              ie(h("input", {
                "onUpdate:modelValue": (C) => d.heading = C,
                maxlength: "90"
              }, null, 8, Xd), [
                [Se, d.heading]
              ])
            ]),
            h("label", null, [
              te(g(d.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ie(h("input", {
                type: "number",
                "onUpdate:modelValue": (C) => d.limit = C,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Yd), [
                [
                  Se,
                  d.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(d.kind) ? (w(), x("label", Zd, [
              te(g(e.t("منبع", "Source")) + " ", 1),
              ie(h("select", {
                "onUpdate:modelValue": (C) => d.target = C,
                required: d.kind === "showcase"
              }, [
                h("option", ef, g(d.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (w(!0), x(W, null, oe(l.value.filter(
                  (C) => C.kind === (d.kind === "showcase" ? "collection" : d.kind)
                ), (C) => (w(), x("option", {
                  key: C.id,
                  value: C.id
                }, g(C.title), 9, tf))), 128)),
                d.target && !l.value.some((C) => C.id === d.target) ? (w(), x("option", {
                  key: 0,
                  value: d.target,
                  disabled: ""
                }, g(e.t("حذف شده", "Deleted")), 9, nf)) : J("", !0)
              ], 8, Qd), [
                [Ee, d.target]
              ])
            ])) : J("", !0),
            h("nav", null, [
              h("button", {
                class: "link",
                type: "button",
                disabled: !k,
                onClick: (C) => u(k, -1)
              }, g(e.t("بالاتر", "Up")), 9, lf),
              h("button", {
                class: "link",
                type: "button",
                disabled: k === n.value.sections.length - 1,
                onClick: (C) => u(k, 1)
              }, g(e.t("پایین‌تر", "Down")), 9, sf),
              d.kind !== "products" ? (w(), x(W, { key: 0 }, [
                h("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => d.hidden = !d.hidden
                }, g(d.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, of),
                h("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (C) => n.value.sections.splice(k + 1, 0, { ...d })
                }, g(e.t("تکثیر", "Duplicate")), 9, af),
                h("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => n.value.sections.splice(k, 1)
                }, g(e.t("حذف", "Delete")), 9, rf)
              ], 64)) : J("", !0)
            ])
          ]))), 128)),
          h("label", null, [
            te(g(e.t("بخش جدید", "New section")), 1),
            ie(h("select", {
              "onUpdate:modelValue": v[0] || (v[0] = (d) => i.value = d)
            }, [
              (w(!0), x(W, null, oe(Object.keys(t).filter((d) => d !== "products"), (d) => (w(), x("option", {
                key: d,
                value: d
              }, g(t[d]), 9, uf))), 128))
            ], 512), [
              [Ee, i.value]
            ])
          ]),
          h("nav", null, [
            h("button", {
              type: "button",
              class: "link",
              disabled: n.value.sections.length >= 16,
              onClick: v[1] || (v[1] = (d) => n.value.sections.push({
                kind: i.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, g(e.t("افزودن بخش", "Add section")), 9, cf),
            h("button", null, g(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Gd)
      ], 32)) : J("", !0),
      h("p", df, g(s.value), 1),
      h("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: a
      }, g(e.t("بازخوانی", "Reload")), 9, ff)
    ]));
  }
}), hf = { class: "theme-panel" }, mf = ["disabled"], pf = { role: "status" }, gf = { key: 0 }, bf = ["href"], yf = ["disabled"], kf = ["disabled", "onClick"], zi = "/api/v1/themes", wf = /* @__PURE__ */ mt({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = M(), n = M(!1), l = M(""), i = M(), s = we(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function o() {
      const u = await fetch(zi);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function a(u, c) {
      var v;
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          if (u !== void 0) {
            const d = await fetch(zi + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (v = t.value) == null ? void 0 : v.revision })
            });
            if (d.status === 409)
              l.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (d.status === 400 || d.status === 413)
              l.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (d.ok) l.value = c ? e.t(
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
    function r() {
      var c, v;
      const u = (v = (c = i.value) == null ? void 0 : c.files) == null ? void 0 : v[0];
      u && a("", u);
    }
    return pn(() => a()), (u, c) => (w(), x("div", hf, [
      ce(vf, { t: e.t }, null, 8, ["t"]),
      h("form", {
        onSubmit: $e(r, ["prevent"])
      }, [
        h("label", null, [
          te(g(e.t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB"
          )), 1),
          h("input", {
            ref_key: "upload",
            ref: i,
            type: "file",
            accept: ".zip",
            required: ""
          }, null, 512)
        ]),
        h("button", { disabled: n.value }, g(e.t("نصب قالب", "Install theme")), 9, mf)
      ], 32),
      h("p", pf, g(l.value), 1),
      t.value ? (w(!0), x(W, { key: 0 }, oe(s.value, (v) => (w(), x("div", {
        class: "theme-version",
        key: v.id
      }, [
        h("strong", null, [
          h("bdi", null, g(v.name), 1),
          c[2] || (c[2] = te()),
          h("bdi", null, g(v.version), 1)
        ]),
        t.value.active === v.id ? (w(), x("small", gf, g(e.t("فعال", "Active")), 1)) : J("", !0),
        h("a", {
          href: "/?theme_preview=" + v.id,
          target: "_blank",
          rel: "noopener"
        }, g(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, bf),
        t.value.previous === v.id ? (w(), x("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: c[0] || (c[0] = (d) => a("/rollback"))
        }, g(e.t("بازگشت به این نسخه", "Restore this version")), 9, yf)) : t.value.active !== v.id ? (w(), x("button", {
          key: 2,
          disabled: n.value,
          onClick: (d) => a("/" + v.id + "/activate")
        }, g(e.t("فعال‌سازی", "Activate")), 9, kf)) : J("", !0)
      ]))), 128)) : n.value ? J("", !0) : (w(), x("button", {
        key: 1,
        onClick: c[1] || (c[1] = (v) => a())
      }, g(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), xf = (e) => {
  const t = M(!1);
  return () => q("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("قالب فروشگاه", "Themes")),
    t.value ? q(wf, { t: e }) : null
  ]);
}, Sf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xf
}, Symbol.toStringTag, { value: "Module" })), Cf = /* @__PURE__ */ Object.assign({ "./pages/content.ts": Fc, "./pages/library.ts": jc, "./pages/locations.ts": Qc, "./pages/navigation.ts": td, "./pages/products.ts": id, "./pages/ratings.ts": fd, "./pages/reviews.ts": wd, "./pages/taxonomy.ts": zd, "./pages/themes.ts": Sf });
function $f(e, t) {
  const n = [], l = [];
  for (const i of e) {
    const s = Cf["./pages/" + i + ".ts"];
    if (!s) continue;
    (s.placement === "after" ? l : n).push(s.default(t));
  }
  return { before: n, after: l };
}
const { mode: uo, unit: Tf, name: Pf } = document.body.dataset, Tt = uo === "setup", et = uo === "admin", Dl = M(document.documentElement.lang), ue = (e, t) => Dl.value === "fa" ? e : t, on = M(""), qn = M(!1), co = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Ot = M([co()]), Wn = M(Tf || "IRT");
function it(e, t, n = "text", l = {}) {
  return q("label", [e, q("input", { name: t, type: n, required: !0, ...l })]);
}
async function zn(e, t) {
  qn.value = !0, on.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (et && n.status === 401) {
      location.reload();
      return;
    }
    on.value = n.status === 429 ? ue("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : et ? ue("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : ue("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    on.value = ue("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    qn.value = !1;
  }
}
function Vf(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (et) {
    const n = Ot.value.map((l, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (Wn.value === "IRT" ? 10 : 1) }));
    return zn("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  zn(Tt ? "/setup" : "/login", Object.fromEntries(t));
}
function wl(e, t, n, l, i) {
  return q("label", [e, q("select", { name: t, value: l, onChange: (s) => i(s.target.value) }, n.map(([s, o]) => q("option", { value: s }, o)))]);
}
const Ef = () => Wn.value === "IRT" ? ue("تومان", "Toman") : ue("ریال", "Rial");
var Gi, Xi;
const Fl = new Set((Xi = (Gi = document.getElementById("app")) == null ? void 0 : Gi.dataset.pages) == null ? void 0 : Xi.trim().split(/\s+/));
Dr({ setup() {
  const e = $f(Fl, ue);
  return () => [...e.before.map((t) => t()), et && !Fl.has("products") ? q("button", { type: "button", onClick: () => zn("/logout", {}) }, ue("خروج", "Sign out")) : q("form", { onSubmit: Vf }, [
    q("small", Tt ? "CARVANAK   /   01" : Pf),
    q("h1", et ? ue("افزودن کالا", "New product") : Tt ? ue("فروشگاه‌تان را بسازید", "Create your store") : ue("ورود مدیر", "Admin sign in")),
    ...Tt ? [
      wl(ue("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Dl.value, (t) => {
        Dl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      it(ue("نام فروشگاه", "Store name"), "Name"),
      q("div", { class: "pair" }, [wl(ue("نوع فروشگاه", "Store type"), "Kind", [["physical", ue("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), wl(ue("واحد نمایش", "Display currency"), "Unit", [["IRT", ue("تومان", "Toman")], ["IRR", ue("ریال", "Rial")]], Wn.value, (t) => Wn.value = t)]),
      it(ue("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...et ? [
      it(ue("نام کالا", "Product name"), "Name"),
      ...Ot.value.map((t, n) => q("fieldset", { key: n }, [
        q("legend", ue("قلم ", "Item ") + (n + 1)),
        q("div", { class: "pair" }, [it(ue("رنگ", "Color"), "color" + n, "text", { required: !1 }), it(ue("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        q("div", { class: "pair" }, [it(ue("قیمت", "Price") + " (" + Ef() + ")", "price" + n, "number", { min: 1 }), it(ue("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      q("button", { type: "button", class: "link", disabled: Ot.value.length >= 100, onClick: () => Ot.value.push(co()) }, ue("+ افزودن تنوع", "+ Add variant")),
      Ot.value.length > 1 ? q("button", { type: "button", class: "link", onClick: () => Ot.value.pop() }, ue("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [it(ue("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), it(Tt ? ue("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : ue("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Tt ? "new-password" : "current-password" })],
    on.value ? q("span", { role: "alert" }, on.value) : null,
    q("button", { disabled: qn.value }, qn.value ? "…" : et ? ue("انتشار کالا", "Publish product") : Tt ? ue("ساخت فروشگاه", "Create store") : ue("ورود", "Sign in")),
    et ? q("button", { class: "link", type: "button", onClick: () => zn("/logout", {}) }, ue("خروج", "Sign out")) : null
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Ji() {
  const e = location.hash.slice(1);
  if (!et || !Fl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
et && (Ji(), window.addEventListener("hashchange", Ji));
