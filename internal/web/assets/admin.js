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
const fe = {}, It = [], et = () => {
}, Xi = () => !1, zn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), jl = (e) => e.startsWith("onUpdate:"), Pe = Object.assign, Nl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ho = Object.prototype.hasOwnProperty, he = (e, t) => ho.call(e, t), X = Array.isArray, Rt = (e) => vn(e) === "[object Map]", Kt = (e) => vn(e) === "[object Set]", ci = (e) => vn(e) === "[object Date]", le = (e) => typeof e == "function", Ce = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", pe = (e) => e !== null && typeof e == "object", Yi = (e) => (pe(e) || le(e)) && le(e.then) && le(e.catch), Zi = Object.prototype.toString, vn = (e) => Zi.call(e), mo = (e) => vn(e).slice(8, -1), Qi = (e) => vn(e) === "[object Object]", _l = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ Fl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Gn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, po = /-\w/g, ct = Gn(
  (e) => e.replace(po, (t) => t.slice(1).toUpperCase())
), go = /\B([A-Z])/g, ht = Gn(
  (e) => e.replace(go, "-$1").toLowerCase()
), es = Gn((e) => e.charAt(0).toUpperCase() + e.slice(1)), al = Gn(
  (e) => e ? `on${es(e)}` : ""
), _e = (e, t) => !Object.is(e, t), Tn = (e, ...t) => {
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
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], i = Ce(l) ? wo(l) : Ll(l);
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
const xo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", So = /* @__PURE__ */ Fl(xo);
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
  if (n = X(e), l = X(t), n || l)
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
const ls = (e) => !!(e && e.__v_isRef === !0), k = (e) => Ce(e) ? e : e == null ? "" : X(e) || pe(e) && (e.toString === Zi || !le(e.toString)) ? ls(e) ? k(e.value) : JSON.stringify(e, is, 2) : String(e), is = (e, t) => ls(t) ? is(e, t.value) : Rt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, i], s) => (n[ul(l, s) + " =>"] = i, n),
    {}
  )
} : Kt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ul(n))
} : ze(t) ? ul(t) : pe(t) && !X(t) && !Qi(t) ? String(t) : t, ul = (e, t = "") => {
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
let Ne;
class $o {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Ne, !t && Ne && (this.index = (Ne.scopes || (Ne.scopes = [])).push(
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
      const n = Ne;
      try {
        return Ne = this, t();
      } finally {
        Ne = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ne, Ne = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Ne = this.prevScope, this.prevScope = void 0);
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
  return Ne;
}
let ye;
const cl = /* @__PURE__ */ new WeakSet();
class ss {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ne && Ne.active && Ne.effects.push(this);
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
    wl(this) && this.run();
  }
  get dirty() {
    return wl(this);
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
function wl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (cs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function cs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rn) || (e.globalVersion = rn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !wl(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ye, l = We;
  ye = e, We = !0;
  try {
    as(e);
    const i = e.fn(e._value);
    (t.version === 0 || _e(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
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
class Xn {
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
const xl = /* @__PURE__ */ new WeakMap(), Pt = Symbol(
  ""
), Sl = Symbol(
  ""
), an = Symbol(
  ""
);
function Ve(e, t, n) {
  if (We && ye) {
    let l = xl.get(e);
    l || xl.set(e, l = /* @__PURE__ */ new Map());
    let i = l.get(n);
    i || (l.set(n, i = new Xn()), i.map = l, i.key = n), i.track();
  }
}
function st(e, t, n, l, i, s) {
  const o = xl.get(e);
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
    const a = X(e), u = a && _l(n);
    if (a && n === "length") {
      const c = Number(l);
      o.forEach((v, f) => {
        (f === "length" || f === an || !ze(f) && f >= c) && r(v);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), u && r(o.get(an)), t) {
        case "add":
          a ? u && r(o.get("length")) : (r(o.get(Pt)), Rt(e) && r(o.get(Sl)));
          break;
        case "delete":
          a || (r(o.get(Pt)), Rt(e) && r(o.get(Sl)));
          break;
        case "set":
          Rt(e) && r(o.get(Pt));
          break;
      }
  }
  Kl();
}
function At(e) {
  const t = ve(e);
  return t === e ? t : (Ve(t, "iterate", an), He(e) ? t : t.map(Te));
}
function Yn(e) {
  return Ve(e = ve(e), "iterate", an), e;
}
const Eo = {
  __proto__: null,
  [Symbol.iterator]() {
    return dl(this, Symbol.iterator, Te);
  },
  concat(...e) {
    return At(this).concat(
      ...e.map((t) => X(t) ? At(t) : t)
    );
  },
  entries() {
    return dl(this, "entries", (e) => (e[1] = Te(e[1]), e));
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
    return vi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return vi(this, "reduceRight", e, t);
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
    return dl(this, "values", Te);
  }
};
function dl(e, t, n) {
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
  o !== e && (r ? u = function(v, f) {
    return n.call(this, Te(v), f, e);
  } : n.length > 2 && (u = function(v, f) {
    return n.call(this, v, f, e);
  }));
  const c = a.call(o, u, l);
  return r && i ? i(c) : c;
}
function vi(e, t, n, l) {
  const i = Yn(e);
  let s = n;
  return i !== e && (He(e) ? n.length > 3 && (s = function(o, r, a) {
    return n.call(this, o, r, a, e);
  }) : s = function(o, r, a) {
    return n.call(this, o, Te(r), a, e);
  }), i[t](s, ...l);
}
function fl(e, t, n) {
  const l = ve(e);
  Ve(l, "iterate", an);
  const i = l[t](...n);
  return (i === -1 || i === !1) && Jl(n[0]) ? (n[0] = ve(n[0]), l[t](...n)) : i;
}
function Gt(e, t, n = []) {
  dt(), Hl();
  const l = ve(e)[t].apply(e, n);
  return Kl(), ft(), l;
}
const Mo = /* @__PURE__ */ Fl("__proto__,__v_isRef,__isVue"), vs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function Oo(e) {
  ze(e) || (e = String(e));
  const t = ve(this);
  return Ve(t, "has", e), t.hasOwnProperty(e);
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
      return l === (i ? s ? Bo : bs : s ? gs : ps).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = X(t);
    if (!i) {
      let a;
      if (o && (a = Eo[n]))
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
      Me(t) ? t : l
    );
    if ((ze(n) ? vs.has(n) : Mo(n)) || (i || Ve(t, "get", n), s))
      return r;
    if (Me(r)) {
      const a = o && _l(n) ? r : r.value;
      return i && pe(a) ? $l(a) : a;
    }
    return pe(r) ? i ? $l(r) : zl(r) : r;
  }
}
class ms extends hs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, i) {
    let s = t[n];
    if (!this._isShallow) {
      const a = yt(s);
      if (!He(l) && !yt(l) && (s = ve(s), l = ve(l)), !X(t) && Me(s) && !Me(l))
        return a || (s.value = l), !0;
    }
    const o = X(t) && _l(n) ? Number(n) < t.length : he(t, n), r = Reflect.set(
      t,
      n,
      l,
      Me(t) ? t : i
    );
    return t === ve(i) && (o ? _e(l, s) && st(t, "set", n, l) : st(t, "add", n, l)), r;
  }
  deleteProperty(t, n) {
    const l = he(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && l && st(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!ze(n) || !vs.has(n)) && Ve(t, "has", n), l;
  }
  ownKeys(t) {
    return Ve(
      t,
      "iterate",
      X(t) ? "length" : Pt
    ), Reflect.ownKeys(t);
  }
}
class Uo extends hs {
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
    const i = this.__v_raw, s = ve(i), o = Rt(s), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, u = i[e](...l), c = n ? Cl : t ? Un : Te;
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
function wn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function jo(e, t) {
  const n = {
    get(i) {
      const s = this.__v_raw, o = ve(s), r = ve(i);
      e || (_e(i, r) && Ve(o, "get", i), Ve(o, "get", r));
      const { has: a } = kn(o), u = t ? Cl : e ? Un : Te;
      if (a.call(o, i))
        return u(s.get(i));
      if (a.call(o, r))
        return u(s.get(r));
      s !== o && s.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ve(ve(i), "iterate", Pt), i.size;
    },
    has(i) {
      const s = this.__v_raw, o = ve(s), r = ve(i);
      return e || (_e(i, r) && Ve(o, "has", i), Ve(o, "has", r)), i === r ? s.has(i) : s.has(i) || s.has(r);
    },
    forEach(i, s) {
      const o = this, r = o.__v_raw, a = ve(r), u = t ? Cl : e ? Un : Te;
      return !e && Ve(a, "iterate", Pt), r.forEach((c, v) => i.call(s, u(c), u(v), o));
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
        !t && !He(i) && !yt(i) && (i = ve(i));
        const s = ve(this);
        return kn(s).has.call(s, i) || (s.add(i), st(s, "add", i, i)), this;
      },
      set(i, s) {
        !t && !He(s) && !yt(s) && (s = ve(s));
        const o = ve(this), { has: r, get: a } = kn(o);
        let u = r.call(o, i);
        u || (i = ve(i), u = r.call(o, i));
        const c = a.call(o, i);
        return o.set(i, s), u ? _e(s, c) && st(o, "set", i, s) : st(o, "add", i, s), this;
      },
      delete(i) {
        const s = ve(this), { has: o, get: r } = kn(s);
        let a = o.call(s, i);
        a || (i = ve(i), a = o.call(s, i)), r && r.call(s, i);
        const u = s.delete(i);
        return a && st(s, "delete", i, void 0), u;
      },
      clear() {
        const i = ve(this), s = i.size !== 0, o = i.clear();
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
    he(n, i) && i in l ? n : l,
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
function Dt(e) {
  return yt(e) ? Dt(e.__v_raw) : !!(e && e.__v_isReactive);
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
function ve(e) {
  const t = e && e.__v_raw;
  return t ? ve(t) : e;
}
function Wo(e) {
  return !he(e, "__v_skip") && Object.isExtensible(e) && ts(e, "__v_skip", !0), e;
}
const Te = (e) => pe(e) ? zl(e) : e, Un = (e) => pe(e) ? $l(e) : e;
function Me(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function U(e) {
  return zo(e, !1);
}
function zo(e, t) {
  return Me(e) ? e : new Go(e, t);
}
class Go {
  constructor(t, n) {
    this.dep = new Xn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : ve(t), this._value = n ? t : Te(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || He(t) || yt(t);
    t = l ? t : ve(t), _e(t, n) && (this._rawValue = t, this._value = l ? t : Te(t), this.dep.trigger());
  }
}
function ke(e) {
  return Me(e) ? e.value : e;
}
const Jo = {
  get: (e, t, n) => t === "__v_raw" ? e : ke(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const i = e[t];
    return Me(i) && !Me(n) ? (i.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function ys(e) {
  return Dt(e) ? e : new Proxy(e, Jo);
}
class Xo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Xn(), { get: l, set: i } = t(n.track.bind(n), n.trigger.bind(n));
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
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Xn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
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
  return le(e) ? l = e : (l = e.get, i = e.set), new Zo(l, i, n);
}
const xn = {}, In = /* @__PURE__ */ new WeakMap();
let Ct;
function er(e, t = !1, n = Ct) {
  if (n) {
    let l = In.get(n);
    l || In.set(n, l = []), l.push(e);
  }
}
function tr(e, t, n = fe) {
  const { immediate: l, deep: i, once: s, scheduler: o, augmentJob: r, call: a } = n, u = (F) => i ? F : He(F) || i === !1 || i === 0 ? ot(F, 1) : ot(F);
  let c, v, f, y, C = !1, R = !1;
  if (Me(e) ? (v = () => e.value, C = He(e)) : Dt(e) ? (v = () => u(e), C = !0) : X(e) ? (R = !0, C = e.some((F) => Dt(F) || He(F)), v = () => e.map((F) => {
    if (Me(F))
      return F.value;
    if (Dt(F))
      return u(F);
    if (le(F))
      return a ? a(F, 2) : F();
  })) : le(e) ? t ? v = a ? () => a(e, 2) : e : v = () => {
    if (f) {
      dt();
      try {
        f();
      } finally {
        ft();
      }
    }
    const F = Ct;
    Ct = c;
    try {
      return a ? a(e, 3, [y]) : e(y);
    } finally {
      Ct = F;
    }
  } : v = et, t && i) {
    const F = v, Y = i === !0 ? 1 / 0 : i;
    v = () => ot(F(), Y);
  }
  const N = To(), D = () => {
    c.stop(), N && N.active && Nl(N.effects, c);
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
        if (i || C || (R ? Y.some((te, Q) => _e(te, z[Q])) : _e(Y, z))) {
          f && f();
          const te = Ct;
          Ct = c;
          try {
            const Q = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              z === xn ? void 0 : R && z[0] === xn ? [] : z,
              y
            ];
            z = Y, a ? a(t, 3, Q) : (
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
  return r && r(H), c = new ss(v), c.scheduler = o ? () => o(H, !1) : H, y = (F) => er(F, !1, c), f = c.onStop = () => {
    const F = In.get(c);
    if (F) {
      if (a)
        a(F, 4);
      else
        for (const Y of F) Y();
      In.delete(c);
    }
  }, t ? l ? H(!0) : z = c.run() : o ? o(H.bind(null, !0), !0) : c.run(), D.pause = c.pause.bind(c), D.resume = c.resume.bind(c), D.stop = D, D;
}
function ot(e, t = 1 / 0, n) {
  if (t <= 0 || !pe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Me(e))
    ot(e.value, t, n);
  else if (X(e))
    for (let l = 0; l < e.length; l++)
      ot(e[l], t, n);
  else if (Kt(e) || Rt(e))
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
  if (le(e)) {
    const i = mn(e, t, n, l);
    return i && Yi(i) && i.catch((s) => {
      Zn(s, t, n);
    }), i;
  }
  if (X(e)) {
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
const Re = [];
let Ze = -1;
const Ft = [];
let pt = null, Mt = 0;
const ks = /* @__PURE__ */ Promise.resolve();
let Rn = null;
function Qn(e) {
  const t = Rn || ks;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function lr(e) {
  let t = Ze + 1, n = Re.length;
  for (; t < n; ) {
    const l = t + n >>> 1, i = Re[l], s = un(i);
    s < e || s === e && i.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Xl(e) {
  if (!(e.flags & 1)) {
    const t = un(e), n = Re[Re.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= un(n) ? Re.push(e) : Re.splice(lr(t), 0, e), e.flags |= 1, ws();
  }
}
function ws() {
  Rn || (Rn = ks.then(Ss));
}
function ir(e) {
  X(e) ? Ft.push(...e) : pt && e.id === -1 ? pt.splice(Mt + 1, 0, e) : e.flags & 1 || (Ft.push(e), e.flags |= 1), ws();
}
function hi(e, t, n = Ze + 1) {
  for (; n < Re.length; n++) {
    const l = Re[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Re.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function xs(e) {
  if (Ft.length) {
    const t = [...new Set(Ft)].sort(
      (n, l) => un(n) - un(l)
    );
    if (Ft.length = 0, pt) {
      pt.push(...t);
      return;
    }
    for (pt = t, Mt = 0; Mt < pt.length; Mt++) {
      const n = pt[Mt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    pt = null, Mt = 0;
  }
}
const un = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ss(e) {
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
    Ze = -1, Re.length = 0, xs(), Rn = null, (Re.length || Ft.length) && Ss();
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
function ie(e, t) {
  if (Ae === null)
    return e;
  const n = il(Ae), l = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [s, o, r, a = fe] = t[i];
    s && (le(s) && (s = {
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
function xt(e, t, n, l) {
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
      o: { insert: y, querySelector: C, createText: R, createComment: N }
    } = u, D = tn(t.props);
    let { shapeFlag: z, children: H, dynamicChildren: F } = t;
    if (e == null) {
      const Y = t.el = R(""), te = t.anchor = R("");
      y(Y, n, l), y(te, n, l);
      const Q = (de, ge) => {
        z & 16 && c(
          H,
          de,
          ge,
          i,
          s,
          o,
          r,
          a
        );
      }, se = () => {
        const de = t.target = Tl(t.props, C), ge = Ps(de, t, R, y);
        de && (o !== "svg" && pi(de) ? o = "svg" : o !== "mathml" && gi(de) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(de), D || (Q(de, ge), Pn(t, !1)));
      };
      D && (Q(n, te), Pn(t, !0)), mi(t.props) ? (t.el.__isMounted = !1, Ie(() => {
        se(), delete t.el.__isMounted;
      }, s)) : se();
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
      const Y = t.anchor = e.anchor, te = t.target = e.target, Q = t.targetAnchor = e.targetAnchor, se = tn(e.props), de = se ? n : te, ge = se ? Y : Q;
      if (o === "svg" || pi(te) ? o = "svg" : (o === "mathml" || gi(te)) && (o = "mathml"), F ? (f(
        e.dynamicChildren,
        F,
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
      ), D)
        se ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Sn(
          t,
          n,
          Y,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const xe = t.target = Tl(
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
        te,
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
      children: r,
      anchor: a,
      targetStart: u,
      targetAnchor: c,
      target: v,
      props: f
    } = e;
    if (v && (i(u), i(c)), s && i(a), o & 16) {
      const y = s || !tn(f);
      for (let C = 0; C < r.length; C++) {
        const R = r[C];
        l(
          R,
          t,
          n,
          y,
          !!R.dynamicChildren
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
  function f(R, N, D, z) {
    N.anchor = v(
      o(R),
      N,
      r(R),
      n,
      l,
      i,
      s
    ), N.targetStart = D, N.targetAnchor = z;
  }
  const y = t.target = Tl(
    t.props,
    a
  ), C = tn(t.props);
  if (y) {
    const R = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (C)
        f(
          e,
          t,
          R,
          R && o(R)
        );
      else {
        t.anchor = o(e);
        let N = R;
        for (; N; ) {
          if (N && N.nodeType === 8) {
            if (N.data === "teleport start anchor")
              t.targetStart = N;
            else if (N.data === "teleport anchor") {
              t.targetAnchor = N, y._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          N = o(N);
        }
        t.targetAnchor || Ps(y, t, c, u), v(
          R && o(R),
          t,
          y,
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
function Yl(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Yl(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Et(e, t) {
  return le(e) ? (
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
  if (jt(l) && !i) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && nn(e, t, n, l.component.subTree);
    return;
  }
  const s = l.shapeFlag & 4 ? il(l.component) : l.el, o = i ? null : s, { i: r, r: a } = e, u = t && t.r, c = r.refs === fe ? r.refs = {} : r.refs, v = r.setupState, f = ve(v), y = v === fe ? Xi : (C) => he(f, C);
  if (u != null && u !== a) {
    if (bi(t), Ce(u))
      c[u] = null, y(u) && (v[u] = null);
    else if (Me(u)) {
      u.value = null;
      const C = t;
      C.k && (c[C.k] = null);
    }
  }
  if (le(a))
    mn(a, r, 12, [o, c]);
  else {
    const C = Ce(a), R = Me(a);
    if (C || R) {
      const N = () => {
        if (e.f) {
          const D = C ? y(a) ? v[a] : c[a] : a.value;
          if (i)
            X(D) && Nl(D, s);
          else if (X(D))
            D.includes(s) || D.push(s);
          else if (C)
            c[a] = [s], y(a) && (v[a] = c[a]);
          else {
            const z = [s];
            a.value = z, e.k && (c[e.k] = z);
          }
        } else C ? (c[a] = o, y(a) && (v[a] = o)) : R && (a.value = o, e.k && (c[e.k] = o));
      };
      if (o) {
        const D = () => {
          N(), Fn.delete(e);
        };
        D.id = -1, Fn.set(e, D), Ie(D, n);
      } else
        bi(e), N();
    }
  }
}
function bi(e) {
  const t = Fn.get(e);
  t && (t.flags |= 8, Fn.delete(e));
}
Jn().requestIdleCallback;
Jn().cancelIdleCallback;
const jt = (e) => !!e.type.__asyncLoader, Es = (e) => e.type.__isKeepAlive;
function ur(e, t) {
  As(e, "a", t);
}
function cr(e, t) {
  As(e, "da", t);
}
function As(e, t, n = De) {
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
      Es(i.parent.vnode) && dr(l, t, n, i), i = i.parent;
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
function tl(e, t, n = De, l = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...o) => {
      dt();
      const r = bn(n), a = tt(t, n, e, o);
      return r(), ft(), a;
    });
    return l ? i.unshift(s) : i.push(s), s;
  }
}
const mt = (e) => (t, n = De) => {
  (!fn || e === "sp") && tl(e, (...l) => t(...l), n);
}, fr = mt("bm"), pn = mt("m"), vr = mt(
  "bu"
), hr = mt("u"), mr = mt(
  "bum"
), Zl = mt("um"), pr = mt(
  "sp"
), gr = mt("rtg"), br = mt("rtc");
function yr(e, t = De) {
  tl("ec", e, t);
}
const kr = Symbol.for("v-ndc");
function oe(e, t, n, l) {
  let i;
  const s = n, o = X(e);
  if (o || Ce(e)) {
    const r = o && Dt(e);
    let a = !1, u = !1;
    r && (a = !He(e), u = yt(e), e = Yn(e)), i = new Array(e.length);
    for (let c = 0, v = e.length; c < v; c++)
      i[c] = t(
        a ? u ? Un(Te(e[c])) : Te(e[c]) : e[c],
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
  if (Ae.ce || Ae.parent && jt(Ae.parent) && Ae.parent.ce) {
    const u = Object.keys(n).length > 0;
    return w(), kt(
      W,
      null,
      [ue("slot", n, l)],
      u ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), w();
  const o = s && Os(s(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, a = kt(
    W,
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
  return e.some((t) => dn(t) ? !(t.type === vt || t.type === W && !Os(t.children)) : !0) ? e : null;
}
const Pl = (e) => e ? Ys(e) ? il(e) : Pl(e.parent) : null, ln = (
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
      Xl(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Qn.bind(e.proxy)),
    $watch: (e) => Hr.bind(e)
  })
), vl = (e, t) => e !== fe && !e.__isScriptSetup && he(e, t), wr = {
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
        if (vl(l, t))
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
    if (n !== fe && he(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      f = a.config.globalProperties, he(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: i, ctx: s } = e;
    return vl(i, t) ? (i[t] = n, !0) : l !== fe && he(l, t) ? (l[t] = n, !0) : he(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: i, propsOptions: s, type: o }
  }, r) {
    let a, u;
    return !!(n[r] || e !== fe && r[0] !== "$" && he(e, r) || vl(t, r) || (a = s[0]) && he(a, r) || he(l, r) || he(ln, r) || he(i.config.globalProperties, r) || (u = o.__cssModules) && u[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : he(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function jn(e) {
  return X(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Lt(e, t) {
  return !e || !t ? e || t : X(e) && X(t) ? e.concat(t) : Pe({}, jn(e), jn(t));
}
let Vl = !0;
function xr(e) {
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
    beforeUpdate: y,
    updated: C,
    activated: R,
    deactivated: N,
    beforeDestroy: D,
    beforeUnmount: z,
    destroyed: H,
    unmounted: F,
    render: Y,
    renderTracked: te,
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
  if (u && Sr(u, l, null), o)
    for (const g in o) {
      const h = o[g];
      le(h) && (l[g] = h.bind(n));
    }
  if (i) {
    const g = i.call(n, n);
    pe(g) && (e.data = zl(g));
  }
  if (Vl = !0, s)
    for (const g in s) {
      const h = s[g], b = le(h) ? h.bind(n, n) : le(h.get) ? h.get.bind(n, n) : et, T = !le(h) && le(h.set) ? h.set.bind(n) : et, re = we({
        get: b,
        set: T
      });
      Object.defineProperty(l, g, {
        enumerable: !0,
        configurable: !0,
        get: () => re.value,
        set: (Oe) => re.value = Oe
      });
    }
  if (r)
    for (const g in r)
      Us(r[g], l, n, g);
  if (a) {
    const g = le(a) ? a.call(n) : a;
    Reflect.ownKeys(g).forEach((h) => {
      Er(h, g[h]);
    });
  }
  c && yi(c, e, "c");
  function A(g, h) {
    X(h) ? h.forEach((b) => g(b.bind(n))) : h && g(h.bind(n));
  }
  if (A(fr, v), A(pn, f), A(vr, y), A(hr, C), A(ur, R), A(cr, N), A(yr, se), A(br, te), A(gr, Q), A(mr, z), A(Zl, F), A(pr, de), X(ge))
    if (ge.length) {
      const g = e.exposed || (e.exposed = {});
      ge.forEach((h) => {
        Object.defineProperty(g, h, {
          get: () => n[h],
          set: (b) => n[h] = b,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Y && e.render === et && (e.render = Y), xe != null && (e.inheritAttrs = xe), $ && (e.components = $), V && (e.directives = V), de && Vs(e);
}
function Sr(e, t, n = et) {
  X(e) && (e = El(e));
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
function yi(e, t, n) {
  tt(
    X(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Us(e, t, n, l) {
  let i = l.includes(".") ? qs(n, l) : () => n[l];
  if (Ce(e)) {
    const s = t[e];
    le(s) && ut(i, s);
  } else if (le(e))
    ut(i, e.bind(n));
  else if (pe(e))
    if (X(e))
      e.forEach((s) => Us(s, t, n, l));
    else {
      const s = le(e.handler) ? e.handler.bind(n) : t[e.handler];
      le(s) && ut(i, s, e);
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
  props: wi,
  emits: wi,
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
  watch: Tr,
  // provide / inject
  provide: ki,
  inject: $r
};
function ki(e, t) {
  return t ? e ? function() {
    return Pe(
      le(e) ? e.call(this, this) : e,
      le(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function $r(e, t) {
  return Yt(El(e), El(t));
}
function El(e) {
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
function wi(e, t) {
  return e ? X(e) && X(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Pe(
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
    n[l] = Ue(e[l], t[l]);
  return n;
}
function Rs() {
  return {
    app: null,
    config: {
      isNativeTag: Xi,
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
    le(l) || (l = Pe({}, l)), i != null && !pe(i) && (i = null);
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
      mount(c, v, f) {
        if (!a) {
          const y = u._ceVNode || ue(l, i);
          return y.appContext = s, f === !0 ? f = "svg" : f === !1 && (f = void 0), e(y, c, f), a = !0, u._container = c, c.__vue_app__ = u, il(y.component);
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
        const v = Nt;
        Nt = u;
        try {
          return c();
        } finally {
          Nt = v;
        }
      }
    };
    return u;
  };
}
let Nt = null;
function Er(e, t) {
  if (De) {
    let n = De.provides;
    const l = De.parent && De.parent.provides;
    l === n && (n = De.provides = Object.create(l)), n[e] = t;
  }
}
function Vn(e, t, n = !1) {
  const l = ii();
  if (l || Nt) {
    let i = Nt ? Nt._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(l && l.proxy) : t;
  }
}
const Ds = {}, Fs = () => Object.create(Ds), js = (e) => Object.getPrototypeOf(e) === Ds;
function Ar(e, t, n, l = !1) {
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
  } = e, r = ve(i), [a] = e.propsOptions;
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
        const y = t[f];
        if (a)
          if (he(s, f))
            y !== s[f] && (s[f] = y, u = !0);
          else {
            const C = ct(f);
            i[C] = Al(
              a,
              r,
              C,
              y,
              e,
              !1
            );
          }
        else
          y !== s[f] && (s[f] = y, u = !0);
      }
    }
  } else {
    Ns(e, t, i, s) && (u = !0);
    let c;
    for (const v in r)
      (!t || // for camelCase
      !he(t, v) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = ht(v)) === v || !he(t, c))) && (a ? n && // for camelCase
      (n[v] !== void 0 || // for kebab-case
      n[c] !== void 0) && (i[v] = Al(
        a,
        r,
        v,
        void 0,
        e,
        !0
      )) : delete i[v]);
    if (s !== r)
      for (const v in s)
        (!t || !he(t, v)) && (delete s[v], u = !0);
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
      i && he(i, c = ct(a)) ? !s || !s.includes(c) ? n[c] = u : (r || (r = {}))[c] = u : nl(e.emitsOptions, a) || (!(a in l) || u !== l[a]) && (l[a] = u, o = !0);
    }
  if (s) {
    const a = ve(n), u = r || fe;
    for (let c = 0; c < s.length; c++) {
      const v = s[c];
      n[v] = Al(
        i,
        a,
        v,
        u[v],
        e,
        !he(u, v)
      );
    }
  }
  return o;
}
function Al(e, t, n, l, i, s) {
  const o = e[n];
  if (o != null) {
    const r = he(o, "default");
    if (r && l === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && le(a)) {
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
    ] && (l === "" || l === ht(n)) && (l = !0));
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
  if (!le(e)) {
    const c = (v) => {
      a = !0;
      const [f, y] = _s(v, t, !0);
      Pe(o, f), y && r.push(...y);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!s && !a)
    return pe(e) && l.set(e, It), It;
  if (X(s))
    for (let c = 0; c < s.length; c++) {
      const v = ct(s[c]);
      xi(v) && (o[v] = fe);
    }
  else if (s)
    for (const c in s) {
      const v = ct(c);
      if (xi(v)) {
        const f = s[c], y = o[v] = X(f) || le(f) ? { type: f } : Pe({}, f), C = y.type;
        let R = !1, N = !0;
        if (X(C))
          for (let D = 0; D < C.length; ++D) {
            const z = C[D], H = le(z) && z.name;
            if (H === "Boolean") {
              R = !0;
              break;
            } else H === "String" && (N = !1);
          }
        else
          R = le(C) && C.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = R, y[
          1
          /* shouldCastTrue */
        ] = N, (R || he(y, "default")) && r.push(v);
      }
    }
  const u = [o, r];
  return pe(e) && l.set(e, u), u;
}
function xi(e) {
  return e[0] !== "$" && !Zt(e);
}
const Ql = (e) => e === "_" || e === "_ctx" || e === "$stable", ei = (e) => X(e) ? e.map(Qe) : [Qe(e)], Ur = (e, t, n) => {
  if (t._n)
    return t;
  const l = Tt((...i) => ei(t(...i)), n);
  return l._c = !1, l;
}, Ls = (e, t, n) => {
  const l = e._ctx;
  for (const i in e) {
    if (Ql(i)) continue;
    const s = e[i];
    if (le(s))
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
}, Ie = Xr;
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
    setScopeId: y = et,
    insertStaticContent: C
  } = e, R = (d, p, S, M = null, P = null, E = null, B = void 0, L = null, _ = !!p.dynamicChildren) => {
    if (d === p)
      return;
    d && !Jt(d, p) && (M = yn(d), Oe(d, P, E, !0), d = null), p.patchFlag === -2 && (_ = !1, p.dynamicChildren = null);
    const { type: O, ref: Z, shapeFlag: K } = p;
    switch (O) {
      case ll:
        N(d, p, S, M);
        break;
      case vt:
        D(d, p, S, M);
        break;
      case ml:
        d == null && z(p, S, M, B);
        break;
      case W:
        $(
          d,
          p,
          S,
          M,
          P,
          E,
          B,
          L,
          _
        );
        break;
      default:
        K & 1 ? Y(
          d,
          p,
          S,
          M,
          P,
          E,
          B,
          L,
          _
        ) : K & 6 ? V(
          d,
          p,
          S,
          M,
          P,
          E,
          B,
          L,
          _
        ) : (K & 64 || K & 128) && O.process(
          d,
          p,
          S,
          M,
          P,
          E,
          B,
          L,
          _,
          Wt
        );
    }
    Z != null && P ? nn(Z, d && d.ref, E, p || d, !p) : Z == null && d && d.ref != null && nn(d.ref, null, E, d, !0);
  }, N = (d, p, S, M) => {
    if (d == null)
      l(
        p.el = r(p.children),
        S,
        M
      );
    else {
      const P = p.el = d.el;
      p.children !== d.children && u(P, p.children);
    }
  }, D = (d, p, S, M) => {
    d == null ? l(
      p.el = a(p.children || ""),
      S,
      M
    ) : p.el = d.el;
  }, z = (d, p, S, M) => {
    [d.el, d.anchor] = C(
      d.children,
      p,
      S,
      M,
      d.el,
      d.anchor
    );
  }, H = ({ el: d, anchor: p }, S, M) => {
    let P;
    for (; d && d !== p; )
      P = f(d), l(d, S, M), d = P;
    l(p, S, M);
  }, F = ({ el: d, anchor: p }) => {
    let S;
    for (; d && d !== p; )
      S = f(d), i(d), d = S;
    i(p);
  }, Y = (d, p, S, M, P, E, B, L, _) => {
    p.type === "svg" ? B = "svg" : p.type === "math" && (B = "mathml"), d == null ? te(
      p,
      S,
      M,
      P,
      E,
      B,
      L,
      _
    ) : de(
      d,
      p,
      P,
      E,
      B,
      L,
      _
    );
  }, te = (d, p, S, M, P, E, B, L) => {
    let _, O;
    const { props: Z, shapeFlag: K, transition: G, dirs: ee } = d;
    if (_ = d.el = o(
      d.type,
      E,
      Z && Z.is,
      Z
    ), K & 8 ? c(_, d.children) : K & 16 && se(
      d.children,
      _,
      null,
      M,
      P,
      hl(d, E),
      B,
      L
    ), ee && xt(d, null, M, "created"), Q(_, d, d.scopeId, B, M), Z) {
      for (const be in Z)
        be !== "value" && !Zt(be) && s(_, be, null, Z[be], E, M);
      "value" in Z && s(_, "value", null, Z.value, E), (O = Z.onVnodeBeforeMount) && Ye(O, M, d);
    }
    ee && xt(d, null, M, "beforeMount");
    const ae = jr(P, G);
    ae && G.beforeEnter(_), l(_, p, S), ((O = Z && Z.onVnodeMounted) || ae || ee) && Ie(() => {
      O && Ye(O, M, d), ae && G.enter(_), ee && xt(d, null, M, "mounted");
    }, P);
  }, Q = (d, p, S, M, P) => {
    if (S && y(d, S), M)
      for (let E = 0; E < M.length; E++)
        y(d, M[E]);
    if (P) {
      let E = P.subTree;
      if (p === E || Gs(E.type) && (E.ssContent === p || E.ssFallback === p)) {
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
  }, se = (d, p, S, M, P, E, B, L, _ = 0) => {
    for (let O = _; O < d.length; O++) {
      const Z = d[O] = L ? gt(d[O]) : Qe(d[O]);
      R(
        null,
        Z,
        p,
        S,
        M,
        P,
        E,
        B,
        L
      );
    }
  }, de = (d, p, S, M, P, E, B) => {
    const L = p.el = d.el;
    let { patchFlag: _, dynamicChildren: O, dirs: Z } = p;
    _ |= d.patchFlag & 16;
    const K = d.props || fe, G = p.props || fe;
    let ee;
    if (S && St(S, !1), (ee = G.onVnodeBeforeUpdate) && Ye(ee, S, p, d), Z && xt(p, d, S, "beforeUpdate"), S && St(S, !0), (K.innerHTML && G.innerHTML == null || K.textContent && G.textContent == null) && c(L, ""), O ? ge(
      d.dynamicChildren,
      O,
      L,
      S,
      M,
      hl(p, P),
      E
    ) : B || h(
      d,
      p,
      L,
      null,
      S,
      M,
      hl(p, P),
      E,
      !1
    ), _ > 0) {
      if (_ & 16)
        xe(L, K, G, S, P);
      else if (_ & 2 && K.class !== G.class && s(L, "class", null, G.class, P), _ & 4 && s(L, "style", K.style, G.style, P), _ & 8) {
        const ae = p.dynamicProps;
        for (let be = 0; be < ae.length; be++) {
          const me = ae[be], Fe = K[me], je = G[me];
          (je !== Fe || me === "value") && s(L, me, Fe, je, P, S);
        }
      }
      _ & 1 && d.children !== p.children && c(L, p.children);
    } else !B && O == null && xe(L, K, G, S, P);
    ((ee = G.onVnodeUpdated) || Z) && Ie(() => {
      ee && Ye(ee, S, p, d), Z && xt(p, d, S, "updated");
    }, M);
  }, ge = (d, p, S, M, P, E, B) => {
    for (let L = 0; L < p.length; L++) {
      const _ = d[L], O = p[L], Z = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        _.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (_.type === W || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Jt(_, O) || // - In the case of a component, it could contain anything.
        _.shapeFlag & 198) ? v(_.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      R(
        _,
        O,
        Z,
        null,
        M,
        P,
        E,
        B,
        !0
      );
    }
  }, xe = (d, p, S, M, P) => {
    if (p !== S) {
      if (p !== fe)
        for (const E in p)
          !Zt(E) && !(E in S) && s(
            d,
            E,
            p[E],
            null,
            P,
            M
          );
      for (const E in S) {
        if (Zt(E)) continue;
        const B = S[E], L = p[E];
        B !== L && E !== "value" && s(d, E, L, B, P, M);
      }
      "value" in S && s(d, "value", p.value, S.value, P);
    }
  }, $ = (d, p, S, M, P, E, B, L, _) => {
    const O = p.el = d ? d.el : r(""), Z = p.anchor = d ? d.anchor : r("");
    let { patchFlag: K, dynamicChildren: G, slotScopeIds: ee } = p;
    ee && (L = L ? L.concat(ee) : ee), d == null ? (l(O, S, M), l(Z, S, M), se(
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
      _
    )) : K > 0 && K & 64 && G && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    d.dynamicChildren ? (ge(
      d.dynamicChildren,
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
    (p.key != null || P && p === P.subTree) && ti(
      d,
      p,
      !0
      /* shallow */
    )) : h(
      d,
      p,
      S,
      Z,
      P,
      E,
      B,
      L,
      _
    );
  }, V = (d, p, S, M, P, E, B, L, _) => {
    p.slotScopeIds = L, d == null ? p.shapeFlag & 512 ? P.ctx.activate(
      p,
      S,
      M,
      B,
      _
    ) : I(
      p,
      S,
      M,
      P,
      E,
      B,
      _
    ) : j(d, p, _);
  }, I = (d, p, S, M, P, E, B) => {
    const L = d.component = na(
      d,
      M,
      P
    );
    if (Es(d) && (L.ctx.renderer = Wt), la(L, !1, B), L.asyncDep) {
      if (P && P.registerDep(L, A, B), !d.el) {
        const _ = L.subTree = ue(vt);
        D(null, _, p, S), d.placeholder = _.el;
      }
    } else
      A(
        L,
        d,
        p,
        S,
        P,
        E,
        B
      );
  }, j = (d, p, S) => {
    const M = p.component = d.component;
    if (Gr(d, p, S))
      if (M.asyncDep && !M.asyncResolved) {
        g(M, p, S);
        return;
      } else
        M.next = p, M.update();
    else
      p.el = d.el, M.vnode = p;
  }, A = (d, p, S, M, P, E, B) => {
    const L = () => {
      if (d.isMounted) {
        let { next: K, bu: G, u: ee, parent: ae, vnode: be } = d;
        {
          const Je = Ks(d);
          if (Je) {
            K && (K.el = be.el, g(d, K, B)), Je.asyncDep.then(() => {
              d.isUnmounted || L();
            });
            return;
          }
        }
        let me = K, Fe;
        St(d, !1), K ? (K.el = be.el, g(d, K, B)) : K = be, G && Tn(G), (Fe = K.props && K.props.onVnodeBeforeUpdate) && Ye(Fe, ae, K, be), St(d, !0);
        const je = Ci(d), Ge = d.subTree;
        d.subTree = je, R(
          Ge,
          je,
          // parent may have changed if it's in a teleport
          v(Ge.el),
          // anchor may have changed if it's in a fragment
          yn(Ge),
          d,
          P,
          E
        ), K.el = je.el, me === null && Jr(d, je.el), ee && Ie(ee, P), (Fe = K.props && K.props.onVnodeUpdated) && Ie(
          () => Ye(Fe, ae, K, be),
          P
        );
      } else {
        let K;
        const { el: G, props: ee } = p, { bm: ae, m: be, parent: me, root: Fe, type: je } = d, Ge = jt(p);
        St(d, !1), ae && Tn(ae), !Ge && (K = ee && ee.onVnodeBeforeMount) && Ye(K, me, p), St(d, !0);
        {
          Fe.ce && // @ts-expect-error _def is private
          Fe.ce._def.shadowRoot !== !1 && Fe.ce._injectChildStyle(je);
          const Je = d.subTree = Ci(d);
          R(
            null,
            Je,
            S,
            M,
            d,
            P,
            E
          ), p.el = Je.el;
        }
        if (be && Ie(be, P), !Ge && (K = ee && ee.onVnodeMounted)) {
          const Je = p;
          Ie(
            () => Ye(K, me, Je),
            P
          );
        }
        (p.shapeFlag & 256 || me && jt(me.vnode) && me.vnode.shapeFlag & 256) && d.a && Ie(d.a, P), d.isMounted = !0, p = S = M = null;
      }
    };
    d.scope.on();
    const _ = d.effect = new ss(L);
    d.scope.off();
    const O = d.update = _.run.bind(_), Z = d.job = _.runIfDirty.bind(_);
    Z.i = d, Z.id = d.uid, _.scheduler = () => Xl(Z), St(d, !0), O();
  }, g = (d, p, S) => {
    p.component = d;
    const M = d.vnode.props;
    d.vnode = p, d.next = null, Mr(d, p.props, M, S), Rr(d, p.children, S), dt(), hi(d), ft();
  }, h = (d, p, S, M, P, E, B, L, _ = !1) => {
    const O = d && d.children, Z = d ? d.shapeFlag : 0, K = p.children, { patchFlag: G, shapeFlag: ee } = p;
    if (G > 0) {
      if (G & 128) {
        T(
          O,
          K,
          S,
          M,
          P,
          E,
          B,
          L,
          _
        );
        return;
      } else if (G & 256) {
        b(
          O,
          K,
          S,
          M,
          P,
          E,
          B,
          L,
          _
        );
        return;
      }
    }
    ee & 8 ? (Z & 16 && qt(O, P, E), K !== O && c(S, K)) : Z & 16 ? ee & 16 ? T(
      O,
      K,
      S,
      M,
      P,
      E,
      B,
      L,
      _
    ) : qt(O, P, E, !0) : (Z & 8 && c(S, ""), ee & 16 && se(
      K,
      S,
      M,
      P,
      E,
      B,
      L,
      _
    ));
  }, b = (d, p, S, M, P, E, B, L, _) => {
    d = d || It, p = p || It;
    const O = d.length, Z = p.length, K = Math.min(O, Z);
    let G;
    for (G = 0; G < K; G++) {
      const ee = p[G] = _ ? gt(p[G]) : Qe(p[G]);
      R(
        d[G],
        ee,
        S,
        null,
        P,
        E,
        B,
        L,
        _
      );
    }
    O > Z ? qt(
      d,
      P,
      E,
      !0,
      !1,
      K
    ) : se(
      p,
      S,
      M,
      P,
      E,
      B,
      L,
      _,
      K
    );
  }, T = (d, p, S, M, P, E, B, L, _) => {
    let O = 0;
    const Z = p.length;
    let K = d.length - 1, G = Z - 1;
    for (; O <= K && O <= G; ) {
      const ee = d[O], ae = p[O] = _ ? gt(p[O]) : Qe(p[O]);
      if (Jt(ee, ae))
        R(
          ee,
          ae,
          S,
          null,
          P,
          E,
          B,
          L,
          _
        );
      else
        break;
      O++;
    }
    for (; O <= K && O <= G; ) {
      const ee = d[K], ae = p[G] = _ ? gt(p[G]) : Qe(p[G]);
      if (Jt(ee, ae))
        R(
          ee,
          ae,
          S,
          null,
          P,
          E,
          B,
          L,
          _
        );
      else
        break;
      K--, G--;
    }
    if (O > K) {
      if (O <= G) {
        const ee = G + 1, ae = ee < Z ? p[ee].el : M;
        for (; O <= G; )
          R(
            null,
            p[O] = _ ? gt(p[O]) : Qe(p[O]),
            S,
            ae,
            P,
            E,
            B,
            L,
            _
          ), O++;
      }
    } else if (O > G)
      for (; O <= K; )
        Oe(d[O], P, E, !0), O++;
    else {
      const ee = O, ae = O, be = /* @__PURE__ */ new Map();
      for (O = ae; O <= G; O++) {
        const Le = p[O] = _ ? gt(p[O]) : Qe(p[O]);
        Le.key != null && be.set(Le.key, O);
      }
      let me, Fe = 0;
      const je = G - ae + 1;
      let Ge = !1, Je = 0;
      const zt = new Array(je);
      for (O = 0; O < je; O++) zt[O] = 0;
      for (O = ee; O <= K; O++) {
        const Le = d[O];
        if (Fe >= je) {
          Oe(Le, P, E, !0);
          continue;
        }
        let Xe;
        if (Le.key != null)
          Xe = be.get(Le.key);
        else
          for (me = ae; me <= G; me++)
            if (zt[me - ae] === 0 && Jt(Le, p[me])) {
              Xe = me;
              break;
            }
        Xe === void 0 ? Oe(Le, P, E, !0) : (zt[Xe - ae] = O + 1, Xe >= Je ? Je = Xe : Ge = !0, R(
          Le,
          p[Xe],
          S,
          null,
          P,
          E,
          B,
          L,
          _
        ), Fe++);
      }
      const ri = Ge ? Nr(zt) : It;
      for (me = ri.length - 1, O = je - 1; O >= 0; O--) {
        const Le = ae + O, Xe = p[Le], ai = p[Le + 1], ui = Le + 1 < Z ? (
          // #13559, fallback to el placeholder for unresolved async component
          ai.el || ai.placeholder
        ) : M;
        zt[O] === 0 ? R(
          null,
          Xe,
          S,
          ui,
          P,
          E,
          B,
          L,
          _
        ) : Ge && (me < 0 || O !== ri[me] ? re(Xe, S, ui, 2) : me--);
      }
    }
  }, re = (d, p, S, M, P = null) => {
    const { el: E, type: B, transition: L, children: _, shapeFlag: O } = d;
    if (O & 6) {
      re(d.component.subTree, p, S, M);
      return;
    }
    if (O & 128) {
      d.suspense.move(p, S, M);
      return;
    }
    if (O & 64) {
      B.move(d, p, S, Wt);
      return;
    }
    if (B === W) {
      l(E, p, S);
      for (let K = 0; K < _.length; K++)
        re(_[K], p, S, M);
      l(d.anchor, p, S);
      return;
    }
    if (B === ml) {
      H(d, p, S);
      return;
    }
    if (M !== 2 && O & 1 && L)
      if (M === 0)
        L.beforeEnter(E), l(E, p, S), Ie(() => L.enter(E), P);
      else {
        const { leave: K, delayLeave: G, afterLeave: ee } = L, ae = () => {
          d.ctx.isUnmounted ? i(E) : l(E, p, S);
        }, be = () => {
          E._isLeaving && E[ar](
            !0
            /* cancelled */
          ), K(E, () => {
            ae(), ee && ee();
          });
        };
        G ? G(E, ae, be) : be();
      }
    else
      l(E, p, S);
  }, Oe = (d, p, S, M = !1, P = !1) => {
    const {
      type: E,
      props: B,
      ref: L,
      children: _,
      dynamicChildren: O,
      shapeFlag: Z,
      patchFlag: K,
      dirs: G,
      cacheIndex: ee
    } = d;
    if (K === -2 && (P = !1), L != null && (dt(), nn(L, null, S, d, !0), ft()), ee != null && (p.renderCache[ee] = void 0), Z & 256) {
      p.ctx.deactivate(d);
      return;
    }
    const ae = Z & 1 && G, be = !jt(d);
    let me;
    if (be && (me = B && B.onVnodeBeforeUnmount) && Ye(me, p, d), Z & 6)
      vo(d.component, S, M);
    else {
      if (Z & 128) {
        d.suspense.unmount(S, M);
        return;
      }
      ae && xt(d, null, p, "beforeUnmount"), Z & 64 ? d.type.remove(
        d,
        p,
        S,
        Wt,
        M
      ) : O && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !O.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (E !== W || K > 0 && K & 64) ? qt(
        O,
        p,
        S,
        !1,
        !0
      ) : (E === W && K & 384 || !P && Z & 16) && qt(_, p, S), M && si(d);
    }
    (be && (me = B && B.onVnodeUnmounted) || ae) && Ie(() => {
      me && Ye(me, p, d), ae && xt(d, null, p, "unmounted");
    }, S);
  }, si = (d) => {
    const { type: p, el: S, anchor: M, transition: P } = d;
    if (p === W) {
      fo(S, M);
      return;
    }
    if (p === ml) {
      F(d);
      return;
    }
    const E = () => {
      i(S), P && !P.persisted && P.afterLeave && P.afterLeave();
    };
    if (d.shapeFlag & 1 && P && !P.persisted) {
      const { leave: B, delayLeave: L } = P, _ = () => B(S, E);
      L ? L(d.el, E, _) : _();
    } else
      E();
  }, fo = (d, p) => {
    let S;
    for (; d !== p; )
      S = f(d), i(d), d = S;
    i(p);
  }, vo = (d, p, S) => {
    const { bum: M, scope: P, job: E, subTree: B, um: L, m: _, a: O } = d;
    Si(_), Si(O), M && Tn(M), P.stop(), E && (E.flags |= 8, Oe(B, d, p, S)), L && Ie(L, p), Ie(() => {
      d.isUnmounted = !0;
    }, p);
  }, qt = (d, p, S, M = !1, P = !1, E = 0) => {
    for (let B = E; B < d.length; B++)
      Oe(d[B], p, S, M, P);
  }, yn = (d) => {
    if (d.shapeFlag & 6)
      return yn(d.component.subTree);
    if (d.shapeFlag & 128)
      return d.suspense.next();
    const p = f(d.anchor || d.el), S = p && p[$s];
    return S ? f(S) : p;
  };
  let rl = !1;
  const oi = (d, p, S) => {
    d == null ? p._vnode && Oe(p._vnode, null, null, !0) : R(
      p._vnode || null,
      d,
      p,
      null,
      null,
      null,
      S
    ), p._vnode = d, rl || (rl = !0, hi(), xs(), rl = !1);
  }, Wt = {
    p: R,
    um: Oe,
    m: re,
    r: si,
    mt: I,
    mc: se,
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
function hl({ type: e, props: t }, n) {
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
  if (X(l) && X(i))
    for (let s = 0; s < l.length; s++) {
      const o = l[s];
      let r = i[s];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = i[s] = gt(i[s]), r.el = o.el), !n && r.patchFlag !== -2 && ti(o, r)), r.type === ll && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = o.el), r.type === vt && !r.el && (r.el = o.el);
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
      const y = Lr();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!a) {
      const y = () => {
      };
      return y.stop = et, y.resume = et, y.pause = et, y;
    }
  }
  const c = De;
  r.call = (y, C, R) => tt(y, c, C, R);
  let v = !1;
  s === "post" ? r.scheduler = (y) => {
    Ie(y, c && c.suspense);
  } : s !== "sync" && (v = !0, r.scheduler = (y, C) => {
    C ? y() : Xl(y);
  }), r.augmentJob = (y) => {
    t && (y.flags |= 4), v && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const f = tr(e, t, r);
  return fn && (u ? u.push(f) : a && f()), f;
}
function Hr(e, t, n) {
  const l = this.proxy, i = Ce(e) ? e.includes(".") ? qs(l, e) : () => l[e] : e.bind(l, l);
  let s;
  le(t) ? s = t : (s = t.handler, n = t);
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
  const l = ii(), i = ct(t), s = ht(t), o = Ws(e, i), r = Yo((a, u) => {
    let c, v = fe, f;
    return Br(() => {
      const y = e[i];
      _e(c, y) && (c = y, u());
    }), {
      get() {
        return a(), n.get ? n.get(c) : c;
      },
      set(y) {
        const C = n.set ? n.set(y) : y;
        if (!_e(C, c) && !(v !== fe && _e(y, v)))
          return;
        const R = l.vnode.props;
        R && // check if parent has passed v-model
        (t in R || i in R || s in R) && (`onUpdate:${t}` in R || `onUpdate:${i}` in R || `onUpdate:${s}` in R) || (c = y, u()), l.emit(`update:${t}`, C), _e(y, C) && _e(y, v) && !_e(C, f) && u(), v = y, f = C;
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
const Ws = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ct(t)}Modifiers`] || e[`${ht(t)}Modifiers`];
function Kr(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || fe;
  let i = n;
  const s = t.startsWith("update:"), o = s && Ws(l, t.slice(7));
  o && (o.trim && (i = n.map((c) => Ce(c) ? c.trim() : c)), o.number && (i = n.map(On)));
  let r, a = l[r = al(t)] || // also try camelCase event handler (#2249)
  l[r = al(ct(t))];
  !a && s && (a = l[r = al(ht(t))]), a && tt(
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
  if (!le(e)) {
    const a = (u) => {
      const c = zs(u, t, !0);
      c && (r = !0, Pe(o, c));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !s && !r ? (pe(e) && l.set(e, null), null) : (X(s) ? s.forEach((a) => o[a] = null) : Pe(o, s), pe(e) && l.set(e, o), o);
}
function nl(e, t) {
  return !e || !zn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), he(e, t[0].toLowerCase() + t.slice(1)) || he(e, ht(t)) || he(e, t));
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
    setupState: y,
    ctx: C,
    inheritAttrs: R
  } = e, N = Dn(e);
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
          y,
          f,
          C
        )
      ), z = r;
    } else {
      const F = t;
      D = Qe(
        F.length > 1 ? F(
          v,
          { attrs: r, slots: o, emit: a }
        ) : F(
          v,
          null
        )
      ), z = t.props ? r : Wr(r);
    }
  } catch (F) {
    sn.length = 0, Zn(F, e, 1), D = ue(vt);
  }
  let H = D;
  if (z && R !== !1) {
    const F = Object.keys(z), { shapeFlag: Y } = H;
    F.length && Y & 7 && (s && F.some(jl) && (z = zr(
      z,
      s
    )), H = Bt(H, z, !1, !0));
  }
  return n.dirs && (H = Bt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Yl(H, n.transition), D = H, Dn(N), D;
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
function Xr(e, t) {
  t && t.pendingBranch ? X(e) ? t.effects.push(...e) : t.effects.push(e) : ir(e);
}
const W = Symbol.for("v-fgt"), ll = Symbol.for("v-txt"), vt = Symbol.for("v-cmt"), ml = Symbol.for("v-stc"), sn = [];
let Be = null;
function w(e = !1) {
  sn.push(Be = e ? null : []);
}
function Yr() {
  sn.pop(), Be = sn[sn.length - 1] || null;
}
let cn = 1;
function _n(e, t = !1) {
  cn += e, e < 0 && Be && t && (Be.hasOnce = !0);
}
function Js(e) {
  return e.dynamicChildren = cn > 0 ? Be || It : null, Yr(), cn > 0 && Be && Be.push(e), e;
}
function x(e, t, n, l, i, s) {
  return Js(
    m(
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
const Xs = ({ key: e }) => e ?? null, En = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || Me(e) || le(e) ? { i: Ae, r: e, k: t, f: !!n } : e : null);
function m(e, t = null, n = null, l = 0, i = null, s = e === W ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xs(t),
    ref: t && En(t),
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
  if ((!e || e === kr) && (e = vt), dn(e)) {
    const r = Bt(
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
    r && !Ce(r) && (t.class = hn(r)), pe(a) && (Jl(a) && !X(a) && (a = Pe({}, a)), t.style = Ll(a));
  }
  const o = Ce(e) ? 1 : Gs(e) ? 128 : sr(e) ? 64 : pe(e) ? 4 : le(e) ? 2 : 0;
  return m(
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
function Bt(e, t, n = !1, l = !1) {
  const { props: i, ref: s, patchFlag: o, children: r, transition: a } = e, u = t ? _t(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Xs(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? X(s) ? s.concat(En(t)) : [s, En(t)] : En(t)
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
    patchFlag: t && e.type !== W ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Bt(e.ssContent),
    ssFallback: e.ssFallback && Bt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && l && Yl(
    c,
    a.clone(c)
  ), c;
}
function ne(e = " ", t = 0) {
  return ue(ll, null, e, t);
}
function J(e = "", t = !1) {
  return t ? (w(), kt(vt, null, e)) : ue(vt, null, e);
}
function Qe(e) {
  return e == null || typeof e == "boolean" ? ue(vt) : X(e) ? ue(
    W,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : dn(e) ? gt(e) : ue(ll, null, String(e));
}
function gt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Bt(e);
}
function li(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (X(t))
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
  else le(t) ? (t = { default: t, _ctx: Ae }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [ne(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function _t(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const i in l)
      if (i === "class")
        t.class !== l.class && (t.class = hn([t.class, l.class]));
      else if (i === "style")
        t.style = Ll([t.style, l.style]);
      else if (zn(i)) {
        const s = t[i], o = l[i];
        o && s !== o && !(X(s) && s.includes(o)) && (t[i] = s ? [].concat(s, o) : o);
      } else i !== "" && (t[i] = l[i]);
  }
  return t;
}
function Ye(e, t, n, l = null) {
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
let De = null;
const ii = () => De || Ae;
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
    (n) => De = n
  ), Ml = t(
    "__VUE_SSR_SETTERS__",
    (n) => fn = n
  );
}
const bn = (e) => {
  const t = De;
  return Ln(e), e.scope.on(), () => {
    e.scope.off(), Ln(t);
  };
}, Ti = () => {
  De && De.scope.off(), Ln(null);
};
function Ys(e) {
  return e.vnode.shapeFlag & 4;
}
let fn = !1;
function la(e, t = !1, n = !1) {
  t && Ml(t);
  const { props: l, children: i } = e.vnode, s = Ys(e);
  Ar(e, l, s, t), Ir(e, i, n || t);
  const o = s ? ia(e, t) : void 0;
  return t && Ml(!1), o;
}
function ia(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, wr);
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
    ), r = Yi(o);
    if (ft(), s(), (r || e.sp) && !jt(e) && Vs(e), r) {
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
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : pe(t) && (e.setupState = ys(t)), Zs(e);
}
function Zs(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || et);
  {
    const i = bn(e);
    dt();
    try {
      xr(e);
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
  return le(e) && "__vccOpts" in e;
}
const we = (e, t) => Qo(e, t, fn);
function q(e, t, n) {
  try {
    _n(-1);
    const l = arguments.length;
    return l === 2 ? pe(t) && !X(t) ? dn(t) ? ue(e, null, [t]) : ue(e, t) : ue(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && dn(n) && (n = [n]), ue(e, t, n));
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
const Qs = Ol ? (e) => Ol.createHTML(e) : (e) => e, ua = "http://www.w3.org/2000/svg", ca = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, Ei = it && /* @__PURE__ */ it.createElement("template"), da = {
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
      Ei.innerHTML = Qs(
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
}, fa = Symbol("_vtc");
function va(e, t, n) {
  const l = e[fa];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Bn = Symbol("_vod"), eo = Symbol("_vsh"), ha = {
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
          n[r] == null && An(l, r, "");
        }
      else
        for (const o in t)
          n[o] == null && An(l, o, "");
    for (const o in n)
      o === "display" && (s = !0), An(l, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = l[ma];
      o && (n += ";" + o), l.cssText = n, s = pa.test(n);
    }
  } else t && e.removeAttribute("style");
  Bn in e && (e[Bn] = s ? l.display : "", e[eo] && (l.display = "none"));
}
const Ai = /\s*!important$/;
function An(e, t, n) {
  if (X(n))
    n.forEach((l) => An(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = ba(e, t);
    Ai.test(n) ? e.setProperty(
      ht(l),
      n.replace(Ai, ""),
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
    const [r, a] = wa(t);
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
function wa(e) {
  let t;
  if (Di.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Di); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ht(e.slice(2)), t];
}
let gl = 0;
const xa = /* @__PURE__ */ Promise.resolve(), Sa = () => gl || (xa.then(() => gl = 0), gl = Date.now());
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
const Fi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ta = (e, t, n, l, i, s) => {
  const o = i === "svg";
  t === "class" ? va(e, l, o) : t === "style" ? ga(e, n, l) : zn(t) ? jl(t) || ka(e, t, n, l, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Pa(e, t, l, o)) ? (Ii(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ui(e, t, l, o, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ce(l)) ? Ii(e, ct(t), l, s, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Ui(e, t, l, o));
};
function Pa(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Fi(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Fi(t) && Ce(n) ? !1 : t in e;
}
const wt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return X(t) ? (n) => Tn(t, n) : t;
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
    e[Ke] = wt(i);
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
    if (e[Ke] = wt(o), e.composing) return;
    const r = (s || e.type === "number") && !/^0\d/.test(e.value) ? On(e.value) : e.value, a = t ?? "";
    r !== a && (document.activeElement === e && e.type !== "range" && (l && t === n || i && e.value.trim() === a) || (e.value = a));
  }
}, Hn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ke] = wt(n), rt(e, "change", () => {
      const l = e._modelValue, i = Ht(e), s = e.checked, o = e[Ke];
      if (X(l)) {
        const r = Bl(l, i), a = r !== -1;
        if (s && !a)
          o(l.concat(i));
        else if (!s && a) {
          const u = [...l];
          u.splice(r, 1), o(u);
        }
      } else if (Kt(l)) {
        const r = new Set(l);
        s ? r.add(i) : r.delete(i), o(r);
      } else
        o(no(e, s));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ni,
  beforeUpdate(e, t, n) {
    e[Ke] = wt(n), Ni(e, t, n);
  }
};
function Ni(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let i;
  if (X(t))
    i = Bl(t, l.props.value) > -1;
  else if (Kt(t))
    i = t.has(l.props.value);
  else {
    if (t === n) return;
    i = Vt(t, no(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const to = {
  created(e, { value: t }, n) {
    e.checked = Vt(t, n.props.value), e[Ke] = wt(n), rt(e, "change", () => {
      e[Ke](Ht(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Ke] = wt(l), t !== n && (e.checked = Vt(t, l.props.value));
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
      ), e._assigning = !0, Qn(() => {
        e._assigning = !1;
      });
    }), e[Ke] = wt(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    _i(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Ke] = wt(n);
  },
  updated(e, { value: t }) {
    e._assigning || _i(e, t);
  }
};
function _i(e, t) {
  const n = e.multiple, l = X(t);
  if (!(n && !l && !Kt(t))) {
    for (let i = 0, s = e.options.length; i < s; i++) {
      const o = e.options[i], r = Ht(o);
      if (n)
        if (l) {
          const a = typeof r;
          a === "string" || a === "number" ? o.selected = t.some((u) => String(u) === String(r)) : o.selected = Bl(t, r) > -1;
        } else
          o.selected = t.has(r);
      else if (Vt(Ht(o), t)) {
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
function no(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Ea = {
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
function Aa(e, t) {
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
          return to;
        default:
          return Se;
      }
  }
}
function Cn(e, t, n, l, i) {
  const o = Aa(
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
}, $e = (e, t) => {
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
    const s = ht(i.key);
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
    !le(s) && !s.render && !s.template && (s.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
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
  props: /* @__PURE__ */ Lt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = gn(e, "modelValue"), n = U(), l = el();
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
      m("div", null, [
        m("div", _a, [
          m("h2", { id: ke(l) }, k(e.title), 9, La),
          m("button", {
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
    const t = gn(e, "modelValue"), n = el();
    return (l, i) => (w(), x("div", Ba, [
      m("label", { for: ke(n) }, k(e.label), 9, Ha),
      e.options ? ie((w(), x("select", _t({ key: 0 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[0] || (i[0] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (w(!0), x(W, null, oe(e.options, (s) => (w(), x("option", {
          key: s,
          value: s
        }, k(s), 9, qa))), 128))
      ], 16, Ka)), [
        [Ee, t.value]
      ]) : e.multiline ? ie((w(), x("textarea", _t({ key: 1 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[1] || (i[1] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Wa)), [
        [Se, t.value]
      ]) : ie((w(), x("input", _t({ key: 2 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[2] || (i[2] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, za)), [
        [Ea, t.value]
      ]),
      m("small", {
        id: ke(n) + "-hint",
        "aria-live": "polite"
      }, [
        ne(k(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (w(), x("span", Ja, k(String(t.value ?? "").length) + " از " + k(l.$attrs.maxlength) + " نویسه", 1)) : J("", !0)
      ], 8, Ga)
    ]));
  }
}), Xa = { class: "ck-choice" }, Ya = ["value"], Za = ["indeterminate", "role"], Mn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (n, l) => (w(), x("label", Xa, [
      e.kind === "radio" ? ie((w(), x("input", _t({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
        value: e.option
      }, n.$attrs), null, 16, Ya)), [
        [to, t.value]
      ]) : ie((w(), x("input", _t({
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
}, ru = { role: "status" }, au = { class: "media-cards" }, uu = ["onClick"], cu = ["src", "alt"], du = { key: 1 }, fu = { key: 1 }, vu = {
  key: 2,
  class: "pair"
}, hu = ["disabled"], mu = ["disabled"], pu = ["src", "alt"], gu = ["href"], bu = {
  key: 1,
  role: "alert"
}, yu = ["disabled"], ku = ["disabled"], io = /* @__PURE__ */ Et({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = U([]), i = U([]), s = U(0), o = U(0), r = U(0), a = U(0), u = U(""), c = U(""), v = U(!1), f = U(!1), y = U(""), C = U(""), R = U(!1), N = U(), D = U(), z = U(""), H = U(!!e.picker), F = ($) => "/media/library/" + $;
    function Y($) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        $ >= 1073741824 ? $ / 1073741824 : $ >= 1048576 ? $ / 1048576 : $ / 1024
      ) + ($ >= 1073741824 ? " GiB" : $ >= 1048576 ? " MiB" : " KiB");
    }
    async function te($, V = "GET", I) {
      const j = await fetch("/api/v1/media" + $, {
        method: V,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": I instanceof File ? "application/octet-stream" : "application/json"
        },
        body: I,
        cache: "no-store"
      });
      if (!j.ok) throw j.status;
      if (j.status !== 204) return j.json();
    }
    async function Q($) {
      if (!f.value) {
        f.value = !0, y.value = "", C.value = "";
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
          y.value = I[Number(V)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          f.value = !1;
        }
      }
    }
    async function se($ = 0) {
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
    pn(() => Q(() => se()));
    function de() {
      var V, I;
      const $ = (I = (V = D.value) == null ? void 0 : V.files) == null ? void 0 : I[0];
      $ && Q(async () => {
        const j = await te(
          "?" + new URLSearchParams({
            name: $.name,
            imageOnly: String(!!e.picker),
            public: String(H.value),
            folder: z.value
          }),
          "POST",
          $
        );
        u.value = "", c.value = "", v.value = !1, D.value.value = "", await se(), C.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + j.name, e.picker && j.thumbnail && n("pick", j.id);
      });
    }
    function ge($) {
      y.value = "", N.value = { ...$ }, R.value = !0;
    }
    function xe($ = !1) {
      const V = N.value;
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
        ), R.value = !1, await se(), C.value = e.t("انجام شد.", "Done.");
      });
    }
    return ($, V) => (w(), x("div", Qa, [
      m("div", eu, [
        m("strong", null, k(e.t("فضای مصرف‌شده", "Storage used")), 1),
        m("bdi", null, k(Y(s.value)) + " / " + k(Y(o.value)), 1),
        m("progress", {
          max: o.value || 1,
          value: s.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, tu)
      ]),
      m("form", {
        class: "media-tools",
        onSubmit: $e(de, ["prevent"])
      }, [
        m("label", null, [
          ne(k(e.t("فایل", "File")), 1),
          m("input", {
            ref_key: "input",
            ref: D,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, nu)
        ]),
        ue(qe, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: z.value,
          "onUpdate:modelValue": V[0] || (V[0] = (I) => z.value = I),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? J("", !0) : (w(), kt(Mn, {
          key: 0,
          kind: "switch",
          modelValue: H.value,
          "onUpdate:modelValue": V[1] || (V[1] = (I) => H.value = I)
        }, {
          default: Tt(() => [
            ne(k(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        m("button", { disabled: f.value }, k(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, lu)
      ], 32),
      m("small", null, k(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      m("form", {
        class: "media-tools",
        onSubmit: V[5] || (V[5] = $e((I) => Q(() => se()), ["prevent"]))
      }, [
        ue(qe, {
          modelValue: u.value,
          "onUpdate:modelValue": V[2] || (V[2] = (I) => u.value = I),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        m("label", null, [
          ne(k(e.t("پوشه", "Folder")), 1),
          ie(m("select", {
            "onUpdate:modelValue": V[3] || (V[3] = (I) => c.value = I)
          }, [
            m("option", iu, k(e.t("همه", "All")), 1),
            (w(!0), x(W, null, oe(i.value, (I) => (w(), x("option", { key: I }, k(I), 1))), 128))
          ], 512), [
            [Ee, c.value]
          ])
        ]),
        ue(Mn, {
          modelValue: v.value,
          "onUpdate:modelValue": V[4] || (V[4] = (I) => v.value = I)
        }, {
          default: Tt(() => [
            ne(k(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        m("button", { disabled: f.value }, k(e.t("جست‌وجو در رسانه", "Find media")), 9, su)
      ], 32),
      y.value && !R.value ? (w(), x("p", ou, k(y.value), 1)) : J("", !0),
      m("p", ru, k(f.value ? e.t("در حال پردازش…", "Working…") : C.value), 1),
      m("div", au, [
        (w(!0), x(W, null, oe(l.value, (I) => (w(), x("button", {
          key: I.id,
          type: "button",
          class: "asset",
          onClick: (j) => e.picker ? n("pick", I.id) : ge(I)
        }, [
          I.thumbnail ? (w(), x("img", {
            key: 0,
            src: F(I.id) + "?thumb=1",
            alt: I.alt,
            loading: "lazy"
          }, null, 8, cu)) : (w(), x("bdi", du, k(I.mime), 1)),
          V[15] || (V[15] = ne()),
          m("bdi", null, k(I.name), 1),
          m("small", null, k(I.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + k(Y(I.size + I.thumbnail)) + " · " + k(I.references) + " " + k(e.t("ارجاع", "links")), 1)
        ], 8, uu))), 128))
      ]),
      !r.value && !f.value ? (w(), x("p", fu, k(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : J("", !0),
      r.value > 30 ? (w(), x("div", vu, [
        m("button", {
          type: "button",
          disabled: !a.value,
          onClick: V[6] || (V[6] = (I) => Q(() => se(a.value - 30)))
        }, k(e.t("قبلی", "Previous")), 9, hu),
        m("button", {
          type: "button",
          disabled: a.value + 30 >= r.value,
          onClick: V[7] || (V[7] = (I) => Q(() => se(a.value + 30)))
        }, k(e.t("بعدی", "Next")), 9, mu)
      ])) : J("", !0),
      ue(lo, {
        modelValue: R.value,
        "onUpdate:modelValue": V[14] || (V[14] = (I) => R.value = I),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: Tt(() => [
          N.value ? (w(), x("form", {
            key: 0,
            onSubmit: V[13] || (V[13] = $e((I) => xe(), ["prevent"]))
          }, [
            m("bdi", null, k(N.value.id), 1),
            N.value.thumbnail ? (w(), x("img", {
              key: 0,
              src: F(N.value.id) + "?thumb=1",
              alt: N.value.alt
            }, null, 8, pu)) : J("", !0),
            ue(qe, {
              required: "",
              modelValue: N.value.name,
              "onUpdate:modelValue": V[8] || (V[8] = (I) => N.value.name = I),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: N.value.folder,
              "onUpdate:modelValue": V[9] || (V[9] = (I) => N.value.folder = I),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: N.value.alt,
              "onUpdate:modelValue": V[10] || (V[10] = (I) => N.value.alt = I),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            ue(Mn, {
              modelValue: N.value.public,
              "onUpdate:modelValue": V[11] || (V[11] = (I) => N.value.public = I),
              disabled: !!N.value.references
            }, {
              default: Tt(() => [
                ne(k(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            m("a", {
              href: F(N.value.id) + "?download=1"
            }, k(e.t("دریافت فایل", "Download")), 9, gu),
            y.value ? (w(), x("p", bu, k(y.value), 1)) : J("", !0),
            m("button", { disabled: f.value }, k(e.t("ذخیرهٔ فایل", "Save file")), 9, yu),
            m("button", {
              class: "link",
              type: "button",
              disabled: f.value || !!N.value.references,
              onClick: V[12] || (V[12] = (I) => xe(!0))
            }, k(e.t("حذف فایل", "Delete file")), 9, ku)
          ], 32)) : J("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Kn = /* @__PURE__ */ Et({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = U(!1), l = t;
    return (i, s) => (w(), x(W, null, [
      m("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => n.value = !0)
      }, k(e.label), 1),
      (w(), kt(rr, { to: "body" }, [
        ue(lo, {
          modelValue: n.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => n.value = o),
          title: e.label
        }, {
          default: Tt(() => [
            n.value ? (w(), kt(io, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                l("pick", o), n.value = !1;
              })
            }, null, 8, ["t"])) : J("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64));
  }
}), bt = 864e5, wu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), xu = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ut = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function sl(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    wu.formatToParts(e * bt).map((i) => [i.type, Number(i.value)])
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
  return Ut(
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
const $u = { months: xu, parts: sl, start: ol, display: Su, parse: Cu }, oo = {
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
    return Ut(Il(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = so(e);
    if (!t) return null;
    const [n, l, i] = t;
    if (n < 1e3 || l < 1 || l > 12 || i < 1 || i > 31) return null;
    const s = Date.UTC(n, l - 1, i) / bt;
    return oo.parts(s).month === l ? s : null;
  }
}, Tu = { class: "ck-field" }, Pu = ["for"], Vu = { class: "ck-date" }, Eu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Au = ["aria-label", "disabled"], Mu = ["id"], Ou = ["aria-label"], Uu = { class: "between" }, Iu = { class: "ck-month" }, Ru = ["disabled"], Du = ["value"], Fu = ["value", "disabled"], ju = ["value"], Nu = ["value"], _u = ["disabled"], Lu = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Bu = { class: "ck-actions" }, Hu = ["disabled"], Ku = {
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
      () => t.calendar === "gregory" ? oo : $u
    ), l = (h) => n.value.parts(h), i = (h, b) => n.value.start(h, b), s = (h) => n.value.display(h), o = (h) => n.value.parse(h), r = we(() => n.value.months), a = gn(e, "modelValue"), u = el(), c = U(), v = U(), f = U(""), y = U(""), C = U(bl()), R = U(bl()), N = we(
      () => t.min ? Math.max(Bi, $n(t.min)) : Bi
    ), D = we(
      () => t.max ? Math.min(Hi, $n(t.max)) : Hi
    ), z = we(() => a.value ? $n(a.value) : null), H = we(() => l(C.value)), F = we(() => i(H.value.year, H.value.month)), Y = we(
      () => H.value.month === 12 ? i(H.value.year + 1) : i(H.value.year, H.value.month + 1)
    ), te = we(
      () => Array.from(
        { length: Math.max(0, l(D.value).year - l(N.value).year + 1) },
        (h, b) => l(N.value).year + b
      )
    );
    function Q(h) {
      return h >= N.value && h <= D.value;
    }
    function se(h = "") {
      var b;
      y.value = h, (b = v.value) == null || b.setCustomValidity(h);
    }
    function de(h) {
      se(
        h == null ? f.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : Q(h) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ut(
      [a, v, n],
      ([h]) => {
        const b = h ? $n(h) : null;
        f.value = b === null ? "" : Number.isFinite(b) ? s(b) : h, h ? de(b) : se();
      },
      { immediate: !0 }
    ), ut([N, D], () => de(o(f.value)));
    function ge() {
      const h = o(f.value);
      de(h), y.value || (a.value = h === null ? "" : Il(h), h !== null && (f.value = s(h)));
    }
    function xe(h) {
      Q(h) && (a.value = Il(h), f.value = s(h), se(), c.value.close());
    }
    function $() {
      f.value = "", a.value = "", se(), c.value.close(), v.value.focus();
    }
    function V(h, b = !0) {
      C.value = Math.max(N.value, Math.min(D.value, h)), b && Qn(() => {
        var T;
        return (T = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : T.focus();
      });
    }
    function I() {
      R.value = bl(), c.value.showModal(), V(Number.isFinite(z.value) ? z.value : R.value);
    }
    function j(h, b, T = !1) {
      const re = b === 12 ? i(h + 1) : i(h, b + 1);
      V(Math.min(i(h, b) + H.value.date - 1, re - 1), T);
    }
    function A(h, b = !1) {
      const { year: T, month: re } = l(h > 0 ? Y.value : F.value - 1);
      j(T, re, b);
    }
    function g(h) {
      const b = C.value, T = getComputedStyle(c.value).direction === "rtl", re = {
        ArrowLeft: T ? 1 : -1,
        ArrowRight: T ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -yl(b),
        End: 6 - yl(b)
      }[h.key];
      if (re !== void 0) V(b + re);
      else if (["PageUp", "PageDown"].includes(h.key)) {
        const Oe = h.key === "PageUp" ? -1 : 1;
        h.shiftKey ? j(H.value.year + Oe, H.value.month, !0) : A(Oe, !0);
      } else return;
      h.preventDefault();
    }
    return (h, b) => (w(), x("div", Tu, [
      m("label", { for: ke(u) }, k(e.label), 9, Pu),
      m("div", Vu, [
        ie(m("input", {
          ref_key: "input",
          ref: v,
          id: ke(u),
          "onUpdate:modelValue": b[0] || (b[0] = (T) => f.value = T),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": ke(u) + "hint",
          onInput: b[1] || (b[1] = (T) => se()),
          onInvalid: b[2] || (b[2] = (T) => de(o(f.value))),
          onBlur: ge,
          onKeydown: [
            Ul($e(ge, ["prevent"]), ["enter"]),
            Ul($e(I, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Eu), [
          [Se, f.value]
        ]),
        m("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || N.value > D.value,
          onClick: I
        }, [...b[10] || (b[10] = [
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
        ])], 8, Au)
      ]),
      m("small", {
        id: ke(u) + "hint",
        "aria-live": "polite",
        class: hn({ "ck-error": y.value })
      }, k(y.value || "سال / ماه / روز"), 11, Mu),
      m("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: b[9] || (b[9] = $e((T) => c.value.close(), ["self"]))
      }, [
        m("div", null, [
          m("div", Uu, [
            m("strong", null, k(e.label), 1),
            m("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: b[3] || (b[3] = (T) => c.value.close())
            }, " × ")
          ]),
          m("div", Iu, [
            m("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: F.value <= N.value,
              onClick: b[4] || (b[4] = (T) => A(-1))
            }, " ‹ ", 8, Ru),
            m("select", {
              "aria-label": "ماه",
              value: H.value.month,
              onChange: b[5] || (b[5] = (T) => j(H.value.year, +T.target.value))
            }, [
              (w(!0), x(W, null, oe(r.value, (T, re) => (w(), x("option", {
                key: T,
                value: re + 1,
                disabled: re + 1 < (H.value.year === l(N.value).year ? l(N.value).month : 1) || re + 1 > (H.value.year === l(D.value).year ? l(D.value).month : 12)
              }, k(T), 9, Fu))), 128))
            ], 40, Du),
            m("select", {
              "aria-label": "سال",
              value: H.value.year,
              onChange: b[6] || (b[6] = (T) => j(+T.target.value, H.value.month))
            }, [
              (w(!0), x(W, null, oe(te.value, (T) => (w(), x("option", {
                key: T,
                value: T
              }, k(ke(Ut)(T)), 9, Nu))), 128))
            ], 40, ju),
            m("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: Y.value > D.value,
              onClick: b[7] || (b[7] = (T) => A(1))
            }, " › ", 8, _u)
          ]),
          m("div", {
            class: "ck-grid",
            onKeydown: g
          }, [
            (w(), x(W, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (T) => m("small", { key: T }, k(T), 1)), 64)),
            (w(!0), x(W, null, oe(ke(yl)(F.value), (T) => (w(), x("span", {
              key: "pad" + T
            }))), 128)),
            (w(!0), x(W, null, oe(Y.value - F.value, (T) => (w(), x("button", {
              type: "button",
              key: T,
              "aria-label": ke(Ut)(T) + " " + r.value[H.value.month - 1] + " " + ke(Ut)(H.value.year),
              tabindex: F.value + T - 1 === C.value ? 0 : -1,
              disabled: !Q(F.value + T - 1),
              "aria-current": F.value + T - 1 === R.value ? "date" : void 0,
              "aria-pressed": F.value + T - 1 === z.value,
              onClick: (re) => xe(F.value + T - 1)
            }, k(ke(Ut)(T)), 9, Lu))), 128))
          ], 32),
          m("div", Bu, [
            m("button", {
              type: "button",
              disabled: !Q(R.value),
              onClick: b[8] || (b[8] = (T) => xe(R.value))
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
function Ki(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const qu = ["for"], Wu = { class: "ck-entry" }, zu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Gu = ["disabled"], Ju = ["aria-label", "disabled"], Xu = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Yu = ["role", "aria-label"], Zu = { key: 0 }, Qu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], ec = { "aria-hidden": "true" }, tc = {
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
    const n = e, l = gn(e, "modelValue"), i = t, s = el(), o = U(), r = U(), a = U(!1), u = U(""), c = U(-1), v = we(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), f = we(
      () => n.options.map(
        ($) => typeof $ == "string" ? { value: $, label: $ } : $
      )
    ), y = we(
      () => new Map(f.value.map(($) => [$.value, $.label]))
    ), C = we(
      () => f.value.map(($) => {
        const V = n.grouped ? $.group || "سایر" : "";
        return {
          item: $,
          key: V,
          term: Ki($.label + " " + V + " " + ($.keywords || ""))
        };
      })
    ), R = we(() => {
      const $ = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const V = Ki(u.value);
      for (const { item: j, key: A, term: g } of C.value)
        g.includes(V) && ($.has(A) || $.set(A, []), $.get(A).push(j));
      let I = 0;
      return Array.from($, ([j, A]) => ({
        name: j,
        rows: A.map((g) => ({ ...g, index: I++ }))
      }));
    }), N = we(() => R.value.flatMap(($) => $.rows)), D = ($) => v.value.includes($.value), z = ($) => $.disabled || !D($) && n.multiple && n.max != null && v.value.length >= n.max, H = we(() => N.value.filter(($) => !z($)));
    function F($) {
      c.value = $, Qn(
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
    function se($) {
      l.value = v.value.filter((V) => V !== $), r.value.focus();
    }
    function de($) {
      !$ || z($) || (n.multiple ? (D($) ? se($.value) : l.value = [...v.value, $.value], u.value = "") : (l.value = $.value, Q()), r.value.focus());
    }
    function ge($) {
      if ($.isComposing) return;
      if ($.key === "Backspace" && n.multiple && !u.value && v.value.length) {
        $.preventDefault(), se(v.value.at(-1));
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
        $.preventDefault(), a.value ? de(N.value[c.value]) : te();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes($.key) || n.searchable && ["Home", "End"].includes($.key) && u.value)
        return;
      $.preventDefault();
      const V = H.value, I = a.value;
      if (te(), !V.length) return;
      const j = V.findIndex((g) => g.index === c.value), A = $.key === "Home" ? 0 : $.key === "End" ? V.length - 1 : I ? (j + ($.key === "ArrowDown" ? 1 : -1) + V.length) % V.length : $.key === "ArrowUp" ? V.length - 1 : Math.max(j, 0);
      F(V[A].index);
    }
    function xe($) {
      o.value.contains($.target) || Q();
    }
    return pn(() => document.addEventListener("pointerdown", xe)), Zl(() => document.removeEventListener("pointerdown", xe)), ($, V) => (w(), x("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: V[5] || (V[5] = (I) => {
        o.value.contains(I.relatedTarget) || Q();
      })
    }, [
      m("label", { for: ke(s) }, k(e.label), 9, qu),
      m("div", Wu, [
        m("input", {
          role: "combobox",
          id: ke(s),
          "aria-expanded": a.value,
          "aria-controls": ke(s) + "-list",
          "aria-activedescendant": a.value && c.value >= 0 ? ke(s) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value ? u.value : e.multiple ? "" : y.value.get(l.value) ?? l.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ge,
          onClick: te,
          onInput: V[0] || (V[0] = (I) => {
            te(), u.value = I.target.value;
          })
        }, null, 40, zu),
        e.clearable && v.value.length ? (w(), x("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: V[1] || (V[1] = (I) => {
            l.value = e.multiple ? [] : null, Q(), r.value.focus();
          })
        }, " × ", 8, Gu)) : J("", !0),
        m("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: V[2] || (V[2] = $e(() => {
          }, ["prevent"])),
          onClick: V[3] || (V[3] = (I) => {
            r.value.focus(), a.value ? Q() : te();
          })
        }, " ⌄ ", 40, Ju)
      ]),
      ie(m("div", {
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
          I.name ? (w(), x("strong", Zu, k(I.name), 1)) : J("", !0),
          (w(!0), x(W, null, oe(I.rows, (j) => (w(), x("div", {
            key: j.value,
            role: "option",
            id: ke(s) + "-opt" + j.index,
            "aria-selected": D(j),
            "aria-disabled": !!z(j),
            "data-active": c.value === j.index,
            onClick: (A) => de(j)
          }, [
            ne(k(j.label), 1),
            m("span", ec, k(D(j) ? "✓" : ""), 1)
          ], 8, Qu))), 128))
        ], 8, Yu))), 128)),
        N.value.length ? J("", !0) : (w(), x("p", tc, k(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Xu), [
        [ha, a.value]
      ]),
      e.multiple && v.value.length ? (w(), x("div", nc, [
        (w(!0), x(W, null, oe(v.value, (I) => (w(), x("span", {
          class: "pill",
          key: I
        }, [
          ne(k(y.value.get(I) ?? I), 1),
          m("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(I) ?? I),
            onClick: (j) => se(I)
          }, " × ", 8, lc)
        ]))), 128))
      ])) : J("", !0),
      e.multiple && e.max != null ? (w(), x("small", ic, k(v.value.length) + " از " + k(e.max) + " انتخاب شده", 1)) : J("", !0)
    ], 544));
  }
}, oc = ["id"], rc = ["aria-pressed", "onClick"], ac = { class: "pub-grid" }, uc = ["placeholder", "aria-label"], cc = { class: "pub-line" }, dc = { key: 0 }, fc = ["onClick", "aria-pressed"], vc = ["value"], hc = { key: 0 }, mc = { key: 0 }, pc = { key: 2 }, gc = { value: "" }, bc = ["value"], yc = { class: "pub-line" }, kc = ["aria-label"], wc = ["value"], xc = {
  key: 0,
  class: "pub-check"
}, Sc = ["onUpdate:modelValue"], Cc = ["value"], $c = { class: "pub-line" }, Tc = ["src"], Pc = ["onClick"], Vc = { key: 6 }, Ec = { class: "pub-line" }, Ac = ["onUpdate:modelValue", "aria-label"], Mc = { class: "pub-check" }, Oc = ["disabled"], Uc = ["href"], Ic = ["disabled"], Rc = {
  role: "status",
  "aria-live": "polite"
}, ro = /* @__PURE__ */ Et({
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
    }, s = U([]), o = U([]), r = U([]), a = U([]), u = U({}), c = U("page"), v = U("header"), f = U(!1), y = U(""), C = U(""), R = U(""), N = U(""), D = U({}), z = U({}), H = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function F(g) {
      const h = g ? { ...g } : t ? {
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
      }, N.value = (h.tags || []).join("، ");
      for (const b of Object.keys(H)) {
        const T = h[b] ? new Date(h[b]) : null, re = T ? new Date(T.getTime() - T.getTimezoneOffset() * 6e4).toISOString() : "";
        D.value[b] = re.slice(0, 10), z.value[b] = re.slice(11, 16) || "00:00";
      }
    }
    F();
    async function Y(g, h = "GET", b) {
      const T = await fetch(g, {
        method: h,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: b ? JSON.stringify(b) : void 0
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
    async function te(g) {
      if (!f.value) {
        f.value = !0, y.value = "";
        try {
          await g();
        } catch (h) {
          y.value = h.message;
        } finally {
          f.value = !1;
        }
      }
    }
    async function Q() {
      const [g, h, b] = await Promise.all([
        Y(n),
        Y("/api/v1/catalog/taxonomy"),
        t ? Y("/api/v1/content") : null
      ]);
      s.value = g, r.value = h.terms, o.value = b || g, await se();
    }
    async function se() {
      const g = await Y(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(R.value)
      ), h = a.value.filter(
        (b) => {
          var T;
          return u.value.target === b.id || ((T = u.value.products) == null ? void 0 : T.includes(b.id));
        }
      );
      a.value = [
        ...new Map([...h, ...g].map((b) => [b.id, b])).values()
      ];
    }
    function de(g) {
      t ? v.value = g : c.value = g, C.value = "", y.value = "", F();
    }
    const ge = we(
      () => s.value.filter(
        (g) => t ? g.location === v.value : g.kind === c.value
      )
    );
    function xe(g, h) {
      const b = [g.title || g.name];
      let T = g.parent;
      for (; T && b.length < 10; ) {
        const re = h.find((Oe) => Oe.id === T);
        if (!re) break;
        b.unshift(re.title || re.name), T = re.parent;
      }
      return b.join(" / ");
    }
    const $ = we(
      () => (t ? ge.value : s.value.filter((g) => g.kind === "category")).filter(
        (g) => g.id !== u.value.id
      )
    ), V = we(
      () => ge.value.filter((g) => g.title.includes(C.value)).map((g) => ({ ...g, label: xe(g, t ? ge.value : s.value) })).sort((g, h) => g.label.localeCompare(h.label))
    );
    function I(g) {
      const h = g === "product" ? a.value : g === "brand" || g === "category" ? r.value.filter((T) => T.kind === g) : o.value.filter(
        (T) => T.kind === (g === "topic" ? "category" : g)
      ), b = h.map((T) => ({ value: T.id, label: xe(T, h) }));
      if (g === "product")
        for (const T of t ? [u.value.target] : u.value.products || [])
          T && !b.some((re) => re.value === T) && b.push({
            value: T,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + T.slice(0, 8)
          });
      return b;
    }
    function j(g = !1) {
      if (!g && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const h = { ...u.value };
      delete h.label, !(g && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && te(async () => {
        if (!t) {
          h.tags = N.value.split(/[,،]/).map((b) => b.trim()).filter(Boolean);
          for (const b of Object.keys(H))
            h[b] = D.value[b] ? (/* @__PURE__ */ new Date(
              D.value[b] + "T" + (z.value[b] || "00:00")
            )).toISOString() : null;
        }
        await Y(
          n + (h.id ? "/" + h.id : ""),
          g ? "DELETE" : h.id ? "PUT" : "POST",
          g ? { revision: h.revision } : h
        ), F(), await Q(), y.value = g ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function A(g) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[g.kind] + "/" + encodeURIComponent(g.slug);
    }
    return (g, h) => (w(), x("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: h[25] || (h[25] = $e((b) => b.target.open && te(Q), ["self"]))
    }, [
      m("summary", null, k(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      m("nav", null, [
        (w(!0), x(W, null, oe(t ? i : l, (b, T) => (w(), x("button", {
          "aria-pressed": T === (t ? v.value : c.value),
          onClick: (re) => de(String(T))
        }, k(b), 9, rc))), 256))
      ]),
      m("div", ac, [
        m("div", null, [
          ie(m("input", {
            type: "search",
            "onUpdate:modelValue": h[0] || (h[0] = (b) => C.value = b),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, uc), [
            [Se, C.value]
          ]),
          m("div", cc, [
            m("button", {
              class: "link",
              onClick: h[1] || (h[1] = (b) => F())
            }, k(e.t("＋ مورد جدید", "New entry")), 1),
            m("button", {
              class: "link",
              onClick: h[2] || (h[2] = (b) => te(Q))
            }, k(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !V.value.length && !f.value ? (w(), x("p", dc, k(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : J("", !0),
          m("ul", null, [
            (w(!0), x(W, null, oe(V.value, (b) => (w(), x("li", {
              key: b.id
            }, [
              m("button", {
                type: "button",
                class: "link",
                onClick: (T) => F(b),
                "aria-pressed": u.value.id === b.id
              }, [
                m("bdi", null, k(b.label), 1),
                m("small", null, k(b.published ? b.start && Date.parse(b.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : b.end && Date.parse(b.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, fc)
            ]))), 128))
          ])
        ]),
        (w(), x("form", {
          onSubmit: h[24] || (h[24] = $e((b) => j(), ["prevent"])),
          key: u.value.id || c.value + v.value
        }, [
          m("label", null, [
            ne(k(e.t("عنوان", "Title")), 1),
            ie(m("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": h[3] || (h[3] = (b) => u.value.title = b),
              dir: "auto"
            }, null, 512), [
              [Se, u.value.title]
            ])
          ]),
          t ? (w(), x(W, { key: 0 }, [
            m("label", null, [
              ne(k(e.t("نوع مقصد", "Destination type")), 1),
              ie(m("select", {
                name: "destination",
                "onUpdate:modelValue": h[4] || (h[4] = (b) => u.value.kind = b),
                onChange: h[5] || (h[5] = (b) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (w(), x(W, null, oe(l, (b, T) => m("option", { value: T }, k(b), 9, vc)), 64))
              ], 544), [
                [Ee, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (w(), x("label", hc, [
              ne(k(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ie(m("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": h[6] || (h[6] = (b) => u.value.target = b),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Se, u.value.target]
              ])
            ])) : J("", !0)
          ], 64)) : (w(), x(W, { key: 1 }, [
            m("label", null, [
              ne(k(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ie(m("input", {
                name: "slug",
                "onUpdate:modelValue": h[7] || (h[7] = (b) => u.value.slug = b),
                dir: "auto"
              }, null, 512), [
                [Se, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (w(), x("label", mc, [
              ne(k(e.t("پیوند بنر", "Banner URL")), 1),
              ie(m("input", {
                dir: "ltr",
                "onUpdate:modelValue": h[8] || (h[8] = (b) => u.value.link = b)
              }, null, 512), [
                [Se, u.value.link]
              ])
            ])) : (w(), x(W, { key: 1 }, [
              m("label", null, [
                ne(k(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ie(m("textarea", {
                  "onUpdate:modelValue": h[9] || (h[9] = (b) => u.value.summary = b),
                  rows: "2"
                }, null, 512), [
                  [Se, u.value.summary]
                ])
              ]),
              m("label", null, [
                ne(k(e.t("متن", "Body")), 1),
                ie(m("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": h[10] || (h[10] = (b) => u.value.body = b),
                  rows: "6"
                }, null, 512), [
                  [Se, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (w(), x(W, { key: 2 }, [
              m("label", null, [
                ne(k(e.t("نویسنده", "Author")), 1),
                ie(m("input", {
                  "onUpdate:modelValue": h[11] || (h[11] = (b) => u.value.author = b)
                }, null, 512), [
                  [Se, u.value.author]
                ])
              ]),
              m("label", null, [
                ne(k(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ie(m("input", {
                  "onUpdate:modelValue": h[12] || (h[12] = (b) => N.value = b)
                }, null, 512), [
                  [Se, N.value]
                ])
              ])
            ], 64)) : J("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (w(), x("label", pc, [
            ne(k(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            ie(m("select", {
              name: "parent",
              "onUpdate:modelValue": h[13] || (h[13] = (b) => u.value.parent = b)
            }, [
              m("option", gc, k(e.t("ریشه", "Root")), 1),
              (w(!0), x(W, null, oe($.value, (b) => (w(), x("option", {
                value: b.id
              }, k(xe(b, $.value)), 9, bc))), 256))
            ], 512), [
              [Ee, u.value.parent]
            ])
          ])) : J("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (w(), x(W, { key: 3 }, [
            m("div", yc, [
              ie(m("input", {
                "onUpdate:modelValue": h[14] || (h[14] = (b) => R.value = b),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: h[15] || (h[15] = Ul($e((b) => te(se), ["prevent"]), ["enter"]))
              }, null, 40, kc), [
                [Se, R.value]
              ]),
              m("button", {
                type: "button",
                class: "link",
                onClick: h[16] || (h[16] = (b) => te(se))
              }, k(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? J("", !0) : (w(), kt(sc, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": h[17] || (h[17] = (b) => u.value.products = b),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: I("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : J("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (w(), x(W, { key: 4 }, [
            m("label", null, [
              ne(k(e.t("مقصد", "Destination")), 1),
              ie(m("select", {
                required: "",
                "onUpdate:modelValue": h[18] || (h[18] = (b) => u.value.target = b),
                name: "target"
              }, [
                h[26] || (h[26] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(I(u.value.kind), (b) => (w(), x("option", {
                  value: b.value
                }, k(b.label), 9, wc))), 256))
              ], 512), [
                [Ee, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (w(), x("label", xc, [
              ie(m("input", {
                type: "checkbox",
                "onUpdate:modelValue": h[19] || (h[19] = (b) => u.value.auto = b)
              }, null, 512), [
                [Hn, u.value.auto]
              ]),
              ne(k(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : J("", !0)
          ], 64)) : J("", !0),
          !t && c.value === "collection" ? (w(), x(W, { key: 5 }, [
            (w(), x(W, null, oe(["category", "brand"], (b) => m("label", null, [
              ne(k(b === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              ie(m("select", {
                "onUpdate:modelValue": (T) => u.value[b] = T
              }, [
                h[27] || (h[27] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(I(b), (T) => (w(), x("option", {
                  value: T.value
                }, k(T.label), 9, Cc))), 256))
              ], 8, Sc), [
                [Ee, u.value[b]]
              ])
            ])), 64)),
            m("label", null, [
              ne(k(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ie(m("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": h[20] || (h[20] = (b) => u.value.maxPrice = b)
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
          (w(!0), x(W, null, oe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (b) => (w(), x("div", $c, [
            u.value[b] ? (w(), x("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[b] + "?thumb=1",
              alt: ""
            }, null, 8, Tc)) : J("", !0),
            ue(Kn, {
              t: e.t,
              label: b === "icon" ? e.t("انتخاب آیکون", "Pick icon") : b === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (T) => u.value[b] = T
            }, null, 8, ["t", "label", "onPick"]),
            u.value[b] ? (w(), x("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (T) => u.value[b] = ""
            }, k(e.t("برداشتن", "Remove")), 9, Pc)) : J("", !0)
          ]))), 256)),
          m("label", null, [
            ne(k(e.t("ترتیب", "Position")), 1),
            ie(m("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": h[21] || (h[21] = (b) => u.value.position = b),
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
            m("summary", null, k(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (w(), x(W, null, oe(H, (b, T) => m("div", Ec, [
              ue(Ku, {
                modelValue: D.value[T],
                "onUpdate:modelValue": (re) => D.value[T] = re,
                label: b,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ie(m("input", {
                type: "time",
                "onUpdate:modelValue": (re) => z.value[T] = re,
                "aria-label": b
              }, null, 8, Ac), [
                [Se, z.value[T]]
              ])
            ])), 64))
          ])),
          m("label", Mc, [
            ie(m("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": h[22] || (h[22] = (b) => u.value.published = b)
            }, null, 512), [
              [Hn, u.value.published]
            ]),
            ne(k(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          m("button", { disabled: f.value }, k(e.t("ذخیره تغییرها", "Save entry")), 9, Oc),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (w(), x("a", {
            key: 7,
            href: A(u.value),
            target: "_blank",
            rel: "noopener"
          }, k(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Uc)) : J("", !0),
          u.value.id ? (w(), x("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: f.value,
            onClick: h[23] || (h[23] = (b) => j(!0))
          }, k(e.t("حذف مورد", "Delete entry")), 9, Ic)) : J("", !0),
          m("p", Rc, k(f.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, oc));
  }
}), Dc = (e) => () => q(ro, { t: e, module: "content" }), Fc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dc
}, Symbol.toStringTag, { value: "Module" })), jc = (e) => {
  const t = U(!1);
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
}, Symbol.toStringTag, { value: "Module" })), _c = ["disabled"], Lc = { value: "" }, Bc = ["value"], Hc = { key: 0 }, Kc = ["disabled"], qc = { value: "" }, Wc = ["value"], zc = { key: 1 }, Gc = ["disabled"], Jc = ["disabled"], Xc = { role: "status" }, Yc = /* @__PURE__ */ Et({
  __name: "Locations",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = U(!1), n = U([]), l = U([]), i = U([]), s = U(""), o = U(""), r = U(""), a = U("");
    async function u(v, f) {
      const y = await fetch("/v1/api/" + v, {
        method: f ? "POST" : "GET",
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: f ? JSON.stringify(f) : void 0
      });
      if (!y.ok) throw Error();
      return y.json();
    }
    async function c(v = !1) {
      if (!t.value) {
        t.value = !0, a.value = "";
        try {
          if (v) {
            const f = r.value.trim();
            if (!f) throw Error();
            const y = { name: f, countryId: s.value };
            s.value ? o.value ? await u("City", { ...y, provinceId: o.value }) : o.value = (await u("Province", y)).id : s.value = (await u("Country", { name: f })).id, r.value = "";
          }
          n.value = await u("Country"), l.value = s.value ? await u("Province/ByCountry/" + s.value) : [], i.value = o.value ? await u("City/ByProvince/" + o.value) : [];
        } catch {
          a.value = e.t(
            "نام یا دسترسی را بررسی کنید.",
            "Check the name or permissions."
          );
        } finally {
          t.value = !1;
        }
      }
    }
    return (v, f) => (w(), x("details", {
      id: "locations",
      class: "tax",
      onToggle: f[6] || (f[6] = (y) => y.target.open && c())
    }, [
      m("summary", null, k(e.t("کشور، استان و شهر", "Address locations")), 1),
      m("form", {
        onSubmit: f[5] || (f[5] = $e((y) => c(!0), ["prevent"]))
      }, [
        m("label", null, [
          ne(k(e.t("کشور", "Country")), 1),
          ie(m("select", {
            disabled: t.value,
            "onUpdate:modelValue": f[0] || (f[0] = (y) => s.value = y),
            onChange: f[1] || (f[1] = (y) => {
              o.value = "", c();
            })
          }, [
            m("option", Lc, k(e.t("کشور جدید", "New country")), 1),
            (w(!0), x(W, null, oe(n.value, (y) => (w(), x("option", {
              key: y.id,
              value: y.id
            }, k(y.name), 9, Bc))), 128))
          ], 40, _c), [
            [Ee, s.value]
          ])
        ]),
        s.value ? (w(), x("label", Hc, [
          ne(k(e.t("استان", "Province")), 1),
          ie(m("select", {
            disabled: t.value,
            "onUpdate:modelValue": f[2] || (f[2] = (y) => o.value = y),
            onChange: f[3] || (f[3] = (y) => c())
          }, [
            m("option", qc, k(e.t("استان جدید", "New province")), 1),
            (w(!0), x(W, null, oe(l.value, (y) => (w(), x("option", {
              key: y.id,
              value: y.id
            }, k(y.name), 9, Wc))), 128))
          ], 40, Kc), [
            [Ee, o.value]
          ])
        ])) : J("", !0),
        i.value.length ? (w(), x("p", zc, k(i.value.map((y) => y.name).join("، ")), 1)) : J("", !0),
        m("label", null, [
          ne(k(o.value ? e.t("نام شهر", "City name") : s.value ? e.t("نام استان", "Province name") : e.t("نام کشور", "Country name")), 1),
          ie(m("input", {
            required: "",
            maxlength: "100",
            "onUpdate:modelValue": f[4] || (f[4] = (y) => r.value = y),
            disabled: t.value
          }, null, 8, Gc), [
            [Se, r.value]
          ])
        ]),
        m("button", { disabled: t.value }, k(e.t("ثبت موقعیت", "Save location")), 9, Jc),
        m("p", Xc, k(a.value), 1)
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
  const t = U(), n = U([]), l = U([]), i = U(""), s = U(), o = U(""), r = U(!1);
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
    const y = new FormData(v.target), C = (N) => y.get(N) === "" ? null : Number(y.get(N)), R = {
      Media: t.value,
      Revision: f.revision,
      Code: y.get("code"),
      Barcode: y.get("barcode") || null,
      IsActive: y.has("active"),
      IsSellable: y.has("sellable"),
      Price: C("price"),
      Stock: C("stock"),
      TaxRate: C("tax"),
      DutyRate: C("duty"),
      PrimaryUnitId: y.get("primary") || null,
      SecondaryUnitId: y.get("secondary") || null,
      UnitsRatio: C("ratio"),
      ConsumerFee: f.item.consumerFee,
      Weight: f.item.weight,
      Volume: f.item.volume
    };
    r.value = !0;
    try {
      const N = await fetch("/api/v1/catalog/variants/" + f.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(R) });
      if (N.status === 409) {
        o.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!N.ok) throw Error();
      await a(), s.value = void 0, o.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      o.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      r.value = !1;
    }
  }
  function c(v) {
    var N;
    const f = v.item, y = (D, z, H, F = "number", Y = {}) => q("label", [D, q("input", { type: F, name: z, value: H, dir: "ltr", min: 0, step: "any", ...Y })]), C = (D, z, H) => q("label", [D, q("select", { name: z, value: (H == null ? void 0 : H.id) || "" }, [q("option", { value: "" }, "—"), ...l.value.map((F) => q("option", { value: F.id }, F.title))])]), R = (D, z, H) => q("label", { class: "check" }, [q("input", { type: "checkbox", name: D, checked: H }), z]);
    return q("form", { key: f.id, onSubmit: u }, [
      q("h2", f.title),
      q("div", { class: "gallery" }, (t.value ?? ((N = v.images) == null ? void 0 : N.map((D) => D.url)) ?? []).map((D, z, H) => q("div", { key: D }, [
        q("img", { src: D, alt: f.title, width: 72, height: 72 }),
        q("button", { type: "button", class: "link", disabled: z === 0, onClick: () => t.value = [D, ...H.filter((F) => F !== D)] }, e("تصویر اصلی", "Cover")),
        q("button", { type: "button", class: "link", onClick: () => t.value = H.filter((F) => F !== D) }, e("برداشتن", "Remove"))
      ]))),
      q(Kn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (D) => {
        var H;
        const z = t.value ?? ((H = v.images) == null ? void 0 : H.map((F) => F.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...z, "/media/library/" + D]));
      } }),
      q("div", { class: "pair" }, [y(e("کد کالا", "SKU"), "code", f.code, "text", { required: !0 }), y(e("بارکد", "Barcode"), "barcode", f.barcode, "text")]),
      q("div", { class: "pair" }, [y(e("قیمت به ریال", "Price in IRR"), "price", v.price, "number", { required: !0, min: 1, step: 1 }), y(e("موجودی", "Stock"), "stock", f.totalInventory, "number", { required: !0, step: 1 })]),
      q("div", { class: "pair" }, [C(e("واحد اصلی", "Primary unit"), "primary", f.primaryUnit), C(e("واحد دوم", "Secondary unit"), "secondary", f.secondaryUnit)]),
      y(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", f.unitsRatio),
      q("div", { class: "pair" }, [y(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", f.taxRate), y(e("نرخ عوارض", "Duty rate"), "duty", f.dutyRate)]),
      q("div", { class: "pair" }, [R("active", e("فعال", "Active"), f.isActive), R("sellable", e("قابل فروش", "Sellable"), f.isSellable)]),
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
const ld = "after", id = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: nd,
  placement: ld
}, Symbol.toStringTag, { value: "Module" })), sd = ["disabled", "aria-pressed", "onClick"], od = {
  key: 0,
  role: "alert"
}, rd = {
  key: 1,
  role: "status"
}, ad = ["inert"], ud = ["aria-pressed", "onClick"], cd = { key: 0 }, dd = { value: "" }, fd = ["disabled", "value"], vd = {
  key: 1,
  class: "pair"
}, hd = {
  key: 0,
  class: "tax-asset"
}, md = {
  key: 1,
  class: "tax-asset"
}, pd = ["value"], gd = { key: 0 }, bd = { key: 1 }, yd = ["aria-pressed", "onClick"], kd = { key: 0 }, wd = ["value"], xd = { key: 0 }, Sd = { key: 1 }, Cd = ["value"], $d = ["onUpdate:modelValue"], Td = ["value"], Pd = ["onUpdate:modelValue", "inputmode"], Vd = /* @__PURE__ */ Et({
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
    ], l = U("category"), i = U([]), s = U([]), o = U(), r = U(""), a = U(!1), u = U(""), c = U(""), v = U(!1), f = U([]), y = U(), C = U(), R = U(""), N = U(""), D = we(() => {
      const j = [];
      function A(g, h) {
        for (const b of g) {
          const T = h + b.name;
          j.push({ id: b.id, name: T }), A(b.children || [], T + " / ");
        }
      }
      return A(s.value, ""), j;
    }), z = we(() => i.value.filter((j) => j.kind === "brand")), H = we(() => i.value.filter((j) => j.kind === "attribute")), F = we(
      () => l.value === "category" ? D.value : l.value === "brand" ? z.value : H.value
    );
    async function Y(j, A = "GET", g) {
      const h = await fetch("/api/v1/catalog/" + j, {
        method: A,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(g),
        cache: "no-store"
      });
      if (!h.ok) throw h.status;
      if (h.status !== 204) return h.json();
    }
    async function te(j) {
      if (!a.value) {
        a.value = !0, u.value = "", c.value = "";
        try {
          await j();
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
      const j = await Y("taxonomy");
      i.value = j.terms, s.value = j.tree, v.value = !0;
    }
    function se(j = "") {
      var g;
      const A = i.value.find((h) => h.id === j);
      o.value = A ? { ...A, parent: A.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, r.value = ((g = A == null ? void 0 : A.options) == null ? void 0 : g.join(`
`)) || "";
    }
    function de(j) {
      te(async () => {
        l.value = j, o.value = void 0, y.value = void 0, C.value = void 0, await Q(), j === "group" && await $("");
      });
    }
    function ge() {
      te(async () => {
        const j = { ...o.value };
        j.kind === "attribute" && (j.options = j.type === "choice" ? r.value.split(/\r?\n/).map((A) => A.trim()).filter(Boolean) : []), await Y(j.id ? "terms/" + j.id : "terms", j.id ? "PUT" : "POST", j), o.value = void 0, await Q(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function xe() {
      const j = o.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + j.name) && te(async () => {
        await Y("terms/" + j.id, "DELETE", { revision: j.revision }), o.value = void 0, await Q(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function $(j) {
      const A = await Y(
        "groups?" + (j ? "after=" + j + "&" : "") + "q=" + encodeURIComponent(R.value)
      );
      f.value = A, N.value = j, y.value = void 0, C.value = void 0;
    }
    function V(j) {
      te(async () => {
        const A = await Y("groups/" + j.id);
        y.value = j, C.value = A;
      });
    }
    function I() {
      te(async () => {
        const j = C.value, A = Object.fromEntries(
          Object.entries(j.values).filter(([, g]) => g == null ? void 0 : g.trim())
        );
        await Y("groups/" + y.value.id, "PUT", {
          ...j,
          values: A,
          primary: j.categories.length === 1 ? j.categories[0] : j.categories.length ? j.primary : ""
        }), j.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (j, A) => (w(), x("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: A[18] || (A[18] = (g) => {
        g.target.open && !v.value && de("category");
      })
    }, [
      m("summary", null, k(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      m("nav", null, [
        (w(), x(W, null, oe(t, ([g, h]) => m("button", {
          key: g,
          type: "button",
          disabled: a.value,
          "aria-pressed": l.value === g,
          onClick: (b) => de(g)
        }, k(h), 9, sd)), 64))
      ]),
      c.value ? (w(), x("p", od, k(c.value), 1)) : J("", !0),
      u.value ? (w(), x("p", rd, k(u.value), 1)) : J("", !0),
      v.value ? (w(), x("div", {
        key: 2,
        class: "tax-grid",
        inert: a.value
      }, [
        l.value !== "group" ? (w(), x(W, { key: 0 }, [
          m("div", null, [
            m("button", {
              type: "button",
              onClick: A[0] || (A[0] = (g) => se())
            }, k(e.t("افزودن", "Add")), 1),
            m("ul", null, [
              (w(!0), x(W, null, oe(F.value, (g) => {
                var h;
                return w(), x("li", {
                  key: g.id
                }, [
                  m("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": g.id === ((h = o.value) == null ? void 0 : h.id),
                    onClick: (b) => se(g.id)
                  }, k(g.name), 9, ud)
                ]);
              }), 128))
            ])
          ]),
          o.value ? (w(), x("form", {
            key: o.value.id,
            onSubmit: $e(ge, ["prevent"])
          }, [
            ue(qe, {
              modelValue: o.value.name,
              "onUpdate:modelValue": A[1] || (A[1] = (g) => o.value.name = g),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: o.value.slug,
              "onUpdate:modelValue": A[2] || (A[2] = (g) => o.value.slug = g),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            ue(qe, {
              modelValue: o.value.position,
              "onUpdate:modelValue": A[3] || (A[3] = (g) => o.value.position = g),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            l.value === "category" ? (w(), x("label", cd, [
              ne(k(e.t("والد", "Parent")), 1),
              ie(m("select", {
                "onUpdate:modelValue": A[4] || (A[4] = (g) => o.value.parent = g)
              }, [
                m("option", dd, k(e.t("ریشه", "Root")), 1),
                (w(!0), x(W, null, oe(D.value, (g) => (w(), x("option", {
                  key: g.id,
                  disabled: g.id === o.value.id,
                  value: g.id
                }, k(g.name), 9, fd))), 128))
              ], 512), [
                [Ee, o.value.parent]
              ])
            ])) : J("", !0),
            l.value !== "attribute" ? (w(), x("div", vd, [
              ue(qe, {
                modelValue: o.value.image,
                "onUpdate:modelValue": A[5] || (A[5] = (g) => o.value.image = g),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              ue(qe, {
                modelValue: o.value.icon,
                "onUpdate:modelValue": A[6] || (A[6] = (g) => o.value.icon = g),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              ue(Kn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: A[7] || (A[7] = (g) => {
                  o.value && (o.value.image = g);
                })
              }, null, 8, ["t", "label"]),
              ue(Kn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: A[8] || (A[8] = (g) => {
                  o.value && (o.value.icon = g);
                })
              }, null, 8, ["t", "label"]),
              o.value.image ? (w(), x("small", hd, "media/taxonomy/" + k(o.value.image) + ".webp", 1)) : J("", !0),
              o.value.icon ? (w(), x("small", md, "media/icons/" + k(o.value.icon) + ".webp", 1)) : J("", !0)
            ])) : (w(), x(W, { key: 2 }, [
              m("label", null, [
                ne(k(e.t("نوع مقدار", "Value type")), 1),
                ie(m("select", {
                  "onUpdate:modelValue": A[9] || (A[9] = (g) => o.value.type = g)
                }, [
                  (w(), x(W, null, oe(n, ([g, h]) => m("option", {
                    key: g,
                    value: g
                  }, k(h), 9, pd)), 64))
                ], 512), [
                  [Ee, o.value.type]
                ])
              ]),
              o.value.type === "choice" ? (w(), x("label", gd, [
                ne(k(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                ie(m("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": A[10] || (A[10] = (g) => r.value = g)
                }, null, 512), [
                  [Se, r.value]
                ])
              ])) : J("", !0)
            ], 64)),
            m("button", null, k(e.t("ذخیره", "Save")), 1),
            o.value.id ? (w(), x("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: xe
            }, k(e.t("حذف", "Delete")), 1)) : J("", !0)
          ], 32)) : (w(), x("p", bd, k(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (w(), x(W, { key: 1 }, [
          m("div", null, [
            m("form", {
              class: "tax-search",
              onSubmit: A[12] || (A[12] = $e((g) => te(() => $("")), ["prevent"]))
            }, [
              ue(qe, {
                modelValue: R.value,
                "onUpdate:modelValue": A[11] || (A[11] = (g) => R.value = g),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              m("button", null, k(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            m("ul", null, [
              (w(!0), x(W, null, oe(f.value, (g) => {
                var h;
                return w(), x("li", {
                  key: g.id
                }, [
                  m("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": g.id === ((h = y.value) == null ? void 0 : h.id),
                    onClick: (b) => V(g)
                  }, k(g.name) + " · " + k(g.id), 9, yd)
                ]);
              }), 128))
            ]),
            f.value.length ? J("", !0) : (w(), x("p", kd, k(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            N.value ? (w(), x("button", {
              key: 1,
              class: "link",
              onClick: A[13] || (A[13] = (g) => te(() => $("")))
            }, k(e.t("از ابتدا", "First page")), 1)) : J("", !0),
            f.value.length === 50 ? (w(), x("button", {
              key: 2,
              onClick: A[14] || (A[14] = (g) => te(() => $(f.value.at(-1).id)))
            }, k(e.t("ادامه", "More")), 1)) : J("", !0)
          ]),
          C.value && y.value ? (w(), x("form", {
            key: 0,
            onSubmit: $e(I, ["prevent"])
          }, [
            m("h2", null, k(y.value.name), 1),
            m("label", null, [
              ne(k(e.t("برند", "Brand")), 1),
              ie(m("select", {
                "onUpdate:modelValue": A[15] || (A[15] = (g) => C.value.brand = g)
              }, [
                A[19] || (A[19] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(z.value, (g) => (w(), x("option", {
                  key: g.id,
                  value: g.id
                }, k(g.name), 9, wd))), 128))
              ], 512), [
                [Ee, C.value.brand]
              ])
            ]),
            D.value.length ? (w(), x("fieldset", xd, [
              m("legend", null, k(e.t("دسته‌ها", "Categories")), 1),
              (w(!0), x(W, null, oe(D.value, (g) => (w(), kt(Mn, {
                key: g.id,
                value: g.id,
                modelValue: C.value.categories,
                "onUpdate:modelValue": A[16] || (A[16] = (h) => C.value.categories = h)
              }, {
                default: Tt(() => [
                  ne(k(g.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : J("", !0),
            C.value.categories.length > 1 ? (w(), x("label", Sd, [
              ne(k(e.t("دستهٔ اصلی", "Primary category")), 1),
              ie(m("select", {
                required: "",
                "onUpdate:modelValue": A[17] || (A[17] = (g) => C.value.primary = g)
              }, [
                (w(!0), x(W, null, oe(D.value.filter(
                  (g) => C.value.categories.includes(g.id)
                ), (g) => (w(), x("option", {
                  key: g.id,
                  value: g.id
                }, k(g.name), 9, Cd))), 128))
              ], 512), [
                [Ee, C.value.primary]
              ])
            ])) : J("", !0),
            (w(!0), x(W, null, oe(H.value, (g) => (w(), x("label", {
              key: g.id
            }, [
              ne(k(g.name) + " ", 1),
              g.type === "choice" || g.type === "boolean" ? ie((w(), x("select", {
                key: 0,
                "onUpdate:modelValue": (h) => C.value.values[g.id] = h
              }, [
                A[20] || (A[20] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(g.type === "choice" ? g.options : ["true", "false"], (h) => (w(), x("option", {
                  key: h,
                  value: h
                }, k(g.type === "boolean" ? h === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : h), 9, Td))), 128))
              ], 8, $d)), [
                [Ee, C.value.values[g.id]]
              ]) : ie((w(), x("input", {
                key: 1,
                "onUpdate:modelValue": (h) => C.value.values[g.id] = h,
                inputmode: g.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, Pd)), [
                [Se, C.value.values[g.id]]
              ])
            ]))), 128)),
            m("button", null, k(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : J("", !0)
        ], 64))
      ], 8, ad)) : J("", !0)
    ], 32));
  }
}), Ed = (e) => () => q(Vd, { t: e }), Ad = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ed
}, Symbol.toStringTag, { value: "Module" })), Md = { class: "home-editor" }, Od = ["disabled"], Ud = ["onUpdate:modelValue"], Id = ["onUpdate:modelValue"], Rd = { key: 0 }, Dd = ["onUpdate:modelValue", "required"], Fd = { value: "" }, jd = ["value"], Nd = ["value"], _d = ["disabled", "onClick"], Ld = ["disabled", "onClick"], Bd = ["onClick"], Hd = ["disabled", "onClick"], Kd = ["onClick"], qd = ["value"], Wd = ["disabled"], zd = { role: "status" }, Gd = ["disabled"], qi = "/api/v1/themes/home", Jd = /* @__PURE__ */ Et({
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
    }, n = U(), l = U([]), i = U("banner"), s = U(""), o = U(!1);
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
    return pn(r), (c, v) => (w(), x("details", Md, [
      m("summary", null, k(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      m("p", null, k(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (w(), x("form", {
        key: 0,
        onSubmit: $e(a, ["prevent"])
      }, [
        m("fieldset", { disabled: o.value }, [
          (w(!0), x(W, null, oe(n.value.sections, (f, y) => (w(), x("div", {
            key: y,
            class: "section-row"
          }, [
            m("strong", null, k(y + 1) + " · " + k(t[f.kind]), 1),
            m("label", null, [
              ne(k(e.t("عنوان دلخواه", "Heading")), 1),
              ie(m("input", {
                "onUpdate:modelValue": (C) => f.heading = C,
                maxlength: "90"
              }, null, 8, Ud), [
                [Se, f.heading]
              ])
            ]),
            m("label", null, [
              ne(k(f.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ie(m("input", {
                type: "number",
                "onUpdate:modelValue": (C) => f.limit = C,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Id), [
                [
                  Se,
                  f.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(f.kind) ? (w(), x("label", Rd, [
              ne(k(e.t("منبع", "Source")) + " ", 1),
              ie(m("select", {
                "onUpdate:modelValue": (C) => f.target = C,
                required: f.kind === "showcase"
              }, [
                m("option", Fd, k(f.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (w(!0), x(W, null, oe(l.value.filter(
                  (C) => C.kind === (f.kind === "showcase" ? "collection" : f.kind)
                ), (C) => (w(), x("option", {
                  key: C.id,
                  value: C.id
                }, k(C.title), 9, jd))), 128)),
                f.target && !l.value.some((C) => C.id === f.target) ? (w(), x("option", {
                  key: 0,
                  value: f.target,
                  disabled: ""
                }, k(e.t("حذف شده", "Deleted")), 9, Nd)) : J("", !0)
              ], 8, Dd), [
                [Ee, f.target]
              ])
            ])) : J("", !0),
            m("nav", null, [
              m("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (C) => u(y, -1)
              }, k(e.t("بالاتر", "Up")), 9, _d),
              m("button", {
                class: "link",
                type: "button",
                disabled: y === n.value.sections.length - 1,
                onClick: (C) => u(y, 1)
              }, k(e.t("پایین‌تر", "Down")), 9, Ld),
              f.kind !== "products" ? (w(), x(W, { key: 0 }, [
                m("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => f.hidden = !f.hidden
                }, k(f.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Bd),
                m("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (C) => n.value.sections.splice(y + 1, 0, { ...f })
                }, k(e.t("تکثیر", "Duplicate")), 9, Hd),
                m("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => n.value.sections.splice(y, 1)
                }, k(e.t("حذف", "Delete")), 9, Kd)
              ], 64)) : J("", !0)
            ])
          ]))), 128)),
          m("label", null, [
            ne(k(e.t("بخش جدید", "New section")), 1),
            ie(m("select", {
              "onUpdate:modelValue": v[0] || (v[0] = (f) => i.value = f)
            }, [
              (w(!0), x(W, null, oe(Object.keys(t).filter((f) => f !== "products"), (f) => (w(), x("option", {
                key: f,
                value: f
              }, k(t[f]), 9, qd))), 128))
            ], 512), [
              [Ee, i.value]
            ])
          ]),
          m("nav", null, [
            m("button", {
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
            }, k(e.t("افزودن بخش", "Add section")), 9, Wd),
            m("button", null, k(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Od)
      ], 32)) : J("", !0),
      m("p", zd, k(s.value), 1),
      m("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: r
      }, k(e.t("بازخوانی", "Reload")), 9, Gd)
    ]));
  }
}), Xd = { class: "theme-panel" }, Yd = ["disabled"], Zd = { role: "status" }, Qd = { key: 0 }, ef = ["href"], tf = ["disabled"], nf = ["disabled", "onClick"], Wi = "/api/v1/themes", lf = /* @__PURE__ */ Et({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = U(), n = U(!1), l = U(""), i = U(), s = we(() => {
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
    return pn(() => r()), (u, c) => (w(), x("div", Xd, [
      ue(Jd, { t: e.t }, null, 8, ["t"]),
      m("form", {
        onSubmit: $e(a, ["prevent"])
      }, [
        m("label", null, [
          ne(k(e.t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB"
          )), 1),
          m("input", {
            ref_key: "upload",
            ref: i,
            type: "file",
            accept: ".zip",
            required: ""
          }, null, 512)
        ]),
        m("button", { disabled: n.value }, k(e.t("نصب قالب", "Install theme")), 9, Yd)
      ], 32),
      m("p", Zd, k(l.value), 1),
      t.value ? (w(!0), x(W, { key: 0 }, oe(s.value, (v) => (w(), x("div", {
        class: "theme-version",
        key: v.id
      }, [
        m("strong", null, [
          m("bdi", null, k(v.name), 1),
          c[2] || (c[2] = ne()),
          m("bdi", null, k(v.version), 1)
        ]),
        t.value.active === v.id ? (w(), x("small", Qd, k(e.t("فعال", "Active")), 1)) : J("", !0),
        m("a", {
          href: "/?theme_preview=" + v.id,
          target: "_blank",
          rel: "noopener"
        }, k(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, ef),
        t.value.previous === v.id ? (w(), x("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: c[0] || (c[0] = (f) => r("/rollback"))
        }, k(e.t("بازگشت به این نسخه", "Restore this version")), 9, tf)) : t.value.active !== v.id ? (w(), x("button", {
          key: 2,
          disabled: n.value,
          onClick: (f) => r("/" + v.id + "/activate")
        }, k(e.t("فعال‌سازی", "Activate")), 9, nf)) : J("", !0)
      ]))), 128)) : n.value ? J("", !0) : (w(), x("button", {
        key: 1,
        onClick: c[1] || (c[1] = (v) => r())
      }, k(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), sf = (e) => {
  const t = U(!1);
  return () => q("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("قالب فروشگاه", "Themes")),
    t.value ? q(lf, { t: e }) : null
  ]);
}, of = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sf
}, Symbol.toStringTag, { value: "Module" })), rf = /* @__PURE__ */ Object.assign({ "./pages/content.ts": Fc, "./pages/library.ts": Nc, "./pages/locations.ts": Qc, "./pages/navigation.ts": td, "./pages/products.ts": id, "./pages/taxonomy.ts": Ad, "./pages/themes.ts": of });
function af(e, t) {
  const n = [], l = [];
  for (const i of e) {
    const s = rf["./pages/" + i + ".ts"];
    if (!s) continue;
    (s.placement === "after" ? l : n).push(s.default(t));
  }
  return { before: n, after: l };
}
const { mode: ao, unit: uf, name: cf } = document.body.dataset, $t = ao === "setup", at = ao === "admin", Rl = U(document.documentElement.lang), ce = (e, t) => Rl.value === "fa" ? e : t, on = U(""), qn = U(!1), uo = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Ot = U([uo()]), Wn = U(uf || "IRT");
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
function df(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (at) {
    const n = Ot.value.map((l, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (Wn.value === "IRT" ? 10 : 1) }));
    return Dl("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Dl($t ? "/setup" : "/login", Object.fromEntries(t));
}
function kl(e, t, n, l, i) {
  return q("label", [e, q("select", { name: t, value: l, onChange: (s) => i(s.target.value) }, n.map(([s, o]) => q("option", { value: s }, o)))]);
}
const ff = () => Wn.value === "IRT" ? ce("تومان", "Toman") : ce("ریال", "Rial");
var Gi, Ji;
const co = new Set((Ji = (Gi = document.getElementById("app")) == null ? void 0 : Gi.dataset.pages) == null ? void 0 : Ji.trim().split(/\s+/));
Da({ setup() {
  const e = af(co, ce);
  return () => [...e.before.map((t) => t()), q("form", { onSubmit: df }, [
    q("small", $t ? "CARVANAK   /   01" : cf),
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
      ...Ot.value.map((t, n) => q("fieldset", { key: n }, [
        q("legend", ce("قلم ", "Item ") + (n + 1)),
        q("div", { class: "pair" }, [lt(ce("رنگ", "Color"), "color" + n, "text", { required: !1 }), lt(ce("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        q("div", { class: "pair" }, [lt(ce("قیمت", "Price") + " (" + ff() + ")", "price" + n, "number", { min: 1 }), lt(ce("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      q("button", { type: "button", class: "link", disabled: Ot.value.length >= 100, onClick: () => Ot.value.push(uo()) }, ce("+ افزودن تنوع", "+ Add variant")),
      Ot.value.length > 1 ? q("button", { type: "button", class: "link", onClick: () => Ot.value.pop() }, ce("حذف آخرین تنوع", "Remove last variant")) : null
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
