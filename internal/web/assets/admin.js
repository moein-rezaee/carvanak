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
const fe = {}, Ut = [], et = () => {
}, Yi = () => !1, zn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), jl = (e) => e.startsWith("onUpdate:"), Pe = Object.assign, Nl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, vo = Object.prototype.hasOwnProperty, ve = (e, t) => vo.call(e, t), J = Array.isArray, It = (e) => hn(e) === "[object Map]", Ht = (e) => hn(e) === "[object Set]", ci = (e) => hn(e) === "[object Date]", ne = (e) => typeof e == "function", Ce = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", pe = (e) => e !== null && typeof e == "object", Xi = (e) => (pe(e) || ne(e)) && ne(e.then) && ne(e.catch), Zi = Object.prototype.toString, hn = (e) => Zi.call(e), mo = (e) => hn(e).slice(8, -1), Qi = (e) => hn(e) === "[object Object]", _l = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ Fl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Gn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, po = /-\w/g, ct = Gn(
  (e) => e.replace(po, (t) => t.slice(1).toUpperCase())
), go = /\B([A-Z])/g, vt = Gn(
  (e) => e.replace(go, "-$1").toLowerCase()
), es = Gn((e) => e.charAt(0).toUpperCase() + e.slice(1)), al = Gn(
  (e) => e ? `on${es(e)}` : ""
), Ne = (e, t) => !Object.is(e, t), Tn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, ts = (e, t, n, l = !1) => {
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
let di;
const Jn = () => di || (di = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ll(e) {
  if (J(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], i = Ce(l) ? xo(l) : Ll(l);
      if (i)
        for (const s in i)
          t[s] = i[s];
    }
    return t;
  } else if (Ce(e) || pe(e))
    return e;
}
const bo = /;(?![^(]*\))/g, yo = /:([^]+)/, ko = /\/\*[^]*?\*\//g;
function xo(e) {
  const t = {};
  return e.replace(ko, "").split(bo).forEach((n) => {
    if (n) {
      const l = n.split(yo);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function vn(e) {
  let t = "";
  if (Ce(e))
    t = e;
  else if (J(e))
    for (let n = 0; n < e.length; n++) {
      const l = vn(e[n]);
      l && (t += l + " ");
    }
  else if (pe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const wo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", So = /* @__PURE__ */ Fl(wo);
function ns(e) {
  return !!e || e === "";
}
function Co(e, t) {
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
    return n && l ? Co(e, t) : !1;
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
const ls = (e) => !!(e && e.__v_isRef === !0), y = (e) => Ce(e) ? e : e == null ? "" : J(e) || pe(e) && (e.toString === Zi || !ne(e.toString)) ? ls(e) ? y(e.value) : JSON.stringify(e, is, 2) : String(e), is = (e, t) => ls(t) ? is(e, t.value) : It(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, i], s) => (n[ul(l, s) + " =>"] = i, n),
    {}
  )
} : Ht(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ul(n))
} : ze(t) ? ul(t) : pe(t) && !J(t) && !Qi(t) ? String(t) : t, ul = (e, t = "") => {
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
const cl = /* @__PURE__ */ new WeakSet();
class ss {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, je && je.active && je.effects.push(this);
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || rs(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, fi(this), as(this);
    const t = ye, n = We;
    ye = this, We = !0;
    try {
      return this.fn();
    } finally {
      us(this), ye = t, We = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ql(t);
      this.deps = this.depsTail = void 0, fi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? cl.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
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
let os = 0, Qt, en;
function rs(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = en, en = e;
    return;
  }
  e.next = Qt, Qt = e;
}
function Hl() {
  os++;
}
function Kl() {
  if (--os > 0)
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
function as(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function us(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const i = l.prevDep;
    l.version === -1 ? (l === n && (n = i), ql(l), Po(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = i;
  }
  e.deps = t, e.depsTail = n;
}
function xl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (cs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function cs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rn) || (e.globalVersion = rn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !xl(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ye, l = We;
  ye = e, We = !0;
  try {
    as(e);
    const i = e.fn(e._value);
    (t.version === 0 || Ne(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ye = n, We = l, us(e), e.flags &= -3;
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
function Po(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let We = !0;
const ds = [];
function dt() {
  ds.push(We), We = !1;
}
function ft() {
  const e = ds.pop();
  We = e === void 0 ? !0 : e;
}
function fi(e) {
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
let rn = 0;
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
      n = this.activeLink = new Vo(ye, this), ye.deps ? (n.prevDep = ye.depsTail, ye.depsTail.nextDep = n, ye.depsTail = n) : ye.deps = ye.depsTail = n, fs(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = ye.depsTail, n.nextDep = void 0, ye.depsTail.nextDep = n, ye.depsTail = n, ye.deps === n && (ye.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, rn++, this.notify(t);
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
), an = Symbol(
  ""
);
function Ve(e, t, n) {
  if (We && ye) {
    let l = wl.get(e);
    l || wl.set(e, l = /* @__PURE__ */ new Map());
    let i = l.get(n);
    i || (l.set(n, i = new Yn()), i.map = l, i.key = n), i.track();
  }
}
function st(e, t, n, l, i, s) {
  const o = wl.get(e);
  if (!o) {
    rn++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (Hl(), t === "clear")
    o.forEach(r);
  else {
    const a = J(e), u = a && _l(n);
    if (a && n === "length") {
      const c = Number(l);
      o.forEach((v, f) => {
        (f === "length" || f === an || !ze(f) && f >= c) && r(v);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), u && r(o.get(an)), t) {
        case "add":
          a ? u && r(o.get("length")) : (r(o.get(Pt)), It(e) && r(o.get(Sl)));
          break;
        case "delete":
          a || (r(o.get(Pt)), It(e) && r(o.get(Sl)));
          break;
        case "set":
          It(e) && r(o.get(Pt));
          break;
      }
  }
  Kl();
}
function At(e) {
  const t = he(e);
  return t === e ? t : (Ve(t, "iterate", an), He(e) ? t : t.map($e));
}
function Xn(e) {
  return Ve(e = he(e), "iterate", an), e;
}
const Ao = {
  __proto__: null,
  [Symbol.iterator]() {
    return dl(this, Symbol.iterator, $e);
  },
  concat(...e) {
    return At(this).concat(
      ...e.map((t) => J(t) ? At(t) : t)
    );
  },
  entries() {
    return dl(this, "entries", (e) => (e[1] = $e(e[1]), e));
  },
  every(e, t) {
    return nt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return nt(this, "filter", e, t, (n) => n.map($e), arguments);
  },
  find(e, t) {
    return nt(this, "find", e, t, $e, arguments);
  },
  findIndex(e, t) {
    return nt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return nt(this, "findLast", e, t, $e, arguments);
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
    return At(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return fl(this, "lastIndexOf", e);
  },
  map(e, t) {
    return nt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Gt(this, "pop");
  },
  push(...e) {
    return Gt(this, "push", e);
  },
  reduce(e, ...t) {
    return hi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return hi(this, "reduceRight", e, t);
  },
  shift() {
    return Gt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return nt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Gt(this, "splice", e);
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
    return Gt(this, "unshift", e);
  },
  values() {
    return dl(this, "values", $e);
  }
};
function dl(e, t, n) {
  const l = Xn(e), i = l[t]();
  return l !== e && !He(e) && (i._next = i.next, i.next = () => {
    const s = i._next();
    return s.done || (s.value = n(s.value)), s;
  }), i;
}
const Eo = Array.prototype;
function nt(e, t, n, l, i, s) {
  const o = Xn(e), r = o !== e && !He(e), a = o[t];
  if (a !== Eo[t]) {
    const v = a.apply(e, s);
    return r ? $e(v) : v;
  }
  let u = n;
  o !== e && (r ? u = function(v, f) {
    return n.call(this, $e(v), f, e);
  } : n.length > 2 && (u = function(v, f) {
    return n.call(this, v, f, e);
  }));
  const c = a.call(o, u, l);
  return r && i ? i(c) : c;
}
function hi(e, t, n, l) {
  const i = Xn(e);
  let s = n;
  return i !== e && (He(e) ? n.length > 3 && (s = function(o, r, a) {
    return n.call(this, o, r, a, e);
  }) : s = function(o, r, a) {
    return n.call(this, o, $e(r), a, e);
  }), i[t](s, ...l);
}
function fl(e, t, n) {
  const l = he(e);
  Ve(l, "iterate", an);
  const i = l[t](...n);
  return (i === -1 || i === !1) && Jl(n[0]) ? (n[0] = he(n[0]), l[t](...n)) : i;
}
function Gt(e, t, n = []) {
  dt(), Hl();
  const l = he(e)[t].apply(e, n);
  return Kl(), ft(), l;
}
const Mo = /* @__PURE__ */ Fl("__proto__,__v_isRef,__isVue"), hs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function Oo(e) {
  ze(e) || (e = String(e));
  const t = he(this);
  return Ve(t, "has", e), t.hasOwnProperty(e);
}
class vs {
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
      return l === (i ? s ? Bo : bs : s ? gs : ps).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = J(t);
    if (!i) {
      let a;
      if (o && (a = Ao[n]))
        return a;
      if (n === "hasOwnProperty")
        return Oo;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ee(t) ? t : l
    );
    if ((ze(n) ? hs.has(n) : Mo(n)) || (i || Ve(t, "get", n), s))
      return r;
    if (Ee(r)) {
      const a = o && _l(n) ? r : r.value;
      return i && pe(a) ? $l(a) : a;
    }
    return pe(r) ? i ? $l(r) : zl(r) : r;
  }
}
class ms extends vs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, i) {
    let s = t[n];
    if (!this._isShallow) {
      const a = yt(s);
      if (!He(l) && !yt(l) && (s = he(s), l = he(l)), !J(t) && Ee(s) && !Ee(l))
        return a || (s.value = l), !0;
    }
    const o = J(t) && _l(n) ? Number(n) < t.length : ve(t, n), r = Reflect.set(
      t,
      n,
      l,
      Ee(t) ? t : i
    );
    return t === he(i) && (o ? Ne(l, s) && st(t, "set", n, l) : st(t, "add", n, l)), r;
  }
  deleteProperty(t, n) {
    const l = ve(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && l && st(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!ze(n) || !hs.has(n)) && Ve(t, "has", n), l;
  }
  ownKeys(t) {
    return Ve(
      t,
      "iterate",
      J(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Uo extends vs {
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
const Io = /* @__PURE__ */ new ms(), Ro = /* @__PURE__ */ new Uo(), Do = /* @__PURE__ */ new ms(!0);
const Cl = (e) => e, kn = (e) => Reflect.getPrototypeOf(e);
function Fo(e, t, n) {
  return function(...l) {
    const i = this.__v_raw, s = he(i), o = It(s), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, u = i[e](...l), c = n ? Cl : t ? Un : $e;
    return !t && Ve(
      s,
      "iterate",
      a ? Sl : Pt
    ), {
      // iterator protocol
      next() {
        const { value: v, done: f } = u.next();
        return f ? { value: v, done: f } : {
          value: r ? [c(v[0]), c(v[1])] : c(v),
          done: f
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
function jo(e, t) {
  const n = {
    get(i) {
      const s = this.__v_raw, o = he(s), r = he(i);
      e || (Ne(i, r) && Ve(o, "get", i), Ve(o, "get", r));
      const { has: a } = kn(o), u = t ? Cl : e ? Un : $e;
      if (a.call(o, i))
        return u(s.get(i));
      if (a.call(o, r))
        return u(s.get(r));
      s !== o && s.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ve(he(i), "iterate", Pt), i.size;
    },
    has(i) {
      const s = this.__v_raw, o = he(s), r = he(i);
      return e || (Ne(i, r) && Ve(o, "has", i), Ve(o, "has", r)), i === r ? s.has(i) : s.has(i) || s.has(r);
    },
    forEach(i, s) {
      const o = this, r = o.__v_raw, a = he(r), u = t ? Cl : e ? Un : $e;
      return !e && Ve(a, "iterate", Pt), r.forEach((c, v) => i.call(s, u(c), u(v), o));
    }
  };
  return Pe(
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
        return kn(s).has.call(s, i) || (s.add(i), st(s, "add", i, i)), this;
      },
      set(i, s) {
        !t && !He(s) && !yt(s) && (s = he(s));
        const o = he(this), { has: r, get: a } = kn(o);
        let u = r.call(o, i);
        u || (i = he(i), u = r.call(o, i));
        const c = a.call(o, i);
        return o.set(i, s), u ? Ne(s, c) && st(o, "set", i, s) : st(o, "add", i, s), this;
      },
      delete(i) {
        const s = he(this), { has: o, get: r } = kn(s);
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
    n[i] = Fo(i, e, t);
  }), n;
}
function Wl(e, t) {
  const n = jo(e, t);
  return (l, i, s) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? l : Reflect.get(
    ve(n, i) && i in l ? n : l,
    i,
    s
  );
}
const No = {
  get: /* @__PURE__ */ Wl(!1, !1)
}, _o = {
  get: /* @__PURE__ */ Wl(!1, !0)
}, Lo = {
  get: /* @__PURE__ */ Wl(!0, !1)
};
const ps = /* @__PURE__ */ new WeakMap(), gs = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), Bo = /* @__PURE__ */ new WeakMap();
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
function zl(e) {
  return yt(e) ? e : Gl(
    e,
    !1,
    Io,
    No,
    ps
  );
}
function qo(e) {
  return Gl(
    e,
    !1,
    Do,
    _o,
    gs
  );
}
function $l(e) {
  return Gl(
    e,
    !0,
    Ro,
    Lo,
    bs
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
function Wo(e) {
  return !ve(e, "__v_skip") && Object.isExtensible(e) && ts(e, "__v_skip", !0), e;
}
const $e = (e) => pe(e) ? zl(e) : e, Un = (e) => pe(e) ? $l(e) : e;
function Ee(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function _(e) {
  return zo(e, !1);
}
function zo(e, t) {
  return Ee(e) ? e : new Go(e, t);
}
class Go {
  constructor(t, n) {
    this.dep = new Yn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : he(t), this._value = n ? t : $e(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || He(t) || yt(t);
    t = l ? t : he(t), Ne(t, n) && (this._rawValue = t, this._value = l ? t : $e(t), this.dep.trigger());
  }
}
function ke(e) {
  return Ee(e) ? e.value : e;
}
const Jo = {
  get: (e, t, n) => t === "__v_raw" ? e : ke(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const i = e[t];
    return Ee(i) && !Ee(n) ? (i.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function ys(e) {
  return Rt(e) ? e : new Proxy(e, Jo);
}
class Yo {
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
function Xo(e) {
  return new Yo(e);
}
class Zo {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Yn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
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
    return cs(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Qo(e, t, n = !1) {
  let l, i;
  return ne(e) ? l = e : (l = e.get, i = e.set), new Zo(l, i, n);
}
const wn = {}, In = /* @__PURE__ */ new WeakMap();
let Ct;
function er(e, t = !1, n = Ct) {
  if (n) {
    let l = In.get(n);
    l || In.set(n, l = []), l.push(e);
  }
}
function tr(e, t, n = fe) {
  const { immediate: l, deep: i, once: s, scheduler: o, augmentJob: r, call: a } = n, u = (D) => i ? D : He(D) || i === !1 || i === 0 ? ot(D, 1) : ot(D);
  let c, v, f, x, C = !1, I = !1;
  if (Ee(e) ? (v = () => e.value, C = He(e)) : Rt(e) ? (v = () => u(e), C = !0) : J(e) ? (I = !0, C = e.some((D) => Rt(D) || He(D)), v = () => e.map((D) => {
    if (Ee(D))
      return D.value;
    if (Rt(D))
      return u(D);
    if (ne(D))
      return a ? a(D, 2) : D();
  })) : ne(e) ? t ? v = a ? () => a(e, 2) : e : v = () => {
    if (f) {
      dt();
      try {
        f();
      } finally {
        ft();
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
  const j = To(), R = () => {
    c.stop(), j && j.active && Nl(j.effects, c);
  };
  if (s && t) {
    const D = t;
    t = (...Y) => {
      D(...Y), R();
    };
  }
  let W = I ? new Array(e.length).fill(wn) : wn;
  const H = (D) => {
    if (!(!(c.flags & 1) || !c.dirty && !D))
      if (t) {
        const Y = c.run();
        if (i || C || (I ? Y.some((te, Q) => Ne(te, W[Q])) : Ne(Y, W))) {
          f && f();
          const te = Ct;
          Ct = c;
          try {
            const Q = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              W === wn ? void 0 : I && W[0] === wn ? [] : W,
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
  return r && r(H), c = new ss(v), c.scheduler = o ? () => o(H, !1) : H, x = (D) => er(D, !1, c), f = c.onStop = () => {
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
  if (n.set(e, t), t--, Ee(e))
    ot(e.value, t, n);
  else if (J(e))
    for (let l = 0; l < e.length; l++)
      ot(e[l], t, n);
  else if (Ht(e) || It(e))
    e.forEach((l) => {
      ot(l, t, n);
    });
  else if (Qi(e)) {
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
function mn(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (i) {
    Zn(i, t, n);
  }
}
function tt(e, t, n, l) {
  if (ne(e)) {
    const i = mn(e, t, n, l);
    return i && Xi(i) && i.catch((s) => {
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
  const i = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: o } = t && t.appContext.config || fe;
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
      dt(), mn(s, null, 10, [
        e,
        a,
        u
      ]), ft();
      return;
    }
  }
  nr(e, n, i, l, o);
}
function nr(e, t, n, l = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ie = [];
let Ze = -1;
const Dt = [];
let pt = null, Et = 0;
const ks = /* @__PURE__ */ Promise.resolve();
let Rn = null;
function Qn(e) {
  const t = Rn || ks;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function lr(e) {
  let t = Ze + 1, n = Ie.length;
  for (; t < n; ) {
    const l = t + n >>> 1, i = Ie[l], s = un(i);
    s < e || s === e && i.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Yl(e) {
  if (!(e.flags & 1)) {
    const t = un(e), n = Ie[Ie.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= un(n) ? Ie.push(e) : Ie.splice(lr(t), 0, e), e.flags |= 1, xs();
  }
}
function xs() {
  Rn || (Rn = ks.then(Ss));
}
function ir(e) {
  J(e) ? Dt.push(...e) : pt && e.id === -1 ? pt.splice(Et + 1, 0, e) : e.flags & 1 || (Dt.push(e), e.flags |= 1), xs();
}
function vi(e, t, n = Ze + 1) {
  for (; n < Ie.length; n++) {
    const l = Ie[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Ie.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function ws(e) {
  if (Dt.length) {
    const t = [...new Set(Dt)].sort(
      (n, l) => un(n) - un(l)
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
const un = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ss(e) {
  try {
    for (Ze = 0; Ze < Ie.length; Ze++) {
      const t = Ie[Ze];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), mn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ze < Ie.length; Ze++) {
      const t = Ie[Ze];
      t && (t.flags &= -2);
    }
    Ze = -1, Ie.length = 0, ws(), Rn = null, (Ie.length || Dt.length) && Ss();
  }
}
let Ae = null, Cs = null;
function Dn(e) {
  const t = Ae;
  return Ae = e, Cs = e && e.type.__scopeId || null, t;
}
function Tt(e, t = Ae, n) {
  if (!t || e._n)
    return e;
  const l = (...i) => {
    l._d && _n(-1);
    const s = Dn(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Dn(s), l._d && _n(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function se(e, t) {
  if (Ae === null)
    return e;
  const n = il(Ae), l = e.dirs || (e.dirs = []);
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
function wt(e, t, n, l) {
  const i = e.dirs, s = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const r = i[o];
    s && (r.oldValue = s[o].value);
    let a = r.dir[l];
    a && (dt(), tt(a, n, 8, [
      e.el,
      r,
      e,
      t
    ]), ft());
  }
}
const $s = Symbol("_vte"), sr = (e) => e.__isTeleport, tn = (e) => e && (e.disabled || e.disabled === ""), mi = (e) => e && (e.defer || e.defer === ""), pi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, gi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Tl = (e, t) => {
  const n = e && e.to;
  return Ce(n) ? t ? t(n) : null : n;
}, Ts = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, i, s, o, r, a, u) {
    const {
      mc: c,
      pc: v,
      pbc: f,
      o: { insert: x, querySelector: C, createText: I, createComment: j }
    } = u, R = tn(t.props);
    let { shapeFlag: W, children: H, dynamicChildren: D } = t;
    if (e == null) {
      const Y = t.el = I(""), te = t.anchor = I("");
      x(Y, n, l), x(te, n, l);
      const Q = (de, ge) => {
        W & 16 && c(
          H,
          de,
          ge,
          i,
          s,
          o,
          r,
          a
        );
      }, le = () => {
        const de = t.target = Tl(t.props, C), ge = Ps(de, t, I, x);
        de && (o !== "svg" && pi(de) ? o = "svg" : o !== "mathml" && gi(de) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(de), R || (Q(de, ge), Pn(t, !1)));
      };
      R && (Q(n, te), Pn(t, !0)), mi(t.props) ? (t.el.__isMounted = !1, Ue(() => {
        le(), delete t.el.__isMounted;
      }, s)) : le();
    } else {
      if (mi(t.props) && e.el.__isMounted === !1) {
        Ue(() => {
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
      const Y = t.anchor = e.anchor, te = t.target = e.target, Q = t.targetAnchor = e.targetAnchor, le = tn(e.props), de = le ? n : te, ge = le ? Y : Q;
      if (o === "svg" || pi(te) ? o = "svg" : (o === "mathml" || gi(te)) && (o = "mathml"), D ? (f(
        e.dynamicChildren,
        D,
        de,
        i,
        s,
        o,
        r
      ), ti(e, t, !0)) : a || v(
        e,
        t,
        de,
        ge,
        i,
        s,
        o,
        r,
        !1
      ), R)
        le ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Sn(
          t,
          n,
          Y,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const we = t.target = Tl(
          t.props,
          C
        );
        we && Sn(
          t,
          we,
          null,
          u,
          0
        );
      } else le && Sn(
        t,
        te,
        Q,
        u,
        1
      );
      Pn(t, R);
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
      props: f
    } = e;
    if (v && (i(u), i(c)), s && i(a), o & 16) {
      const x = s || !tn(f);
      for (let C = 0; C < r.length; C++) {
        const I = r[C];
        l(
          I,
          t,
          n,
          x,
          !!I.dynamicChildren
        );
      }
    }
  },
  move: Sn,
  hydrate: or
};
function Sn(e, t, n, { o: { insert: l }, m: i }, s = 2) {
  s === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: r, shapeFlag: a, children: u, props: c } = e, v = s === 2;
  if (v && l(o, t, n), (!v || tn(c)) && a & 16)
    for (let f = 0; f < u.length; f++)
      i(
        u[f],
        t,
        n,
        2
      );
  v && l(r, t, n);
}
function or(e, t, n, l, i, s, {
  o: { nextSibling: o, parentNode: r, querySelector: a, insert: u, createText: c }
}, v) {
  function f(I, j, R, W) {
    j.anchor = v(
      o(I),
      j,
      r(I),
      n,
      l,
      i,
      s
    ), j.targetStart = R, j.targetAnchor = W;
  }
  const x = t.target = Tl(
    t.props,
    a
  ), C = tn(t.props);
  if (x) {
    const I = x._lpa || x.firstChild;
    if (t.shapeFlag & 16)
      if (C)
        f(
          e,
          t,
          I,
          I && o(I)
        );
      else {
        t.anchor = o(e);
        let j = I;
        for (; j; ) {
          if (j && j.nodeType === 8) {
            if (j.data === "teleport start anchor")
              t.targetStart = j;
            else if (j.data === "teleport anchor") {
              t.targetAnchor = j, x._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          j = o(j);
        }
        t.targetAnchor || Ps(x, t, c, u), v(
          I && o(I),
          t,
          x,
          n,
          l,
          i,
          s
        );
      }
    Pn(t, C);
  } else C && t.shapeFlag & 16 && f(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const rr = Ts;
function Pn(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, i;
    for (t ? (l = e.el, i = e.anchor) : (l = e.targetStart, i = e.targetAnchor); l && l !== i; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function Ps(e, t, n, l) {
  const i = t.targetStart = n(""), s = t.targetAnchor = n("");
  return i[$s] = s, e && (l(i, e), l(s, e)), s;
}
const ar = Symbol("_leaveCb");
function Xl(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Xl(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Kt(e, t) {
  return ne(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Pe({ name: e.name }, t, { setup: e })
  ) : e;
}
function el() {
  const e = ii();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Vs(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Fn = /* @__PURE__ */ new WeakMap();
function nn(e, t, n, l, i = !1) {
  if (J(e)) {
    e.forEach(
      (C, I) => nn(
        C,
        t && (J(t) ? t[I] : t),
        n,
        l,
        i
      )
    );
    return;
  }
  if (Ft(l) && !i) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && nn(e, t, n, l.component.subTree);
    return;
  }
  const s = l.shapeFlag & 4 ? il(l.component) : l.el, o = i ? null : s, { i: r, r: a } = e, u = t && t.r, c = r.refs === fe ? r.refs = {} : r.refs, v = r.setupState, f = he(v), x = v === fe ? Yi : (C) => ve(f, C);
  if (u != null && u !== a) {
    if (bi(t), Ce(u))
      c[u] = null, x(u) && (v[u] = null);
    else if (Ee(u)) {
      u.value = null;
      const C = t;
      C.k && (c[C.k] = null);
    }
  }
  if (ne(a))
    mn(a, r, 12, [o, c]);
  else {
    const C = Ce(a), I = Ee(a);
    if (C || I) {
      const j = () => {
        if (e.f) {
          const R = C ? x(a) ? v[a] : c[a] : a.value;
          if (i)
            J(R) && Nl(R, s);
          else if (J(R))
            R.includes(s) || R.push(s);
          else if (C)
            c[a] = [s], x(a) && (v[a] = c[a]);
          else {
            const W = [s];
            a.value = W, e.k && (c[e.k] = W);
          }
        } else C ? (c[a] = o, x(a) && (v[a] = o)) : I && (a.value = o, e.k && (c[e.k] = o));
      };
      if (o) {
        const R = () => {
          j(), Fn.delete(e);
        };
        R.id = -1, Fn.set(e, R), Ue(R, n);
      } else
        bi(e), j();
    }
  }
}
function bi(e) {
  const t = Fn.get(e);
  t && (t.flags |= 8, Fn.delete(e));
}
Jn().requestIdleCallback;
Jn().cancelIdleCallback;
const Ft = (e) => !!e.type.__asyncLoader, As = (e) => e.type.__isKeepAlive;
function ur(e, t) {
  Es(e, "a", t);
}
function cr(e, t) {
  Es(e, "da", t);
}
function Es(e, t, n = Re) {
  const l = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (tl(t, l, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      As(i.parent.vnode) && dr(l, t, n, i), i = i.parent;
  }
}
function dr(e, t, n, l) {
  const i = tl(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  Zl(() => {
    Nl(l[t], i);
  }, n);
}
function tl(e, t, n = Re, l = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...o) => {
      dt();
      const r = bn(n), a = tt(t, n, e, o);
      return r(), ft(), a;
    });
    return l ? i.unshift(s) : i.push(s), s;
  }
}
const mt = (e) => (t, n = Re) => {
  (!fn || e === "sp") && tl(e, (...l) => t(...l), n);
}, fr = mt("bm"), pn = mt("m"), hr = mt(
  "bu"
), vr = mt("u"), mr = mt(
  "bum"
), Zl = mt("um"), pr = mt(
  "sp"
), gr = mt("rtg"), br = mt("rtc");
function yr(e, t = Re) {
  tl("ec", e, t);
}
const kr = Symbol.for("v-ndc");
function ae(e, t, n, l) {
  let i;
  const s = n, o = J(e);
  if (o || Ce(e)) {
    const r = o && Rt(e);
    let a = !1, u = !1;
    r && (a = !He(e), u = yt(e), e = Xn(e)), i = new Array(e.length);
    for (let c = 0, v = e.length; c < v; c++)
      i[c] = t(
        a ? u ? Un($e(e[c])) : $e(e[c]) : e[c],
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
function Ms(e, t, n = {}, l, i) {
  if (Ae.ce || Ae.parent && Ft(Ae.parent) && Ae.parent.ce) {
    const u = Object.keys(n).length > 0;
    return k(), kt(
      z,
      null,
      [ue("slot", n, l)],
      u ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), k();
  const o = s && Os(s(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, a = kt(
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
function Os(e) {
  return e.some((t) => dn(t) ? !(t.type === ht || t.type === z && !Os(t.children)) : !0) ? e : null;
}
const Pl = (e) => e ? Xs(e) ? il(e) : Pl(e.parent) : null, ln = (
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
    $parent: (e) => Pl(e.parent),
    $root: (e) => Pl(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Is(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Yl(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Qn.bind(e.proxy)),
    $watch: (e) => Hr.bind(e)
  })
), hl = (e, t) => e !== fe && !e.__isScriptSetup && ve(e, t), xr = {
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
        if (i !== fe && ve(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && ve(u, t)
        )
          return o[t] = 3, s[t];
        if (n !== fe && ve(n, t))
          return o[t] = 4, n[t];
        Vl && (o[t] = 0);
      }
    }
    const c = ln[t];
    let v, f;
    if (c)
      return t === "$attrs" && Ve(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (v = r.__cssModules) && (v = v[t])
    )
      return v;
    if (n !== fe && ve(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      f = a.config.globalProperties, ve(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: i, ctx: s } = e;
    return hl(i, t) ? (i[t] = n, !0) : l !== fe && ve(l, t) ? (l[t] = n, !0) : ve(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: i, propsOptions: s, type: o }
  }, r) {
    let a, u;
    return !!(n[r] || e !== fe && r[0] !== "$" && ve(e, r) || hl(t, r) || (a = s[0]) && ve(a, r) || ve(l, r) || ve(ln, r) || ve(i.config.globalProperties, r) || (u = o.__cssModules) && u[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ve(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function jn(e) {
  return J(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function _t(e, t) {
  return !e || !t ? e || t : J(e) && J(t) ? e.concat(t) : Pe({}, jn(e), jn(t));
}
let Vl = !0;
function wr(e) {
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
    mounted: f,
    beforeUpdate: x,
    updated: C,
    activated: I,
    deactivated: j,
    beforeDestroy: R,
    beforeUnmount: W,
    destroyed: H,
    unmounted: D,
    render: Y,
    renderTracked: te,
    renderTriggered: Q,
    errorCaptured: le,
    serverPrefetch: de,
    // public API
    expose: ge,
    inheritAttrs: we,
    // assets
    components: $,
    directives: V,
    filters: U
  } = t;
  if (u && Sr(u, l, null), o)
    for (const p in o) {
      const h = o[p];
      ne(h) && (l[p] = h.bind(n));
    }
  if (i) {
    const p = i.call(n, n);
    pe(p) && (e.data = zl(p));
  }
  if (Vl = !0, s)
    for (const p in s) {
      const h = s[p], g = ne(h) ? h.bind(n, n) : ne(h.get) ? h.get.bind(n, n) : et, T = !ne(h) && ne(h.set) ? h.set.bind(n) : et, oe = xe({
        get: g,
        set: T
      });
      Object.defineProperty(l, p, {
        enumerable: !0,
        configurable: !0,
        get: () => oe.value,
        set: (Me) => oe.value = Me
      });
    }
  if (r)
    for (const p in r)
      Us(r[p], l, n, p);
  if (a) {
    const p = ne(a) ? a.call(n) : a;
    Reflect.ownKeys(p).forEach((h) => {
      Ar(h, p[h]);
    });
  }
  c && yi(c, e, "c");
  function E(p, h) {
    J(h) ? h.forEach((g) => p(g.bind(n))) : h && p(h.bind(n));
  }
  if (E(fr, v), E(pn, f), E(hr, x), E(vr, C), E(ur, I), E(cr, j), E(yr, le), E(br, te), E(gr, Q), E(mr, W), E(Zl, D), E(pr, de), J(ge))
    if (ge.length) {
      const p = e.exposed || (e.exposed = {});
      ge.forEach((h) => {
        Object.defineProperty(p, h, {
          get: () => n[h],
          set: (g) => n[h] = g,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Y && e.render === et && (e.render = Y), we != null && (e.inheritAttrs = we), $ && (e.components = $), V && (e.directives = V), de && Vs(e);
}
function Sr(e, t, n = et) {
  J(e) && (e = Al(e));
  for (const l in e) {
    const i = e[l];
    let s;
    pe(i) ? "default" in i ? s = Vn(
      i.from || l,
      i.default,
      !0
    ) : s = Vn(i.from || l) : s = Vn(i), Ee(s) ? Object.defineProperty(t, l, {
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
function Us(e, t, n, l) {
  let i = l.includes(".") ? qs(n, l) : () => n[l];
  if (Ce(e)) {
    const s = t[e];
    ne(s) && ut(i, s);
  } else if (ne(e))
    ut(i, e.bind(n));
  else if (pe(e))
    if (J(e))
      e.forEach((s) => Us(s, t, n, l));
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
    (u) => Nn(a, u, o, !0)
  ), Nn(a, t, o)), pe(t) && s.set(t, a), a;
}
function Nn(e, t, n, l = !1) {
  const { mixins: i, extends: s } = t;
  s && Nn(e, s, n, !0), i && i.forEach(
    (o) => Nn(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const r = Cr[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const Cr = {
  data: ki,
  props: xi,
  emits: xi,
  // objects
  methods: Xt,
  computed: Xt,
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
  components: Xt,
  directives: Xt,
  // watch
  watch: Tr,
  // provide / inject
  provide: ki,
  inject: $r
};
function ki(e, t) {
  return t ? e ? function() {
    return Pe(
      ne(e) ? e.call(this, this) : e,
      ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function $r(e, t) {
  return Xt(Al(e), Al(t));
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
function Xt(e, t) {
  return e ? Pe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function xi(e, t) {
  return e ? J(e) && J(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Pe(
    /* @__PURE__ */ Object.create(null),
    jn(e),
    jn(t ?? {})
  ) : t;
}
function Tr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Pe(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = Oe(e[l], t[l]);
  return n;
}
function Rs() {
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
let Pr = 0;
function Vr(e, t) {
  return function(l, i = null) {
    ne(l) || (l = Pe({}, l)), i != null && !pe(i) && (i = null);
    const s = Rs(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const u = s.app = {
      _uid: Pr++,
      _component: l,
      _props: i,
      _container: null,
      _context: s,
      _instance: null,
      version: aa,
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
      mount(c, v, f) {
        if (!a) {
          const x = u._ceVNode || ue(l, i);
          return x.appContext = s, f === !0 ? f = "svg" : f === !1 && (f = void 0), e(x, c, f), a = !0, u._container = c, c.__vue_app__ = u, il(x.component);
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
function Ar(e, t) {
  if (Re) {
    let n = Re.provides;
    const l = Re.parent && Re.parent.provides;
    l === n && (n = Re.provides = Object.create(l)), n[e] = t;
  }
}
function Vn(e, t, n = !1) {
  const l = ii();
  if (l || jt) {
    let i = jt ? jt._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && ne(t) ? t.call(l && l.proxy) : t;
  }
}
const Ds = {}, Fs = () => Object.create(Ds), js = (e) => Object.getPrototypeOf(e) === Ds;
function Er(e, t, n, l = !1) {
  const i = {}, s = Fs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ns(e, t, i, s);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = l ? i : qo(i) : e.type.props ? e.props = i : e.props = s, e.attrs = s;
}
function Mr(e, t, n, l) {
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
        let f = c[v];
        if (nl(e.emitsOptions, f))
          continue;
        const x = t[f];
        if (a)
          if (ve(s, f))
            x !== s[f] && (s[f] = x, u = !0);
          else {
            const C = ct(f);
            i[C] = El(
              a,
              r,
              C,
              x,
              e,
              !1
            );
          }
        else
          x !== s[f] && (s[f] = x, u = !0);
      }
    }
  } else {
    Ns(e, t, i, s) && (u = !0);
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
function Ns(e, t, n, l) {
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
    const a = he(n), u = r || fe;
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
          const c = bn(i);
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
const Or = /* @__PURE__ */ new WeakMap();
function _s(e, t, n = !1) {
  const l = n ? Or : t.propsCache, i = l.get(e);
  if (i)
    return i;
  const s = e.props, o = {}, r = [];
  let a = !1;
  if (!ne(e)) {
    const c = (v) => {
      a = !0;
      const [f, x] = _s(v, t, !0);
      Pe(o, f), x && r.push(...x);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!s && !a)
    return pe(e) && l.set(e, Ut), Ut;
  if (J(s))
    for (let c = 0; c < s.length; c++) {
      const v = ct(s[c]);
      wi(v) && (o[v] = fe);
    }
  else if (s)
    for (const c in s) {
      const v = ct(c);
      if (wi(v)) {
        const f = s[c], x = o[v] = J(f) || ne(f) ? { type: f } : Pe({}, f), C = x.type;
        let I = !1, j = !0;
        if (J(C))
          for (let R = 0; R < C.length; ++R) {
            const W = C[R], H = ne(W) && W.name;
            if (H === "Boolean") {
              I = !0;
              break;
            } else H === "String" && (j = !1);
          }
        else
          I = ne(C) && C.name === "Boolean";
        x[
          0
          /* shouldCast */
        ] = I, x[
          1
          /* shouldCastTrue */
        ] = j, (I || ve(x, "default")) && r.push(v);
      }
    }
  const u = [o, r];
  return pe(e) && l.set(e, u), u;
}
function wi(e) {
  return e[0] !== "$" && !Zt(e);
}
const Ql = (e) => e === "_" || e === "_ctx" || e === "$stable", ei = (e) => J(e) ? e.map(Qe) : [Qe(e)], Ur = (e, t, n) => {
  if (t._n)
    return t;
  const l = Tt((...i) => ei(t(...i)), n);
  return l._c = !1, l;
}, Ls = (e, t, n) => {
  const l = e._ctx;
  for (const i in e) {
    if (Ql(i)) continue;
    const s = e[i];
    if (ne(s))
      t[i] = Ur(i, s, l);
    else if (s != null) {
      const o = ei(s);
      t[i] = () => o;
    }
  }
}, Bs = (e, t) => {
  const n = ei(t);
  e.slots.default = () => n;
}, Hs = (e, t, n) => {
  for (const l in t)
    (n || !Ql(l)) && (e[l] = t[l]);
}, Ir = (e, t, n) => {
  const l = e.slots = Fs();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (Hs(l, t, n), n && ts(l, "_", i, !0)) : Ls(t, l);
  } else t && Bs(e, t);
}, Rr = (e, t, n) => {
  const { vnode: l, slots: i } = e;
  let s = !0, o = fe;
  if (l.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? s = !1 : Hs(i, t, n) : (s = !t.$stable, Ls(t, i)), o = t;
  } else t && (Bs(e, t), o = { default: 1 });
  if (s)
    for (const r in i)
      !Ql(r) && o[r] == null && delete i[r];
}, Ue = Yr;
function Dr(e) {
  return Fr(e);
}
function Fr(e, t) {
  const n = Jn();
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
    nextSibling: f,
    setScopeId: x = et,
    insertStaticContent: C
  } = e, I = (d, m, S, M = null, P = null, A = null, B = void 0, L = null, N = !!m.dynamicChildren) => {
    if (d === m)
      return;
    d && !Jt(d, m) && (M = yn(d), Me(d, P, A, !0), d = null), m.patchFlag === -2 && (N = !1, m.dynamicChildren = null);
    const { type: O, ref: X, shapeFlag: K } = m;
    switch (O) {
      case ll:
        j(d, m, S, M);
        break;
      case ht:
        R(d, m, S, M);
        break;
      case ml:
        d == null && W(m, S, M, B);
        break;
      case z:
        $(
          d,
          m,
          S,
          M,
          P,
          A,
          B,
          L,
          N
        );
        break;
      default:
        K & 1 ? Y(
          d,
          m,
          S,
          M,
          P,
          A,
          B,
          L,
          N
        ) : K & 6 ? V(
          d,
          m,
          S,
          M,
          P,
          A,
          B,
          L,
          N
        ) : (K & 64 || K & 128) && O.process(
          d,
          m,
          S,
          M,
          P,
          A,
          B,
          L,
          N,
          Wt
        );
    }
    X != null && P ? nn(X, d && d.ref, A, m || d, !m) : X == null && d && d.ref != null && nn(d.ref, null, A, d, !0);
  }, j = (d, m, S, M) => {
    if (d == null)
      l(
        m.el = r(m.children),
        S,
        M
      );
    else {
      const P = m.el = d.el;
      m.children !== d.children && u(P, m.children);
    }
  }, R = (d, m, S, M) => {
    d == null ? l(
      m.el = a(m.children || ""),
      S,
      M
    ) : m.el = d.el;
  }, W = (d, m, S, M) => {
    [d.el, d.anchor] = C(
      d.children,
      m,
      S,
      M,
      d.el,
      d.anchor
    );
  }, H = ({ el: d, anchor: m }, S, M) => {
    let P;
    for (; d && d !== m; )
      P = f(d), l(d, S, M), d = P;
    l(m, S, M);
  }, D = ({ el: d, anchor: m }) => {
    let S;
    for (; d && d !== m; )
      S = f(d), i(d), d = S;
    i(m);
  }, Y = (d, m, S, M, P, A, B, L, N) => {
    m.type === "svg" ? B = "svg" : m.type === "math" && (B = "mathml"), d == null ? te(
      m,
      S,
      M,
      P,
      A,
      B,
      L,
      N
    ) : de(
      d,
      m,
      P,
      A,
      B,
      L,
      N
    );
  }, te = (d, m, S, M, P, A, B, L) => {
    let N, O;
    const { props: X, shapeFlag: K, transition: G, dirs: ee } = d;
    if (N = d.el = o(
      d.type,
      A,
      X && X.is,
      X
    ), K & 8 ? c(N, d.children) : K & 16 && le(
      d.children,
      N,
      null,
      M,
      P,
      vl(d, A),
      B,
      L
    ), ee && wt(d, null, M, "created"), Q(N, d, d.scopeId, B, M), X) {
      for (const be in X)
        be !== "value" && !Zt(be) && s(N, be, null, X[be], A, M);
      "value" in X && s(N, "value", null, X.value, A), (O = X.onVnodeBeforeMount) && Xe(O, M, d);
    }
    ee && wt(d, null, M, "beforeMount");
    const re = jr(P, G);
    re && G.beforeEnter(N), l(N, m, S), ((O = X && X.onVnodeMounted) || re || ee) && Ue(() => {
      O && Xe(O, M, d), re && G.enter(N), ee && wt(d, null, M, "mounted");
    }, P);
  }, Q = (d, m, S, M, P) => {
    if (S && x(d, S), M)
      for (let A = 0; A < M.length; A++)
        x(d, M[A]);
    if (P) {
      let A = P.subTree;
      if (m === A || Gs(A.type) && (A.ssContent === m || A.ssFallback === m)) {
        const B = P.vnode;
        Q(
          d,
          B,
          B.scopeId,
          B.slotScopeIds,
          P.parent
        );
      }
    }
  }, le = (d, m, S, M, P, A, B, L, N = 0) => {
    for (let O = N; O < d.length; O++) {
      const X = d[O] = L ? gt(d[O]) : Qe(d[O]);
      I(
        null,
        X,
        m,
        S,
        M,
        P,
        A,
        B,
        L
      );
    }
  }, de = (d, m, S, M, P, A, B) => {
    const L = m.el = d.el;
    let { patchFlag: N, dynamicChildren: O, dirs: X } = m;
    N |= d.patchFlag & 16;
    const K = d.props || fe, G = m.props || fe;
    let ee;
    if (S && St(S, !1), (ee = G.onVnodeBeforeUpdate) && Xe(ee, S, m, d), X && wt(m, d, S, "beforeUpdate"), S && St(S, !0), (K.innerHTML && G.innerHTML == null || K.textContent && G.textContent == null) && c(L, ""), O ? ge(
      d.dynamicChildren,
      O,
      L,
      S,
      M,
      vl(m, P),
      A
    ) : B || h(
      d,
      m,
      L,
      null,
      S,
      M,
      vl(m, P),
      A,
      !1
    ), N > 0) {
      if (N & 16)
        we(L, K, G, S, P);
      else if (N & 2 && K.class !== G.class && s(L, "class", null, G.class, P), N & 4 && s(L, "style", K.style, G.style, P), N & 8) {
        const re = m.dynamicProps;
        for (let be = 0; be < re.length; be++) {
          const me = re[be], De = K[me], Fe = G[me];
          (Fe !== De || me === "value") && s(L, me, De, Fe, P, S);
        }
      }
      N & 1 && d.children !== m.children && c(L, m.children);
    } else !B && O == null && we(L, K, G, S, P);
    ((ee = G.onVnodeUpdated) || X) && Ue(() => {
      ee && Xe(ee, S, m, d), X && wt(m, d, S, "updated");
    }, M);
  }, ge = (d, m, S, M, P, A, B) => {
    for (let L = 0; L < m.length; L++) {
      const N = d[L], O = m[L], X = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        N.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (N.type === z || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Jt(N, O) || // - In the case of a component, it could contain anything.
        N.shapeFlag & 198) ? v(N.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      I(
        N,
        O,
        X,
        null,
        M,
        P,
        A,
        B,
        !0
      );
    }
  }, we = (d, m, S, M, P) => {
    if (m !== S) {
      if (m !== fe)
        for (const A in m)
          !Zt(A) && !(A in S) && s(
            d,
            A,
            m[A],
            null,
            P,
            M
          );
      for (const A in S) {
        if (Zt(A)) continue;
        const B = S[A], L = m[A];
        B !== L && A !== "value" && s(d, A, L, B, P, M);
      }
      "value" in S && s(d, "value", m.value, S.value, P);
    }
  }, $ = (d, m, S, M, P, A, B, L, N) => {
    const O = m.el = d ? d.el : r(""), X = m.anchor = d ? d.anchor : r("");
    let { patchFlag: K, dynamicChildren: G, slotScopeIds: ee } = m;
    ee && (L = L ? L.concat(ee) : ee), d == null ? (l(O, S, M), l(X, S, M), le(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      m.children || [],
      S,
      X,
      P,
      A,
      B,
      L,
      N
    )) : K > 0 && K & 64 && G && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    d.dynamicChildren ? (ge(
      d.dynamicChildren,
      G,
      S,
      P,
      A,
      B,
      L
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (m.key != null || P && m === P.subTree) && ti(
      d,
      m,
      !0
      /* shallow */
    )) : h(
      d,
      m,
      S,
      X,
      P,
      A,
      B,
      L,
      N
    );
  }, V = (d, m, S, M, P, A, B, L, N) => {
    m.slotScopeIds = L, d == null ? m.shapeFlag & 512 ? P.ctx.activate(
      m,
      S,
      M,
      B,
      N
    ) : U(
      m,
      S,
      M,
      P,
      A,
      B,
      N
    ) : F(d, m, N);
  }, U = (d, m, S, M, P, A, B) => {
    const L = d.component = na(
      d,
      M,
      P
    );
    if (As(d) && (L.ctx.renderer = Wt), la(L, !1, B), L.asyncDep) {
      if (P && P.registerDep(L, E, B), !d.el) {
        const N = L.subTree = ue(ht);
        R(null, N, m, S), d.placeholder = N.el;
      }
    } else
      E(
        L,
        d,
        m,
        S,
        P,
        A,
        B
      );
  }, F = (d, m, S) => {
    const M = m.component = d.component;
    if (Gr(d, m, S))
      if (M.asyncDep && !M.asyncResolved) {
        p(M, m, S);
        return;
      } else
        M.next = m, M.update();
    else
      m.el = d.el, M.vnode = m;
  }, E = (d, m, S, M, P, A, B) => {
    const L = () => {
      if (d.isMounted) {
        let { next: K, bu: G, u: ee, parent: re, vnode: be } = d;
        {
          const Je = Ks(d);
          if (Je) {
            K && (K.el = be.el, p(d, K, B)), Je.asyncDep.then(() => {
              d.isUnmounted || L();
            });
            return;
          }
        }
        let me = K, De;
        St(d, !1), K ? (K.el = be.el, p(d, K, B)) : K = be, G && Tn(G), (De = K.props && K.props.onVnodeBeforeUpdate) && Xe(De, re, K, be), St(d, !0);
        const Fe = Ci(d), Ge = d.subTree;
        d.subTree = Fe, I(
          Ge,
          Fe,
          // parent may have changed if it's in a teleport
          v(Ge.el),
          // anchor may have changed if it's in a fragment
          yn(Ge),
          d,
          P,
          A
        ), K.el = Fe.el, me === null && Jr(d, Fe.el), ee && Ue(ee, P), (De = K.props && K.props.onVnodeUpdated) && Ue(
          () => Xe(De, re, K, be),
          P
        );
      } else {
        let K;
        const { el: G, props: ee } = m, { bm: re, m: be, parent: me, root: De, type: Fe } = d, Ge = Ft(m);
        St(d, !1), re && Tn(re), !Ge && (K = ee && ee.onVnodeBeforeMount) && Xe(K, me, m), St(d, !0);
        {
          De.ce && // @ts-expect-error _def is private
          De.ce._def.shadowRoot !== !1 && De.ce._injectChildStyle(Fe);
          const Je = d.subTree = Ci(d);
          I(
            null,
            Je,
            S,
            M,
            d,
            P,
            A
          ), m.el = Je.el;
        }
        if (be && Ue(be, P), !Ge && (K = ee && ee.onVnodeMounted)) {
          const Je = m;
          Ue(
            () => Xe(K, me, Je),
            P
          );
        }
        (m.shapeFlag & 256 || me && Ft(me.vnode) && me.vnode.shapeFlag & 256) && d.a && Ue(d.a, P), d.isMounted = !0, m = S = M = null;
      }
    };
    d.scope.on();
    const N = d.effect = new ss(L);
    d.scope.off();
    const O = d.update = N.run.bind(N), X = d.job = N.runIfDirty.bind(N);
    X.i = d, X.id = d.uid, N.scheduler = () => Yl(X), St(d, !0), O();
  }, p = (d, m, S) => {
    m.component = d;
    const M = d.vnode.props;
    d.vnode = m, d.next = null, Mr(d, m.props, M, S), Rr(d, m.children, S), dt(), vi(d), ft();
  }, h = (d, m, S, M, P, A, B, L, N = !1) => {
    const O = d && d.children, X = d ? d.shapeFlag : 0, K = m.children, { patchFlag: G, shapeFlag: ee } = m;
    if (G > 0) {
      if (G & 128) {
        T(
          O,
          K,
          S,
          M,
          P,
          A,
          B,
          L,
          N
        );
        return;
      } else if (G & 256) {
        g(
          O,
          K,
          S,
          M,
          P,
          A,
          B,
          L,
          N
        );
        return;
      }
    }
    ee & 8 ? (X & 16 && qt(O, P, A), K !== O && c(S, K)) : X & 16 ? ee & 16 ? T(
      O,
      K,
      S,
      M,
      P,
      A,
      B,
      L,
      N
    ) : qt(O, P, A, !0) : (X & 8 && c(S, ""), ee & 16 && le(
      K,
      S,
      M,
      P,
      A,
      B,
      L,
      N
    ));
  }, g = (d, m, S, M, P, A, B, L, N) => {
    d = d || Ut, m = m || Ut;
    const O = d.length, X = m.length, K = Math.min(O, X);
    let G;
    for (G = 0; G < K; G++) {
      const ee = m[G] = N ? gt(m[G]) : Qe(m[G]);
      I(
        d[G],
        ee,
        S,
        null,
        P,
        A,
        B,
        L,
        N
      );
    }
    O > X ? qt(
      d,
      P,
      A,
      !0,
      !1,
      K
    ) : le(
      m,
      S,
      M,
      P,
      A,
      B,
      L,
      N,
      K
    );
  }, T = (d, m, S, M, P, A, B, L, N) => {
    let O = 0;
    const X = m.length;
    let K = d.length - 1, G = X - 1;
    for (; O <= K && O <= G; ) {
      const ee = d[O], re = m[O] = N ? gt(m[O]) : Qe(m[O]);
      if (Jt(ee, re))
        I(
          ee,
          re,
          S,
          null,
          P,
          A,
          B,
          L,
          N
        );
      else
        break;
      O++;
    }
    for (; O <= K && O <= G; ) {
      const ee = d[K], re = m[G] = N ? gt(m[G]) : Qe(m[G]);
      if (Jt(ee, re))
        I(
          ee,
          re,
          S,
          null,
          P,
          A,
          B,
          L,
          N
        );
      else
        break;
      K--, G--;
    }
    if (O > K) {
      if (O <= G) {
        const ee = G + 1, re = ee < X ? m[ee].el : M;
        for (; O <= G; )
          I(
            null,
            m[O] = N ? gt(m[O]) : Qe(m[O]),
            S,
            re,
            P,
            A,
            B,
            L,
            N
          ), O++;
      }
    } else if (O > G)
      for (; O <= K; )
        Me(d[O], P, A, !0), O++;
    else {
      const ee = O, re = O, be = /* @__PURE__ */ new Map();
      for (O = re; O <= G; O++) {
        const Le = m[O] = N ? gt(m[O]) : Qe(m[O]);
        Le.key != null && be.set(Le.key, O);
      }
      let me, De = 0;
      const Fe = G - re + 1;
      let Ge = !1, Je = 0;
      const zt = new Array(Fe);
      for (O = 0; O < Fe; O++) zt[O] = 0;
      for (O = ee; O <= K; O++) {
        const Le = d[O];
        if (De >= Fe) {
          Me(Le, P, A, !0);
          continue;
        }
        let Ye;
        if (Le.key != null)
          Ye = be.get(Le.key);
        else
          for (me = re; me <= G; me++)
            if (zt[me - re] === 0 && Jt(Le, m[me])) {
              Ye = me;
              break;
            }
        Ye === void 0 ? Me(Le, P, A, !0) : (zt[Ye - re] = O + 1, Ye >= Je ? Je = Ye : Ge = !0, I(
          Le,
          m[Ye],
          S,
          null,
          P,
          A,
          B,
          L,
          N
        ), De++);
      }
      const ri = Ge ? Nr(zt) : Ut;
      for (me = ri.length - 1, O = Fe - 1; O >= 0; O--) {
        const Le = re + O, Ye = m[Le], ai = m[Le + 1], ui = Le + 1 < X ? (
          // #13559, fallback to el placeholder for unresolved async component
          ai.el || ai.placeholder
        ) : M;
        zt[O] === 0 ? I(
          null,
          Ye,
          S,
          ui,
          P,
          A,
          B,
          L,
          N
        ) : Ge && (me < 0 || O !== ri[me] ? oe(Ye, S, ui, 2) : me--);
      }
    }
  }, oe = (d, m, S, M, P = null) => {
    const { el: A, type: B, transition: L, children: N, shapeFlag: O } = d;
    if (O & 6) {
      oe(d.component.subTree, m, S, M);
      return;
    }
    if (O & 128) {
      d.suspense.move(m, S, M);
      return;
    }
    if (O & 64) {
      B.move(d, m, S, Wt);
      return;
    }
    if (B === z) {
      l(A, m, S);
      for (let K = 0; K < N.length; K++)
        oe(N[K], m, S, M);
      l(d.anchor, m, S);
      return;
    }
    if (B === ml) {
      H(d, m, S);
      return;
    }
    if (M !== 2 && O & 1 && L)
      if (M === 0)
        L.beforeEnter(A), l(A, m, S), Ue(() => L.enter(A), P);
      else {
        const { leave: K, delayLeave: G, afterLeave: ee } = L, re = () => {
          d.ctx.isUnmounted ? i(A) : l(A, m, S);
        }, be = () => {
          A._isLeaving && A[ar](
            !0
            /* cancelled */
          ), K(A, () => {
            re(), ee && ee();
          });
        };
        G ? G(A, re, be) : be();
      }
    else
      l(A, m, S);
  }, Me = (d, m, S, M = !1, P = !1) => {
    const {
      type: A,
      props: B,
      ref: L,
      children: N,
      dynamicChildren: O,
      shapeFlag: X,
      patchFlag: K,
      dirs: G,
      cacheIndex: ee
    } = d;
    if (K === -2 && (P = !1), L != null && (dt(), nn(L, null, S, d, !0), ft()), ee != null && (m.renderCache[ee] = void 0), X & 256) {
      m.ctx.deactivate(d);
      return;
    }
    const re = X & 1 && G, be = !Ft(d);
    let me;
    if (be && (me = B && B.onVnodeBeforeUnmount) && Xe(me, m, d), X & 6)
      ho(d.component, S, M);
    else {
      if (X & 128) {
        d.suspense.unmount(S, M);
        return;
      }
      re && wt(d, null, m, "beforeUnmount"), X & 64 ? d.type.remove(
        d,
        m,
        S,
        Wt,
        M
      ) : O && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !O.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (A !== z || K > 0 && K & 64) ? qt(
        O,
        m,
        S,
        !1,
        !0
      ) : (A === z && K & 384 || !P && X & 16) && qt(N, m, S), M && si(d);
    }
    (be && (me = B && B.onVnodeUnmounted) || re) && Ue(() => {
      me && Xe(me, m, d), re && wt(d, null, m, "unmounted");
    }, S);
  }, si = (d) => {
    const { type: m, el: S, anchor: M, transition: P } = d;
    if (m === z) {
      fo(S, M);
      return;
    }
    if (m === ml) {
      D(d);
      return;
    }
    const A = () => {
      i(S), P && !P.persisted && P.afterLeave && P.afterLeave();
    };
    if (d.shapeFlag & 1 && P && !P.persisted) {
      const { leave: B, delayLeave: L } = P, N = () => B(S, A);
      L ? L(d.el, A, N) : N();
    } else
      A();
  }, fo = (d, m) => {
    let S;
    for (; d !== m; )
      S = f(d), i(d), d = S;
    i(m);
  }, ho = (d, m, S) => {
    const { bum: M, scope: P, job: A, subTree: B, um: L, m: N, a: O } = d;
    Si(N), Si(O), M && Tn(M), P.stop(), A && (A.flags |= 8, Me(B, d, m, S)), L && Ue(L, m), Ue(() => {
      d.isUnmounted = !0;
    }, m);
  }, qt = (d, m, S, M = !1, P = !1, A = 0) => {
    for (let B = A; B < d.length; B++)
      Me(d[B], m, S, M, P);
  }, yn = (d) => {
    if (d.shapeFlag & 6)
      return yn(d.component.subTree);
    if (d.shapeFlag & 128)
      return d.suspense.next();
    const m = f(d.anchor || d.el), S = m && m[$s];
    return S ? f(S) : m;
  };
  let rl = !1;
  const oi = (d, m, S) => {
    d == null ? m._vnode && Me(m._vnode, null, null, !0) : I(
      m._vnode || null,
      d,
      m,
      null,
      null,
      null,
      S
    ), m._vnode = d, rl || (rl = !0, vi(), ws(), rl = !1);
  }, Wt = {
    p: I,
    um: Me,
    m: oe,
    r: si,
    mt: U,
    mc: le,
    pc: h,
    pbc: ge,
    n: yn,
    o: e
  };
  return {
    render: oi,
    hydrate: void 0,
    createApp: Vr(oi)
  };
}
function vl({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function St({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function jr(e, t) {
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
function Nr(e) {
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
function Ks(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ks(t);
}
function Si(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const _r = Symbol.for("v-scx"), Lr = () => Vn(_r);
function Br(e, t) {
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
  const { immediate: l, deep: i, flush: s, once: o } = n, r = Pe({}, n), a = t && l || !t && s !== "post";
  let u;
  if (fn) {
    if (s === "sync") {
      const x = Lr();
      u = x.__watcherHandles || (x.__watcherHandles = []);
    } else if (!a) {
      const x = () => {
      };
      return x.stop = et, x.resume = et, x.pause = et, x;
    }
  }
  const c = Re;
  r.call = (x, C, I) => tt(x, c, C, I);
  let v = !1;
  s === "post" ? r.scheduler = (x) => {
    Ue(x, c && c.suspense);
  } : s !== "sync" && (v = !0, r.scheduler = (x, C) => {
    C ? x() : Yl(x);
  }), r.augmentJob = (x) => {
    t && (x.flags |= 4), v && (x.flags |= 2, c && (x.id = c.uid, x.i = c));
  };
  const f = tr(e, t, r);
  return fn && (u ? u.push(f) : a && f()), f;
}
function Hr(e, t, n) {
  const l = this.proxy, i = Ce(e) ? e.includes(".") ? qs(l, e) : () => l[e] : e.bind(l, l);
  let s;
  ne(t) ? s = t : (s = t.handler, n = t);
  const o = bn(this), r = ni(i, s.bind(l), n);
  return o(), r;
}
function qs(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let i = 0; i < n.length && l; i++)
      l = l[n[i]];
    return l;
  };
}
function gn(e, t, n = fe) {
  const l = ii(), i = ct(t), s = vt(t), o = Ws(e, i), r = Xo((a, u) => {
    let c, v = fe, f;
    return Br(() => {
      const x = e[i];
      Ne(c, x) && (c = x, u());
    }), {
      get() {
        return a(), n.get ? n.get(c) : c;
      },
      set(x) {
        const C = n.set ? n.set(x) : x;
        if (!Ne(C, c) && !(v !== fe && Ne(x, v)))
          return;
        const I = l.vnode.props;
        I && // check if parent has passed v-model
        (t in I || i in I || s in I) && (`onUpdate:${t}` in I || `onUpdate:${i}` in I || `onUpdate:${s}` in I) || (c = x, u()), l.emit(`update:${t}`, C), Ne(x, C) && Ne(x, v) && !Ne(C, f) && u(), v = x, f = C;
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
const Ws = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ct(t)}Modifiers`] || e[`${vt(t)}Modifiers`];
function Kr(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || fe;
  let i = n;
  const s = t.startsWith("update:"), o = s && Ws(l, t.slice(7));
  o && (o.trim && (i = n.map((c) => Ce(c) ? c.trim() : c)), o.number && (i = n.map(On)));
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
const qr = /* @__PURE__ */ new WeakMap();
function zs(e, t, n = !1) {
  const l = n ? qr : t.emitsCache, i = l.get(e);
  if (i !== void 0)
    return i;
  const s = e.emits;
  let o = {}, r = !1;
  if (!ne(e)) {
    const a = (u) => {
      const c = zs(u, t, !0);
      c && (r = !0, Pe(o, c));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !s && !r ? (pe(e) && l.set(e, null), null) : (J(s) ? s.forEach((a) => o[a] = null) : Pe(o, s), pe(e) && l.set(e, o), o);
}
function nl(e, t) {
  return !e || !zn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ve(e, t[0].toLowerCase() + t.slice(1)) || ve(e, vt(t)) || ve(e, t));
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
    data: f,
    setupState: x,
    ctx: C,
    inheritAttrs: I
  } = e, j = Dn(e);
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
          f,
          C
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
      ), W = t.props ? r : Wr(r);
    }
  } catch (D) {
    sn.length = 0, Zn(D, e, 1), R = ue(ht);
  }
  let H = R;
  if (W && I !== !1) {
    const D = Object.keys(W), { shapeFlag: Y } = H;
    D.length && Y & 7 && (s && D.some(jl) && (W = zr(
      W,
      s
    )), H = Lt(H, W, !1, !0));
  }
  return n.dirs && (H = Lt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Xl(H, n.transition), R = H, Dn(j), R;
}
const Wr = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || zn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, zr = (e, t) => {
  const n = {};
  for (const l in e)
    (!jl(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Gr(e, t, n) {
  const { props: l, children: i, component: s } = e, { props: o, children: r, patchFlag: a } = t, u = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return l ? $i(l, o, u) : !!o;
    if (a & 8) {
      const c = t.dynamicProps;
      for (let v = 0; v < c.length; v++) {
        const f = c[v];
        if (o[f] !== l[f] && !nl(u, f))
          return !0;
      }
    }
  } else
    return (i || r) && (!r || !r.$stable) ? !0 : l === o ? !1 : l ? o ? $i(l, o, u) : !0 : !!o;
  return !1;
}
function $i(e, t, n) {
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
function Jr({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Gs = (e) => e.__isSuspense;
function Yr(e, t) {
  t && t.pendingBranch ? J(e) ? t.effects.push(...e) : t.effects.push(e) : ir(e);
}
const z = Symbol.for("v-fgt"), ll = Symbol.for("v-txt"), ht = Symbol.for("v-cmt"), ml = Symbol.for("v-stc"), sn = [];
let Be = null;
function k(e = !1) {
  sn.push(Be = e ? null : []);
}
function Xr() {
  sn.pop(), Be = sn[sn.length - 1] || null;
}
let cn = 1;
function _n(e, t = !1) {
  cn += e, e < 0 && Be && t && (Be.hasOnce = !0);
}
function Js(e) {
  return e.dynamicChildren = cn > 0 ? Be || Ut : null, Xr(), cn > 0 && Be && Be.push(e), e;
}
function w(e, t, n, l, i, s) {
  return Js(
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
function kt(e, t, n, l, i) {
  return Js(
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
function dn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Jt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ys = ({ key: e }) => e ?? null, An = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || Ee(e) || ne(e) ? { i: Ae, r: e, k: t, f: !!n } : e : null);
function b(e, t = null, n = null, l = 0, i = null, s = e === z ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ys(t),
    ref: t && An(t),
    scopeId: Cs,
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
  return r ? (li(a, n), s & 128 && e.normalize(a)) : n && (a.shapeFlag |= Ce(n) ? 8 : 16), cn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Be && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Be.push(a), a;
}
const ue = Zr;
function Zr(e, t = null, n = null, l = 0, i = null, s = !1) {
  if ((!e || e === kr) && (e = ht), dn(e)) {
    const r = Lt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && li(r, n), cn > 0 && !s && Be && (r.shapeFlag & 6 ? Be[Be.indexOf(e)] = r : Be.push(r)), r.patchFlag = -2, r;
  }
  if (ra(e) && (e = e.__vccOpts), t) {
    t = Qr(t);
    let { class: r, style: a } = t;
    r && !Ce(r) && (t.class = vn(r)), pe(a) && (Jl(a) && !J(a) && (a = Pe({}, a)), t.style = Ll(a));
  }
  const o = Ce(e) ? 1 : Gs(e) ? 128 : sr(e) ? 64 : pe(e) ? 4 : ne(e) ? 2 : 0;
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
function Qr(e) {
  return e ? Jl(e) || js(e) ? Pe({}, e) : e : null;
}
function Lt(e, t, n = !1, l = !1) {
  const { props: i, ref: s, patchFlag: o, children: r, transition: a } = e, u = t ? Nt(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Ys(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? J(s) ? s.concat(An(t)) : [s, An(t)] : An(t)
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
  return a && l && Xl(
    c,
    a.clone(c)
  ), c;
}
function ie(e = " ", t = 0) {
  return ue(ll, null, e, t);
}
function Z(e = "", t = !1) {
  return t ? (k(), kt(ht, null, e)) : ue(ht, null, e);
}
function Qe(e) {
  return e == null || typeof e == "boolean" ? ue(ht) : J(e) ? ue(
    z,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : dn(e) ? gt(e) : ue(ll, null, String(e));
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
      !i && !js(t) ? t._ctx = Ae : i === 3 && Ae && (Ae.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ne(t) ? (t = { default: t, _ctx: Ae }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [ie(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Nt(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const i in l)
      if (i === "class")
        t.class !== l.class && (t.class = vn([t.class, l.class]));
      else if (i === "style")
        t.style = Ll([t.style, l.style]);
      else if (zn(i)) {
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
const ea = Rs();
let ta = 0;
function na(e, t, n) {
  const l = e.type, i = (t ? t.appContext : e.appContext) || ea, s = {
    uid: ta++,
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
    propsOptions: _s(l, i),
    emitsOptions: zs(l, i),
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
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = Kr.bind(null, s), e.ce && e.ce(s), s;
}
let Re = null;
const ii = () => Re || Ae;
let Ln, Ml;
{
  const e = Jn(), t = (n, l) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(l), (s) => {
      i.length > 1 ? i.forEach((o) => o(s)) : i[0](s);
    };
  };
  Ln = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Re = n
  ), Ml = t(
    "__VUE_SSR_SETTERS__",
    (n) => fn = n
  );
}
const bn = (e) => {
  const t = Re;
  return Ln(e), e.scope.on(), () => {
    e.scope.off(), Ln(t);
  };
}, Ti = () => {
  Re && Re.scope.off(), Ln(null);
};
function Xs(e) {
  return e.vnode.shapeFlag & 4;
}
let fn = !1;
function la(e, t = !1, n = !1) {
  t && Ml(t);
  const { props: l, children: i } = e.vnode, s = Xs(e);
  Er(e, l, s, t), Ir(e, i, n || t);
  const o = s ? ia(e, t) : void 0;
  return t && Ml(!1), o;
}
function ia(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, xr);
  const { setup: l } = n;
  if (l) {
    dt();
    const i = e.setupContext = l.length > 1 ? oa(e) : null, s = bn(e), o = mn(
      l,
      e,
      0,
      [
        e.props,
        i
      ]
    ), r = Xi(o);
    if (ft(), s(), (r || e.sp) && !Ft(e) && Vs(e), r) {
      if (o.then(Ti, Ti), t)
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
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : pe(t) && (e.setupState = ys(t)), Zs(e);
}
function Zs(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || et);
  {
    const i = bn(e);
    dt();
    try {
      wr(e);
    } finally {
      ft(), i();
    }
  }
}
const sa = {
  get(e, t) {
    return Ve(e, "get", ""), e[t];
  }
};
function oa(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, sa),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function il(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ys(Wo(e.exposed)), {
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
function ra(e) {
  return ne(e) && "__vccOpts" in e;
}
const xe = (e, t) => Qo(e, t, fn);
function q(e, t, n) {
  try {
    _n(-1);
    const l = arguments.length;
    return l === 2 ? pe(t) && !J(t) ? dn(t) ? ue(e, null, [t]) : ue(e, t) : ue(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && dn(n) && (n = [n]), ue(e, t, n));
  } finally {
    _n(1);
  }
}
const aa = "3.5.22";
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
const Qs = Ol ? (e) => Ol.createHTML(e) : (e) => e, ua = "http://www.w3.org/2000/svg", ca = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, Ai = it && /* @__PURE__ */ it.createElement("template"), da = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const i = t === "svg" ? it.createElementNS(ua, e) : t === "mathml" ? it.createElementNS(ca, e) : n ? it.createElement(e, { is: n }) : it.createElement(e);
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
      Ai.innerHTML = Qs(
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
function ha(e, t, n) {
  const l = e[fa];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Bn = Symbol("_vod"), eo = Symbol("_vsh"), va = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Bn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Yt(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), Yt(e, !0), l.enter(e)) : l.leave(e, () => {
      Yt(e, !1);
    }) : Yt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Yt(e, t);
  }
};
function Yt(e, t) {
  e.style.display = t ? e[Bn] : "none", e[eo] = !t;
}
const ma = Symbol(""), pa = /(?:^|;)\s*display\s*:/;
function ga(e, t, n) {
  const l = e.style, i = Ce(n);
  let s = !1;
  if (n && !i) {
    if (t)
      if (Ce(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && En(l, r, "");
        }
      else
        for (const o in t)
          n[o] == null && En(l, o, "");
    for (const o in n)
      o === "display" && (s = !0), En(l, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = l[ma];
      o && (n += ";" + o), l.cssText = n, s = pa.test(n);
    }
  } else t && e.removeAttribute("style");
  Bn in e && (e[Bn] = s ? l.display : "", e[eo] && (l.display = "none"));
}
const Ei = /\s*!important$/;
function En(e, t, n) {
  if (J(n))
    n.forEach((l) => En(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = ba(e, t);
    Ei.test(n) ? e.setProperty(
      vt(l),
      n.replace(Ei, ""),
      "important"
    ) : e[l] = n;
  }
}
const Mi = ["Webkit", "Moz", "ms"], pl = {};
function ba(e, t) {
  const n = pl[t];
  if (n)
    return n;
  let l = ct(t);
  if (l !== "filter" && l in e)
    return pl[t] = l;
  l = es(l);
  for (let i = 0; i < Mi.length; i++) {
    const s = Mi[i] + l;
    if (s in e)
      return pl[t] = s;
  }
  return t;
}
const Oi = "http://www.w3.org/1999/xlink";
function Ui(e, t, n, l, i, s = So(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Oi, t.slice(6, t.length)) : e.setAttributeNS(Oi, t, n) : n == null || s && !ns(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : ze(n) ? String(n) : n
  );
}
function Ii(e, t, n, l, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Qs(n) : n);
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
    r === "boolean" ? n = ns(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
function ya(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Ri = Symbol("_vei");
function ka(e, t, n, l, i = null) {
  const s = e[Ri] || (e[Ri] = {}), o = s[t];
  if (l && o)
    o.value = l;
  else {
    const [r, a] = xa(t);
    if (l) {
      const u = s[t] = Ca(
        l,
        i
      );
      rt(e, r, u, a);
    } else o && (ya(e, r, o, a), s[t] = void 0);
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
const wa = /* @__PURE__ */ Promise.resolve(), Sa = () => gl || (wa.then(() => gl = 0), gl = Date.now());
function Ca(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    tt(
      $a(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Sa(), n;
}
function $a(e, t) {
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
  t === "class" ? ha(e, l, o) : t === "style" ? ga(e, n, l) : zn(t) ? jl(t) || ka(e, t, n, l, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Pa(e, t, l, o)) ? (Ii(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ui(e, t, l, o, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ce(l)) ? Ii(e, ct(t), l, s, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Ui(e, t, l, o));
};
function Pa(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Fi(t) && ne(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Fi(t) && Ce(n) ? !1 : t in e;
}
const xt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return J(t) ? (n) => Tn(t, n) : t;
};
function Va(e) {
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
      let r = e.value;
      n && (r = r.trim()), s && (r = On(r)), e[Ke](r);
    }), n && rt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (rt(e, "compositionstart", Va), rt(e, "compositionend", ji), rt(e, "change", ji));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: i, number: s } }, o) {
    if (e[Ke] = xt(o), e.composing) return;
    const r = (s || e.type === "number") && !/^0\d/.test(e.value) ? On(e.value) : e.value, a = t ?? "";
    r !== a && (document.activeElement === e && e.type !== "range" && (l && t === n || i && e.value.trim() === a) || (e.value = a));
  }
}, Hn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ke] = xt(n), rt(e, "change", () => {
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
        o(no(e, s));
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
  if (J(t))
    i = Bl(t, l.props.value) > -1;
  else if (Ht(t))
    i = t.has(l.props.value);
  else {
    if (t === n) return;
    i = Vt(t, no(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const to = {
  created(e, { value: t }, n) {
    e.checked = Vt(t, n.props.value), e[Ke] = xt(n), rt(e, "change", () => {
      e[Ke](Bt(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Ke] = xt(l), t !== n && (e.checked = Vt(t, l.props.value));
  }
}, _e = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const i = Ht(t);
    rt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? On(Bt(o)) : Bt(o)
      );
      e[Ke](
        e.multiple ? i ? new Set(s) : s : s[0]
      ), e._assigning = !0, Qn(() => {
        e._assigning = !1;
      });
    }), e[Ke] = xt(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    _i(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Ke] = xt(n);
  },
  updated(e, { value: t }) {
    e._assigning || _i(e, t);
  }
};
function _i(e, t) {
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
function no(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Aa = {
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
function Ea(e, t) {
  switch (e) {
    case "SELECT":
      return _e;
    case "TEXTAREA":
      return Se;
    default:
      switch (t) {
        case "checkbox":
          return Hn;
        case "radio":
          return to;
        default:
          return Se;
      }
  }
}
function Cn(e, t, n, l, i) {
  const o = Ea(
    e.tagName,
    n.props && n.props.type
  )[i];
  o && o(e, t, n, l);
}
const Ma = ["ctrl", "shift", "alt", "meta"], Oa = {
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
  exact: (e, t) => Ma.some((n) => e[`${n}Key`] && !t.includes(n))
}, Te = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((i, ...s) => {
    for (let o = 0; o < t.length; o++) {
      const r = Oa[t[o]];
      if (r && r(i, t)) return;
    }
    return e(i, ...s);
  }));
}, Ua = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ul = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((i) => {
    if (!("key" in i))
      return;
    const s = vt(i.key);
    if (t.some(
      (o) => o === s || Ua[o] === s
    ))
      return e(i);
  }));
}, Ia = /* @__PURE__ */ Pe({ patchProp: Ta }, da);
let Li;
function Ra() {
  return Li || (Li = Dr(Ia));
}
const Da = ((...e) => {
  const t = Ra().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const i = ja(l);
    if (!i) return;
    const s = t._component;
    !ne(s) && !s.render && !s.template && (s.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Fa(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Fa(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ja(e) {
  return Ce(e) ? document.querySelector(e) : e;
}
const Na = ["aria-labelledby"], _a = { class: "between" }, La = ["id"], lo = {
  __name: "Overlay",
  props: /* @__PURE__ */ _t({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = gn(e, "modelValue"), n = _(), l = el();
    return ut(
      [t, n],
      ([i, s]) => {
        s && (i ? s.showModal() : s.close());
      },
      { flush: "post" }
    ), (i, s) => (k(), w("dialog", {
      ref_key: "el",
      ref: n,
      class: vn(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": ke(l),
      onClose: s[1] || (s[1] = (o) => t.value = !1),
      onClick: s[2] || (s[2] = Te((o) => n.value.close(), ["self"]))
    }, [
      b("div", null, [
        b("div", _a, [
          b("h2", { id: ke(l) }, y(e.title), 9, La),
          b("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = (o) => n.value.close())
          }, " × ")
        ]),
        Ms(i.$slots, "default")
      ])
    ], 42, Na));
  }
}, Ba = { class: "ck-field" }, Ha = ["for"], Ka = ["id", "aria-describedby", "aria-invalid"], qa = ["value"], Wa = ["id", "aria-describedby", "aria-invalid"], za = ["id", "aria-describedby", "aria-invalid"], Ga = ["id"], Ja = { key: 0 }, qe = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ _t({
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
    const t = gn(e, "modelValue"), n = el();
    return (l, i) => (k(), w("div", Ba, [
      b("label", { for: ke(n) }, y(e.label), 9, Ha),
      e.options ? se((k(), w("select", Nt({ key: 0 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[0] || (i[0] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (k(!0), w(z, null, ae(e.options, (s) => (k(), w("option", {
          key: s,
          value: s
        }, y(s), 9, qa))), 128))
      ], 16, Ka)), [
        [_e, t.value]
      ]) : e.multiline ? se((k(), w("textarea", Nt({ key: 1 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[1] || (i[1] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Wa)), [
        [Se, t.value]
      ]) : se((k(), w("input", Nt({ key: 2 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[2] || (i[2] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, za)), [
        [Aa, t.value]
      ]),
      b("small", {
        id: ke(n) + "-hint",
        "aria-live": "polite"
      }, [
        ie(y(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (k(), w("span", Ja, y(String(t.value ?? "").length) + " از " + y(l.$attrs.maxlength) + " نویسه", 1)) : Z("", !0)
      ], 8, Ga)
    ]));
  }
}), Ya = { class: "ck-choice" }, Xa = ["value"], Za = ["indeterminate", "role"], Mn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ _t({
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
    return (n, l) => (k(), w("label", Ya, [
      e.kind === "radio" ? se((k(), w("input", Nt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
        value: e.option
      }, n.$attrs), null, 16, Xa)), [
        [to, t.value]
      ]) : se((k(), w("input", Nt({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, Za)), [
        [Hn, t.value]
      ]),
      Ms(n.$slots, "default")
    ]));
  }
}), Qa = { class: "library" }, eu = { class: "media-space" }, tu = ["max", "value", "aria-label"], nu = ["accept"], lu = ["disabled"], iu = { value: "" }, su = ["disabled"], ou = {
  key: 0,
  role: "alert"
}, ru = { role: "status" }, au = { class: "media-cards" }, uu = ["onClick"], cu = ["src", "alt"], du = { key: 1 }, fu = { key: 1 }, hu = {
  key: 2,
  class: "pair"
}, vu = ["disabled"], mu = ["disabled"], pu = ["src", "alt"], gu = ["href"], bu = {
  key: 1,
  role: "alert"
}, yu = ["disabled"], ku = ["disabled"], io = /* @__PURE__ */ Kt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = _([]), i = _([]), s = _(0), o = _(0), r = _(0), a = _(0), u = _(""), c = _(""), v = _(!1), f = _(!1), x = _(""), C = _(""), I = _(!1), j = _(), R = _(), W = _(""), H = _(!!e.picker), D = ($) => "/media/library/" + $;
    function Y($) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        $ >= 1073741824 ? $ / 1073741824 : $ >= 1048576 ? $ / 1048576 : $ / 1024
      ) + ($ >= 1073741824 ? " GiB" : $ >= 1048576 ? " MiB" : " KiB");
    }
    async function te($, V = "GET", U) {
      const F = await fetch("/api/v1/media" + $, {
        method: V,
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
    async function Q($) {
      if (!f.value) {
        f.value = !0, x.value = "", C.value = "";
        try {
          await $();
        } catch (V) {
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
          x.value = U[Number(V)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          f.value = !1;
        }
      }
    }
    async function le($ = 0) {
      const V = await te(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: v.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String($)
        })
      );
      l.value = V.files, i.value = V.folders, s.value = V.used, o.value = V.quota, r.value = V.total, a.value = $;
    }
    pn(() => Q(() => le()));
    function de() {
      var V, U;
      const $ = (U = (V = R.value) == null ? void 0 : V.files) == null ? void 0 : U[0];
      $ && Q(async () => {
        const F = await te(
          "?" + new URLSearchParams({
            name: $.name,
            imageOnly: String(!!e.picker),
            public: String(H.value),
            folder: W.value
          }),
          "POST",
          $
        );
        u.value = "", c.value = "", v.value = !1, R.value.value = "", await le(), C.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + F.name, e.picker && F.thumbnail && n("pick", F.id);
      });
    }
    function ge($) {
      x.value = "", j.value = { ...$ }, I.value = !0;
    }
    function we($ = !1) {
      const V = j.value;
      $ && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + V.name) || Q(async () => {
        await te(
          "/" + V.id,
          $ ? "DELETE" : "PUT",
          JSON.stringify({
            name: V.name,
            folder: V.folder,
            public: V.public,
            alt: V.alt,
            revision: V.revision
          })
        ), I.value = !1, await le(), C.value = e.t("انجام شد.", "Done.");
      });
    }
    return ($, V) => (k(), w("div", Qa, [
      b("div", eu, [
        b("strong", null, y(e.t("فضای مصرف‌شده", "Storage used")), 1),
        b("bdi", null, y(Y(s.value)) + " / " + y(Y(o.value)), 1),
        b("progress", {
          max: o.value || 1,
          value: s.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, tu)
      ]),
      b("form", {
        class: "media-tools",
        onSubmit: Te(de, ["prevent"])
      }, [
        b("label", null, [
          ie(y(e.t("فایل", "File")), 1),
          b("input", {
            ref_key: "input",
            ref: R,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, nu)
        ]),
        ue(qe, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: W.value,
          "onUpdate:modelValue": V[0] || (V[0] = (U) => W.value = U),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? Z("", !0) : (k(), kt(Mn, {
          key: 0,
          kind: "switch",
          modelValue: H.value,
          "onUpdate:modelValue": V[1] || (V[1] = (U) => H.value = U)
        }, {
          default: Tt(() => [
            ie(y(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        b("button", { disabled: f.value }, y(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, lu)
      ], 32),
      b("small", null, y(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      b("form", {
        class: "media-tools",
        onSubmit: V[5] || (V[5] = Te((U) => Q(() => le()), ["prevent"]))
      }, [
        ue(qe, {
          modelValue: u.value,
          "onUpdate:modelValue": V[2] || (V[2] = (U) => u.value = U),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        b("label", null, [
          ie(y(e.t("پوشه", "Folder")), 1),
          se(b("select", {
            "onUpdate:modelValue": V[3] || (V[3] = (U) => c.value = U)
          }, [
            b("option", iu, y(e.t("همه", "All")), 1),
            (k(!0), w(z, null, ae(i.value, (U) => (k(), w("option", { key: U }, y(U), 1))), 128))
          ], 512), [
            [_e, c.value]
          ])
        ]),
        ue(Mn, {
          modelValue: v.value,
          "onUpdate:modelValue": V[4] || (V[4] = (U) => v.value = U)
        }, {
          default: Tt(() => [
            ie(y(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        b("button", { disabled: f.value }, y(e.t("جست‌وجو در رسانه", "Find media")), 9, su)
      ], 32),
      x.value && !I.value ? (k(), w("p", ou, y(x.value), 1)) : Z("", !0),
      b("p", ru, y(f.value ? e.t("در حال پردازش…", "Working…") : C.value), 1),
      b("div", au, [
        (k(!0), w(z, null, ae(l.value, (U) => (k(), w("button", {
          key: U.id,
          type: "button",
          class: "asset",
          onClick: (F) => e.picker ? n("pick", U.id) : ge(U)
        }, [
          U.thumbnail ? (k(), w("img", {
            key: 0,
            src: D(U.id) + "?thumb=1",
            alt: U.alt,
            loading: "lazy"
          }, null, 8, cu)) : (k(), w("bdi", du, y(U.mime), 1)),
          V[15] || (V[15] = ie()),
          b("bdi", null, y(U.name), 1),
          b("small", null, y(U.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + y(Y(U.size + U.thumbnail)) + " · " + y(U.references) + " " + y(e.t("ارجاع", "links")), 1)
        ], 8, uu))), 128))
      ]),
      !r.value && !f.value ? (k(), w("p", fu, y(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : Z("", !0),
      r.value > 30 ? (k(), w("div", hu, [
        b("button", {
          type: "button",
          disabled: !a.value,
          onClick: V[6] || (V[6] = (U) => Q(() => le(a.value - 30)))
        }, y(e.t("قبلی", "Previous")), 9, vu),
        b("button", {
          type: "button",
          disabled: a.value + 30 >= r.value,
          onClick: V[7] || (V[7] = (U) => Q(() => le(a.value + 30)))
        }, y(e.t("بعدی", "Next")), 9, mu)
      ])) : Z("", !0),
      ue(lo, {
        modelValue: I.value,
        "onUpdate:modelValue": V[14] || (V[14] = (U) => I.value = U),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: Tt(() => [
          j.value ? (k(), w("form", {
            key: 0,
            onSubmit: V[13] || (V[13] = Te((U) => we(), ["prevent"]))
          }, [
            b("bdi", null, y(j.value.id), 1),
            j.value.thumbnail ? (k(), w("img", {
              key: 0,
              src: D(j.value.id) + "?thumb=1",
              alt: j.value.alt
            }, null, 8, pu)) : Z("", !0),
            ue(qe, {
              required: "",
              modelValue: j.value.name,
              "onUpdate:modelValue": V[8] || (V[8] = (U) => j.value.name = U),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: j.value.folder,
              "onUpdate:modelValue": V[9] || (V[9] = (U) => j.value.folder = U),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: j.value.alt,
              "onUpdate:modelValue": V[10] || (V[10] = (U) => j.value.alt = U),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            ue(Mn, {
              modelValue: j.value.public,
              "onUpdate:modelValue": V[11] || (V[11] = (U) => j.value.public = U),
              disabled: !!j.value.references
            }, {
              default: Tt(() => [
                ie(y(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            b("a", {
              href: D(j.value.id) + "?download=1"
            }, y(e.t("دریافت فایل", "Download")), 9, gu),
            x.value ? (k(), w("p", bu, y(x.value), 1)) : Z("", !0),
            b("button", { disabled: f.value }, y(e.t("ذخیرهٔ فایل", "Save file")), 9, yu),
            b("button", {
              class: "link",
              type: "button",
              disabled: f.value || !!j.value.references,
              onClick: V[12] || (V[12] = (U) => we(!0))
            }, y(e.t("حذف فایل", "Delete file")), 9, ku)
          ], 32)) : Z("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Kn = /* @__PURE__ */ Kt({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = _(!1), l = t;
    return (i, s) => (k(), w(z, null, [
      b("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => n.value = !0)
      }, y(e.label), 1),
      (k(), kt(rr, { to: "body" }, [
        ue(lo, {
          modelValue: n.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => n.value = o),
          title: e.label
        }, {
          default: Tt(() => [
            n.value ? (k(), kt(io, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                l("pick", o), n.value = !1;
              })
            }, null, 8, ["t"])) : Z("", !0)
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
}), wu = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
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
const Il = (e) => new Date(e * bt).toISOString().slice(0, 10), $n = (e) => Date.parse(e + "T00:00:00Z") / bt;
function bl() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / bt;
}
function Su(e) {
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
function so(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Cu(e) {
  const t = so(e);
  if (!t) return null;
  const [n, l, i] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || i < 1 || i > 31) return null;
  const s = ol(n, l) + i - 1;
  return sl(s).month === l ? s : null;
}
const $u = { months: wu, parts: sl, start: ol, display: Su, parse: Cu }, oo = {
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
    return Ot(Il(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = so(e);
    if (!t) return null;
    const [n, l, i] = t;
    if (n < 1e3 || l < 1 || l > 12 || i < 1 || i > 31) return null;
    const s = Date.UTC(n, l - 1, i) / bt;
    return oo.parts(s).month === l ? s : null;
  }
}, Tu = { class: "ck-field" }, Pu = ["for"], Vu = { class: "ck-date" }, Au = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Eu = ["aria-label", "disabled"], Mu = ["id"], Ou = ["aria-label"], Uu = { class: "between" }, Iu = { class: "ck-month" }, Ru = ["disabled"], Du = ["value"], Fu = ["value", "disabled"], ju = ["value"], Nu = ["value"], _u = ["disabled"], Lu = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Bu = { class: "ck-actions" }, Hu = ["disabled"], Ku = {
  __name: "DatePicker",
  props: /* @__PURE__ */ _t({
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
    const t = e, n = xe(
      () => t.calendar === "gregory" ? oo : $u
    ), l = (h) => n.value.parts(h), i = (h, g) => n.value.start(h, g), s = (h) => n.value.display(h), o = (h) => n.value.parse(h), r = xe(() => n.value.months), a = gn(e, "modelValue"), u = el(), c = _(), v = _(), f = _(""), x = _(""), C = _(bl()), I = _(bl()), j = xe(
      () => t.min ? Math.max(Bi, $n(t.min)) : Bi
    ), R = xe(
      () => t.max ? Math.min(Hi, $n(t.max)) : Hi
    ), W = xe(() => a.value ? $n(a.value) : null), H = xe(() => l(C.value)), D = xe(() => i(H.value.year, H.value.month)), Y = xe(
      () => H.value.month === 12 ? i(H.value.year + 1) : i(H.value.year, H.value.month + 1)
    ), te = xe(
      () => Array.from(
        { length: Math.max(0, l(R.value).year - l(j.value).year + 1) },
        (h, g) => l(j.value).year + g
      )
    );
    function Q(h) {
      return h >= j.value && h <= R.value;
    }
    function le(h = "") {
      var g;
      x.value = h, (g = v.value) == null || g.setCustomValidity(h);
    }
    function de(h) {
      le(
        h == null ? f.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : Q(h) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ut(
      [a, v, n],
      ([h]) => {
        const g = h ? $n(h) : null;
        f.value = g === null ? "" : Number.isFinite(g) ? s(g) : h, h ? de(g) : le();
      },
      { immediate: !0 }
    ), ut([j, R], () => de(o(f.value)));
    function ge() {
      const h = o(f.value);
      de(h), x.value || (a.value = h === null ? "" : Il(h), h !== null && (f.value = s(h)));
    }
    function we(h) {
      Q(h) && (a.value = Il(h), f.value = s(h), le(), c.value.close());
    }
    function $() {
      f.value = "", a.value = "", le(), c.value.close(), v.value.focus();
    }
    function V(h, g = !0) {
      C.value = Math.max(j.value, Math.min(R.value, h)), g && Qn(() => {
        var T;
        return (T = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : T.focus();
      });
    }
    function U() {
      I.value = bl(), c.value.showModal(), V(Number.isFinite(W.value) ? W.value : I.value);
    }
    function F(h, g, T = !1) {
      const oe = g === 12 ? i(h + 1) : i(h, g + 1);
      V(Math.min(i(h, g) + H.value.date - 1, oe - 1), T);
    }
    function E(h, g = !1) {
      const { year: T, month: oe } = l(h > 0 ? Y.value : D.value - 1);
      F(T, oe, g);
    }
    function p(h) {
      const g = C.value, T = getComputedStyle(c.value).direction === "rtl", oe = {
        ArrowLeft: T ? 1 : -1,
        ArrowRight: T ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -yl(g),
        End: 6 - yl(g)
      }[h.key];
      if (oe !== void 0) V(g + oe);
      else if (["PageUp", "PageDown"].includes(h.key)) {
        const Me = h.key === "PageUp" ? -1 : 1;
        h.shiftKey ? F(H.value.year + Me, H.value.month, !0) : E(Me, !0);
      } else return;
      h.preventDefault();
    }
    return (h, g) => (k(), w("div", Tu, [
      b("label", { for: ke(u) }, y(e.label), 9, Pu),
      b("div", Vu, [
        se(b("input", {
          ref_key: "input",
          ref: v,
          id: ke(u),
          "onUpdate:modelValue": g[0] || (g[0] = (T) => f.value = T),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!x.value,
          "aria-describedby": ke(u) + "hint",
          onInput: g[1] || (g[1] = (T) => le()),
          onInvalid: g[2] || (g[2] = (T) => de(o(f.value))),
          onBlur: ge,
          onKeydown: [
            Ul(Te(ge, ["prevent"]), ["enter"]),
            Ul(Te(U, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Au), [
          [Se, f.value]
        ]),
        b("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || j.value > R.value,
          onClick: U
        }, [...g[10] || (g[10] = [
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
        ])], 8, Eu)
      ]),
      b("small", {
        id: ke(u) + "hint",
        "aria-live": "polite",
        class: vn({ "ck-error": x.value })
      }, y(x.value || "سال / ماه / روز"), 11, Mu),
      b("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: g[9] || (g[9] = Te((T) => c.value.close(), ["self"]))
      }, [
        b("div", null, [
          b("div", Uu, [
            b("strong", null, y(e.label), 1),
            b("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: g[3] || (g[3] = (T) => c.value.close())
            }, " × ")
          ]),
          b("div", Iu, [
            b("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: D.value <= j.value,
              onClick: g[4] || (g[4] = (T) => E(-1))
            }, " ‹ ", 8, Ru),
            b("select", {
              "aria-label": "ماه",
              value: H.value.month,
              onChange: g[5] || (g[5] = (T) => F(H.value.year, +T.target.value))
            }, [
              (k(!0), w(z, null, ae(r.value, (T, oe) => (k(), w("option", {
                key: T,
                value: oe + 1,
                disabled: oe + 1 < (H.value.year === l(j.value).year ? l(j.value).month : 1) || oe + 1 > (H.value.year === l(R.value).year ? l(R.value).month : 12)
              }, y(T), 9, Fu))), 128))
            ], 40, Du),
            b("select", {
              "aria-label": "سال",
              value: H.value.year,
              onChange: g[6] || (g[6] = (T) => F(+T.target.value, H.value.month))
            }, [
              (k(!0), w(z, null, ae(te.value, (T) => (k(), w("option", {
                key: T,
                value: T
              }, y(ke(Ot)(T)), 9, Nu))), 128))
            ], 40, ju),
            b("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: Y.value > R.value,
              onClick: g[7] || (g[7] = (T) => E(1))
            }, " › ", 8, _u)
          ]),
          b("div", {
            class: "ck-grid",
            onKeydown: p
          }, [
            (k(), w(z, null, ae(["ش", "ی", "د", "س", "چ", "پ", "ج"], (T) => b("small", { key: T }, y(T), 1)), 64)),
            (k(!0), w(z, null, ae(ke(yl)(D.value), (T) => (k(), w("span", {
              key: "pad" + T
            }))), 128)),
            (k(!0), w(z, null, ae(Y.value - D.value, (T) => (k(), w("button", {
              type: "button",
              key: T,
              "aria-label": ke(Ot)(T) + " " + r.value[H.value.month - 1] + " " + ke(Ot)(H.value.year),
              tabindex: D.value + T - 1 === C.value ? 0 : -1,
              disabled: !Q(D.value + T - 1),
              "aria-current": D.value + T - 1 === I.value ? "date" : void 0,
              "aria-pressed": D.value + T - 1 === W.value,
              onClick: (oe) => we(D.value + T - 1)
            }, y(ke(Ot)(T)), 9, Lu))), 128))
          ], 32),
          b("div", Bu, [
            b("button", {
              type: "button",
              disabled: !Q(I.value),
              onClick: g[8] || (g[8] = (T) => we(I.value))
            }, " امروز", 8, Hu),
            e.required ? Z("", !0) : (k(), w("button", {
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
function Ki(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const qu = ["for"], Wu = { class: "ck-entry" }, zu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Gu = ["disabled"], Ju = ["aria-label", "disabled"], Yu = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Xu = ["role", "aria-label"], Zu = { key: 0 }, Qu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], ec = { "aria-hidden": "true" }, tc = {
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
  props: /* @__PURE__ */ _t({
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
  emits: /* @__PURE__ */ _t(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = gn(e, "modelValue"), i = t, s = el(), o = _(), r = _(), a = _(!1), u = _(""), c = _(-1), v = xe(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), f = xe(
      () => n.options.map(
        ($) => typeof $ == "string" ? { value: $, label: $ } : $
      )
    ), x = xe(
      () => new Map(f.value.map(($) => [$.value, $.label]))
    ), C = xe(
      () => f.value.map(($) => {
        const V = n.grouped ? $.group || "سایر" : "";
        return {
          item: $,
          key: V,
          term: Ki($.label + " " + V + " " + ($.keywords || ""))
        };
      })
    ), I = xe(() => {
      const $ = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const V = Ki(u.value);
      for (const { item: F, key: E, term: p } of C.value)
        p.includes(V) && ($.has(E) || $.set(E, []), $.get(E).push(F));
      let U = 0;
      return Array.from($, ([F, E]) => ({
        name: F,
        rows: E.map((p) => ({ ...p, index: U++ }))
      }));
    }), j = xe(() => I.value.flatMap(($) => $.rows)), R = ($) => v.value.includes($.value), W = ($) => $.disabled || !R($) && n.multiple && n.max != null && v.value.length >= n.max, H = xe(() => j.value.filter(($) => !W($)));
    function D($) {
      c.value = $, Qn(
        () => {
          var V, U;
          return (U = (V = o.value) == null ? void 0 : V.querySelector('[data-active="true"]')) == null ? void 0 : U.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function Y() {
      var $;
      D((($ = H.value.find(R) || H.value[0]) == null ? void 0 : $.index) ?? -1);
    }
    ut(H, () => {
      a.value && Y();
    }), ut(u, ($) => i("search", $)), ut(
      () => n.disabled,
      ($) => {
        $ && Q();
      }
    );
    function te() {
      n.disabled || a.value || (a.value = !0, Y());
    }
    function Q() {
      a.value = !1, u.value = "", c.value = -1;
    }
    function le($) {
      l.value = v.value.filter((V) => V !== $), r.value.focus();
    }
    function de($) {
      !$ || W($) || (n.multiple ? (R($) ? le($.value) : l.value = [...v.value, $.value], u.value = "") : (l.value = $.value, Q()), r.value.focus());
    }
    function ge($) {
      if ($.isComposing) return;
      if ($.key === "Backspace" && n.multiple && !u.value && v.value.length) {
        $.preventDefault(), le(v.value.at(-1));
        return;
      }
      if ($.key === "Escape" && a.value) {
        $.preventDefault(), $.stopPropagation(), Q();
        return;
      }
      if ($.key === "Tab") {
        Q();
        return;
      }
      if ($.key === "Enter" || !n.searchable && $.key === " ") {
        $.preventDefault(), a.value ? de(j.value[c.value]) : te();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes($.key) || n.searchable && ["Home", "End"].includes($.key) && u.value)
        return;
      $.preventDefault();
      const V = H.value, U = a.value;
      if (te(), !V.length) return;
      const F = V.findIndex((p) => p.index === c.value), E = $.key === "Home" ? 0 : $.key === "End" ? V.length - 1 : U ? (F + ($.key === "ArrowDown" ? 1 : -1) + V.length) % V.length : $.key === "ArrowUp" ? V.length - 1 : Math.max(F, 0);
      D(V[E].index);
    }
    function we($) {
      o.value.contains($.target) || Q();
    }
    return pn(() => document.addEventListener("pointerdown", we)), Zl(() => document.removeEventListener("pointerdown", we)), ($, V) => (k(), w("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: V[5] || (V[5] = (U) => {
        o.value.contains(U.relatedTarget) || Q();
      })
    }, [
      b("label", { for: ke(s) }, y(e.label), 9, qu),
      b("div", Wu, [
        b("input", {
          role: "combobox",
          id: ke(s),
          "aria-expanded": a.value,
          "aria-controls": ke(s) + "-list",
          "aria-activedescendant": a.value && c.value >= 0 ? ke(s) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value ? u.value : e.multiple ? "" : x.value.get(l.value) ?? l.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ge,
          onClick: te,
          onInput: V[0] || (V[0] = (U) => {
            te(), u.value = U.target.value;
          })
        }, null, 40, zu),
        e.clearable && v.value.length ? (k(), w("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: V[1] || (V[1] = (U) => {
            l.value = e.multiple ? [] : null, Q(), r.value.focus();
          })
        }, " × ", 8, Gu)) : Z("", !0),
        b("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: V[2] || (V[2] = Te(() => {
          }, ["prevent"])),
          onClick: V[3] || (V[3] = (U) => {
            r.value.focus(), a.value ? Q() : te();
          })
        }, " ⌄ ", 40, Ju)
      ]),
      se(b("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: ke(s) + "-list",
        onMousedown: V[4] || (V[4] = Te(() => {
        }, ["prevent"]))
      }, [
        (k(!0), w(z, null, ae(I.value, (U) => (k(), w("div", {
          key: U.name,
          role: U.name ? "group" : void 0,
          "aria-label": U.name || void 0
        }, [
          U.name ? (k(), w("strong", Zu, y(U.name), 1)) : Z("", !0),
          (k(!0), w(z, null, ae(U.rows, (F) => (k(), w("div", {
            key: F.value,
            role: "option",
            id: ke(s) + "-opt" + F.index,
            "aria-selected": R(F),
            "aria-disabled": !!W(F),
            "data-active": c.value === F.index,
            onClick: (E) => de(F)
          }, [
            ie(y(F.label), 1),
            b("span", ec, y(R(F) ? "✓" : ""), 1)
          ], 8, Qu))), 128))
        ], 8, Xu))), 128)),
        j.value.length ? Z("", !0) : (k(), w("p", tc, y(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Yu), [
        [va, a.value]
      ]),
      e.multiple && v.value.length ? (k(), w("div", nc, [
        (k(!0), w(z, null, ae(v.value, (U) => (k(), w("span", {
          class: "pill",
          key: U
        }, [
          ie(y(x.value.get(U) ?? U), 1),
          b("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (x.value.get(U) ?? U),
            onClick: (F) => le(U)
          }, " × ", 8, lc)
        ]))), 128))
      ])) : Z("", !0),
      e.multiple && e.max != null ? (k(), w("small", ic, y(v.value.length) + " از " + y(e.max) + " انتخاب شده", 1)) : Z("", !0)
    ], 544));
  }
}, oc = ["id"], rc = ["aria-pressed", "onClick"], ac = { class: "pub-grid" }, uc = ["placeholder", "aria-label"], cc = { class: "pub-line" }, dc = { key: 0 }, fc = ["onClick", "aria-pressed"], hc = ["value"], vc = { key: 0 }, mc = { key: 0 }, pc = { key: 2 }, gc = { value: "" }, bc = ["value"], yc = { class: "pub-line" }, kc = ["aria-label"], xc = ["value"], wc = {
  key: 0,
  class: "pub-check"
}, Sc = ["onUpdate:modelValue"], Cc = ["value"], $c = { class: "pub-line" }, Tc = ["src"], Pc = ["onClick"], Vc = { key: 6 }, Ac = { class: "pub-line" }, Ec = ["onUpdate:modelValue", "aria-label"], Mc = { class: "pub-check" }, Oc = ["disabled"], Uc = ["href"], Ic = ["disabled"], Rc = {
  role: "status",
  "aria-live": "polite"
}, ro = /* @__PURE__ */ Kt({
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
    }, s = _([]), o = _([]), r = _([]), a = _([]), u = _({}), c = _("page"), v = _("header"), f = _(!1), x = _(""), C = _(""), I = _(""), j = _(""), R = _({}), W = _({}), H = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function D(p) {
      const h = p ? { ...p } : t ? {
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
        ...h
      }, j.value = (h.tags || []).join("، ");
      for (const g of Object.keys(H)) {
        const T = h[g] ? new Date(h[g]) : null, oe = T ? new Date(T.getTime() - T.getTimezoneOffset() * 6e4).toISOString() : "";
        R.value[g] = oe.slice(0, 10), W.value[g] = oe.slice(11, 16) || "00:00";
      }
    }
    D();
    async function Y(p, h = "GET", g) {
      const T = await fetch(p, {
        method: h,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: g ? JSON.stringify(g) : void 0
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
    async function te(p) {
      if (!f.value) {
        f.value = !0, x.value = "";
        try {
          await p();
        } catch (h) {
          x.value = h.message;
        } finally {
          f.value = !1;
        }
      }
    }
    async function Q() {
      const [p, h, g] = await Promise.all([
        Y(n),
        Y("/api/v1/catalog/taxonomy"),
        t ? Y("/api/v1/content") : null
      ]);
      s.value = p, r.value = h.terms, o.value = g || p, await le();
    }
    async function le() {
      const p = await Y(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(I.value)
      ), h = a.value.filter(
        (g) => {
          var T;
          return u.value.target === g.id || ((T = u.value.products) == null ? void 0 : T.includes(g.id));
        }
      );
      a.value = [
        ...new Map([...h, ...p].map((g) => [g.id, g])).values()
      ];
    }
    function de(p) {
      t ? v.value = p : c.value = p, C.value = "", x.value = "", D();
    }
    const ge = xe(
      () => s.value.filter(
        (p) => t ? p.location === v.value : p.kind === c.value
      )
    );
    function we(p, h) {
      const g = [p.title || p.name];
      let T = p.parent;
      for (; T && g.length < 10; ) {
        const oe = h.find((Me) => Me.id === T);
        if (!oe) break;
        g.unshift(oe.title || oe.name), T = oe.parent;
      }
      return g.join(" / ");
    }
    const $ = xe(
      () => (t ? ge.value : s.value.filter((p) => p.kind === "category")).filter(
        (p) => p.id !== u.value.id
      )
    ), V = xe(
      () => ge.value.filter((p) => p.title.includes(C.value)).map((p) => ({ ...p, label: we(p, t ? ge.value : s.value) })).sort((p, h) => p.label.localeCompare(h.label))
    );
    function U(p) {
      const h = p === "product" ? a.value : p === "brand" || p === "category" ? r.value.filter((T) => T.kind === p) : o.value.filter(
        (T) => T.kind === (p === "topic" ? "category" : p)
      ), g = h.map((T) => ({ value: T.id, label: we(T, h) }));
      if (p === "product")
        for (const T of t ? [u.value.target] : u.value.products || [])
          T && !g.some((oe) => oe.value === T) && g.push({
            value: T,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + T.slice(0, 8)
          });
      return g;
    }
    function F(p = !1) {
      if (!p && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        x.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const h = { ...u.value };
      delete h.label, !(p && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && te(async () => {
        if (!t) {
          h.tags = j.value.split(/[,،]/).map((g) => g.trim()).filter(Boolean);
          for (const g of Object.keys(H))
            h[g] = R.value[g] ? (/* @__PURE__ */ new Date(
              R.value[g] + "T" + (W.value[g] || "00:00")
            )).toISOString() : null;
        }
        await Y(
          n + (h.id ? "/" + h.id : ""),
          p ? "DELETE" : h.id ? "PUT" : "POST",
          p ? { revision: h.revision } : h
        ), D(), await Q(), x.value = p ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function E(p) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[p.kind] + "/" + encodeURIComponent(p.slug);
    }
    return (p, h) => (k(), w("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: h[25] || (h[25] = Te((g) => g.target.open && te(Q), ["self"]))
    }, [
      b("summary", null, y(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      b("nav", null, [
        (k(!0), w(z, null, ae(t ? i : l, (g, T) => (k(), w("button", {
          "aria-pressed": T === (t ? v.value : c.value),
          onClick: (oe) => de(String(T))
        }, y(g), 9, rc))), 256))
      ]),
      b("div", ac, [
        b("div", null, [
          se(b("input", {
            type: "search",
            "onUpdate:modelValue": h[0] || (h[0] = (g) => C.value = g),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, uc), [
            [Se, C.value]
          ]),
          b("div", cc, [
            b("button", {
              class: "link",
              onClick: h[1] || (h[1] = (g) => D())
            }, y(e.t("＋ مورد جدید", "New entry")), 1),
            b("button", {
              class: "link",
              onClick: h[2] || (h[2] = (g) => te(Q))
            }, y(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !V.value.length && !f.value ? (k(), w("p", dc, y(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : Z("", !0),
          b("ul", null, [
            (k(!0), w(z, null, ae(V.value, (g) => (k(), w("li", {
              key: g.id
            }, [
              b("button", {
                type: "button",
                class: "link",
                onClick: (T) => D(g),
                "aria-pressed": u.value.id === g.id
              }, [
                b("bdi", null, y(g.label), 1),
                b("small", null, y(g.published ? g.start && Date.parse(g.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : g.end && Date.parse(g.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, fc)
            ]))), 128))
          ])
        ]),
        (k(), w("form", {
          onSubmit: h[24] || (h[24] = Te((g) => F(), ["prevent"])),
          key: u.value.id || c.value + v.value
        }, [
          b("label", null, [
            ie(y(e.t("عنوان", "Title")), 1),
            se(b("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": h[3] || (h[3] = (g) => u.value.title = g),
              dir: "auto"
            }, null, 512), [
              [Se, u.value.title]
            ])
          ]),
          t ? (k(), w(z, { key: 0 }, [
            b("label", null, [
              ie(y(e.t("نوع مقصد", "Destination type")), 1),
              se(b("select", {
                name: "destination",
                "onUpdate:modelValue": h[4] || (h[4] = (g) => u.value.kind = g),
                onChange: h[5] || (h[5] = (g) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (k(), w(z, null, ae(l, (g, T) => b("option", { value: T }, y(g), 9, hc)), 64))
              ], 544), [
                [_e, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (k(), w("label", vc, [
              ie(y(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              se(b("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": h[6] || (h[6] = (g) => u.value.target = g),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Se, u.value.target]
              ])
            ])) : Z("", !0)
          ], 64)) : (k(), w(z, { key: 1 }, [
            b("label", null, [
              ie(y(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              se(b("input", {
                name: "slug",
                "onUpdate:modelValue": h[7] || (h[7] = (g) => u.value.slug = g),
                dir: "auto"
              }, null, 512), [
                [Se, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (k(), w("label", mc, [
              ie(y(e.t("پیوند بنر", "Banner URL")), 1),
              se(b("input", {
                dir: "ltr",
                "onUpdate:modelValue": h[8] || (h[8] = (g) => u.value.link = g)
              }, null, 512), [
                [Se, u.value.link]
              ])
            ])) : (k(), w(z, { key: 1 }, [
              b("label", null, [
                ie(y(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                se(b("textarea", {
                  "onUpdate:modelValue": h[9] || (h[9] = (g) => u.value.summary = g),
                  rows: "2"
                }, null, 512), [
                  [Se, u.value.summary]
                ])
              ]),
              b("label", null, [
                ie(y(e.t("متن", "Body")), 1),
                se(b("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": h[10] || (h[10] = (g) => u.value.body = g),
                  rows: "6"
                }, null, 512), [
                  [Se, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (k(), w(z, { key: 2 }, [
              b("label", null, [
                ie(y(e.t("نویسنده", "Author")), 1),
                se(b("input", {
                  "onUpdate:modelValue": h[11] || (h[11] = (g) => u.value.author = g)
                }, null, 512), [
                  [Se, u.value.author]
                ])
              ]),
              b("label", null, [
                ie(y(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                se(b("input", {
                  "onUpdate:modelValue": h[12] || (h[12] = (g) => j.value = g)
                }, null, 512), [
                  [Se, j.value]
                ])
              ])
            ], 64)) : Z("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (k(), w("label", pc, [
            ie(y(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            se(b("select", {
              name: "parent",
              "onUpdate:modelValue": h[13] || (h[13] = (g) => u.value.parent = g)
            }, [
              b("option", gc, y(e.t("ریشه", "Root")), 1),
              (k(!0), w(z, null, ae($.value, (g) => (k(), w("option", {
                value: g.id
              }, y(we(g, $.value)), 9, bc))), 256))
            ], 512), [
              [_e, u.value.parent]
            ])
          ])) : Z("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (k(), w(z, { key: 3 }, [
            b("div", yc, [
              se(b("input", {
                "onUpdate:modelValue": h[14] || (h[14] = (g) => I.value = g),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: h[15] || (h[15] = Ul(Te((g) => te(le), ["prevent"]), ["enter"]))
              }, null, 40, kc), [
                [Se, I.value]
              ]),
              b("button", {
                type: "button",
                class: "link",
                onClick: h[16] || (h[16] = (g) => te(le))
              }, y(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? Z("", !0) : (k(), kt(sc, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": h[17] || (h[17] = (g) => u.value.products = g),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: U("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : Z("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (k(), w(z, { key: 4 }, [
            b("label", null, [
              ie(y(e.t("مقصد", "Destination")), 1),
              se(b("select", {
                required: "",
                "onUpdate:modelValue": h[18] || (h[18] = (g) => u.value.target = g),
                name: "target"
              }, [
                h[26] || (h[26] = b("option", { value: "" }, "—", -1)),
                (k(!0), w(z, null, ae(U(u.value.kind), (g) => (k(), w("option", {
                  value: g.value
                }, y(g.label), 9, xc))), 256))
              ], 512), [
                [_e, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (k(), w("label", wc, [
              se(b("input", {
                type: "checkbox",
                "onUpdate:modelValue": h[19] || (h[19] = (g) => u.value.auto = g)
              }, null, 512), [
                [Hn, u.value.auto]
              ]),
              ie(y(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : Z("", !0)
          ], 64)) : Z("", !0),
          !t && c.value === "collection" ? (k(), w(z, { key: 5 }, [
            (k(), w(z, null, ae(["category", "brand"], (g) => b("label", null, [
              ie(y(g === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              se(b("select", {
                "onUpdate:modelValue": (T) => u.value[g] = T
              }, [
                h[27] || (h[27] = b("option", { value: "" }, "—", -1)),
                (k(!0), w(z, null, ae(U(g), (T) => (k(), w("option", {
                  value: T.value
                }, y(T.label), 9, Cc))), 256))
              ], 8, Sc), [
                [_e, u.value[g]]
              ])
            ])), 64)),
            b("label", null, [
              ie(y(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              se(b("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": h[20] || (h[20] = (g) => u.value.maxPrice = g)
              }, null, 512), [
                [
                  Se,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : Z("", !0),
          (k(!0), w(z, null, ae(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (g) => (k(), w("div", $c, [
            u.value[g] ? (k(), w("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[g] + "?thumb=1",
              alt: ""
            }, null, 8, Tc)) : Z("", !0),
            ue(Kn, {
              t: e.t,
              label: g === "icon" ? e.t("انتخاب آیکون", "Pick icon") : g === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (T) => u.value[g] = T
            }, null, 8, ["t", "label", "onPick"]),
            u.value[g] ? (k(), w("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (T) => u.value[g] = ""
            }, y(e.t("برداشتن", "Remove")), 9, Pc)) : Z("", !0)
          ]))), 256)),
          b("label", null, [
            ie(y(e.t("ترتیب", "Position")), 1),
            se(b("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": h[21] || (h[21] = (g) => u.value.position = g),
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
          t ? Z("", !0) : (k(), w("details", Vc, [
            b("summary", null, y(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (k(), w(z, null, ae(H, (g, T) => b("div", Ac, [
              ue(Ku, {
                modelValue: R.value[T],
                "onUpdate:modelValue": (oe) => R.value[T] = oe,
                label: g,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              se(b("input", {
                type: "time",
                "onUpdate:modelValue": (oe) => W.value[T] = oe,
                "aria-label": g
              }, null, 8, Ec), [
                [Se, W.value[T]]
              ])
            ])), 64))
          ])),
          b("label", Mc, [
            se(b("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": h[22] || (h[22] = (g) => u.value.published = g)
            }, null, 512), [
              [Hn, u.value.published]
            ]),
            ie(y(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          b("button", { disabled: f.value }, y(e.t("ذخیره تغییرها", "Save entry")), 9, Oc),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (k(), w("a", {
            key: 7,
            href: E(u.value),
            target: "_blank",
            rel: "noopener"
          }, y(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Uc)) : Z("", !0),
          u.value.id ? (k(), w("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: f.value,
            onClick: h[23] || (h[23] = (g) => F(!0))
          }, y(e.t("حذف مورد", "Delete entry")), 9, Ic)) : Z("", !0),
          b("p", Rc, y(f.value ? e.t("در حال دریافت…", "Loading…") : x.value), 1)
        ], 32))
      ])
    ], 40, oc));
  }
}), Dc = (e) => () => q(ro, { t: e, module: "content" }), Fc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dc
}, Symbol.toStringTag, { value: "Module" })), jc = (e) => {
  const t = _(!1);
  return () => q("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? q(io, { t: e }) : null
  ]);
}, Nc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jc
}, Symbol.toStringTag, { value: "Module" })), _c = (e) => () => q(ro, { t: e, module: "navigation" }), Lc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _c
}, Symbol.toStringTag, { value: "Module" }));
function Bc(e) {
  const t = _(), n = _([]), l = _([]), i = _(""), s = _(), o = _(""), r = _(!1);
  async function a() {
    const v = await fetch("/api/v1/catalog/variants");
    if (!v.ok) throw Error();
    const f = await v.json();
    n.value = f.rows, l.value = f.units;
  }
  a().catch(() => o.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(v) {
    v.preventDefault();
    const f = s.value;
    if (!f || r.value) return;
    const x = new FormData(v.target), C = (j) => x.get(j) === "" ? null : Number(x.get(j)), I = {
      Media: t.value,
      Revision: f.revision,
      Code: x.get("code"),
      Barcode: x.get("barcode") || null,
      IsActive: x.has("active"),
      IsSellable: x.has("sellable"),
      Price: C("price"),
      Stock: C("stock"),
      TaxRate: C("tax"),
      DutyRate: C("duty"),
      PrimaryUnitId: x.get("primary") || null,
      SecondaryUnitId: x.get("secondary") || null,
      UnitsRatio: C("ratio"),
      ConsumerFee: f.item.consumerFee,
      Weight: f.item.weight,
      Volume: f.item.volume
    };
    r.value = !0;
    try {
      const j = await fetch("/api/v1/catalog/variants/" + f.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(I) });
      if (j.status === 409) {
        o.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!j.ok) throw Error();
      await a(), s.value = void 0, o.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      o.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      r.value = !1;
    }
  }
  function c(v) {
    var j;
    const f = v.item, x = (R, W, H, D = "number", Y = {}) => q("label", [R, q("input", { type: D, name: W, value: H, dir: "ltr", min: 0, step: "any", ...Y })]), C = (R, W, H) => q("label", [R, q("select", { name: W, value: (H == null ? void 0 : H.id) || "" }, [q("option", { value: "" }, "—"), ...l.value.map((D) => q("option", { value: D.id }, D.title))])]), I = (R, W, H) => q("label", { class: "check" }, [q("input", { type: "checkbox", name: R, checked: H }), W]);
    return q("form", { key: f.id, onSubmit: u }, [
      q("h2", f.title),
      q("div", { class: "gallery" }, (t.value ?? ((j = v.images) == null ? void 0 : j.map((R) => R.url)) ?? []).map((R, W, H) => q("div", { key: R }, [
        q("img", { src: R, alt: f.title, width: 72, height: 72 }),
        q("button", { type: "button", class: "link", disabled: W === 0, onClick: () => t.value = [R, ...H.filter((D) => D !== R)] }, e("تصویر اصلی", "Cover")),
        q("button", { type: "button", class: "link", onClick: () => t.value = H.filter((D) => D !== R) }, e("برداشتن", "Remove"))
      ]))),
      q(Kn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (R) => {
        var H;
        const W = t.value ?? ((H = v.images) == null ? void 0 : H.map((D) => D.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...W, "/media/library/" + R]));
      } }),
      q("div", { class: "pair" }, [x(e("کد کالا", "SKU"), "code", f.code, "text", { required: !0 }), x(e("بارکد", "Barcode"), "barcode", f.barcode, "text")]),
      q("div", { class: "pair" }, [x(e("قیمت به ریال", "Price in IRR"), "price", v.price, "number", { required: !0, min: 1, step: 1 }), x(e("موجودی", "Stock"), "stock", f.totalInventory, "number", { required: !0, step: 1 })]),
      q("div", { class: "pair" }, [C(e("واحد اصلی", "Primary unit"), "primary", f.primaryUnit), C(e("واحد دوم", "Secondary unit"), "secondary", f.secondaryUnit)]),
      x(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", f.unitsRatio),
      q("div", { class: "pair" }, [x(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", f.taxRate), x(e("نرخ عوارض", "Duty rate"), "duty", f.dutyRate)]),
      q("div", { class: "pair" }, [I("active", e("فعال", "Active"), f.isActive), I("sellable", e("قابل فروش", "Sellable"), f.isSellable)]),
      q("button", { disabled: r.value }, e("ذخیره تغییرات", "Save changes")),
      q("button", { type: "button", class: "link", onClick: () => {
        s.value = void 0, o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const v = n.value.filter((f) => (f.item.title + " " + f.item.code).toLowerCase().includes(i.value.toLowerCase()));
    return q("aside", { id: "products" }, [
      q("h2", e("مدیریت کالاها", "Manage products")),
      o.value ? q("p", { role: "status" }, o.value) : null,
      s.value ? c(s.value) : q("div", [
        q("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: i.value, onInput: (f) => i.value = f.target.value }),
        q("p", e("تعداد اقلام", "Items") + " · " + v.length),
        ...v.slice(0, 100).map((f) => q("button", { key: f.item.id, class: "variant", onClick: () => {
          t.value = void 0, s.value = f, o.value = "";
        } }, [
          q("strong", f.item.title),
          q("bdi", f.item.code),
          q("span", f.item.isActive && f.item.isSellable ? e("موجودی ", "Stock ") + f.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        v.length > 100 ? q("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const Hc = "after", Kc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bc,
  placement: Hc
}, Symbol.toStringTag, { value: "Module" })), qc = ["disabled", "aria-pressed", "onClick"], Wc = {
  key: 0,
  role: "alert"
}, zc = {
  key: 1,
  role: "status"
}, Gc = ["inert"], Jc = ["aria-pressed", "onClick"], Yc = { key: 0 }, Xc = { value: "" }, Zc = ["disabled", "value"], Qc = {
  key: 1,
  class: "pair"
}, ed = {
  key: 0,
  class: "tax-asset"
}, td = {
  key: 1,
  class: "tax-asset"
}, nd = ["value"], ld = { key: 0 }, id = { key: 1 }, sd = ["aria-pressed", "onClick"], od = { key: 0 }, rd = ["value"], ad = { key: 0 }, ud = { key: 1 }, cd = ["value"], dd = ["onUpdate:modelValue"], fd = ["value"], hd = ["onUpdate:modelValue", "inputmode"], vd = /* @__PURE__ */ Kt({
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
    ], l = _("category"), i = _([]), s = _([]), o = _(), r = _(""), a = _(!1), u = _(""), c = _(""), v = _(!1), f = _([]), x = _(), C = _(), I = _(""), j = _(""), R = xe(() => {
      const F = [];
      function E(p, h) {
        for (const g of p) {
          const T = h + g.name;
          F.push({ id: g.id, name: T }), E(g.children || [], T + " / ");
        }
      }
      return E(s.value, ""), F;
    }), W = xe(() => i.value.filter((F) => F.kind === "brand")), H = xe(() => i.value.filter((F) => F.kind === "attribute")), D = xe(
      () => l.value === "category" ? R.value : l.value === "brand" ? W.value : H.value
    );
    async function Y(F, E = "GET", p) {
      const h = await fetch("/api/v1/catalog/" + F, {
        method: E,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(p),
        cache: "no-store"
      });
      if (!h.ok) throw h.status;
      if (h.status !== 204) return h.json();
    }
    async function te(F) {
      if (!a.value) {
        a.value = !0, u.value = "", c.value = "";
        try {
          await F();
        } catch (E) {
          c.value = E === 409 ? e.t(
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
    async function Q() {
      const F = await Y("taxonomy");
      i.value = F.terms, s.value = F.tree, v.value = !0;
    }
    function le(F = "") {
      var p;
      const E = i.value.find((h) => h.id === F);
      o.value = E ? { ...E, parent: E.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, r.value = ((p = E == null ? void 0 : E.options) == null ? void 0 : p.join(`
`)) || "";
    }
    function de(F) {
      te(async () => {
        l.value = F, o.value = void 0, x.value = void 0, C.value = void 0, await Q(), F === "group" && await $("");
      });
    }
    function ge() {
      te(async () => {
        const F = { ...o.value };
        F.kind === "attribute" && (F.options = F.type === "choice" ? r.value.split(/\r?\n/).map((E) => E.trim()).filter(Boolean) : []), await Y(F.id ? "terms/" + F.id : "terms", F.id ? "PUT" : "POST", F), o.value = void 0, await Q(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function we() {
      const F = o.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + F.name) && te(async () => {
        await Y("terms/" + F.id, "DELETE", { revision: F.revision }), o.value = void 0, await Q(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function $(F) {
      const E = await Y(
        "groups?" + (F ? "after=" + F + "&" : "") + "q=" + encodeURIComponent(I.value)
      );
      f.value = E, j.value = F, x.value = void 0, C.value = void 0;
    }
    function V(F) {
      te(async () => {
        const E = await Y("groups/" + F.id);
        x.value = F, C.value = E;
      });
    }
    function U() {
      te(async () => {
        const F = C.value, E = Object.fromEntries(
          Object.entries(F.values).filter(([, p]) => p == null ? void 0 : p.trim())
        );
        await Y("groups/" + x.value.id, "PUT", {
          ...F,
          values: E,
          primary: F.categories.length === 1 ? F.categories[0] : F.categories.length ? F.primary : ""
        }), F.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (F, E) => (k(), w("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: E[18] || (E[18] = (p) => {
        p.target.open && !v.value && de("category");
      })
    }, [
      b("summary", null, y(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      b("nav", null, [
        (k(), w(z, null, ae(t, ([p, h]) => b("button", {
          key: p,
          type: "button",
          disabled: a.value,
          "aria-pressed": l.value === p,
          onClick: (g) => de(p)
        }, y(h), 9, qc)), 64))
      ]),
      c.value ? (k(), w("p", Wc, y(c.value), 1)) : Z("", !0),
      u.value ? (k(), w("p", zc, y(u.value), 1)) : Z("", !0),
      v.value ? (k(), w("div", {
        key: 2,
        class: "tax-grid",
        inert: a.value
      }, [
        l.value !== "group" ? (k(), w(z, { key: 0 }, [
          b("div", null, [
            b("button", {
              type: "button",
              onClick: E[0] || (E[0] = (p) => le())
            }, y(e.t("افزودن", "Add")), 1),
            b("ul", null, [
              (k(!0), w(z, null, ae(D.value, (p) => {
                var h;
                return k(), w("li", {
                  key: p.id
                }, [
                  b("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": p.id === ((h = o.value) == null ? void 0 : h.id),
                    onClick: (g) => le(p.id)
                  }, y(p.name), 9, Jc)
                ]);
              }), 128))
            ])
          ]),
          o.value ? (k(), w("form", {
            key: o.value.id,
            onSubmit: Te(ge, ["prevent"])
          }, [
            ue(qe, {
              modelValue: o.value.name,
              "onUpdate:modelValue": E[1] || (E[1] = (p) => o.value.name = p),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: o.value.slug,
              "onUpdate:modelValue": E[2] || (E[2] = (p) => o.value.slug = p),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            ue(qe, {
              modelValue: o.value.position,
              "onUpdate:modelValue": E[3] || (E[3] = (p) => o.value.position = p),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            l.value === "category" ? (k(), w("label", Yc, [
              ie(y(e.t("والد", "Parent")), 1),
              se(b("select", {
                "onUpdate:modelValue": E[4] || (E[4] = (p) => o.value.parent = p)
              }, [
                b("option", Xc, y(e.t("ریشه", "Root")), 1),
                (k(!0), w(z, null, ae(R.value, (p) => (k(), w("option", {
                  key: p.id,
                  disabled: p.id === o.value.id,
                  value: p.id
                }, y(p.name), 9, Zc))), 128))
              ], 512), [
                [_e, o.value.parent]
              ])
            ])) : Z("", !0),
            l.value !== "attribute" ? (k(), w("div", Qc, [
              ue(qe, {
                modelValue: o.value.image,
                "onUpdate:modelValue": E[5] || (E[5] = (p) => o.value.image = p),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              ue(qe, {
                modelValue: o.value.icon,
                "onUpdate:modelValue": E[6] || (E[6] = (p) => o.value.icon = p),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              ue(Kn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: E[7] || (E[7] = (p) => {
                  o.value && (o.value.image = p);
                })
              }, null, 8, ["t", "label"]),
              ue(Kn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: E[8] || (E[8] = (p) => {
                  o.value && (o.value.icon = p);
                })
              }, null, 8, ["t", "label"]),
              o.value.image ? (k(), w("small", ed, "media/taxonomy/" + y(o.value.image) + ".webp", 1)) : Z("", !0),
              o.value.icon ? (k(), w("small", td, "media/icons/" + y(o.value.icon) + ".webp", 1)) : Z("", !0)
            ])) : (k(), w(z, { key: 2 }, [
              b("label", null, [
                ie(y(e.t("نوع مقدار", "Value type")), 1),
                se(b("select", {
                  "onUpdate:modelValue": E[9] || (E[9] = (p) => o.value.type = p)
                }, [
                  (k(), w(z, null, ae(n, ([p, h]) => b("option", {
                    key: p,
                    value: p
                  }, y(h), 9, nd)), 64))
                ], 512), [
                  [_e, o.value.type]
                ])
              ]),
              o.value.type === "choice" ? (k(), w("label", ld, [
                ie(y(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                se(b("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": E[10] || (E[10] = (p) => r.value = p)
                }, null, 512), [
                  [Se, r.value]
                ])
              ])) : Z("", !0)
            ], 64)),
            b("button", null, y(e.t("ذخیره", "Save")), 1),
            o.value.id ? (k(), w("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: we
            }, y(e.t("حذف", "Delete")), 1)) : Z("", !0)
          ], 32)) : (k(), w("p", id, y(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (k(), w(z, { key: 1 }, [
          b("div", null, [
            b("form", {
              class: "tax-search",
              onSubmit: E[12] || (E[12] = Te((p) => te(() => $("")), ["prevent"]))
            }, [
              ue(qe, {
                modelValue: I.value,
                "onUpdate:modelValue": E[11] || (E[11] = (p) => I.value = p),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              b("button", null, y(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            b("ul", null, [
              (k(!0), w(z, null, ae(f.value, (p) => {
                var h;
                return k(), w("li", {
                  key: p.id
                }, [
                  b("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": p.id === ((h = x.value) == null ? void 0 : h.id),
                    onClick: (g) => V(p)
                  }, y(p.name) + " · " + y(p.id), 9, sd)
                ]);
              }), 128))
            ]),
            f.value.length ? Z("", !0) : (k(), w("p", od, y(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            j.value ? (k(), w("button", {
              key: 1,
              class: "link",
              onClick: E[13] || (E[13] = (p) => te(() => $("")))
            }, y(e.t("از ابتدا", "First page")), 1)) : Z("", !0),
            f.value.length === 50 ? (k(), w("button", {
              key: 2,
              onClick: E[14] || (E[14] = (p) => te(() => $(f.value.at(-1).id)))
            }, y(e.t("ادامه", "More")), 1)) : Z("", !0)
          ]),
          C.value && x.value ? (k(), w("form", {
            key: 0,
            onSubmit: Te(U, ["prevent"])
          }, [
            b("h2", null, y(x.value.name), 1),
            b("label", null, [
              ie(y(e.t("برند", "Brand")), 1),
              se(b("select", {
                "onUpdate:modelValue": E[15] || (E[15] = (p) => C.value.brand = p)
              }, [
                E[19] || (E[19] = b("option", { value: "" }, "—", -1)),
                (k(!0), w(z, null, ae(W.value, (p) => (k(), w("option", {
                  key: p.id,
                  value: p.id
                }, y(p.name), 9, rd))), 128))
              ], 512), [
                [_e, C.value.brand]
              ])
            ]),
            R.value.length ? (k(), w("fieldset", ad, [
              b("legend", null, y(e.t("دسته‌ها", "Categories")), 1),
              (k(!0), w(z, null, ae(R.value, (p) => (k(), kt(Mn, {
                key: p.id,
                value: p.id,
                modelValue: C.value.categories,
                "onUpdate:modelValue": E[16] || (E[16] = (h) => C.value.categories = h)
              }, {
                default: Tt(() => [
                  ie(y(p.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : Z("", !0),
            C.value.categories.length > 1 ? (k(), w("label", ud, [
              ie(y(e.t("دستهٔ اصلی", "Primary category")), 1),
              se(b("select", {
                required: "",
                "onUpdate:modelValue": E[17] || (E[17] = (p) => C.value.primary = p)
              }, [
                (k(!0), w(z, null, ae(R.value.filter(
                  (p) => C.value.categories.includes(p.id)
                ), (p) => (k(), w("option", {
                  key: p.id,
                  value: p.id
                }, y(p.name), 9, cd))), 128))
              ], 512), [
                [_e, C.value.primary]
              ])
            ])) : Z("", !0),
            (k(!0), w(z, null, ae(H.value, (p) => (k(), w("label", {
              key: p.id
            }, [
              ie(y(p.name) + " ", 1),
              p.type === "choice" || p.type === "boolean" ? se((k(), w("select", {
                key: 0,
                "onUpdate:modelValue": (h) => C.value.values[p.id] = h
              }, [
                E[20] || (E[20] = b("option", { value: "" }, "—", -1)),
                (k(!0), w(z, null, ae(p.type === "choice" ? p.options : ["true", "false"], (h) => (k(), w("option", {
                  key: h,
                  value: h
                }, y(p.type === "boolean" ? h === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : h), 9, fd))), 128))
              ], 8, dd)), [
                [_e, C.value.values[p.id]]
              ]) : se((k(), w("input", {
                key: 1,
                "onUpdate:modelValue": (h) => C.value.values[p.id] = h,
                inputmode: p.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, hd)), [
                [Se, C.value.values[p.id]]
              ])
            ]))), 128)),
            b("button", null, y(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : Z("", !0)
        ], 64))
      ], 8, Gc)) : Z("", !0)
    ], 32));
  }
}), md = (e) => () => q(vd, { t: e }), pd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: md
}, Symbol.toStringTag, { value: "Module" })), gd = { class: "home-editor" }, bd = ["disabled"], yd = ["onUpdate:modelValue"], kd = ["onUpdate:modelValue"], xd = { key: 0 }, wd = ["onUpdate:modelValue", "required"], Sd = { value: "" }, Cd = ["value"], $d = ["value"], Td = ["disabled", "onClick"], Pd = ["disabled", "onClick"], Vd = ["onClick"], Ad = ["disabled", "onClick"], Ed = ["onClick"], Md = ["value"], Od = ["disabled"], Ud = { role: "status" }, Id = ["disabled"], qi = "/api/v1/themes/home", Rd = /* @__PURE__ */ Kt({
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
    }, n = _(), l = _([]), i = _("banner"), s = _(""), o = _(!1);
    async function r() {
      o.value = !0;
      try {
        const [c, v] = await Promise.all([
          fetch(qi),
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
    async function a() {
      o.value = !0;
      try {
        const c = await fetch(qi, {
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
      const f = n.value.sections;
      f.splice(c + v, 0, f.splice(c, 1)[0]);
    }
    return pn(r), (c, v) => (k(), w("details", gd, [
      b("summary", null, y(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      b("p", null, y(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (k(), w("form", {
        key: 0,
        onSubmit: Te(a, ["prevent"])
      }, [
        b("fieldset", { disabled: o.value }, [
          (k(!0), w(z, null, ae(n.value.sections, (f, x) => (k(), w("div", {
            key: x,
            class: "section-row"
          }, [
            b("strong", null, y(x + 1) + " · " + y(t[f.kind]), 1),
            b("label", null, [
              ie(y(e.t("عنوان دلخواه", "Heading")), 1),
              se(b("input", {
                "onUpdate:modelValue": (C) => f.heading = C,
                maxlength: "90"
              }, null, 8, yd), [
                [Se, f.heading]
              ])
            ]),
            b("label", null, [
              ie(y(f.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              se(b("input", {
                type: "number",
                "onUpdate:modelValue": (C) => f.limit = C,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, kd), [
                [
                  Se,
                  f.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(f.kind) ? (k(), w("label", xd, [
              ie(y(e.t("منبع", "Source")) + " ", 1),
              se(b("select", {
                "onUpdate:modelValue": (C) => f.target = C,
                required: f.kind === "showcase"
              }, [
                b("option", Sd, y(f.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (k(!0), w(z, null, ae(l.value.filter(
                  (C) => C.kind === (f.kind === "showcase" ? "collection" : f.kind)
                ), (C) => (k(), w("option", {
                  key: C.id,
                  value: C.id
                }, y(C.title), 9, Cd))), 128)),
                f.target && !l.value.some((C) => C.id === f.target) ? (k(), w("option", {
                  key: 0,
                  value: f.target,
                  disabled: ""
                }, y(e.t("حذف شده", "Deleted")), 9, $d)) : Z("", !0)
              ], 8, wd), [
                [_e, f.target]
              ])
            ])) : Z("", !0),
            b("nav", null, [
              b("button", {
                class: "link",
                type: "button",
                disabled: !x,
                onClick: (C) => u(x, -1)
              }, y(e.t("بالاتر", "Up")), 9, Td),
              b("button", {
                class: "link",
                type: "button",
                disabled: x === n.value.sections.length - 1,
                onClick: (C) => u(x, 1)
              }, y(e.t("پایین‌تر", "Down")), 9, Pd),
              f.kind !== "products" ? (k(), w(z, { key: 0 }, [
                b("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => f.hidden = !f.hidden
                }, y(f.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Vd),
                b("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (C) => n.value.sections.splice(x + 1, 0, { ...f })
                }, y(e.t("تکثیر", "Duplicate")), 9, Ad),
                b("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => n.value.sections.splice(x, 1)
                }, y(e.t("حذف", "Delete")), 9, Ed)
              ], 64)) : Z("", !0)
            ])
          ]))), 128)),
          b("label", null, [
            ie(y(e.t("بخش جدید", "New section")), 1),
            se(b("select", {
              "onUpdate:modelValue": v[0] || (v[0] = (f) => i.value = f)
            }, [
              (k(!0), w(z, null, ae(Object.keys(t).filter((f) => f !== "products"), (f) => (k(), w("option", {
                key: f,
                value: f
              }, y(t[f]), 9, Md))), 128))
            ], 512), [
              [_e, i.value]
            ])
          ]),
          b("nav", null, [
            b("button", {
              type: "button",
              class: "link",
              disabled: n.value.sections.length >= 16,
              onClick: v[1] || (v[1] = (f) => n.value.sections.push({
                kind: i.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, y(e.t("افزودن بخش", "Add section")), 9, Od),
            b("button", null, y(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, bd)
      ], 32)) : Z("", !0),
      b("p", Ud, y(s.value), 1),
      b("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: r
      }, y(e.t("بازخوانی", "Reload")), 9, Id)
    ]));
  }
}), Dd = { class: "theme-panel" }, Fd = ["disabled"], jd = { role: "status" }, Nd = { key: 0 }, _d = ["href"], Ld = ["disabled"], Bd = ["disabled", "onClick"], Wi = "/api/v1/themes", Hd = /* @__PURE__ */ Kt({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = _(), n = _(!1), l = _(""), i = _(), s = xe(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function o() {
      const u = await fetch(Wi);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function r(u, c) {
      var v;
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          if (u !== void 0) {
            const f = await fetch(Wi + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (v = t.value) == null ? void 0 : v.revision })
            });
            if (f.status === 409)
              l.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (f.status === 400 || f.status === 413)
              l.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (f.ok) l.value = c ? e.t(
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
    return pn(() => r()), (u, c) => (k(), w("div", Dd, [
      ue(Rd, { t: e.t }, null, 8, ["t"]),
      b("form", {
        onSubmit: Te(a, ["prevent"])
      }, [
        b("label", null, [
          ie(y(e.t(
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
        b("button", { disabled: n.value }, y(e.t("نصب قالب", "Install theme")), 9, Fd)
      ], 32),
      b("p", jd, y(l.value), 1),
      t.value ? (k(!0), w(z, { key: 0 }, ae(s.value, (v) => (k(), w("div", {
        class: "theme-version",
        key: v.id
      }, [
        b("strong", null, [
          b("bdi", null, y(v.name), 1),
          c[2] || (c[2] = ie()),
          b("bdi", null, y(v.version), 1)
        ]),
        t.value.active === v.id ? (k(), w("small", Nd, y(e.t("فعال", "Active")), 1)) : Z("", !0),
        b("a", {
          href: "/?theme_preview=" + v.id,
          target: "_blank",
          rel: "noopener"
        }, y(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, _d),
        t.value.previous === v.id ? (k(), w("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: c[0] || (c[0] = (f) => r("/rollback"))
        }, y(e.t("بازگشت به این نسخه", "Restore this version")), 9, Ld)) : t.value.active !== v.id ? (k(), w("button", {
          key: 2,
          disabled: n.value,
          onClick: (f) => r("/" + v.id + "/activate")
        }, y(e.t("فعال‌سازی", "Activate")), 9, Bd)) : Z("", !0)
      ]))), 128)) : n.value ? Z("", !0) : (k(), w("button", {
        key: 1,
        onClick: c[1] || (c[1] = (v) => r())
      }, y(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Kd = (e) => {
  const t = _(!1);
  return () => q("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("قالب فروشگاه", "Themes")),
    t.value ? q(Hd, { t: e }) : null
  ]);
}, qd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kd
}, Symbol.toStringTag, { value: "Module" })), Wd = /* @__PURE__ */ Object.assign({ "./pages/content.ts": Fc, "./pages/library.ts": Nc, "./pages/navigation.ts": Lc, "./pages/products.ts": Kc, "./pages/taxonomy.ts": pd, "./pages/themes.ts": qd });
function zd(e, t) {
  const n = [], l = [];
  for (const i of e) {
    const s = Wd["./pages/" + i + ".ts"];
    if (!s) continue;
    (s.placement === "after" ? l : n).push(s.default(t));
  }
  return { before: n, after: l };
}
const { mode: ao, unit: Gd, name: Jd } = document.body.dataset, $t = ao === "setup", at = ao === "admin", Rl = _(document.documentElement.lang), ce = (e, t) => Rl.value === "fa" ? e : t, on = _(""), qn = _(!1), uo = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Mt = _([uo()]), Wn = _(Gd || "IRT");
function lt(e, t, n = "text", l = {}) {
  return q("label", [e, q("input", { name: t, type: n, required: !0, ...l })]);
}
async function Dl(e, t) {
  qn.value = !0, on.value = "";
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
    on.value = n.status === 429 ? ce("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : at ? ce("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : ce("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    on.value = ce("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    qn.value = !1;
  }
}
function Yd(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (at) {
    const n = Mt.value.map((l, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (Wn.value === "IRT" ? 10 : 1) }));
    return Dl("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Dl($t ? "/setup" : "/login", Object.fromEntries(t));
}
function kl(e, t, n, l, i) {
  return q("label", [e, q("select", { name: t, value: l, onChange: (s) => i(s.target.value) }, n.map(([s, o]) => q("option", { value: s }, o)))]);
}
const Xd = () => Wn.value === "IRT" ? ce("تومان", "Toman") : ce("ریال", "Rial");
var Gi, Ji;
const co = new Set((Ji = (Gi = document.getElementById("app")) == null ? void 0 : Gi.dataset.pages) == null ? void 0 : Ji.trim().split(/\s+/));
Da({ setup() {
  const e = zd(co, ce);
  return () => [...e.before.map((t) => t()), q("form", { onSubmit: Yd }, [
    q("small", $t ? "CARVANAK   /   01" : Jd),
    q("h1", at ? ce("افزودن کالا", "New product") : $t ? ce("فروشگاه‌تان را بسازید", "Create your store") : ce("ورود مدیر", "Admin sign in")),
    ...$t ? [
      kl(ce("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Rl.value, (t) => {
        Rl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      lt(ce("نام فروشگاه", "Store name"), "Name"),
      q("div", { class: "pair" }, [kl(ce("نوع فروشگاه", "Store type"), "Kind", [["physical", ce("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), kl(ce("واحد نمایش", "Display currency"), "Unit", [["IRT", ce("تومان", "Toman")], ["IRR", ce("ریال", "Rial")]], Wn.value, (t) => Wn.value = t)]),
      lt(ce("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...at ? [
      lt(ce("نام کالا", "Product name"), "Name"),
      ...Mt.value.map((t, n) => q("fieldset", { key: n }, [
        q("legend", ce("قلم ", "Item ") + (n + 1)),
        q("div", { class: "pair" }, [lt(ce("رنگ", "Color"), "color" + n, "text", { required: !1 }), lt(ce("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        q("div", { class: "pair" }, [lt(ce("قیمت", "Price") + " (" + Xd() + ")", "price" + n, "number", { min: 1 }), lt(ce("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      q("button", { type: "button", class: "link", disabled: Mt.value.length >= 100, onClick: () => Mt.value.push(uo()) }, ce("+ افزودن تنوع", "+ Add variant")),
      Mt.value.length > 1 ? q("button", { type: "button", class: "link", onClick: () => Mt.value.pop() }, ce("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [lt(ce("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), lt($t ? ce("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : ce("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: $t ? "new-password" : "current-password" })],
    on.value ? q("span", { role: "alert" }, on.value) : null,
    q("button", { disabled: qn.value }, qn.value ? "…" : at ? ce("انتشار کالا", "Publish product") : $t ? ce("ساخت فروشگاه", "Create store") : ce("ورود", "Sign in")),
    at ? q("button", { class: "link", type: "button", onClick: () => Dl("/logout", {}) }, ce("خروج", "Sign out")) : null
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function zi() {
  const e = location.hash.slice(1);
  if (!at || !co.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
at && (zi(), window.addEventListener("hashchange", zi));
